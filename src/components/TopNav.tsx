import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { KittScannerBar } from './KittScannerBar';

interface TopNavProps {
  onOpenCheckout: () => void;
}

const NAV_LINKS = [
  { label: 'Recursos', href: '#recursos' },
  { label: 'Demonstração', href: '#demonstracao' },
  { label: 'Interface', href: '#interface' },
  { label: 'Licença', href: '#licenca' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export const TopNav: React.FC<TopNavProps> = ({ onOpenCheckout }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#05070A]/90 backdrop-blur-md border-b border-white/10">
      <KittScannerBar />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
        <a
          href="#hero"
          className="font-display text-xl sm:text-2xl font-bold tracking-wider text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF]"
        >
          JARVIS EVOLUTION
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#94A3B8]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#00E5FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCheckout}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-[#05070A] bg-[#DFFF00] hover:bg-[#ebff4d] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_0_16px_rgba(223,255,0,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFFF00]"
          >
            Ativar Licença
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/15 text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#0B0F17] border-b border-white/10 px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-white/5 rounded-md transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenCheckout();
            }}
            className="w-full mt-2 px-4 py-3 text-sm font-semibold text-[#05070A] bg-[#DFFF00] hover:bg-[#ebff4d] rounded-md transition-colors cursor-pointer"
          >
            Ativar Licença — R$ 57,00/ano
          </button>
        </div>
      )}
    </header>
  );
};
