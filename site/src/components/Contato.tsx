import { ArrowUpRight, MapPin } from "lucide-react";
import { ENDERECO, MAPS_URL, MENSAGEM_GERAL, TELEFONE, waLink } from "../data";
import { WhatsAppButton } from "./WhatsAppButton";
import { WhatsAppIcon } from "./icons";

export function GoogleMapsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 367" aria-hidden className={className}>
      <path fill="#34a853" d="M70.585 271.865a371 371 0 0 1 28.911 42.642c7.374 13.982 10.448 23.463 15.837 40.31c3.305 9.308 6.292 12.086 12.714 12.086c6.998 0 10.173-4.726 12.626-12.035c5.094-15.91 9.091-28.052 15.397-39.525c12.374-22.15 27.75-41.833 42.858-60.75c4.09-5.354 30.534-36.545 42.439-61.156c0 0 14.632-27.035 14.632-64.792c0-35.318-14.43-59.813-14.43-59.813l-41.545 11.126l-25.23 66.451l-6.242 9.163l-1.248 1.66l-1.66 2.078l-2.914 3.319l-4.164 4.163l-22.467 18.304l-56.17 32.432z" />
      <path fill="#fbbc04" d="M12.612 188.892c13.709 31.313 40.145 58.839 58.031 82.995l95.001-112.534s-13.384 17.504-37.662 17.504c-27.043 0-48.89-21.595-48.89-48.825c0-18.673 11.234-31.501 11.234-31.501l-64.489 17.28z" />
      <path fill="#4285f4" d="M166.705 5.787c31.552 10.173 58.558 31.53 74.893 63.023l-75.925 90.478s11.234-13.06 11.234-31.617c0-27.864-23.463-48.68-48.81-48.68c-23.969 0-37.735 17.475-37.735 17.475v-57z" />
      <path fill="#1a73e8" d="M30.015 45.765C48.86 23.218 82.02 0 127.736 0c22.18 0 38.89 5.823 38.89 5.823L90.29 96.516H36.205z" />
      <path fill="#ea4335" d="M12.612 188.892S0 164.194 0 128.414c0-33.817 13.146-63.377 30.015-82.649l60.318 50.759z" />
    </svg>
  );
}

function MapsButton({ variante = "barra" }: { variante?: "barra" | "card" }) {
  const card = variante === "card";
  return (
    <a
      href={MAPS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center gap-2.5 rounded-[11px] border border-[#333333] bg-grafite text-branco transition duration-200 hover:border-metal hover:bg-[#222] active:scale-[0.99] ${
        card ? "h-[46px] w-full px-3.5 text-[13px]" : "h-11 px-4 text-[13.5px]"
      }`}
    >
      <GoogleMapsIcon className={card ? "h-[18px] w-auto" : "h-5 w-auto"} />
      <span className="font-medium">Ver no Google Maps</span>
      <ArrowUpRight size={14} aria-hidden className={card ? "ml-auto text-[#9A9A9A]" : "text-[#9A9A9A]"} />
    </a>
  );
}

function Endereco() {
  return (
    <div className="flex items-start gap-2.5 lg:items-center lg:gap-3">
      <MapPin
        size={18}
        aria-hidden
        className="mt-0.5 shrink-0 text-laranja lg:mt-0 lg:size-[22px] lg:text-branco"
      />
      <div>
        <p className="text-[13.5px] font-semibold text-branco lg:text-[15.5px]">{ENDERECO.linha1}</p>
        <p className="mt-0.5 text-[11px] text-[#8F8F8F] lg:text-[11.5px]">{ENDERECO.linha2}</p>
      </div>
    </div>
  );
}

export function Contato() {
  return (
    <section id="contato" aria-label="Localização e contato" className="relative z-20">
      <div className="flex h-[110px] items-center gap-[22px] border-t border-linha bg-[#0B0B0B] px-[72px] max-lg:hidden">
        <Endereco />
        <span aria-hidden className="h-9 w-px bg-[#2A2A2A]" />
        <MapsButton />
        <span aria-hidden className="h-9 w-px bg-[#2A2A2A]" />
        <a
          href={waLink(MENSAGEM_GERAL)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Falar no WhatsApp: ${TELEFONE}`}
          className="flex items-center gap-2.5 text-[16px] font-semibold text-branco transition-colors hover:text-laranja"
        >
          <WhatsAppIcon className="size-5" />
          {TELEFONE}
        </a>
        <div className="flex-1" />
        <WhatsAppButton variante="barra" mensagem={MENSAGEM_GERAL} comSeta>
          Matricule-se agora
        </WhatsAppButton>
      </div>

      <div className="px-5 pt-6 lg:hidden">
        <div className="rounded-[14px] border border-[#242424] bg-preto2 p-4">
          <Endereco />
          <div className="mt-3.5">
            <MapsButton variante="card" />
          </div>
        </div>
      </div>
    </section>
  );
}
