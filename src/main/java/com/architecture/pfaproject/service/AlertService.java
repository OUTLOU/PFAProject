package com.architecture.pfaproject.service;

import com.architecture.pfaproject.dto.AlertDTO;
import com.architecture.pfaproject.entity.Alert;
import com.architecture.pfaproject.entity.Microservice;
import com.architecture.pfaproject.repository.AlertRepository;
import com.architecture.pfaproject.repository.MicroserviceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class AlertService {
    
    private final AlertRepository alertRepository;
    private final MicroserviceRepository microserviceRepository;
    
    public List<AlertDTO> getAllAlerts() {
        return alertRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<AlertDTO> getUnresolvedAlerts() {
        return alertRepository.findByResolved(false).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<AlertDTO> getAlertsByMicroservice(Long microserviceId) {
        Microservice microservice = microserviceRepository.findById(microserviceId)
                .orElseThrow(() -> new RuntimeException("Microservice not found"));
        return alertRepository.findByMicroservice(microservice).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public AlertDTO resolveAlert(Long id) {
        Alert alert = alertRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Alert not found"));
        alert.setResolved(true);
        alert.setResolvedAt(LocalDateTime.now());
        Alert updated = alertRepository.save(alert);
        return convertToDTO(updated);
    }
    
    public AlertDTO createAlert(AlertDTO dto) {
        Microservice microservice = dto.getMicroserviceId() != null ?
                microserviceRepository.findById(dto.getMicroserviceId())
                        .orElse(null) : null;
        
        Alert alert = new Alert();
        alert.setMicroservice(microservice);
        alert.setType(dto.getType());
        alert.setSeverity(dto.getSeverity());
        alert.setMessage(dto.getMessage());
        alert.setConfidenceScore(dto.getConfidenceScore() != null ? dto.getConfidenceScore() : 0.0);
        alert.setResolved(false);
        alert.setDetails(dto.getDetails());
        
        Alert saved = alertRepository.save(alert);
        return convertToDTO(saved);
    }
    
    public List<AlertDTO> generateTestAlerts(Long microserviceId) {
        Microservice microservice = microserviceRepository.findById(microserviceId)
                .orElseThrow(() -> new RuntimeException("Microservice not found"));
        
        List<AlertDTO> testAlerts = new java.util.ArrayList<>();
        
        // Alerte CRITICAL - CPU élevé
        AlertDTO alert1 = new AlertDTO();
        alert1.setMicroserviceId(microserviceId);
        alert1.setType(Alert.AlertType.CPU_HIGH);
        alert1.setSeverity(Alert.AlertSeverity.CRITICAL);
        alert1.setMessage("Utilisation CPU critique détectée: 95%");
        alert1.setConfidenceScore(0.92);
        alert1.setDetails("L'utilisation CPU a dépassé le seuil critique de 90% pendant plus de 5 minutes. Action recommandée: Scale-up immédiat.");
        testAlerts.add(createAlert(alert1));
        
        // Alerte HIGH - Fuite mémoire
        AlertDTO alert2 = new AlertDTO();
        alert2.setMicroserviceId(microserviceId);
        alert2.setType(Alert.AlertType.MEMORY_LEAK);
        alert2.setSeverity(Alert.AlertSeverity.HIGH);
        alert2.setMessage("Fuite mémoire détectée: utilisation croissante observée");
        alert2.setConfidenceScore(0.85);
        alert2.setDetails("La consommation mémoire augmente de manière constante (+15% par heure). Analyse des threads recommandée.");
        testAlerts.add(createAlert(alert2));
        
        // Alerte MEDIUM - Réponse lente
        AlertDTO alert3 = new AlertDTO();
        alert3.setMicroserviceId(microserviceId);
        alert3.setType(Alert.AlertType.SLOW_RESPONSE);
        alert3.setSeverity(Alert.AlertSeverity.MEDIUM);
        alert3.setMessage("Temps de réponse anormalement élevé: 2.5s (seuil: 1s)");
        alert3.setConfidenceScore(0.78);
        alert3.setDetails("Le temps de réponse moyen a augmenté de 150% sur la dernière heure. Vérification des dépendances recommandée.");
        testAlerts.add(createAlert(alert3));
        
        // Alerte LOW - Anomalie prédictive
        AlertDTO alert4 = new AlertDTO();
        alert4.setMicroserviceId(microserviceId);
        alert4.setType(Alert.AlertType.PREDICTIVE_ANOMALY);
        alert4.setSeverity(Alert.AlertSeverity.LOW);
        alert4.setMessage("Anomalie prédictive détectée dans les métriques");
        alert4.setConfidenceScore(0.65);
        alert4.setDetails("Le modèle IA a détecté une tendance anormale dans les métriques. Monitoring renforcé recommandé.");
        testAlerts.add(createAlert(alert4));
        
        return testAlerts;
    }
    
    private AlertDTO convertToDTO(Alert alert) {
        AlertDTO dto = new AlertDTO();
        dto.setId(alert.getId());
        if (alert.getMicroservice() != null) {
            dto.setMicroserviceId(alert.getMicroservice().getId());
            dto.setMicroserviceName(alert.getMicroservice().getName());
        }
        dto.setType(alert.getType());
        dto.setSeverity(alert.getSeverity());
        dto.setMessage(alert.getMessage());
        dto.setConfidenceScore(alert.getConfidenceScore());
        dto.setResolved(alert.getResolved());
        dto.setResolvedAt(alert.getResolvedAt());
        dto.setDetails(alert.getDetails());
        dto.setCreatedAt(alert.getCreatedAt());
        return dto;
    }
}

