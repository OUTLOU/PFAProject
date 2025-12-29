import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AIService } from '../../services/ai.service';
import { MicroserviceService } from '../../services/microservice.service';
import { AlertService } from '../../services/alert.service';
import { Microservice } from '../../models/microservice.model';
import { Prediction } from '../../models/prediction.model';
import { Alert } from '../../models/alert.model';

@Component({
  selector: 'app-ai-analysis',
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-analysis.html',
  styleUrl: './ai-analysis.css',
})
export class AIAnalysis implements OnInit {
  microservices: Microservice[] = [];
  selectedMicroservice: Microservice | null = null;
  prediction: Prediction | null = null;
  anomalies: Alert[] = [];
  loading = false;
  predicting = false;
  detecting = false;
  error: string | null = null;
  metricType = 'CPU_USAGE';
  hoursAhead = 1;

  constructor(
    private aiService: AIService,
    private microserviceService: MicroserviceService,
    private alertService: AlertService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    // Charger les microservices d'abord, puis les alertes seront chargées automatiquement
    this.loadMicroservices();
  }

  loadMicroservices(): void {
    this.microserviceService.getAllMicroservices().subscribe({
      next: (data) => {
        console.log('✅ Microservices chargés pour analyse:', data);
        this.microservices = Array.isArray(data) ? data : [];
        if (this.microservices.length > 0) {
          this.selectedMicroservice = this.microservices[0];
        }
        // Recharger les alertes après le chargement des microservices
        this.loadAnomalies();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('❌ Erreur lors du chargement des microservices:', err);
        this.error = err?.message || err?.error?.message || 'Erreur lors du chargement des microservices';
        this.microservices = [];
        this.cdr.detectChanges();
      }
    });
  }

  loadAnomalies(): void {
    this.loading = true;
    this.error = null;
    console.log('🔄 Chargement des anomalies...');
    this.cdr.detectChanges();
    
    // Utiliser getUnresolvedAlerts() pour charger uniquement les alertes non résolues
    this.alertService.getUnresolvedAlerts().subscribe({
      next: (data) => {
        console.log('✅ Anomalies chargées:', data);
        // Filtrer uniquement celles avec un score de confiance > 0.5
        this.anomalies = Array.isArray(data) 
          ? data.filter(a => a.confidenceScore && a.confidenceScore > 0.5)
          : [];
        // Trier par score de confiance décroissant
        this.anomalies.sort((a, b) => (b.confidenceScore || 0) - (a.confidenceScore || 0));
        this.loading = false;
        console.log(`📊 ${this.anomalies.length} anomalies affichées`);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('❌ Erreur lors du chargement des anomalies:', err);
        this.loading = false;
        this.error = err?.message || err?.error?.message || 'Erreur lors du chargement des anomalies';
        this.anomalies = [];
        this.cdr.detectChanges();
      },
      complete: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  predictLoad(): void {
    if (!this.selectedMicroservice?.id) {
      this.error = 'Veuillez sélectionner un microservice';
      this.cdr.detectChanges();
      return;
    }
    
    this.predicting = true;
    this.error = null;
    this.prediction = null;
    console.log('🔄 Prédiction de charge pour:', this.selectedMicroservice.id);
    this.cdr.detectChanges();
    
    this.aiService.predictLoad(this.selectedMicroservice.id, this.metricType, this.hoursAhead).subscribe({
      next: (data) => {
        console.log('✅ Prédiction reçue:', data);
        this.prediction = data;
        this.predicting = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('❌ Erreur lors de la prédiction:', err);
        this.predicting = false;
        this.error = err?.message || err?.error?.message || 'Erreur lors de la prédiction';
        this.prediction = null;
        this.cdr.detectChanges();
      },
      complete: () => {
        this.predicting = false;
        this.cdr.detectChanges();
      }
    });
  }

  detectAnomalies(): void {
    if (!this.selectedMicroservice?.id) {
      this.error = 'Veuillez sélectionner un microservice';
      this.cdr.detectChanges();
      return;
    }
    
    this.detecting = true;
    this.error = null;
    console.log('🔄 Détection d\'anomalies pour:', this.selectedMicroservice.id);
    this.cdr.detectChanges();
    
    this.aiService.detectAnomalies(this.selectedMicroservice.id).subscribe({
      next: (data) => {
        console.log('✅ Anomalies détectées:', data);
        const newAnomalies = Array.isArray(data) ? data : [];
        this.anomalies = [...this.anomalies, ...newAnomalies];
        this.anomalies.sort((a, b) => (b.confidenceScore || 0) - (a.confidenceScore || 0));
        this.detecting = false;
        this.cdr.detectChanges();
        // Recharger les anomalies depuis le serveur
        setTimeout(() => this.loadAnomalies(), 500);
      },
      error: (err) => {
        console.error('❌ Erreur lors de la détection:', err);
        this.detecting = false;
        this.error = err?.message || err?.error?.message || 'Erreur lors de la détection';
        this.cdr.detectChanges();
      },
      complete: () => {
        this.detecting = false;
        this.cdr.detectChanges();
      }
    });
  }

  resolveAlert(alert: Alert): void {
    if (!alert.id) return;
    this.alertService.resolveAlert(alert.id).subscribe({
      next: () => {
        console.log('✅ Alerte résolue:', alert.id);
        this.loadAnomalies();
      },
      error: (err) => {
        console.error('❌ Erreur lors de la résolution:', err);
        this.error = err?.message || err?.error?.message || 'Erreur lors de la résolution';
        this.cdr.detectChanges();
      }
    });
  }

  getSeverityColor(severity: string): string {
    switch (severity) {
      case 'CRITICAL': return '#ef4444';
      case 'HIGH': return '#f59e0b';
      case 'MEDIUM': return '#3b82f6';
      case 'LOW': return '#10b981';
      default: return '#6b7280';
    }
  }

  getTypeLabel(type: string): string {
    const labels: { [key: string]: string } = {
      'CPU_HIGH': 'CPU Élevé',
      'MEMORY_LEAK': 'Fuite de Mémoire',
      'SLOW_RESPONSE': 'Réponse Lente',
      'ERROR_SPIKE': 'Pic d\'Erreurs',
      'DEPENDENCY_FAILURE': 'Échec de Dépendance',
      'PREDICTIVE_ANOMALY': 'Anomalie Prédictive'
    };
    return labels[type] || type;
  }

  formatTimestamp(timestamp: number): Date {
    // Si le timestamp est en millisecondes (13 chiffres), utiliser tel quel
    // Sinon, multiplier par 1000 pour convertir de secondes en millisecondes
    const ts = timestamp > 1000000000000 ? timestamp : timestamp * 1000;
    return new Date(ts);
  }
}

