import { AlertTriangle, Clock3, MessageSquareText, ShieldCheck, Store } from "lucide-react";
import Button from "../atoms/Button";

export default function PrescriptionForm() {
  return (
    <section id="upload" className="py-20 lg:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[2rem] overflow-hidden shadow-2xl border border-outline-variant/30 flex flex-col lg:flex-row min-h-[600px] ambient-shadow">
          <div className="lg:w-2/5 p-8 lg:p-12 bg-secondary text-white space-y-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-primary-container/20 blur-3xl pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <span className="px-3 py-1 text-xs font-black uppercase tracking-[0.24em] bg-white/10 text-primary-container rounded-full border border-white/10">
                Aviso temporario
              </span>
              <h2 className="text-3xl lg:text-4xl font-black tracking-tight leading-tight">
                Estamos preparando nossa estrutura para atender voce ainda melhor.
              </h2>
              <p className="text-white/85 text-lg leading-relaxed font-light">
                Nossa loja esta em fase de preparacao e, por isso, o envio de receitas e a solicitacao de orcamento pelo site estao temporariamente indisponiveis.
              </p>
            </div>

            <div className="space-y-4 relative z-10">
              <div className="flex items-start gap-3.5">
                <Store className="w-5 h-5 text-primary-container shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-bold">Loja em preparacao</p>
                  <p className="text-white/70">Estamos organizando a operacao para oferecer uma experiencia mais segura e eficiente.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock3 className="w-5 h-5 text-primary-container shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-bold">Pausa temporaria no formulario</p>
                  <p className="text-white/70">O envio de receitas pelo site foi desativado temporariamente durante esse periodo de ajustes.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <ShieldCheck className="w-5 h-5 text-primary-container shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-bold">Retorno com mais clareza</p>
                  <p className="text-white/70">Assim que a estrutura estiver pronta, reabriremos o atendimento online com mais qualidade e transparencia.</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 relative z-10 flex items-center gap-4 text-xs text-white/70">
              <ShieldCheck className="w-5 h-5 text-primary-container" />
              <span>Agradecemos a compreensao enquanto finalizamos os preparativos da loja.</span>
            </div>
          </div>

          <div className="lg:w-3/5 p-8 lg:p-12 flex flex-col justify-center">
            <div className="max-w-2xl space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 text-amber-800 border border-amber-200 px-4 py-2 text-xs font-black uppercase tracking-[0.22em]">
                <AlertTriangle className="w-4 h-4" />
                <span>Atendimento online temporariamente indisponivel</span>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl lg:text-3xl font-black text-secondary">
                  O formulario de envio de receitas esta pausado neste momento.
                </h3>
                <p className="text-on-surface-variant text-base leading-relaxed font-light">
                  Estamos preparando nossa estrutura para oferecer um atendimento mais completo. Ate a conclusao dessa etapa, a loja ainda nao esta funcionando e nao estamos recebendo receitas pelo site.
                </p>
              </div>

              <div className="rounded-2xl border border-outline-variant/40 bg-surface-container-low p-6 space-y-4">
                <p className="text-sm font-bold text-secondary">Neste momento:</p>
                <ul className="space-y-3 text-sm text-on-surface-variant">
                  <li className="flex items-start gap-3">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>O envio de receitas pelo formulario foi desativado temporariamente.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>Os pedidos e orcamentos pela loja online ainda nao estao disponiveis.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>Em breve publicaremos a reabertura deste canal com a estrutura pronta para atendimento.</span>
                  </li>
                </ul>
              </div>

              <a
                href="https://wa.me/5579999540777?text=Ol%C3%A1%2C%20vi%20o%20aviso%20no%20site%20e%20gostaria%20de%20acompanhar%20quando%20o%20atendimento%20online%20estiver%20dispon%C3%ADvel."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex"
              >
                <Button
                  variant="secondary"
                  size="lg"
                  leftIcon={<MessageSquareText className="w-5 h-5" />}
                >
                  Falar no WhatsApp
                </Button>
              </a>

              <p className="text-xs text-on-surface-variant/80">
                Este canal sera reativado assim que a operacao estiver pronta.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
