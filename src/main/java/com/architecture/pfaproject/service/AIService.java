package com.architecture.pfaproject.service;

import com.architecture.pfaproject.dto.AlertDTO;
import com.architecture.pfaproject.dto.PredictionDTO;
import com.architecture.pfaproject.entity.Alert;
import com.architecture.pfaproject.entity.Metric;
import com.architecture.pfaproject.entity.Microservice;
import com.architecture.pfaproject.repository.MetricRepository;
import com.architecture.pfaproject.repository.MicroserviceRepository;
import com.architecture.pfaproject.service.AlertService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class AIService {
    
    private final MetricRepository metricRepository;
    private final MicroserviceRepository microserviceRepository;
    private final AlertService alertService;
    
    /**
     * Prédit la charge future d'un microservice basée sur les données historiques
     */
    public PredictionDTO predictLoad(Long microserviceId, String metricType, int hoursAhead) {
        Microservice microservice = microserviceRepository.findById(microserviceId)
                .orElseThrow(() -> new RuntimeException("Microservice not found"));
        
        // Récupérer les métriques des dernières 24h
        LocalDateTime end = LocalDateTime.now();
        LocalDateTime start = end.minusHours(24);
        
        Metric.MetricType type = Metric.MetricType.valueOf(metricType);
        List<Metric> metrics = metricRepository.findByMicroserviceAndTypeAndTimestampBetween(
                microservice, type, start, end);
        
        PredictionDTO prediction = new PredictionDTO();
        prediction.setMicroserviceId(microserviceId);
        prediction.setMicroserviceName(microservice.getName());
        prediction.setMetricType(metricType);
        
        // Algorithme simple de prédiction (moyenne mobile avec tendance)
        List<PredictionDTO.PredictionPoint> predictions = new ArrayList<>();
        if (!metrics.isEmpty()) {
            double avgValue = metrics.stream()
                    .mapToDouble(Metric::getValue)
                    .average()
                    .orElse(0.0);
            
            // Calculer la tendance
            double trend = 0.0;
            if (metrics.size() > 1) {
                double firstHalf = metrics.subList(0, metrics.size() / 2).stream()
                        .mapToDouble(Metric::getValue)
                        .average()
                        .orElse(0.0);
                double secondHalf = metrics.subList(metrics.size() / 2, metrics.size()).stream()
                        .mapToDouble(Metric::getValue)
                        .average()
                        .orElse(0.0);
                trend = (secondHalf - firstHalf) / (metrics.size() / 2.0);
            }
            
            // Générer des prédictions pour les prochaines heures
            for (int i = 1; i <= hoursAhead; i++) {
                double predictedValue = avgValue + (trend * i);
                double confidence = Math.max(0.5, 1.0 - (i * 0.1)); // Confiance diminue avec le temps
                
                PredictionDTO.PredictionPoint point = new PredictionDTO.PredictionPoint();
                point.setTimestamp(System.currentTimeMillis() + (i * 3600000L));
                point.setPredictedValue(predictedValue);
                point.setConfidence(confidence);
                predictions.add(point);
            }
        }
        
        prediction.setPredictions(predictions);
        return prediction;
    }
    
    /**
     * Détecte les anomalies dans les métriques et crée des alertes
     */
    public List<AlertDTO> detectAnomalies(Long microserviceId) {
        Microservice microservice = microserviceRepository.findById(microserviceId)
                .orElseThrow(() -> new RuntimeException("Microservice not found"));
        
        List<AlertDTO> anomalies = new ArrayList<>();
        
        // Vérifier la mémoire (détection de fuite)
        LocalDateTime end = LocalDateTime.now();
        LocalDateTime start = end.minusHours(1);
        List<Metric> memoryMetrics = metricRepository.findByMicroserviceAndTypeAndTimestampBetween(
                microservice, Metric.MetricType.MEMORY_USAGE, start, end);
        
        if (memoryMetrics.size() > 5) {
            double first = memoryMetrics.get(0).getValue();
            double last = memoryMetrics.get(memoryMetrics.size() - 1).getValue();
            double increase = ((last - first) / first) * 100;
            
            if (increase > 20) { // Augmentation de plus de 20%
                AlertDTO alert = new AlertDTO();
                alert.setMicroserviceId(microserviceId);
                alert.setMicroserviceName(microservice.getName());
                alert.setType(Alert.AlertType.MEMORY_LEAK);
                alert.setSeverity(Alert.AlertSeverity.HIGH);
                alert.setMessage("Fuite de mémoire suspectée: augmentation de " + String.format("%.1f", increase) + "%");
                alert.setConfidenceScore(0.75);
                alert.setDetails("Mémoire: " + first + " MB -> " + last + " MB en 1h");
                alert = alertService.createAlert(alert);
                anomalies.add(alert);
            }
        }
        
        // Vérifier le CPU
        List<Metric> cpuMetrics = metricRepository.findByMicroserviceAndTypeAndTimestampBetween(
                microservice, Metric.MetricType.CPU_USAGE, start, end);
        
        if (!cpuMetrics.isEmpty()) {
            double avgCpu = cpuMetrics.stream()
                    .mapToDouble(Metric::getValue)
                    .average()
                    .orElse(0.0);
            
            if (avgCpu > 80) {
                AlertDTO alert = new AlertDTO();
                alert.setMicroserviceId(microserviceId);
                alert.setMicroserviceName(microservice.getName());
                alert.setType(Alert.AlertType.CPU_HIGH);
                alert.setSeverity(Alert.AlertSeverity.MEDIUM);
                alert.setMessage("CPU élevé: " + String.format("%.1f", avgCpu) + "%");
                alert.setConfidenceScore(0.85);
                alert.setDetails("CPU moyen sur 1h: " + avgCpu + "%");
                alert = alertService.createAlert(alert);
                anomalies.add(alert);
            }
        }
        
        return anomalies;
    }
}

