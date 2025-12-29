export interface OrchestrationRule {
  id?: number;
  name: string;
  microserviceId?: number;
  microserviceName?: string;
  type: 'AUTO_SCALE_UP' | 'AUTO_SCALE_DOWN' | 'RESTART' | 'ALERT';
  metricType: 'CPU_USAGE' | 'MEMORY_USAGE' | 'REQUEST_COUNT' | 'ERROR_RATE';
  threshold: number;
  durationMinutes: number;
  action: 'ADD_INSTANCE' | 'REMOVE_INSTANCE' | 'RESTART_SERVICE' | 'SEND_ALERT';
  enabled?: boolean;
  description?: string;
}

export interface OrchestrationHistory {
  id?: number;
  microserviceId: number;
  microserviceName?: string;
  ruleId?: number;
  ruleName?: string;
  action: 'RESTART' | 'SCALE_UP' | 'SCALE_DOWN' | 'STOP' | 'START';
  reason: string;
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
  details?: string;
  createdAt?: string;
}

