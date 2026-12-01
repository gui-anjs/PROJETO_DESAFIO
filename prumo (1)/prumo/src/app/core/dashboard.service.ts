import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface OcorrenciaRecente { titulo: string; estrutura: string; criticidade: string; status: string; }
export interface ResumoDashboard {
  inspecoes_em_andamento: number;
  ocorrencias_abertas: number;
  relatorios_pendentes_revisao: number;
  analises_ia_pendentes: number;
  ocorrencias_recentes: OcorrenciaRecente[];
}

// Números FICTÍCIOS. Quando a API existir, vir de um endpoint de resumo.
@Injectable({ providedIn: 'root' })
export class DashboardService {
  resumo(): Observable<ResumoDashboard> {
    return of({
      inspecoes_em_andamento: 3,
      ocorrencias_abertas: 7,
      relatorios_pendentes_revisao: 2,
      analises_ia_pendentes: 4,
      ocorrencias_recentes: [
        { titulo: 'Fissura na fachada leste', estrutura: 'Edifício Central', criticidade: 'MEDIA', status: 'EM_ACOMPANHAMENTO' },
        { titulo: 'Infiltração no subsolo', estrutura: 'Edifício Central', criticidade: 'ALTA', status: 'ABERTA' },
        { titulo: 'Corrosão em pilar P3', estrutura: 'Galpão Logístico 02', criticidade: 'ALTA', status: 'ABERTA' }
      ]
    });
  }
}
