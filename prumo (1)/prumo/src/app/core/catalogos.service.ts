import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { AreaTecnica, TipoEstrutura } from './models';
import { AREAS_TECNICAS, TIPOS_ESTRUTURA } from './mock-data';

// Listas de apoio (tipos de estrutura, áreas técnicas). Virão da API: trocar o corpo por HttpClient.
// Na tela mostrar o nome; o identificador é o que se envia à API.
@Injectable({ providedIn: 'root' })
export class CatalogosService {
  tipos(): Observable<TipoEstrutura[]> { return of(TIPOS_ESTRUTURA).pipe(delay(100)); }
  areasTecnicas(): Observable<AreaTecnica[]> {
    return of(AREAS_TECNICAS.filter(a => a.status_area === 'ATIVA')).pipe(delay(100));
  }
}
