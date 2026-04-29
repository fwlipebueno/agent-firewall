# Agent Firewall
<a id="english"></a>

<p align="right">
  <kbd><a href="#english">English</a></kbd>
  <kbd><a href="#portuguese">Português</a></kbd>
</p>

<p align="center">
  <img src="public/brand/agent-firewall-og.png" alt="Agent Firewall preview" width="100%" />
</p>

## Visual Security Layer for AI Agent Tool Calls
Agent Firewall is a visual security command center for governing AI agent tool calls through policy decisions, risk classification, redaction flows, approval gates and audit trails.

> Before giving tools to AI agents, we need to give them limits.

AI agents are becoming capable of interacting with files, APIs, repositories, databases, messages and operational systems. Agent Firewall presents a structured way to inspect, classify and review those actions before they reach sensitive contexts.

The core workflow is simple:

```text
AI Agent → Tool Call → Policy Engine → Risk Review → Approval / Redaction / Audit
```

## Product Vision
Agent Firewall is designed as a governance layer for teams working with AI agents and tool-enabled automation.

Its goal is to make tool calls visible, explainable and controllable by introducing a security workflow around each action:

- inspect what the agent attempted to do;
- classify the potential risk;
- apply deterministic policies;
- minimize or redact sensitive context;
- require human approval when needed;
- generate a traceable audit trail;
- keep decisions explainable.

## Core Capabilities
- Premium landing page for the Agent Firewall product.
- Security command center for AI agent tool calls.
- Deterministic policy engine with explainable decisions.
- Tool call inspector with safe payload previews.
- Risk score, risk signals and decision context.
- Human-in-the-loop approval workflow.
- Redaction-first interaction model.
- Audit trail for traceability across decision steps.
- Bilingual interface with pt-BR and en-US support.
- Visual identity system with logo, favicon, background and social preview assets.
- Frontend architecture prepared for product evolution.

## Why This Exists
AI agents should not have unrestricted access to tools by default.

As soon as an agent can call tools, it can attempt actions such as:

- reading sensitive files;
- sending external messages;
- opening pull requests;
- querying private data;
- running operational commands;
- interacting with third-party APIs;
- producing changes that require review.

Agent Firewall presents a product experience for placing a security and governance layer between the agent and those actions.

## Main Workflow
```text
1. Tool call received
2. Policy applied
3. Risk classified
4. Decision generated
5. Redaction recommended when needed
6. Human approval required for sensitive actions
7. Audit trail recorded
```

## Decision Model
Agent Firewall uses deterministic decisions to keep the workflow explainable.

Decision priority:

```text
block > require_approval > redact > sandbox_only > warn > allow
```

Supported decision types:

- `allow`
- `block`
- `require_approval`
- `redact`
- `warn`
- `sandbox_only`

Risk levels:

```text
low       0-30
medium   31-60
high      61-85
critical  86-100
```

Risk categories include:

- secret exposure;
- data leakage;
- destructive actions;
- external communication;
- filesystem access;
- code execution;
- repository writes;
- privacy risk;
- financial risk;
- permission escalation;
- prompt injection;
- unsafe plugin usage;
- untrusted input;
- compliance risk.

## Interface Highlights

### Landing Page
A cinematic product landing page presenting the core idea behind Agent Firewall:

> Before giving tools to AI agents, we need to give them limits.

The landing experience introduces the main security layers:

- agent input;
- policy filter;
- redaction layer;
- approval gate;
- audit record.

### Security Command Center
The main dashboard acts as an operational view for AI agent tool-call governance.

It includes:

- operational summary;
- security flow pipeline;
- intercepted tool-call timeline;
- central tool-call inspection panel;
- policy recommendation panel;
- human approval queue;
- risk panorama;
- audit trail.

### Tool Call Inspector
The inspector is designed to answer quickly:

- what the agent attempted to do;
- which decision was applied;
- why the decision was applied;
- what risks were detected;
- what payload summary is safe to display;
- whether approval is required;
- what policy recommendation should be followed.

### Human-in-the-Loop
Sensitive actions can require human review before continuing.

The approval queue is designed around clear operational states:

- pending;
- approved;
- rejected;
- reviewed.

### Audit Trail
The audit trail connects each relevant step of a tool-call decision:

- tool call received;
- policy applied;
- risk classified;
- decision generated;
- redaction recommended;
- action blocked or approved.

## Tech Stack
- React
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js
- Lucide React

## Architecture
```text
src/
  app/          Application composition and UI state
  components/   Presentation components grouped by product area
  data/         Tool-call scenarios and policy definitions
  domain/       Pure policy, audit, risk and recommendation logic
  i18n/         Typed dictionaries, provider, hook and formatters
  lib/          Shared helpers
  styles/       Global Tailwind/CSS styling
```

## Engineering Principles
Agent Firewall is structured around clear frontend and domain boundaries.

Key principles:

- keep policy logic outside UI components;
- keep domain functions deterministic and explainable;
- keep presentation components focused on rendering;
- keep interface copy centralized through i18n;
- keep sensitive payloads minimized in the UI;
- keep the experience defensive, auditable and transparent;
- avoid unnecessary dependencies;
- preserve a clean path toward backend enforcement.

## Policy Engine
The policy engine is isolated in the domain layer and designed to return structured decision data.

A policy evaluation can include:

- decision;
- risk level;
- risk score;
- matched policies;
- detected risks;
- reasons;
- recommended action;
- approval requirement;
- redaction recommendation;
- safe summary.

This keeps the product experience explainable and prepares the architecture for future server-side enforcement.

## Security Philosophy
Agent Firewall is based on secure-by-design principles for AI agent systems:

- do not give agents unrestricted tool access;
- inspect tool calls before sensitive actions;
- apply policy before execution;
- minimize sensitive data exposure;
- prefer redaction before sharing context;
- require human approval for high-risk actions;
- keep audit trails for important decisions;
- make every decision explainable;
- fail closed for sensitive workflows;
- treat agent output and tool requests as untrusted input.

## Product Direction
Agent Firewall is designed to evolve toward a full governance layer for AI agent tool calls.

Planned product areas include:

- backend policy enforcement API;
- persistent tool-call history;
- approval workflow with user roles;
- organization/workspace model;
- policy versioning;
- immutable audit events;
- editable policy rules;
- scenario builder;
- exportable audit reports;
- optional AI-assisted explanations;
- MCP-compatible gateway exploration;
- read-only repository analysis;
- controlled integration layer for external tools.

## Run Locally
Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Run TypeScript checks:

```bash
npm run check
```

Build the application:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Author
Built by Felipe Bueno.

Agent Firewall is part of a product-focused portfolio exploring AI agents, cybersecurity, secure-by-design interfaces, policy engines and visual systems for complex software workflows.

## Copyright
© 2026 Felipe Bueno. All rights reserved.

---

<a id="portuguese"></a>

<p align="right">
  <kbd><a href="#english">English</a></kbd>
  <kbd><a href="#portuguese">Português</a></kbd>
</p>

# Agent Firewall

## Camada Visual de Segurança para Tool Calls de Agentes de IA
Agent Firewall é um centro de comando visual para governar tool calls de agentes de IA por meio de decisões de política, classificação de risco, fluxos de redaction, gates de aprovação e trilhas de auditoria.

> Antes de dar ferramentas a agentes de IA, precisamos dar limites.

Agentes de IA estão se tornando capazes de interagir com arquivos, APIs, repositórios, bancos de dados, mensagens e sistemas operacionais. O Agent Firewall apresenta uma forma estruturada de inspecionar, classificar e revisar essas ações antes que elas alcancem contextos sensíveis.

O fluxo central é simples:

```text
Agente de IA → Tool Call → Policy Engine → Revisão de Risco → Aprovação / Redaction / Auditoria
```

## Visão do Produto
Agent Firewall foi pensado como uma camada de governança para times que trabalham com agentes de IA e automações com acesso a ferramentas.

O objetivo é tornar tool calls visíveis, explicáveis e controláveis por meio de um fluxo de segurança em torno de cada ação:

- inspecionar o que o agente tentou fazer;
- classificar o risco potencial;
- aplicar políticas determinísticas;
- minimizar ou redigir contexto sensível;
- exigir aprovação humana quando necessário;
- gerar uma trilha auditável;
- manter decisões explicáveis.

## Principais Recursos
- Landing page premium para o produto Agent Firewall.
- Centro de comando de segurança para tool calls de agentes de IA.
- Policy engine determinístico com decisões explicáveis.
- Inspeção de tool calls com prévias seguras de payload.
- Score de risco, sinais de risco e contexto da decisão.
- Fluxo de aprovação human-in-the-loop.
- Modelo de interação redaction-first.
- Trilha de auditoria para rastreabilidade das decisões.
- Interface bilíngue com suporte a pt-BR e en-US.
- Sistema visual com logo, favicon, background e imagem social.
- Arquitetura frontend preparada para evolução de produto.

## Por Que Este Projeto Existe
Agentes de IA não deveriam ter acesso irrestrito a ferramentas por padrão.

Quando um agente pode chamar ferramentas, ele pode tentar ações como:

- ler arquivos sensíveis;
- enviar mensagens externas;
- abrir pull requests;
- consultar dados privados;
- executar comandos operacionais;
- interagir com APIs de terceiros;
- produzir mudanças que exigem revisão.

Agent Firewall apresenta uma experiência de produto para posicionar uma camada de segurança e governança entre o agente e essas ações.

## Fluxo Principal
```text
1. Tool call recebida
2. Política aplicada
3. Risco classificado
4. Decisão gerada
5. Redaction recomendada quando necessário
6. Aprovação humana exigida para ações sensíveis
7. Trilha de auditoria registrada
```

## Modelo de Decisão
Agent Firewall utiliza decisões determinísticas para manter o fluxo explicável.

Prioridade de decisão:

```text
block > require_approval > redact > sandbox_only > warn > allow
```

Tipos de decisão suportados:

- `allow`
- `block`
- `require_approval`
- `redact`
- `warn`
- `sandbox_only`

Níveis de risco:

```text
baixo     0-30
médio     31-60
alto      61-85
crítico   86-100
```

Categorias de risco incluem:

- exposição de segredo;
- vazamento de dados;
- ações destrutivas;
- comunicação externa;
- acesso ao sistema de arquivos;
- execução de código;
- escrita em repositório;
- risco de privacidade;
- risco financeiro;
- escalonamento de permissão;
- prompt injection;
- uso inseguro de plugin;
- entrada não confiável;
- risco de compliance.

## Destaques da Interface

### Landing Page
Uma landing page cinematográfica que apresenta a ideia central do Agent Firewall:

> Antes de dar ferramentas a agentes de IA, precisamos dar limites.

A experiência inicial apresenta as principais camadas de segurança:

- entrada do agente;
- filtro de políticas;
- camada de redaction;
- gate de aprovação;
- registro de auditoria.

### Centro de Comando de Segurança
O dashboard principal funciona como uma visão operacional para governança de tool calls de agentes de IA.

Ele inclui:

- resumo operacional;
- pipeline de segurança;
- timeline de tool calls interceptadas;
- painel central de inspeção da tool call;
- painel de recomendação de política;
- fila de aprovação humana;
- panorama de risco;
- trilha de auditoria.

### Inspeção da Tool Call
A inspeção foi desenhada para responder rapidamente:

- o que o agente tentou fazer;
- qual decisão foi aplicada;
- por que a decisão foi aplicada;
- quais riscos foram detectados;
- qual resumo de payload é seguro exibir;
- se aprovação é necessária;
- qual recomendação de política deve ser seguida.

### Human-in-the-Loop
Ações sensíveis podem exigir revisão humana antes de continuar.

A fila de aprovação foi desenhada em torno de estados operacionais claros:

- pendente;
- aprovado;
- rejeitado;
- revisado.

### Trilha de Auditoria
A trilha de auditoria conecta cada etapa relevante da decisão de uma tool call:

- tool call recebida;
- política aplicada;
- risco classificado;
- decisão gerada;
- redaction recomendada;
- ação bloqueada ou aprovada.

## Stack
- React
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js
- Lucide React

## Arquitetura
```text
src/
  app/          Composição da aplicação e estado de UI
  components/   Componentes de apresentação agrupados por área do produto
  data/         Cenários de tool calls e definições de políticas
  domain/       Lógica pura de política, auditoria, risco e recomendação
  i18n/         Dicionários tipados, provider, hook e formatadores
  lib/          Helpers compartilhados
  styles/       Estilização global com Tailwind/CSS
```

## Princípios de Engenharia
Agent Firewall é estruturado em torno de fronteiras claras entre frontend e domínio.

Princípios principais:

- manter lógica de política fora dos componentes de UI;
- manter funções de domínio determinísticas e explicáveis;
- manter componentes de apresentação focados em renderização;
- centralizar textos de interface por i18n;
- minimizar payloads sensíveis na UI;
- manter a experiência defensiva, auditável e transparente;
- evitar dependências desnecessárias;
- preservar um caminho limpo para enforcement no backend.

## Policy Engine
O policy engine fica isolado na camada de domínio e foi desenhado para retornar dados estruturados de decisão.

Uma avaliação de política pode incluir:

- decisão;
- nível de risco;
- score de risco;
- políticas correspondentes;
- riscos detectados;
- motivos;
- ação recomendada;
- necessidade de aprovação;
- recomendação de redaction;
- resumo seguro.

Isso mantém a experiência de produto explicável e prepara a arquitetura para enforcement futuro no servidor.

## Filosofia de Segurança
Agent Firewall se baseia em princípios secure-by-design para sistemas com agentes de IA:

- não dar acesso irrestrito a ferramentas para agentes;
- inspecionar tool calls antes de ações sensíveis;
- aplicar política antes da execução;
- minimizar exposição de dados sensíveis;
- preferir redaction antes de compartilhar contexto;
- exigir aprovação humana para ações de alto risco;
- manter trilhas de auditoria para decisões importantes;
- tornar toda decisão explicável;
- falhar de forma segura em fluxos sensíveis;
- tratar saídas do agente e requisições de ferramenta como entradas não confiáveis.

## Direção do Produto
Agent Firewall foi desenhado para evoluir como uma camada completa de governança para tool calls de agentes de IA.

Áreas planejadas de produto incluem:

- API backend de enforcement de políticas;
- histórico persistente de tool calls;
- fluxo de aprovação com papéis de usuário;
- modelo de organização/workspace;
- versionamento de políticas;
- eventos imutáveis de auditoria;
- regras de política editáveis;
- criador de cenários;
- relatórios de auditoria exportáveis;
- explicações opcionais assistidas por IA;
- exploração de gateway compatível com MCP;
- análise read-only de repositórios;
- camada controlada de integração com ferramentas externas.

## Como Rodar Localmente
Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Rode as checagens TypeScript:

```bash
npm run check
```

Gere o build da aplicação:

```bash
npm run build
```

Pré-visualize o build de produção:

```bash
npm run preview
```

## Autor
Desenvolvido por Felipe Bueno.

Agent Firewall faz parte de um portfólio orientado a produto, explorando agentes de IA, cibersegurança, interfaces secure-by-design, policy engines e sistemas visuais para fluxos complexos de software.

## Copyright
© 2026 Felipe Bueno. Todos os direitos reservados.
