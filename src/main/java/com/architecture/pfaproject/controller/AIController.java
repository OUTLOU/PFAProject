package com.architecture.pfaproject.controller;

import com.architecture.pfaproject.dto.AlertDTO;
import com.architecture.pfaproject.dto.PredictionDTO;
import com.architecture.pfaproject.service.AIService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('USER', 'ADMIN')")
public class AIController {
    
    private final AIService aiService;
    
    @GetMapping("/predict/{microserviceId}")
    public ResponseEntity<PredictionDTO> predictLoad(
            @PathVariable Long microserviceId,
            @RequestParam(defaultValue = "CPU_USAGE") String metricType,
            @RequestParam(defaultValue = "1") int hoursAhead) {
        log.debug("GET /api/ai/predict/{} - Prédiction de charge", microserviceId);
        return ResponseEntity.ok(aiService.predictLoad(microserviceId, metricType, hoursAhead));
    }
    
    @PostMapping("/detect-anomalies/{microserviceId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<AlertDTO>> detectAnomalies(@PathVariable Long microserviceId) {
        log.debug("POST /api/ai/detect-anomalies/{} - Détection d'anomalies", microserviceId);
        return ResponseEntity.ok(aiService.detectAnomalies(microserviceId));
    }
}

