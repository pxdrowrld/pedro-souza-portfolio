# Relatório de otimização — 11/12/2026

## Estado atual (medido)

### Tamanho do JavaScript (gzip)

| Arquivo | gzip | Quando carrega |
|---|---|---|
| `index` (app + página Início) | 72,6 kB | na abertura |
| `react` (React + ReactDOM + React Router) | 65,6 kB | na abertura |
| `motion` (Framer Motion) | 63,6 kB | na abertura (pré-carregado) |
| `gsap` | 50,7 kB | na abertura (pré-carregado) |
| `About` (página Sobre) | 53,0 kB | ao abrir /sobre |
| `DitherVeil` (orbe do Hero) | 20,9 kB | só no desktop, com o Hero visível |
| `Contact` | 15,8 kB | ao abrir /contato |
| `Projects` | 13,4 kB | ao abrir /projetos |
| CSS | 19,8 kB | na abertura |
| **JS na abertura** | **≈ 253 kB** | |
| JS total (todas as páginas) | 390 kB | |

Lighthouse no celular: desempenho entre 57 e 76, TBT entre 370 e 850 ms. No desktop: entre 84 e 95. O tempo de CPU vai para:
- `react` (≈ 1,5 s com a CPU desacelerada);
- `gsap` (≈ 0,65 s);
- `index` (≈ 0,57 s);
- o desenho dos efeitos WebGL (raios de luz, pontilhado, prisma do Contato).

## O que já está otimizado

1. **Divisão por rota:** Sobre, Projetos, Contato e 404 viram arquivos separados (`lazy()`) e só baixam quando a pessoa navega até eles. Esta foi a otimização desta entrega.
2. **Efeitos pesados sob demanda:** WebGL e canvas carregam só perto da tela (`WhenVisible`, `useNearViewport`) e desmontam ao sair, sem acumular contextos WebGL.
3. **Efeitos decorativos depois do conteúdo:** pontilhado global, granulado e mira só ligam com o navegador ocioso (`requestIdleCallback`).
4. **Qualidade adaptativa** (`lib/quality.ts`): mede o FPS real e reduz a resolução dos efeitos em máquinas fracas. Em sessões anteriores, isso levou um PC sem placa de vídeo de 6 para 26 FPS e um celular de 4 para 19 FPS.
5. **Modo leve** no Header: desliga todo efeito pesado.
6. **Cache:** arquivos com hash em `/assets/` têm cache de 1 ano (`immutable`) na Vercel. A segunda visita não baixa nada de novo.
7. **Fonte do título pré-carregada** e imagens em WebP.
8. **Removidos 6 componentes sem uso** (etapa 6). Eles não iam para o build, mas pesavam no projeto.

## Próximos passos recomendados (por ganho estimado)

| # | Ação | Ganho estimado | Esforço |
|---|---|---|---|
| 1 | **Tirar o `motion` da abertura:** só é usado em componentes abaixo da dobra; carregá-lo junto com eles | −63 kB na abertura; TBT do celular −150 a −250 ms | médio |
| 2 | **Começar no modo leve em celulares com CPU fraca** (`navigator.hardwareConcurrency <= 4` ou `deviceMemory <= 4`), com o botão para ligar tudo | maior ganho no Lighthouse celular (TBT, SI) | baixo |
| 3 | **Contato no celular** (LCP 5 s): o título "ENTRE EM CONTATO" (TextPressure) mede a fonte várias vezes antes de pintar. Mostrar o texto estático primeiro e animar depois | LCP −2 s no celular | baixo |
| 4 | **Carregar o `gsap` só onde há animação por rolagem** (hoje vai na abertura) | −50 kB na abertura | médio |
| 5 | **Textura de ruído** gerada em tempo real (blob de 100 KB): trocar por um WebP pequeno pré-gerado | −100 KB de memória/decodificação | baixo |
| 6 | **`modulepreload` só do necessário:** o Vite pré-carrega `motion` e `gsap` mesmo sem uso imediato. Ajustar `manualChunks` para que não sejam dependências do `index` | junto com o item 1 | baixo |

Meta realista com os itens 1, 2 e 3: Lighthouse celular acima de 85, sem mudar o visual no desktop.

## Como medir de novo

```bash
npm run build && npm run preview
node scripts/prod-check.mjs http://localhost:4173
npx lighthouse https://pedro-souza-portfolio.vercel.app --preset=desktop
npx lighthouse https://pedro-souza-portfolio.vercel.app          # celular (padrão)
```
