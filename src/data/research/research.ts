import type { ResearchLine } from '@/domain/types/portfolio';

export const researchLinesData: ResearchLine[] = [
  {
    id: 'lasic-xai-research',
    title: {
      'pt-BR': 'IA Explicável (XAI) e Fine-Tuning de Modelos em Sistemas Inteligentes',
      en: 'Explainable AI (XAI) & Model Fine-Tuning in Intelligent Systems',
    },
    area: {
      'pt-BR': 'Inteligência Artificial & Interpretabilidade (LASIC / IFCE)',
      en: 'Artificial Intelligence & Interpretability (LASIC / IFCE)',
    },
    objective: {
      'pt-BR':
        'Pesquisar, implementar e validar técnicas de IA Explicável (XAI) aliadas a seleção e fine-tuning de modelos para aumentar a transparência e confiabilidade das predições.',
      en: 'Research, implement, and validate Explainable AI (XAI) techniques alongside model selection and fine-tuning to improve prediction transparency and reliability.',
    },
    description: {
      'pt-BR':
        'Investigação conduzida como bolsista de pesquisa no LASIC/IFCE (nov. 2025 – jul. 2026) no projeto Sistema Inteligente Explicável para Gestão de Estoque de Estabelecimentos Food Service.',
      en: 'Research conducted as a fellow at LASIC/IFCE (Nov 2025 – Jul 2026) on the Explainable Intelligent System for Inventory Management in Food Service Establishments.',
    },
    methods: [
      'Fine-tuning de Modelos',
      'Ajuste de Hiperparâmetros',
      'IA Explicável (XAI)',
      'Validação de Interpretabilidade',
    ],
    status: 'completed',
    relatedProjectIds: ['food-service-xai'],
    order: 1,
  },
  {
    id: 'medical-cnn-segmentation',
    title: {
      'pt-BR': 'Segmentação de Imagens Médicas com CNN e PDI',
      en: 'Medical Image Segmentation with CNNs and Digital Image Processing',
    },
    area: {
      'pt-BR': 'Deep Learning & Processamento de Imagens',
      en: 'Deep Learning & Image Processing',
    },
    objective: {
      'pt-BR':
        'Investigar arquiteturas de Redes Neurais Convolucionais (CNN) e técnicas de Processamento Digital de Imagens (PDI) para segmentação anatômica e análise volumétrica.',
      en: 'Investigate Convolutional Neural Network (CNN) architectures and Digital Image Processing (DIP) techniques for anatomical segmentation and volumetric analysis.',
    },
    description: {
      'pt-BR':
        'Frente de pesquisa aplicada envolvendo estudo de modelos de segmentação por CNN, treinamento de modelos próprios, técnicas de PDI para pré e pós-processamento e avaliação quantitativa. Detalhes internos permanecem sob sigilo por tratar-se de iniciativa colaborativa privada.',
      en: 'Applied research line covering CNN segmentation models, custom model training, DIP preprocessing/post-processing techniques, and quantitative evaluation. Internal specifics remain confidential as a private collaborative initiative.',
    },
    methods: [
      'CNNs',
      'Processamento Digital de Imagens (PDI)',
      'Segmentação Volumétrica',
      'Avaliação Quantitativa',
    ],
    status: 'completed',
    relatedProjectIds: ['medical-segmentation'],
    order: 1,
  },
  {
    id: 'shape-matching-contours',
    title: {
      'pt-BR': 'Análise de Contornos e Matching Geométrico de Objetos Segmentados',
      en: 'Contour Analysis & Geometric Matching of Segmented Objects',
    },
    area: {
      'pt-BR': 'Visão Computacional & Processamento Digital de Imagens',
      en: 'Computer Vision & Digital Image Processing',
    },
    objective: {
      'pt-BR':
        'Explorar descritores matemáticos clássicos e técnicas de alinhamento para identificar correspondências entre formas de objetos segmentados.',
      en: 'Explore classical mathematical descriptors and alignment techniques to identify shape correspondences across segmented objects.',
    },
    description: {
      'pt-BR':
        'Investigação experimental conduzida no KeyMatcher avaliando extração de contornos, Shape Context, Dynamic Time Warping (DTW) e Projection Profile, analisando invariância geométrica e limitações práticas.',
      en: 'Experimental research conducted in KeyMatcher evaluating contour extraction, Shape Context, Dynamic Time Warping (DTW), and Projection Profile, examining geometric invariance and practical trade-offs.',
    },
    methods: [
      'Extração de Contornos',
      'Shape Context',
      'Dynamic Time Warping (DTW)',
      'Projection Profile',
    ],
    status: 'experimental',
    relatedProjectIds: ['keymatcher'],
    order: 2,
  },
  {
    id: 'hybrid-semantic-matching',
    title: {
      'pt-BR': 'Recuperação Semântica e Matching Híbrido de Entidades Textuais',
      en: 'Semantic Retrieval & Hybrid Textual Entity Matching',
    },
    area: {
      'pt-BR': 'Recuperação de Informação & NLP',
      en: 'Information Retrieval & NLP',
    },
    objective: {
      'pt-BR':
        'Combinar sinais léxicos determinísticos, similaridade aproximada e representações vetoriais densas com reranking para desambiguação de entidades.',
      en: 'Combine deterministic lexical signals, fuzzy similarity, and dense vector representations with reranking for entity disambiguation.',
    },
    description: {
      'pt-BR':
        'Pesquisa aplicada em projeto de terceiros unindo técnicas textuais, embeddings para busca semântica e investigação de estratégias de reranking. Detalhes internos são omitidos por confidencialidade.',
      en: 'Applied research in a third-party project combining textual techniques, embeddings for semantic retrieval, and reranking strategy studies. Internal details are omitted due to confidentiality.',
    },
    methods: [
      'Embeddings',
      'Recuperação Híbrida',
      'Reranking',
    ],
    status: 'completed',
    relatedProjectIds: ['product-matcher'],
    order: 3,
  },
  {
    id: 'hybrid-ai-deterministic',
    title: {
      'pt-BR': 'Pipelines Híbridos: Modelos de IA e Validação Determinística',
      en: 'Hybrid Pipelines: AI Models & Deterministic Validation',
    },
    area: {
      'pt-BR': 'Inteligência Artificial Aplicada & Engenharia de Software',
      en: 'Applied AI & Software Engineering',
    },
    objective: {
      'pt-BR':
        'Investigar arquiteturas de extração de informações que conciliem flexibilidade interpretativa de modelos de IA com garantias estruturais determinísticas.',
      en: 'Investigate information extraction architectures reconciling AI interpretive flexibility with deterministic structural guarantees.',
    },
    description: {
      'pt-BR':
        'Frente colaborativa dedicada à confiabilidade e consistência de pipelines de extração e estruturação de dados.',
      en: 'Collaborative effort focused on reliability and consistency in data extraction and structuring pipelines.',
    },
    methods: [
      'Pipelines Híbridos',
      'Extração com IA',
      'Validação Determinística',
    ],
    status: 'completed',
    relatedProjectIds: ['hybrid-ai-extraction'],
    order: 4,
  },
];
