package com.architecture.pfaproject.repository;

import com.architecture.pfaproject.entity.Metric;
import com.architecture.pfaproject.entity.Microservice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface MetricRepository extends JpaRepository<Metric, Long> {
    List<Metric> findByMicroserviceAndTypeAndTimestampBetween(
        Microservice microservice,
        Metric.MetricType type,
        LocalDateTime start,
        LocalDateTime end
    );
    List<Metric> findByMicroserviceOrderByTimestampDesc(Microservice microservice);
}

