import { AreaTecnica, Cliente, Estrutura, EspacoDoUsuario, Profissional, TipoEstrutura } from './models';

// DADOS FICTÍCIOS para desenvolver as telas. Serão trocados pela API (FastAPI).
export const PROFISSIONAIS: (Profissional & { senha: string })[] = [
  { id_profissional: 1, nome_completo: 'Profissional Teste', email: 'teste@prumogo.com', senha: '123456' }
];

export const ESPACOS_POR_PROFISSIONAL: Record<number, EspacoDoUsuario[]> = {
  1: [
    { id_espaco: 1, nome: 'Espaço Pessoal', tipo_espaco: 'PESSOAL', papel_no_espaco: 'ADMINISTRADOR' },
    { id_espaco: 2, nome: 'Engenharia Aracaju Ltda.', tipo_espaco: 'EMPRESA', papel_no_espaco: 'INSPETOR' }
  ]
};

export const CLIENTES: Cliente[] = [
  { id_cliente: 1, id_espaco: 1, nome: 'Condomínio Central', tipo_cliente: 'PJ' },
  { id_cliente: 2, id_espaco: 1, nome: 'Maria Souza', tipo_cliente: 'PF' },
  { id_cliente: 3, id_espaco: 2, nome: 'Logística Sergipe S.A.', tipo_cliente: 'PJ' }
];

// Catálogos conforme o banco (nomes e ordem informados pelo back-end). Os CÓDIGOS são fictícios.
// Na versão final, tipos e áreas virão da API; não manter fixos no front-end.
const nomesTipos = ['Edificação', 'Ponte', 'Viaduto', 'Rodovia', 'Ferrovia', 'Barragem', 'Túnel', 'Estrutura de contenção',
  'Sistema de drenagem', 'Sistema de abastecimento de água', 'Sistema de esgotamento sanitário', 'Instalação elétrica',
  'Instalação mecânica', 'Instalação de gás', 'Estrutura metálica', 'Instalação portuária', 'Instalação aeroportuária',
  'Infraestrutura urbana', 'Outra estrutura ou infraestrutura'];
export const TIPOS_ESTRUTURA: TipoEstrutura[] = nomesTipos.map((nome_tipo, i) => ({ id_tipo_estrutura: i + 1, codigo: 'TIPO_' + (i + 1), nome_tipo }));

const nomesAreas = ['Engenharia Civil', 'Engenharia Elétrica', 'Engenharia Mecânica', 'Engenharia Ambiental', 'Engenharia Sanitária',
  'Engenharia de Transportes', 'Engenharia Geológica', 'Engenharia Química', 'Arquitetura e Urbanismo',
  'Técnico em Edificações', 'Técnico em Eletrotécnica', 'Outra área técnica'];
export const AREAS_TECNICAS: AreaTecnica[] = nomesAreas.map((nome_area, i) => ({ id_area_tecnica: i + 1, codigo: 'AREA_' + (i + 1), nome_area, descricao: null, status_area: 'ATIVA' }));

const base = { complemento: null, altitude_metros: null, data_cadastro: '2026-03-10T09:00:00' };
export const ESTRUTURAS: Estrutura[] = [
  { ...base, id_estrutura: 1, id_cliente: 1, id_tipo_estrutura: 1, nome_estrutura: 'Edifício Central', codigo_interno: 'EDF-001', descricao: 'Edifício residencial de 12 pavimentos.', endereco: 'Rua A', numero: '100', bairro: 'Centro', cidade: 'Aracaju', estado: 'SE', cep: '49010-000', latitude: -10.9091, longitude: -37.0677, status_estrutura: 'ATIVO' },
  { ...base, id_estrutura: 2, id_cliente: 2, id_tipo_estrutura: 1, nome_estrutura: 'Residência Souza', codigo_interno: 'RES-014', descricao: null, endereco: 'Rua das Flores', numero: '45', bairro: 'Atalaia', cidade: 'Aracaju', estado: 'SE', cep: '49037-000', latitude: null, longitude: null, status_estrutura: 'ATIVO' },
  { ...base, id_estrutura: 3, id_cliente: 3, id_tipo_estrutura: 15, nome_estrutura: 'Galpão Logístico 02', codigo_interno: 'GAL-002', descricao: 'Galpão metálico com pilares em aço.', endereco: 'Av. B', numero: '2500', bairro: 'Distrito Industrial', cidade: 'Aracaju', estado: 'SE', cep: '49000-000', latitude: null, longitude: null, status_estrutura: 'ATIVO' },
  { ...base, id_estrutura: 4, id_cliente: 3, id_tipo_estrutura: 3, nome_estrutura: 'Viaduto Norte', codigo_interno: 'VIA-001', descricao: null, endereco: 'Rodovia C, km 12', numero: null, bairro: null, cidade: 'Nossa Senhora do Socorro', estado: 'SE', cep: null, latitude: null, longitude: null, status_estrutura: 'INATIVO' }
];
