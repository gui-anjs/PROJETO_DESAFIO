import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EstruturasService } from '../../core/estruturas.service';
import { EstruturaResumo } from '../../core/models';

@Component({
  selector: 'app-estruturas-lista',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <div class="pagina-topo">
      <h1>Estruturas</h1>
      <a class="btn" routerLink="/estruturas/nova">+ Nova estrutura</a>
    </div>

    <div class="card filtros">
      <label>Buscar por nome ou código
        <input [ngModel]="busca()" (ngModelChange)="busca.set($event)" placeholder="Ex.: Edifício, EDF-001">
      </label>
      <label>Status
        <select [ngModel]="status()" (ngModelChange)="status.set($event)">
          <option value="">Todos</option>
          <option value="ATIVO">Ativo</option>
          <option value="INATIVO">Inativo</option>
        </select>
      </label>
    </div>

    <div class="card">
      <table>
        <thead><tr><th>Código</th><th>Nome</th><th>Tipo</th><th>Cliente</th><th>Cidade/UF</th><th>Status</th><th></th></tr></thead>
        <tbody>
          @for (e of filtrados(); track e.id_estrutura) {
            <tr>
              <td>{{ e.codigo_interno || '—' }}</td>
              <td><strong>{{ e.nome_estrutura }}</strong></td>
              <td>{{ e.nome_tipo }}</td>
              <td>{{ e.nome_cliente }}</td>
              <td>{{ e.cidade }}{{ e.estado ? '/' + e.estado : '' }}</td>
              <td><span class="tag" [class]="e.status_estrutura.toLowerCase()">{{ e.status_estrutura }}</span></td>
              <td><a [routerLink]="['/estruturas', e.id_estrutura, 'editar']">Editar</a></td>
            </tr>
          } @empty {
            <tr><td colspan="7" class="vazio">Nenhuma estrutura encontrada.</td></tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [`.filtros { display: grid; grid-template-columns: 2fr 1fr; gap: 1rem; }`]
})
export class EstruturasListaComponent {
  itens = signal<EstruturaResumo[]>([]);
  busca = signal('');
  status = signal('');

  filtrados = computed(() => {
    const b = this.busca().trim().toLowerCase();
    return this.itens().filter(e =>
      (!this.status() || e.status_estrutura === this.status()) &&
      (!b || e.nome_estrutura.toLowerCase().includes(b) || (e.codigo_interno ?? '').toLowerCase().includes(b)));
  });

  constructor() { inject(EstruturasService).listar().subscribe(l => this.itens.set(l)); }
}
