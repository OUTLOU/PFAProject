import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  loading = false;
  error: string | null = null;
  successMessage: string | null = null;
  deletingId: number | null = null;
  searchTerm: string = '';
  filterRole: string = 'ALL';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
    // Vérifier si on vient d'une création/modification réussie
    const state = history.state;
    if (state?.success) {
      this.showSuccess(state.message || 'Opération réussie !');
    }
  }

  loadUsers(): void {
    this.loading = true;
    this.error = null;
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.applyFilters();
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        console.error('Erreur complète:', err);
        
        let errorMessage = 'Erreur lors du chargement des utilisateurs';
        if (err.error?.message) {
          errorMessage = err.error.message;
        } else if (err.message) {
          errorMessage = err.message;
        }
        
        this.error = errorMessage;
        this.hideErrorAfterDelay();
      }
    });
  }

  applyFilters(): void {
    this.filteredUsers = this.users.filter(user => {
      const matchesSearch = !this.searchTerm || 
        user.firstName?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.lastName?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.email?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.phone?.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesRole = this.filterRole === 'ALL' || user.role === this.filterRole;
      
      return matchesSearch && matchesRole;
    });
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.filterRole = 'ALL';
    this.applyFilters();
  }

  deleteUser(id: number | undefined): void {
    if (!id) return;
    
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      this.deletingId = id;
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.deletingId = null;
          this.showSuccess('Utilisateur supprimé avec succès');
          this.loadUsers();
        },
        error: (err) => {
          this.deletingId = null;
          console.error('Erreur complète:', err);
          
          let errorMessage = 'Erreur lors de la suppression';
          if (err.error?.message) {
            errorMessage = err.error.message;
          } else if (err.message) {
            errorMessage = err.message;
          }
          
          this.error = errorMessage;
          this.hideErrorAfterDelay();
        }
      });
    }
  }

  showSuccess(message: string): void {
    this.successMessage = message;
    setTimeout(() => {
      this.successMessage = null;
    }, 5000);
  }

  hideErrorAfterDelay(): void {
    setTimeout(() => {
      this.error = null;
    }, 5000);
  }

  dismissError(): void {
    this.error = null;
  }

  dismissSuccess(): void {
    this.successMessage = null;
  }

  getRoleBadgeClass(role: string | undefined): string {
    return role === 'ADMIN' ? 'badge-admin' : 'badge-user';
  }
}
