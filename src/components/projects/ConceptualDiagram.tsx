import { Info } from 'lucide-react';
import { useI18n } from '@/hooks/useI18n';

interface ConceptualDiagramProps {
  diagramKey?: string;
  title: string;
}

interface DiagramNode {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  accent?: boolean;
}

interface DiagramSpec {
  nodes: DiagramNode[];
  edges: [number, number][];
}

const DIAGRAM_SPECS: Record<string, DiagramSpec> = {
  'hunter-architecture': {
    nodes: [
      { x: 24, y: 78, w: 120, h: 64, label: 'Auth & Sheets UI', sub: 'Ficha Modular' },
      { x: 184, y: 24, w: 150, h: 64, label: 'Rule & Calc Engine', sub: 'Atributos / Perícias', accent: true },
      { x: 184, y: 132, w: 150, h: 64, label: 'Domain Models', sub: 'Armas / Magias' },
      { x: 376, y: 24, w: 140, h: 64, label: 'PostgreSQL', sub: 'Persistência' },
      { x: 376, y: 132, w: 140, h: 64, label: 'Object Storage', sub: 'MinIO / S3 Assets' },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [2, 4],
    ],
  },
  'medical-segmentation-pipeline': {
    nodes: [
      { x: 20, y: 78, w: 112, h: 64, label: 'Exames Médicos', sub: 'Entrada Volumétrica' },
      { x: 162, y: 78, w: 112, h: 64, label: 'PDI & Pré-proc.', sub: 'Normalização' },
      { x: 304, y: 24, w: 120, h: 64, label: 'Backend Async', sub: 'Orquestração' },
      { x: 304, y: 132, w: 120, h: 64, label: 'Modelos CNN', sub: 'Treino & Inferência', accent: true },
      { x: 452, y: 78, w: 100, h: 64, label: 'Segmentação', sub: 'Análise & 3D' },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  'product-matcher-pipeline': {
    nodes: [
      { x: 20, y: 78, w: 112, h: 64, label: 'Descrições', sub: 'Dados Textuais' },
      { x: 164, y: 24, w: 134, h: 64, label: 'Regras Textuais', sub: 'Matching Léxico' },
      { x: 164, y: 132, w: 134, h: 64, label: 'Embeddings', sub: 'Busca Semântica', accent: true },
      { x: 332, y: 78, w: 110, h: 64, label: 'Candidatos', sub: 'Fusão Híbrida' },
      { x: 468, y: 78, w: 86, h: 64, label: 'Reranking', sub: 'Refinamento' },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [3, 4],
    ],
  },
  'keymatcher-contours': {
    nodes: [
      { x: 20, y: 78, w: 110, h: 64, label: 'Máscara Seg.', sub: 'Objeto 2D' },
      { x: 162, y: 78, w: 114, h: 64, label: 'Contornos', sub: 'Extração Bordas', accent: true },
      { x: 310, y: 18, w: 122, h: 52, label: 'Shape Context', sub: 'Log-Polar Hist.' },
      { x: 310, y: 84, w: 122, h: 52, label: 'DTW', sub: 'Alinhamento 1D' },
      { x: 310, y: 150, w: 122, h: 52, label: 'Proj. Profile', sub: 'Eixos Geométricos' },
      { x: 462, y: 78, w: 92, h: 64, label: 'Comparação', sub: 'Experimental' },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
      [1, 4],
      [2, 5],
      [3, 5],
      [4, 5],
    ],
  },
  'hybrid-extraction-flow': {
    nodes: [
      { x: 24, y: 78, w: 116, h: 64, label: 'Entrada', sub: 'Dados Brutos' },
      { x: 174, y: 78, w: 128, h: 64, label: 'Modelos de IA', sub: 'Interpretação', accent: true },
      { x: 336, y: 78, w: 128, h: 64, label: 'Regras Determ.', sub: 'Validação' },
      { x: 488, y: 78, w: 68, h: 64, label: 'Saída', sub: 'Estruturada' },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
};

export function ConceptualDiagram({ diagramKey, title }: ConceptualDiagramProps) {
  const { t } = useI18n();
  const spec = diagramKey ? DIAGRAM_SPECS[diagramKey] : undefined;

  if (!spec) {
    return null;
  }

  return (
    <figure className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-2.5">
        <span className="font-mono text-xs text-[var(--text-secondary)]">
          {title}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
          <Info className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
          {t.projects.conceptualDiagramBadge}
        </span>
      </div>
      <div className="tech-grid-bg overflow-x-auto p-4 sm:p-6">
        <svg
          viewBox="0 0 572 220"
          className="mx-auto h-auto w-full max-w-2xl"
          role="img"
          aria-label={`${title} — ${t.projects.conceptualDiagramBadge}`}
        >
          <defs>
            <marker
              id="arrowHead"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
            </marker>
          </defs>

          {spec.edges.map(([fromIdx, toIdx], idx) => {
            const from = spec.nodes[fromIdx];
            const to = spec.nodes[toIdx];
            if (!from || !to) return null;
            const x1 = from.x + from.w;
            const y1 = from.y + from.h / 2;
            const x2 = to.x;
            const y2 = to.y + to.h / 2;
            return (
              <path
                key={idx}
                d={`M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`}
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="1.5"
                markerEnd="url(#arrowHead)"
              />
            );
          })}

          {spec.nodes.map((node, idx) => (
            <g key={idx}>
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="8"
                fill="var(--bg-elevated)"
                stroke={node.accent ? 'var(--accent-primary)' : 'var(--border-strong)'}
                strokeWidth={node.accent ? '1.75' : '1.25'}
              />
              <text
                x={node.x + node.w / 2}
                y={node.y + (node.sub ? 27 : node.h / 2 + 4)}
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="11.5"
                fontWeight="600"
                fontFamily="Inter, sans-serif"
              >
                {node.label}
              </text>
              {node.sub && (
                <text
                  x={node.x + node.w / 2}
                  y={node.y + 44}
                  textAnchor="middle"
                  fill={node.accent ? 'var(--accent-primary)' : 'var(--text-muted)'}
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.sub}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>
    </figure>
  );
}
