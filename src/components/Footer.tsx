import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, Share2, ShieldCheck } from 'lucide-react';
import { LegalConsentState, LegalModal, LegalTab } from './LegalModal';

interface FooterProps {
  showStickyBar: boolean;
  onOpenCheckout: () => void;
}

const SHARE_URL = 'https://www.jarvisevolution.com.br/acessokit';
const SHARE_TEXT = 'Conheça o Jarvis Evolution — O cérebro da Supermáquina (K.I.T.T.) no seu painel!';
const CONSENT_STORAGE_KEY = 'jarvis_legal_consent_v1';

const WhatsAppLogo: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.26-1.38a9.87 9.87 0 0 0 4.78 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2Zm5.77 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.83-4.2-4.97-4.4-.15-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.33.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12.99 2.07 1.3 2.36 1.45.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
  </svg>
);

const InstagramLogo: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.65 1.45a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
  </svg>
);

const FacebookLogo: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14A22.7 22.7 0 0 0 14.32 4c-2.45 0-4.12 1.5-4.12 4.24v2.36H7.44v3.2h2.76V22h3.3Z" />
  </svg>
);

const TikTokLogo: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.6 2.6 0 0 1 3.4-2.47V9.68a5.7 5.7 0 0 0-.81-.06A5.68 5.68 0 0 0 4.18 15.3a5.68 5.68 0 0 0 5.68 5.69 5.68 5.68 0 0 0 5.68-5.68V9.01a7.35 7.35 0 0 0 4.28 1.37V7.3a4.28 4.28 0 0 1-3.22-1.48Z" />
  </svg>
);

const XLogo: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const SOCIAL_LINKS = [
  {
    name: 'WhatsApp',
    href: `https://wa.me/?text=${encodeURIComponent(`${SHARE_TEXT} ${SHARE_URL}`)}`,
    needsCopy: false,
    accentHover: 'hover:border-[#25D366]/70 hover:text-[#25D366]',
    Logo: WhatsAppLogo,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/',
    needsCopy: true,
    accentHover: 'hover:border-[#E4405F]/70 hover:text-[#E4405F]',
    Logo: InstagramLogo,
  },
  {
    name: 'Facebook',
    href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SHARE_URL)}`,
    needsCopy: false,
    accentHover: 'hover:border-[#1877F2]/70 hover:text-[#1877F2]',
    Logo: FacebookLogo,
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/',
    needsCopy: true,
    accentHover: 'hover:border-[#00E5FF]/70 hover:text-[#00E5FF]',
    Logo: TikTokLogo,
  },
  {
    name: 'X',
    href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(SHARE_URL)}&text=${encodeURIComponent(SHARE_TEXT)}`,
    needsCopy: false,
    accentHover: 'hover:border-white/60 hover:text-white',
    Logo: XLogo,
  },
];

export const Footer: React.FC<FooterProps> = ({ showStickyBar, onOpenCheckout }) => {
  const [copiedNotice, setCopiedNotice] = useState<string | null>(null);
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTab>('privacidade');
  const [consent, setConsent] = useState<LegalConsentState>({
    accepted: false,
    preferencesCookies: false,
    acceptedAt: null,
  });

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as LegalConsentState;
        if (typeof parsed.accepted === 'boolean') {
          setConsent(parsed);
        }
      }
    } catch {
      // Ignore storage access issues
    }
  }, []);

  const persistConsent = (next: LegalConsentState) => {
    setConsent(next);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage access issues
    }
  };

  const handleAcceptAll = () => {
    persistConsent({
      accepted: true,
      preferencesCookies: true,
      acceptedAt: new Date().toLocaleDateString('pt-BR'),
    });
  };

  const handleSaveEssentialOnly = () => {
    persistConsent({
      accepted: true,
      preferencesCookies: false,
      acceptedAt: new Date().toLocaleDateString('pt-BR'),
    });
  };

  const handleRevokeConsent = () => {
    persistConsent({
      accepted: false,
      preferencesCookies: false,
      acceptedAt: null,
    });
  };

  const openLegal = (tab: LegalTab) => {
    setLegalTab(tab);
    setLegalModalOpen(true);
  };

  const copyReferralLink = async (label: string) => {
    try {
      await navigator.clipboard.writeText(SHARE_URL);
      setCopiedNotice(label);
      window.setTimeout(() => setCopiedNotice(null), 2500);
    } catch {
      // Ignore if clipboard permission denied
    }
  };

  return (
    <>
      <footer className="bg-[#05070A] py-10 pb-20 sm:pb-16">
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

        {/* Social Share Bar */}
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-7 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] mr-1">
              <Share2 className="w-3.5 h-3.5 text-[#00E5FF]" />
              Compartilhar indicação:
            </span>
            {SOCIAL_LINKS.map(({ name, href, needsCopy, accentHover, Logo }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (needsCopy) {
                    void copyReferralLink(
                      `Link copiado para colar no ${name}: ${SHARE_URL}`
                    );
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0B0F17] hover:bg-[#111722] border border-white/15 text-xs font-medium text-white/90 transition-colors whitespace-nowrap shrink-0 ${accentHover}`}
              >
                <Logo className="w-3.5 h-3.5 shrink-0" />
                <span>{name}</span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs">
            {copiedNotice ? (
              <span className="inline-flex items-center gap-1.5 text-[#DFFF00]">
                <Check className="w-3.5 h-3.5 shrink-0" />
                {copiedNotice}
              </span>
            ) : (
              <button
                type="button"
                onClick={() => void copyReferralLink(`Link copiado: ${SHARE_URL}`)}
                className="inline-flex items-center gap-1.5 text-[#94A3B8] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <Copy className="w-3.5 h-3.5 text-[#00E5FF]" />
                <span className="font-mono-tabular">jarvisevolution.com.br/acessokit</span>
              </button>
            )}
          </div>
        </div>

        {/* LGPD Legal Links, SAC Contact & Consent Acceptance */}
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-6 pt-6 border-t border-white/10 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
              <button
                type="button"
                onClick={() => openLegal('privacidade')}
                className="text-[#94A3B8] hover:text-white underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
              >
                Política de Privacidade (LGPD)
              </button>
              <button
                type="button"
                onClick={() => openLegal('termos')}
                className="text-[#94A3B8] hover:text-white underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
              >
                Termos de Uso
              </button>
              <button
                type="button"
                onClick={() => openLegal('cookies')}
                className="text-[#94A3B8] hover:text-white underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
              >
                Política de Cookies
              </button>
              <a
                href="mailto:sac@jarvisevolution.com.br"
                className="inline-flex items-center gap-1.5 text-[#00E5FF] hover:text-white transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>sac@jarvisevolution.com.br/kitgeral</span>
              </a>
            </div>

            {/* Inline LGPD / Cookies Consent Control */}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              {consent.accepted ? (
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[#DFFF00]">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      Termos, Privacidade (LGPD) e Cookies aceitos
                      {consent.acceptedAt ? ` (${consent.acceptedAt})` : ''}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => openLegal('cookies')}
                    className="text-[#94A3B8] hover:text-white underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    Gerenciar aceite
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#00E5FF] shrink-0" />
                    <span>Aceite de Privacidade (LGPD), Termos e Cookies:</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="px-3 py-1.5 rounded-md bg-[#00E5FF]/15 hover:bg-[#00E5FF]/25 border border-[#00E5FF]/60 text-[#00E5FF] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Aceitar tudo
                  </button>
                  <button
                    type="button"
                    onClick={() => openLegal('privacidade')}
                    className="px-3 py-1.5 rounded-md bg-[#0B0F17] hover:bg-[#111722] border border-white/15 text-[#94A3B8] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Ler e configurar
                  </button>
                </div>
              )}
            </div>
          </div>

          <p className="text-[11px] text-[#94A3B8]/80 leading-relaxed">
            Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), Marco Civil
            da Internet (Lei nº 12.965/2014) e Código de Defesa do Consumidor (Lei nº 8.078/1990).
            Atendimento ao titular de dados e suporte oficial:{' '}
            <a
              href="mailto:sac@jarvisevolution.com.br"
              className="text-white/90 hover:text-[#00E5FF] underline underline-offset-2"
            >
              sac@jarvisevolution.com.br/kitgeral
            </a>
            .
          </p>
        </div>

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#94A3B8]">
          <span>© {new Date().getFullYear()} Jarvis Evolution. Todos os direitos reservados.</span>
          <span>Licença anual única · R$ 57,00/ano</span>
        </div>
      </footer>

      {/* Compact scroll-triggered quick activation & social share fixed bar (height <= 54px) */}
      {showStickyBar && (
        <div className="fixed inset-x-0 bottom-0 z-30 bg-[#0B0F17]/95 backdrop-blur-md border-t border-white/15">
          <div className="max-w-[1200px] mx-auto px-3 sm:px-4 py-2 flex items-center justify-between gap-2 sm:gap-4">
            <div className="hidden md:block min-w-0">
              <p className="font-display text-sm font-bold text-white truncate">
                Jarvis Evolution — Licença Anual
              </p>
              <p className="text-[11px] text-[#94A3B8] truncate">
                Pagamento único R$ 57,00 · Acesso imediato
              </p>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="hidden sm:inline text-[11px] font-medium text-[#94A3B8] mr-1 whitespace-nowrap">
                Indicar:
              </span>
              {SOCIAL_LINKS.map(({ name, href, needsCopy, accentHover, Logo }) => (
                <a
                  key={`sticky-${name}`}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Compartilhar no ${name}`}
                  title={`Compartilhar no ${name} (${SHARE_URL})`}
                  onClick={() => {
                    if (needsCopy) {
                      void copyReferralLink(
                        `Link copiado para colar no ${name}: ${SHARE_URL}`
                      );
                    }
                  }}
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#05070A] hover:bg-[#111722] border border-white/15 text-white/85 transition-colors shrink-0 ${accentHover}`}
                >
                  <Logo className="w-4 h-4" />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenCheckout}
              className="px-3.5 sm:px-4 py-2 rounded-md bg-[#DFFF00] hover:bg-[#ebff4d] text-[#05070A] text-xs font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ativar R$ 57,00
            </button>
          </div>
        </div>
      )}

      <LegalModal
        open={legalModalOpen}
        initialTab={legalTab}
        consent={consent}
        onAcceptAll={handleAcceptAll}
        onSaveEssentialOnly={handleSaveEssentialOnly}
        onRevokeConsent={handleRevokeConsent}
        onClose={() => setLegalModalOpen(false)}
      />
    </>
  );
};
