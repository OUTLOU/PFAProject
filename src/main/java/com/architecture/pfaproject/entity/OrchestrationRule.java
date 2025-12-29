package com.architecture.pfaproject.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "orchestration_rules")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrchestrationRule extends BaseEntity {
    
    @Column(nullable = false)
    private String name;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "microservice_id")
    private Microservice microservice;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RuleType type;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private MetricType metricType;
    
    @Column(nullable = false)
    private Double threshold;
    
    @Column(nullable = false)
    private Integer durationMinutes; // Durée pendant laquelle le seuil doit être dépassé
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ActionType action;
    
    @Column(nullable = false)
    private Boolean enabled = true;
    
    @Column(length = 1000)
    private String description;
    
    public enum RuleType {
        AUTO_SCALE_UP, AUTO_SCALE_DOWN, RESTART, ALERT
    }
    
    public enum MetricType {
        CPU_USAGE, MEMORY_USAGE, REQUEST_COUNT, ERROR_RATE
    }
    
    public enum ActionType {
        ADD_INSTANCE, REMOVE_INSTANCE, RESTART_SERVICE, SEND_ALERT
    }
}

