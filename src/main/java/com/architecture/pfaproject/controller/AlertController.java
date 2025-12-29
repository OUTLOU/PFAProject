package com.architecture.pfaproject.controller;

import com.architecture.pfaproject.dto.AlertDTO;
import com.architecture.pfaproject.service.AlertService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/alerts")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('USER', 'ADMIN')")
public class AlertController {
    
    private final AlertService alertService;
    
    @GetMapping
    public ResponseEntity<List<AlertDTO>> getAllAlerts() {
        log.debug("GET /api/alerts - Récupération de toutes les alertes");
        return ResponseEntity.ok(alertService.getAllAlerts());
    }
    
    @GetMapping("/unresolved")
    public ResponseEntity<List<AlertDTO>> getUnresolvedAlerts() {
        log.debug("GET /api/alerts/unresolved - Récupération des alertes non résolues");
        return ResponseEntity.ok(alertService.getUnresolvedAlerts());
    }
    
    @GetMapping("/microservice/{microserviceId}")
    public ResponseEntity<List<AlertDTO>> getAlertsByMicroservice(@PathVariable Long microserviceId) {
        log.debug("GET /api/alerts/microservice/{} - Récupération des alertes du microservice", microserviceId);
        return ResponseEntity.ok(alertService.getAlertsByMicroservice(microserviceId));
    }
    
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<AlertDTO> createAlert(@RequestBody AlertDTO alertDTO) {
        log.debug("POST /api/alerts - Création d'une alerte");
        return ResponseEntity.ok(alertService.createAlert(alertDTO));
    }
    
    @PostMapping("/{id}/resolve")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<AlertDTO> resolveAlert(@PathVariable Long id) {
        log.debug("POST /api/alerts/{}/resolve - Résolution de l'alerte", id);
        return ResponseEntity.ok(alertService.resolveAlert(id));
    }
    
    @PostMapping("/test/generate/{microserviceId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<AlertDTO>> generateTestAlerts(@PathVariable Long microserviceId) {
        log.debug("POST /api/alerts/test/generate/{} - Génération d'alertes de test", microserviceId);
        return ResponseEntity.ok(alertService.generateTestAlerts(microserviceId));
    }
}

