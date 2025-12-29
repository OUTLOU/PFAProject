package com.architecture.pfaproject.repository;

import com.architecture.pfaproject.entity.Microservice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface MicroserviceRepository extends JpaRepository<Microservice, Long> {
    Optional<Microservice> findByName(String name);
    Optional<Microservice> findByUrl(String url);
}

