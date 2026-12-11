import { useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo206 from "../assets/logo-206.webp";
import logo132 from "../assets/logo-132.webp";
import { MENSAGEM_GERAL } from "../data";
import { WhatsAppButton } from "./WhatsAppButton";

const LINKS = [
  { href: "#inicio", label: "Início", ativo: true },
  { href: "#contato", label: "Contato", ativo: false },
];

export function Header() {
  const [aberto, setAberto] = useState(false);
  const reduzir = useReducedMotion();

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
    };
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  return (
    <header className="relative z-30 flex h-16 items-center justify-between px-5 lg:grid lg:h-[104px] lg:grid-cols-[1fr_auto_1fr] lg:px-[7.78%]">
      <a href="#inicio" className="flex w-fit items-center" aria-label="Mega Fitness Academia � início">
        <img
          src={logo206}
          srcSet={`${logo132} 132w, ${logo206} 206w`}
          sizes="(min-width: 1024px) 103px, 66px"
          width={206}
          height={176}
          alt="Mega Fitness Academia"
          className="h-14 w-[66px] object-contain lg:h-[88px] lg:w-[103px]"
        />
      </a>

      <nav aria-label="Principal" className="hidden items-center gap-11 lg:flex">
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            aria-current={l.ativo ? "page" : undefined}
            className="group relative py-2 text-[15.5px] font-medium text-branco/85 transition-colors hover:text-branco"
          >
            <span className={l.ativo ? "text-branco" : undefined}>{l.label}</span>
            <span
              aria-hidden
              className={`absolute inset-x-0 -bottom-1 mx-auto h-[2px] rounded bg-laranja transition-transform duration-200 ${
                l.ativo ? "w-9 scale-x-100" : "w-9 scale-x-0 group-hover:scale-x-100"
              }`}
            />
          </a>
        ))}
      </nav>

      <div className="hidden justify-end lg:flex">
        <WhatsAppButton variante="contorno" mensagem={MENSAGEM_GERAL}>
          Matricule-se pelo WhatsApp
        </WhatsAppButton>
      </div>

      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        aria-controls="menu-mobile"
        className="flex size-[42px] items-center justify-center rounded-xl border border-[#2A2A2A] bg-[#0E0E0E] text-branco transition-colors hover:border-metal active:scale-95 lg:hidden"
      >
        {aberto ? <X size={19} aria-hidden /> : <Menu size={19} aria-hidden />}
        <span className="sr-only">{aberto ? "Fechar menu" : "Abrir menu"}</span>
      </button>

      <AnimatePresence>
        {aberto && (
          <m.div
            id="menu-mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reduzir ? 0 : 0.18, ease: "easeOut" }}
            className="absolute inset-x-3 top-[calc(100%-6px)] z-40 rounded-2xl border border-[#262626] bg-[#0F0F0F] p-2 shadow-2xl lg:hidden"
          >
            <ul className="flex flex-col">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setAberto(false)}
                    className="flex h-11 items-center rounded-[9px] px-3 text-sm font-medium text-branco/85 transition-colors hover:bg-[#161616] hover:text-branco aria-[current=page]:bg-[#161616] aria-[current=page]:text-branco"
                    aria-current={l.ativo ? "page" : undefined}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="my-1 h-px bg-linha" />
            <WhatsAppButton mensagem={MENSAGEM_GERAL} className="h-11 w-full">
              Matricule-se pelo WhatsApp
            </WhatsAppButton>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

