import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonIcon, IonSpinner } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import {
  eyeOutline, eyeOffOutline, lockClosedOutline,
  mailOutline, personOutline
} from 'ionicons/icons';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonContent, IonIcon, IonSpinner, CommonModule, FormsModule]
})
export class LoginPage {
  email = '';
  password = '';
  showPassword = false;
  loading = false;
  loadingVisitor = false;
  error = '';

  constructor(private authService: AuthService, private router: Router) {
    addIcons({ eyeOutline, eyeOffOutline, lockClosedOutline, mailOutline, personOutline });
  }

  async login() {
    if (!this.email || !this.password) {
      this.error = 'Ingresa tu correo y contraseña';
      return;
    }
    this.loading = true;
    this.error = '';
    const result = await this.authService.login(this.email, this.password);
    this.loading = false;
    if (result.success) {
      this.router.navigate(['/tabs/arquitectura']);
    } else {
      this.error = result.error || 'Error al iniciar sesión';
    }
  }

  async enterAsVisitor() {
    this.loadingVisitor = true;
    await this.authService.loginAsVisitor();
    this.loadingVisitor = false;
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}