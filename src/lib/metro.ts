// Geometría de la línea de metro: de una lista de estaciones a paths SVG.
// 1) route():   une estaciones con tramos verticales, diagonales a 45° y horizontales.
// 2) offset():  desplaza la ruta en paralelo para dibujar varias líneas juntas.
// 3) toPath():  convierte la polilínea en un path con esquinas redondeadas.

export type P = { x: number; y: number };

/** Devuelve la polilínea y, para cada estación, su índice dentro de ella. */
export function route(stations: P[]): { pts: P[]; stationIdx: number[] } {
  if (stations.length === 0) return { pts: [], stationIdx: [] };
  const pts: P[] = [stations[0]];
  const stationIdx = [0];

  for (let i = 1; i < stations.length; i++) {
    const a = stations[i - 1];
    const b = stations[i];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const adx = Math.abs(dx);

    if (adx < 1 || Math.abs(dy) < 1) {
      // Recto (vertical u horizontal).
    } else if (adx <= Math.abs(dy) * 0.85) {
      // Vertical → diagonal 45° → vertical, centrado entre ambas estaciones.
      const mid = a.y + dy / 2;
      const half = (adx / 2) * Math.sign(dy);
      pts.push({ x: a.x, y: mid - half }, { x: b.x, y: mid + half });
    } else {
      // Sin altura suficiente para una diagonal: baja, cruza en horizontal y baja.
      const mid = a.y + dy / 2;
      pts.push({ x: a.x, y: mid }, { x: b.x, y: mid });
    }
    pts.push(b);
    stationIdx.push(pts.length - 1);
  }
  return { pts, stationIdx };
}

function norm(x: number, y: number): P {
  const l = Math.hypot(x, y) || 1;
  return { x: x / l, y: y / l };
}

/** Desplazamiento paralelo de la polilínea (uniones en inglete). */
export function offset(pts: P[], d: number): P[] {
  if (d === 0 || pts.length < 2) return pts.slice();
  const normals: P[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const t = norm(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
    normals.push({ x: -t.y, y: t.x });
  }
  return pts.map((p, i) => {
    const n1 = normals[Math.max(0, i - 1)];
    const n2 = normals[Math.min(normals.length - 1, i)];
    const m = norm(n1.x + n2.x, n1.y + n2.y);
    const k = d / Math.max(0.3, m.x * n1.x + m.y * n1.y);
    return { x: p.x + m.x * k, y: p.y + m.y * k };
  });
}

/** Path SVG con las esquinas redondeadas mediante curvas cuadráticas. */
export function toPath(pts: P[], radius: number): string {
  if (pts.length === 0) return "";
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const a = pts[i - 1];
    const p = pts[i];
    const b = pts[i + 1];
    const la = Math.hypot(a.x - p.x, a.y - p.y);
    const lb = Math.hypot(b.x - p.x, b.y - p.y);
    const r = Math.min(radius, la / 2, lb / 2);
    const p1 = { x: p.x + ((a.x - p.x) / la) * r, y: p.y + ((a.y - p.y) / la) * r };
    const p2 = { x: p.x + ((b.x - p.x) / lb) * r, y: p.y + ((b.y - p.y) / lb) * r };
    d += ` L ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${p.x.toFixed(1)} ${p.y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  return d + ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
}

/** Longitud acumulada de la polilínea en cada vértice. */
export function cumulative(pts: P[]): number[] {
  const out = [0];
  for (let i = 1; i < pts.length; i++) {
    out.push(out[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  }
  return out;
}
