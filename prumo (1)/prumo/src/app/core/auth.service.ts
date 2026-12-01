import { Injectable, computed, signal } from '@angular/core';
import { EspacoDoUsuario, Profissional } from './models';
import { ESPACOS_POR_PROFISSIONAL, PROFISSIONAIS } from './mock-data';

// Autenticação FICTÍCIA. Trocar por chamada à API (login, token e espaços do usuário).
@Injectable({ providedIn: 'root' })
export class AuthService {
  private _profissional = signal<Profissional | null>(null);
  private _espacos = signal<EspacoDoUsuario[]>([]);
  private _espacoId = signal<number | null>(null);

  readonly profissional = this._profissional.asReadonly();
  readonly espacos = this._espacos.asReadonly();
  readonly espacoAtual = computed(() => this._espacos().find(e => e.id_espaco === this._espacoId()) ?? null);
  readonly logado = computed(() => this._profissional() !== null);

  login(email: string, senha: string): boolean {
    const p = PROFISSIONAIS.find(x => x.email === email && x.senha === senha);
    if (!p) return false;
    const { senha: _ignorada, ...semSenha } = p;
    const espacos = ESPACOS_POR_PROFISSIONAL[p.id_profissional] ?? [];
    this._profissional.set(semSenha);
    this._espacos.set(espacos);
    this._espacoId.set(espacos[0]?.id_espaco ?? null);
    return true;
  }

  selecionarEspaco(id: number): void { this._espacoId.set(id); }

  logout(): void {
    this._profissional.set(null);
    this._espacos.set([]);
    this._espacoId.set(null);
  }
}
