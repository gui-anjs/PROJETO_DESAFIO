// Nomes dos campos espelham o banco (prumogo_db). Ajustar se a API FastAPI devolver outro formato.
export interface Profissional { id_profissional: number; nome_completo: string; email: string; }

export interface EspacoDoUsuario {
  id_espaco: number;
  nome: string;
  tipo_espaco: string;
  papel_no_espaco: string;   // valores permitidos: a confirmar com o back-end
}

export interface Cliente { id_cliente: number; id_espaco: number; nome: string; tipo_cliente: string; }

export interface TipoEstrutura { id_tipo_estrutura: number; codigo: string; nome_tipo: string; }

export interface AreaTecnica { id_area_tecnica: number; codigo: string; nome_area: string; descricao: string | null; status_area: string; }

export interface Estrutura {
  id_estrutura: number;
  id_cliente: number;
  id_tipo_estrutura: number | null;
  nome_estrutura: string;
  codigo_interno: string | null;
  descricao: string | null;
  endereco: string | null;
  numero: string | null;
  complemento: string | null;
  bairro: string | null;
  cidade: string | null;
  estado: string | null;
  cep: string | null;
  latitude: number | null;
  longitude: number | null;
  altitude_metros: number | null;
  status_estrutura: string;   // ex.: ATIVO / INATIVO (a confirmar)
  data_cadastro: string;
}

// Linha da listagem (a API deve devolver estes nomes já resolvidos, via JOIN)
export interface EstruturaResumo extends Estrutura { nome_cliente: string; nome_tipo: string; }

export type NovaEstrutura = Omit<Estrutura, 'id_estrutura' | 'data_cadastro'>;
