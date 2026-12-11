/* Navegação, progresso, exercícios, atividades de associação e teste final. */
const CHAVE = 'funcoes-em-acao';
let estado = { feitos: [], melhor: null };
try { const s = JSON.parse(localStorage.getItem(CHAVE)); if (s && Array.isArray(s.feitos)) estado = s; } catch (e) { /* sem armazenamento: o progresso dura só esta visita */ }
const guardar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) {} };

const idsDe = m => [...EXERCICIOS[m].map((_, i) => `${m}-${i}`), ...(EXTRAS[m] || [])];
const fracao = m => idsDe(m).filter(i => estado.feitos.includes(i)).length / idsDe(m).length;
function marcar(id) { if (!estado.feitos.includes(id)) { estado.feitos.push(id); guardar(); atualizarProgresso(); } }
function atualizarProgresso() {
  const todos = MODULOS.flatMap(m => idsDe(m.id)), p = Math.round(100 * todos.filter(i => estado.feitos.includes(i)).length / todos.length);
  $('#barra').style.width = p + '%'; $('#pct').textContent = p + '%';
  MODULOS.forEach((m, i) => { const n = $(`#menu [data-m="${m.id}"]`); if (n) { const f = fracao(m.id); n.textContent = f === 1 ? '✓' : i + 1; n.classList.toggle('feito', f === 1); } });
}
const baralhar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function lerNumero(s) {
  const m = s.trim().replace(/\s|€|°C/g, '').replace(/−/g, '-').replace(/,/g, '.').match(/^([-+]?\d+(?:\.\d+)?)(?:\/([-+]?\d+(?:\.\d+)?))?$/);
  return m ? (m[2] === undefined ? +m[1] : +m[1] / +m[2]) : NaN;
}

/* Mostra uma pergunta. aoResponder(certa, explicação) devolve true para bloquear novas tentativas. */
function pergunta(box, e, aoResponder) {
  box.innerHTML = `<p>${e.q}</p>${e.g || ''}<div class="resp"></div><div class="fb" aria-live="polite"></div>`;
  const resp = $('.resp', box), fb = $('.fb', box);
  let fim = false;
  const mostrar = (ok, txt) => { fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = txt; };
  if (e.o) {
    resp.className = 'resp opts';
    baralhar(e.o.map((o, i) => ({ h: o[0], porque: o[1], ok: i === 0 }))).forEach(o => {
      const b = document.createElement('button'); b.innerHTML = o.h; b.dataset.ok = o.ok;
      b.onclick = () => { if (fim) return; fim = aoResponder(o.ok, o.porque, mostrar, b); };
      resp.append(b);
    });
  } else {
    resp.innerHTML = '<form><label>A tua resposta: <input type="text" autocomplete="off"></label> <button class="pri">Verificar</button></form>';
    const inp = $('input', resp);
    $('form', resp).onsubmit = ev => {
      ev.preventDefault(); if (fim) return;
      const v = lerNumero(inp.value);
      if (Number.isNaN(v)) return mostrar(false, 'Escreve um número, por exemplo 12, −3 ou 2,5.');
      const ok = Math.abs(v - e.r) < 0.005;
      const dica = Object.entries(e.erros).find(([k]) => Math.abs(v - +k) < 0.005);
      fim = aoResponder(ok, ok ? e.porque : dica ? dica[1] : 'Relê o enunciado e identifica o que é dado e o que é pedido.', mostrar, inp);
    };
  }
}

/* sequência de exercícios de um módulo (dificuldade progressiva) */
function exercicios(box, m) {
  const lista = EXERCICIOS[m];
  let n = Math.max(0, lista.findIndex((_, i) => !estado.feitos.includes(`${m}-${i}`)));
  const abrir = () => {
    box.innerHTML = '<div class="dots"></div><div class="q"></div>';
    const dots = () => { $('.dots', box).innerHTML = lista.map((_, i) => `<button data-i="${i}" class="${estado.feitos.includes(`${m}-${i}`) ? 'right' : ''}" ${i === n ? 'aria-current="step"' : ''} aria-label="Exercício ${i + 1}">${i + 1}</button>`).join(''); };
    dots();
    $('.dots', box).onclick = ev => { const b = ev.target.closest('button'); if (b) { n = +b.dataset.i; abrir(); } };
    pergunta($('.q', box), lista[n], (ok, porque, mostrar, el) => {
      el.classList.remove('wrong'); el.classList.add(ok ? 'right' : 'wrong');
      mostrar(ok, `<b>${ok ? 'Certo!' : 'Ainda não.'}</b> ${porque}${ok ? '' : ' Tenta outra vez.'}`);
      if (ok) { marcar(`${m}-${n}`); dots(); if (n < lista.length - 1) { const b = document.createElement('button'); b.className = 'pri'; b.textContent = 'Próximo →'; b.onclick = () => { n++; abrir(); }; $('.fb', box).append(document.createElement('br'), b); } }
      return ok;
    });
  };
  abrir();
}

/* atividade de associação: pares [esquerda, direita] */
function associar(box, id, pares) {
  const lado = (l, k) => `<div>${baralhar(pares.map((p, i) => i)).map(i => `<button data-l="${l}" data-i="${i}">${pares[i][k]}</button>`).join('')}</div>`;
  box.innerHTML = `<p class="mut">Toca num cartão à esquerda e depois no par à direita.</p><div class="match">${lado(0, 0)}${lado(1, 1)}</div><div class="fb" aria-live="polite"></div><button class="rep">Baralhar e repetir</button>`;
  let sel = null, certos = 0;
  const fb = $('.fb', box);
  $('.rep', box).onclick = () => associar(box, id, pares);
  $('.match', box).onclick = e => {
    const b = e.target.closest('button'); if (!b || b.classList.contains('right')) return;
    box.querySelectorAll('.wrong').forEach(x => x.classList.remove('wrong'));
    if (b.dataset.l === '0' || !sel) {
      if (b.dataset.l !== '0') { fb.className = 'fb no'; fb.textContent = 'Começa por um cartão da esquerda.'; return; }
      sel?.classList.remove('sel'); sel = b; b.classList.add('sel'); return;
    }
    const ok = sel.dataset.i === b.dataset.i;
    sel.classList.remove('sel');
    [sel, b].forEach(x => x.classList.add(ok ? 'right' : 'wrong'));
    if (ok) certos++;
    fb.className = 'fb ' + (ok ? 'ok' : 'no');
    fb.innerHTML = ok ? (certos === pares.length ? '<b>Tudo certo!</b> Associaste todos os pares.' : '<b>Certo!</b>') : `<b>Não combinam.</b> Substitui um valor de x (por exemplo 0 ou 1) em ${pares[sel.dataset.i][0]} e compara.`;
    if (certos === pares.length) marcar(id);
    sel = null;
  };
}

function iniciarPassos(raiz) {
  raiz.querySelectorAll('.exemplo').forEach(c => {
    const ol = $('.passos', c), lista = JSON.parse(ol.dataset.passos), b = $('.passo', c);
    b.onclick = () => {
      if (ol.children.length === lista.length) ol.innerHTML = '';
      else { const li = document.createElement('li'); li.textContent = lista[ol.children.length]; ol.append(li); }
      b.textContent = !ol.children.length ? 'Mostrar o primeiro passo' : ol.children.length === lista.length ? 'Esconder' : 'Passo seguinte';
    };
  });
}

function testeFinal(box) {
  let n = 0; const respostas = [];
  const abrir = () => {
    if (n === TESTE.length) return resultado();
    box.innerHTML = `<p class="eyebrow">Pergunta ${n + 1} de ${TESTE.length}</p><div class="mini"><i style="width:${100 * n / TESTE.length}%"></i></div><div class="q"></div>`;
    pergunta($('.q', box), TESTE[n][1], (ok, porque, mostrar, el) => {
      respostas.push({ ok, porque }); el.classList.add(ok ? 'right' : 'wrong');
      mostrar(ok, `<b>${ok ? 'Certo!' : 'Errado.'}</b> ${porque}<br>`);
      const b = document.createElement('button'); b.className = 'pri'; b.textContent = n === TESTE.length - 1 ? 'Ver resultado' : 'Seguinte →'; b.onclick = () => { n++; abrir(); };
      $('.fb', box).append(b);
      return true;
    });
  };
  const resultado = () => {
    const certas = respostas.filter(r => r.ok).length;
    estado.melhor = Math.max(certas, estado.melhor || 0); guardar();
    const rever = [...new Set(TESTE.filter((_, i) => !respostas[i].ok).map(t => t[0]))].sort();
    box.innerHTML = `<h2>${certas} em ${TESTE.length} ${certas >= 10 ? '🏆' : certas >= 7 ? '👏' : '💪'}</h2><p>Melhor resultado: ${estado.melhor} em ${TESTE.length}.</p>${rever.length ? '<p>Vale a pena rever:</p><div class="chips">' + rever.map(id => `<a class="btn" href="#/${id}">${MODULOS.find(m => m.id === id).titulo}</a>`).join('') + '</div>' : '<p><b>Excelente!</b> Dominas as funções do 9.º ano.</p>'}<p><button class="pri" id="rep">Repetir o teste</button></p>`;
    $('#rep').onclick = () => testeFinal(box);
  };
  box.innerHTML = `<p>${TESTE.length} perguntas sobre todos os módulos. Só tens uma tentativa em cada uma, e vês logo a explicação.${estado.melhor !== null ? ` O teu melhor resultado: <b>${estado.melhor}</b>.` : ''}</p><button class="pri" id="comecar">Começar</button>`;
  $('#comecar').onclick = abrir;
}

const PAGINAS = [['inicio', '🏠', 'Início'], ...MODULOS.map(m => [m.id, m.icone, m.titulo]), ['mundo', '🌍', 'Funções no mundo real'], ['teste', '🎓', 'Teste final']];
$('#menu').innerHTML = PAGINAS.map(([id, ic, t]) => `<a href="#/${id}"><span class="num" ${MODULOS.some(m => m.id === id) ? `data-m="${id}"` : ''}>${ic}</span>${t}</a>`).join('');

function mostrarPagina() {
  const id = PAGINAS.some(p => p[0] === location.hash.slice(2)) ? location.hash.slice(2) : 'inicio';
  const i = PAGINAS.findIndex(p => p[0] === id), main = $('#main'), m = MODULOS.find(x => x.id === id);
  let html;
  if (id === 'inicio') {
    const seguinte = MODULOS.find(x => fracao(x.id) < 1);
    html = `<div class="card hero"><h1>As funções explicam o mundo à tua volta</h1><p>Quanto custa o táxi? Quando acaba a bateria? Para onde vai a bola? Explora, mexe nos gráficos e descobre.</p><a class="btn" href="#/${seguinte ? seguinte.id : 'teste'}">${estado.feitos.length ? 'Continuar' : 'Começar'} →</a></div>
    <h2>Os teus módulos</h2><div class="cols mods">${MODULOS.map((x, k) => `<a class="card" href="#/${x.id}"><span class="eyebrow">Módulo ${k + 1}</span><h3>${x.icone} ${x.titulo}</h3><p class="mut">${x.resumo}</p><div class="mini"><i style="width:${100 * fracao(x.id)}%"></i></div></a>`).join('')}</div>
    <div class="cols"><a class="card btn" href="#/mundo">🌍 <b>Funções no mundo real</b><br>6 situações para explorar</a><a class="card btn" href="#/teste">🎓 <b>Teste final</b><br>${estado.melhor === null ? 'Mostra o que aprendeste' : 'Melhor: ' + estado.melhor + ' em ' + TESTE.length}</a></div>
    <p class="mut">O progresso fica guardado só neste dispositivo. <button id="apagar">Apagar progresso</button></p>`;
  } else if (m) {
    html = `<span class="eyebrow">Módulo ${i} de ${MODULOS.length}</span><h1>${m.titulo}</h1><p class="lead">${m.resumo}</p>${m.html}<h2>Agora tu</h2><div class="card" id="exs"></div>`;
  } else if (id === 'mundo') {
    html = '<h1>Funções no mundo real</h1><p class="lead">Escolhe uma situação, muda os valores e observa a tabela e o gráfico.</p><div class="chips" id="reais"></div><div class="cols" id="real"></div>';
  } else html = '<h1>Teste final</h1><div class="card" id="teste"></div>';
  const ant = PAGINAS[i - 1], seg = PAGINAS[i + 1];
  main.innerHTML = html + `<div class="rodape">${ant ? `<a class="btn" href="#/${ant[0]}">← ${ant[2]}</a>` : '<span></span>'}${seg ? `<a class="btn pri" href="#/${seg[0]}">${seg[2]} →</a>` : ''}</div>`;
  main.style.animation = 'none'; main.offsetWidth; main.style.animation = '';
  if (m) { m.iniciar?.(); iniciarPassos(main); exercicios($('#exs'), id); }
  if (id === 'mundo') iniciarReais();
  if (id === 'teste') testeFinal($('#teste'));
  if (id === 'inicio') $('#apagar').onclick = () => { if (confirm('Apagar todo o progresso?')) { estado = { feitos: [], melhor: null }; guardar(); atualizarProgresso(); mostrarPagina(); } };
  document.querySelectorAll('#menu a').forEach(a => a.getAttribute('href') === '#/' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('#menu').classList.remove('aberto'); $('#menuBtn').setAttribute('aria-expanded', 'false');
  atualizarProgresso(); scrollTo(0, 0); document.title = `${PAGINAS[i][2]} · Funções em Ação`;
}
$('#menuBtn').onclick = () => $('#menuBtn').setAttribute('aria-expanded', $('#menu').classList.toggle('aberto'));
addEventListener('hashchange', mostrarPagina);
mostrarPagina();
