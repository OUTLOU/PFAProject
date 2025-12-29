package com.architecture.pfaproject.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PredictionDTO {
    private Long microserviceId;
    private String microserviceName;
    private String metricType; // CPU_USAGE, MEMORY_USAGE, etc.
    private List<PredictionPoint> predictions = new ArrayList<>();
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PredictionPoint {
        private Long timestamp; // Unix timestamp
        private Double predictedValue;
        private Double confidence; // 0.0 à 1.0
    }
}

