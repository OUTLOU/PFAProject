package com.architecture.pfaproject.repository;

import com.architecture.pfaproject.entity.Alert;
import com.architecture.pfaproject.entity.Microservice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AlertRepository extends JpaRepository<Alert, Long> {
    List<Alert> findByMicroservice(Microservice microservice);
    List<Alert> findByResolved(Boolean resolved);
    List<Alert> findBySeverity(Alert.AlertSeverity severity);
}

