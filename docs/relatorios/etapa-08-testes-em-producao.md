# Etapa 8 — Testes da aplicação em produção

**Exigência do curso (entrega final, Parte 2):** testar a aplicação em produção (responsividade, API, navegação).

## Como foi feito

Foi criado o script `scripts/prod-check.mjs`, que roda num Chrome real sem janela (playwright-core) contra a URL de produção.

Ele percorre 2 temas × 5 larguras (320, 375, 768, 1024 e 1440px) × 4 rotas e confere em cada combinação:
- o status HTTP 200;
- se há rolagem lateral (`scrollWidth <= clientWidth`);
- se o tema aplicado é o pedido;
- se aparece o menu certo para a largura (links no desktop, botão de menu no celular);
- se houve erro de JavaScript na página.

Também testa:
- **Navegação pelo menu do desktop:** URL certa e item ativo certo em cada página.
- **Menu do celular:** abre, navega e fecha.
- **API do GitHub:**
  - carrega os repositórios;
  - com a API bloqueada (`page.route(...).abort()`), mostra a mensagem de erro;
  - "Tentar de novo" recupera.
- **Tema:** o clique troca o tema, salva no `localStorage` e a escolha continua depois de recarregar.

Para rodar: `node scripts/prod-check.mjs [url]` (padrão: a URL de produção).

## Problemas encontrados e corrigidos

| Problema | Causa | Correção |
|---|---|---|
| Rolagem lateral de 40px em `/sobre` com 320px | O ProfileCard tem `w-[340px]` e o item do grid não encolhia (`min-width: auto`) | `grid-cols-1` + `[&>*]:min-w-0` no grid de `About.tsx` |
| Header mais largo que 320px | Logo + Modo leve + tema + menu não cabiam | `gap-2` no celular, logo `h-6`, e abaixo de 360px o botão Modo leve mostra só o ícone |
| Rolagem lateral de 7px em `/projetos` com 768 e 1024px | O brilho da borda dos cards (BorderGlow) passa 7px para fora | `overflow-x-clip` na seção em todas as larguras (antes só no celular) |
| "Falha" do item ativo no menu e do painel do celular | Do próprio teste: as páginas são lazy, então a URL muda antes de a página nova entrar | O teste espera o item ativo e o fechamento do painel (até 10 s) antes de conferir |

## Resultado

- **Primeira rodada em produção:** 169/179.
- **Depois das correções** (publicado de novo; o hash `index-CHdAlEAD.js` em produção é o mesmo do build local): **179/179 verificações passaram**.
- A saída completa está em `docs/relatorios/prod-check-saida.txt`.

## Limitações

- Navegador testado: Chromium. Firefox e Safari não foram testados automaticamente.
- O teste em celular é emulado (viewport, toque e user agent), não um aparelho real.
