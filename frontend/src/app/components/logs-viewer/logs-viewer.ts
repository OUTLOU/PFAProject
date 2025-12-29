import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LogService } from '../../services/log.service';
import { MicroserviceService } from '../../services/microservice.service';
import { LogEntry } from '../../models/log.model';
import { Microservice } from '../../models/microservice.model';

@Component({
  selector: 'app-logs-viewer',
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './logs-viewer.html',
  styleUrl: './logs-viewer.css',
})
export class LogsViewer implements OnInit, OnDestroy {
  logs: LogEntry[] = [];
  microservices: Microservice[] = [];
  selectedMicroservice: number | null = null;
  selectedLevel: string = 'ALL';
  liveMode = false;
  loading = false;
  error: string | null = null;
  page = 0;
  size = 50;
  totalPages = 0;
  searchTerm = '';
  private refreshInterval: any;

  constructor(
    private logService: LogService,
    private microserviceService: MicroserviceService
  ) {}

  ngOnInit(): void {
    this.loadMicroservices();
    this.loadLogs();
  }

  ngOnDestroy(): void {
    this.stopLiveMode();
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

  loadLogs(): void {
    this.loading = true;
    this.error = null;

    let request;
    if (this.selectedMicroservice) {
      request = this.logService.getLogsByMicroservice(this.selectedMicroservice, this.page, this.size);
    } else if (this.selectedLevel !== 'ALL') {
      request = this.logService.getLogsByLevel(this.selectedLevel, this.page, this.size);
    } else {
      request = this.logService.getLogs(this.page, this.size);
    }

    request.subscribe({
      next: (data) => {
        this.logs = data.content || [];
        this.totalPages = data.totalPages || 0;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Erreur lors du chargement des logs';
        console.error(err);
      }
    });
  }

  toggleLiveMode(): void {
    this.liveMode = !this.liveMode;
    if (this.liveMode) {
      this.startLiveMode();
    } else {
      this.stopLiveMode();
    }
  }

  startLiveMode(): void {
    this.refreshInterval = setInterval(() => {
      this.page = 0; // Revenir à la première page en mode live
      this.loadLogs();
    }, 5000); // Actualiser toutes les 5 secondes
  }

  stopLiveMode(): void {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
      this.refreshInterval = null;
    }
  }

  onFilterChange(): void {
    this.page = 0;
    this.loadLogs();
  }

  onPageChange(newPage: number): void {
    this.page = newPage;
    this.loadLogs();
    window.scrollTo(0, 0);
  }

  getLevelClass(level: string): string {
    switch (level) {
      case 'ERROR': return 'log-error';
      case 'WARN': return 'log-warn';
      case 'INFO': return 'log-info';
      case 'DEBUG': return 'log-debug';
      case 'TRACE': return 'log-trace';
      default: return '';
    }
  }

  getLevelIcon(level: string): string {
    switch (level) {
      case 'ERROR': return '❌';
      case 'WARN': return '⚠️';
      case 'INFO': return 'ℹ️';
      case 'DEBUG': return '🔍';
      case 'TRACE': return '📝';
      default: return '•';
    }
  }

  filteredLogs(): LogEntry[] {
    if (!this.searchTerm) return this.logs;
    const term = this.searchTerm.toLowerCase();
    return this.logs.filter(log => 
      log.message?.toLowerCase().includes(term) ||
      log.microserviceName?.toLowerCase().includes(term) ||
      log.source?.toLowerCase().includes(term)
    );
  }
}

