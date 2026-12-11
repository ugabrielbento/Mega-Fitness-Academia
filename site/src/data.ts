export const WHATSAPP = "5588992119915";
export const TELEFONE = "(88) 99211-9915";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Av.+Dr.+Edilberto+Frota+1428+-+Fatima+II,+Crateus+-+CE";
export const ENDERECO = {
  linha1: "Av. Dr. Edilberto Frota, 1428",
  linha2: "Fátima II — Crateús, Ceará",
};

export const MENSAGEM_GERAL =
  "Olá! Gostaria de saber mais sobre os planos da Mega Fitness Academia.";

export type Plano = {
  id: string;
  nome: string;
  valor: string;
  nota: string;
  economia?: string;
  destaque?: boolean;
  mensagem: string;
};

export const PLANOS: Plano[] = [
  {
    id: "mensal",
    nome: "Mensal",
    valor: "70",
    nota: "por mês",
    mensagem:
      "Olá! Tenho interesse no plano mensal da Mega Fitness Academia, no valor de R$ 70,00 por mês. Gostaria de informações para realizar minha matrícula.",
  },
  {
    id: "semestral",
    nome: "Semestral",
    valor: "60",
    nota: "por mês",
    economia: "Economize R$ 60 em 6 meses",
    destaque: true,
    mensagem:
      "Olá! Tenho interesse no plano semestral da Mega Fitness Academia, no valor de R$ 60,00 por mês. Gostaria de informações para realizar minha matrícula.",
  },
  {
    id: "trimestral",
    nome: "Trimestral",
    valor: "65",
    nota: "por mês",
    economia: "Economize R$ 15 em 3 meses",
    mensagem:
      "Olá! Tenho interesse no plano trimestral da Mega Fitness Academia, no valor de R$ 65,00 por mês. Gostaria de informações para realizar minha matrícula.",
  },
];

export const waLink = (mensagem: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
