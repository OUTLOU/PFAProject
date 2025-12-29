import { Component, OnInit, ChangeDetectorRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MicroserviceService } from '../../services/microservice.service';
import { AlertService } from '../../services/alert.service';
import { Microservice } from '../../models/microservice.model';
import { Alert } from '../../models/alert.model';

@Component({
  selector: 'app-main-dashboard',
  imports: [CommonModule, RouterModule],
  templateUrl: './main-dashboard.html',
  styleUrl: './main-dashboard.css',
})
export class MainDashboard implements OnInit, OnDestroy {
  microservices: Microservice[] = [];
  alerts: Alert[] = [];
  loading = false;
  private refreshInterval: any;
  
  // Expose Math to template
  Math = Math;
  
  stats = {
    totalServices: 0,
    servicesUp: 0,
    servicesDown: 0,
    totalAlerts: 0,
    criticalAlerts: 0,
    avgCpuUsage: 0,
    avgMemoryUsage: 0
  };

  constructor(
    private microserviceService: MicroserviceService,
    private alertService: AlertService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadData();
    // Actualiser toutes les 30 secondes
    this.refreshInterval = setInterval(() => this.loadData(), 30000);
  }

  ngOnDestroy(): void {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }
  }

  loadData(): void {
    this.loading = true;
    console.log('🔄 Chargement des données du dashboard...');
    this.cdr.detectChanges();
    
    let microservicesLoaded = false;
    let alertsLoaded = false;
    
    const checkAllLoaded = () => {
      if (microservicesLoaded && alertsLoaded) {
        this.loading = false;
        this.cdr.detectChanges();
      }
    };
    
    // Charger les microservices
    this.microserviceService.getAllMicroservices().subscribe({
      next: (data) => {
        console.log('✅ Microservices chargés pour le dashboard:', data);
        this.microservices = Array.isArray(data) ? data : [];
        this.calculateStats();
        microservicesLoaded = true;
        checkAllLoaded();
      },
      error: (err) => {
        console.error('❌ Erreur lors du chargement des microservices:', err);
        this.microservices = [];
        this.calculateStats();
        microservicesLoaded = true;
        checkAllLoaded();
      }
    });

    // Charger les alertes
    this.alertService.getUnresolvedAlerts().subscribe({
      next: (data) => {
        console.log('✅ Alertes chargées pour le dashboard:', data);
        this.alerts = Array.isArray(data) ? data : [];
        this.updateAlertStats();
        alertsLoaded = true;
        checkAllLoaded();
      },
      error: (err) => {
        console.error('❌ Erreur lors du chargement des alertes:', err);
        this.alerts = [];
        this.updateAlertStats();
        alertsLoaded = true;
        checkAllLoaded();
      }
    });
  }

  calculateStats(): void {
    this.stats.totalServices = this.microservices.length;
    // Services actifs = UP ou WARN (WARN signifie qu'il y a un problème mais le service fonctionne)
    this.stats.servicesUp = this.microservices.filter(ms => ms.status === 'UP' || ms.status === 'WARN').length;
    this.stats.servicesDown = this.microservices.filter(ms => ms.status === 'DOWN').length;
    
    // Calculer les moyennes de CPU et mémoire (inclure tous les services, même ceux avec 0)
    const allCpuValues = this.microservices.map(ms => ms.cpuUsage || 0);
    const allMemoryValues = this.microservices.map(ms => ms.memoryUsage || 0);
    
    this.stats.avgCpuUsage = allCpuValues.length > 0 
      ? Math.round(allCpuValues.reduce((a, b) => a + b, 0) / allCpuValues.length) 
      : 0;
    this.stats.avgMemoryUsage = allMemoryValues.length > 0 
      ? Math.round(allMemoryValues.reduce((a, b) => a + b, 0) / allMemoryValues.length) 
      : 0;
    
    console.log('📊 Statistiques calculées:', {
      total: this.stats.totalServices,
      up: this.stats.servicesUp,
      down: this.stats.servicesDown,
      avgCpu: this.stats.avgCpuUsage,
      avgMem: this.stats.avgMemoryUsage
    });
    this.cdr.detectChanges();
  }

  updateAlertStats(): void {
    this.stats.totalAlerts = this.alerts.length;
    this.stats.criticalAlerts = this.alerts.filter(a => a.severity === 'CRITICAL').length;
    console.log('🚨 Statistiques d\'alertes mises à jour:', { total: this.stats.totalAlerts, critical: this.stats.criticalAlerts });
    this.cdr.detectChanges();
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'UP': return 'status-up';
      case 'DOWN': return 'status-down';
      case 'WARN': return 'status-warn';
      default: return 'status-unknown';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'UP': return '✅';
      case 'DOWN': return '❌';
      case 'WARN': return '⚠️';
      default: return '❓';
    }
  }

  getSeverityClass(severity: string): string {
    switch (severity) {
      case 'CRITICAL': return 'severity-critical';
      case 'HIGH': return 'severity-high';
      case 'MEDIUM': return 'severity-medium';
      case 'LOW': return 'severity-low';
      default: return '';
    }
  }
}

