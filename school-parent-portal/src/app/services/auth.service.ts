import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { User, LoginCredentials, AuthResponse, Parent } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;
  private tokenKey = 'auth_token';
  private userKey = 'current_user';

  constructor() {
    const storedUser = localStorage.getItem(this.userKey);
    this.currentUserSubject = new BehaviorSubject<User | null>(
      storedUser ? JSON.parse(storedUser) : null
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  public get isAuthenticated(): boolean {
    return !!this.getToken();
  }

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    // Mock authentication - replace with actual API call
    if (credentials.email === 'parent@school.com' && credentials.password === 'password') {
      const mockUser: Parent = {
        id: '1',
        email: credentials.email,
        name: 'John Doe',
        phone: '+1234567890',
        role: 'parent',
        students: ['student1', 'student2'],
        address: '123 Main St, City, State 12345',
        emergencyContact: '+1234567891',
        profileImage: 'assets/images/default-avatar.png'
      };

      const response: AuthResponse = {
        token: 'mock-jwt-token-' + Date.now(),
        user: mockUser,
        expiresIn: 3600
      };

      return of(response).pipe(
        delay(1000), // Simulate network delay
        tap(res => {
          this.setToken(res.token);
          this.setUser(res.user);
          this.currentUserSubject.next(res.user);
        })
      );
    }

    return throwError(() => new Error('Invalid credentials')).pipe(delay(1000));
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.currentUserSubject.next(null);
  }

  forgotPassword(email: string): Observable<{ message: string }> {
    // Mock forgot password - replace with actual API call
    return of({ message: 'Password reset link sent to your email' }).pipe(delay(1000));
  }

  resetPassword(token: string, newPassword: string): Observable<{ message: string }> {
    // Mock reset password - replace with actual API call
    return of({ message: 'Password reset successful' }).pipe(delay(1000));
  }

  changePassword(oldPassword: string, newPassword: string): Observable<{ message: string }> {
    // Mock change password - replace with actual API call
    return of({ message: 'Password changed successfully' }).pipe(delay(1000));
  }

  private setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  private setUser(user: User): void {
    localStorage.setItem(this.userKey, JSON.stringify(user));
  }

  public getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  public getUser(): User | null {
    const user = localStorage.getItem(this.userKey);
    return user ? JSON.parse(user) : null;
  }

  refreshToken(): Observable<AuthResponse> {
    // Mock token refresh - replace with actual API call
    const currentUser = this.currentUserValue;
    if (currentUser) {
      const response: AuthResponse = {
        token: 'refreshed-mock-jwt-token-' + Date.now(),
        user: currentUser,
        expiresIn: 3600
      };
      return of(response).pipe(
        tap(res => this.setToken(res.token))
      );
    }
    return throwError(() => new Error('No user logged in'));
  }
}
