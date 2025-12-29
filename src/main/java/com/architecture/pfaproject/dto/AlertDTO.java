package com.architecture.pfaproject.dto;

import com.architecture.pfaproject.entity.Alert;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AlertDTO {
    private Long id;
    private Long microserviceId;
    private String microserviceName;
    private Alert.AlertType type;
    private Alert.AlertSeverity severity;
    private String message;
    private Double confidenceScore;
    private Boolean resolved;
    private LocalDateTime resolvedAt;
    private String details;
    private LocalDateTime createdAt;
}

