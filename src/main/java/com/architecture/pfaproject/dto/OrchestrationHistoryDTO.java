package com.architecture.pfaproject.dto;

import com.architecture.pfaproject.entity.OrchestrationHistory;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrchestrationHistoryDTO {
    private Long id;
    private Long microserviceId;
    private String microserviceName;
    private Long ruleId;
    private String ruleName;
    private OrchestrationHistory.ActionType action;
    private String reason;
    private OrchestrationHistory.ExecutionStatus status;
    private String details;
    private LocalDateTime createdAt;
}

