package com.architecture.pfaproject.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "orchestration_history")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrchestrationHistory extends BaseEntity {
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "microservice_id", nullable = false)
    private Microservice microservice;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "rule_id")
    private OrchestrationRule rule;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ActionType action;
    
    @Column(nullable = false, length = 500)
    private String reason;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ExecutionStatus status;
    
    @Column(length = 1000)
    private String details;
    
    public enum ActionType {
        RESTART, SCALE_UP, SCALE_DOWN, STOP, START
    }
    
    public enum ExecutionStatus {
        SUCCESS, FAILED, PENDING
    }
}

