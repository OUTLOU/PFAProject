package com.architecture.pfaproject.repository;

import com.architecture.pfaproject.entity.LogEntry;
import com.architecture.pfaproject.entity.Microservice;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface LogEntryRepository extends JpaRepository<LogEntry, Long> {
    Page<LogEntry> findByMicroservice(Microservice microservice, Pageable pageable);
    List<LogEntry> findByMicroserviceAndLevel(Microservice microservice, LogEntry.LogLevel level);
    List<LogEntry> findByMicroserviceAndCreatedAtBetween(
        Microservice microservice, 
        LocalDateTime start, 
        LocalDateTime end
    );
    Page<LogEntry> findByLevel(LogEntry.LogLevel level, Pageable pageable);
}

