package com.architecture.pfaproject.controller;

import com.architecture.pfaproject.dto.MicroserviceDTO;
import com.architecture.pfaproject.dto.TopologyDTO;
import com.architecture.pfaproject.service.MicroserviceService;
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
@RequestMapping("/api/microservices")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('USER', 'ADMIN')")
public class MicroserviceController {
    
    private final MicroserviceService microserviceService;
    
    @GetMapping
    public ResponseEntity<List<MicroserviceDTO>> getAllMicroservices() {
        log.debug("GET /api/microservices - Récupération de tous les microservices");
        return ResponseEntity.ok(microserviceService.getAllMicroservices());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<MicroserviceDTO> getMicroserviceById(@PathVariable Long id) {
        log.debug("GET /api/microservices/{} - Récupération du microservice", id);
        return ResponseEntity.ok(microserviceService.getMicroserviceById(id));
    }
    
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MicroserviceDTO> createMicroservice(@Valid @RequestBody MicroserviceDTO dto) {
        log.debug("POST /api/microservices - Création d'un microservice: {}", dto.getName());
        return ResponseEntity.ok(microserviceService.createMicroservice(dto));
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MicroserviceDTO> updateMicroservice(@PathVariable Long id, @Valid @RequestBody MicroserviceDTO dto) {
        log.debug("PUT /api/microservices/{} - Mise à jour du microservice", id);
        return ResponseEntity.ok(microserviceService.updateMicroservice(id, dto));
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, String>> deleteMicroservice(@PathVariable Long id) {
        log.debug("DELETE /api/microservices/{} - Suppression du microservice", id);
        microserviceService.deleteMicroservice(id);
        return ResponseEntity.ok(Map.of("message", "Microservice supprimé avec succès"));
    }
    
    @PostMapping("/{id}/restart")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MicroserviceDTO> restartMicroservice(@PathVariable Long id) {
        log.debug("POST /api/microservices/{}/restart - Redémarrage du microservice", id);
        return ResponseEntity.ok(microserviceService.restartMicroservice(id));
    }
    
    @PostMapping("/{id}/stop")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MicroserviceDTO> stopMicroservice(@PathVariable Long id) {
        log.debug("POST /api/microservices/{}/stop - Arrêt du microservice", id);
        return ResponseEntity.ok(microserviceService.stopMicroservice(id));
    }
    
    @GetMapping("/topology")
    public ResponseEntity<TopologyDTO> getTopology() {
        log.debug("GET /api/microservices/topology - Récupération de la topologie");
        return ResponseEntity.ok(microserviceService.getTopology());
    }
}

