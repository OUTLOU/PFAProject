package com.architecture.pfaproject.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TopologyDTO {
    private List<TopologyNodeDTO> nodes = new ArrayList<>();
    private List<TopologyEdgeDTO> edges = new ArrayList<>();
}

