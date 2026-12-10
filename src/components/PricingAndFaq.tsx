import React, { useState } from 'react';
import { Check, ShieldCheck, ChevronDown, MonitorSmartphone } from 'lucide-react';

interface PricingAndFaqProps {
  onOpenCheckout: () => void;
}

const BENEFITS = [
  'Simulador completo do Painel K.I.T.T. / Jarvis Evolution',
  'Assistente de Voz IA com mensagens 100% personalizáveis',
  'Suporte a múltiplas câmeras com gravação de vídeo e captura de fotos',
  'Player MP3 para Pen Drive com Equalizador Gráfico completo',
  'Atualizações inclusas durante todo o período de 12 meses',
  'Sem mensalidades surpresa',
];

const FAQS = [
  {
    q: 'Como funciona o pagamento de R$ 57,00?',
    a: 'Você faz um pagamento único de R$ 57,00 e libera acesso total ao sistema por 1 ano inteiro, sem cobranças mensais. Ao final de 12 meses, você pode renovar anualmente pelo mesmo plano.',
  },
  {
    q: 'Posso usar minhas próprias músicas e câmeras?',
    a: 'Sim! O sistema reconhece arquivos MP3 diretamente de pastas/pendrives USB e se conecta às câmeras disponíveis no seu dispositivo para gravar vídeos e tirar fotos.',
  },
  {
    q: 'É possível personalizar as falas e vozes?',
    a: 'Sim, você pode interagir por voz ou texto, selecionar diferentes vozes e personalizar mensagens e comandos do assistente.',
  },
  {
    q: 'Em quais telas e dispositivos posso instalar?',
    a: 'O Jarvis Evolution adapta-se automaticamente a monitores widescreen de desktop/notebook, tablets e centrais multimídia automotivas compatíveis.',
  },
];

export const PricingAndFaq: React.FC<PricingAndFaqProps> = ({ onOpenCheckout }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [backdropError, setBackdropError] = useState(false);

  return (
    <>
      {/* Pricing Section */}
      <section id="licenca" className="bg-[#05070A] py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Context & Visual Automotive Proof */}
            <div className="lg:col-span-6 flex flex-col justify-between rounded-xl bg-[#111722] border border-white/10 overflow-hidden">
              <div className="relative aspect-video bg-[#05070A] overflow-hidden border-b border-white/10">
                {!backdropError ? (
                  <img
                    src="/src/assets/images/hero_automotive_interior_1796919060505.jpg"
                    alt="Interior de automóvel equipado com tela central rodando o painel Jarvis Evolution"
                    referrerPolicy="no-referrer"
                    onError={() => setBackdropError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#05070A]">
                    <MonitorSmartphone className="w-10 h-10 text-[#00E5FF]" />
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#00E5FF] mb-2">
                    Licença Oficial Jarvis Evolution
                  </p>
                  <h2
                    className="font-display font-bold text-white leading-tight text-balance"
                    style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
                  >
                    Transforme seu painel hoje sem assinaturas mensais
                  </h2>
                </div>

                <p className="text-[15px] text-[#94A3B8] leading-relaxed">
                  Tenha o pacote completo com simulador K.I.T.T., IA por voz personalizável,
                  câmeras com gravação e player MP3 USB em uma licença anual transparente.
                </p>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#94A3B8]">
                  <span className="inline-flex items-center gap-1.5 text-white font-medium">
                    <ShieldCheck className="w-4 h-4 text-[#DFFF00]" />
                    Garantia incondicional de 7 dias
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Liberação imediata após confirmação</span>
                </div>
              </div>
            </div>

            {/* Right Pricing Conversion Card */}
            <div className="lg:col-span-6 rounded-xl bg-[#111722] border border-[#DFFF00]/40 p-6 sm:p-8 flex flex-col justify-between shadow-[0_0_40px_rgba(223,255,0,0.06)]">
              <div>
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/10">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Acesso Completo Anual
                    </h3>
                    <p className="text-sm text-[#94A3B8] mt-1">
                      Pagamento único (renovável anualmente)
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-display font-mono-tabular text-4xl sm:text-5xl font-bold text-[#DFFF00]">
                      R$ 57,00
                    </span>
                    <span className="block text-xs text-[#94A3B8] mt-0.5">por 12 meses</span>
                  </div>
                </div>

                <ul className="py-6 space-y-3.5">
                  {BENEFITS.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-[15px] text-white/95">
                      <Check className="w-5 h-5 text-[#DFFF00] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <button
                  type="button"
                  onClick={onOpenCheckout}
                  className="w-full inline-flex items-center justify-center px-6 py-4 text-sm sm:text-base font-bold tracking-wide text-[#05070A] bg-[#DFFF00] hover:bg-[#ebff4d] rounded-lg transition-all duration-150 shadow-[0_0_24px_rgba(223,255,0,0.28)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFFF00]"
                >
                  GARANTIR MINHA LICENÇA POR R$ 57,00
                </button>

                <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-[#94A3B8] text-center">
                  <span>PIX ou Cartão</span>
                  <span aria-hidden="true">·</span>
                  <span>Suporte incluído</span>
                  <span aria-hidden="true">·</span>
                  <span>Atualizações 12 meses</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="duvidas" className="bg-[#0B0F17] py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#FF1E1E] mb-2">
              Esclarecimentos
            </p>
            <h2
              className="font-display font-bold text-white leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              Perguntas frequentes
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF]"
                  >
                    <span className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-[#00E5FF] transition-colors">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#94A3B8] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#00E5FF]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-[15px] text-[#94A3B8] leading-relaxed pr-8">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
