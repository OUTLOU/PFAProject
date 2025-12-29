package com.architecture.pfaproject.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "microservices")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Microservice extends BaseEntity {
    
    @Column(nullable = false, unique = true)
    private String name;
    
    @Column(nullable = false)
    private String url;
    
    private String version;
    
    @Enumerated(EnumType.STRING)
    private ServiceStatus status = ServiceStatus.UNKNOWN;
    
    private String description;
    
    private Integer cpuUsage = 0;
    
    private Long memoryUsage = 0L; // en MB
    
    private Integer instanceCount = 1;
    
    @ManyToMany(cascade = {CascadeType.PERSIST, CascadeType.MERGE})
    @JoinTable(
        name = "microservice_dependencies",
        joinColumns = @JoinColumn(name = "microservice_id"),
        inverseJoinColumns = @JoinColumn(name = "dependency_id")
    )
    private List<Microservice> dependencies = new ArrayList<>();
    
    @ManyToMany(mappedBy = "dependencies")
    private List<Microservice> dependents = new ArrayList<>();
    
    public enum ServiceStatus {
        UP, DOWN, WARN, UNKNOWN
    }
}

