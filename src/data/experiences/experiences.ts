import type { Experience } from '@/domain/types/portfolio';

export const experiencesData: Experience[] = [
  {
    id: 'ifce-researcher',
    organization: {
      'pt-BR': 'IFCE — Instituto Federal de Educação, Ciência e Tecnologia do Ceará',
      en: 'IFCE — Federal Institute of Education, Science and Technology of Ceará',
    },
    role: {
      'pt-BR': 'Pesquisador Científico',
      en: 'Scientific Researcher',
    },
    type: 'research',
    period: {
      'pt-BR': 'Atuação atual',
      en: 'Current',
    },
    isCurrent: true,
    description: {
      'pt-BR':
        'Atuação em pesquisa científica aplicada envolvendo Inteligência Artificial, Visão Computacional, Processamento Digital de Imagens e Engenharia de Software.',
      en: 'Applied scientific research in Artificial Intelligence, Computer Vision, Digital Image Processing, and Software Engineering.',
    },
    responsibilities: {
      'pt-BR': [
        'Investigação de algoritmos, modelos neurais (como CNNs) e descritores matemáticos para problemas de visão computacional e imagem.',
        'Estudo comparativo de abordagens, análise de métricas e experimentação sistemática.',
        'Desenvolvimento de componentes de software para viabilizar pipelines de pesquisa aplicada.',
      ],
      en: [
        'Investigation of algorithms, neural models (such as CNNs), and mathematical descriptors for computer vision and imaging problems.',
        'Comparative evaluation of methods, metric analysis, and systematic experimentation.',
        'Software component development enabling reproducible applied research pipelines.',
      ],
    },
    technologies: ['Python', 'Deep Learning', 'Processamento Digital de Imagens', 'NumPy'],
    relatedProjectIds: ['medical-segmentation', 'keymatcher'],
    order: 1,
  },
  {
    id: 'medical-imaging-lead',
    organization: {
      'pt-BR': 'Projeto Colaborativo em Imagens Médicas (Confidencial)',
      en: 'Collaborative Medical Imaging Project (Confidential)',
    },
    role: {
      'pt-BR': 'Pesquisador e Desenvolvedor Principal',
      en: 'Lead Researcher & Developer',
    },
    type: 'collaborative',
    period: {
      'pt-BR': 'Projeto realizado',
      en: 'Completed project',
    },
    description: {
      'pt-BR':
        'Liderança técnica e pesquisa aplicada em projeto colaborativo privado voltado à segmentação anatômica em exames médicos, utilizando CNN para treinamento e inferência de modelos e PDI para processamento de imagens.',
      en: 'Technical leadership and applied research in a private collaborative project for anatomical segmentation in medical exams, using CNNs for model training/inference and DIP for image processing.',
    },
    responsibilities: {
      'pt-BR': [
        'Pesquisa e experimentação com Redes Neurais Convolucionais (CNN) voltadas à segmentação de imagens.',
        'Aplicação de Processamento Digital de Imagens (PDI) no tratamento de exames e pós-processamento.',
        'Desenvolvimento de infraestrutura de backend para execução assíncrona de rotinas de IA.',
      ],
      en: [
        'Research and experimentation with Convolutional Neural Networks (CNNs) for image segmentation.',
        'Application of Digital Image Processing (DIP) for scan handling and post-processing.',
        'Backend infrastructure development for asynchronous AI task execution.',
      ],
    },
    technologies: ['Python', 'Redes Neurais Convolucionais', 'Processamento Digital de Imagens', 'Docker'],
    relatedProjectIds: ['medical-segmentation'],
    order: 2,
  },
  {
    id: 'third-party-product-matcher',
    organization: {
      'pt-BR': 'Projeto de Terceiros — Correspondência de Entidades (Confidencial)',
      en: 'Third-Party Project — Entity Matching (Confidential)',
    },
    role: {
      'pt-BR': 'Pesquisador e Desenvolvedor Principal',
      en: 'Lead Researcher & Developer',
    },
    type: 'third_party',
    period: {
      'pt-BR': 'Atuação técnica em projeto externo',
      en: 'Technical engagement on external project',
    },
    description: {
      'pt-BR':
        'Pesquisa e desenvolvimento técnico de abordagem híbrida para comparação e correspondência de produtos a partir de descrições textuais, combinando técnicas lexicais, embeddings e reranking.',
      en: 'Research and technical development of a hybrid approach for product comparison and matching from textual descriptions, combining lexical techniques, embeddings, and reranking.',
    },
    responsibilities: {
      'pt-BR': [
        'Pesquisa de estratégias de recuperação de informação e similaridade semântica com embeddings.',
        'Integração entre correspondência textual determinística, comparação aproximada e busca vetorial.',
        'Investigação de etapas de reranking e avaliação experimental de resultados.',
      ],
      en: [
        'Research on information retrieval strategies and semantic similarity with embeddings.',
        'Integration of deterministic text matching, approximate comparison, and vector search.',
        'Investigation of reranking stages and experimental result evaluation.',
      ],
    },
    technologies: ['Python', 'PostgreSQL', 'Embeddings', 'Reranking'],
    relatedProjectIds: ['product-matcher'],
    order: 3,
  },
  {
    id: 'collaborative-hybrid-extraction',
    organization: {
      'pt-BR': 'Equipe de Desenvolvimento — Extração Híbrida de Informações (Confidencial)',
      en: 'Development Team — Hybrid Information Extraction (Confidential)',
    },
    role: {
      'pt-BR': 'Participante da Equipe de Desenvolvimento',
      en: 'Development Team Member',
    },
    type: 'collaborative',
    period: {
      'pt-BR': 'Projeto realizado',
      en: 'Completed project',
    },
    description: {
      'pt-BR':
        'Participação em equipe no desenvolvimento de pipelines de extração e processamento de informações combinando modelos de IA e técnicas determinísticas.',
      en: 'Team-based development of information extraction and processing pipelines combining AI models with deterministic techniques.',
    },
    responsibilities: {
      'pt-BR': [
        'Desenvolvimento colaborativo de pipelines combinando interpretação por IA e validação determinística.',
        'Contribuição para confiabilidade, consistência e estruturação das saídas do sistema.',
      ],
      en: [
        'Collaborative pipeline development combining AI interpretation with deterministic validation.',
        'Contributing to output reliability, consistency, and structured formatting.',
      ],
    },
    technologies: ['Python', 'Modelos de IA', 'Git'],
    relatedProjectIds: ['hybrid-ai-extraction'],
    order: 4,
  },
];
