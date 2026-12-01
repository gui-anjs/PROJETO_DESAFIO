import { Injectable, inject } from '@angular/core';
import { Observable, delay, map, of } from 'rxjs';
import { AuthService } from './auth.service';
import { Cliente, Estrutura, EstruturaResumo, NovaEstrutura } from './models';
import { CLIENTES, ESTRUTURAS, TIPOS_ESTRUTURA } from './mock-data';

// Dados FICTÍCIOS. Mantenha os métodos e troque o corpo por HttpClient quando a API existir.
// Toda consulta é filtrada pelo espaço de trabalho atual (isolamento entre empresas).
@Injectable({ providedIn: 'root' })
export class EstruturasService {
  private auth = inject(AuthService);
  private dados: Estrutura[] = [...ESTRUTURAS];
  private proximoId = 100;

  private idsClientesDoEspaco(): number[] {
    const e = this.auth.espacoAtual()?.id_espaco;
    return CLIENTES.filter(c => c.id_espaco === e).map(c => c.id_cliente);
  }

  clientes(): Observable<Cliente[]> {
    const e = this.auth.espacoAtual()?.id_espaco;
    return of(CLIENTES.filter(c => c.id_espaco === e)).pipe(delay(100));
  }

  listar(): Observable<EstruturaResumo[]> {
    const ids = this.idsClientesDoEspaco();
    const lista = this.dados.filter(s => ids.includes(s.id_cliente)).map(s => ({
      ...s,
      nome_cliente: CLIENTES.find(c => c.id_cliente === s.id_cliente)?.nome ?? '',
      nome_tipo: TIPOS_ESTRUTURA.find(t => t.id_tipo_estrutura === s.id_tipo_estrutura)?.nome_tipo ?? ''
    }));
    return of(lista).pipe(delay(150));
  }

  obter(id: number): Observable<Estrutura | undefined> {
    return of(this.dados.find(s => s.id_estrutura === id)).pipe(delay(100));
  }

  criar(n: NovaEstrutura): Observable<Estrutura> {
    const nova: Estrutura = { ...n, id_estrutura: this.proximoId++, data_cadastro: new Date().toISOString() };
    this.dados.push(nova);
    return of(nova).pipe(delay(150));
  }

  atualizar(id: number, n: NovaEstrutura): Observable<Estrutura | undefined> {
    this.dados = this.dados.map(s => (s.id_estrutura === id ? { ...s, ...n } : s));
    return this.obter(id);
  }

  contarAtivas(): Observable<number> {
    return this.listar().pipe(map(l => l.filter(s => s.status_estrutura === 'ATIVO').length));
  }
}
