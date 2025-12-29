import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrchestrationService } from '../../services/orchestration.service';
import { MicroserviceService } from '../../services/microservice.service';
import { OrchestrationRule, OrchestrationHistory } from '../../models/orchestration.model';
import { Microservice } from '../../models/microservice.model';

@Component({
  selector: 'app-orchestration',
  imports: [CommonModule, FormsModule],
  templateUrl: './orchestration.html',
  styleUrl: './orchestration.css',
})
export class Orchestration implements OnInit {
  rules: OrchestrationRule[] = [];
  history: OrchestrationHistory[] = [];
  microservices: Microservice[] = [];
  showRuleForm = false;
  editingRule: OrchestrationRule | null = null;
  loading = false;
  error: string | null = null;

  ruleForm: Partial<OrchestrationRule> = {
    name: '',
    type: 'AUTO_SCALE_UP',
    metricType: 'CPU_USAGE',
    threshold: 80,
    durationMinutes: 5,
    action: 'ADD_INSTANCE',
    enabled: true,
    description: ''
  };

  constructor(
    private orchestrationService: OrchestrationService,
    private microserviceService: MicroserviceService
  ) {}

  ngOnInit(): void {
    this.loadRules();
    this.loadHistory();
    this.loadMicroservices();
  }

  loadRules(): void {
    this.loading = true;
    this.orchestrationService.getAllRules().subscribe({
      next: (data) => {
        this.rules = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Erreur lors du chargement des règles';
        console.error(err);
      }
    });
  }

  loadHistory(): void {
    this.orchestrationService.getHistory().subscribe({
      next: (data) => {
        this.history = data.slice(0, 50); // Limiter à 50 dernières actions
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  loadMicroservices(): void {
    this.microserviceService.getAllMicroservices().subscribe({
      next: (data) => {
        this.microservices = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  openRuleForm(rule?: OrchestrationRule): void {
    if (rule) {
      this.editingRule = rule;
      this.ruleForm = { ...rule };
    } else {
      this.editingRule = null;
      this.ruleForm = {
        name: '',
        type: 'AUTO_SCALE_UP',
        metricType: 'CPU_USAGE',
        threshold: 80,
        durationMinutes: 5,
        action: 'ADD_INSTANCE',
        enabled: true,
        description: ''
      };
    }
    this.showRuleForm = true;
  }

  closeRuleForm(): void {
    this.showRuleForm = false;
    this.editingRule = null;
    this.ruleForm = {};
  }

  saveRule(): void {
    if (!this.ruleForm.name || !this.ruleForm.threshold) {
      this.error = 'Veuillez remplir tous les champs requis';
      return;
    }

    const rule: OrchestrationRule = {
      id: this.editingRule?.id,
      name: this.ruleForm.name!,
      microserviceId: this.ruleForm.microserviceId,
      type: this.ruleForm.type!,
      metricType: this.ruleForm.metricType!,
      threshold: this.ruleForm.threshold!,
      durationMinutes: this.ruleForm.durationMinutes!,
      action: this.ruleForm.action!,
      enabled: this.ruleForm.enabled !== undefined ? this.ruleForm.enabled : true,
      description: this.ruleForm.description
    };

    if (this.editingRule) {
      // Update (à implémenter si nécessaire)
      this.closeRuleForm();
      this.loadRules();
    } else {
      this.orchestrationService.createRule(rule).subscribe({
        next: () => {
          this.closeRuleForm();
          this.loadRules();
        },
        error: (err) => {
          this.error = 'Erreur lors de la création de la règle';
          console.error(err);
        }
      });
    }
  }

  deleteRule(id: number | undefined): void {
    if (!id) return;
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette règle ?')) return;
    
    this.orchestrationService.deleteRule(id).subscribe({
      next: () => {
        this.loadRules();
      },
      error: (err) => {
        this.error = 'Erreur lors de la suppression';
        console.error(err);
      }
    });
  }

  getActionLabel(action: string): string {
    const labels: { [key: string]: string } = {
      'ADD_INSTANCE': 'Ajouter une instance',
      'REMOVE_INSTANCE': 'Retirer une instance',
      'RESTART_SERVICE': 'Redémarrer le service',
      'SEND_ALERT': 'Envoyer une alerte'
    };
    return labels[action] || action;
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'SUCCESS': return 'status-success';
      case 'FAILED': return 'status-failed';
      case 'PENDING': return 'status-pending';
      default: return '';
    }
  }
}

