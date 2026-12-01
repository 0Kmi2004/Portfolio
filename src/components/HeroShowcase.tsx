import React, { useState } from 'react';
import { ArrowUpRight, Layers, Code2, Compass } from 'lucide-react';

interface CraftLayer {
  id: 'analysis' | 'ux' | 'engineering';
  label: string;
  index: string;
  headline: string;
  summary: string;
  artifacts: string[];
  exampleProject: string;
  accentClass: string;
  icon: React.ReactNode;
}

const CRAFT_LAYERS: CraftLayer[] = [
  {
    id: 'analysis',
    label: 'Análisis',
    index: '01',
    headline: 'Del problema operativo del comercio a reglas claras',
    summary:
      'Antes de programar, relevo cómo atiende, agenda y vende cada negocio para eliminar pasos manuales y evitar retrabajo técnico.',
    artifacts: [
      'Aislamiento de datos por local en MySQL',
      'Flujos de reserva cliente y backoffice privado',
      'Validación de presupuestos y pedidos comerciales',
    ],
    exampleProject: 'BarberiApp · Taller Plaza Automotores',
    accentClass: 'text-[#B45309]',
    icon: <Compass className="w-4 h-4 text-[#D97706]" />,
  },
  {
    id: 'ux',
    label: 'UX / UI',
    index: '02',
    headline: 'Interfaces claras pensadas para convertir y fidelizar',
    summary:
      'Uno mi formación en Diseño y Comunicación Publicitaria con metodología UX/UI para que clientes finales y operadores usen el sistema sin fricción.',
    artifacts: [
      'Exhibición clara de servicios, combos y horarios',
      'UX Research, Card Sorting y User Personas',
      'Sistemas de componentes y prototipos en Figma',
    ],
    exampleProject: 'Vinería Malasia · RoomieMatch',
    accentClass: 'text-[#C2410C]',
    icon: <Layers className="w-4 h-4 text-[#D94E1F]" />,
  },
  {
    id: 'engineering',
    label: 'Full-Stack',
    index: '03',
    headline: 'Código modular y despliegue real en producción',
    summary:
      'Construyo e integro soluciones web y móviles completas con TypeScript, Node.js, MySQL y Firebase, listas para operar con usuarios reales.',
    artifacts: [
      'Agenda en tiempo real con Server-Sent Events (SSE)',
      'Apps híbridas en Angular + Ionic compiladas a APK',
      'Infraestructura con Caddy, Cloudflare y GitHub Pages',
    ],
    exampleProject: 'BarberiApp · Casa Navaja · StudyApp',
    accentClass: 'text-[#0F766E]',
    icon: <Code2 className="w-4 h-4 text-[#0D9488]" />,
  },
];

interface HeroShowcaseProps {
  onExploreProjects: () => void;
}

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({ onExploreProjects }) => {
  const [activeId, setActiveId] = useState<CraftLayer['id']>('engineering');
  const activeLayer = CRAFT_LAYERS.find((l) => l.id === activeId) ?? CRAFT_LAYERS[0];

  return (
    <div className="relative h-full flex flex-col justify-between bg-white border border-[#F2DEC8] rounded-2xl p-6 lg:p-8 shadow-sm overflow-hidden">
      {/* Warm golden-hour sunlit radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 92% 8%, rgba(251, 146, 60, 0.22), transparent 52%), radial-gradient(circle at 12% 92%, rgba(20, 184, 166, 0.14), transparent 50%)',
        }}
        aria-hidden="true"
      />

      {/* Minimalist coastal sun & wave SVG motif */}
      <svg
        className="pointer-events-none absolute -bottom-2 -right-4 w-44 h-28 opacity-25"
        viewBox="0 0 180 110"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="132" cy="48" r="24" fill="#FDBA74" />
        <path
          d="M0 78 C 30 66, 55 90, 90 78 C 125 66, 150 90, 180 78"
          stroke="#0D9488"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M15 92 C 45 80, 70 104, 105 92 C 140 80, 160 98, 180 92"
          stroke="#D94E1F"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative">
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#F2DEC8]">
          <span className="text-xs font-mono-tech text-[#52667A]">
            Cómo resuelvo cada proyecto
          </span>
          <span className="text-xs font-mono-tech font-semibold text-[#C2410C]">
            IFTS N°11 · UX/UI
          </span>
        </div>

        <div
          className="mt-5 grid grid-cols-3 gap-1.5 p-1 bg-[#FFF7ED] border border-[#F2DEC8] rounded-xl"
          role="tablist"
          aria-label="Etapas de trabajo de Camilo Marquez"
        >
          {CRAFT_LAYERS.map((layer) => {
            const isSelected = layer.id === activeId;
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(layer.id)}
                className={`px-3 py-2.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F] ${
                  isSelected
                    ? 'bg-white text-[#14213D] shadow-xs border border-[#F2DEC8] font-semibold'
                    : 'text-[#52667A] hover:text-[#14213D]'
                }`}
              >
                {layer.label}
              </button>
            );
          })}
        </div>

        <div className="mt-7 transition-opacity duration-150" role="tabpanel">
          <div className="flex items-center gap-2.5">
            {activeLayer.icon}
            <span className={`font-mono-tech text-xs font-semibold ${activeLayer.accentClass}`}>
              {activeLayer.index}. {activeLayer.label}
            </span>
          </div>

          <h2 className="mt-3 text-xl lg:text-2xl font-semibold tracking-tight text-[#14213D]">
            {activeLayer.headline}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-[#334E68]">{activeLayer.summary}</p>

          <ul className="mt-6 space-y-2.5 border-t border-[#F2DEC8] pt-5">
            {activeLayer.artifacts.map((artifact) => (
              <li
                key={artifact}
                className="flex items-center justify-between gap-3 text-xs text-[#14213D]"
              >
                <span>{artifact}</span>
                <span className="font-mono-tech text-[#D94E1F]" aria-hidden="true">
                  —
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative mt-8 pt-5 border-t border-[#F2DEC8] flex items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="text-[11px] text-[#52667A]">Impacto aplicado en</div>
          <div className="text-xs font-semibold text-[#14213D] truncate">
            {activeLayer.exampleProject}
          </div>
        </div>
        <button
          type="button"
          onClick={onExploreProjects}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#C2410C] bg-[#FFF7ED] border border-orange-200 rounded-lg hover:bg-[#D94E1F] hover:text-white hover:border-[#D94E1F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F]"
        >
          <span>Ver casos reales</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
