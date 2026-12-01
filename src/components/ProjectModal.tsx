import React, { useEffect, useState } from 'react';
import { X, ArrowUpRight, FileText } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [showPdfViewer, setShowPdfViewer] = useState(false);

  useEffect(() => {
    setShowPdfViewer(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14213D]/55 backdrop-blur-sm p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FFFDF9] border border-[#F2DEC8] rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FFFDF9]/95 backdrop-blur border-b border-[#F2DEC8]">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="font-mono-tech text-xs font-semibold shrink-0"
              style={{ color: project.accentHex }}
            >
              {project.index}
            </span>
            <span className="text-xs text-[#52667A] truncate">{project.categoryLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle del proyecto"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5D3BE] text-[#14213D] hover:border-[#D94E1F] hover:text-[#D94E1F] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ProjectArtwork theme={project.previewTheme} featured />

        <div className="p-6 md:p-8 space-y-8 bg-white">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div>
              <h2
                id="modal-project-title"
                className="text-2xl md:text-3xl font-bold tracking-tight text-[#14213D]"
              >
                {project.title}
              </h2>
              <p className="mt-1.5 font-serif-editorial italic text-lg text-[#52667A]">
                {project.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#D94E1F] text-white rounded-lg hover:bg-[#B83E14] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F]"
                >
                  <span>{project.liveLabel ?? 'Abrir proyecto'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}

              {project.pdfAssetUrl && (
                <button
                  type="button"
                  onClick={() => setShowPdfViewer((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold border border-orange-300 bg-[#FFF7ED] text-[#C2410C] rounded-lg hover:bg-orange-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F]"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>
                    {showPdfViewer ? 'Ocultar presentación PDF' : 'Ver presentación UX (64 slides)'}
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="rounded-xl bg-[#F0FDFA] border border-teal-200 p-4 md:p-5">
            <div className="text-xs font-mono-tech font-semibold text-[#0F766E] mb-1.5">
              Impacto en el negocio / usuario
            </div>
            <p className="text-sm leading-relaxed text-[#14213D]">{project.businessImpact}</p>
          </div>

          {showPdfViewer && project.pdfAssetUrl && (
            <div className="border border-[#F2DEC8] rounded-xl overflow-hidden bg-[#FFF9F2]">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#F2DEC8] text-xs text-[#334E68]">
                <span>Documentación UX/UI completa — RoomieMatch</span>
                <a
                  href={project.pdfAssetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#C2410C] font-semibold hover:underline whitespace-nowrap"
                >
                  <span>Abrir PDF en pestaña nueva</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <iframe
                src={project.pdfAssetUrl}
                title="Presentación UX/UI de RoomieMatch"
                className="w-full h-[460px] bg-white"
              />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#F2DEC8]">
            <div>
              <h3 className="text-xs font-mono-tech font-semibold text-[#C2410C] mb-3">
                Descripción del producto
              </h3>
              <p className="text-sm leading-relaxed text-[#334E68]">{project.description}</p>
            </div>
            <div>
              <h3 className="text-xs font-mono-tech font-semibold text-[#C2410C] mb-3">
                Mi rol y responsabilidades
              </h3>
              <p className="text-sm leading-relaxed text-[#334E68]">{project.roleSummary}</p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#F2DEC8]">
            <h3 className="text-xs font-mono-tech font-semibold text-[#C2410C] mb-4">
              Decisiones técnicas y de diseño
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.caseStudyHighlights.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="text-sm font-semibold text-[#14213D]">{item.label}</div>
                  <p className="text-xs leading-relaxed text-[#475569]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-[#F2DEC8] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="text-xs text-[#52667A] mb-1">Stack y herramientas aplicadas</div>
              <div className="text-xs text-[#14213D] leading-relaxed font-medium">
                {project.stack.join(' · ')}
              </div>
            </div>
            {project.pdfAssetUrl && (
              <a
                href={project.pdfAssetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2410C] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Descargar caso completo (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
