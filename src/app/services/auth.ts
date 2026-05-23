import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { jwtDecode } from 'jwt-decode';

interface TokenPayload {
  id: string;
  name?: string;
  username?: string;
  email?: string;
  role?: string; 
  exp?: number;
}

interface AuthResponse {
  token: string;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiURL = 'http://localhost:3000';

  // Signal بيتحدث فوراً لما يتعمل login أو logout
  private _isLoggedIn = signal<boolean>(!!localStorage.getItem('token'));

  // Computed signal جاهز للـ navbar
  isLoggedIn = computed(() => this._isLoggedIn());

  constructor(private http: HttpClient) {}

  // LOGIN
  login(credentials: { email: string; password: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiURL}/auth/login`, credentials).pipe(
      tap(res => {
        if (res.token) this.setToken(res.token);
      })
    );
  }

  // SIGNUP
  signup(data: {
    username: string;
    email: string;
    password: string;
    rePassword: string;
    address: string;
    phoneNumber: string;
  }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiURL}/auth/signup`, data);
  }

  // SET TOKEN
  setToken(token: string): void {
    localStorage.setItem('token', token);
    this._isLoggedIn.set(true);
  }

  // SAVE TOKEN
  saveToken(token: string): void {
    this.setToken(token);
  }

  // GET TOKEN
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // REMOVE TOKEN
  removeToken(): void {
    localStorage.removeItem('token');
    this._isLoggedIn.set(false);
  }

  // DECODE TOKEN
  getDecodedToken(): TokenPayload | null {
    const token = this.getToken();
    if (!token) return null;
    try {
      return jwtDecode<TokenPayload>(token);
    } catch {
      return null;
    }
  }

  // GET CURRENT USER
  getCurrentUser(): TokenPayload | null {
    const decoded = this.getDecodedToken();
    if (!decoded) return null;
    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      this.removeToken();
      return null;
    }
    return decoded;
  }

  // LOGOUT
  logout(): void {
    this.removeToken();
  }

}
