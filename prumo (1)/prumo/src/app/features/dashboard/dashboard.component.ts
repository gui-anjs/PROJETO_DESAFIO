import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardService, ResumoDashboard } from '../../core/dashboard.service';
import { EstruturasService } from '../../core/estruturas.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="pagina-topo"><h1>Dashboard</h1></div>

    <div class="indicadores">
      <a class="ind" routerLink="/estruturas"><b>{{ estruturasAtivas() }}</b><span>Estruturas ativas</span></a>
      <div class="ind"><b>{{ r()?.inspecoes_em_andamento }}</b><span>Inspeções em andamento</span></div>
      <div class="ind"><b>{{ r()?.ocorrencias_abertas }}</b><span>Ocorrências abertas</span></div>
      <div class="ind"><b>{{ r()?.relatorios_pendentes_revisao }}</b><span>Relatórios aguardando revisão</span></div>
      <div class="ind"><b>{{ r()?.analises_ia_pendentes }}</b><span>Análises de IA a validar</span></div>
    </div>

    <div class="card">
      <h2>Ocorrências recentes</h2>
      <table>
        <thead><tr><th>Ocorrência</th><th>Estrutura</th><th>Criticidade</th><th>Status</th></tr></thead>
        <tbody>
          @for (o of r()?.ocorrencias_recentes ?? []; track o.titulo) {
            <tr>
              <td>{{ o.titulo }}</td><td>{{ o.estrutura }}</td>
              <td><span class="tag" [class]="o.criticidade.toLowerCase()">{{ o.criticidade }}</span></td>
              <td>{{ o.status }}</td>
            </tr>
          } @empty {
            <tr><td colspan="4" class="vazio">Nenhuma ocorrência recente.</td></tr>
          }
        </tbody>
      </table>
    </div>
    <p class="aviso">Sugestões de IA são apoio à análise e dependem de validação profissional. O PrumoGo! não determina a segurança estrutural de uma edificação.</p>
  `,
  styles: [`
    .indicadores { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); margin-bottom: 1rem; }
    .ind { background: #fff; border: 1px solid var(--borda); border-top: 4px solid var(--laranja); border-radius: 10px; padding: .9rem 1rem; display: flex; flex-direction: column; gap: .2rem; text-decoration: none; color: inherit; }
    .ind b { font-size: 1.8rem; color: var(--azul); }
    .ind span { font-size: .82rem; color: var(--cinza); }
  `]
})
export class DashboardComponent {
  r = signal<ResumoDashboard | null>(null);
  estruturasAtivas = signal(0);

  constructor() {
    inject(DashboardService).resumo().subscribe(x => this.r.set(x));
    inject(EstruturasService).contarAtivas().subscribe(n => this.estruturasAtivas.set(n));
  }
}
