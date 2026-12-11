/* Conteúdo e interatividade de cada módulo. Cada módulo tem html e, se preciso, iniciar(). */
const sl = (id, rotulo, min, max, step, val) => `<label for="${id}">${rotulo} <b id="${id}v"></b></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}">`;
/* liga os sliders a uma função de atualização */
function ligar(ids, fn) {
  const up = () => { const v = ids.map(i => +$('#' + i).value); ids.forEach((i, n) => $('#' + i + 'v').textContent = fmt(v[n])); fn(...v); };
  ids.forEach(i => $('#' + i).addEventListener('input', up)); up();
}
const passos = (titulo, lista) => `<div class="card exemplo"><span class="eyebrow">Exemplo resolvido</span><h3>${titulo}</h3><ol class="passos" data-passos='${JSON.stringify(lista).replace(/'/g, '&#39;')}'></ol><button class="passo">Mostrar o primeiro passo</button></div>`;
const prever = (pergunta, resposta) => `<details class="ideia"><summary><b>Pensa primeiro:</b> ${pergunta}</summary><p>${resposta}</p></details>`;
const mini = (f, o = {}) => grafico({ w: 200, h: 170, x: [-4, 4], y: [-4, 4], ys: 2, xs: 2, curvas: [{ f, int: o.int }], ...o });

/* ---------- exemplos do dia a dia ---------- */
const REAIS = {
  taxi: { nome: '🚕 Táxi', historia: 'Pagas uma taxa inicial (bandeirada) e um valor por cada quilómetro. Valores fictícios.', vi: 'distância <i>d</i> (km)', vd: 'preço <i>C</i> (€)', dom: 'd ≥ 0',
    sl: [['r1', 'Bandeirada (€):', 0, 6, .5, 3.5], ['r2', 'Preço por km (€):', .2, 1.5, .1, .6]],
    ver: (b, a) => ({ e: `<i>C</i>(<i>d</i>) = ${expr(a, b, '<i>d</i>')}`, f: d => a * d + b, xs: [0, 2, 5, 10, 15], x: [0, 15], y: [0, 30], st: [3, 5], xl: 'km', yl: '€', tipo: b ? 'Função <b>afim</b>: o preço começa na bandeirada e cresce sempre ao mesmo ritmo.' : 'Sem bandeirada, passa a ser proporcionalidade direta.' }) },
  bateria: { nome: '🔋 Bateria', historia: 'O telemóvel começa com 100% e, a ver vídeos, gasta sempre a mesma percentagem por hora (modelo simplificado).', vi: 'tempo <i>t</i> (h)', vd: 'bateria <i>B</i> (%)', dom: '0 ≤ t ≤ instante em que chega a 0%',
    sl: [['r1', 'Gasto por hora (%):', 5, 25, 5, 10]],
    ver: g => ({ e: `<i>B</i>(<i>t</i>) = 100 − ${g}<i>t</i>`, f: t => 100 - g * t, int: [0, Math.min(20, 100 / g)], xs: [0, 1, 2, 3, 4], x: [0, 20], y: [0, 100], st: [2, 20], xl: 'h', yl: '%', tipo: `Função afim <b>decrescente</b>. O zero é <i>t</i> = ${fmt(100 / g, 1)} h: é quando o telemóvel se desliga.` }) },
  compras: { nome: '🛒 Compras', historia: 'Compras pastéis de nata, todos ao mesmo preço.', vi: 'número de pastéis <i>n</i>', vd: 'total <i>P</i> (€)', dom: 'n = 0, 1, 2, 3, … (não há meio pastel!)',
    sl: [['r1', 'Preço de cada um (€):', .8, 2, .1, 1.2]],
    ver: p => ({ e: `<i>P</i>(<i>n</i>) = ${fmt(p)}<i>n</i>`, f: n => p * n, disc: 10, xs: [0, 1, 2, 4, 6], x: [0, 10], y: [0, 20], st: [1, 4], xl: 'pastéis', yl: '€', tipo: '<b>Proporcionalidade direta</b>. O gráfico são só pontos, porque o domínio tem apenas números inteiros.' }) },
  desporto: { nome: '⚽ Desporto', historia: 'Perto do ponto mais alto, a trajetória de uma bola tem a forma de uma parábola. Medimos a partir desse ponto.', vi: 'distância horizontal <i>x</i> ao ponto mais alto (m)', vd: 'altura <i>h</i> em relação ao ponto mais alto (m)', dom: '−4 ≤ x ≤ 4',
    sl: [['r1', 'Curvatura a:', -.5, -.05, .05, -.25]],
    ver: a => ({ e: `<i>h</i>(<i>x</i>) = ${fmt(a)}<i>x</i>²`, f: x => a * x * x, int: [-4, 4], xs: [-4, -2, 0, 2, 4], x: [-5, 5], y: [-9, 1], st: [1, 1], xl: 'm', yl: 'm', tipo: 'Função <b>quadrática</b>. O máximo é 0 (o ponto mais alto); valores negativos significam "abaixo desse ponto".' }) },
  poupanca: { nome: '🐷 Poupança', historia: 'Tens algum dinheiro guardado e juntas a mesma quantia todos os meses.', vi: 'número de meses <i>m</i>', vd: 'dinheiro <i>S</i> (€)', dom: 'm = 0, 1, 2, 3, …',
    sl: [['r1', 'Valor inicial (€):', 0, 100, 10, 40], ['r2', 'Poupança mensal (€):', 5, 30, 5, 15]],
    ver: (b, a) => ({ e: `<i>S</i>(<i>m</i>) = ${expr(a, b, '<i>m</i>')}`, f: m => a * m + b, disc: 12, xs: [0, 1, 2, 6, 12], x: [0, 12], y: [0, 480], st: [1, 60], xl: 'meses', yl: '€', tipo: 'Função afim <b>crescente</b>: cada mês soma sempre o mesmo valor.' }) },
  temperatura: { nome: '🌡️ Temperatura', historia: 'Registo das temperaturas num dia de inverno (dados fictícios).', vi: 'hora <i>t</i> (h)', vd: 'temperatura <i>T</i> (°C)', dom: '0 ≤ t ≤ 24', sl: [['r1', 'Hora do dia:', 0, 24, 1, 11]],
    ver: h => { const i = TEMP.findIndex((p, k) => k && h <= p[0]) || 1, [a, b] = TEMP[Math.max(0, i - 1)], [c, d] = TEMP[i], T = b + (d - b) * (h - a) / (c - a);
      return { e: 'Não há uma expressão simples: a função é dada pelo <b>gráfico</b>.', xs: [0, 5, 8, 15, 24], vals: ['2', '−3', '0', '10', '3'], svg: grafTemp([[h, T, `${fmt(T, 1)} °C`]]), tipo: `Às ${h} h estão ${fmt(T, 1)} °C. Mínimo: −3 °C (5 h). Máximo: 10 °C (15 h).` }; } },
};
function iniciarReais() {
  const abrir = k => {
    const r = REAIS[k];
    document.querySelectorAll('#reais button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
    $('#real').innerHTML = `<div class="card"><h3>${r.nome}</h3><p>${r.historia}</p><p><b>Variável independente:</b> ${r.vi}<br><b>Variável dependente:</b> ${r.vd}<br><b>Domínio:</b> ${r.dom}</p>${r.sl.map(s => sl(...s)).join('')}<div class="big" id="rE"></div><div id="rT"></div></div><div class="card"><div id="rG"></div><div class="ideia" id="rI" aria-live="polite"></div></div>`;
    ligar(r.sl.map(s => s[0]), (...v) => {
      const m = r.ver(...v);
      $('#rE').innerHTML = m.e; $('#rI').innerHTML = m.tipo;
      $('#rT').innerHTML = tabela(r.vi.replace(/ \(.*/, ''), m.xs, r.vd.replace(/ \(.*/, '').replace(/ em relação.*/, ''), m.vals || m.xs.map(x => fmt(m.f(x))));
      $('#rG').innerHTML = m.svg || grafico({ x: m.x, y: m.y, xs: m.st[0], ys: m.st[1], xl: m.xl, yl: m.yl, curvas: m.disc ? [] : [{ f: m.f, int: m.int }], pontos: m.disc ? Array.from({ length: m.disc + 1 }, (_, n) => [n, m.f(n)]) : [] });
    });
  };
  $('#reais').innerHTML = Object.entries(REAIS).map(([k, r]) => `<button data-k="${k}">${r.nome}</button>`).join('');
  $('#reais').onclick = e => { const b = e.target.closest('button'); if (b) abrir(b.dataset.k); };
  abrir('taxi');
}

/* ---------- diagramas de setas ---------- */
function setas(A, B, pares) {
  const py = (n, i) => 40 + i * (130 / Math.max(1, n - 1));
  const no = (t, x, y) => `<circle cx="${x}" cy="${y}" r="17" fill="var(--card)" stroke="var(--ac)" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" fill="var(--ink)">${t}</text>`;
  return `<svg viewBox="0 0 260 200" style="max-width:300px" role="img" aria-label="Diagrama de setas: ${pares.map(p => A[p[0]] + ' para ' + B[p[1]]).join(', ')}"><text x="45" y="14" text-anchor="middle" fill="var(--mut)">A</text><text x="215" y="14" text-anchor="middle" fill="var(--mut)">B</text><defs><marker id="seta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--warm)"/></marker></defs>${pares.map(([i, j]) => `<line x1="63" y1="${py(A.length, i)}" x2="196" y2="${py(B.length, j)}" stroke="var(--warm)" stroke-width="2" marker-end="url(#seta)"/>`).join('')}${A.map((t, i) => no(t, 45, py(A.length, i))).join('')}${B.map((t, i) => no(t, 215, py(B.length, i))).join('')}</svg>`;
}
const DIAGRAMAS = [
  [[1, 2, 3], [2, 4, 6], [[0, 0], [1, 1], [2, 2]], true, 'Cada elemento de A tem exatamente uma seta.'],
  [[1, 2, 3], [5, 7], [[0, 0], [1, 0], [2, 1]], true, 'Dois objetos com a mesma imagem é permitido: de cada elemento de A sai só uma seta.'],
  [[1, 2, 3], [4, 5, 6], [[0, 0], [0, 1], [1, 1], [2, 2]], false, 'Do 1 saem duas setas: teria duas imagens.'],
  [[1, 2, 3], [8, 9], [[0, 0], [2, 1]], false, 'O 2 não tem imagem. Todos os elementos de A têm de ter uma.'],
];

const MODULOS = [
{ id: 'm1', icone: '🔗', titulo: 'O que é uma função?', resumo: 'Relações, variáveis e correspondências', html: `
<div class="sit">🥤 Numa máquina de venda automática carregas num botão e sai <b>uma</b> bebida. Se o mesmo botão desse ora água, ora sumo, a máquina estava avariada. Uma função é uma "máquina que não se engana".</div>
<div class="card"><h3>A máquina de funções</h3><p>Escolhe um número para entrar na máquina "× 2 e depois + 1".</p>${sl('mq', 'Entra:', -5, 10, 1, 3)}<div class="big" id="mqr" aria-live="polite"></div></div>
<div class="ideia"><b>Em linguagem matemática:</b> uma <b>função</b> de A em B é uma correspondência que associa a <b>cada</b> elemento de A <b>um e um só</b> elemento de B. Uma <b>relação</b> é qualquer correspondência; só algumas relações são funções.</div>
<h2>É função ou não?</h2><div class="cols" id="diag"></div>
<h2>Quem depende de quem?</h2>
<div class="card"><p>Na máquina, tu escolhes o número que entra: é a <b>variável independente</b> (<i>x</i>). O que sai depende dele: é a <b>variável dependente</b> (<i>y</i>). Escrevemos <i>y</i> = <i>f</i>(<i>x</i>).</p>
${prever('Num carregamento de telemóvel, qual é a variável independente: o tempo ou a percentagem de bateria?', 'O tempo. A percentagem depende do tempo que o telemóvel esteve a carregar.')}</div>`,
  iniciar() {
    ligar(['mq'], x => $('#mqr').innerHTML = `${fmt(x)} → <b>2 × ${x < 0 ? '(' + fmt(x) + ')' : x} + 1</b> → ${fmt(2 * x + 1)}`);
    $('#diag').innerHTML = DIAGRAMAS.map(([A, B, p], i) => `<div class="card" data-d="${i}">${setas(A, B, p)}<div class="chips"><button data-r="true">É função</button><button data-r="false">Não é</button></div><div class="fb" aria-live="polite"></div></div>`).join('');
    $('#diag').onclick = e => { const b = e.target.closest('button'); if (!b) return; const c = b.closest('[data-d]'), d = DIAGRAMAS[c.dataset.d], ok = (b.dataset.r === 'true') === d[3];
      c.querySelectorAll('button').forEach(x => x.classList.remove('right', 'wrong')); b.classList.add(ok ? 'right' : 'wrong');
      const fb = $('.fb', c); fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = ok ? '<b>Certo!</b> ' + d[4] : '<b>Ainda não.</b> Conta quantas setas saem de cada elemento de A.'; };
  } },

{ id: 'm2', icone: '🔀', titulo: 'Como representar uma função?', resumo: 'Tabela, gráfico e expressão', html: `
<div class="sit">🚲 Alugar uma bicicleta custa 2 € mais 3 € por hora. Podemos contar esta história de três formas, e todas dizem o mesmo.</div>
<div class="card">${sl('t', 'Horas de aluguer:', 0, 6, 1, 2)}<div class="cols"><div><h3>1. Expressão</h3><div class="big" id="tE" aria-live="polite"></div></div><div><h3>2. Tabela</h3><div id="tT"></div></div><div><h3>3. Gráfico</h3><div id="tG"></div></div></div><p class="mut">Cada coluna da tabela é um ponto (x, y) do gráfico.</p></div>
${passos('Do enunciado ao gráfico', ['Identificar as variáveis: x = número de horas; y = preço em euros.', 'Escrever a expressão: y = 3x + 2.', 'Fazer a tabela: x = 0, 1, 2 dá y = 2, 5, 8.', 'Marcar os pontos (0, 2), (1, 5), (2, 8) num referencial.', 'Como o tempo pode ser qualquer valor positivo, unem-se os pontos.'])}
<h2>Liga cada expressão ao seu gráfico</h2><div class="card" id="par1"></div>
<h2>Liga cada expressão à sua tabela</h2><div class="card" id="par2"></div>`,
  iniciar() {
    ligar(['t'], t => { $('#tE').innerHTML = `<i>y</i> = 3<i>x</i> + 2<br><span class="mut">3 × ${t} + 2 = <b>${3 * t + 2} €</b></span>`;
      $('#tT').innerHTML = tabela('<i>x</i> (h)', [0, 1, 2, 3, 4, 5, 6].map(v => v === t ? `<b>▸${v}</b>` : v), '<i>y</i> (€)', [0, 1, 2, 3, 4, 5, 6].map(v => 3 * v + 2));
      $('#tG').innerHTML = grafico({ x: [0, 6], y: [0, 20], ys: 4, w: 300, h: 260, xl: 'h', yl: '€', curvas: [{ f: x => 3 * x + 2 }], pontos: [[t, 3 * t + 2, `(${t}, ${3 * t + 2})`]] }); });
    associar($('#par1'), 'm2-a', [['<i>y</i> = <i>x</i> + 1', mini(x => x + 1)], ['<i>y</i> = −<i>x</i> + 1', mini(x => 1 - x)], ['<i>y</i> = 2<i>x</i>', mini(x => 2 * x)], ['<i>y</i> = −2', mini(() => -2)]]);
    associar($('#par2'), 'm2-b', [['<i>y</i> = 2<i>x</i>', [0, 2, 4]], ['<i>y</i> = <i>x</i> + 2', [2, 3, 4]], ['<i>y</i> = <i>x</i>²', [0, 1, 4]], ['<i>y</i> = 4 − <i>x</i>', [4, 3, 2]]].map(([e, v]) => [e, tabela('<i>x</i>', [0, 1, 2], '<i>y</i>', v)]));
  } },

{ id: 'm3', icone: '🔍', titulo: 'Interpretar funções', resumo: 'Imagens, domínio, zeros e variação', html: `
<div class="sit">🌡️ O gráfico mostra a temperatura num dia de inverno. Move o ponto e descobre o que se passou.</div>
<div class="card">${sl('h', 'Hora <i>x</i>:', 0, 24, .5, 11)}<div id="iG"></div><div class="ideia" id="iT" aria-live="polite"></div></div>
${prever('A que horas gelou (temperatura abaixo de 0 °C)?', 'Entre as 2 h e as 8 h, onde o gráfico está abaixo do eixo horizontal.')}
<div class="cols">
<div class="card"><h3>Objeto e imagem</h3><p>Se <i>f</i>(11) = 6, então 11 é um <b>objeto</b> e 6 é a sua <b>imagem</b>.</p></div>
<div class="card"><h3>Domínio e contradomínio</h3><p><b>Domínio:</b> todos os objetos (aqui, de 0 a 24). <b>Contradomínio:</b> todas as imagens (de −3 a 10). Cuidado: o <b>conjunto de chegada</b> pode ter elementos que não são imagem de ninguém.</p></div>
<div class="card"><h3>Zeros</h3><p>São os objetos com imagem 0: <i>f</i>(<i>x</i>) = 0. No gráfico, onde se cruza o eixo <i>Ox</i>.</p></div>
<div class="card"><h3>Crescer e decrescer</h3><p>Lendo da esquerda para a direita: se o gráfico sobe, a função é <b>crescente</b>; se desce, é <b>decrescente</b>.</p></div></div>
${passos('Ler um gráfico: objetos com imagem 5', ['Procurar o 5 no eixo vertical (o eixo das imagens).', 'Traçar uma reta horizontal y = 5.', 'Marcar os pontos onde corta o gráfico: há dois.', 'Descer até ao eixo horizontal: os objetos são 10,5 e 20.'])}`,
  iniciar() { ligar(['h'], h => {
      const i = Math.max(1, TEMP.findIndex(p => p[0] >= h)), [a, b] = TEMP[i - 1], [c, d] = TEMP[i], T = b + (d - b) * (h - a) / (c - a);
      $('#iG').innerHTML = grafTemp([[h, T, `(${fmt(h)}; ${fmt(T, 1)})`]]);
      const viragem = h === 5 ? 'atinge o <b>mínimo</b>' : h === 15 ? 'atinge o <b>máximo</b>' : h < 5 || h > 15 ? 'está a <b>descer</b> (função decrescente)' : 'está a <b>subir</b> (função crescente)';
      $('#iT').innerHTML = `Objeto: <b>${fmt(h)}</b> · Imagem: <b>${fmt(T, 1)}</b><br>A temperatura ${viragem}.${Math.abs(T) < 1e-9 ? ` <br>🎯 Encontraste um <b>zero</b>: x = ${fmt(h)}.` : ''}`;
    }); } },

{ id: 'm4', icone: '📏', titulo: 'Proporcionalidade direta', resumo: 'f(x) = kx e o declive', html: `
<div class="sit">🍎 As maçãs custam sempre o mesmo por quilo. O dobro dos quilos, o dobro do preço. Zero quilos, zero euros.</div>
<div class="cols"><div class="card">${sl('k', 'Preço por kg, <i>k</i> (€):', .5, 4, .5, 2)}<div class="big" id="kE"></div><div id="kT"></div><div class="ideia" id="kI" aria-live="polite"></div></div><div class="card" id="kG"></div></div>
${prever('O que acontece à reta quando k aumenta? Experimenta antes de abrir.', 'Fica mais inclinada. Continua sempre a passar na origem (0, 0).')}
<div class="ideia"><b>Formalmente:</b> <i>f</i>(<i>x</i>) = <i>kx</i>, com ${frac('<i>y</i>', '<i>x</i>')} = <i>k</i> constante (para <i>x</i> ≠ 0). A <i>k</i> chamamos constante de proporcionalidade; no gráfico é o <b>declive</b>: quanto sobe <i>y</i> quando <i>x</i> aumenta 1.</div>
${passos('3 kg de peras custam 5,40 €. Quanto custam 5 kg?', ['Calcular a constante: k = 5,40 : 3 = 1,80 € por kg.', 'Escrever a função: f(x) = 1,80x.', 'Calcular: f(5) = 1,80 × 5 = 9,00 €.'])}`,
  iniciar() { ligar(['k'], k => {
      $('#kE').innerHTML = `<i>f</i>(<i>x</i>) = ${expr(k)}`;
      $('#kT').innerHTML = tabela('<i>x</i> (kg)', [0, 1, 2, 3, 4], '<i>y</i> (€)', [0, 1, 2, 3, 4].map(x => fmt(k * x)));
      $('#kI').innerHTML = `Por cada 1 kg a mais, o preço sobe <b>${fmt(k)} €</b>. ${frac(fmt(3 * k), 3)} = ${fmt(k)}`;
      $('#kG').innerHTML = grafico({ x: [0, 5], y: [0, 20], ys: 2, xl: 'kg', yl: '€', curvas: [{ f: x => k * x }], pontos: [[1, k], [2, 2 * k]], extra: (X, Y, L, T) => L(X(1), Y(k), X(2), Y(k), 'var(--warm)', 2, '4 3') + L(X(2), Y(k), X(2), Y(2 * k), 'var(--warm)', 2, '4 3') + T(X(1.5), Y(k) + 14, '+1') + T(X(2) + 5, Y(1.5 * k) + 4, '+' + fmt(k), 'start') });
    }); } },

{ id: 'm5', icone: '📈', titulo: 'Funções afins', resumo: 'f(x) = ax + b', html: `
<div class="sit">🚕 No táxi, mesmo antes de andar já deves a bandeirada. Depois, cada quilómetro custa o mesmo.</div>
<div class="cols"><div class="card">${sl('a', 'Parâmetro <i>a</i>:', -4, 4, .5, 1)}${sl('b', 'Parâmetro <i>b</i>:', -6, 6, 1, 2)}<div class="big" id="aE"></div><div id="aT"></div><div class="ideia" id="aI" aria-live="polite"></div></div><div class="card" id="aG"></div></div>
${prever('Mexe só no b. O que muda e o que fica igual?', 'A reta sobe ou desce, mas mantém a inclinação. O b é a ordenada do ponto onde corta o eixo Oy: f(0) = b.')}
${prever('Mexe só no a. Quando é que a função decresce?', 'Quando a < 0. Se a > 0 cresce e se a = 0 é constante.')}
<div class="card"><h3>Linear ou afim?</h3><table><tr><th>Função</th><th>Expressão</th><th>Gráfico</th></tr><tr><td>Linear</td><td><i>ax</i></td><td>reta que passa na origem</td></tr><tr><td>Afim</td><td><i>ax</i> + <i>b</i></td><td>reta que corta <i>Oy</i> em (0, <i>b</i>)</td></tr></table><p>Toda a função linear é afim (com <i>b</i> = 0), mas nem toda a afim é linear. Com <i>a</i> ≠ 0, a linear é a proporcionalidade direta.</p></div>
${passos('Descobrir a expressão a partir de dois pontos: (0, 3) e (2, 7)', ['O ponto (0, 3) dá diretamente b = 3.', 'Declive: a = variação de y a dividir pela variação de x = (7 − 3) : (2 − 0) = 2.', 'Expressão: f(x) = 2x + 3.', 'Verificar: f(2) = 2 × 2 + 3 = 7. ✔'])}
<h2>Desafio: acerta na reta</h2><div class="card"><p>Ajusta <i>a</i> e <i>b</i> acima até a tua reta passar nos dois pontos laranja.</p><button id="novoDes">Novos pontos</button><div class="fb" id="desFb" aria-live="polite"></div></div>`,
  iniciar() {
    let alvo = null;
    const desenhar = (a, b) => {
      $('#aE').innerHTML = `<i>f</i>(<i>x</i>) = ${expr(a, b)}`;
      $('#aT').innerHTML = tabela('<i>x</i>', [-2, -1, 0, 1, 2].map(v => fmt(v)), '<i>y</i>', [-2, -1, 0, 1, 2].map(x => fmt(a * x + b)));
      $('#aI').innerHTML = `${a > 0 ? 'Função <b>crescente</b>' : a < 0 ? 'Função <b>decrescente</b>' : 'Função <b>constante</b>'}. Corta <i>Oy</i> em (0, ${fmt(b)}). ${a ? `Zero: <i>x</i> = ${rat(-b * 2, a * 2)}.` : b ? 'Não tem zeros.' : 'Todos os valores são zeros.'}<br>${b ? 'É afim, não linear.' : 'É linear.'}`;
      $('#aG').innerHTML = grafico({ x: [-6, 6], y: [-8, 8], ys: 2, curvas: [{ f: x => a * x + b }], pontos: [[0, b], ...(alvo ? alvo.map(p => [p[0], p[1], 'alvo']) : [])] });
      if (alvo) { const ok = alvo.every(([x, y]) => a * x + b === y); const f = $('#desFb'); f.className = 'fb ' + (ok ? 'ok' : 'no');
        f.innerHTML = ok ? `<b>Conseguiste!</b> f(x) = ${expr(a, b)} passa nos dois pontos.` : `A tua reta passa em ${alvo.filter(([x, y]) => a * x + b === y).length} de 2 pontos. Pensa: quanto sobe y entre os dois pontos?`; if (ok) marcar('m5-des'); }
    };
    ligar(['a', 'b'], desenhar);
    $('#novoDes').onclick = () => { let a, b; do { a = Math.floor(Math.random() * 7) - 3; b = Math.floor(Math.random() * 7) - 3; } while (!a || (a === +$('#a').value && b === +$('#b').value)); alvo = [[-1, b - a], [2, 2 * a + b]]; desenhar(+$('#a').value, +$('#b').value); };
  } },

{ id: 'm6', icone: '⚖️', titulo: 'Proporcionalidade inversa', resumo: 'f(x) = k sobre x', html: `
<div class="sit">🍕 Uma pizza de 12 € é dividida por um grupo. Quantas mais pessoas, menos paga cada uma. Mas pessoas × preço de cada uma dá sempre 12 €.</div>
<div class="cols"><div class="card">${sl('c', 'Valor da conta, <i>k</i> (€):', 6, 36, 6, 12)}${sl('p', 'Número de pessoas, <i>x</i>:', 1, 12, 1, 3)}<div class="big" id="cE"></div><div class="ideia" id="cI" aria-live="polite"></div><div id="cT"></div></div><div class="card"><div id="cG"></div><p class="mut">O retângulo sombreado tem sempre área k.</p></div></div>
${prever('Se o número de pessoas passar para o dobro, o que acontece ao que cada uma paga?', 'Passa para metade, porque o produto tem de continuar igual.')}
<div class="ideia"><b>Formalmente:</b> <i>x</i> × <i>y</i> = <i>k</i>, ou seja, <i>f</i>(<i>x</i>) = ${frac('<i>k</i>', '<i>x</i>')}, com <i>k</i> &gt; 0 e <i>x</i> &gt; 0. O gráfico é um ramo de <b>hipérbole</b>: aproxima-se dos eixos sem lhes tocar. Por isso não tem zeros.</div>
${passos('A 50 km/h uma viagem demora 3 h. E a 75 km/h?', ['Velocidade e tempo são inversamente proporcionais (a distância é fixa).', 'Constante: k = 50 × 3 = 150 km.', 'Função: t(v) = 150 : v.', 't(75) = 150 : 75 = 2 h.'])}`,
  iniciar() { ligar(['c', 'p'], (k, x) => {
      const y = k / x, ex = Number.isInteger(Math.round(y * 1e6) / 1e4);
      $('#cE').innerHTML = `<i>f</i>(<i>x</i>) = ${frac(k, '<i>x</i>')}`;
      $('#cI').innerHTML = `Cada pessoa paga ${frac(k, x)} ${ex ? '=' : '≈'} <b>${euro(y)}</b><br>${x} × ${rat(k, x)} = ${k}`;
      const xs = [1, 2, 3, 4, 6, 12]; $('#cT').innerHTML = tabela('<i>x</i>', xs, '<i>y</i>', xs.map(v => rat(k, v)));
      $('#cG').innerHTML = grafico({ x: [0, 12], y: [0, 36], ys: 4, xl: 'pessoas', yl: '€', curvas: [{ f: v => k / v, int: [k / 40, 12] }], pontos: [[x, y]], extra: (X, Y) => `<rect x="${X(0)}" y="${Y(y)}" width="${X(x) - X(0)}" height="${Y(0) - Y(y)}" fill="var(--warm)" opacity=".18"/>` });
    }); } },

{ id: 'm7', icone: '🏀', titulo: 'Funções quadráticas', resumo: 'f(x) = ax² e a parábola', html: `
<div class="sit">⛲ A água de uma fonte e uma bola no ar não andam em linha reta: desenham curvas chamadas <b>parábolas</b>.</div>
<div class="cols"><div class="card">${sl('q', 'Parâmetro <i>a</i>:', -3, 3, .25, 1)}<div class="big" id="qE"></div><div class="ideia" id="qI" aria-live="polite"></div><div id="qT"></div></div><div class="card"><div id="qG"></div><p class="mut">A tracejado: y = x², para comparares.</p></div></div>
${prever('O que muda quando a troca de sinal?', 'A concavidade vira ao contrário: os gráficos de a e −a são simétricos em relação ao eixo Ox.')}
${prever('Quando |a| aumenta, a parábola abre ou fecha?', 'Fecha: para o mesmo x, o y afasta-se mais de zero.')}
<div class="card"><h3>O que fica sempre igual em f(x) = ax² (a ≠ 0)</h3><ul><li>A expressão é um polinómio do 2.º grau.</li><li><b>Vértice</b> em (0, 0) e eixo de simetria <i>Oy</i>.</li><li>Um único <b>zero</b>: <i>x</i> = 0.</li><li><i>a</i> &gt; 0: mínimo 0. <i>a</i> &lt; 0: <b>máximo</b> 0.</li><li>Não é uma reta: ao contrário das afins, não sobe sempre ao mesmo ritmo.</li></ul></div>
${passos('Área de um canteiro quadrado', ['Variáveis: x = lado (m) e A = área (m²).', 'Função: A(x) = x². É da forma ax² com a = 1.', 'Como é um comprimento, o domínio é x > 0: só interessa metade da parábola.', 'A(2) = 4 m² e A(4) = 16 m². Dobrar o lado quadruplica a área.'])}`,
  iniciar() { ligar(['q'], a => {
      const n = Math.round(a * 4), cx = n ? (n === 4 ? '' : n === -4 ? '−' : rat(n, 4)) + '<i>x</i>²' : '0';
      $('#qv').innerHTML = rat(n, 4);
      $('#qE').innerHTML = `<i>f</i>(<i>x</i>) = ${cx}`;
      $('#qI').innerHTML = a ? `Concavidade para <b>${a > 0 ? 'cima' : 'baixo'}</b>. ${a > 0 ? 'Mínimo' : 'Máximo'}: 0.` : 'Com <i>a</i> = 0 deixa de ser quadrática: fica a função constante nula.';
      const xs = [-3, -2, -1, 0, 1, 2, 3]; $('#qT').innerHTML = tabela('<i>x</i>', xs.map(v => fmt(v)), '<i>y</i>', xs.map(x => rat(n * x * x, 4)));
      $('#qG').innerHTML = grafico({ x: [-5, 5], y: [-10, 10], ys: 2, curvas: [{ f: x => x * x, cor: 'var(--mut)', sw: 1.5, da: '5 5' }, { f: x => a * x * x }], pontos: [[0, 0, 'vértice']] });
    }); } },
];
/* atividades que contam para o progresso, além das perguntas */
const EXTRAS = { m2: ['m2-a', 'm2-b'], m5: ['m5-des'] };
