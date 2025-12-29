package com.architecture.pfaproject.controller;

import com.architecture.pfaproject.dto.OrchestrationHistoryDTO;
import com.architecture.pfaproject.dto.OrchestrationRuleDTO;
import com.architecture.pfaproject.service.OrchestrationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/orchestration")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('USER', 'ADMIN')")
public class OrchestrationController {
    
    private final OrchestrationService orchestrationService;
    
    @GetMapping("/rules")
    public ResponseEntity<List<OrchestrationRuleDTO>> getAllRules() {
        log.debug("GET /api/orchestration/rules - Récupération de toutes les règles");
        return ResponseEntity.ok(orchestrationService.getAllRules());
    }
    
    @PostMapping("/rules")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<OrchestrationRuleDTO> createRule(@Valid @RequestBody OrchestrationRuleDTO dto) {
        log.debug("POST /api/orchestration/rules - Création d'une règle d'orchestration");
        return ResponseEntity.ok(orchestrationService.createRule(dto));
    }
    
    @DeleteMapping("/rules/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, String>> deleteRule(@PathVariable Long id) {
        log.debug("DELETE /api/orchestration/rules/{} - Suppression d'une règle", id);
        orchestrationService.deleteRule(id);
        return ResponseEntity.ok(Map.of("message", "Règle supprimée avec succès"));
    }
    
    @GetMapping("/history")
    public ResponseEntity<List<OrchestrationHistoryDTO>> getHistory(
            @RequestParam(required = false) Long microserviceId) {
        log.debug("GET /api/orchestration/history - Récupération de l'historique");
        return ResponseEntity.ok(orchestrationService.getHistory(microserviceId));
    }
}

