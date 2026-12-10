import React, { useState } from 'react';
import { Camera, Disc3, Mic, Radio, Play } from 'lucide-react';

const EQ_PRESETS: Record<string, number[]> = {
  'K.I.T.T.': [78, 86, 68, 52, 60, 74, 82, 90, 76, 65],
  'Graves+': [95, 92, 84, 62, 50, 48, 54, 58, 60, 55],
  Rock: [82, 74, 58, 46, 56, 72, 84, 88, 80, 72],
  'Palco/Eco': [66, 70, 76, 82, 85, 78, 72, 80, 86, 78],
  Flat: [55, 55, 55, 55, 55, 55, 55, 55, 55, 55],
};

const EQ_LABELS = ['31Hz', '62Hz', '125Hz', '250Hz', '500Hz', '1kHz', '2kHz', '4kHz', '8kHz', '16kHz'];

const VOICE_PROFILES = [
  { id: 'kitt', label: 'Clássico K.I.T.T.', greeting: 'Olá, piloto. Todos os sistemas da Supermáquina estão prontos.' },
  { id: 'jarvis', label: 'Tático Jarvis', greeting: 'Bom dia. Telemetria ativa, câmeras online e rota livre.' },
  { id: 'copilot', label: 'Copiloto Direto', greeting: 'Painel inicializado. Selecione sua playlist USB ou câmera.' },
];

export const FeaturesShowcase: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<string>('K.I.T.T.');
  const [hoveredBand, setHoveredBand] = useState<number | null>(null);
  const [selectedVoice, setSelectedVoice] = useState(VOICE_PROFILES[0]);
  const [customGreeting, setCustomGreeting] = useState(VOICE_PROFILES[0].greeting);
  const [previewActive, setPreviewActive] = useState(false);

  const bands = EQ_PRESETS[selectedPreset];

  const handleVoiceSelect = (profile: (typeof VOICE_PROFILES)[number]) => {
    setSelectedVoice(profile);
    setCustomGreeting(profile.greeting);
    setPreviewActive(true);
    window.setTimeout(() => setPreviewActive(false), 1800);
  };

  return (
    <section id="recursos" className="bg-[#0B0F17] py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#DFFF00] mb-2">
            Arquitetura Modular
          </p>
          <h2
            className="font-display font-bold text-white leading-tight text-balance"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            Tecnologia tática e entretenimento em um único sistema
          </h2>
          <p className="text-[15px] text-[#94A3B8] mt-3 leading-relaxed">
            Cada módulo foi desenhado para operar com resposta imediata em telas widescreen,
            tablets e centrais multimídia automotivas.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 01 — Wide Feature */}
          <article className="lg:col-span-7 rounded-xl bg-[#111722] border border-white/10 overflow-hidden flex flex-col">
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-3">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    01. Simulação autêntica do painel K.I.T.T.
                  </h3>
                  <Radio className="w-5 h-5 text-[#FF1E1E] shrink-0" />
                </div>
                <p className="text-[15px] text-[#94A3B8] leading-relaxed mb-5">
                  Interface inspirada na Supermáquina com modulador de voz dinâmico, barra de
                  vigilância 360°, modos de condução (Auto Cruise, Normal Cruise, Pursuit) e
                  indicadores de telemetria (ALT, OIL PRESS, SAT COMM, FUEL, RADAR).
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono-tabular text-[#00E5FF] mb-6">
                  <span>ALT</span>
                  <span aria-hidden="true">·</span>
                  <span>OIL PRESS</span>
                  <span aria-hidden="true">·</span>
                  <span>SAT COMM</span>
                  <span aria-hidden="true">·</span>
                  <span>FUEL</span>
                  <span aria-hidden="true">·</span>
                  <span>RADAR 360°</span>
                </div>
              </div>

              <div className="rounded-lg overflow-hidden border border-white/10 aspect-video bg-[#05070A]">
                <img
                  src="/src/assets/images/kitt_cockpit_main_1796919059965.jpg"
                  alt="Simulação do painel K.I.T.T. com radar 360 graus, modulador de voz e velocímetro"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </article>

          {/* Card 02 — Interactive AI & Custom Voice Messages */}
          <article className="lg:col-span-5 rounded-xl bg-[#111722] border border-white/10 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-3">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  02. Inteligência Artificial e falas personalizadas
                </h3>
                <Mic className="w-5 h-5 text-[#00E5FF] shrink-0" />
              </div>
              <p className="text-[15px] text-[#94A3B8] leading-relaxed mb-6">
                Núcleo de IA ativo em tempo real. Converse por voz ou texto, personalize respostas,
                configure saudações exclusivas e escolha diferentes perfis de vozes para o seu
                assistente.
              </p>

              {/* Interactive Greeting Tester */}
              <div className="rounded-lg bg-[#05070A] border border-white/10 p-4 space-y-3">
                <span className="block text-xs font-medium text-[#94A3B8]">
                  Teste perfis de voz e saudações:
                </span>

                <div className="flex flex-wrap gap-2">
                  {VOICE_PROFILES.map((profile) => {
                    const active = selectedVoice.id === profile.id;
                    return (
                      <button
                        key={profile.id}
                        type="button"
                        onClick={() => handleVoiceSelect(profile)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                            : 'border-white/15 bg-[#0B0F17] text-[#94A3B8] hover:text-white'
                        }`}
                      >
                        {profile.label}
                      </button>
                    );
                  })}
                </div>

                <div>
                  <label htmlFor="greeting-input" className="sr-only">
                    Saudação personalizada
                  </label>
                  <input
                    id="greeting-input"
                    type="text"
                    value={customGreeting}
                    onChange={(e) => setCustomGreeting(e.target.value)}
                    className="w-full px-3 py-2 rounded-md bg-[#0B0F17] border border-white/15 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                    placeholder="Digite uma saudação exclusiva..."
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-xs font-mono-tabular text-[#00E5FF]">
                    {previewActive ? 'Reproduzindo resposta...' : 'Pronto para comando'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewActive(true);
                      window.setTimeout(() => setPreviewActive(false), 1800);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#00E5FF]/15 hover:bg-[#00E5FF]/25 border border-[#00E5FF]/50 text-[#00E5FF] text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3 h-3" />
                    Simular Saudação
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-[#94A3B8]">
              <span>Ativação por voz ou texto · Perfis configuráveis em segundos</span>
            </div>
          </article>

          {/* Card 03 — Security Cameras & Recording */}
          <article className="lg:col-span-5 rounded-xl bg-[#111722] border border-white/10 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-3">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  03. Câmeras, vídeo e captura de fotos
                </h3>
                <Camera className="w-5 h-5 text-[#FF1E1E] shrink-0" />
              </div>
              <p className="text-[15px] text-[#94A3B8] leading-relaxed mb-5">
                Conecte webcams ou câmeras USB/integradas para monitoramento ao vivo. Tire fotos
                instantâneas, grave vídeos com carimbo de data/hora, rotacione a imagem e gerencie
                tudo pelo arquivo integrado.
              </p>
            </div>

            <div className="rounded-lg overflow-hidden border border-white/10 aspect-video bg-[#05070A]">
              <img
                src="/src/assets/images/kitt_camera_surveillance_1796919060236.jpg"
                alt="Central de câmeras e gravação com feed ao vivo, carimbo de data e hora e controle de rotação"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </article>

          {/* Card 04 — Interactive 10-Band USB MP3 Equalizer */}
          <article className="lg:col-span-7 rounded-xl bg-[#111722] border border-white/10 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-3">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  04. Player MP3 via pendrive com equalizador de 10 bandas
                </h3>
                <Disc3 className="w-5 h-5 text-[#DFFF00] shrink-0" />
              </div>
              <p className="text-[15px] text-[#94A3B8] leading-relaxed mb-5">
                Leia pastas e músicas direto do seu Pen Drive USB. Ajuste o som com equalizador
                gráfico profissional (Graves, Agudos, Eco, Ganho) e presets prontos como Flat,
                Graves+, K.I.T.T., Rock e Palco/Eco.
              </p>

              {/* Preset Buttons */}
              <div className="flex flex-wrap items-center gap-2 mb-5">
                {Object.keys(EQ_PRESETS).map((preset) => {
                  const active = selectedPreset === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setSelectedPreset(preset)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-[#DFFF00] bg-[#DFFF00]/15 text-[#DFFF00] shadow-[0_0_12px_rgba(223,255,0,0.2)]'
                          : 'border-white/15 bg-[#0B0F17] text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>

              {/* Interactive Reactive Spectrum Bars */}
              <div className="rounded-lg bg-[#05070A] border border-white/10 p-4">
                <div className="grid grid-cols-10 gap-2 sm:gap-3 h-36 items-end">
                  {bands.map((val, idx) => {
                    const isHovered = hoveredBand === idx;
                    const displayHeight = isHovered ? Math.min(100, val + 14) : val;

                    return (
                      <div
                        key={EQ_LABELS[idx]}
                        onMouseEnter={() => setHoveredBand(idx)}
                        onMouseLeave={() => setHoveredBand(null)}
                        className="h-full flex flex-col items-center justify-end gap-1.5 cursor-pointer group"
                      >
                        <div className="w-full flex-1 flex items-end bg-[#0B0F17] rounded-sm overflow-hidden p-[2px]">
                          <div
                            className="w-full rounded-[2px] transition-all duration-200"
                            style={{
                              height: `${displayHeight}%`,
                              background:
                                'linear-gradient(180deg, #FF1E1E 0%, #DFFF00 45%, #00E5FF 100%)',
                              opacity: isHovered ? 1 : 0.88,
                            }}
                          />
                        </div>
                        <span className="font-mono-tabular text-[10px] text-[#94A3B8] group-hover:text-white">
                          {EQ_LABELS[idx]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
