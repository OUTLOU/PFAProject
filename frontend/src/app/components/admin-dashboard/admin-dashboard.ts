import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnInit {
  users: User[] = [];
  stats: any = null;
  loading = false;
  error: string | null = null;
  currentUser: User | null = null;

  constructor(
    private adminService: AdminService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadStats();
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.error = null;
    console.log('🔄 Début du chargement des utilisateurs...');
    
    this.adminService.getAllUsers().subscribe({
      next: (data) => {
        console.log('✅ Utilisateurs chargés avec succès:', data);
        console.log('✅ Type de data:', typeof data, 'Est un tableau?', Array.isArray(data));
        console.log('✅ Nombre d\'utilisateurs:', Array.isArray(data) ? data.length : 0);
        this.users = Array.isArray(data) ? data : [];
        this.loading = false;
        console.log('✅ loading mis à false, users.length =', this.users.length);
        this.cdr.detectChanges(); // Force la détection de changements
      },
      error: (err) => {
        console.error('❌ Erreur lors du chargement des utilisateurs:', err);
        this.loading = false;
        this.error = err?.message || err?.error?.message || 'Erreur lors du chargement des utilisateurs';
        this.users = [];
        this.cdr.detectChanges();
      },
      complete: () => {
        console.log('✅ Chargement des utilisateurs terminé');
        console.log('✅ État final - loading:', this.loading, 'users.length:', this.users.length);
      }
    });
  }

  loadStats(): void {
    this.adminService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des statistiques:', err);
      }
    });
  }

  deleteUser(id: number | undefined): void {
    if (!id) return;
    
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      this.adminService.deleteUser(id).subscribe({
        next: () => {
          this.loadUsers();
          this.loadStats();
        },
        error: (err) => {
          this.error = err.error?.message || 'Erreur lors de la suppression';
        }
      });
    }
  }

  logout(): void {
    this.authService.logout();
  }
}
