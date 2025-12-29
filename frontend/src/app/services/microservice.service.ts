import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, timeout, catchError, take } from 'rxjs';
import { Microservice, Topology } from '../models/microservice.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class MicroserviceService {
  private apiUrl = 'http://localhost:8087/api/microservices';
  private requestTimeout = 15000; // 15 seconds

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getHeaders(): HttpHeaders {
    const authHeaders = this.authService.getAuthHeaders();
    return new HttpHeaders({
      ...authHeaders,
      'Content-Type': 'application/json'
    });
  }

  private handleError = (error: any): Observable<never> => {
    console.error('❌ Erreur dans MicroserviceService:', error);
    
    let errorMessage = 'Une erreur est survenue';
    
    if (error.name === 'TimeoutError' || error.message?.includes('timeout')) {
      errorMessage = 'La requête a pris trop de temps';
    } else if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        errorMessage = 'Impossible de se connecter au serveur';
      } else if (error.status === 401) {
        errorMessage = 'Non autorisé. Veuillez vous reconnecter';
      } else if (error.status === 403) {
        errorMessage = 'Accès interdit. Vous n\'avez pas les permissions nécessaires';
      } else if (error.error?.message) {
        errorMessage = error.error.message;
      } else {
        errorMessage = `Erreur ${error.status}: ${error.statusText || 'Erreur serveur'}`;
      }
    } else if (error?.message) {
      errorMessage = error.message;
    }
    
    return throwError(() => ({ message: errorMessage, error: error.error || error }));
  }

  getAllMicroservices(): Observable<Microservice[]> {
    console.log('🔍 Appel getAllMicroservices - URL:', this.apiUrl);
    return this.http.get<Microservice[]>(this.apiUrl, { headers: this.getHeaders() })
      .pipe(
        timeout({ each: this.requestTimeout }),
        take(1),
        catchError(this.handleError)
      );
  }

  getMicroserviceById(id: number): Observable<Microservice> {
    return this.http.get<Microservice>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() })
      .pipe(
        timeout({ each: this.requestTimeout }),
        take(1),
        catchError(this.handleError)
      );
  }

  createMicroservice(microservice: Microservice): Observable<Microservice> {
    return this.http.post<Microservice>(this.apiUrl, microservice, { headers: this.getHeaders() })
      .pipe(
        timeout({ each: this.requestTimeout }),
        take(1),
        catchError(this.handleError)
      );
  }

  updateMicroservice(id: number, microservice: Microservice): Observable<Microservice> {
    return this.http.put<Microservice>(`${this.apiUrl}/${id}`, microservice, { headers: this.getHeaders() })
      .pipe(
        timeout({ each: this.requestTimeout }),
        take(1),
        catchError(this.handleError)
      );
  }

  deleteMicroservice(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() })
      .pipe(
        timeout({ each: this.requestTimeout }),
        take(1),
        catchError(this.handleError)
      );
  }

  restartMicroservice(id: number): Observable<Microservice> {
    return this.http.post<Microservice>(`${this.apiUrl}/${id}/restart`, {}, { headers: this.getHeaders() })
      .pipe(
        timeout({ each: this.requestTimeout }),
        take(1),
        catchError(this.handleError)
      );
  }

  stopMicroservice(id: number): Observable<Microservice> {
    return this.http.post<Microservice>(`${this.apiUrl}/${id}/stop`, {}, { headers: this.getHeaders() })
      .pipe(
        timeout({ each: this.requestTimeout }),
        take(1),
        catchError(this.handleError)
      );
  }

  getTopology(): Observable<Topology> {
    return this.http.get<Topology>(`${this.apiUrl}/topology`, { headers: this.getHeaders() })
      .pipe(
        timeout({ each: this.requestTimeout }),
        take(1),
        catchError(this.handleError)
      );
  }
}

