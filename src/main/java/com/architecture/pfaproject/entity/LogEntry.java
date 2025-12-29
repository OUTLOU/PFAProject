package com.architecture.pfaproject.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "log_entries")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class LogEntry extends BaseEntity {
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "microservice_id", nullable = false)
    private Microservice microservice;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private LogLevel level;
    
    @Column(nullable = false, length = 1000)
    private String message;
    
    @Column(length = 500)
    private String source;
    
    @Column(length = 1000)
    private String stackTrace;
    
    public enum LogLevel {
        ERROR, WARN, INFO, DEBUG, TRACE
    }
}

