# Portfólio — Elias Sena

Site pessoal feito com [Astro](https://astro.build): estático, rápido e sem framework de UI no cliente.

## Rodando localmente

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # checa tipos e gera /dist
npm run preview   # serve o /dist
```

## Onde editar o conteúdo

Todo o conteúdo fica em [`src/data/site.ts`](src/data/site.ts):

| Campo | O que é |
| --- | --- |
| `profile` | nome, cargo, textos do "Sobre", e-mail, GitHub, LinkedIn |
| `education` / `experience` | cartões de formação e experiência |
| `skills` | grupos de habilidades — a seção some se a lista estiver vazia |
| `projects` | cards de projetos — a seção some se a lista estiver vazia |

Links vazios (`email`, `github`, `linkedin`) não aparecem no site.

### Formulário de contato

1. Crie uma chave gratuita em <https://web3forms.com> usando o e-mail que vai receber as mensagens.
2. Cole a chave em `profile.web3formsKey`.

Sem chave, o formulário abre o app de e-mail do visitante com a mensagem já preenchida.

## Estrutura

```
src/
  components/   Nav, Hero, Terminal, About, Skills, Projects, ProjectCard, Contact, Footer…
  data/         site.ts — conteúdo
  layouts/      Base.astro — <head>, SEO, tema
  pages/        index.astro
  scripts/      reveal (animação ao rolar), magnetic (botões)
  styles/       global.css — tokens de cor, tipografia e utilitários
```

## Publicação (GitHub Pages)

1. Envie o projeto para um repositório no GitHub (de preferência `SEU-USUARIO.github.io`).
2. Em **Settings → Pages**, escolha **Source: GitHub Actions**.
3. Ajuste `site` em `astro.config.mjs` (e `base`, se o repositório tiver outro nome).

O workflow em `.github/workflows/deploy.yml` publica a cada push na `main`.
