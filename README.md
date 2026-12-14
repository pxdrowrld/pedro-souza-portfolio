# Pedro Souza — Portfólio

**Deploy:** https://pedro-souza-portfolio.vercel.app
**Repositório:** https://github.com/pxdrowrld/pedro-souza-portfolio

Portfólio pessoal de Pedro Souza, estudante de Engenharia de Software/Análise e Desenvolvimento de Sistemas (ADS) na Universidade CEUMA (São Luís, MA), com foco em Inteligência Artificial e Machine Learning. O site reúne quem eu sou, minha formação, as tecnologias que uso, as certificações, os projetos em que trabalho e os repositórios públicos do meu GitHub, buscados ao vivo pela API.

Projeto final da disciplina de desenvolvimento front-end com React.

![Página inicial no desktop, tema escuro](docs/prints/desktop-inicio-escuro.jpg)

## Funcionalidades

- **Página única de rolagem com React Router:** o portfólio é uma página só, feita para ser rolada. O menu usa rotas (`/`, `/sobre`, `/projetos`, `/contato`): cada uma mostra a mesma página e rola até a seção, e o item ativo acompanha a rolagem. Endereços que não existem caem numa página 404 própria.
- **Layout único:** Header com o menu (vira painel no celular), o conteúdo da página (`<Outlet />`) e Footer.
- **Consumo de API pública:** a página Projetos lista os repositórios mais recentes do GitHub, com tela de carregando, mensagem de erro e botão "Tentar de novo".
- **Tema claro e escuro:** escolhido no botão do Header (Context API), salvo no `localStorage`. Na primeira visita, segue o tema do sistema.
- **Modo leve:** desliga os efeitos pesados para computadores e celulares mais simples. A qualidade dos efeitos também se ajusta sozinha ao FPS real da máquina.
- **Responsivo:** testado de 320px a 1440px, sem rolagem lateral.
- **Acessível:** link "Pular para o conteúdo", foco visível, `aria-*` no menu e nos estados da API, e respeito a "reduzir movimento" do sistema.

## Prints

### Desktop

| Certificações | Projetos (API do GitHub) |
|---|---|
| ![Seção de certificações](docs/prints/desktop-certificacoes-escuro.jpg) | ![Repositórios vindos da API do GitHub](docs/prints/desktop-projetos-github-escuro.jpg) |

Tema claro:

![Página inicial no tema claro](docs/prints/desktop-inicio-claro.jpg)

### Celular

| Início | Menu aberto (tema claro) | Projetos |
|---|---|---|
| ![Início no celular](docs/prints/mobile-inicio-escuro.jpg) | ![Menu do celular aberto](docs/prints/mobile-menu-claro.jpg) | ![Projetos no celular](docs/prints/mobile-projetos-escuro.jpg) |

## Tecnologias

| Área | Ferramentas |
|---|---|
| Base | React 19, TypeScript, Vite 8 |
| Estilo | Tailwind CSS v4 |
| Rotas | React Router 8 |
| Estado global | Context API (`ThemeContext`) |
| API | API REST pública do GitHub, com `fetch` |
| Animação | GSAP, Motion, OGL (WebGL) e componentes do [React Bits](https://reactbits.dev) |
| Qualidade | ESLint (config do Vite), oxlint, testes em navegador com Playwright |
| Deploy | Vercel |

## Estrutura de pastas

```
src/
├── App.tsx              # rotas: "/:secao?" (página única) e "*" (404)
├── main.tsx             # ponto de entrada: ThemeProvider + App
├── pages/               # Home (a página única com todas as seções) e NotFound
├── components/
│   ├── layout/          # Layout (Header + Outlet + Footer) e Header
│   ├── sections/        # as seções da página (Hero, Sobre, Projetos, Contato...)
│   ├── ui/              # peças reutilizáveis: Button, Card, ThemeToggle, SectionTitle...
│   └── reactbits/       # componentes visuais da biblioteca React Bits
├── services/
│   └── api.ts           # toda chamada de rede: fetch com tempo limite, erros e validação
├── contexts/            # ThemeContext (tema claro/escuro)
├── hooks/               # useTheme, useGithubRepos, useActiveSection, usePageTitle...
├── lib/                 # lógica sem React: modo leve, qualidade adaptativa, intro
└── data/                # conteúdo do portfólio: perfil, projetos, skills, certificações
```

## Como rodar localmente

> A foto do autor (`public/avatar.webp`) não fica no repositório, por privacidade. Sem ela, o card da seção Sobre aparece sem foto; para usar a sua, coloque uma imagem nesse caminho.

Precisa do [Node.js](https://nodejs.org) 20.19 ou mais novo e do Git.

```bash
git clone https://github.com/pxdrowrld/pedro-souza-portfolio.git
cd pedro-souza-portfolio
npm install
npm run dev
```

Abra http://localhost:5173.

Outros comandos:

```bash
npm run build     # gera a versão de produção em dist/
npm run preview   # serve o build em http://localhost:4173
npm run lint      # ESLint
```

Testes em navegador (usam o Google Chrome instalado):

```bash
node scripts/prod-check.mjs                          # testa o site publicado
node scripts/prod-check.mjs http://localhost:4173    # testa o build local (rode npm run preview antes)
```

## Deploy

O site está na Vercel. O arquivo `vercel.json` manda qualquer endereço para o `index.html` (SPA fallback). Assim, abrir `/projetos` direto ou dar F5 numa página não dá erro 404: o React Router decide o que mostrar. Para a Netlify, a mesma regra está em `public/_redirects`.

## Reflexões

### Qual a importância de separar as páginas (`pages`) dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?

Cada pasta passa a ter um único motivo para mudar. Uma página só decide o que aparece naquela rota e em que ordem. Os componentes sabem desenhar uma coisa (um botão, um card, uma seção) e não sabem em que página estão. O serviço é o único lugar que conhece URLs, formato da resposta e tratamento de erro da API.

Na prática, isso me ajudou várias vezes neste projeto:
- Quando liguei o menu às rotas do React Router, as seções não precisaram mudar: só a página que as monta passou a ler a rota e rolar até a seção certa.
- O `Card` e o `Button` são os mesmos nos repositórios do GitHub, no Hero e na página 404.
- Se o GitHub mudar a API amanhã, o conserto fica em `services/api.ts`, e nenhuma tela é tocada.

Também fica mais fácil testar: dá para simular a API falhando sem mexer em nenhum componente. E quem chega no projeto acha as coisas pelo nome da pasta.

### Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?

Um projeto publicado prova que funciona. Qualquer pessoa abre o link e usa, sem instalar nada e sem confiar só na minha palavra. Publicar também me obrigou a resolver problemas que não aparecem no meu computador: rotas que davam 404 no servidor, rolagem lateral em celular de 320px, a API fora do ar.

O README é a porta de entrada porque o recrutador tem pouco tempo e quase nunca vai clonar o repositório. Em um minuto, ele precisa entender o que o projeto faz, ver que funciona (link e prints) e saber com quais tecnologias foi feito. Um README claro também mostra como eu me comunico: se consigo explicar decisões, organizar informação e pensar em quem vai usar o que eu fiz. Um projeto bom sem documentação parece inacabado; o mesmo projeto bem documentado parece trabalho profissional.

## Autor

**Pedro Souza** — Software Engineer em formação
GitHub: [@pxdrowrld](https://github.com/pxdrowrld)
