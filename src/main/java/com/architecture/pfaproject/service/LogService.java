package com.architecture.pfaproject.service;

import com.architecture.pfaproject.dto.LogEntryDTO;
import com.architecture.pfaproject.entity.LogEntry;
import com.architecture.pfaproject.entity.Microservice;
import com.architecture.pfaproject.repository.LogEntryRepository;
import com.architecture.pfaproject.repository.MicroserviceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class LogService {
    
    private final LogEntryRepository logEntryRepository;
    private final MicroserviceRepository microserviceRepository;
    
    public Page<LogEntryDTO> getLogs(Pageable pageable) {
        return logEntryRepository.findAll(pageable)
                .map(this::convertToDTO);
    }
    
    public Page<LogEntryDTO> getLogsByMicroservice(Long microserviceId, Pageable pageable) {
        Microservice microservice = microserviceRepository.findById(microserviceId)
                .orElseThrow(() -> new RuntimeException("Microservice not found"));
        return logEntryRepository.findByMicroservice(microservice, pageable)
                .map(this::convertToDTO);
    }
    
    public Page<LogEntryDTO> getLogsByLevel(LogEntry.LogLevel level, Pageable pageable) {
        return logEntryRepository.findByLevel(level, pageable)
                .map(this::convertToDTO);
    }
    
    public List<LogEntryDTO> getLogsByTimeRange(Long microserviceId, LocalDateTime start, LocalDateTime end) {
        Microservice microservice = microserviceRepository.findById(microserviceId)
                .orElseThrow(() -> new RuntimeException("Microservice not found"));
        return logEntryRepository.findByMicroserviceAndCreatedAtBetween(microservice, start, end)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public LogEntryDTO createLog(LogEntryDTO dto) {
        Microservice microservice = microserviceRepository.findById(dto.getMicroserviceId())
                .orElseThrow(() -> new RuntimeException("Microservice not found"));
        
        LogEntry logEntry = new LogEntry();
        logEntry.setMicroservice(microservice);
        logEntry.setLevel(dto.getLevel());
        logEntry.setMessage(dto.getMessage());
        logEntry.setSource(dto.getSource());
        logEntry.setStackTrace(dto.getStackTrace());
        
        LogEntry saved = logEntryRepository.save(logEntry);
        return convertToDTO(saved);
    }
    
    private LogEntryDTO convertToDTO(LogEntry logEntry) {
        LogEntryDTO dto = new LogEntryDTO();
        dto.setId(logEntry.getId());
        dto.setMicroserviceId(logEntry.getMicroservice().getId());
        dto.setMicroserviceName(logEntry.getMicroservice().getName());
        dto.setLevel(logEntry.getLevel());
        dto.setMessage(logEntry.getMessage());
        dto.setSource(logEntry.getSource());
        dto.setStackTrace(logEntry.getStackTrace());
        dto.setCreatedAt(logEntry.getCreatedAt());
        return dto;
    }
}

