package com.architecture.pfaproject.dto;

import com.architecture.pfaproject.entity.Microservice;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TopologyNodeDTO {
    private String id;
    private String name;
    private String url;
    private Microservice.ServiceStatus status;
    private Integer cpuUsage;
    private Long memoryUsage;
    private List<String> dependencies = new ArrayList<>(); // IDs des dépendances
}

