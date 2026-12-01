import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { CatalogosService } from '../../core/catalogos.service';
import { EstruturasService } from '../../core/estruturas.service';
import { Cliente, NovaEstrutura, TipoEstrutura } from '../../core/models';

@Component({
  selector: 'app-estrutura-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="pagina-topo"><h1>{{ id ? 'Editar estrutura' : 'Nova estrutura' }}</h1></div>

    <form [formGroup]="form" (ngSubmit)="salvar()">
      <div class="card">
        <h2>Identificação</h2>
        <div class="grade">
          <label>Cliente *
            <select formControlName="id_cliente">
              <option [ngValue]="null">Selecione…</option>
              @for (c of clientes(); track c.id_cliente) { <option [ngValue]="c.id_cliente">{{ c.nome }}</option> }
            </select>
            @if (invalido('id_cliente')) { <span class="erro">Selecione o cliente.</span> }
          </label>
          <label>Tipo de estrutura *
            <select formControlName="id_tipo_estrutura">
              <option [ngValue]="null">Selecione…</option>
              @for (t of tipos(); track t.id_tipo_estrutura) { <option [ngValue]="t.id_tipo_estrutura">{{ t.nome_tipo }}</option> }
            </select>
            @if (invalido('id_tipo_estrutura')) { <span class="erro">Selecione o tipo.</span> }
          </label>
          <label>Nome da estrutura *
            <input formControlName="nome_estrutura" maxlength="150">
            @if (invalido('nome_estrutura')) { <span class="erro">Informe o nome.</span> }
          </label>
          <label>Código interno
            <input formControlName="codigo_interno" maxlength="50">
          </label>
          <label>Status
            <select formControlName="status_estrutura">
              <option value="ATIVO">Ativo</option>
              <option value="INATIVO">Inativo</option>
            </select>
          </label>
        </div>
        <label style="margin-top:.85rem">Descrição
          <textarea rows="3" formControlName="descricao"></textarea>
        </label>
      </div>

      <div class="card">
        <h2>Endereço e localização</h2>
        <div class="grade">
          <label>CEP <input formControlName="cep" maxlength="9"></label>
          <label>Endereço <input formControlName="endereco" maxlength="200"></label>
          <label>Número <input formControlName="numero" maxlength="20"></label>
          <label>Complemento <input formControlName="complemento" maxlength="100"></label>
          <label>Bairro <input formControlName="bairro" maxlength="100"></label>
          <label>Cidade <input formControlName="cidade" maxlength="100"></label>
          <label>Estado (UF) <input formControlName="estado" maxlength="2">
            @if (invalido('estado')) { <span class="erro">Use a sigla com 2 letras.</span> }
          </label>
          <label>Latitude <input type="number" step="any" formControlName="latitude">
            @if (invalido('latitude')) { <span class="erro">Entre -90 e 90.</span> }
          </label>
          <label>Longitude <input type="number" step="any" formControlName="longitude">
            @if (invalido('longitude')) { <span class="erro">Entre -180 e 180.</span> }
          </label>
          <label>Altitude (m) <input type="number" step="any" formControlName="altitude_metros"></label>
        </div>
      </div>

      <div style="display:flex; gap:.75rem">
        <button class="btn" type="submit">Salvar</button>
        <a class="btn sec" routerLink="/estruturas">Cancelar</a>
      </div>
    </form>
  `
})
export class EstruturaFormComponent implements OnInit {
  @Input() id?: string;   // vem da rota (editar)
  private fb = inject(FormBuilder).nonNullable;
  private svc = inject(EstruturasService);
  private catalogos = inject(CatalogosService);
  private router = inject(Router);

  clientes = signal<Cliente[]>([]);
  tipos = signal<TipoEstrutura[]>([]);

  form = this.fb.group({
    id_cliente: [null as number | null, Validators.required],
    id_tipo_estrutura: [null as number | null, Validators.required],
    nome_estrutura: ['', [Validators.required, Validators.maxLength(150)]],
    codigo_interno: [''],
    descricao: [''],
    endereco: [''], numero: [''], complemento: [''], bairro: [''], cidade: [''],
    estado: ['', Validators.maxLength(2)],
    cep: [''],
    latitude: [null as number | null, [Validators.min(-90), Validators.max(90)]],
    longitude: [null as number | null, [Validators.min(-180), Validators.max(180)]],
    altitude_metros: [null as number | null],
    status_estrutura: ['ATIVO']
  });

  ngOnInit() {
    this.svc.clientes().subscribe(c => this.clientes.set(c));
    this.catalogos.tipos().subscribe(t => this.tipos.set(t));
    if (this.id) {
      this.svc.obter(Number(this.id)).subscribe(e => {
        if (!e) return;
        this.form.patchValue({
          id_cliente: e.id_cliente, id_tipo_estrutura: e.id_tipo_estrutura,
          nome_estrutura: e.nome_estrutura, codigo_interno: e.codigo_interno ?? '',
          descricao: e.descricao ?? '', endereco: e.endereco ?? '', numero: e.numero ?? '',
          complemento: e.complemento ?? '', bairro: e.bairro ?? '', cidade: e.cidade ?? '',
          estado: e.estado ?? '', cep: e.cep ?? '', latitude: e.latitude, longitude: e.longitude,
          altitude_metros: e.altitude_metros, status_estrutura: e.status_estrutura
        });
      });
    }
  }

  invalido(campo: string): boolean {
    const c = this.form.get(campo);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  salvar() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    const vazio = (s: string) => (s.trim() === '' ? null : s.trim());
    const dados: NovaEstrutura = {
      id_cliente: v.id_cliente!, id_tipo_estrutura: v.id_tipo_estrutura,
      nome_estrutura: v.nome_estrutura.trim(), codigo_interno: vazio(v.codigo_interno),
      descricao: vazio(v.descricao), endereco: vazio(v.endereco), numero: vazio(v.numero),
      complemento: vazio(v.complemento), bairro: vazio(v.bairro), cidade: vazio(v.cidade),
      estado: vazio(v.estado)?.toUpperCase() ?? null, cep: vazio(v.cep),
      latitude: v.latitude, longitude: v.longitude, altitude_metros: v.altitude_metros,
      status_estrutura: v.status_estrutura
    };
    const req: Observable<unknown> = this.id ? this.svc.atualizar(Number(this.id), dados) : this.svc.criar(dados);
    req.subscribe(() => this.router.navigateByUrl('/estruturas'));
  }
}
