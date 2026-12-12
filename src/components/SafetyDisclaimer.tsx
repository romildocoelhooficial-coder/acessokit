import React from 'react';
import { AlertTriangle, ShieldAlert } from 'lucide-react';

export const SafetyDisclaimer: React.FC = () => {
  return (
    <section
      id="aviso-seguranca"
      aria-labelledby="safety-disclaimer-title"
      className="bg-[#05070A] py-12 lg:py-16 border-b border-white/10"
    >
      <div className="max-w-[960px] mx-auto px-4 sm:px-6">
        <div className="rounded-xl bg-[#111722] border border-[#DFFF00]/40 p-6 sm:p-8 shadow-[0_0_32px_rgba(223,255,0,0.05)] space-y-5">
          <div className="flex items-start gap-3 pb-4 border-b border-white/10">
            <AlertTriangle className="w-6 h-6 text-[#DFFF00] shrink-0 mt-0.5" aria-hidden="true" />
            <h2
              id="safety-disclaimer-title"
              className="font-display text-xl sm:text-2xl font-bold tracking-wide text-[#DFFF00]"
            >
              AVISO IMPORTANTE DE SEGURANÇA E USO
            </h2>
          </div>

          <p className="text-[15px] text-white/95 leading-relaxed">
            O sistema <strong className="text-white">JarvisEvoluttion – Modelo KITT</strong> foi
            desenvolvido exclusivamente com foco em entretenimento, lazer e diversão. Este recurso
            não constitui um instrumento de segurança veicular, tampouco possui qualquer validade ou
            confiabilidade técnica e legal para auxiliar na condução.
          </p>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">
              Para sua segurança e de terceiros:
            </h3>
            <ul className="space-y-2.5 text-sm text-[#94A3B8] leading-relaxed list-disc pl-5 marker:text-[#00E5FF]">
              <li>
                Utilize o sistema apenas para se divertir, interagir e dar boas risadas.
              </li>
              <li>
                Confie exclusivamente nos instrumentos, sensores e equipamentos oficiais de fábrica
                do seu veículo.
              </li>
              <li>
                Mantenha sempre a atenção total na via e siga rigorosamente o Código de Trânsito e
                as leis vigentes no seu estado e município.
              </li>
            </ul>
          </div>

          <div className="rounded-lg bg-[#05070A] border border-[#FF1E1E]/35 p-4 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#FF1E1E] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              <strong className="text-white">Isenção de Responsabilidade:</strong> Os
              desenvolvedores e distribuidores do JarvisEvoluttion Modelo KITT não se responsabilizam,
              sob nenhuma hipótese, por infrações, multas, acidentes, danos materiais ou qualquer
              &ldquo;barbeiragem&rdquo; cometida pelos motoristas e usuários durante a utilização do
              sistema. <strong className="text-white">Dirija com responsabilidade!</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
