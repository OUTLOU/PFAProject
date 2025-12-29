export interface LogEntry {
  id?: number;
  microserviceId: number;
  microserviceName?: string;
  level: 'ERROR' | 'WARN' | 'INFO' | 'DEBUG' | 'TRACE';
  message: string;
  source?: string;
  stackTrace?: string;
  createdAt?: string;
}

