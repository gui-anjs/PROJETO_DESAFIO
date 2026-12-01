# PrumoGo! – Front-end (Angular 18)

Interface do PrumoGo!, plataforma de gerenciamento de inspeções técnicas.
Por enquanto usa dados FICTÍCIOS (sem conexão com o MySQL). A integração será feita pela API FastAPI.

Login de teste: `teste@prumogo.com` / `123456`

## Como rodar
Requer Node.js 18.19+ ou 20.11+ e Angular CLI (instalado pelo `npm install`).
```
npm install
npm start
```
Abra http://localhost:4200

## Estrutura
```
src/app/
  core/        modelos, serviços (dados fictícios) e guard de autenticação
  layout/      menu lateral e cabeçalho
  features/    uma pasta por funcionalidade
    auth/        login
    dashboard/   painel principal
    estruturas/  listagem e cadastro/edição
```
Próximas funcionalidades (uma pasta nova em `features/` para cada): inspeções, checklists, histórico, relatórios.

## Integração com a API
Trocar o corpo dos métodos em `core/*.service.ts` por chamadas `HttpClient` (adicionar `provideHttpClient()` em `app.config.ts`).
Os nomes dos campos em `core/models.ts` seguem o banco (`prumogo_db`); ajustar se a API devolver outro formato.

## Fluxo no GitHub (sugestão)
- Uma branch por funcionalidade: `feature/login`, `feature/estruturas`, `feature/dashboard`.
- Commits curtos no padrão: `feat: tela de login`, `fix: validação de latitude`, `docs: atualiza README`.
- Abrir Pull Request para a `main` e pedir revisão de um colega antes de mesclar.
