package com.architecture.pfaproject.dto;

import com.architecture.pfaproject.entity.LogEntry;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LogEntryDTO {
    private Long id;
    private Long microserviceId;
    private String microserviceName;
    private LogEntry.LogLevel level;
    private String message;
    private String source;
    private String stackTrace;
    private LocalDateTime createdAt;
}

