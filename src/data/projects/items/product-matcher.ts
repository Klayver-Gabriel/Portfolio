import type { Project } from '@/domain/types/portfolio';

export const productMatcherProject: Project = {
  id: 'product-matcher',
  slug: 'matcher-de-produtos',
  title: {
    'pt-BR': 'Matcher de Produtos',
    en: 'Product Entity Matcher',
  },
  subtitle: {
    'pt-BR': 'Pesquisa e Desenvolvimento em Correspondência Semântica de Entidades',
    en: 'Research & Development in Semantic Entity Matching',
  },
  shortDescription: {
    'pt-BR':
      'Atuação como pesquisador e desenvolvedor principal em projeto confidencial de terceiros voltado à comparação e correspondência de produtos combinando técnicas textuais e embeddings.',
    en: 'Role as lead researcher and developer in a confidential third-party project for product comparison and entity matching combining textual techniques and embeddings.',
  },
  description: {
    'pt-BR':
      'Experiência técnica em projeto de terceiros voltado ao problema de correspondência de entidades (entity matching) a partir de descrições textuais. Minha participação concentrou-se na pesquisa de estratégias de recuperação de informação e no desenvolvimento de uma abordagem híbrida. Detalhes arquiteturais e implementações internas são omitidos por confidencialidade.',
    en: 'Technical experience in a third-party project addressing textual entity matching across product records. My involvement focused on information retrieval research and developing a hybrid matching approach. Internal architectural details and implementation specifics are omitted due to confidentiality.',
  },
  categoryId: 'third-party',
  projectType: 'third_party',
  status: 'completed',
  role: {
    'pt-BR': 'Pesquisador e desenvolvedor principal (projeto de terceiros)',
    en: 'Lead researcher and developer (third-party project)',
  },
  ownership: {
    'pt-BR': 'Projeto de terceiros — sem propriedade autoral ou intelectual',
    en: 'Third-party project — not an authorial or personal product',
  },
  contribution: {
    'pt-BR': [
      'Pesquisa aplicada em recuperação de informação e correspondência semântica de entidades.',
      'Combinação de técnicas determinísticas, comparação aproximada e representações vetoriais com embeddings.',
      'Investigação de estratégias de reordenação (reranking) de candidatos e avaliação experimental.',
    ],
    en: [
      'Applied research in information retrieval and semantic entity matching.',
      'Combination of deterministic rules, approximate string matching, and vector embeddings.',
      'Investigation of candidate reranking strategies and experimental evaluation.',
    ],
  },
  technologies: [
    'Python',
    'Machine Learning',
    'Embeddings',
    'Modelos de linguagem',
    'Reranking',
    'PostgreSQL',
  ],
  areas: ['information-retrieval', 'ai-pipelines'],
  features: [
    {
      title: {
        'pt-BR': 'Pipeline híbrido de recuperação lexical e busca semântica por embeddings',
        en: 'Hybrid lexical retrieval and semantic embedding search pipeline',
      },
      maturity: 'implemented',
    },
    {
      title: {
        'pt-BR': 'Estratégia de reranking para refinamento de correspondências',
        en: 'Reranking strategy for match refinement',
      },
      maturity: 'implemented',
    },
  ],
  repositoryVisibility: 'private',
  conceptualDiagramKey: 'product-matcher-pipeline',
  featured: true,
  featuredPriority: 3,
  visibility: 'visible',
  sections: [
    {
      id: 'overview',
      order: 1,
      title: { 'pt-BR': 'Visão Geral e Atuação', en: 'Overview & Role' },
      content: {
        'pt-BR':
          'Atuação como pesquisador e desenvolvedor principal em iniciativa pertencente a terceiros, dedicada a identificar correspondências entre registros textuais heterogêneos de produtos.',
        en: 'Engagement as lead researcher and developer in a third-party initiative focused on identifying correspondences across heterogeneous product text records.',
      },
    },
    {
      id: 'approach',
      order: 2,
      title: { 'pt-BR': 'Abordagem Geral', en: 'General Approach' },
      content: {
        'pt-BR':
          'Para lidar com variações de escrita, abreviações e sinônimos sem perder precisão em atributos técnicos, a pesquisa explora a combinação de correspondência textual clássica, busca por similaridade vetorial via embeddings e investigação de reranking de candidatos.',
        en: 'To handle phrasing variations, abbreviations, and synonyms while preserving precision on technical specifications, the research combines classical text comparison, vector similarity search via embeddings, and candidate reranking studies.',
      },
    },
    {
      id: 'confidentiality',
      order: 12,
      title: { 'pt-BR': 'Confidencialidade', en: 'Confidentiality' },
      content: {
        'pt-BR':
          'Por se tratar de sistema privado de terceiros, código-fonte, modelos específicos, arquitetura detalhada e métricas internas não são divulgados publicamente.',
        en: 'As a private third-party system, source code, specific model choices, detailed architecture, and internal metrics are not publicly disclosed.',
      },
    },
  ],
};
