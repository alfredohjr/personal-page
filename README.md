# Personal Page

Site pessoal construído com Next.js 16, React 19 e Tailwind CSS v4. Inclui blog renderizado via Markdown, cena 3D interativa, mural de conquistas e integração planejada com PostgreSQL para likes e comentários.

## Stack

- **Next.js 16** com App Router
- **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **React Three Fiber** — cena 3D na home
- **Prisma** + **PostgreSQL** — likes e comentários do blog
- **Octokit** — busca de posts via GitHub API
- **react-markdown** — renderização de conteúdo

## Como rodar

**Pré-requisito:** Docker e Docker Compose instalados.

```bash
docker compose up --build
```

Acesse em `http://localhost:3001`.

Na primeira execução, rode as migrations do banco em outro terminal:

```bash
docker compose exec app npx prisma migrate deploy
```

## Conteúdo via Markdown

O blog lê arquivos `.md` de um repositório GitHub privado via GitHub API (Octokit). O fluxo é:

```
Escreve no Obsidian → sincroniza com repo privado no GitHub → site busca e renderiza
```

### Estrutura esperada de um post

```markdown
---
title: Título do Post
date: 2026-06-29
excerpt: Resumo curto que aparece na listagem.
---

Conteúdo do post aqui em Markdown normal.

## Subtítulo

Parágrafos, listas, código — tudo funciona.
```

O nome do arquivo vira o `slug` da URL. Ex: `meu-post.md` → `/blog/meu-post`.

> **Status atual:** o blog ainda exibe dados mock enquanto a integração com a GitHub API está sendo finalizada.

## Estrutura do projeto

```
app/
  page.tsx              # Home com cena 3D
  blog/
    page.tsx            # Listagem de posts
    [slug]/page.tsx     # Post individual
  conquistas/page.tsx   # Mural de conquistas
  contact/page.tsx      # Contato
  portfolios/page.tsx   # Portfólio

components/
  Canvas3D.tsx          # Cena Three.js da home
  MarkdownRenderer.tsx  # Renderizador de Markdown
  PorscheViewer3D.tsx   # Viewer 3D

prisma/
  schema.prisma         # Modelos Post e Comment

public/
  models/               # Modelos 3D (.glb)

the_manager/
  backlog.md            # Controle de tarefas do projeto
```

## Variáveis de ambiente

Crie um `.env` na raiz baseado no `.env.example`:

```env
DATABASE_URL=postgresql://postgres:postgres@db:5432/personal_page
```

Para a integração com GitHub (blog), será necessário adicionar:

```env
GITHUB_TOKEN=ghp_...
GITHUB_REPO=usuario/repo-dos-posts
```

## Licença

Consulte o arquivo [LICENSE](./LICENSE).
