# Etapa 9 — README completo

**Exigência do curso:**
- Entrega final, Parte 3: README com descrição, prints de tela (desktop e mobile), tecnologias, instruções para rodar localmente e links do deploy.
- Parte 4 das duas entregas: as reflexões.

## O que foi feito

O `README.md` foi reescrito do zero; o antigo descrevia o projeto como "página única" e estava desatualizado. Seções, na ordem:
1. Título, **links do deploy e do repositório logo no topo** (o enunciado pede o link explícito) e descrição.
2. Print principal (início, desktop, tema escuro).
3. Funcionalidades: rotas, layout, API, tema, modo leve, responsividade, acessibilidade.
4. Prints: 4 de desktop (Certificações, Projetos/API, Início claro e o principal); nenhum mostra o rosto do autor e 3 de celular (Início, menu aberto no tema claro, Projetos).
5. Tabela de tecnologias.
6. Estrutura de pastas comentada.
7. Como rodar localmente: clone, `npm install`, `npm run dev`, mais build, preview, lint e os testes em navegador.
8. Deploy e SPA fallback.
9. **Reflexão da entrega parcial:** separar `pages`, `components` e `services`.
10. **Reflexão da entrega final:** projeto documentado e publicado, e por que o README é lido primeiro.
11. Autor.

## Prints

- Gerados por `scripts/readme-prints.mjs`: Chrome sem janela, intro pulada e tema forçado pelo `localStorage`. Saem como JPEG com qualidade 82, entre 70 e 100 KB cada, em `docs/prints/`.
- O celular usa 390×844 com densidade 2× e emulação de toque.
- Rodar de novo atualiza todos: `node scripts/readme-prints.mjs [url]`.

## Problemas encontrados ao gerar os prints (e corrigidos)

| Problema | Correção |
|---|---|
| O painel do menu no celular era translúcido: o título "Sobre mim" aparecia por trás dos links | `.mobile-panel` com fundo opaco (`var(--bg)`) e sombra |
| No tema claro, o nome "Pedro Souza / Software Engineer" dentro do ProfileCard ficava escuro sobre fundo escuro | O wrapper do ProfileCard virou `dark-island` |

## Pontos para o revisor olhar

- As reflexões estão escritas em primeira pessoa como o Pedro; ele deve ler e ajustar com a própria voz.
- O link do repositório (`github.com/pxdrowrld/pedro-souza-portfolio`) só passa a valer depois da etapa 10.
