import React, { useEffect, useState } from 'react';
import { Volume2, ShieldCheck, Radio, Gauge } from 'lucide-react';

interface InteractiveCockpitHeroProps {
  onOpenCheckout: () => void;
}

type DriveMode = 'AUTO CRUISE' | 'NORMAL CRUISE' | 'PURSUIT';

interface TelemetryModule {
  id: string;
  label: string;
  tone: 'yellow' | 'cyan' | 'red';
  metric: string;
  speech: string;
}

const DRIVE_MODES: {
  id: DriveMode;
  label: string;
  accent: string;
  speed: number;
  rpm: number;
  speech: string;
}[] = [
  {
    id: 'AUTO CRUISE',
    label: 'Auto Cruise',
    accent: 'cyan',
    speed: 112,
    rpm: 3200,
    speech: 'Modo Auto Cruise ativado. Piloto tático e varredura 360° em operação.',
  },
  {
    id: 'NORMAL CRUISE',
    label: 'Normal Cruise',
    accent: 'yellow',
    speed: 78,
    rpm: 2150,
    speech: 'Modo Normal Cruise ativo. Telemetria estabilizada e assistente de voz pronto.',
  },
  {
    id: 'PURSUIT',
    label: 'Pursuit',
    accent: 'red',
    speed: 248,
    rpm: 6850,
    speech: 'Modo Pursuit engajado. Resposta máxima, scanner frontal e câmeras em alta taxa.',
  },
];

const MODULES: TelemetryModule[] = [
  {
    id: 'AIR',
    label: 'AIR',
    tone: 'yellow',
    metric: 'PRESSÃO CABINE 101.3 kPa',
    speech: 'Sistema de ventilação e fluxo de ar monitorado.',
  },
  {
    id: 'OIL',
    label: 'OIL',
    tone: 'yellow',
    metric: 'OIL PRESS 48 PSI · 91°C',
    speech: 'Pressão e temperatura do óleo dentro dos parâmetros ideais.',
  },
  {
    id: 'P1',
    label: 'P1',
    tone: 'red',
    metric: 'CÂMERA FRONTAL GRAVANDO',
    speech: 'Módulo P1 ativo: gravação frontal com carimbo de data e hora.',
  },
  {
    id: 'P2',
    label: 'P2',
    tone: 'red',
    metric: 'PLAYER USB · EQ K.I.T.T.',
    speech: 'Reprodutor MP3 via pendrive pronto com equalizador de 10 bandas.',
  },
  {
    id: 'S1',
    label: 'S1',
    tone: 'cyan',
    metric: 'SAT COMM SINAL ESTÁVEL',
    speech: 'Comunicação satelital e comandos de voz conectados.',
  },
  {
    id: 'S2',
    label: 'S2',
    tone: 'cyan',
    metric: 'RADAR 360° · ALCANCE 1.5 KM',
    speech: 'Vigilância perimetral de 360 graus varrendo o entorno.',
  },
];

export const InteractiveCockpitHero: React.FC<InteractiveCockpitHeroProps> = ({
  onOpenCheckout,
}) => {
  const [driveMode, setDriveMode] = useState<DriveMode>('PURSUIT');
  const [activeModule, setActiveModule] = useState<string>('S2');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState(
    'Jarvis Evolution pronto. Selecione um modo ou clique em Testar Voz para ver o modulador em ação.'
  );
  const [bars, setBars] = useState<number[]>([5, 9, 6]);
  const [imageError, setImageError] = useState(false);

  const currentMode = DRIVE_MODES.find((m) => m.id === driveMode) ?? DRIVE_MODES[2];

  // Animate 3-column voice modulator bars while speaking
  useEffect(() => {
    if (!isSpeaking) {
      setBars([2, 4, 2]);
      return;
    }

    const interval = window.setInterval(() => {
      setBars([
        Math.floor(Math.random() * 8) + 3,
        Math.floor(Math.random() * 10) + 4,
        Math.floor(Math.random() * 8) + 3,
      ]);
    }, 110);

    const timeout = window.setTimeout(() => {
      setIsSpeaking(false);
    }, 2600);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [isSpeaking]);

  const playKittChirp = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.24);
    } catch {
      // Ignore if audio context blocked
    }
  };

  const triggerVoice = (msg: string) => {
    setVoiceMessage(msg);
    setIsSpeaking(true);
    playKittChirp();
  };

  const handleModeClick = (mode: (typeof DRIVE_MODES)[number]) => {
    setDriveMode(mode.id);
    triggerVoice(mode.speech);
  };

  const handleModuleClick = (mod: TelemetryModule) => {
    setActiveModule(mod.id);
    triggerVoice(mod.speech);
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#05070A] border-b border-white/10"
    >
      {/* Atmospheric subtle backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 72% 35%, rgba(255, 30, 30, 0.18), transparent 45%), radial-gradient(circle at 22% 70%, rgba(0, 229, 255, 0.12), transparent 50%)`,
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#00E5FF] mb-3">
              Simulador Interativo K.I.T.T. com IA em Tempo Real
            </p>

            <h1
              className="font-display font-bold text-white leading-[1.06] tracking-tight text-balance mb-5"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)' }}
            >
              Jarvis Evolution: o cérebro da Supermáquina no seu painel
            </h1>

            <p className="text-[15px] sm:text-base text-[#94A3B8] leading-relaxed mb-7 max-w-xl">
              Transforme qualquer tela, tablet ou central multimídia no icônico cockpit do
              K.I.T.T. com Inteligência Artificial por voz, telemetria visual, câmeras de
              segurança e reprodutor MP3 completo.
            </p>

            <div className="space-y-3">
              <button
                type="button"
                onClick={onOpenCheckout}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-4 text-sm sm:text-base font-bold tracking-wide text-[#05070A] bg-[#DFFF00] hover:bg-[#ebff4d] rounded-lg transition-all duration-150 shadow-[0_0_24px_rgba(223,255,0,0.28)] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFFF00]"
              >
                ATIVAR MEU COCKPIT AGORA — R$ 57,00/ANO
              </button>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#94A3B8]">
                <span>Pagamento único</span>
                <span aria-hidden="true">·</span>
                <span>Acesso imediato</span>
                <span aria-hidden="true">·</span>
                <span>Renovável anualmente</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Cockpit Console */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 rounded-xl bg-[#0B0F17] border border-white/15 overflow-hidden flex flex-col">
              {/* Visual Cockpit Screen Preview */}
              <div className="relative aspect-video w-full bg-[#05070A] overflow-hidden border-b border-white/10">
                {!imageError ? (
                  <img
                    src="/src/assets/images/kitt_cockpit_main_1796919059965.jpg"
                    alt="Painel principal do Jarvis Evolution simulando o cockpit do K.I.T.T. com modulador de voz vermelho, radar 360 graus e velocímetro digital"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B0F17] via-[#111722] to-[#1f090d] p-6 text-center">
                    <Radio className="w-10 h-10 text-[#FF1E1E] mb-2" />
                    <span className="font-display text-lg font-bold text-white">
                      Painel K.I.T.T. — Jarvis Evolution
                    </span>
                  </div>
                )}

                {/* Measured scrim & live interactive HUD overlay strip */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070A] via-[#05070A]/85 to-transparent pt-10 pb-3 px-4 flex flex-wrap items-end justify-between gap-4">
                  {/* Live 3-Column Crimson Voice Modulator */}
                  <div className="flex items-center gap-3">
                    <div
                      className="flex items-end gap-1.5 px-2.5 py-2 rounded-md bg-[#05070A]/90 border border-[#FF1E1E]/40"
                      aria-label="Modulador de voz K.I.T.T."
                    >
                      {bars.map((heightLevel, colIdx) => (
                        <div key={colIdx} className="flex flex-col-reverse gap-[2px] w-2.5">
                          {Array.from({ length: 10 }).map((_, segIdx) => {
                            const active = segIdx < heightLevel;
                            return (
                              <span
                                key={segIdx}
                                className={`h-[3px] w-full rounded-[1px] transition-opacity duration-100 ${
                                  active
                                    ? 'bg-[#FF1E1E] shadow-[0_0_6px_rgba(255,30,30,0.9)] opacity-100'
                                    : 'bg-[#FF1E1E]/15 opacity-60'
                                }`}
                              />
                            );
                          })}
                        </div>
                      ))}
                    </div>

                    <div className="max-w-xs sm:max-w-sm">
                      <p className="font-mono-tabular text-[11px] text-[#00E5FF] tracking-wide">
                        {currentMode.id} · {currentMode.speed} KM/H · {currentMode.rpm} RPM
                      </p>
                      <p className="text-xs text-white/95 line-clamp-2 leading-snug mt-0.5">
                        {voiceMessage}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => triggerVoice(currentMode.speech)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#FF1E1E]/15 hover:bg-[#FF1E1E]/25 border border-[#FF1E1E]/60 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-[#FF1E1E]" />
                    Testar Voz
                  </button>
                </div>
              </div>

              {/* Interactive Tactile Control Deck (K.I.T.T. Style Switch Matrix) */}
              <div className="p-4 bg-[#111722] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#94A3B8]">
                    Simule os modos de condução e módulos do painel:
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {DRIVE_MODES.map((mode) => {
                      const isActive = driveMode === mode.id;
                      const activeStyle =
                        mode.accent === 'cyan'
                          ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF] shadow-[0_0_12px_rgba(0,229,255,0.28)]'
                          : mode.accent === 'yellow'
                          ? 'border-[#DFFF00] bg-[#DFFF00]/15 text-[#DFFF00] shadow-[0_0_12px_rgba(223,255,0,0.25)]'
                          : 'border-[#FF1E1E] bg-[#FF1E1E]/20 text-[#FF1E1E] shadow-[0_0_12px_rgba(255,30,30,0.35)]';

                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => handleModeClick(mode)}
                          className={`px-3 py-1.5 rounded-md text-xs font-display font-bold tracking-wider border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                            isActive
                              ? activeStyle
                              : 'border-white/15 bg-[#0B0F17] text-[#94A3B8] hover:text-white hover:border-white/30'
                          }`}
                        >
                          {mode.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* P1-P4 / AIR / OIL / S1 / S2 Tactical Modules */}
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-1">
                  {MODULES.map((mod) => {
                    const selected = activeModule === mod.id;
                    const ringClass =
                      mod.tone === 'yellow'
                        ? selected
                          ? 'border-[#DFFF00] text-[#DFFF00] bg-[#DFFF00]/12 shadow-[0_0_10px_rgba(223,255,0,0.22)]'
                          : 'border-[#DFFF00]/30 text-[#DFFF00]/80 hover:border-[#DFFF00]'
                        : mod.tone === 'red'
                        ? selected
                          ? 'border-[#FF1E1E] text-[#FF1E1E] bg-[#FF1E1E]/15 shadow-[0_0_10px_rgba(255,30,30,0.28)]'
                          : 'border-[#FF1E1E]/35 text-[#FF1E1E]/85 hover:border-[#FF1E1E]'
                        : selected
                        ? 'border-[#00E5FF] text-[#00E5FF] bg-[#00E5FF]/12 shadow-[0_0_10px_rgba(0,229,255,0.25)]'
                        : 'border-[#00E5FF]/30 text-[#00E5FF]/80 hover:border-[#00E5FF]';

                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => handleModuleClick(mod)}
                        className={`py-2 px-2 rounded-md border bg-[#05070A] font-display font-bold text-xs tracking-wider transition-all duration-150 cursor-pointer whitespace-nowrap ${ringClass}`}
                      >
                        {mod.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-1 text-xs text-[#94A3B8] border-t border-white/10">
                  <span className="font-mono-tabular truncate">
                    {MODULES.find((m) => m.id === activeModule)?.metric}
                  </span>
                  <span className="font-mono-tabular text-white/80 whitespace-nowrap shrink-0">
                    FUEL 82% · ALT 410M
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Capability Strip Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="flex items-center gap-2 text-[#FF1E1E] text-xs font-semibold uppercase tracking-wider mb-1">
              <Radio className="w-4 h-4" />
              <span>Modulador K.I.T.T.</span>
            </div>
            <p className="font-display text-lg font-bold text-white">3 Modos de Condução</p>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Auto Cruise, Normal Cruise e Pursuit com radar 360°.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 text-[#00E5FF] text-xs font-semibold uppercase tracking-wider mb-1">
              <Volume2 className="w-4 h-4" />
              <span>Assistente de Voz</span>
            </div>
            <p className="font-display text-lg font-bold text-white">IA em Tempo Real</p>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Falas, saudações e perfis de voz personalizáveis.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 text-[#DFFF00] text-xs font-semibold uppercase tracking-wider mb-1">
              <Gauge className="w-4 h-4" />
              <span>Monitoramento USB</span>
            </div>
            <p className="font-display text-lg font-bold text-white">Câmeras e Gravação</p>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Fotos instantâneas e vídeo com data e hora.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 text-[#00E5FF] text-xs font-semibold uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Áudio Automotivo</span>
            </div>
            <p className="font-display text-lg font-bold text-white">Equalizador 10 Bandas</p>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Leitura direta de MP3 no Pen Drive com presets.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
