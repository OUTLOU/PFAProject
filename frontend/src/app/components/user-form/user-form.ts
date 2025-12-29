import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { User, UserRole } from '../../models/user.model';

@Component({
  selector: 'app-user-form',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm implements OnInit {
  userForm: FormGroup;
  isEditMode = false;
  userId: number | null = null;
  loading = false;
  error: string | null = null;
  userRoles = Object.values(UserRole);

  constructor(
    private fb: FormBuilder,
    private adminService: AdminService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.userForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.pattern(/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/)]],
      role: [UserRole.USER, [Validators.required]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    console.log('🔍 ngOnInit - ID récupéré:', id);
    if (id) {
      this.isEditMode = true;
      this.userId = +id;
      console.log('🔍 Mode édition activé, userId:', this.userId);
      this.loadUser(this.userId);
    } else {
      console.log('🔍 Mode création (pas d\'ID)');
    }
  }

  loadUser(id: number): void {
    this.loading = true;
    this.error = null;
    console.log('🔄 Chargement de l\'utilisateur ID:', id);
    
    this.adminService.getUserById(id).subscribe({
      next: (user) => {
        console.log('✅ Utilisateur chargé:', user);
        this.userForm.patchValue({
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone || '',
          role: user.role || UserRole.USER
        });
        this.loading = false;
        console.log('✅ Formulaire rempli avec les données de l\'utilisateur');
      },
      error: (err) => {
        this.loading = false;
        console.error('❌ Erreur lors du chargement:', err);
        
        let errorMessage = 'Erreur lors du chargement de l\'utilisateur';
        if (err?.message) {
          errorMessage = err.message;
        } else if (err?.error?.message) {
          errorMessage = err.error.message;
        } else if (err?.status === 404) {
          errorMessage = 'Utilisateur non trouvé';
        } else if (err?.status === 0) {
          errorMessage = 'Impossible de se connecter au serveur. Vérifiez que le backend est démarré sur le port 8087.';
        }
        
        this.error = errorMessage;
        this.hideErrorAfterDelay();
      }
    });
  }

  onSubmit(): void {
    if (this.userForm.valid) {
      this.loading = true;
      this.error = null;
      const userData = this.userForm.value;
      
      console.log('Soumission du formulaire:', userData);
      console.log('Mode édition:', this.isEditMode);

      const operation = this.isEditMode
        ? this.adminService.updateUser(this.userId!, userData)
        : this.adminService.createUser(userData);

      // Utiliser un timeout de sécurité pour réinitialiser le loading
      const loadingTimeout = setTimeout(() => {
        if (this.loading) {
          console.warn('Timeout de sécurité: réinitialisation du loading');
          this.loading = false;
          this.error = 'La requête prend trop de temps. Vérifiez votre connexion.';
        }
      }, 20000); // 20 secondes max

      const subscription = operation.subscribe({
        next: (response) => {
          clearTimeout(loadingTimeout);
          console.log('✅ Réponse du serveur reçue:', response);
          this.loading = false;
          
          // Utiliser setTimeout pour s'assurer que la navigation se fait après le changement de détection
          setTimeout(() => {
            this.router.navigate(['/admin'], {
              state: {
                success: true,
                message: this.isEditMode
                  ? 'Utilisateur mis à jour avec succès !'
                  : 'Utilisateur créé avec succès !'
              }
            }).catch(navError => {
              console.error('Erreur de navigation:', navError);
              // Si la navigation échoue, au moins réinitialiser le loading
              this.loading = false;
            });
          }, 100);
        },
        error: (err) => {
          clearTimeout(loadingTimeout);
          console.error('❌ Erreur lors de la soumission:', err);
          console.error('Type d\'erreur:', typeof err);
          console.error('Erreur complète:', err);
          
          // S'assurer que le loading est toujours réinitialisé
          this.loading = false;
          
          // Extraire le message d'erreur
          let errorMessage = this.isEditMode
            ? 'Erreur lors de la mise à jour'
            : 'Erreur lors de la création';
          
          if (err?.message) {
            errorMessage = err.message;
          } else if (err?.error?.message) {
            errorMessage = err.error.message;
          } else if (typeof err?.error === 'string') {
            errorMessage = err.error;
          } else if (err?.error?.error) {
            errorMessage = err.error.error;
          } else if (err?.status === 0) {
            errorMessage = 'Impossible de se connecter au serveur. Vérifiez que le backend est démarré sur le port 8087.';
          }
          
          this.error = errorMessage;
          this.hideErrorAfterDelay();
        },
        complete: () => {
          clearTimeout(loadingTimeout);
          console.log('✅ Opération terminée avec succès');
        }
      });
      
      // S'assurer que la souscription est nettoyée en cas de destruction du composant
      // (bien que dans ce cas, la navigation devrait se faire avant)
    } else {
      // Marquer tous les champs comme touchés pour afficher les erreurs
      Object.keys(this.userForm.controls).forEach(key => {
        this.userForm.get(key)?.markAsTouched();
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/admin']);
  }

  hideErrorAfterDelay(): void {
    setTimeout(() => {
      this.error = null;
    }, 5000);
  }

  dismissError(): void {
    this.error = null;
  }

  getFieldError(fieldName: string): string {
    const field = this.userForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return `${this.getFieldLabel(fieldName)} est requis`;
      }
      if (field.errors['email']) {
        return 'Email invalide';
      }
      if (field.errors['minlength']) {
        return `${this.getFieldLabel(fieldName)} doit contenir au moins ${field.errors['minlength'].requiredLength} caractères`;
      }
      if (field.errors['pattern']) {
        return 'Format de téléphone invalide';
      }
    }
    return '';
  }

  getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      email: 'L\'email',
      firstName: 'Le prénom',
      lastName: 'Le nom',
      phone: 'Le téléphone',
      role: 'Le rôle'
    };
    return labels[fieldName] || fieldName;
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.userForm.get(fieldName);
    return !!(field?.invalid && field.touched);
  }
}
