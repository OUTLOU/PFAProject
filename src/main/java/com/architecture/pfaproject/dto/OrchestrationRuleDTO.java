package com.architecture.pfaproject.dto;

import com.architecture.pfaproject.entity.OrchestrationRule;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrchestrationRuleDTO {
    private Long id;
    private String name;
    private Long microserviceId;
    private String microserviceName;
    private OrchestrationRule.RuleType type;
    private OrchestrationRule.MetricType metricType;
    private Double threshold;
    private Integer durationMinutes;
    private OrchestrationRule.ActionType action;
    private Boolean enabled;
    private String description;
}

