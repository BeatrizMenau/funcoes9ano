/* Utilitários de escrita matemática e motor de gráficos (SVG, sem bibliotecas). */
const $ = (s, el = document) => el.querySelector(s);
const fmt = (n, d = 2) => String(Math.round(n * 10 ** d) / 10 ** d + 0).replace('-', '−').replace('.', ',');
const euro = n => n.toFixed(2).replace('.', ',') + ' €';
const frac = (n, d) => `<span class="f"><span>${n}</span><span>${d}</span></span>`;
const mdc = (a, b) => b ? mdc(b, a % b) : Math.abs(a);
/* número racional como inteiro ou fração irredutível */
function rat(n, d = 1) {
  const g = mdc(n, d) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; }
  return d === 1 ? fmt(n) : (n < 0 ? '−' : '') + frac(Math.abs(n), d);
}
/* escreve ax + b sem "1x", "+ −" ou "+ 0" */
function expr(a, b = 0, v = '<i>x</i>') {
  const t = a === 0 ? '' : (a === 1 ? '' : a === -1 ? '−' : fmt(a)) + v;
  if (!t) return fmt(b);
  return t + (b > 0 ? ' + ' + fmt(b) : b < 0 ? ' − ' + fmt(-b) : '');
}
const tabela = (nx, xs, ny, ys) => `<table><tr><th>${nx}</th>${xs.map(v => `<td>${v}</td>`).join('')}</tr><tr><th>${ny}</th>${ys.map(v => `<td>${v}</td>`).join('')}</tr></table>`;

let nGraf = 0;
/* devolve o código SVG de um gráfico */
function grafico(o) {
  const { x = [-5, 5], y = [-5, 5], xs = 1, ys = 1, w = 440, h = 340, xl = 'x', yl = 'y', curvas = [], pontos = [], extra, desc = 'Gráfico de uma função' } = o;
  const [x0, x1] = x, [y0, y1] = y, E = 40, D = 14, T = 24, B = 30;
  const X = v => E + (v - x0) / (x1 - x0) * (w - E - D), Y = v => h - B - (v - y0) / (y1 - y0) * (h - T - B);
  const L = (a, b, c, d, s, sw = 1, da = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${s}" stroke-width="${sw}" stroke-dasharray="${da}"/>`;
  const Tx = (a, b, t, an = 'middle', cor = 'var(--mut)', peso = 400) => `<text x="${a}" y="${b}" font-size="12" font-weight="${peso}" text-anchor="${an}" fill="${cor}">${t}</text>`;
  const ex = Math.min(Math.max(0, x0), x1), ey = Math.min(Math.max(0, y0), y1);
  let s = '';
  for (let v = Math.ceil(x0 / xs) * xs; v <= x1 + 1e-9; v += xs) s += L(X(v), Y(y0), X(v), Y(y1), 'var(--grid)') + (v !== ex ? Tx(X(v), Math.min(Y(ey) + 15, h - 17), fmt(v)) : '');
  for (let v = Math.ceil(y0 / ys) * ys; v <= y1 + 1e-9; v += ys) s += L(X(x0), Y(v), X(x1), Y(v), 'var(--grid)') + (v !== ey ? Tx(X(ex) - 5, Y(v) + 4, fmt(v), 'end') : '');
  s += L(X(x0), Y(ey), X(x1), Y(ey), 'var(--mut)', 1.5) + L(X(ex), Y(y0), X(ex), Y(y1), 'var(--mut)', 1.5);
  if (x0 <= 0 && y0 <= 0) s += Tx(X(0) - 7, Y(0) + 15, '0');
  s += Tx(w - D, h - 3, xl, 'end', 'var(--ink)', 700) + Tx(4, 13, yl, 'start', 'var(--ink)', 700);
  const id = 'rec' + (++nGraf);
  s += `<clipPath id="${id}"><rect x="${X(x0)}" y="${Y(y1) - 2}" width="${X(x1) - X(x0)}" height="${Y(y0) - Y(y1) + 4}"/></clipPath>`;
  const lim = v => Math.max(y0 - (y1 - y0), Math.min(y1 + (y1 - y0), v));
  for (const c of curvas) {
    let pts = c.dados;
    if (!pts) { const [a, b] = c.int || x; pts = []; for (let i = 0; i <= 300; i++) { const v = a + (b - a) * i / 300; pts.push([v, c.f(v)]); } }
    const d = pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(lim(p[1])).toFixed(1)).join('');
    s += `<path d="${d}" clip-path="url(#${id})" fill="none" stroke="${c.cor || 'var(--ac)'}" stroke-width="${c.sw || 3}" stroke-dasharray="${c.da || ''}"/>`;
  }
  if (extra) s += extra(X, Y, L, Tx);
  for (const [px, py, t] of pontos) if (px >= x0 && px <= x1 && py >= y0 && py <= y1)
    s += `<circle cx="${X(px)}" cy="${Y(py)}" r="5.5" fill="var(--warm)"/>` + (t ? Tx(X(px) + (X(px) > w - 90 ? -8 : 8), Y(py) - 8, t, X(px) > w - 90 ? 'end' : 'start', 'var(--warm)', 700) : '');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${desc}">${s}</svg>`;
}
