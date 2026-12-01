import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Menu,
  X,
} from 'lucide-react';
import {
  APPROACH_PILLARS,
  BUSINESS_OUTCOMES,
  PROFILE_INFO,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  SKILL_GROUPS,
} from './data/portfolioData';
import { HeroShowcase } from './components/HeroShowcase';
import { ProjectArtwork } from './components/ProjectArtwork';
import { ProjectModal } from './components/ProjectModal';
import { ContactForm } from './components/ContactForm';

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Todos (6)' },
  { id: 'local-business', label: 'Negocios Locales' },
  { id: 'saas', label: 'SaaS Full-Stack' },
  { id: 'ux-mobile', label: 'UX/UI & Mobile' },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE_INFO.email}`;
    }
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#14213D] flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#FFFDF9]/90 backdrop-blur-md border-b border-[#F2DEC8]">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element Brand wordmark */}
          <a
            href="#inicio"
            className="font-display text-base md:text-lg font-bold tracking-tight text-[#14213D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F]"
          >
            Camilo Marquez
          </a>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#334E68]"
            aria-label="Navegación principal"
          >
            <a
              href="#proyectos"
              className="hover:text-[#D94E1F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Proyectos
            </a>
            <a
              href="#impacto"
              className="hover:text-[#D94E1F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Impacto
            </a>
            <a
              href="#stack"
              className="hover:text-[#D94E1F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Stack
            </a>
            <a
              href="#perfil"
              className="hover:text-[#D94E1F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Perfil
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contacto"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold bg-[#D94E1F] text-white rounded-lg hover:bg-[#B83E14] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F]"
            >
              Contactar
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E5D3BE] text-[#14213D] hover:border-[#D94E1F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#F2DEC8] bg-[#FFFDF9] px-6 py-5 space-y-4">
            <nav className="flex flex-col space-y-3 text-sm font-medium text-[#334E68]">
              <button
                type="button"
                onClick={() => scrollToSection('proyectos')}
                className="text-left py-2 hover:text-[#D94E1F] transition-colors"
              >
                Proyectos
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('impacto')}
                className="text-left py-2 hover:text-[#D94E1F] transition-colors"
              >
                Impacto
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('stack')}
                className="text-left py-2 hover:text-[#D94E1F] transition-colors"
              >
                Stack
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('perfil')}
                className="text-left py-2 hover:text-[#D94E1F] transition-colors"
              >
                Perfil
              </button>
            </nav>
            <button
              type="button"
              onClick={() => scrollToSection('contacto')}
              className="w-full py-3 text-xs font-semibold bg-[#D94E1F] text-white rounded-lg"
            >
              Contactar
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Split Section with luminous Beach Sunset Golden Hour gradient */}
        <section
          id="inicio"
          className="relative overflow-hidden border-b border-[#F2DEC8]"
          style={{
            background:
              'linear-gradient(155deg, #FFF5E6 0%, #FFFDF9 48%, #FFEFE6 78%, #EBF9F7 100%)',
          }}
        >
          {/* Artistic Sunset Horizon Glow + Coastal Wave Silhouette */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 82% 14%, rgba(251, 146, 60, 0.24), transparent 44%), radial-gradient(circle at 18% 82%, rgba(244, 63, 94, 0.08), transparent 45%)',
            }}
            aria-hidden="true"
          />

          <div className="relative max-w-[1200px] mx-auto px-6 pt-12 pb-16 md:pt-20 md:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between py-2">
                <div>
                  <p className="font-serif-editorial italic text-base md:text-lg text-[#C2410C]">
                    {PROFILE_INFO.headlineRole}
                  </p>

                  <h1 className="mt-4 font-display font-bold tracking-tight text-[#14213D] text-4xl sm:text-5xl lg:text-[3.3rem] leading-[1.08] max-w-2xl">
                    Software y diseño UX/UI que ordenan la operación de negocios reales.
                  </h1>

                  <p className="mt-6 text-base md:text-[17px] leading-relaxed text-[#334E68] max-w-[62ch]">
                    Diseño y desarrollo plataformas web, sistemas de turnos y sitios comerciales
                    pensados para comercios locales y equipos IT: menos coordinación manual, mayor
                    claridad para tus clientes y control operativo en tiempo real.
                  </p>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <a
                    href="#proyectos"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#D94E1F] text-white rounded-lg hover:bg-[#B83E14] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F]"
                  >
                    <span>Ver casos en negocios y SaaS</span>
                  </a>
                  <a
                    href="#contacto"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#14213D] border border-[#E2C8AD] bg-white/85 rounded-lg hover:border-[#D94E1F] hover:text-[#C2410C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F]"
                  >
                    <span>Solicitar entrevista o proyecto</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <HeroShowcase onExploreProjects={() => scrollToSection('proyectos')} />
              </div>
            </div>

            {/* Full-width Business Impact Strip below the hero split */}
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {BUSINESS_OUTCOMES.map((outcome) => (
                <div
                  key={outcome.title}
                  className="bg-white/90 border border-[#F2DEC8] rounded-xl p-5 flex flex-col justify-between shadow-xs"
                  style={{ borderTopWidth: '3px', borderTopColor: outcome.accentHex }}
                >
                  <div>
                    <h2 className="text-sm font-semibold text-[#14213D]">{outcome.title}</h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                      {outcome.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#F2DEC8] text-[11px] font-mono-tech text-[#52667A]">
                    {outcome.appliedIn}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle Summer Sunset Marquee Divider */}
        <div
          className="border-b border-[#F2DEC8] bg-[#FFF5EB] py-3.5 overflow-hidden select-none"
          aria-hidden="true"
        >
          <div className="flex w-max animate-marquee text-xs font-mono-tech text-[#52667A] whitespace-nowrap">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 px-3">
                <span className="text-[#C2410C] font-medium">reservas online 24/7</span>
                <span>·</span>
                <span>arquitectura multi-tenant</span>
                <span>·</span>
                <span className="text-[#0369A1] font-medium">catálogos comerciales</span>
                <span>·</span>
                <span>solicitud de presupuestos</span>
                <span>·</span>
                <span className="text-[#0F766E] font-medium">
                  paneles de gestión en tiempo real
                </span>
                <span>·</span>
                <span>ux research &amp; figma</span>
                <span>·</span>
                <span>aplicaciones android apk</span>
                <span>·</span>
              </div>
            ))}
          </div>
        </div>

        {/* Projects Bento Showcase */}
        <section id="proyectos" className="max-w-[1200px] mx-auto px-6 py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#F2DEC8]">
            <div>
              <p className="font-serif-editorial italic text-base text-[#C2410C]">
                Casos reales publicados y prototipados
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#14213D]">
                Impacto en comercios locales y productos digitales
              </h2>
            </div>

            {/* Interactive Segmented Filter Control */}
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FFF5EB] border border-[#F2DEC8] rounded-xl"
              role="group"
              aria-label="Filtrar proyectos por categoría"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setActiveFilter(option.id)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F] ${
                      isActive
                        ? 'bg-[#D94E1F] text-white font-semibold shadow-xs'
                        : 'text-[#52667A] hover:text-[#14213D]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => {
              const spanTwo = activeFilter === 'all' && project.featured;
              return (
                <article
                  key={project.id}
                  className={`group flex flex-col justify-between bg-white border border-[#F2DEC8] rounded-2xl overflow-hidden shadow-xs transition-colors duration-200 hover:border-[#E2B992] ${
                    spanTwo ? 'md:col-span-2' : 'col-span-1'
                  }`}
                >
                  <div>
                    <ProjectArtwork theme={project.previewTheme} featured={spanTwo} />

                    <div className="p-6 md:p-8">
                      {/* Clean unboxed metadata kicker (zero pills) */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#52667A]">
                        <span
                          className="font-mono-tech font-semibold"
                          style={{ color: project.accentHex }}
                        >
                          {project.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#14213D]">{project.sectorLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.categoryLabel}</span>
                      </div>

                      <div className="mt-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                        <h3 className="text-xl md:text-2xl font-bold tracking-tight text-[#14213D]">
                          {project.title}
                        </h3>
                        <span className="font-serif-editorial italic text-sm text-[#52667A]">
                          {project.subtitle}
                        </span>
                      </div>

                      {/* Business Impact callout without thick left accent bar */}
                      <div className="mt-4 rounded-xl bg-[#F0FDFA] border border-teal-200/90 p-4">
                        <div className="text-[11px] font-mono-tech font-semibold text-[#0F766E] mb-1">
                          Impacto en el negocio
                        </div>
                        <p className="text-sm leading-relaxed text-[#14213D]">
                          {project.businessImpact}
                        </p>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#334E68] max-w-[72ch]">
                        {project.description}
                      </p>

                      {/* Role and Stack as clean typographic lines (no bordered chips) */}
                      <div className="mt-6 pt-5 border-t border-[#F2DEC8] space-y-2.5 text-xs">
                        <div>
                          <span className="text-[#52667A]">Rol: </span>
                          <span className="font-medium text-[#14213D]">
                            {project.roleAreas.join(' · ')}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#52667A]">Tecnologías: </span>
                          <span className="font-mono-tech text-[#334E68]">
                            {project.stack.join(' · ')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 md:px-8 pb-6 md:pb-8 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#14213D] border border-[#E5D3BE] bg-[#FFFDF9] rounded-lg hover:border-[#D94E1F] hover:text-[#C2410C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F]"
                    >
                      {project.pdfAssetUrl ? (
                        <>
                          <FileText className="w-3.5 h-3.5" />
                          <span>Explorar caso UX y PDF</span>
                        </>
                      ) : (
                        <span>Ver arquitectura y rol</span>
                      )}
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#D94E1F] rounded-lg hover:bg-[#B83E14] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F]"
                      >
                        <span>{project.liveLabel ?? 'Abrir enlace'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Approach & Business Impact Methodology Section */}
        <section
          id="impacto"
          className="border-t border-[#F2DEC8] bg-gradient-to-b from-[#FFF7EE] to-[#FFFDF9] py-20 md:py-28"
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="max-w-2xl">
              <p className="font-serif-editorial italic text-base text-[#0F766E]">
                Enfoque de trabajo
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#14213D]">
                Tres etapas conectadas, orientadas a resultados del negocio
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#334E68]">
                Cada desarrollo parte de entender la operación cotidiana del comercio o empresa para
                que el diseño UX/UI y la ingeniería generen orden, ahorro de tiempo y mejor atención
                al cliente.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
              {APPROACH_PILLARS.map((pillar, idx) => {
                const accentColors = ['text-[#B45309]', 'text-[#C2410C]', 'text-[#0F766E]'];
                const borderColors = [
                  'border-t-[#D97706]',
                  'border-t-[#D94E1F]',
                  'border-t-[#0D9488]',
                ];
                return (
                  <div
                    key={pillar.index}
                    className={`flex flex-col justify-between bg-white border border-[#F2DEC8] border-t-3 ${borderColors[idx]} rounded-2xl p-6 shadow-xs`}
                  >
                    <div>
                      <div className={`font-mono-tech text-xs font-semibold ${accentColors[idx]}`}>
                        {pillar.index}. {pillar.subtitle}
                      </div>
                      <h3 className="mt-3 text-xl font-semibold text-[#14213D]">{pillar.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#334E68]">
                        {pillar.description}
                      </p>
                    </div>

                    <ul className="mt-6 pt-5 border-t border-[#F2DEC8] space-y-2 text-xs text-[#14213D]">
                      {pillar.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className={`${accentColors[idx]} font-mono-tech font-bold`}
                            aria-hidden="true"
                          >
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Technical Stack Grouped by Area */}
        <section id="stack" className="border-t border-[#F2DEC8] bg-[#FFFDF9] py-20 md:py-28">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="font-serif-editorial italic text-base text-[#0369A1]">
                  Capacidades técnicas
                </p>
                <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#14213D]">
                  Habilidades agrupadas por área
                </h2>
              </div>
              <p className="text-sm text-[#334E68] max-w-md">
                Tecnologías y metodologías aplicadas directamente en comercios locales, plataformas
                SaaS multi-tenant, aplicaciones híbridas y casos UX/UI.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.area}
                  className="bg-white border border-[#F2DEC8] rounded-2xl p-6 md:p-8 shadow-xs"
                  style={{ borderTopWidth: '3px', borderTopColor: group.accentHex }}
                >
                  <h3 className="text-lg font-semibold text-[#14213D]">{group.area}</h3>
                  <p className="mt-1.5 text-xs text-[#52667A]">{group.summary}</p>
                  <div className="mt-6 pt-5 border-t border-[#F2DEC8] grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4">
                    {group.items.map((skill) => (
                      <div key={skill} className="text-sm text-[#14213D] flex items-center gap-2">
                        <span
                          className="font-mono-tech text-xs font-bold"
                          style={{ color: group.accentHex }}
                          aria-hidden="true"
                        >
                          /
                        </span>
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Profile & Background Monograph Section */}
        <section
          id="perfil"
          className="border-t border-[#F2DEC8] bg-[#FFF8F0] py-20 md:py-28"
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="font-serif-editorial italic text-base text-[#B45309]">
                  Sobre mi perfil
                </p>
                <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#14213D]">
                  Camilo Marquez
                </h2>
                <p className="mt-3 text-sm text-[#52667A]">
                  Full-Stack Developer · UX/UI Designer · Análisis Funcional
                </p>

                <div className="mt-8 pt-6 border-t border-[#F2DEC8] space-y-5">
                  <div>
                    <div className="text-xs font-mono-tech font-semibold text-[#C2410C]">
                      Formación
                    </div>
                    <ul className="mt-2 space-y-2 text-sm text-[#334E68]">
                      {PROFILE_INFO.education.map((edu) => (
                        <li key={edu}>{edu}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="text-xs font-mono-tech font-semibold text-[#C2410C]">
                      Idiomas
                    </div>
                    <div className="mt-1.5 text-sm text-[#334E68]">{PROFILE_INFO.languages}</div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#334E68] max-w-[66ch]">
                {PROFILE_INFO.bioParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Direct Contact & Links Section */}
        <section
          id="contacto"
          className="border-t border-[#F2DEC8] py-20 md:py-28"
          style={{
            background:
              'linear-gradient(180deg, #FFFDF9 0%, #FFF3E6 100%)',
          }}
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="font-serif-editorial italic text-base text-[#0F766E]">
                    Contacto directo
                  </p>
                  <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#14213D]">
                    Hablemos sobre tu negocio o equipo de desarrollo
                  </h2>
                  <p className="mt-4 text-sm md:text-base leading-relaxed text-[#334E68]">
                    Disponible para entrevistas en roles IT (Full-Stack, Frontend, UX/UI o Análisis
                    Funcional) y para desarrollar soluciones web a medida para comercios locales.
                  </p>
                </div>

                <div className="mt-10 pt-8 border-t border-[#EED7BE] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-mono-tech text-[#52667A]">Email directo</div>
                      <a
                        href={`mailto:${PROFILE_INFO.email}`}
                        className="text-sm font-semibold text-[#14213D] hover:text-[#D94E1F] transition-colors"
                      >
                        {PROFILE_INFO.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#14213D] bg-white border border-[#E5D3BE] rounded-lg hover:border-[#D94E1F] hover:text-[#C2410C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#0D9488]" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar email</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2 text-sm">
                    <a
                      href={PROFILE_INFO.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#14213D] hover:text-[#D94E1F] transition-colors whitespace-nowrap"
                    >
                      <span>GitHub (@0kmi2004)</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={PROFILE_INFO.portfolioRefUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#14213D] hover:text-[#D94E1F] transition-colors whitespace-nowrap"
                    >
                      <span>0kmi2004.github.io</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Functional Contact Form (Formspree / Web3Forms JSON fetch) */}
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#F2DEC8] bg-[#FFFDF9] py-8">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#52667A]">
          <div>Camilo Marquez · Portfolio Personal</div>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${PROFILE_INFO.email}`}
              className="hover:text-[#D94E1F] transition-colors"
            >
              {PROFILE_INFO.email}
            </a>
            <a
              href={PROFILE_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D94E1F] transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>

      {/* Case Study & PDF Lightbox Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
