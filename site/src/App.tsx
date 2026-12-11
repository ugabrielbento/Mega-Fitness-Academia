import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import hero878 from "./assets/hero-878.webp";
import hero520 from "./assets/hero-520.webp";
import { Header } from "./components/Header";
import { Plans } from "./components/Plans";
import { Contato } from "./components/Contato";
import { Footer } from "./components/Footer";
import { Reveal } from "./components/Reveal";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { MENSAGEM_GERAL } from "./data";

function HeroImagem() {
  const ref = useRef<HTMLDivElement>(null);
  const reduzir = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <m.div
      ref={ref}
      style={reduzir ? undefined : { y }}
      className="relative -mx-5 h-[352px] overflow-hidden xs:h-[430px] sm:-mx-8 sm:h-[620px] lg:absolute lg:left-[48.8%] lg:top-[-104px] lg:mx-0 lg:h-auto lg:w-[61%] lg:max-w-[1040px] lg:overflow-visible"
    >
      <img
        src={hero878}
        srcSet={`${hero520} 520w, ${hero878} 878w`}
        sizes="(min-width: 1024px) 61vw, 100vw"
        width={878}
        height={797}
        alt="Fotografia ilustrativa de dois atletas em uma academia"
        decoding="async"
        className="h-full w-full object-cover object-[34%_top] lg:h-auto lg:object-contain lg:object-right-top"
      />
      <div aria-hidden className="fade-base absolute inset-x-0 bottom-0 h-44 lg:h-52" />
    </m.div>
  );
}

export default function App() {
  return (
    <div className="relative mx-auto flex min-h-dvh w-full max-w-[1920px] flex-col overflow-x-clip bg-preto">
      <Header />

      <main
        id="inicio"
        className="relative z-10 flex flex-1 flex-col px-5 pb-2 sm:px-8 lg:justify-center lg:px-[7.78%] lg:pb-6"
      >
        <HeroImagem />

        <div className="relative z-10 -mt-[126px] flex flex-col items-center text-center xs:-mt-[150px] sm:-mt-[190px] lg:mt-0 lg:max-w-[760px] lg:items-start lg:text-left">
          <Reveal className="w-full">
            <h1 className="font-display text-[46px] font-extrabold uppercase italic leading-[0.9] tracking-[-0.02em] xs:text-[52px] sm:text-[76px] lg:text-[116px] lg:leading-[100px]">
              Mega Fitness
            </h1>
            <p className="mt-1 pl-[0.7em] font-display text-[16px] font-light uppercase italic leading-[1.1] tracking-[0.7em] text-branco xs:text-[17px] sm:mt-2 sm:text-[26px] sm:tracking-[0.8em] lg:mt-2 lg:pl-0 lg:text-[42px] lg:tracking-[1em]">
              Academia
            </p>
          </Reveal>

          <Reveal delay={0.08} className="w-full">
            <div
              aria-hidden
              className="regua mx-auto mt-4 h-[2px] w-[110px] lg:mx-0 lg:mt-6 lg:w-[300px]"
            />
          </Reveal>

          <Reveal delay={0.16} className="w-full">
            <p className="mx-auto mt-4 max-w-[310px] text-[15px] leading-[22px] text-[#D8D8D8] sm:mt-5 sm:text-[17px] sm:leading-[26px] lg:mx-0 lg:mt-5 lg:max-w-[420px] lg:text-[19px] lg:leading-[28px]">
              Mais saúde, força e qualidade de vida para o seu dia a dia.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="w-full">
            <Plans />
          </Reveal>

          <div className="mt-7 w-full lg:hidden">
            <WhatsAppButton mensagem={MENSAGEM_GERAL} comSeta className="w-full">
              Matricule-se pelo WhatsApp
            </WhatsAppButton>
          </div>
        </div>

        <p className="absolute bottom-2 right-[7.78%] hidden text-[9.5px] tracking-wide text-[#8A8A8A] lg:block">
          Imagens ilustrativas
        </p>
      </main>

      <Contato />
      <Footer />
    </div>
  );
}

