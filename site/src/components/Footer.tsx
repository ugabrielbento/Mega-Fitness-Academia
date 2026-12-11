import logo206 from "../assets/logo-206.webp";
import { MENSAGEM_GERAL, TELEFONE, waLink } from "../data";
import { WhatsAppIcon } from "./icons";

export function Footer() {
  return (
    <footer className="w-full border-t border-[#1C1C1C] bg-[#0A0A0A] pb-[max(22px,env(safe-area-inset-bottom))] pt-6 lg:hidden">
      <div className="flex flex-col items-center gap-2.5 px-5 text-center">
        <img
          src={logo206}
          width={206}
          height={176}
          alt="Mega Fitness Academia"
          loading="lazy"
          decoding="async"
          className="h-[54px] w-[63px] object-contain"
        />
        <a
          href={waLink(MENSAGEM_GERAL)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-[12.5px] font-semibold text-branco"
          aria-label={`Falar no WhatsApp: ${TELEFONE}`}
        >
          <WhatsAppIcon className="size-3.5 text-laranja" />
          {TELEFONE}
        </a>
        <p className="text-[9.5px] text-[#8F8F8F]">
          © {new Date().getFullYear()} Mega Fitness Academia
        </p>
        <p className="text-[9px] text-[#7A7A7A]">Imagens ilustrativas</p>
      </div>
    </footer>
  );
}
