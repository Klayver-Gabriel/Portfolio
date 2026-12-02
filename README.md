# Portfólio Profissional — Ciência da Computação, IA e Pesquisa Aplicada

Plataforma modular desenvolvida em **React + TypeScript + Vite** para apresentação de trajetória acadêmica, pesquisa científica aplicada, projetos de desenvolvimento de software, estudos de caso técnicos e competências.

## Princípios Arquiteturais

- **Separação total entre conteúdo e interface:** Projetos, experiências, formação, linhas de pesquisa, publicações, competências e dados de perfil residem em `src/data/`, completamente desacoplados dos componentes visuais.
- **Descoberta automática de projetos:** Arquivos adicionados em `src/data/projects/items/*.ts` são carregados automaticamente via `import.meta.glob`, gerando cards, filtros, vínculos de tecnologias e rotas `/projetos/:slug` sem modificar nenhum componente.
- **Honestidade e confidencialidade:** Classificação explícita entre produto próprio, projeto colaborativo privado, experiência em projeto de terceiros e pesquisa experimental; repositórios privados nunca expõem URLs quebradas ou materiais confidenciais.
- **Internacionalização extensível:** Suporte nativo a `pt-BR` (padrão) e `en`, preparado para inclusão de novos idiomas.
- **Tema escuro e claro:** Tokens semânticos CSS com alternância persistida no navegador.

## Estrutura do Projeto

```text
src/
├── app/
│   ├── layouts/              # Layout principal (Header + Main + Footer)
│   └── routes/               # Páginas (Home, Sobre, Projetos, Estudo de Caso, Pesquisa, Contato)
├── components/
│   ├── experience/           # Listagem de experiências
│   ├── layout/               # Rodapé
│   ├── navigation/           # Cabeçalho, seletor de idioma e tema
│   ├── projects/             # ProjectCard, ProjectLinksBar, ConceptualDiagram
│   ├── research/             # Cartões de linhas de pesquisa
│   ├── skills/               # Explorador interativo de competências
│   └── ui/                   # Primitivos visuais (Badge, StatusBadge, SectionHeading)
├── config/
│   ├── site.ts               # Rotas e idiomas suportados
│   └── translations/         # Dicionários pt-BR e en
├── data/
│   ├── education/            # Formação acadêmica
│   ├── experiences/          # Experiências em pesquisa e desenvolvimento
│   ├── profile/              # Dados pessoais, posicionamento e contatos configuráveis
│   ├── projects/
│   │   ├── categories.ts     # Categorias e áreas técnicas configuráveis
│   │   ├── index.ts          # Auto-descoberta dos arquivos em items/
│   │   └── items/            # Um arquivo independente por projeto
│   ├── publications/         # Artigos, eventos e apresentações
│   ├── research/             # Linhas de pesquisa
│   └── skills/               # Categorias e competências técnicas
├── domain/
│   ├── schemas/              # Schemas de validação Zod
│   └── types/                # Interfaces TypeScript
├── hooks/                    # Contextos de Tema, i18n e SEO dinâmico
├── services/
│   ├── content/              # Consultas de perfil, competências, pesquisa e publicações
│   ├── projects/             # Filtragem, ordenação e busca de projetos
│   └── validation/           # Validação integral do catálogo de dados
└── styles/                   # Design tokens e estilos globais
```

## Comandos Principais

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Executar suíte de testes (validação Zod, serviços, filtros, UI e modularidade)
npm test

# Verificação de tipos e build de produção
npm run build

# Pré-visualizar o build de produção localmente
npm run preview
```

## Hospedagem na Vercel

O projeto já inclui [vercel.json](vercel.json) configurado com:
- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Rewrites de SPA:** redireciona rotas amigáveis como `/projetos/hunter`, `/sobre`, `/pesquisa` e `/contato` para `/index.html` em acessos diretos ou recarregamentos de página.

### Opção 1 — Deploy via GitHub / GitLab / Bitbucket (recomendado)
1. Suba o repositório para o GitHub.
2. Na Vercel, clique em **Add New → Project** e importe o repositório.
3. Mantenha as configurações padrão detectadas pelo `vercel.json` e clique em **Deploy**.

### Opção 2 — Deploy direto pelo terminal (Vercel CLI)
```bash
npm i -g vercel
vercel
```
Para publicar em produção diretamente:
```bash
vercel --prod
```

## Guia de Manutenção e Expansão

Consulte [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) para instruções passo a passo sobre como:

- Configurar seu nome, links e currículo;
- Adicionar novos projetos sem alterar componentes;
- Cadastrar experiências, competências e publicações;
- Adicionar novos idiomas, imagens e links.
