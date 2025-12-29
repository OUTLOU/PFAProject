package com.architecture.pfaproject.service;

import com.architecture.pfaproject.dto.MicroserviceDTO;
import com.architecture.pfaproject.dto.TopologyDTO;
import com.architecture.pfaproject.dto.TopologyEdgeDTO;
import com.architecture.pfaproject.dto.TopologyNodeDTO;
import com.architecture.pfaproject.entity.Microservice;
import com.architecture.pfaproject.repository.MicroserviceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class MicroserviceService {
    
    private final MicroserviceRepository microserviceRepository;
    
    public List<MicroserviceDTO> getAllMicroservices() {
        return microserviceRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public MicroserviceDTO getMicroserviceById(Long id) {
        Microservice microservice = microserviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Microservice not found with id: " + id));
        return convertToDTO(microservice);
    }
    
    public MicroserviceDTO createMicroservice(MicroserviceDTO dto) {
        if (microserviceRepository.findByName(dto.getName()).isPresent()) {
            throw new RuntimeException("Un microservice avec ce nom existe déjà: " + dto.getName());
        }
        
        Microservice microservice = new Microservice();
        microservice.setName(dto.getName());
        microservice.setUrl(dto.getUrl());
        microservice.setVersion(dto.getVersion());
        microservice.setDescription(dto.getDescription());
        microservice.setStatus(dto.getStatus() != null ? dto.getStatus() : Microservice.ServiceStatus.UNKNOWN);
        microservice.setCpuUsage(dto.getCpuUsage() != null ? dto.getCpuUsage() : 0);
        microservice.setMemoryUsage(dto.getMemoryUsage() != null ? dto.getMemoryUsage() : 0L);
        microservice.setInstanceCount(dto.getInstanceCount() != null ? dto.getInstanceCount() : 1);
        
        // Gérer les dépendances
        if (dto.getDependencyIds() != null && !dto.getDependencyIds().isEmpty()) {
            List<Microservice> dependencies = microserviceRepository.findAllById(dto.getDependencyIds());
            microservice.setDependencies(dependencies);
        }
        
        Microservice saved = microserviceRepository.save(microservice);
        return convertToDTO(saved);
    }
    
    public MicroserviceDTO updateMicroservice(Long id, MicroserviceDTO dto) {
        Microservice microservice = microserviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Microservice not found with id: " + id));
        
        microservice.setUrl(dto.getUrl());
        microservice.setVersion(dto.getVersion());
        microservice.setDescription(dto.getDescription());
        microservice.setStatus(dto.getStatus());
        microservice.setCpuUsage(dto.getCpuUsage());
        microservice.setMemoryUsage(dto.getMemoryUsage());
        microservice.setInstanceCount(dto.getInstanceCount());
        
        // Mettre à jour les dépendances
        if (dto.getDependencyIds() != null) {
            List<Microservice> dependencies = microserviceRepository.findAllById(dto.getDependencyIds());
            microservice.setDependencies(dependencies);
        }
        
        Microservice updated = microserviceRepository.save(microservice);
        return convertToDTO(updated);
    }
    
    public void deleteMicroservice(Long id) {
        if (!microserviceRepository.existsById(id)) {
            throw new RuntimeException("Microservice not found with id: " + id);
        }
        microserviceRepository.deleteById(id);
    }
    
    public MicroserviceDTO restartMicroservice(Long id) {
        Microservice microservice = microserviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Microservice not found with id: " + id));
        
        // Simuler le redémarrage
        microservice.setStatus(Microservice.ServiceStatus.UP);
        
        Microservice updated = microserviceRepository.save(microservice);
        return convertToDTO(updated);
    }
    
    public MicroserviceDTO stopMicroservice(Long id) {
        Microservice microservice = microserviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Microservice not found with id: " + id));
        
        microservice.setStatus(Microservice.ServiceStatus.DOWN);
        
        Microservice updated = microserviceRepository.save(microservice);
        return convertToDTO(updated);
    }
    
    public TopologyDTO getTopology() {
        List<Microservice> microservices = microserviceRepository.findAll();
        
        TopologyDTO topology = new TopologyDTO();
        
        // Créer les nœuds
        List<TopologyNodeDTO> nodes = microservices.stream()
                .map(ms -> {
                    TopologyNodeDTO node = new TopologyNodeDTO();
                    node.setId(ms.getId().toString());
                    node.setName(ms.getName());
                    node.setUrl(ms.getUrl());
                    node.setStatus(ms.getStatus());
                    node.setCpuUsage(ms.getCpuUsage());
                    node.setMemoryUsage(ms.getMemoryUsage());
                    node.setDependencies(ms.getDependencies().stream()
                            .map(dep -> dep.getId().toString())
                            .collect(Collectors.toList()));
                    return node;
                })
                .collect(Collectors.toList());
        
        // Créer les arêtes (dépendances)
        List<TopologyEdgeDTO> edges = new java.util.ArrayList<>();
        for (Microservice ms : microservices) {
            for (Microservice dep : ms.getDependencies()) {
                TopologyEdgeDTO edge = new TopologyEdgeDTO();
                edge.setSource(ms.getId().toString());
                edge.setTarget(dep.getId().toString());
                edge.setType("dependency");
                edges.add(edge);
            }
        }
        
        topology.setNodes(nodes);
        topology.setEdges(edges);
        
        return topology;
    }
    
    private MicroserviceDTO convertToDTO(Microservice microservice) {
        MicroserviceDTO dto = new MicroserviceDTO();
        dto.setId(microservice.getId());
        dto.setName(microservice.getName());
        dto.setUrl(microservice.getUrl());
        dto.setVersion(microservice.getVersion());
        dto.setStatus(microservice.getStatus());
        dto.setDescription(microservice.getDescription());
        dto.setCpuUsage(microservice.getCpuUsage());
        dto.setMemoryUsage(microservice.getMemoryUsage());
        dto.setInstanceCount(microservice.getInstanceCount());
        dto.setDependencyIds(microservice.getDependencies().stream()
                .map(Microservice::getId)
                .collect(Collectors.toList()));
        dto.setDependencyNames(microservice.getDependencies().stream()
                .map(Microservice::getName)
                .collect(Collectors.toList()));
        return dto;
    }
}

