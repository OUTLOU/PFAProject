export interface Prediction {
  microserviceId: number;
  microserviceName?: string;
  metricType: string;
  predictions: PredictionPoint[];
}

export interface PredictionPoint {
  timestamp: number;
  predictedValue: number;
  confidence: number;
}

