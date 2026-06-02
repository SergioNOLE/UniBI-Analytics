import { Injectable } from '@angular/core';
import { Auth, signInWithEmailAndPassword, signOut, signInAnonymously } from '@angular/fire/auth';
import { Router } from '@angular/router';

const ADMIN_EMAIL = 'snolear@ucvvirtual.edu.pe';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(private auth: Auth, private router: Router) {}

  async login(email: string, password: string): Promise<{ success: boolean; error?: string }> {
    try {
      await signInWithEmailAndPassword(this.auth, email, password);
      return { success: true };
    } catch (e: any) {
      return { success: false, error: 'Correo o contraseña incorrectos' };
    }
  }

  async loginAsVisitor(): Promise<void> {
    await signInAnonymously(this.auth);
    this.router.navigate(['/tabs/arquitectura']);
  }

  async logout() {
    await signOut(this.auth);
    this.router.navigate(['/login']);
  }

  isAdmin(): boolean {
    const user = this.auth.currentUser;
    return user?.email === ADMIN_EMAIL;
  }

  isLoggedIn(): boolean {
    return !!this.auth.currentUser;
  }

  isAnonymous(): boolean {
    return this.auth.currentUser?.isAnonymous ?? false;
  }
}