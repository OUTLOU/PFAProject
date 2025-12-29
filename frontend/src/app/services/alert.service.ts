import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, timeout, catchError, take } from 'rxjs';
import { Alert } from '../models/alert.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  private apiUrl = 'http://localhost:8087/api/alerts';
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
    console.error('❌ Erreur dans AlertService:', error);
    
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

  getAllAlerts(): Observable<Alert[]> {
    return this.http.get<Alert[]>(this.apiUrl, { headers: this.getHeaders() })
      .pipe(
        timeout({ each: this.requestTimeout }),
        take(1),
        catchError(this.handleError)
      );
  }

  getUnresolvedAlerts(): Observable<Alert[]> {
    return this.http.get<Alert[]>(`${this.apiUrl}/unresolved`, { headers: this.getHeaders() })
      .pipe(
        timeout({ each: this.requestTimeout }),
        take(1),
        catchError(this.handleError)
      );
  }

  getAlertsByMicroservice(microserviceId: number): Observable<Alert[]> {
    return this.http.get<Alert[]>(`${this.apiUrl}/microservice/${microserviceId}`, { headers: this.getHeaders() })
      .pipe(
        timeout({ each: this.requestTimeout }),
        take(1),
        catchError(this.handleError)
      );
  }

  resolveAlert(id: number): Observable<Alert> {
    return this.http.post<Alert>(`${this.apiUrl}/${id}/resolve`, {}, { headers: this.getHeaders() })
      .pipe(
        timeout({ each: this.requestTimeout }),
        take(1),
        catchError(this.handleError)
      );
  }
}

