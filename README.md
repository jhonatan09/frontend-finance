# Finance Control — Gestão Financeira Corporativa

Aplicação web para gerenciamento financeiro, desenvolvida com React e TypeScript como parte do desafio técnico da Teck Soluções.

A plataforma permite que usuários gerenciem receitas e despesas, organizem movimentações por categorias e acompanhem indicadores financeiros por meio de um dashboard.

O frontend consome uma API REST desenvolvida separadamente com NestJS e PostgreSQL.

## Tecnologias utilizadas

- **React 19** — construção da interface com componentes funcionais e Hooks.
- **TypeScript** — tipagem estática.
- **Vite** — ambiente de desenvolvimento e build.
- **React Router 7** — navegação e gerenciamento de rotas.
- **Context API** — gerenciamento da sessão e autenticação.
- **Axios** — comunicação HTTP com a API.
- **Sass** — estilização modular.
- **Vitest** — execução de testes automatizados.
- **React Testing Library** — testes de componentes e interações.
- **ESLint** — análise estática do código.

## Funcionalidades

### Autenticação

- Login com e-mail e senha.
- Cadastro de usuários.
- Armazenamento do token JWT no localStorage.
- Envio automático do token nas requisições autenticadas.
- Proteção de rotas que exigem autenticação.

### Dashboard

- Exibição do saldo atual.
- Total de receitas.
- Total de despesas.
- Três categorias com maiores despesas.
- Indicadores obtidos diretamente da API.

### Transações

- Cadastro de receitas e despesas.
- Listagem de movimentações.
- Edição e exclusão de transações.
- Paginação.
- Filtros por tipo, categoria e intervalo de datas.
- Atualização dos dados após operações de criação, edição e exclusão.

### Categorias

- Cadastro de categorias.
- Listagem de categorias.
- Edição e exclusão.
- Descrição opcional.

### Experiência do usuário

- Interface com feedback de operações.
- Mensagens de sucesso e erro.
- Confirmação antes de exclusões.
- Formulários com validação.
- Componentes reutilizáveis.

## Arquitetura e decisões técnicas

A aplicação utiliza componentes funcionais e Hooks, com separação de responsabilidades entre páginas, componentes, contexto, serviços, tipos e estilos.

**Gerenciamento de estado:** foi escolhida a Context API para centralizar a autenticação e os dados da sessão do usuário. Para estados específicos das páginas e componentes, são utilizados Hooks como `useState` e `useEffect`, evitando a introdução de uma biblioteca adicional de gerenciamento global sem necessidade.

**Comunicação com a API:** o Axios é configurado em um serviço centralizado. Um interceptor adiciona automaticamente o token JWT ao cabeçalho `Authorization` das requisições, quando disponível.

**Autenticação e rotas:** o React Router gerencia a navegação, enquanto componentes de proteção controlam o acesso às páginas autenticadas.

**Componentização:** formulários, tabelas, filtros, paginação, notificações e diálogos de confirmação são separados em componentes reutilizáveis.

**Estilização:** Sass é organizado em arquivos por funcionalidade, com variáveis, mixins e estilos compartilhados.

**Tipagem:** interfaces e tipos TypeScript representam os dados de autenticação, categorias, transações e dashboard, reduzindo o uso de `any`.

## Estrutura do projeto

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── categories/
│   │   ├── common/
│   │   ├── layout/
│   │   └── transactions/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── tests/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Pré-requisitos

- Node.js 24.x.
- npm.
- Backend da aplicação em execução.

## Configuração local

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO_FRONTEND
cd frontend
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar variáveis de ambiente

Crie um arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

Configure a URL da API:

```env
VITE_API_URL=http://localhost:3000
```

A variável `VITE_API_URL` deve apontar para a URL base do backend.

Para executar localmente, utilize a URL padrão da API:

```text
http://localhost:3000
```

Em produção, substitua pelo endereço público do backend.

### 4. Iniciar a aplicação

Execute:

```bash
npm run dev
```

O Vite disponibilizará a aplicação localmente, normalmente em:

```text
http://localhost:5173
```

## Usuário de demonstração

Para acessar a aplicação com os dados iniciais, utilize o usuário criado pelo seed do backend:

| Campo        | Credencial                |
| ------------ | ------------------------- |
| E-mail       | `demo@financecontrol.com` |
| Senha padrão | `FinanceDemo2026!`        |

A senha poderá ser diferente caso `SEED_USER_PASSWORD` tenha sido configurada no backend antes da execução do seed.

Consulte o README do repositório do backend para as instruções de configuração do banco e execução do seed.

## Testes automatizados

O projeto utiliza Vitest e React Testing Library para validar componentes, formulários, interações e comportamentos da interface.

Executar todos os testes:

```bash
npm test
```

Executar em modo watch:

```bash
npm run test:watch
```

**Resultado da validação:** 22 testes automatizados aprovados em 5 arquivos de teste.

## Qualidade e build

Executar análise estática:

```bash
npm run lint
```

Gerar build de produção:

```bash
npm run build
```

Visualizar localmente o build de produção:

```bash
npm run preview
```

## Deploy

O deploy público do frontend será disponibilizado nesta seção após a publicação.

**URL da aplicação:** Pendente de publicação.

**Repositório do backend:** URL_DO_REPOSITORIO_BACKEND.

Para a integração em produção:

- Configurar a variável `VITE_API_URL` com a URL pública do backend.
- Garantir que o backend permita a origem pública do frontend por meio da configuração de CORS.
- Configurar a hospedagem para servir a aplicação React e permitir o fallback das rotas do React Router.

## Licença

Projeto desenvolvido para fins de avaliação técnica no desafio da Teck Soluções.
