import React, { useState } from 'react';
import { Monitor, Video, Sliders, RotateCw, Camera, Check } from 'lucide-react';

type GalleryTab = 'cockpit' | 'cameras' | 'equalizer';

interface TabContent {
  id: GalleryTab;
  label: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  highlights: string[];
}

const GALLERY_TABS: TabContent[] = [
  {
    id: 'cockpit',
    label: 'Visão Geral do Cockpit',
    title: 'Painel K.I.T.T. com Telemetria Completa',
    description:
      'Visualize o modulador de voz central pulsante, radar 360° em tempo real, velocímetro digital e acesso rápido aos modos Auto Cruise, Normal Cruise e Pursuit em qualquer tela.',
    imageSrc: '/src/assets/images/kitt_cockpit_main_1796919059965.jpg',
    imageAlt: 'Tela principal do Jarvis Evolution com painel K.I.T.T. completo',
    highlights: [
      'Modulador de voz em 3 colunas com resposta instantânea',
      'Botões táteis P1–P4, AIR, OIL, S1, S2 e PURSUIT',
      'Leitura clara em monitores ultrawide, notebooks e multimídias',
    ],
  },
  {
    id: 'cameras',
    label: 'Central de Câmeras e Gravação',
    title: 'Monitoramento USB, Fotos e Gravação com Data/Hora',
    description:
      'Alterne entre múltiplas câmeras conectadas via USB ou integradas, rotacione o enquadramento em 90°, 180° ou 270°, capture fotos instantâneas e grave vídeos com carimbo automático.',
    imageSrc: '/src/assets/images/kitt_camera_surveillance_1796919060236.jpg',
    imageAlt: 'Interface de câmeras e gravação de vídeo com carimbo de data e hora',
    highlights: [
      'Compatível com webcams USB e câmeras automotivas integradas',
      'Carimbo de data e hora gravado diretamente no arquivo',
      'Rotação de imagem e gerenciador de capturas integrado',
    ],
  },
  {
    id: 'equalizer',
    label: 'Player USB e Equalizador',
    title: 'Reprodutor MP3 por Pastas com Equalizador Gráfico',
    description:
      'Plugue seu Pen Drive USB e navegue pelas pastas de músicas com fluidez. Ajuste Graves, Agudos, Eco e Ganho ou selecione presets calibrados para áudio automotivo.',
    imageSrc: '/src/assets/images/kitt_usb_equalizer_1796919060046.jpg',
    imageAlt: 'Player MP3 via USB com equalizador gráfico de 10 bandas e presets',
    highlights: [
      'Leitura direta de pastas e faixas MP3 no Pen Drive USB',
      'Controles dedicados de Graves, Agudos, Eco e Ganho',
      'Presets prontos: Flat, Graves+, K.I.T.T., Rock e Palco/Eco',
    ],
  },
];

export const InteractiveGallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState<GalleryTab>('cockpit');
  const [camRotation, setCamRotation] = useState<number>(0);
  const [timestampOn, setTimestampOn] = useState<boolean>(true);
  const [snapshotCount, setSnapshotCount] = useState<number>(0);
  const [eqGain, setEqGain] = useState<number>(78);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const current = GALLERY_TABS.find((t) => t.id === activeTab) ?? GALLERY_TABS[0];

  return (
    <section id="interface" className="bg-[#0B0F17] py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#00E5FF] mb-2">
              Inspeção Visual
            </p>
            <h2
              className="font-display font-bold text-white leading-tight text-balance"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              Conheça a interface por dentro
            </h2>
            <p className="text-[15px] text-[#94A3B8] mt-3 leading-relaxed">
              Navegue pelas abas interativas para explorar a visão geral do cockpit, a central de
              câmeras e o reprodutor USB com equalizador.
            </p>
          </div>

          {/* Interactive Tab Switcher */}
          <div
            role="tablist"
            aria-label="Telas do sistema Jarvis Evolution"
            className="flex flex-wrap items-center gap-2 p-1.5 rounded-lg bg-[#0B0F17] border border-white/10"
          >
            {GALLERY_TABS.map((tab) => {
              const selected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-[#111722] text-white border border-[#00E5FF]/60 shadow-[0_0_12px_rgba(0,229,255,0.18)]'
                      : 'text-[#94A3B8] hover:text-white border border-transparent'
                  }`}
                >
                  {tab.id === 'cockpit' && <Monitor className="w-3.5 h-3.5 text-[#FF1E1E]" />}
                  {tab.id === 'cameras' && <Video className="w-3.5 h-3.5 text-[#00E5FF]" />}
                  {tab.id === 'equalizer' && <Sliders className="w-3.5 h-3.5 text-[#DFFF00]" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Viewport + Control Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 rounded-xl bg-[#0B0F17] border border-white/15 overflow-hidden flex flex-col">
            <div className="relative aspect-video bg-[#05070A] overflow-hidden">
              {!failedImages[current.id] ? (
                <img
                  src={current.imageSrc}
                  alt={current.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [current.id]: true }))
                  }
                  style={
                    current.id === 'cameras'
                      ? { transform: `rotate(${camRotation}deg)` }
                      : undefined
                  }
                  className="w-full h-full object-cover transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B0F17] to-[#111722] p-8 text-center">
                  <Monitor className="w-10 h-10 text-[#00E5FF] mb-3" />
                  <p className="font-display text-xl font-bold text-white">{current.title}</p>
                </div>
              )}

              {current.id === 'cameras' && timestampOn && (
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#05070A]/85 border border-white/15 font-mono-tabular text-[11px] text-[#00E5FF]">
                  REC · {new Date().toLocaleDateString('pt-BR')} · CAM USB-01
                </div>
              )}
            </div>
          </div>

          {/* Interactive Details & Live Module Controls */}
          <div className="lg:col-span-4 rounded-xl bg-[#111722] border border-white/10 p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold text-white leading-snug mb-3">
                {current.title}
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                {current.description}
              </p>

              <ul className="space-y-3 mb-6">
                {current.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                    <Check className="w-4 h-4 text-[#DFFF00] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Context-specific live controls */}
            {current.id === 'cameras' && (
              <div className="pt-4 border-t border-white/10 space-y-3">
                <p className="text-xs font-medium text-[#94A3B8]">
                  Controles rápidos da câmera:
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setCamRotation((r) => (r + 90) % 360)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#0B0F17] hover:bg-white/5 border border-white/15 text-xs font-medium text-white cursor-pointer whitespace-nowrap"
                  >
                    <RotateCw className="w-3.5 h-3.5 text-[#00E5FF]" />
                    Rotacionar ({camRotation}°)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTimestampOn((v) => !v)}
                    className={`px-3 py-2 rounded-md border text-xs font-medium cursor-pointer whitespace-nowrap ${
                      timestampOn
                        ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                        : 'border-white/15 bg-[#0B0F17] text-[#94A3B8]'
                    }`}
                  >
                    Data/Hora: {timestampOn ? 'Ativo' : 'Oculto'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSnapshotCount((c) => c + 1)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#FF1E1E]/15 hover:bg-[#FF1E1E]/25 border border-[#FF1E1E]/50 text-xs font-medium text-white cursor-pointer whitespace-nowrap"
                  >
                    <Camera className="w-3.5 h-3.5 text-[#FF1E1E]" />
                    Foto ({snapshotCount})
                  </button>
                </div>
              </div>
            )}

            {current.id === 'equalizer' && (
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="gain-slider" className="text-[#94A3B8] font-medium">
                    Ganho de saída (Pré-amp)
                  </label>
                  <span className="font-mono-tabular text-[#DFFF00] font-semibold">
                    {eqGain}%
                  </span>
                </div>
                <input
                  id="gain-slider"
                  type="range"
                  min={20}
                  max={100}
                  value={eqGain}
                  onChange={(e) => setEqGain(Number(e.target.value))}
                  className="w-full accent-[#DFFF00] cursor-pointer"
                />
              </div>
            )}

            {current.id === 'cockpit' && (
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#94A3B8]">
                <span>Compatível com proporções 16:9 e 21:9</span>
                <span className="font-mono-tabular text-[#00E5FF]">60 FPS</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
