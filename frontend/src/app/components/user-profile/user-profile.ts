import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UserProfileService } from '../../services/user-profile.service';
import { AuthService } from '../../services/auth.service';
import { User, UserRole } from '../../models/user.model';

@Component({
  selector: 'app-user-profile',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfile implements OnInit {
  profileForm: FormGroup;
  passwordForm: FormGroup;
  loading = false;
  changingPassword = false;
  error: string | null = null;
  successMessage: string | null = null;
  passwordError: string | null = null;
  passwordSuccess: string | null = null;
  currentUser: User | null = null;
  showPasswordForm = false;

  constructor(
    private fb: FormBuilder,
    private userProfileService: UserProfileService,
    private authService: AuthService,
    private router: Router
  ) {
    this.profileForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.pattern(/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/)]]
    });

    this.passwordForm = this.fb.group({
      oldPassword: ['', [Validators.required]],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.loading = true;
    this.userProfileService.getCurrentUserProfile().subscribe({
      next: (user) => {
        this.currentUser = user;
        this.profileForm.patchValue({
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone || ''
        });
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Erreur lors du chargement du profil';
      }
    });
  }

  onSubmit(): void {
    if (this.profileForm.valid) {
      this.loading = true;
      this.error = null;
      this.successMessage = null;

      const formData = this.profileForm.value;
      const userData: User = {
        ...this.currentUser!,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone
      };

      this.userProfileService.updateCurrentUserProfile(userData).subscribe({
        next: (updatedUser) => {
          this.loading = false;
          this.currentUser = updatedUser;
          this.authService.setCurrentUser(updatedUser);
          this.successMessage = 'Profil mis à jour avec succès !';
          setTimeout(() => {
            this.successMessage = null;
          }, 5000);
        },
        error: (err) => {
          this.loading = false;
          this.error = err.error?.message || 'Erreur lors de la mise à jour du profil';
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/user']);
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.profileForm.get(fieldName);
    return !!(field?.invalid && field.touched);
  }

  getFieldError(fieldName: string): string {
    const field = this.profileForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return `${this.getFieldLabel(fieldName)} est requis`;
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
      firstName: 'Le prénom',
      lastName: 'Le nom',
      phone: 'Le téléphone'
    };
    return labels[fieldName] || fieldName;
  }

  togglePasswordForm(): void {
    this.showPasswordForm = !this.showPasswordForm;
    if (!this.showPasswordForm) {
      this.passwordForm.reset();
      this.passwordError = null;
      this.passwordSuccess = null;
    }
  }

  onChangePassword(): void {
    if (this.passwordForm.valid) {
      this.changingPassword = true;
      this.passwordError = null;
      this.passwordSuccess = null;

      const { oldPassword, newPassword } = this.passwordForm.value;

      this.userProfileService.changePassword(oldPassword, newPassword).subscribe({
        next: (response) => {
          this.changingPassword = false;
          this.passwordSuccess = response.message || 'Mot de passe modifié avec succès !';
          this.passwordForm.reset();
          setTimeout(() => {
            this.showPasswordForm = false;
            this.passwordSuccess = null;
          }, 3000);
        },
        error: (err) => {
          this.changingPassword = false;
          this.passwordError = err.error?.message || 'Erreur lors du changement de mot de passe';
        }
      });
    }
  }

  passwordMatchValidator(form: FormGroup): { [key: string]: boolean } | null {
    const newPassword = form.get('newPassword');
    const confirmPassword = form.get('confirmPassword');
    
    if (newPassword && confirmPassword && newPassword.value !== confirmPassword.value) {
      return { passwordMismatch: true };
    }
    return null;
  }

  isPasswordFieldInvalid(fieldName: string): boolean {
    const field = this.passwordForm.get(fieldName);
    return !!(field?.invalid && field.touched);
  }

  getPasswordFieldError(fieldName: string): string {
    const field = this.passwordForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return 'Ce champ est requis';
      }
      if (field.errors['minlength']) {
        return 'Le mot de passe doit contenir au moins 6 caractères';
      }
    }
    if (this.passwordForm.errors?.['passwordMismatch'] && fieldName === 'confirmPassword') {
      return 'Les mots de passe ne correspondent pas';
    }
    return '';
  }
}
