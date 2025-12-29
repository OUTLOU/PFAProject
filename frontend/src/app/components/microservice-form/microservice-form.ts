import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MicroserviceService } from '../../services/microservice.service';
import { Microservice } from '../../models/microservice.model';

@Component({
  selector: 'app-microservice-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './microservice-form.html',
  styleUrl: './microservice-form.css',
})
export class MicroserviceForm implements OnInit {
  microserviceForm: FormGroup;
  microservices: Microservice[] = [];
  loading = false;
  error: string | null = null;
  isEditMode = false;
  microserviceId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private microserviceService: MicroserviceService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.microserviceForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      url: ['', [Validators.required]], // URL est obligatoire selon le backend
      version: [''],
      description: [''],
      status: ['UP', [Validators.required]], // Par défaut UP (le backend accepte UP, DOWN, WARN, UNKNOWN)
      cpuUsage: [null],
      memoryUsage: [null],
      instanceCount: [1],
      dependencyIds: [[]]
    });
  }

  ngOnInit(): void {
    this.loadMicroservices();
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.microserviceId = +params['id'];
        this.loadMicroservice(this.microserviceId);
      }
    });
  }

  loadMicroservices(): void {
    this.microserviceService.getAllMicroservices().subscribe({
      next: (data) => {
        this.microservices = data;
      },
      error: (err) => {
        console.error('❌ Erreur lors du chargement des microservices:', err);
      }
    });
  }

  loadMicroservice(id: number): void {
    this.loading = true;
    this.microserviceService.getMicroserviceById(id).subscribe({
      next: (data) => {
        // Mapper les données du backend vers le formulaire
        // Le backend renvoie: name, url, version, status, description, cpuUsage, memoryUsage, instanceCount, dependencyIds
        this.microserviceForm.patchValue({
          name: data.name,
          url: data.url || '',
          version: data.version || '',
          description: data.description || '',
          status: data.status || 'UP',
          cpuUsage: data.cpuUsage || null,
          memoryUsage: data.memoryUsage || null,
          instanceCount: data.instanceCount || 1,
          dependencyIds: data.dependencyIds || []
        });
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ Erreur lors du chargement du microservice:', err);
        this.loading = false;
        
        // Extraire le message d'erreur de manière exhaustive
        let errorMessage = 'Erreur lors du chargement du microservice';
        if (err?.error) {
          if (typeof err.error === 'string') {
            errorMessage = err.error;
          } else if (err.error.message) {
            errorMessage = err.error.message;
          } else if (err.error.error) {
            errorMessage = err.error.error;
          }
        } else if (err?.message) {
          errorMessage = err.message;
        }
        
        this.error = errorMessage;
        this.hideErrorAfterDelay();
      }
    });
  }

  onSubmit(): void {
    if (this.microserviceForm.valid) {
      // Vérifier si le nom existe déjà (validation préventive)
      const formValue = this.microserviceForm.value;
      const nameToCheck = formValue.name?.trim();
      
      if (nameToCheck && !this.isEditMode) {
        const existingMicroservice = this.microservices.find(ms => 
          ms.name?.toLowerCase().trim() === nameToCheck.toLowerCase()
        );
        
        if (existingMicroservice) {
          this.error = `Un microservice avec le nom "${nameToCheck}" existe déjà. Veuillez choisir un autre nom.`;
          this.hideErrorAfterDelay();
          return;
        }
      }
      
      this.loading = true;
      this.error = null;

      // Mapper les données au format attendu par le backend
      // Le backend attend: name, url, version, status, description, cpuUsage, memoryUsage, instanceCount, dependencyIds
      const microserviceData: any = {
        name: nameToCheck,
        url: formValue.url?.trim() || '', // URL est obligatoire
        version: formValue.version?.trim() || null,
        status: formValue.status || 'UP',
        description: formValue.description?.trim() || null,
        cpuUsage: formValue.cpuUsage ? parseInt(formValue.cpuUsage) : null,
        memoryUsage: formValue.memoryUsage ? parseInt(formValue.memoryUsage) : null,
        instanceCount: formValue.instanceCount ? parseInt(formValue.instanceCount) : 1,
        dependencyIds: formValue.dependencyIds || []
      };
      
      // Retirer seulement les champs null/undefined (mais garder les strings vides pour url car c'est obligatoire)
      Object.keys(microserviceData).forEach(key => {
        if (key === 'url') {
          // Ne pas supprimer url même si vide, car le backend le validera
          return;
        }
        if (microserviceData[key] === null || microserviceData[key] === undefined) {
          delete microserviceData[key];
        }
      });

      console.log('📤 Données envoyées au backend:', microserviceData);

      if (this.isEditMode && this.microserviceId) {
        this.microserviceService.updateMicroservice(this.microserviceId, microserviceData as Microservice).subscribe({
          next: () => {
            console.log('✅ Microservice mis à jour avec succès');
            this.router.navigate(['/microservices']);
          },
          error: (err) => {
            console.error('❌ Erreur lors de la mise à jour du microservice:', err);
            console.error('❌ Détails de l\'erreur:', err.error);
            this.loading = false;
            
            // Extraire le message d'erreur de manière exhaustive
            let errorMessage = 'Erreur lors de la mise à jour du microservice';
            if (err?.error) {
              if (typeof err.error === 'string') {
                errorMessage = err.error;
              } else if (err.error.message) {
                errorMessage = err.error.message;
              } else if (err.error.error) {
                errorMessage = err.error.error;
              }
            } else if (err?.message) {
              errorMessage = err.message;
            }
            
            this.error = errorMessage;
            this.hideErrorAfterDelay();
          }
        });
      } else {
        this.microserviceService.createMicroservice(microserviceData as Microservice).subscribe({
          next: () => {
            console.log('✅ Microservice créé avec succès');
            this.router.navigate(['/microservices']);
          },
          error: (err) => {
            console.error('❌ Erreur lors de la création du microservice:', err);
            console.error('❌ Détails de l\'erreur:', err.error);
            this.loading = false;
            
            // Extraire le message d'erreur de manière exhaustive
            let errorMessage = 'Erreur lors de la création du microservice';
            if (err?.error) {
              if (typeof err.error === 'string') {
                errorMessage = err.error;
              } else if (err.error.message) {
                errorMessage = err.error.message;
              } else if (err.error.error) {
                errorMessage = err.error.error;
              }
            } else if (err?.message) {
              errorMessage = err.message;
            }
            
            // Améliorer le message pour les erreurs de nom dupliqué
            if (errorMessage.includes('existe déjà') || errorMessage.includes('already exists')) {
              errorMessage = `⚠️ ${errorMessage}. Veuillez choisir un nom différent.`;
            }
            
            this.error = errorMessage;
            // Ne pas masquer automatiquement les erreurs importantes
            if (!errorMessage.includes('existe déjà')) {
              this.hideErrorAfterDelay();
            }
          }
        });
      }
    }
  }

  cancel(): void {
    this.router.navigate(['/microservices']);
  }

  toggleDependency(id: number): void {
    const currentDeps = this.microserviceForm.get('dependencyIds')?.value || [];
    const index = currentDeps.indexOf(id);
    if (index > -1) {
      currentDeps.splice(index, 1);
    } else {
      currentDeps.push(id);
    }
    this.microserviceForm.patchValue({ dependencyIds: currentDeps });
  }

  isDependencySelected(id: number): boolean {
    const deps = this.microserviceForm.get('dependencyIds')?.value || [];
    return deps.includes(id);
  }

  hideErrorAfterDelay(): void {
    setTimeout(() => {
      if (this.error && !this.error.includes('existe déjà')) {
        this.error = null;
      }
    }, 10000); // Afficher l'erreur pendant 10 secondes (sauf pour les erreurs importantes)
  }

  dismissError(): void {
    this.error = null;
  }
}

