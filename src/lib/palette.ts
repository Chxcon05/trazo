// Paleta de marca de Trazo: la única fuente de color para el código TS/TSX.
// Los mismos valores viven como tokens de Tailwind en src/app/globals.css (@theme):
// si cambias uno, cambia el otro.
//
//   Crema    #EAE0CC  fondo (papel)            → token `paper`
//   Pizarra  #223843  texto y superficies oscuras → token `ink`
//   Arcilla  #885A5A  acento cálido
//   Aciano   #648DE5  acento frío, el más luminoso (realces, foco)
//   Acero    #6290C8  acento frío, más apagado
//
// Contraste: crema/pizarra 9,4:1 · crema sobre arcilla 4,4:1 ·
// pizarra sobre aciano/acero ≈3,7:1 (solo texto grande o en negrita).
export const BRAND = {
  crema: "#EAE0CC",
  crema2: "#DED2B9", // tinte un punto más oscuro para tarjetas sobre crema
  pizarra: "#223843",
  arcilla: "#885A5A",
  aciano: "#648DE5",
  acero: "#6290C8",
} as const;
