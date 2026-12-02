# Guia de Arquitetura e Manutenção de Conteúdo

Este guia explica como manter e expandir o portfólio **sem precisar modificar componentes da interface**.

---

## 1. Como a aplicação está organizada

A aplicação segue uma arquitetura em camadas:

1. **`src/domain/`**: Define os contratos TypeScript (`types/`) e as regras de validação em tempo de teste/execução com Zod (`schemas/`).
2. **`src/data/`**: Concentra todo o conteúdo editorial e técnico (perfil, projetos, competências, experiências, formação, linhas de pesquisa e publicações).
3. **`src/services/`**: Reúne a lógica de leitura, filtragem, ordenação, busca textual, resolução de relações entre competências e projetos, e validação.
4. **`src/components/` e `src/app/`**: Renderizam os dados dinamicamente. Nenhum card ou página contém dados de projetos codificados diretamente no JSX.

---

## 2. Configurar perfil, nome, contatos e currículo

Edite o arquivo **`src/data/profile/profile.ts`**:

- Altere `displayName` para o seu nome completo e mude `isNamePending` para `false`.
- Em `contacts`, preencha os campos desejados:
  - `github`: informe `url: 'https://github.com/seu-usuario'`
  - `linkedin`: informe `url: 'https://www.linkedin.com/in/seu-perfil'`
  - `email`: informe `value: 'seu@email.com'`
  - `resume`: coloque o arquivo PDF em `public/curriculo.pdf` e informe `url: '/curriculo.pdf'`

Enquanto um campo permanecer `undefined`, a página de Contato exibirá o estado **Configuração pendente** sem expor links quebrados ou dados fictícios.

---

## 3. Como adicionar um novo projeto

Não é necessário alterar componentes, páginas ou rotas. Siga estes passos:

1. Crie um novo arquivo em **`src/data/projects/items/`**, por exemplo `src/data/projects/items/meu-novo-projeto.ts`.
2. Exporte um objeto tipado com `Project`:

```ts
import type { Project } from '@/domain/types/portfolio';

export const meuNovoProjeto: Project = {
  id: 'meu-novo-projeto',
  slug: 'meu-novo-projeto', // gera automaticamente /projetos/meu-novo-projeto
  title: {
    'pt-BR': 'Meu Novo Projeto',
    en: 'My New Project',
  },
  shortDescription: {
    'pt-BR': 'Resumo objetivo exibido no card.',
    en: 'Concise summary displayed on the card.',
  },
  description: {
    'pt-BR': 'Descrição completa no estudo de caso.',
    en: 'Full description in the case study.',
  },
  categoryId: 'research-rd', // 'own-product' | 'research-rd' | 'third-party' | 'collaborative'
  projectType: 'experimental', // 'personal' | 'collaborative' | 'third_party' | 'experimental'
  status: 'in_progress', // 'completed' | 'in_progress' | 'experimental' | 'research' | 'planned'
  role: {
    'pt-BR': 'Pesquisador e desenvolvedor principal',
    en: 'Lead researcher and developer',
  },
  ownership: {
    'pt-BR': 'Descrição clara da propriedade',
    en: 'Clear ownership description',
  },
  contribution: {
    'pt-BR': ['Contribuição 1', 'Contribuição 2'],
    en: ['Contribution 1', 'Contribution 2'],
  },
  technologies: ['Python', 'FastAPI', 'Docker'],
  areas: ['software-architecture'],
  repositoryVisibility: 'public', // 'public' | 'private' | 'unavailable'
  repositoryUrl: 'https://github.com/usuario/repo', // apenas se repositoryVisibility === 'public'
  featured: true,
  featuredPriority: 6,
  visibility: 'visible',
  sections: [
    {
      id: 'overview',
      order: 1,
      title: { 'pt-BR': 'Visão Geral', en: 'Overview' },
      content: {
        'pt-BR': 'Contexto e motivação do projeto.',
        en: 'Project context and motivation.',
      },
    },
  ],
};
```

3. Salve o arquivo e execute `npm test` para validar o schema Zod e a unicidade de `id` e `slug`.

O arquivo `src/data/projects/index.ts` descobre automaticamente o novo projeto via `import.meta.glob('./items/*.ts')`, gerando:
- Card na galeria `/projetos` (e na página inicial caso `featured: true`);
- Rota `/projetos/meu-novo-projeto`;
- Opções de filtro e vínculo automático com as competências listadas em `technologies`.

Para adicionar novas categorias de projeto ou áreas técnicas, edite **`src/data/projects/categories.ts`**.

---

## 4. Como adicionar experiências

Edite **`src/data/experiences/experiences.ts`** e adicione um novo item ao array `experiencesData` seguindo a interface `Experience`:
- Informe `organization`, `role`, `type` (`'research' | 'development' | 'third_party' | 'collaborative'`), `period`, `description`, `responsibilities`, `technologies`, `relatedProjectIds` e `order`.
- As páginas **Sobre** e **Pesquisa & Experiências** exibirão o novo registro automaticamente na ordem configurada.

---

## 5. Como cadastrar competências

1. Caso precise de uma nova categoria de competência, adicione-a em **`src/data/skills/categories.ts`**.
2. Para cadastrar uma competência, adicione um objeto `Skill` em **`src/data/skills/skills.ts`**.
3. Os projetos relacionados são resolvidos automaticamente de duas formas:
   - Pela lista `relatedProjectIds` na própria competência; e
   - Por correspondência automática com o array `technologies` de cada projeto visível.

---

## 6. Como incluir publicações

Edite **`src/data/publications/publications.ts`** e adicione objetos `Publication` ao array `publicationsData`:

```ts
{
  id: 'artigo-2026',
  title: { 'pt-BR': 'Título do Artigo', en: 'Paper Title' },
  authors: ['Seu Nome', 'Coautor'],
  venue: { 'pt-BR': 'Conferência / Periódico', en: 'Conference / Journal' },
  date: '2026-08',
  type: 'conference',
  doiOrUrl: 'https://doi.org/...',
  summary: { 'pt-BR': 'Resumo...', en: 'Abstract...' },
  relatedProjectIds: ['medical-segmentation'],
}
```

Quando o array estiver vazio, a página de Pesquisa exibe um estado informativo limpo sem dados simulados.

---

## 7. Como adicionar novos idiomas

1. Em **`src/config/site.ts`**, adicione o novo descritor em `SUPPORTED_LOCALES` (ex.: `{ code: 'es', label: 'Español', shortLabel: 'ES', htmlLang: 'es' }`).
2. Crie um arquivo de tradução da interface em **`src/config/translations/es.ts`** seguindo `TranslationDictionary` e registre-o no mapa `TRANSLATIONS` em **`src/config/translations/index.ts`**.
3. Nos registros de `src/data/`, os tipos `LocalizedText` e `LocalizedList` aceitam qualquer chave de idioma adicional; o sistema faz fallback automático para `pt-BR` caso alguma chave ainda não tenha sido traduzida.
4. No `Header.tsx`, ajuste `toggleLanguage` para ciclar entre `SUPPORTED_LOCALES` caso utilize três ou mais idiomas.

---

## 8. Como atualizar imagens e links

### Imagens de projetos
- Coloque imagens reais em `public/images/projects/<slug>/` (por exemplo, `public/images/projects/hunter/capa.png`).
- No arquivo do projeto em `src/data/projects/items/`, defina:
  ```ts
  coverImage: '/images/projects/hunter/capa.png',
  ```
- Quando `coverImage` estiver ausente e `conceptualDiagramKey` estiver definido, o estudo de caso renderiza o diagrama esquemático identificado explicitamente como **Diagrama Conceitual de Arquitetura (não é captura de tela)**.

### Links e visibilidade de código
Cada projeto aceita:
- `repositoryVisibility`: `'public' | 'private' | 'unavailable'`
- `repositoryUrl`: somente preenchido quando `repositoryVisibility === 'public'` (validado pelo Zod em `portfolioSchema.ts`)
- `demoUrl`, `documentationUrl`, `publicationUrl`: renderizados automaticamente quando preenchidos.
