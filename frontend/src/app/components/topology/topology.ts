import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MicroserviceService } from '../../services/microservice.service';
import { Topology as TopologyModel, TopologyNode } from '../../models/microservice.model';
import cytoscape from 'cytoscape';

@Component({
  selector: 'app-topology',
  imports: [CommonModule],
  templateUrl: './topology.html',
  styleUrl: './topology.css',
})
export class TopologyComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('cy', { static: false }) cyContainer!: ElementRef;
  
  topology: TopologyModel | null = null;
  loading = false;
  error: string | null = null;
  selectedNode: TopologyNode | null = null;
  private cy: any = null;

  constructor(
    private microserviceService: MicroserviceService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTopology();
  }

  ngAfterViewInit(): void {
    // Le graphe sera initialisé après le chargement des données
  }

  ngOnDestroy(): void {
    if (this.cy) {
      this.cy.destroy();
    }
  }

  loadTopology(): void {
    this.loading = true;
    this.error = null;
    this.topology = null;
    console.log('🔄 Début du chargement de la topologie...');
    this.cdr.detectChanges(); // Forcer la mise à jour pour afficher le spinner
    
    this.microserviceService.getTopology().subscribe({
      next: (data) => {
        console.log('✅ Topologie chargée avec succès:', data);
        this.topology = data;
        this.loading = false;
        this.cdr.detectChanges(); // Forcer la mise à jour avant d'initialiser Cytoscape
        // Attendre que la vue soit mise à jour avant d'initialiser Cytoscape
        setTimeout(() => {
          this.initCytoscape();
          this.cdr.detectChanges(); // Forcer la mise à jour après l'initialisation
        }, 200);
      },
      error: (err) => {
        console.error('❌ Erreur lors du chargement de la topologie:', err);
        this.loading = false;
        this.error = err?.message || err?.error?.message || 'Erreur lors du chargement de la topologie';
        this.topology = null;
        this.cdr.detectChanges(); // Forcer la mise à jour en cas d'erreur
      },
      complete: () => {
        console.log('✅ Chargement de la topologie terminé');
        this.loading = false; // S'assurer que loading est false
        this.cdr.detectChanges();
      }
    });
  }

  initCytoscape(): void {
    if (!this.topology || !this.cyContainer?.nativeElement) {
      console.warn('⚠️ Impossible d\'initialiser Cytoscape: topology ou container manquant');
      return;
    }

    // Détruire l'instance précédente si elle existe
    if (this.cy) {
      this.cy.destroy();
      this.cy = null;
    }

    const elements: any[] = [];

    // Ajouter les nœuds
    if (this.topology.nodes && this.topology.nodes.length > 0) {
      this.topology.nodes.forEach(node => {
        elements.push({
          data: {
            id: node.id,
            label: node.name,
            status: node.status || 'UNKNOWN',
            cpuUsage: node.cpuUsage || 0,
            memoryUsage: node.memoryUsage || 0,
            url: node.url || ''
          }
        });
      });
    }

    // Ajouter les arêtes
    if (this.topology.edges && this.topology.edges.length > 0) {
      this.topology.edges.forEach(edge => {
        elements.push({
          data: {
            id: `${edge.source}-${edge.target}`,
            source: edge.source,
            target: edge.target,
            type: edge.type || 'dependency'
          }
        });
      });
    }

    if (elements.length === 0) {
      console.warn('⚠️ Aucun élément à afficher dans la topologie');
      this.error = 'Aucune donnée de topologie disponible';
      this.cdr.detectChanges();
      return;
    }

    try {
      this.cy = cytoscape({
      container: this.cyContainer.nativeElement,
      elements: elements,
      style: [
        {
          selector: 'node',
          style: {
            'background-color': (ele: any) => {
              const status = ele.data('status');
              if (status === 'UP') return '#10b981';
              if (status === 'DOWN') return '#ef4444';
              if (status === 'WARN') return '#f59e0b';
              return '#6b7280';
            },
            'label': 'data(label)',
            'width': 60,
            'height': 60,
            'shape': 'round-rectangle',
            'text-valign': 'center',
            'text-halign': 'center',
            'color': '#fff',
            'font-size': '12px',
            'font-weight': 'bold',
            'border-width': 2,
            'border-color': '#fff'
          }
        },
        {
          selector: 'edge',
          style: {
            'width': 2,
            'line-color': '#9ca3af',
            'target-arrow-color': '#9ca3af',
            'target-arrow-shape': 'triangle',
            'curve-style': 'bezier'
          }
        }
      ],
      layout: {
        name: 'cose',
        animate: true,
        animationDuration: 1000,
        fit: true,
        padding: 30
      }
    });

    // Gérer le clic sur un nœud
    this.cy.on('tap', 'node', (evt: any) => {
      const nodeData = evt.target.data();
      this.selectedNode = this.topology!.nodes.find(n => n.id === nodeData.id) || null;
      this.cdr.detectChanges();
    });

    // Gérer le clic sur le fond pour désélectionner
    this.cy.on('tap', (evt: any) => {
      if (evt.target === this.cy) {
        this.selectedNode = null;
        this.cdr.detectChanges();
      }
    });

    console.log('✅ Cytoscape initialisé avec succès');
    } catch (error) {
      console.error('❌ Erreur lors de l\'initialisation de Cytoscape:', error);
      this.error = 'Erreur lors de l\'affichage de la topologie';
      this.cdr.detectChanges();
    }
  }

  closeDetails(): void {
    this.selectedNode = null;
    this.cdr.detectChanges();
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'UP': return '#10b981';
      case 'DOWN': return '#ef4444';
      case 'WARN': return '#f59e0b';
      default: return '#6b7280';
    }
  }
}

