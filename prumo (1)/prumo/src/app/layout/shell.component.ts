import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FormsModule],
  template: `
    <div class="app">
      <aside class="menu">
        <div class="logo">Prumo<span>Go!</span></div>
        <nav>
          <a routerLink="/dashboard" routerLinkActive="ativo">Dashboard</a>
          <a routerLink="/estruturas" routerLinkActive="ativo">Estruturas</a>
          <span class="breve">Inspeções <small>em breve</small></span>
          <span class="breve">Checklists <small>em breve</small></span>
          <span class="breve">Histórico <small>em breve</small></span>
          <span class="breve">Relatórios <small>em breve</small></span>
        </nav>
      </aside>

      <div class="direita">
        <header class="topo">
          <label class="espaco">
            Espaço de trabalho
            <select [ngModel]="auth.espacoAtual()?.id_espaco" (ngModelChange)="trocarEspaco($event)">
              @for (e of auth.espacos(); track e.id_espaco) {
                <option [ngValue]="e.id_espaco">{{ e.nome }}</option>
              }
            </select>
          </label>
          <div class="usuario">
            <span>{{ auth.profissional()?.nome_completo }}</span>
            <small>{{ auth.espacoAtual()?.papel_no_espaco }}</small>
            <button class="btn sec" (click)="sair()">Sair</button>
          </div>
        </header>
        <main class="conteudo"><router-outlet /></main>
      </div>
    </div>
  `,
  styles: [`
    .app { display: flex; min-height: 100vh; }
    .menu { width: 220px; flex-shrink: 0; background: var(--azul-esc); color: #fff; padding: 1rem 0; border-right: 4px solid var(--laranja); }
    .logo { font-size: 1.4rem; font-weight: 700; padding: .25rem 1.25rem 1.25rem; }
    .logo span { color: var(--laranja); }
    nav { display: flex; flex-direction: column; }
    nav a, .breve { padding: .65rem 1.25rem; color: #cbd5e1; text-decoration: none; display: flex; justify-content: space-between; align-items: center; }
    nav a:hover { background: rgba(255,255,255,.08); color: #fff; }
    nav a.ativo { background: rgba(255,255,255,.14); color: #fff; box-shadow: inset 4px 0 0 var(--amarelo); }
    .breve { opacity: .5; cursor: default; }
    .breve small { font-size: .65rem; border: 1px solid #94a3b8; border-radius: 4px; padding: 0 .3rem; }
    .direita { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    .topo { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; padding: .6rem 1.5rem; background: #fff; border-bottom: 1px solid var(--borda); }
    .espaco { min-width: 240px; }
    .usuario { display: flex; align-items: center; gap: .75rem; font-size: .9rem; }
    .usuario small { background: #e0e7ff; color: var(--azul); border-radius: 999px; padding: .1rem .55rem; }
    .conteudo { padding: 1.5rem; max-width: 1100px; width: 100%; }
    @media (max-width: 800px) { .menu { width: 64px; } .logo, nav a, .breve { font-size: 0; padding: .8rem; } .logo::first-letter { font-size: 1.4rem; } }
  `]
})
export class ShellComponent {
  auth = inject(AuthService);
  private router = inject(Router);

  trocarEspaco(id: number) { this.auth.selecionarEspaco(id); this.router.navigateByUrl('/dashboard'); }
  sair() { this.auth.logout(); this.router.navigateByUrl('/login'); }
}
