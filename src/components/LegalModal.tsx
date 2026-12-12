import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2 } from 'lucide-react';

export type LegalTab = 'privacidade' | 'termos' | 'cookies';

export interface LegalConsentState {
  accepted: boolean;
  preferencesCookies: boolean;
  acceptedAt: string | null;
}

interface LegalModalProps {
  open: boolean;
  initialTab: LegalTab;
  consent: LegalConsentState;
  onAcceptAll: () => void;
  onSaveEssentialOnly: () => void;
  onRevokeConsent: () => void;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  open,
  initialTab,
  consent,
  onAcceptAll,
  onSaveEssentialOnly,
  onRevokeConsent,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);

  React.useEffect(() => {
    if (open) {
      setActiveTab(initialTab);
    }
  }, [open, initialTab]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-2xl max-h-[88vh] rounded-xl bg-[#111722] border border-white/15 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00E5FF] mb-1">
              Conformidade Legal · LGPD, CDC e Marco Civil
            </p>
            <h3 id="legal-modal-title" className="font-display text-2xl font-bold text-white">
              Privacidade, Termos de Uso e Cookies
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar documentos legais"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#94A3B8] hover:text-white hover:bg-white/5 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Documentos legais"
          className="px-6 pt-3 pb-3 border-b border-white/10 flex flex-wrap gap-2 bg-[#0B0F17]"
        >
          {[
            { id: 'privacidade' as const, label: 'Política de Privacidade (LGPD)' },
            { id: 'termos' as const, label: 'Termos de Uso' },
            { id: 'cookies' as const, label: 'Cookies e Preferências' },
          ].map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={selected}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  selected
                    ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                    : 'border-white/10 bg-[#111722] text-[#94A3B8] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Legal Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-sm text-[#94A3B8] leading-relaxed">
          {activeTab === 'privacidade' && (
            <>
              <h4 className="font-display text-lg font-bold text-white">
                Política de Privacidade — Lei Geral de Proteção de Dados (Lei nº 13.709/2018)
              </h4>
              <p>
                A <strong className="text-white">Jarvis Evolution</strong> respeita a privacidade dos
                usuários e realiza o tratamento de dados pessoais em estrita observância à Lei nº
                13.709/2018 (LGPD) e ao Marco Civil da Internet (Lei nº 12.965/2014).
              </p>
              <div className="space-y-2">
                <p className="font-semibold text-white">1. Dados coletados e finalidades</p>
                <p>
                  No formulário de solicitação de licença, coletamos apenas nome completo, endereço
                  de e-mail e tipo de dispositivo principal informado, exclusivamente para: (i)
                  emissão, entrega e suporte da licença anual de uso do software; (ii) atendimento de
                  solicitações de suporte técnico; e (iii) cumprimento de obrigações legais e
                  regulatórias (art. 7º, incisos I, II e V da LGPD).
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-white">2. Pagamentos e segurança</p>
                <p>
                  Não coletamos nem armazenamos números de cartão de crédito ou senhas bancárias
                  nesta página. A liquidação financeira ocorre diretamente em ambiente externo
                  protegido do provedor de pagamento indicado (Nubank).
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-white">3. Direitos do titular (Art. 18 da LGPD)</p>
                <p>
                  Você pode, a qualquer momento, solicitar confirmação da existência de tratamento,
                  acesso, correção de dados incompletos ou inexatos, anonimização, bloqueio,
                  eliminação de dados desnecessários, portabilidade e revogação do consentimento.
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-white">
                  4. Encarregado pelo Tratamento de Dados (DPO) e Canal de Contato
                </p>
                <p>
                  Para exercer seus direitos ou tirar dúvidas sobre privacidade, entre em contato
                  pelo e-mail oficial{' '}
                  <a
                    href="mailto:sac@jarvisevolution.com.br"
                    className="text-[#00E5FF] underline hover:text-white"
                  >
                    sac@jarvisevolution.com.br
                  </a>{' '}
                  (canal: <span className="text-white">sac@jarvisevolution.com.br/kitgeral</span>).
                </p>
              </div>
            </>
          )}

          {activeTab === 'termos' && (
            <>
              <h4 className="font-display text-lg font-bold text-white">
                Termos de Uso e Licenciamento — Jarvis Evolution
              </h4>
              <div className="space-y-2">
                <p className="font-semibold text-white">1. Objeto e licença de uso</p>
                <p>
                  Ao adquirir a licença oficial do <strong className="text-white">Jarvis Evolution</strong>{' '}
                  pelo pagamento único anual de <strong className="text-[#DFFF00]">R$ 57,00</strong>, o
                  usuário recebe direito de uso pessoal e intransferível do software pelo período de
                  12 (doze) meses, incluindo atualizações disponibilizadas no período. Não há
                  renovação automática surpresa sem anuência do titular.
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-white">
                  2. Direito de arrependimento (Art. 49 do Código de Defesa do Consumidor)
                </p>
                <p>
                  Em conformidade com o art. 49 do CDC (Lei nº 8.078/1990), o consumidor pode exercer
                  o direito de arrependimento em até 7 (sete) dias corridos após a contratação,
                  solicitando o cancelamento e reembolso integral pelo canal{' '}
                  <a
                    href="mailto:sac@jarvisevolution.com.br"
                    className="text-[#00E5FF] underline hover:text-white"
                  >
                    sac@jarvisevolution.com.br
                  </a>
                  .
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-white">3. Uso responsável e segurança viária</p>
                <p>
                  O usuário compromete-se a operar telas, comandos de voz e câmeras em veículos de
                  forma responsável e em conformidade com o Código de Trânsito Brasileiro (CTB),
                  evitando distrações durante a condução.
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-white">4. Propriedade intelectual</p>
                <p>
                  Todos os elementos visuais, códigos, interfaces e materiais do Jarvis Evolution são
                  protegidos pela legislação de direitos autorais e propriedade intelectual, sendo
                  vedada a redistribuição comercial não autorizada ou engenharia reversa.
                </p>
              </div>
            </>
          )}

          {activeTab === 'cookies' && (
            <>
              <h4 className="font-display text-lg font-bold text-white">
                Política de Cookies e Preferências de Consentimento
              </h4>
              <p>
                Utilizamos cookies e armazenamento local do navegador de forma transparente para
                garantir o funcionamento seguro da página e registrar sua escolha de consentimento.
              </p>
              <div className="rounded-lg bg-[#05070A] border border-white/10 p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-white">Cookies e Armazenamento Estritamente Necessários</span>
                  <span className="text-xs font-mono-tabular text-[#DFFF00]">Sempre ativo</span>
                </div>
                <p className="text-xs text-[#94A3B8]">
                  Indispensáveis para exibição da interface, funcionamento dos controles interativos
                  do simulador e registro do seu aceite legal conforme a LGPD.
                </p>
              </div>
              <div className="rounded-lg bg-[#05070A] border border-white/10 p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-white">Preferências de Experiência e Navegação</span>
                  <span className="text-xs font-mono-tabular text-[#00E5FF]">
                    {consent.preferencesCookies ? 'Permitido' : 'Opcional'}
                  </span>
                </div>
                <p className="text-xs text-[#94A3B8]">
                  Permite lembrar suas escolhas de demonstração e otimizar a exibição entre telas
                  desktop, tablets e centrais multimídia.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Footer Consent Controls */}
        <div className="px-6 py-4 border-t border-white/10 bg-[#0B0F17] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
            {consent.accepted ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-[#DFFF00] shrink-0" />
                <span>
                  Aceite registrado
                  {consent.acceptedAt ? ` em ${consent.acceptedAt}` : ''}
                </span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 text-[#00E5FF] shrink-0" />
                <span>Registro conforme LGPD (Lei nº 13.709/2018)</span>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {consent.accepted && (
              <button
                type="button"
                onClick={onRevokeConsent}
                className="px-3 py-2 rounded-md border border-white/15 text-xs font-medium text-[#94A3B8] hover:text-white hover:bg-white/5 transition-colors cursor-pointer whitespace-nowrap"
              >
                Revogar Aceite
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                onSaveEssentialOnly();
                onClose();
              }}
              className="px-3.5 py-2 rounded-md border border-white/15 bg-[#111722] hover:bg-white/5 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Apenas Essenciais
            </button>
            <button
              type="button"
              onClick={() => {
                onAcceptAll();
                onClose();
              }}
              className="px-4 py-2 rounded-md bg-[#DFFF00] hover:bg-[#ebff4d] text-[#05070A] text-xs font-bold tracking-wide transition-colors cursor-pointer whitespace-nowrap"
            >
              Aceitar Privacidade, Termos e Cookies
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
