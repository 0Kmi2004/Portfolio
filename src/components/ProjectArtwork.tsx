import React from 'react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectArtworkProps {
  theme: ProjectItem['previewTheme'];
  featured?: boolean;
}

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({ theme, featured = false }) => {
  switch (theme) {
    case 'barberiapp':
      return (
        <div
          className={`relative w-full overflow-hidden bg-gradient-to-br from-[#FFF3E0] via-[#FFF9F2] to-[#E6FAF7] border-b border-[#F2DEC8] ${
            featured ? 'h-72 md:h-80' : 'h-56'
          }`}
          aria-hidden="true"
        >
          <div className="relative h-full p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono-tech">
              <span className="text-[#B45309] font-semibold">demo.barberiapp.ar</span>
              <span className="text-[#0F766E] font-medium">
                SSE Tiempo Real · MySQL Multi-tenant
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 my-auto py-3">
              <div className="border border-amber-200 bg-white/95 p-3.5 rounded-xl shadow-xs">
                <div className="text-[11px] font-mono-tech font-semibold text-[#B45309]">
                  01 · Subdominio
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#14213D]">Entorno por Local</div>
                <div className="mt-1 text-xs text-[#475569]">
                  Caddy Server + Cloudflare con aislamiento por barbería
                </div>
              </div>
              <div className="border border-teal-300 bg-white p-3.5 rounded-xl shadow-xs">
                <div className="text-[11px] font-mono-tech font-semibold text-[#0F766E]">
                  02 · Agenda Live
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#14213D]">
                  Turnos Sincronizados
                </div>
                <div className="mt-1 text-xs text-[#475569]">
                  Reservas del cliente reflejadas al instante en el panel
                </div>
              </div>
              <div className="border border-orange-200 bg-white/95 p-3.5 rounded-xl shadow-xs">
                <div className="text-[11px] font-mono-tech font-semibold text-[#C2410C]">
                  03 · Backoffice
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#14213D]">
                  Control Operativo
                </div>
                <div className="mt-1 text-xs text-[#475569]">
                  Node.js + Express + MySQL para gestionar el negocio
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#F2DEC8] text-xs text-[#334E68]">
              <span>Impacto: Cero superposición de turnos entre barberos</span>
              <span className="font-mono-tech font-semibold text-[#C2410C]">SaaS en Producción</span>
            </div>
          </div>
        </div>
      );

    case 'casanavaja':
      return (
        <div
          className="relative w-full h-56 overflow-hidden bg-gradient-to-br from-[#FEF3C7] via-[#FFFBF2] to-[#FFEDD5] border-b border-[#F2DEC8]"
          aria-hidden="true"
        >
          <div className="relative h-full p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono-tech">
              <span className="text-[#B45309] font-semibold">CASA NAVAJA</span>
              <span className="text-[#52667A]">Firebase Auth &amp; DB</span>
            </div>
            <div className="grid grid-cols-2 gap-3 my-auto">
              <div className="border border-amber-200 bg-white p-3.5 rounded-xl shadow-xs">
                <div className="text-[11px] font-semibold text-[#B45309]">Experiencia Cliente</div>
                <div className="mt-1 text-xs font-semibold text-[#14213D]">
                  Cortes · Barberos · Turno Online
                </div>
                <div className="mt-2.5 h-1.5 w-4/5 bg-amber-400 rounded-sm" />
                <div className="mt-1.5 h-1.5 w-3/5 bg-orange-100 rounded-sm" />
              </div>
              <div className="border border-teal-200 bg-white p-3.5 rounded-xl shadow-xs">
                <div className="text-[11px] font-semibold text-[#0F766E]">Panel Privado</div>
                <div className="mt-1 text-xs font-semibold text-[#14213D]">
                  Gestión de Reservas
                </div>
                <div className="mt-2.5 flex gap-1.5">
                  <span className="h-2 w-10 bg-teal-500 rounded-sm" />
                  <span className="h-2 w-8 bg-amber-400 rounded-sm" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#52667A]">
              <span>0kmi2004.github.io/casaNavaja-page</span>
              <span className="text-[#B45309] font-medium">Agenda Web</span>
            </div>
          </div>
        </div>
      );

    case 'plaza':
      return (
        <div
          className="relative w-full h-56 overflow-hidden bg-gradient-to-br from-[#E0F2FE] via-[#F7FCFF] to-[#FEF3C7]/60 border-b border-[#E5DEC9]"
          aria-hidden="true"
        >
          <div className="relative h-full p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono-tech">
              <span className="text-[#0369A1] font-semibold">TALLER PLAZA AUTOMOTORES</span>
              <span className="text-[#52667A]">Vite · TypeScript · Firebase</span>
            </div>
            <div className="border border-sky-200 bg-white p-4 rounded-xl shadow-xs my-auto">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#14213D]">
                  Catálogo Mecánico &amp; Solicitud de Presupuesto
                </span>
                <span className="text-[11px] font-mono-tech font-medium text-[#0369A1]">
                  Conversión
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
                <div className="border border-slate-200 bg-[#FFFDF9] p-2 rounded-lg text-[#334E68]">
                  Servicios
                </div>
                <div className="border border-slate-200 bg-[#FFFDF9] p-2 rounded-lg text-[#334E68]">
                  Horarios y Mapa
                </div>
                <div className="border border-sky-300 bg-sky-50 p-2 rounded-lg text-[#075985] font-semibold">
                  Pedir Turno
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#52667A]">
              <span>taller-plaza-automotores.ai.studio</span>
              <span className="text-[#0369A1] font-medium">Captura de Leads</span>
            </div>
          </div>
        </div>
      );

    case 'elzonda':
      return (
        <div
          className="relative w-full h-56 overflow-hidden bg-gradient-to-br from-[#FFE4E6] via-[#FFF7F5] to-[#FFEDD5] border-b border-[#F2DEC8]"
          aria-hidden="true"
        >
          <div className="relative h-full p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono-tech">
              <span className="text-[#BE123C] font-semibold">VINERÍA MALASIA</span>
              <span className="text-[#52667A]">Catálogo &amp; Promociones</span>
            </div>
            <div className="border border-rose-200 bg-white p-4 rounded-xl shadow-xs my-auto">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#14213D]">
                  Etiquetas Seleccionadas &amp; Combos
                </span>
                <span className="text-[11px] font-mono-tech font-medium text-[#BE123C]">
                  Pedido Directo
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
                <div className="border border-rose-100 bg-rose-50/40 p-2 rounded-lg text-[#334E68]">
                  Catálogo
                </div>
                <div className="border border-rose-300 bg-rose-50 p-2 rounded-lg text-[#9F1239] font-semibold">
                  Combos Promo
                </div>
                <div className="border border-rose-100 bg-rose-50/40 p-2 rounded-lg text-[#334E68]">
                  Consultas
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#52667A]">
              <span>viner-a-el-zonda.ai.studio</span>
              <span className="text-[#BE123C] font-medium">Vidriera Digital</span>
            </div>
          </div>
        </div>
      );

    case 'roomiematch':
      return (
        <div
          className={`relative w-full overflow-hidden bg-gradient-to-br from-[#FFEDD5] via-[#FFF8F1] to-[#FFE4E6]/70 border-b border-[#F2DEC8] ${
            featured ? 'h-72 md:h-80' : 'h-56'
          }`}
          aria-hidden="true"
        >
          <div className="relative h-full p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono-tech">
              <span className="text-[#C2410C] font-semibold">ROOMIEMATCH · FIGMA UX/UI</span>
              <span className="text-[#52667A]">Material Design 3 · 64 Slides</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 my-auto items-stretch">
              <div className="border border-orange-200 bg-white p-3.5 rounded-xl shadow-xs flex flex-col justify-between">
                <div className="text-[11px] font-mono-tech font-semibold text-[#C2410C]">
                  01 · Mapa Zonal
                </div>
                <div className="mt-2 rounded-lg border border-orange-200 bg-orange-50/70 p-2.5 text-xs font-medium text-[#14213D]">
                  Almagro · Balvanera
                </div>
                <div className="mt-2 text-[11px] text-[#475569]">
                  Filtros por presupuesto, intereses y zona
                </div>
              </div>

              <div className="border border-orange-300 bg-white p-3.5 rounded-xl shadow-xs flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-mono-tech font-semibold text-[#C2410C]">
                    02 · Perfil Compatible
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-[#14213D]">
                    Reseñas &amp; Hábitos
                  </div>
                  <div className="mt-1 text-xs text-[#475569]">
                    Negociables e innegociables claros
                  </div>
                </div>
                <div className="mt-3 h-7 rounded-lg bg-[#FF5C00] text-white text-xs font-semibold flex items-center justify-center">
                  Solicitar Chat
                </div>
              </div>

              <div className="border border-orange-200 bg-white p-3.5 rounded-xl shadow-xs flex flex-col justify-between">
                <div className="text-[11px] font-mono-tech font-semibold text-[#C2410C]">
                  03 · Compromiso
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#14213D]">
                  Acuerdo de Convivencia
                </div>
                <div className="mt-2 text-[11px] text-[#475569]">
                  Card Sorting · Dendrograma · Test de Usabilidad
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-orange-200/80 text-xs text-[#52667A]">
              <span>Identidad original: #FF5C00 · #414041 · #160F0D</span>
              <span className="font-mono-tech font-semibold text-[#C2410C]">Prototipo Validado</span>
            </div>
          </div>
        </div>
      );

    case 'studyapp':
      return (
        <div
          className={`relative w-full overflow-hidden bg-gradient-to-br from-[#CCFBF1]/80 via-[#F7FEFC] to-[#E0F2FE] border-b border-[#DCECE8] ${
            featured ? 'h-64 md:h-72' : 'h-56'
          }`}
          aria-hidden="true"
        >
          <div className="relative h-full p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono-tech">
              <span className="text-[#0F766E] font-semibold">STUDYAPP · ANDROID APK</span>
              <span className="text-[#0369A1] font-medium">Angular + Ionic</span>
            </div>
            <div className="grid grid-cols-2 gap-3 my-auto">
              <div className="border border-teal-200 bg-white p-3.5 rounded-xl shadow-xs">
                <div className="text-[11px] font-semibold text-[#0F766E]">Salas Académicas</div>
                <div className="mt-1 text-xs font-semibold text-[#14213D]">
                  Recursos &amp; Chat en Vivo
                </div>
                <div className="mt-2 text-[11px] text-[#475569]">APIs REST en tiempo real</div>
              </div>
              <div className="border border-sky-200 bg-white p-3.5 rounded-xl shadow-xs">
                <div className="text-[11px] font-semibold text-[#0369A1]">Acceso Seguro</div>
                <div className="mt-1 text-xs font-semibold text-[#14213D]">
                  AWS Cognito + Firebase
                </div>
                <div className="mt-2 text-[11px] text-[#475569]">Compilación APK Android</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#52667A]">
              <span>TypeScript · App Híbrida</span>
              <span className="text-[#0F766E] font-medium">Multiplataforma</span>
            </div>
          </div>
        </div>
      );
  }
};
