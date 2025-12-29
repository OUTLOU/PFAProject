package com.architecture.pfaproject.service;

import com.architecture.pfaproject.dto.OrchestrationHistoryDTO;
import com.architecture.pfaproject.dto.OrchestrationRuleDTO;
import com.architecture.pfaproject.entity.Microservice;
import com.architecture.pfaproject.entity.OrchestrationHistory;
import com.architecture.pfaproject.entity.OrchestrationRule;
import com.architecture.pfaproject.repository.MicroserviceRepository;
import com.architecture.pfaproject.repository.OrchestrationHistoryRepository;
import com.architecture.pfaproject.repository.OrchestrationRuleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class OrchestrationService {
    
    private final OrchestrationRuleRepository ruleRepository;
    private final OrchestrationHistoryRepository historyRepository;
    private final MicroserviceRepository microserviceRepository;
    
    public List<OrchestrationRuleDTO> getAllRules() {
        return ruleRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public OrchestrationRuleDTO createRule(OrchestrationRuleDTO dto) {
        OrchestrationRule rule = new OrchestrationRule();
        rule.setName(dto.getName());
        if (dto.getMicroserviceId() != null) {
            Microservice microservice = microserviceRepository.findById(dto.getMicroserviceId())
                    .orElseThrow(() -> new RuntimeException("Microservice not found"));
            rule.setMicroservice(microservice);
        }
        rule.setType(dto.getType());
        rule.setMetricType(dto.getMetricType());
        rule.setThreshold(dto.getThreshold());
        rule.setDurationMinutes(dto.getDurationMinutes());
        rule.setAction(dto.getAction());
        rule.setEnabled(dto.getEnabled() != null ? dto.getEnabled() : true);
        rule.setDescription(dto.getDescription());
        
        OrchestrationRule saved = ruleRepository.save(rule);
        return convertToDTO(saved);
    }
    
    public void deleteRule(Long id) {
        ruleRepository.deleteById(id);
    }
    
    public List<OrchestrationHistoryDTO> getHistory(Long microserviceId) {
        if (microserviceId != null) {
            Microservice microservice = microserviceRepository.findById(microserviceId)
                    .orElseThrow(() -> new RuntimeException("Microservice not found"));
            return historyRepository.findByMicroserviceOrderByCreatedAtDesc(microservice).stream()
                    .map(this::convertHistoryToDTO)
                    .collect(Collectors.toList());
        }
        return historyRepository.findAll().stream()
                .map(this::convertHistoryToDTO)
                .collect(Collectors.toList());
    }
    
    @Scheduled(fixedRate = 60000) // Toutes les minutes
    public void evaluateRules() {
        List<OrchestrationRule> enabledRules = ruleRepository.findByEnabled(true);
        
        for (OrchestrationRule rule : enabledRules) {
            if (rule.getMicroservice() != null) {
                evaluateRule(rule);
            }
        }
    }
    
    private void evaluateRule(OrchestrationRule rule) {
        Microservice microservice = rule.getMicroservice();
        
        // Simuler l'évaluation (en production, vérifier les métriques réelles)
        boolean shouldTrigger = false;
        String reason = "";
        
        switch (rule.getMetricType()) {
            case CPU_USAGE:
                if (microservice.getCpuUsage() > rule.getThreshold()) {
                    shouldTrigger = true;
                    reason = "CPU usage (" + microservice.getCpuUsage() + "%) dépassé le seuil (" + rule.getThreshold() + "%)";
                }
                break;
            case MEMORY_USAGE:
                if (microservice.getMemoryUsage() > rule.getThreshold()) {
                    shouldTrigger = true;
                    reason = "Memory usage (" + microservice.getMemoryUsage() + "MB) dépassé le seuil (" + rule.getThreshold() + "MB)";
                }
                break;
        }
        
        if (shouldTrigger) {
            executeAction(rule, reason);
        }
    }
    
    private void executeAction(OrchestrationRule rule, String reason) {
        OrchestrationHistory history = new OrchestrationHistory();
        history.setMicroservice(rule.getMicroservice());
        history.setRule(rule);
        history.setAction(convertActionType(rule.getAction()));
        history.setReason(reason);
        history.setStatus(OrchestrationHistory.ExecutionStatus.SUCCESS);
        history.setDetails("Action exécutée automatiquement par l'orchestrateur");
        
        // Exécuter l'action
        switch (rule.getAction()) {
            case ADD_INSTANCE:
                rule.getMicroservice().setInstanceCount(rule.getMicroservice().getInstanceCount() + 1);
                microserviceRepository.save(rule.getMicroservice());
                break;
            case RESTART_SERVICE:
                rule.getMicroservice().setStatus(Microservice.ServiceStatus.UP);
                microserviceRepository.save(rule.getMicroservice());
                break;
        }
        
        historyRepository.save(history);
    }
    
    private OrchestrationHistory.ActionType convertActionType(OrchestrationRule.ActionType actionType) {
        switch (actionType) {
            case ADD_INSTANCE:
                return OrchestrationHistory.ActionType.SCALE_UP;
            case REMOVE_INSTANCE:
                return OrchestrationHistory.ActionType.SCALE_DOWN;
            case RESTART_SERVICE:
                return OrchestrationHistory.ActionType.RESTART;
            default:
                return OrchestrationHistory.ActionType.RESTART;
        }
    }
    
    private OrchestrationRuleDTO convertToDTO(OrchestrationRule rule) {
        OrchestrationRuleDTO dto = new OrchestrationRuleDTO();
        dto.setId(rule.getId());
        dto.setName(rule.getName());
        if (rule.getMicroservice() != null) {
            dto.setMicroserviceId(rule.getMicroservice().getId());
            dto.setMicroserviceName(rule.getMicroservice().getName());
        }
        dto.setType(rule.getType());
        dto.setMetricType(rule.getMetricType());
        dto.setThreshold(rule.getThreshold());
        dto.setDurationMinutes(rule.getDurationMinutes());
        dto.setAction(rule.getAction());
        dto.setEnabled(rule.getEnabled());
        dto.setDescription(rule.getDescription());
        return dto;
    }
    
    private OrchestrationHistoryDTO convertHistoryToDTO(OrchestrationHistory history) {
        OrchestrationHistoryDTO dto = new OrchestrationHistoryDTO();
        dto.setId(history.getId());
        dto.setMicroserviceId(history.getMicroservice().getId());
        dto.setMicroserviceName(history.getMicroservice().getName());
        if (history.getRule() != null) {
            dto.setRuleId(history.getRule().getId());
            dto.setRuleName(history.getRule().getName());
        }
        dto.setAction(history.getAction());
        dto.setReason(history.getReason());
        dto.setStatus(history.getStatus());
        dto.setDetails(history.getDetails());
        dto.setCreatedAt(history.getCreatedAt());
        return dto;
    }
}

