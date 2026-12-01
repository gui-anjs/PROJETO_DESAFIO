import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="fundo">
      <div class="caixa">
        <div class="logo">Prumo<span>Go!</span></div>
        <p class="sub">Gerenciamento de inspeções técnicas</p>
        <label>E-mail
          <input type="email" [(ngModel)]="email" name="email" autocomplete="username">
        </label>
        <label>Senha
          <input type="password" [(ngModel)]="senha" name="senha" autocomplete="current-password" (keyup.enter)="entrar()">
        </label>
        @if (erro) { <p class="erro">{{ erro }}</p> }
        <button class="btn" (click)="entrar()">Entrar</button>
        <p class="aviso">Acesso de teste: teste&#64;prumogo.com / 123456</p>
      </div>
    </div>
  `,
  styles: [`
    .fundo { min-height: 100vh; display: grid; place-items: center; background: linear-gradient(135deg, var(--azul-esc), var(--azul)); padding: 1rem; }
    .caixa { width: 100%; max-width: 360px; background: #fff; border-radius: 12px; padding: 2rem; display: flex; flex-direction: column; gap: .9rem; border-top: 5px solid var(--laranja); }
    .logo { font-size: 1.9rem; font-weight: 700; color: var(--azul); text-align: center; }
    .logo span { color: var(--laranja); }
    .sub { margin: 0 0 .5rem; text-align: center; color: var(--cinza); font-size: .9rem; }
    .erro { margin: 0; }
  `]
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  email = '';
  senha = '';
  erro = '';

  entrar() {
    if (this.auth.login(this.email.trim(), this.senha)) this.router.navigateByUrl('/dashboard');
    else this.erro = 'E-mail ou senha inválidos.';
  }
}
