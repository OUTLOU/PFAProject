import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MicroserviceService } from '../../services/microservice.service';
import { Microservice } from '../../models/microservice.model';

@Component({
  selector: 'app-microservice-dashboard',
  imports: [CommonModule, RouterModule],
  templateUrl: './microservice-dashboard.html',
  styleUrl: './microservice-dashboard.css',
})
export class MicroserviceDashboard implements OnInit {
  microservices: Microservice[] = [];
  loading = false;
  error: string | null = null;
  actionInProgress: number | null = null;

  constructor(
    private microserviceService: MicroserviceService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadMicroservices();
  }

  loadMicroservices(): void {
    this.loading = true;
    this.error = null;
    this.microservices = [];
    console.log('🔄 Début du chargement des microservices...');
    this.cdr.detectChanges(); // Forcer la mise à jour pour afficher le spinner
    
    this.microserviceService.getAllMicroservices().subscribe({
      next: (data) => {
        console.log('✅ Microservices chargés avec succès:', data);
        this.microservices = Array.isArray(data) ? data : [];
        this.loading = false;
        this.cdr.detectChanges(); // Forcer la mise à jour pour afficher la liste
      },
      error: (err) => {
        console.error('❌ Erreur lors du chargement des microservices:', err);
        this.loading = false;
        this.error = err?.message || err?.error?.message || 'Erreur lors du chargement des microservices';
        this.microservices = [];
        this.cdr.detectChanges(); // Forcer la mise à jour en cas d'erreur
      },
      complete: () => {
        console.log('✅ Chargement des microservices terminé');
        this.loading = false; // S'assurer que loading est false même si next n'a pas été appelé
        this.cdr.detectChanges();
      }
    });
  }

  restartMicroservice(id: number | undefined): void {
    if (!id) return;
    this.actionInProgress = id;
    this.microserviceService.restartMicroservice(id).subscribe({
      next: () => {
        this.actionInProgress = null;
        this.loadMicroservices();
      },
      error: (err) => {
        this.actionInProgress = null;
        this.error = 'Erreur lors du redémarrage';
        console.error(err);
      }
    });
  }

  stopMicroservice(id: number | undefined): void {
    if (!id) return;
    if (!confirm('Êtes-vous sûr de vouloir arrêter ce microservice ?')) return;
    this.actionInProgress = id;
    this.microserviceService.stopMicroservice(id).subscribe({
      next: () => {
        this.actionInProgress = null;
        this.loadMicroservices();
      },
      error: (err) => {
        this.actionInProgress = null;
        this.error = 'Erreur lors de l\'arrêt';
        console.error(err);
      }
    });
  }

  deleteMicroservice(id: number | undefined): void {
    if (!id) return;
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce microservice ?')) return;
    this.microserviceService.deleteMicroservice(id).subscribe({
      next: () => {
        this.loadMicroservices();
      },
      error: (err) => {
        this.error = 'Erreur lors de la suppression';
        console.error(err);
      }
    });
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
}

