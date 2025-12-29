package com.architecture.pfaproject.repository;

import com.architecture.pfaproject.entity.OrchestrationRule;
import com.architecture.pfaproject.entity.Microservice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrchestrationRuleRepository extends JpaRepository<OrchestrationRule, Long> {
    List<OrchestrationRule> findByMicroservice(Microservice microservice);
    List<OrchestrationRule> findByEnabled(Boolean enabled);
}

