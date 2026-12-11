# Etapa 10 — Repositório no GitHub

**Exigência do curso:** o projeto deve ser entregue em um repositório no GitHub, com o link na entrega.

**Repositório:** https://github.com/pxdrowrld/pedro-souza-portfolio (público, com o site do deploy na descrição)

## O que foi feito

1. **Limpeza dos arquivos internos de trabalho.** Ficaram só na máquina local e entraram no `.gitignore`:
   - notas de sessão: `CONTEXTO_SESSAO.md`, `contexto-portfolio.md`;
   - logs e relatórios do Codex: `codex-log.txt`, `codex-ultima-mensagem.md`, `CODEX-OTIMIZACAO.md`, `OTIMIZACAO-RELATORIO.md`;
   - configurações de ferramentas: `.claude/`, `.impeccable/`, `.audit.local/`, `.vercel/`.
2. **Remoção também do histórico.** Esses arquivos já tinham sido commitados antes. Com `git filter-branch --index-filter "git rm -r --cached ..."`, eles saíram de **todos** os 16 commits, não só do último; só assim não aparecem no histórico público.
   - Antes da reescrita foi criado o branch local `backup-antes-do-github` com o histórico original. Ele não foi enviado.
   - Efeito colateral: a reescrita apagou esses arquivos da pasta de trabalho. Eles foram restaurados a partir do backup e continuam no disco, agora ignorados pelo Git.
   - Os hashes dos commits mudaram. O commit de base citado no relatório da etapa 1 (`a987780`) agora tem outro hash; a mensagem é a mesma.
3. **Varredura de segredos no histórico** (padrões de chave OpenAI, GitHub, Google e `api_key=`): nada encontrado. O projeto não usa nenhuma chave; a API do GitHub é pública.
4. **Autor dos commits:** e-mail `noreply` do GitHub configurado só neste repositório (`git config` local), sem expor e-mail pessoal. A configuração global do Git não foi alterada.
5. **Publicação:** branch `master` → `main`, `gh repo create --public` e `git push -u origin main`.

## Verificação

- A raiz do repositório no GitHub tem só arquivos do projeto: `.gitignore`, `.oxlintrc.json`, `README.md`, `docs`, `eslint.config.js`, `index.html`, `package*.json`, `public`, `scripts`, `src`, `tsconfig*`, `vercel.json`, `vite.config.ts`.
- Nenhum dos arquivos internos aparece em nenhum commit (`git ls-tree` em todo o histórico).
- 16 commits publicados; os das etapas:

```
9a80eb4 chore: ignora arquivos internos de trabalho
a70595b docs: README completo com prints, tecnologias, como rodar e reflexões (etapa 9)
fddfd7d test: bateria de testes em produção e correções de responsividade (etapa 8)
375ce25 feat: SPA fallback na Vercel/Netlify e caminhos absolutos (etapa 7)
870da71 chore: ESLint (config Vite), correções de hooks e remoção de componentes sem uso (etapa 6)
66056c1 feat: ThemeContext com tema claro/escuro salvo no localStorage (etapa 5)
fe5a808 feat: serviço de API do GitHub, Button, Card e seção Explore (etapas 3 e 4)
aa994d7 feat: React Router com Layout, Header e 4 páginas (etapa 2)
44a373a refactor: organiza src em components, hooks e lib (etapa 1)
fbf5537 chore: ajustes visuais anteriores às etapas do curso (sobre, certificações, menu removido)
b944e3f Documenta a bateria de desempenho e as verificações
```

## Não feito (opcional)

- A Vercel ainda não está ligada ao repositório: o deploy continua manual pela CLI. Ligar faria cada push publicar sozinho, mas exige autorizar a integração Vercel ↔ GitHub na conta do Pedro.
