import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';
import { User } from '../models/user.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private apiUrl = 'http://localhost:8087/api/admin';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      ...this.authService.getAuthHeaders(),
      'Content-Type': 'application/json'
    });
  }

  // ================= USERS =================

  getAllUsers(): Observable<User[]> {
    console.log('📡 GET users');
    return this.http.get<User[]>(`${this.apiUrl}/users`, {
      headers: this.getHeaders()
    }).pipe(
      timeout(15000),
      catchError(this.handleError)
    );
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/users/${id}`, {
      headers: this.getHeaders()
    }).pipe(
      timeout(15000),
      catchError(this.handleError)
    );
  }

  createUser(user: User): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/users`, user, {
      headers: this.getHeaders()
    }).pipe(
      timeout(15000),
      catchError(this.handleError)
    );
  }

  updateUser(id: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/users/${id}`, user, {
      headers: this.getHeaders()
    }).pipe(
      timeout(15000),
      catchError(this.handleError)
    );
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/users/${id}`, {
      headers: this.getHeaders()
    }).pipe(
      timeout(15000),
      catchError(this.handleError)
    );
  }

  // ================= STATS =================

  getStats(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/stats`, {
      headers: this.getHeaders()
    }).pipe(
      timeout(15000),
      catchError(this.handleError)
    );
  }

  // ================= ERROR HANDLER =================

  private handleError(error: any): Observable<never> {
    console.error('❌ AdminService error:', error);

    let message = 'Une erreur est survenue';

    if (error instanceof HttpErrorResponse) {
      switch (error.status) {
        case 0:
          message = 'Serveur inaccessible';
          break;
        case 401:
          message = 'Session expirée';
          break;
        case 403:
          message = 'Accès refusé';
          break;
        default:
          message = error.error?.message || `Erreur ${error.status}`;
      }
    }

    return throwError(() => ({ message, raw: error }));
  }
}
