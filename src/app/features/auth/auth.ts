import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})

export class Auth {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  // Signal para controlar se estamos na tela de Login ou Registro
  isLoginMode = signal(true);

  // Formulário
  authForm = this.fb.group({
    displayName: [''], // Só é obrigatório no registro
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  // Alterna entre as telas
  toggleMode() {
    this.isLoginMode.set(!this.isLoginMode());
    // Limpa o formulário quando troca de tela
    this.authForm.reset();
  }

  async onSubmit() {
    if (this.authForm.valid) {
      const { email, password, displayName } = this.authForm.value;

      if (this.isLoginMode()) {
        await this.authService.login(email!, password!);
      } else {
        await this.authService.register(email!, password!, displayName!);
      }
    }
  }
}
