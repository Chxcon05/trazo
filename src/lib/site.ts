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
export const LINES = [
  { id: "L1", name: "Tomate", color: "#E4572E", text: "#FFF8EE" },
  { id: "L2", name: "Cobalto", color: "#2B59C3", text: "#FFF8EE" },
  { id: "L3", name: "Mostaza", color: "#F0B429", text: "#16150F" },
  { id: "L4", name: "Verde", color: "#1B998B", text: "#FFF8EE" },
] as const;

export const NAV = [
  { label: "Inicio", href: "#inicio", line: 0 },
  { label: "Servicios", href: "#servicios", line: 0 },
  { label: "Manifiesto", href: "#manifiesto", line: 1 },
  { label: "Proyectos", href: "#proyectos", line: 2 },
  { label: "Proceso", href: "#proceso", line: 3 },
  { label: "Contacto", href: "#contacto", line: 1 },
] as const;
