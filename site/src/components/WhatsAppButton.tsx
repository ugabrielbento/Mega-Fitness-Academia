import type { ReactNode } from "react";
import { waLink } from "../data";
import { WhatsAppIcon } from "./icons";

type Variante = "primario" | "contorno" | "barra";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-bold transition duration-200 active:scale-[0.98] whitespace-nowrap";

const variantes: Record<Variante, string> = {
  primario: "btn-cta h-[54px] px-6 text-[15px] text-preto shadow-[0_10px_30px_-12px_rgba(255,121,0,.8)]",
  contorno:
    "h-[46px] border border-laranja bg-[#0B0B0B] px-5 text-[14px] font-semibold text-branco hover:bg-[#141414] hover:shadow-[0_0_24px_rgba(255,121,0,.18)]",
  barra: "btn-cta h-[48px] px-6 text-[15px] text-preto",
};

export function WhatsAppButton({
  mensagem,
  children,
  variante = "primario",
  className = "",
  comSeta = false,
}: {
  mensagem: string;
  children: ReactNode;
  variante?: Variante;
  className?: string;
  comSeta?: boolean;
}) {
  return (
    <a
      href={waLink(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variantes[variante]} ${className}`}
    >
      <WhatsAppIcon className="size-[18px] shrink-0" />
      <span>{children}</span>
      {comSeta && (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-[17px] shrink-0">
          <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </a>
  );
}
