import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  /** Front-end only demo account. There is no backend behind this app. */
  static readonly DEMO = { email: 'test@gmail.com', password: '123456' };

  login(email: string, password: string): boolean {
    if (email.toLowerCase() === AuthService.DEMO.email && password === AuthService.DEMO.password) {
      localStorage.setItem('token', 'mock-jwt-token'); 
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem('token');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}
