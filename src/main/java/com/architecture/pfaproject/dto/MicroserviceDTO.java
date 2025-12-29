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
public class MicroserviceDTO {
    private Long id;
    private String name;
    private String url;
    private String version;
    private Microservice.ServiceStatus status;
    private String description;
    private Integer cpuUsage;
    private Long memoryUsage;
    private Integer instanceCount;
    private List<Long> dependencyIds = new ArrayList<>();
    private List<String> dependencyNames = new ArrayList<>();
}

