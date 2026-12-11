import { useRef } from "react";
import { Calendar, ChevronRight, Crown } from "lucide-react";
import { PLANOS, waLink, type Plano } from "../data";

function usarBrilho() {
  const ref = useRef<HTMLAnchorElement>(null);
  return {
    ref,
    aoMover(e: React.PointerEvent<HTMLAnchorElement>) {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    },
  };
}

function PlanCard({ plano }: { plano: Plano }) {
  const { ref, aoMover } = usarBrilho();
  const destaque = Boolean(plano.destaque);

  return (
    <a
      ref={ref}
      href={waLink(plano.mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={aoMover}
      className={`group relative flex min-h-[140px] flex-1 basis-0 flex-col items-center rounded-xl border p-2.5 text-center transition-[transform,border-color,box-shadow,background-color] duration-200 ease-out hover:-translate-y-1.5 active:translate-y-0 active:scale-[0.99] lg:min-h-[196px] lg:items-stretch lg:p-4 lg:text-left ${
        destaque
          ? "border-laranja bg-[#160E05] shadow-brilho lg:min-h-[208px]"
          : "border-[#262626] bg-preto2 shadow-card hover:border-metal"
      }`}
    >
      <span
        aria-hidden
        className="card-halo pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {destaque && (
        <span className="absolute -top-3 left-1/2 flex h-[21px] -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-laranja px-2 text-[8.5px] font-bold uppercase leading-none tracking-[0.06em] text-preto lg:h-[23px] lg:gap-1.5 lg:px-2.5 lg:text-[9px] lg:tracking-[0.12em]">
          <Crown size={9} strokeWidth={2.6} aria-hidden />
          MAIS VANTAJOSO
        </span>
      )}

      <span className="relative flex flex-col items-center gap-1.5 lg:flex-row lg:gap-2">
        <Calendar
          size={15}
          strokeWidth={1.7}
          aria-hidden
          className={destaque ? "text-laranja lg:size-[18px]" : "text-[#B9B9B9] lg:size-[18px]"}
        />
        <span className="font-semibold leading-none text-branco text-[13px] lg:font-display lg:text-[18px]">
          {plano.nome}
        </span>
      </span>

      <span className="relative mt-1.5 flex items-baseline justify-center gap-[2px] lg:mt-3 lg:justify-start lg:gap-[3px]">
        <span className="font-medium text-[#C9C9C9] text-[10px] lg:text-[15px]">R$</span>
        <span
          className={`font-display font-extrabold italic leading-[24px] text-[28px] lg:leading-[50px] lg:text-[58px] ${
            destaque ? "text-laranja" : "text-branco"
          }`}
        >
          {plano.valor}
        </span>
        <span className="font-medium text-[#C9C9C9] text-[10px] lg:text-[15px]">,00</span>
      </span>

      <span className="relative mt-0.5 text-[#9A9A9A] text-[9.5px] lg:text-[12px]">por mês</span>

      {plano.economia && (
        <span
          className={`relative mt-2 hidden text-[10px] font-medium lg:block ${
            destaque ? "text-laranja" : "text-[#8A8A8A]"
          }`}
        >
          {plano.economia}
        </span>
      )}

      <span
        className={`relative mt-auto hidden h-[38px] w-full items-center justify-center gap-1.5 rounded-[10px] border text-[12.5px] font-semibold transition-colors lg:flex ${
          destaque
            ? "btn-cta border-transparent text-preto"
            : "border-[#2E2E2E] bg-[#141414] text-branco group-hover:border-metal"
        }`}
      >
        Escolher plano
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-[14px]">
          <path d="M4 12h16m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>

      <span
        className={`relative mt-auto flex items-center gap-1 pt-2 text-[10px] font-semibold lg:hidden ${
          destaque ? "text-laranja" : "text-[#B5B5B5]"
        }`}
      >
        Escolher
        <ChevronRight size={11} aria-hidden />
      </span>
      <span className="sr-only"> — abrir a conversa no WhatsApp</span>
    </a>
  );
}

function PlanRow({ plano }: { plano: Plano }) {
  const destaque = Boolean(plano.destaque);
  return (
    <a
      href={waLink(plano.mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 transition-colors active:scale-[0.99] ${
        destaque ? "border-laranja bg-[#160E05] shadow-brilho" : "border-[#262626] bg-preto2"
      }`}
    >
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5">
          {destaque && <Crown size={11} className="text-laranja" aria-hidden />}
          <span
            className={`font-display text-[15px] font-semibold ${destaque ? "text-laranja" : "text-branco"}`}
          >
            {plano.nome}
          </span>
        </span>
        <span className={`mt-0.5 block text-[9.5px] ${destaque ? "text-[#C77A33]" : "text-[#8A8A8A]"}`}>
          {plano.economia ?? plano.nota}
        </span>
      </span>
      <span className="flex items-baseline gap-0.5">
        <span className="text-[10px] font-medium text-[#C9C9C9]">R$</span>
        <span
          className={`font-display text-[30px] font-extrabold italic leading-[26px] ${
            destaque ? "text-laranja" : "text-branco"
          }`}
        >
          {plano.valor}
        </span>
        <span className="text-[10px] font-medium text-[#C9C9C9]">,00</span>
      </span>
      <ChevronRight size={15} className={destaque ? "text-laranja" : "text-[#7A7A7A]"} aria-hidden />
      <span className="sr-only"> — abrir a conversa no WhatsApp</span>
    </a>
  );
}

export function Plans() {
  return (
    <section aria-labelledby="planos-titulo" className="mt-7 w-full lg:mt-9">
      <h2 id="planos-titulo" className="sr-only">
        Planos da Mega Fitness Academia
      </h2>

      <div className="mb-4 flex items-center justify-center gap-3 text-center lg:hidden">
        <span aria-hidden className="h-px w-7 bg-[#3A3A3A]" />
        <p className="font-display text-[22px] font-semibold italic text-branco lg:text-[22px]">
          Escolha o seu <span className="text-laranja">plano</span>
        </p>
        <span aria-hidden className="h-px w-7 bg-[#3A3A3A]" />
      </div>

      <div className="hidden items-end gap-2 xs:flex lg:max-w-[668px] lg:gap-4">
        {PLANOS.map((p) => (
          <PlanCard key={p.id} plano={p} />
        ))}
      </div>

      <div className="flex flex-col gap-2 xs:hidden">
        {PLANOS.map((p) => (
          <PlanRow key={p.id} plano={p} />
        ))}
      </div>

      <p className="mt-4 hidden text-center text-[10.5px] text-[#8A8A8A] xs:block lg:hidden">
        Economize R$ 60 no semestral e R$ 15 no trimestral.
      </p>
    </section>
  );
}
