import { BRAND } from "@/lib/palette";

// Datos del sitio en un solo lugar: cambia aquí nombre, correo y URL.
export const SITE = {
  name: "Trazo",
  url: "https://trazo-eight-sandy.vercel.app",
  email: "hola@ejemplo.com",
  tagline: "Ideas que dejan trazo.",
  year: 2026,
  description:
    "Estudio digital que diseña y construye sitios web, productos e identidades con movimiento, intención y oficio.",
};

// Las cuatro "líneas de metro": la paleta de acento de todo el sitio.
// text: color legible encima de la línea · onDark: cómo se pinta sobre fondo pizarra.
// Aciano y Acero son casi iguales: nunca van seguidas.
export const LINES = [
  { id: "L1", name: "Arcilla", color: BRAND.arcilla, text: BRAND.crema, onDark: BRAND.arcilla },
  { id: "L2", name: "Aciano", color: BRAND.aciano, text: BRAND.pizarra, onDark: BRAND.aciano },
  { id: "L3", name: "Pizarra", color: BRAND.pizarra, text: BRAND.crema, onDark: BRAND.crema },
  { id: "L4", name: "Acero", color: BRAND.acero, text: BRAND.pizarra, onDark: BRAND.acero },
] as const;

export const NAV = [
  { label: "Inicio", href: "#inicio", line: 0 },
  { label: "Servicios", href: "#servicios", line: 0 },
  { label: "Manifiesto", href: "#manifiesto", line: 1 },
  { label: "Proyectos", href: "#proyectos", line: 2 },
  { label: "Proceso", href: "#proceso", line: 3 },
  { label: "Contacto", href: "#contacto", line: 1 },
] as const;
