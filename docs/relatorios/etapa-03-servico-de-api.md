# Etapa 3 — Serviço de API (GitHub)

**Exigência do curso:** arquivo de serviço (ex.: `api.js`) com a função de fetch pronta e rota de API conectada (entrega parcial); consumo de API pública (entrega final).

## O que foi feito

### `src/services/api.ts`
- `fetchJson<T>(url, signal?)`: o fetch genérico do projeto.
  - Tempo limite de 10 s (`AbortSignal.timeout`), combinado com o cancelamento do componente (`AbortSignal.any`).
  - Converte falhas em `ApiError` com mensagem em português, pronta para a tela: sem conexão, demora, 404, limite de consultas (403/429) e outros códigos.
  - Cancelamento feito pelo próprio componente não vira erro na tela.
- `getGithubRepos(user, signal?, limit = 6)`: busca `GET https://api.github.com/users/{user}/repos?per_page=100&sort=pushed`.
  - Valida o nome de usuário antes de montar a URL.
  - Confere se a resposta é um array.
  - Converte cada item com `toRepo()`, que não confia no formato externo: checa o tipo de cada campo, descarta forks e arquivados e só aceita `homepage` com `http(s)://`.
  - Ordena pelo push mais recente e devolve os 6 primeiros.
- Tipo `GithubRepo` contendo só os campos que a interface usa.

### `src/hooks/useGithubRepos.ts`
- Estado discriminado: `loading | error | success`.
- `AbortController` no `useEffect`: cancela a requisição ao sair da página, sem atualizar estado de componente desmontado.
- `retry()` incrementa uma tentativa e dispara o efeito de novo.

### `src/components/sections/GithubRepos.tsx` (na página `/projetos`)
- **Carregando:** 6 cards-esqueleto pulsando, com `aria-busy` na seção.
- **Erro:** card com `role="alert"`, a mensagem do `ApiError` e o botão "Tentar de novo".
- **Vazio:** mensagem própria.
- **Sucesso:** grade de cards com nome, descrição, linguagem, estrelas e data (`Intl.DateTimeFormat` pt-BR). O card inteiro é clicável (o link do título se estende por cima do card) e abre o repositório com `rel="noopener noreferrer"`.

## Por que a API do GitHub

É pública, não precisa de chave (nada secreto no código do navegador) e mostra trabalho real do autor: hoje lista os entregáveis 1 a 6 do curso.

## Verificação

- `tsc` e `build`: sem erros.
- **Sucesso:** no navegador apareceram 6 repositórios reais (`entregavel-6-api` ... `entregavel-1-componentes`).
- **Erro:** o `fetch` foi trocado no console para falhar só nas chamadas a `api.github.com`; a tela mostrou "Sem conexão com a internet ou o GitHub está fora do ar." com o botão. Com o fetch restaurado, "Tentar de novo" carregou os 6 repositórios.

## Limitações conhecidas

- Sem token, a API do GitHub aceita 60 consultas por hora por IP. Quem passar disso vê a mensagem de limite. Não há cache entre visitas.
