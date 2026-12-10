import React, { useRef, useState } from 'react';
import { X, CheckCircle2, ShieldCheck, ExternalLink, Copy, Check } from 'lucide-react';

interface LicenseModalProps {
  open: boolean;
  onClose: () => void;
}

const NUBANK_PAYMENT_URL =
  'https://nubank.com.br/cobrar/dx851l/6b1ad658-0029-42d6-9473-6b19eb172cd1';
const KIT_ACCESS_URL = 'https://www.jarvisevolution.com.br/kit2026';

type ModalStep = 'form' | 'payment' | 'paid';

export const LicenseModal: React.FC<LicenseModalProps> = ({ open, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [device, setDevice] = useState('Central Multimídia Android');
  const [paymentMethod, setPaymentMethod] = useState<'PIX' | 'Cartão'>('PIX');
  const [error, setError] = useState('');
  const [step, setStep] = useState<ModalStep>('form');
  const [copied, setCopied] = useState(false);

  const nubankAnchorRef = useRef<HTMLAnchorElement | null>(null);
  const kitAnchorRef = useRef<HTMLAnchorElement | null>(null);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError('Informe seu nome completo para emissão da licença.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Informe um endereço de e-mail válido.');
      return;
    }

    setError('');
    setStep('payment');
    nubankAnchorRef.current?.click();
  };

  const handleConfirmPaid = () => {
    setStep('paid');
    kitAnchorRef.current?.click();
  };

  const handleCopyPaymentLink = async () => {
    try {
      await navigator.clipboard.writeText(NUBANK_PAYMENT_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const resetAndClose = () => {
    setStep('form');
    setError('');
    setCopied(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="license-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      {/* Hidden native links for safe user-gesture navigation without window.open */}
      <a
        ref={nubankAnchorRef}
        href={NUBANK_PAYMENT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden"
        aria-hidden="true"
        tabIndex={-1}
      >
        Pagamento Nubank
      </a>
      <a
        ref={kitAnchorRef}
        href={KIT_ACCESS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden"
        aria-hidden="true"
        tabIndex={-1}
      >
        Acessar Kit 2026
      </a>

      <div className="relative w-full max-w-lg rounded-xl bg-[#111722] border border-white/15 p-6 sm:p-7 shadow-2xl">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Fechar janela de ativação"
          className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-md text-[#94A3B8] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'form' && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="pr-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#DFFF00] mb-1">
                Licença Anual · R$ 57,00
              </p>
              <h3 id="license-modal-title" className="font-display text-2xl font-bold text-white">
                Ativar Jarvis Evolution
              </h3>
              <p className="text-xs text-[#94A3B8] mt-1">
                Pagamento único válido por 12 meses com atualizações incluídas.
              </p>
            </div>

            <div>
              <label htmlFor="checkout-name" className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                Nome completo
              </label>
              <input
                id="checkout-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Marcos Oliveira"
                className="w-full px-3.5 py-2.5 rounded-md bg-[#05070A] border border-white/15 text-sm text-white focus:outline-none focus:border-[#00E5FF]"
              />
            </div>

            <div>
              <label htmlFor="checkout-email" className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                E-mail para receber o instalador e chave
              </label>
              <input
                id="checkout-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@exemplo.com"
                className="w-full px-3.5 py-2.5 rounded-md bg-[#05070A] border border-white/15 text-sm text-white focus:outline-none focus:border-[#00E5FF]"
              />
            </div>

            <div>
              <label htmlFor="checkout-device" className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                Tela principal de uso
              </label>
              <select
                id="checkout-device"
                value={device}
                onChange={(e) => setDevice(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-md bg-[#05070A] border border-white/15 text-sm text-white focus:outline-none focus:border-[#00E5FF]"
              >
                <option value="Central Multimídia Android">Central Multimídia Android</option>
                <option value="PC / Notebook Windows">PC / Notebook Windows</option>
                <option value="Tablet Widescreen">Tablet Widescreen</option>
              </select>
            </div>

            <div>
              <span className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                Forma de pagamento
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {(['PIX', 'Cartão'] as const).map((method) => {
                  const selected = paymentMethod === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2.5 px-3 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#DFFF00] bg-[#DFFF00]/15 text-[#DFFF00]'
                          : 'border-white/15 bg-[#05070A] text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      {method === 'PIX' ? 'PIX Instantâneo' : 'Cartão de Crédito'}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs text-[#FF1E1E] font-medium">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-5 rounded-lg bg-[#DFFF00] hover:bg-[#ebff4d] text-[#05070A] font-bold text-sm tracking-wide transition-colors cursor-pointer"
            >
              CONFIRMAR PEDIDO — R$ 57,00/ANO
            </button>

            <div className="flex items-center justify-center gap-2 text-xs text-[#94A3B8] pt-1">
              <ShieldCheck className="w-4 h-4 text-[#00E5FF]" />
              <span>Garantia de 7 dias · Acesso anual sem mensalidades</span>
            </div>
          </form>
        )}

        {step === 'payment' && (
          <div className="py-2 space-y-5">
            <div className="pr-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#00E5FF] mb-1">
                Etapa 2 de 2 · Pagamento
              </p>
              <h3 id="license-modal-title" className="font-display text-2xl font-bold text-white">
                Conclua seu pagamento no Nubank
              </h3>
              <p className="text-sm text-[#94A3B8] mt-1.5 leading-relaxed">
                Pedido registrado para <strong className="text-white">{name}</strong> ({email}).
                Realize o pagamento de <strong className="text-[#DFFF00]">R$ 57,00</strong> no link
                do Nubank e depois informe abaixo que já pagou.
              </p>
            </div>

            <div className="rounded-lg bg-[#05070A] border border-white/10 p-4 space-y-3">
              <a
                href={NUBANK_PAYMENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-lg bg-[#DFFF00] hover:bg-[#ebff4d] text-[#05070A] font-bold text-sm tracking-wide transition-colors"
              >
                <span>PAGAR AGORA NO NUBANK — R$ 57,00</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>

              <button
                type="button"
                onClick={handleCopyPaymentLink}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-[#0B0F17] hover:bg-white/5 border border-white/15 text-xs font-medium text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#DFFF00]" />
                    <span className="text-[#DFFF00]">Link de pagamento copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar link de pagamento Nubank</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-2 border-t border-white/10 space-y-2.5">
              <p className="text-xs text-[#94A3B8] text-center">
                Já concluiu a transferência ou pagamento no Nubank?
              </p>
              <button
                type="button"
                onClick={handleConfirmPaid}
                className="w-full py-3.5 px-5 rounded-lg bg-[#00E5FF] hover:bg-[#3beaff] text-[#05070A] font-bold text-sm tracking-wide transition-colors cursor-pointer"
              >
                JÁ PAGUEI — LIBERAR ACESSO AO KIT 2026
              </button>
            </div>
          </div>
        )}

        {step === 'paid' && (
          <div className="py-4 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#DFFF00] mx-auto" />
            <div>
              <h3 id="license-modal-title" className="font-display text-2xl font-bold text-white">
                Pagamento informado com sucesso
              </h3>
              <p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">
                Obrigado, <strong className="text-white">{name}</strong>! Acesse agora a página
                oficial de liberação do <strong className="text-white">Jarvis Evolution Kit 2026</strong>{' '}
                para {device}.
              </p>
            </div>

            <a
              href={KIT_ACCESS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-lg bg-[#DFFF00] hover:bg-[#ebff4d] text-[#05070A] font-bold text-sm tracking-wide transition-colors"
            >
              <span>ACESSAR JARVISEVOLUTION.COM.BR/KIT2026</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>

            <button
              type="button"
              onClick={resetAndClose}
              className="w-full py-2.5 px-4 rounded-lg border border-white/15 text-xs font-medium text-[#94A3B8] hover:text-white hover:bg-white/5 cursor-pointer transition-colors"
            >
              Voltar à apresentação
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
