# Portfólio — Yuri Cardoso

Portfólio pessoal bilíngue (**pt-BR** / **en-US**) com suporte a temas claro e escuro, reunindo projetos principais, estudos organizados por tecnologia, experiências profissionais, formação acadêmica e certificações.

🔗 **Acesse online:** [https://yuricardososmd.github.io](https://yuricardososmd.github.io)

---

## Stack utilizada

- **React 18** + **TypeScript**
- **Vite 6** (build e servidor de desenvolvimento)
- **Tailwind CSS v4** (`@tailwindcss/vite` + design tokens em `@theme`)
- **lucide-react** (ícones)
- **ESLint** (flat config com `typescript-eslint`, `react-hooks` e `react-refresh`)
- **Vitest + Testing Library** (testes unitários e de componentes)
- **GitHub Pages + GitHub Actions** (CI/CD com lint, typecheck, testes e deploy)

---

## Estrutura de pastas

```text
├── .github/workflows/
│   └── static.yml               # Pipeline de build e deploy no GitHub Pages
├── public/
│   ├── assets/                  # Imagem de Open Graph/Twitter e favicon
│   ├── demos/                   # Demos estáticas independentes (HTML/CSS/JS)
│   ├── curriculo-yuri-cardoso.pdf
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/                  # Imagens importadas pelos componentes (com hash no build)
│   ├── components/
│   │   ├── layout/              # Header e Footer
│   │   ├── ui/                  # Button, Card, Tag e SectionTitle
│   │   ├── CredentialCard.tsx
│   │   ├── FeaturedProject.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectImage.tsx
│   │   ├── SocialLinks.tsx
│   │   └── TechCard.tsx
│   ├── data/                    # Dados estruturados (perfil, projetos, tecnologias, etc.)
│   ├── hooks/                   # useHashRoute, useTheme e useDocumentMeta
│   ├── i18n/                    # Dicionários pt-BR e en-US + LanguageProvider
│   ├── pages/
│   │   ├── Home/                # Hero, AboutSummary, ProjectsSection, TechnologiesSection
│   │   ├── About.tsx
│   │   └── TechPage.tsx
│   ├── types/                   # Interfaces e tipos compartilhados
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
└── index.html
```

---

## Como rodar localmente

Pré-requisito: **Node.js 20+** e **npm**.

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Scripts disponíveis:

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor local do Vite com HMR |
| `npm run build` | Compila TypeScript e gera o bundle de produção em `dist/` |
| `npm run preview` | Serve localmente o conteúdo gerado em `dist/` |
| `npm run lint` | Executa análise estática com ESLint |
| `npm run typecheck` | Verifica tipos TypeScript sem emitir arquivos (`tsc --noEmit`) |
| `npm test` | Executa a suíte de testes automatizados com Vitest |
| `npm run test:watch` | Executa os testes em modo watch durante o desenvolvimento |

---

## Como adicionar conteúdo

Toda texto visível na interface é tipado com `TranslationKey`, e a paridade entre português e inglês é validada em tempo de compilação (`en-US.ts` usa `satisfies Record<keyof typeof ptBR, string>`).

### Adicionar um projeto principal (Home)

1. Salve a imagem do projeto em `src/assets/`.
2. Adicione as chaves de título, descrição e texto alternativo nos dois dicionários:
   - `src/i18n/pt-BR.ts` (ex.: `'project.novoProjeto.title'`, `'project.novoProjeto.description'`, `'project.novoProjeto.alt'`)
   - `src/i18n/en-US.ts` (mesmas chaves em inglês)
   - Caso precise de uma nova tag de tecnologia, crie `'tag.<nome>'` em ambos os dicionários.
3. Importe a imagem e adicione o item em `mainProjects` no arquivo `src/data/projects.ts` (defina `featured: true` apenas se quiser torná-lo o destaque principal).

### Adicionar uma tecnologia ou projeto dentro de uma tecnologia

1. Para uma **nova tecnologia**, importe o ícone em `src/assets/` e inclua um novo objeto `TechPageData` em `src/data/techPages.ts` com `slug`, `name`, `icon`, `status` (`'completed'` ou `'coming-soon'`), `intro`, `skills` e `projects`. A rota `#/tecnologia/<slug>` e o card na Home passam a funcionar automaticamente.
2. Para um **novo projeto em uma tecnologia existente**:
   - Adicione a imagem em `src/assets/` (e, se for uma demo estática, a pasta correspondente em `public/demos/<pasta>/`).
   - Cadastre as chaves de tradução (`title`, `description`, `highlight.*` e eventuais `tag.*`) em `src/i18n/pt-BR.ts` e `src/i18n/en-US.ts`.
   - Adicione o item no array `projects` da tecnologia correspondente em `src/data/techPages.ts`.

### Atualizar dados pessoais, experiências ou certificações

- **Dados de contato e redes sociais:** `src/data/profile.ts`
- **Experiências profissionais:** `src/data/experiences.ts` + textos em `src/i18n/pt-BR.ts` e `src/i18n/en-US.ts`
- **Formação acadêmica:** `src/data/education.ts` + textos em `src/i18n/pt-BR.ts` e `src/i18n/en-US.ts`
- **Certificados e eventos:** `src/data/certificates.ts` e `src/data/events.ts` + textos em `src/i18n/`
- **Currículo em PDF:** substitua `public/curriculo-yuri-cardoso.pdf` mantendo o mesmo nome de arquivo.

---

## Como funciona o deploy

O deploy é automatizado via **GitHub Actions** no arquivo `.github/workflows/static.yml`:

1. Em `pull_request` ou `push` para `main` (e execuções manuais via `workflow_dispatch`), o job `verify` configura Node.js 22 no Ubuntu, executa `npm ci`, `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`.
2. Em `push` na branch `main` (ou `workflow_dispatch`), o artefato `./dist` é enviado e publicado pelo job `deploy` no **GitHub Pages** (`https://yuricardososmd.github.io`).
