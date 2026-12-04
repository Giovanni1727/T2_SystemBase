import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../servicios/auth.service/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  correo: string = '';
  password: string = '';

  mensaje = signal<string>('');
  cargando = signal<boolean>(false);

  private authService = inject(AuthService);
  private router = inject(Router);

  iniciarSesion(): void {
    this.mensaje.set('');

    if (!this.correo.trim() || !this.password.trim()) {
      this.mensaje.set('Ingresa tu correo y contraseña.');
      return;
    }

    this.cargando.set(true);

    this.authService.login(this.correo.trim(), this.password).subscribe({
      next: () => {
        this.cargando.set(false);
        this.router.navigate(['/equipos']);
      },
      error: (err) => {
        this.cargando.set(false);
        if (err.status === 0) {
          this.mensaje.set('No se pudo conectar con el servidor.');
        } else {
          this.mensaje.set(err.error?.mensaje || 'Credenciales incorrectas. Inténtalo de nuevo.');
        }
      }
    });
  }
}