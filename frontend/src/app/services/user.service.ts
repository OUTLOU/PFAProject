import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError, timeout, catchError, take } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:8087/api/users';
  private requestTimeout = 15000; // 15 secondes

  private getHttpOptions() {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });
    return { headers };
  }

  constructor(private http: HttpClient) { }

  private handleError(error: any): Observable<never> {
    console.error('Erreur HTTP complète:', error);
    
    let errorMessage = 'Une erreur est survenue';
    
    // Gestion du timeout
    if (error.name === 'TimeoutError' || error.message?.includes('timeout')) {
      errorMessage = 'La requête a pris trop de temps. Vérifiez votre connexion et que le serveur répond.';
    } else if (error instanceof HttpErrorResponse) {
      if (error.error instanceof ErrorEvent) {
        // Erreur côté client
        errorMessage = `Erreur: ${error.error.message}`;
      } else {
        // Erreur côté serveur
        if (error.status === 0) {
          errorMessage = 'Impossible de se connecter au serveur. Vérifiez que le backend est démarré sur le port 8087.';
        } else if (error.error?.message) {
          errorMessage = error.error.message;
        } else if (error.message) {
          errorMessage = error.message;
        } else {
          errorMessage = `Erreur ${error.status}: ${error.statusText || 'Erreur serveur'}`;
        }
      }
    } else if (error?.message) {
      errorMessage = error.message;
    }
    
    return throwError(() => ({ message: errorMessage, error: error.error || error }));
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl, this.getHttpOptions())
      .pipe(
        timeout(this.requestTimeout),
        take(1),
        catchError(this.handleError)
      );
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`, this.getHttpOptions())
      .pipe(
        timeout(this.requestTimeout),
        take(1),
        catchError(this.handleError)
      );
  }

  createUser(user: User): Observable<User> {
    console.log('Envoi de la requête de création:', user);
    console.log('URL:', this.apiUrl);
    
    return this.http.post<User>(this.apiUrl, user, this.getHttpOptions())
      .pipe(
        timeout(this.requestTimeout),
        take(1),
        catchError(this.handleError)
      );
  }

  updateUser(id: number, user: User): Observable<User> {
    console.log('Envoi de la requête de mise à jour:', id, user);
    return this.http.put<User>(`${this.apiUrl}/${id}`, user, this.getHttpOptions())
      .pipe(
        timeout(this.requestTimeout),
        take(1),
        catchError(this.handleError)
      );
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, this.getHttpOptions())
      .pipe(
        timeout(this.requestTimeout),
        take(1),
        catchError(this.handleError)
      );
  }
}

