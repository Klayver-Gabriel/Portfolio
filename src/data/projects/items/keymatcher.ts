import type { Project } from '@/domain/types/portfolio';

export const keymatcherProject: Project = {
  id: 'keymatcher',
  slug: 'keymatcher',
  title: {
    'pt-BR': 'KeyMatcher',
    en: 'KeyMatcher',
  },
  subtitle: {
    'pt-BR': 'Pesquisa Experimental de Matching de Objetos Segmentados por Análise de Formas',
    en: 'Experimental Research on Segmented Object Matching via Shape Analysis',
  },
  shortDescription: {
    'pt-BR':
      'Solução embrionária e pesquisa experimental dedicada à comparação e identificação de objetos segmentados através de extração de contornos, Shape Context, Dynamic Time Warping (DTW) e Projection Profile.',
    en: 'Embryonic solution and experimental research exploring comparison and identification of segmented objects using contour extraction, Shape Context, Dynamic Time Warping (DTW), and Projection Profile.',
  },
  description: {
    'pt-BR':
      'O KeyMatcher é uma iniciativa embrionária de pesquisa aplicada voltada ao problema de matching de objetos previamente segmentados. Em vez de tratar o problema como caixa-preta, o projeto investiga fundamentos matemáticos e algorítmicos de Processamento Digital de Imagens e comparação de formas geométricas. Não se trata de um produto consolidado, mas de um ambiente de experimentação técnica.',
    en: 'KeyMatcher is an embryonic applied research effort focused on matching previously segmented objects. Rather than relying on black-box tools, the project investigates mathematical and algorithmic foundations of Digital Image Processing and geometric shape comparison. It is positioned strictly as an experimental research exploration rather than a finalized product.',
  },
  categoryId: 'research-rd',
  projectType: 'experimental',
  status: 'experimental',
  role: {
    'pt-BR': 'Pesquisador e desenvolvedor principal',
    en: 'Lead researcher and developer',
  },
  ownership: {
    'pt-BR': 'Pesquisa experimental própria (repositório privado no GitHub)',
    en: 'Independent experimental research (private GitHub repository)',
  },
  contribution: {
    'pt-BR': [
      'Estudo dos fundamentos matemáticos de descritores de forma e invariância geométrica.',
      'Implementação experimental de extração e análise de contornos de objetos segmentados.',
      'Investigação e testes exploratórios com Shape Context, Dynamic Time Warping (DTW) e Projection Profile.',
      'Análise comparativa das limitações de cada abordagem frente a rotação, escala, ruído e oclusão parcial.',
    ],
    en: [
      'Study of mathematical foundations behind shape descriptors and geometric invariance.',
      'Experimental implementation of contour extraction and analysis for segmented objects.',
      'Exploratory investigation and testing of Shape Context, Dynamic Time Warping (DTW), and Projection Profile.',
      'Comparative analysis of limitations across rotation, scale, noise, and partial occlusion.',
    ],
  },
  technologies: [
    'Python',
    'Processamento Digital de Imagens',
    'Extração e análise de contornos',
    'Matching de objetos',
    'Shape Context',
    'Dynamic Time Warping',
    'Projection Profile',
    'NumPy',
  ],
  areas: ['computer-vision'],
  features: [
    {
      title: {
        'pt-BR': 'Extração e análise exploratória de contornos a partir de objetos segmentados',
        en: 'Exploratory contour extraction and analysis from segmented objects',
      },
      maturity: 'implemented',
    },
    {
      title: {
        'pt-BR': 'Experimentos com Shape Context, DTW e Projection Profile',
        en: 'Experiments with Shape Context, DTW, and Projection Profile',
      },
      maturity: 'implemented',
    },
    {
      title: {
        'pt-BR': 'Análise comparativa de normalização de escala/rotação e descritores de forma',
        en: 'Comparative analysis of scale/rotation normalization and shape descriptors',
      },
      maturity: 'implemented',
    },
  ],
  repositoryVisibility: 'private',
  conceptualDiagramKey: 'keymatcher-contours',
  featured: true,
  featuredPriority: 5,
  visibility: 'visible',
  sections: [
    {
      id: 'overview',
      order: 1,
      title: { 'pt-BR': 'Caráter Experimental do Projeto', en: 'Experimental Scope' },
      content: {
        'pt-BR':
          'O KeyMatcher encontra-se em estágio embrionário. As técnicas investigadas representam frentes de estudo e prototipação para compreender como comparar contornos e silhuetas de objetos segmentados — não configurando ainda uma versão final integrada ou produto pronto para produção.',
        en: 'KeyMatcher is at an embryonic stage. The investigated techniques represent exploratory study and prototyping to understand how to compare contours and silhouettes of segmented objects — they do not yet form an integrated final product.',
      },
    },
    {
      id: 'problem',
      order: 2,
      title: { 'pt-BR': 'Problema Investigado', en: 'Problem Under Investigation' },
      content: {
        'pt-BR':
          'Após a segmentação de um objeto em uma imagem, como determinar sua correspondência com referências conhecidas usando características geométricas da sua forma? Variações de orientação, escala, discretização de pixels e irregularidades de borda tornam a comparação direta de pixels frágil.',
        en: 'Once an object is segmented from an image, how can it be matched against known references using geometric shape properties? Orientation shifts, scale changes, pixel discretization, and boundary noise make naive pixel comparison brittle.',
      },
    },
    {
      id: 'methods',
      order: 7,
      title: { 'pt-BR': 'Abordagens Algorítmicas em Estudo', en: 'Algorithmic Approaches Under Study' },
      content: {
        'pt-BR':
          'A pesquisa investiga três famílias complementares de representação e alinhamento de formas, cada uma avaliada segundo seus pressupostos matemáticos e sensibilidade a deformações:',
        en: 'The investigation explores three complementary families of shape representation and alignment, evaluated by their mathematical assumptions and sensitivity to deformations:',
      },
      items: {
        'pt-BR': [
          'Shape Context: histogramas log-polares relativos entre pontos amostrados do contorno para capturar distribuição espacial local e global.',
          'Dynamic Time Warping (DTW): alinhamento elástico de assinaturas 1D de contorno, lidando com distorções não-lineares ao longo do perímetro.',
          'Projection Profile: projeções ao longo de eixos como assinatura compacta para análise rápida de distribuição geométrica.',
        ],
        en: [
          'Shape Context: relative log-polar histograms across sampled contour points to capture local and global spatial distribution.',
          'Dynamic Time Warping (DTW): elastic alignment of 1D contour signatures to handle non-linear warping along the perimeter.',
          'Projection Profile: axis projections as compact signatures for fast geometric distribution analysis.',
        ],
      },
    },
    {
      id: 'limitations',
      order: 11,
      title: { 'pt-BR': 'Limitações Identificadas e Evolução', en: 'Identified Limitations & Evolution' },
      content: {
        'pt-BR':
          'Cada descritor apresenta compromissos claros: sensibilidade à escolha do ponto inicial em assinaturas 1D, custo computacional de correspondência ponto-a-ponto no Shape Context e perda de invariância rotacional em projeções simples sem normalização prévia. O trabalho futuro envolve formalizar protocolos de avaliação controlada e explorar combinações ou refinamentos desses descritores.',
        en: 'Each descriptor carries explicit trade-offs: sensitivity to starting-point selection in 1D signatures, point-to-point matching cost in Shape Context, and lack of rotation invariance in raw projections without prior alignment. Future work includes formalizing controlled evaluation protocols and studying descriptor combinations.',
      },
    },
  ],
};
