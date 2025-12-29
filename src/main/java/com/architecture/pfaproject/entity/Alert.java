package com.architecture.pfaproject.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "alerts")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Alert extends BaseEntity {
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "microservice_id")
    private Microservice microservice;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AlertType type;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AlertSeverity severity;
    
    @Column(nullable = false, length = 500)
    private String message;
    
    @Column(nullable = false)
    private Double confidenceScore = 0.0; // Score de confiance de l'IA (0.0 à 1.0)
    
    @Column(nullable = false)
    private Boolean resolved = false;
    
    private LocalDateTime resolvedAt;
    
    @Column(length = 1000)
    private String details;
    
    public enum AlertType {
        CPU_HIGH, MEMORY_LEAK, SLOW_RESPONSE, ERROR_SPIKE, DEPENDENCY_FAILURE, PREDICTIVE_ANOMALY
    }
    
    public enum AlertSeverity {
        CRITICAL, HIGH, MEDIUM, LOW
    }
}

