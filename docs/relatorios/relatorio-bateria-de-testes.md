# Bateria final de testes — 11/12/2026

Site testado: https://pedro-souza-portfolio.vercel.app. O build publicado (`index-Dzj5LZp1.js`) é o mesmo do commit atual.

## 1. Qualidade do código

| Verificação | Comando | Resultado |
|---|---|---|
| ESLint (config do Vite) | `npx eslint .` | **0 erros, 0 avisos** |
| Tipos | `npx tsc -b` | **0 erros** |
| Build de produção | `npm run build` | **passa, 0 avisos** |

## 2. Testes funcionais em produção (`scripts/prod-check.mjs`)

**179/179 verificações passaram.** A saída completa está em `prod-check-saida.txt`.

- **Responsividade:** 2 temas × 5 larguras (320, 375, 768, 1024, 1440) × 4 rotas. Em todas as combinações:
  - HTTP 200;
  - nenhuma rolagem lateral;
  - tema aplicado corretamente;
  - menu certo para a largura;
  - nenhum erro de JavaScript.
- **Navegação:** menu do desktop (4 rotas, com o item ativo certo) e menu do celular (abre, navega e fecha).
- **API do GitHub:**
  - carrega os 6 repositórios;
  - com a API bloqueada, mostra a mensagem de erro;
  - "Tentar de novo" recupera.
- **Tema:** o clique troca o tema, salva no `localStorage` e a escolha continua depois de recarregar.
- **SPA fallback** (etapa 7): rotas diretas, barra no fim, rotas inexistentes e caminhos profundos respondem 200 com o app; arquivos reais são servidos sem reescrita.

## 3. Lighthouse 12 (produção)

Celular = emulação de aparelho médio com CPU 4× mais lenta e rede 4G lenta. Desktop = preset desktop.

| Página | Dispositivo | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Início | celular | 66 | **100** | **100** | **100** | 3,0 s | 850 ms | 0 |
| Início | desktop | 86 | **100** | **100** | **100** | 0,6 s | 250 ms | 0,008 |
| Sobre | celular | 76 | **100** | **100** | **100** | 3,4 s | 370 ms | 0 |
| Sobre | desktop | 95 | **100** | **100** | **100** | 0,7 s | 130 ms | 0 |
| Projetos | celular | 70 | **100** | **100** | **100** | 3,0 s | 650 ms | 0 |
| Projetos | desktop | 84 | **100** | **100** | **100** | 0,8 s | 280 ms | 0,004 |
| Contato | celular | 57 | **100** | **100** | **100** | 5,0 s | 600 ms | 0,037 |
| Contato | desktop | 85 | **100** | **100** | **100** | 1,5 s | 120 ms | 0,066 |

**Leitura:**
- Acessibilidade, boas práticas e SEO estão em 100 em todas as páginas.
- O desempenho no celular fica entre 57 e 76: com a CPU 4× mais lenta, o peso está no JavaScript dos efeitos (WebGL, GSAP, Motion). Detalhes e caminhos no relatório de otimização.
- O CLS fica abaixo de 0,1 (meta "bom") em todas.

## 4. Auditoria de design (impeccable detect na página renderizada)

- **Corrigido nesta rodada:** contraste de textos secundários abaixo de 4,5:1 (eyebrows, rodapé, rótulos), passando de `text-white/30…/50` para `/60`. As falhas de contraste em texto legível zeraram.
- **Mantidos de propósito** (identidade visual já aprovada pelo Pedro nas sessões anteriores):
  - texto em degradê nos títulos (`gradient-text`);
  - rótulos numerados acima dos títulos;
  - halos radiais de luz.
- **Restante:** um aviso de contraste em camada decorativa marcada `aria-hidden` ("unread layer"), que não é lida por leitores de tela.

## Não testado

- Firefox e Safari reais. O teste automatizado usa Chromium.
- Aparelho celular físico. O celular foi emulado.
