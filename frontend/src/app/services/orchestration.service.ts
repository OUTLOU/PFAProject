import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrchestrationRule, OrchestrationHistory } from '../models/orchestration.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class OrchestrationService {
  private apiUrl = 'http://localhost:8087/api/orchestration';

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

  getAllRules(): Observable<OrchestrationRule[]> {
    return this.http.get<OrchestrationRule[]>(`${this.apiUrl}/rules`, { headers: this.getHeaders() });
  }

  createRule(rule: OrchestrationRule): Observable<OrchestrationRule> {
    return this.http.post<OrchestrationRule>(`${this.apiUrl}/rules`, rule, { headers: this.getHeaders() });
  }

  deleteRule(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/rules/${id}`, { headers: this.getHeaders() });
  }

  getHistory(microserviceId?: number): Observable<OrchestrationHistory[]> {
    let params = new HttpParams();
    if (microserviceId) {
      params = params.set('microserviceId', microserviceId.toString());
    }
    return this.http.get<OrchestrationHistory[]>(`${this.apiUrl}/history`, { headers: this.getHeaders(), params });
  }
}

