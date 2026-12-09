import type { ComponentType } from "react";
import {
  ArtArches,
  ArtBars,
  ArtLetter,
  ArtStripes,
  ArtWaves,
} from "@/components/sections/ProjectArt";
import { BRAND } from "@/lib/palette";

// Proyectos de ejemplo (ficticios): cámbialos por los tuyos.
export type Project = {
  slug: string;
  name: string;
  kind: string;
  year: string;
  Art: ComponentType;
  accent: string;
  accentText: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { value: string; label: string }[];
  services: string[];
  palette: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "mareas",
    name: "Mareas",
    kind: "App · Previsión de olas",
    year: "2026",
    Art: ArtWaves,
    accent: BRAND.aciano,
    accentText: BRAND.pizarra,
    summary:
      "Una app para surfistas que convierte datos de oleaje, viento y marea en una sola respuesta: cuándo merece la pena meterse al agua.",
    challenge:
      "Las apps del sector enseñan decenas de gráficas. Los usuarios nos dijeron que solo querían saber si hoy había buenas olas en su playa.",
    solution:
      "Diseñamos un índice de 0 a 10 por franja horaria, con el detalle técnico un toque más abajo para quien lo quiera. La animación de las olas refleja en tiempo real el estado del mar.",
    metrics: [
      { value: "4,8", label: "valoración media" },
      { value: "+62%", label: "sesiones por semana" },
      { value: "12 s", label: "para decidir si salir" },
    ],
    services: ["Producto", "UX", "Motion", "React Native"],
    palette: [BRAND.aciano, BRAND.arcilla, BRAND.crema],
  },
  {
    slug: "hoja-seca",
    name: "Hoja Seca",
    kind: "Identidad · Librería",
    year: "2026",
    Art: ArtLetter,
    accent: BRAND.arcilla,
    accentText: BRAND.crema,
    summary:
      "Identidad y tienda online para una librería de barrio especializada en poesía y ediciones pequeñas.",
    challenge:
      "Competir con las grandes plataformas sin perder lo que hace especial a la tienda: la recomendación personal de quien la lleva.",
    solution:
      "Una marca tipográfica basada en una h cursiva, y una web donde cada libro llega con la nota manuscrita de la librera. El catálogo se recorre como una estantería.",
    metrics: [
      { value: "x3", label: "ventas online" },
      { value: "38%", label: "pedidos con nota" },
      { value: "2.100", label: "suscriptores al boletín" },
    ],
    services: ["Identidad", "Web", "E-commerce"],
    palette: [BRAND.arcilla, BRAND.crema, BRAND.pizarra],
  },
  {
    slug: "pulso",
    name: "Pulso",
    kind: "Producto · Finanzas personales",
    year: "2025",
    Art: ArtBars,
    accent: BRAND.acero,
    accentText: BRAND.pizarra,
    summary:
      "Un panel de finanzas personales que cuenta en qué se va el dinero sin hacer sentir culpable a nadie.",
    challenge:
      "La gente abandona las apps de ahorro a las pocas semanas: demasiadas categorías, demasiadas alertas en rojo.",
    solution:
      "Reducimos todo a tres hábitos y un único gráfico que se lee de un vistazo. Los avances se celebran con microanimaciones; los gastos altos se explican, no se castigan.",
    metrics: [
      { value: "71%", label: "retención a 90 días" },
      { value: "-40%", label: "tiempo de alta" },
      { value: "3", label: "pantallas principales" },
    ],
    services: ["Producto", "Design system", "Data viz"],
    palette: [BRAND.acero, BRAND.pizarra, BRAND.crema],
  },
  {
    slug: "casa-alba",
    name: "Casa Alba",
    kind: "Web · Hotel rural",
    year: "2025",
    Art: ArtArches,
    accent: BRAND.arcilla,
    accentText: BRAND.crema,
    summary:
      "Web y sistema de reservas para un hotel rural de seis habitaciones construido en una antigua casa de arcos.",
    challenge:
      "El 80% de las reservas llegaban por intermediarios que se quedaban una comisión alta.",
    solution:
      "Una web que vende la experiencia (el desayuno, los arcos, el silencio) antes que las habitaciones, con un sistema de reserva directa en tres pasos.",
    metrics: [
      { value: "+55%", label: "reservas directas" },
      { value: "1,2 s", label: "tiempo de carga" },
      { value: "3", label: "pasos para reservar" },
    ],
    services: ["Web", "Reservas", "Fotografía"],
    palette: [BRAND.arcilla, BRAND.acero, BRAND.pizarra, BRAND.aciano],
  },
  {
    slug: "ritmo-norte",
    name: "Ritmo Norte",
    kind: "Campaña · Festival",
    year: "2025",
    Art: ArtStripes,
    accent: BRAND.pizarra,
    accentText: BRAND.crema,
    summary:
      "Campaña visual y web para un festival de música de tres días en la costa norte.",
    challenge:
      "Anunciar el cartel por fases y mantener la expectación durante cuatro meses con poco presupuesto.",
    solution:
      "Un sistema de franjas de color donde cada banda confirmada añade una línea nueva. La web, los carteles y las redes crecían a la vez.",
    metrics: [
      { value: "Sold out", label: "en 9 días" },
      { value: "+180%", label: "alcance en redes" },
      { value: "24", label: "piezas del sistema" },
    ],
    services: ["Campaña", "Web", "Motion", "Social"],
    palette: [BRAND.arcilla, BRAND.aciano, BRAND.crema, BRAND.acero],
  },
];
