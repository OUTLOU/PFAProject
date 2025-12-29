package com.architecture.pfaproject.repository;

import com.architecture.pfaproject.entity.OrchestrationHistory;
import com.architecture.pfaproject.entity.Microservice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrchestrationHistoryRepository extends JpaRepository<OrchestrationHistory, Long> {
    List<OrchestrationHistory> findByMicroserviceOrderByCreatedAtDesc(Microservice microservice);
}

