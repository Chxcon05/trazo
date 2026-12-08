import { Bricolage_Grotesque, Instrument_Serif, Geist_Mono } from "next/font/google";

// Display: grotesca expresiva para titulares y texto.
export const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

// Acento: serif itálica para palabras destacadas.
export const instrument = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

// Etiquetas, números y detalles técnicos.
export const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
