package com.architecture.pfaproject.controller;

import com.architecture.pfaproject.dto.LogEntryDTO;
import com.architecture.pfaproject.entity.LogEntry;
import com.architecture.pfaproject.service.LogService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/logs")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('USER', 'ADMIN')")
public class LogController {
    
    private final LogService logService;
    
    @GetMapping
    public ResponseEntity<Page<LogEntryDTO>> getLogs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size) {
        log.debug("GET /api/logs - Récupération des logs (page: {}, size: {})", page, size);
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(logService.getLogs(pageable));
    }
    
    @GetMapping("/microservice/{microserviceId}")
    public ResponseEntity<Page<LogEntryDTO>> getLogsByMicroservice(
            @PathVariable Long microserviceId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size) {
        log.debug("GET /api/logs/microservice/{} - Récupération des logs du microservice", microserviceId);
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(logService.getLogsByMicroservice(microserviceId, pageable));
    }
    
    @GetMapping("/level/{level}")
    public ResponseEntity<Page<LogEntryDTO>> getLogsByLevel(
            @PathVariable LogEntry.LogLevel level,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size) {
        log.debug("GET /api/logs/level/{} - Récupération des logs par niveau", level);
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(logService.getLogsByLevel(level, pageable));
    }
    
    @GetMapping("/microservice/{microserviceId}/range")
    public ResponseEntity<List<LogEntryDTO>> getLogsByTimeRange(
            @PathVariable Long microserviceId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime end) {
        log.debug("GET /api/logs/microservice/{}/range - Récupération des logs par plage horaire", microserviceId);
        return ResponseEntity.ok(logService.getLogsByTimeRange(microserviceId, start, end));
    }
}

