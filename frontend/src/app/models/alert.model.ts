export interface Alert {
  id?: number;
  microserviceId?: number;
  microserviceName?: string;
  type: 'CPU_HIGH' | 'MEMORY_LEAK' | 'SLOW_RESPONSE' | 'ERROR_SPIKE' | 'DEPENDENCY_FAILURE' | 'PREDICTIVE_ANOMALY';
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  message: string;
  confidenceScore?: number;
  resolved?: boolean;
  resolvedAt?: string;
  details?: string;
  createdAt?: string;
}

