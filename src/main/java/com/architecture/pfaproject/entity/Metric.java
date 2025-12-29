package com.architecture.pfaproject.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "metrics")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Metric extends BaseEntity {
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "microservice_id", nullable = false)
    private Microservice microservice;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private MetricType type;
    
    @Column(name = "metric_value", nullable = false)
    private Double value;
    
    @Column(nullable = false)
    private LocalDateTime timestamp;
    
    public enum MetricType {
        CPU_USAGE, MEMORY_USAGE, REQUEST_COUNT, RESPONSE_TIME, ERROR_RATE
    }
}

