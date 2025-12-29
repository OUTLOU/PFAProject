export interface Microservice {
  id?: number;
  name: string;
  url: string;
  version?: string;
  status: 'UP' | 'DOWN' | 'WARN' | 'UNKNOWN';
  description?: string;
  cpuUsage?: number;
  memoryUsage?: number;
  instanceCount?: number;
  dependencyIds?: number[];
  dependencyNames?: string[];
}

export interface TopologyNode {
  id: string;
  name: string;
  url: string;
  status: 'UP' | 'DOWN' | 'WARN' | 'UNKNOWN';
  cpuUsage?: number;
  memoryUsage?: number;
  dependencies: string[];
}

export interface TopologyEdge {
  source: string;
  target: string;
  type: string;
}

export interface Topology {
  nodes: TopologyNode[];
  edges: TopologyEdge[];
}

