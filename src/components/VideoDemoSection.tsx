import React, { useRef, useState } from 'react';
import { Play, Volume2 } from 'lucide-react';

interface VideoDemoSectionProps {
  onOpenCheckout: () => void;
}

interface VideoChapter {
  time: number;
  labelTime: string;
  title: string;
  detail: string;
}

const CHAPTERS: VideoChapter[] = [
  {
    time: 25,
    labelTime: '00:25',
    title: 'Comando de voz e câmera frontal ao vivo',
    detail: 'Ativação da câmera do dispositivo diretamente por voz no painel.',
  },
  {
    time: 64,
    labelTime: '01:04',
    title: 'Gravação de vídeo com carimbo de data/hora',
    detail: 'Registro de clipe de 12 segundos salvo automaticamente na galeria privada.',
  },
  {
    time: 100,
    labelTime: '01:40',
    title: 'Módulos de voz personalizados do K.I.T.T.',
    detail: 'Falas exclusivas (Segurança, Limpeza, Chuva, Posto) com modulador pulsante.',
  },
  {
    time: 189,
    labelTime: '03:09',
    title: 'Player MP3 via pendrive e galeria de mídias',
    detail: 'Seleção de pastas MP3 USB e reprodução dos vídeos e fotos gravados.',
  },
  {
    time: 222,
    labelTime: '03:42',
    title: 'Modo Auto Cruise e trilha tema clássica',
    detail: 'Telemetria de velocidade, RPM, radar e tema sonoro integrados.',
  },
  {
    time: 260,
    labelTime: '04:20',
    title: 'Modo Pursuit e Turbo Boost P1',
    detail: 'Resposta de alta performance com pressão de descarga e painel em alerta.',
  },
];

export const VideoDemoSection: React.FC<VideoDemoSectionProps> = ({ onOpenCheckout }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [currentTime, setCurrentTime] = useState(0);

  const handleJumpTo = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = seconds;
    void video.play();
  };

  const activeChapterIndex = CHAPTERS.reduce((acc, ch, idx) => {
    return currentTime >= ch.time ? idx : acc;
  }, 0);

  return (
    <section
      id="demonstracao"
      className="bg-[#05070A] py-16 lg:py-24 border-b border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Portrait Video Viewport */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[340px] rounded-xl bg-[#0B0F17] border border-white/15 overflow-hidden shadow-[0_0_40px_rgba(255,30,30,0.1)]">
              <div className="px-4 py-2.5 bg-[#111722] border-b border-white/10 flex items-center justify-between text-xs">
                <span className="font-display font-bold tracking-wider text-white">
                  DEMONSTRAÇÃO REAL
                </span>
                <span className="font-mono-tabular text-[#00E5FF]">04:42</span>
              </div>

              <div className="relative bg-black aspect-[9/16]">
                <video
                  ref={videoRef}
                  src="/assets/aistudio/kiteditadogeral_7a0d020f.mp4"
                  controls
                  playsInline
                  preload="metadata"
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  className="w-full h-full object-contain"
                >
                  Seu navegador não suporta a reprodução de vídeo HTML5.
                </video>
              </div>
            </div>
          </div>

          {/* Right Narrative + Interactive Chapter Selector */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#FF1E1E] mb-2">
                Sistema em Funcionamento
              </p>
              <h2
                className="font-display font-bold text-white leading-tight text-balance"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
              >
                Veja o painel operando na prática em tempo real
              </h2>
              <p className="text-[15px] text-[#94A3B8] mt-3 leading-relaxed max-w-2xl">
                Assista ao vídeo real do sistema rodando em tela móvel: comandos de voz, abertura
                e gravação de câmera, módulos de áudio personalizados, player MP3 USB e modos
                Auto Cruise e Pursuit com Turbo Boost.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs text-[#94A3B8] pb-1">
                <span className="font-medium">Clique em qualquer momento para ir direto ao recurso:</span>
                <span className="inline-flex items-center gap-1.5 text-[#00E5FF]">
                  <Volume2 className="w-3.5 h-3.5" />
                  Áudio real no vídeo
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CHAPTERS.map((chapter, idx) => {
                  const isActive = currentTime > 0 && activeChapterIndex === idx;
                  return (
                    <button
                      key={chapter.time}
                      type="button"
                      onClick={() => handleJumpTo(chapter.time)}
                      className={`text-left p-3.5 rounded-lg border transition-all duration-150 cursor-pointer flex items-start gap-3 ${
                        isActive
                          ? 'bg-[#111722] border-[#00E5FF] shadow-[0_0_16px_rgba(0,229,255,0.16)]'
                          : 'bg-[#0B0F17] border-white/10 hover:border-white/25 hover:bg-[#111722]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1 font-mono-tabular text-xs font-bold text-[#DFFF00] shrink-0 mt-0.5">
                        <Play className="w-3 h-3 fill-current" />
                        {chapter.labelTime}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white leading-snug">
                          {chapter.title}
                        </p>
                        <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                          {chapter.detail}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenCheckout}
                className="inline-flex items-center justify-center px-5 py-3 text-xs sm:text-sm font-bold tracking-wide text-[#05070A] bg-[#DFFF00] hover:bg-[#ebff4d] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                ATIVAR MEU COCKPIT — R$ 57,00/ANO
              </button>
              <span className="text-xs text-[#94A3B8]">
                Acesso imediato · Compatível com celular, tablet, PC e multimídia
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
