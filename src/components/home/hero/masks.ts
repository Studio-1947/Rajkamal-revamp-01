/* Slab shapes: SVG masks (as CSS custom properties on .hv) so each card's top edge slopes towards the centre. */

const W = 200, H = 342, SLOPE = 34, R = 34, PHOTO_H = 800, PHOTO_R = 28;

function slopedPath(w: number, h: number, slope: number, r: number, br = r): string {
  const len = Math.hypot(w, slope), ux = (w / len) * r, uy = (slope / len) * r;
  return (
    `M0 ${r}Q0 0 ${ux} ${uy}L${w - ux} ${slope - uy}Q${w} ${slope} ${w} ${slope + r}` +
    `L${w} ${h - br}Q${w} ${h} ${w - br} ${h}L${br} ${h}Q0 ${h} 0 ${h - br}Z`
  );
}

function svgUrl(w: number, h: number, d: string, mirror: boolean, stretch: boolean): string {
  const flip = mirror ? ` transform="matrix(-1 0 0 1 ${w} 0)"` : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${stretch ? ' preserveAspectRatio="none"' : ""}><path${flip} d="${d}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/* the photo outline is sized by width only, so each card ratio (phone / laptop / large) gets the matching slope */
function photoMask(cardH: number, mirror: boolean): string {
  const slope = (SLOPE / H) * cardH * ((W - 12) / W);
  return svgUrl(W, PHOTO_H, slopedPath(W, PHOTO_H, slope, PHOTO_R, 0), mirror, false);
}

/** --card-l/r, --pm-l/r-sm/md/lg, read by public/home-v2/hero.css */
export function maskVars(): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [side, mirror] of [["l", false], ["r", true]] as const) {
    vars[`--card-${side}`] = svgUrl(W, H, slopedPath(W, H, SLOPE, R), mirror, true);
    vars[`--pm-${side}-sm`] = photoMask(210, mirror);
    vars[`--pm-${side}-md`] = photoMask(290, mirror);
    vars[`--pm-${side}-lg`] = photoMask(H, mirror);
  }
  return vars;
}
