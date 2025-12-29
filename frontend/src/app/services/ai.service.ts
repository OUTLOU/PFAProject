import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, timeout, catchError, take } from 'rxjs';
import { Prediction } from '../models/prediction.model';
import { Alert } from '../models/alert.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AIService {
  private apiUrl = 'http://localhost:8087/api/ai';
  private requestTimeout = 20000; // 20 seconds (prédictions peuvent prendre plus de temps)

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
    console.error('❌ Erreur dans AIService:', error);
    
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

  predictLoad(microserviceId: number, metricType: string = 'CPU_USAGE', hoursAhead: number = 1): Observable<Prediction> {
    console.log('🔍 Appel predictLoad - ID:', microserviceId, 'metricType:', metricType, 'hoursAhead:', hoursAhead);
    let params = new HttpParams()
      .set('metricType', metricType)
      .set('hoursAhead', hoursAhead.toString());
    return this.http.get<Prediction>(`${this.apiUrl}/predict/${microserviceId}`, { headers: this.getHeaders(), params })
      .pipe(
        timeout({ each: this.requestTimeout }),
        take(1),
        catchError(this.handleError)
      );
  }

  detectAnomalies(microserviceId: number): Observable<Alert[]> {
    console.log('🔍 Appel detectAnomalies - ID:', microserviceId);
    return this.http.post<Alert[]>(`${this.apiUrl}/detect-anomalies/${microserviceId}`, {}, { headers: this.getHeaders() })
      .pipe(
        timeout({ each: this.requestTimeout }),
        take(1),
        catchError(this.handleError)
      );
  }
}

