import React from 'react';

interface FooterProps {
  showStickyBar: boolean;
  onOpenCheckout: () => void;
}

export const Footer: React.FC<FooterProps> = ({ showStickyBar, onOpenCheckout }) => {
  return (
    <>
      <footer className="bg-[#05070A] py-10 pb-20 sm:pb-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="font-display text-lg font-bold tracking-wider text-white">
              JARVIS EVOLUTION
            </span>
            <p className="text-xs text-[#94A3B8] mt-1">
              Simulador K.I.T.T. Cockpit · Assistente de Voz IA · Câmeras USB · Equalizador 10 Bandas
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#94A3B8]">
            <a href="#recursos" className="hover:text-white transition-colors">
              Recursos
            </a>
            <a href="#demonstracao" className="hover:text-white transition-colors">
              Demonstração
            </a>
            <a href="#interface" className="hover:text-white transition-colors">
              Interface
            </a>
            <a href="#licenca" className="hover:text-white transition-colors">
              Licença Anual
            </a>
            <a href="#duvidas" className="hover:text-white transition-colors">
              Dúvidas
            </a>
          </div>
        </div>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#94A3B8]">
          <span>© {new Date().getFullYear()} Jarvis Evolution. Todos os direitos reservados.</span>
          <span>Licença anual única · R$ 57,00/ano</span>
        </div>
      </footer>

      {/* Compact scroll-triggered quick activation bar (height <= 52px, within mobile sticky cap) */}
      {showStickyBar && (
        <div className="fixed inset-x-0 bottom-0 z-30 bg-[#0B0F17]/95 backdrop-blur-md border-t border-white/15">
          <div className="max-w-[1200px] mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-white truncate">
                Jarvis Evolution — Licença Anual
              </p>
              <p className="text-[11px] text-[#94A3B8] truncate">
                Pagamento único R$ 57,00 · Acesso imediato
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenCheckout}
              className="px-4 py-2 rounded-md bg-[#DFFF00] hover:bg-[#ebff4d] text-[#05070A] text-xs font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ativar R$ 57,00
            </button>
          </div>
        </div>
      )}
    </>
  );
};
