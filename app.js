/* Tarô do Curso de Comunicação Organizacional · UTFPR
   Sem dependências. Toda a animação é transform + opacity (compositor). */

const RAZAO   = 0.7074;          // largura / altura da arte
const PIVO    = 2.60;            // transform-origin: 50% 260%
const CENTRO  = PIVO - 0.5;      // distância pivô→centro da carta, em alturas

const mesa     = document.getElementById('mesa');
const bandeja  = document.getElementById('bandeja');
const contador = document.getElementById('contador');
const barra    = document.querySelector('#barra i');
const guia     = document.getElementById('guia');
const palco    = document.getElementById('palco');
const leitura  = document.getElementById('leitura');
const final    = document.getElementById('final');

const lento = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pausa = ms => new Promise(r => setTimeout(r, lento ? Math.min(ms, 80) : ms));

let baralho = [];                // elementos .carta, na ordem do leque
let lidas   = [];                // elementos já revelados, na ordem em que saíram
let ativa   = null;

/* ── monta o baralho ─────────────────────────────────────────── */
function embaralhar(a){
  for (let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function montar(){
  baralho.forEach(c => c.remove());
  baralho = []; lidas = []; ativa = null;
  bandeja.textContent = '';
  mesa.classList.remove('lendo', 'aberta');
  final.classList.remove('ver');
  palco.inert = false;

  embaralhar([...CARTAS]).forEach((dados, i) => {
    const el = document.createElement('button');
    el.className = 'carta entrando';
    el.type = 'button';
    el.setAttribute('aria-label', 'Virar uma carta');
    el.innerHTML =
      '<div class="pivo">' +
        '<span class="face"><img src="assets/cartas/verso.webp" alt=""></span>' +
        '<span class="face frente"><img alt="" decoding="async"></span>' +
        '<span class="brilho"></span>' +
      '</div>';
    el.dados = dados;
    el.style.setProperty('--t', 'translate(0px, 118vh) rotate(0deg) scale(.92)');
    el.style.transitionDelay = (lento ? 0 : 40 + i * 46) + 'ms';
    el.onclick = () => abrir(el);
    mesa.appendChild(el);
    baralho.push(el);
  });

  medir();
  requestAnimationFrame(() => requestAnimationFrame(() => {
    posicionar();
    setTimeout(() => baralho.forEach(c => {
      c.classList.remove('entrando'); c.style.transitionDelay = '';
    }), lento ? 120 : 1100);
  }));
  placar();
}

/* ── geometria ───────────────────────────────────────────────── */
let L = {};                      // medidas do leque

const rad = g => g * Math.PI / 180;

function medir(){
  const amostra = baralho[0];
  if (!amostra) return;
  const w = amostra.offsetWidth, h = w / RAZAO;
  const R = CENTRO * h;                                  // pivô → centro da carta

  /* abertura máxima: a carta das pontas pode sangrar um pouco fora da tela, não mais */
  const sobra = Math.min(74, innerWidth * 0.19);
  let abertura = 30;
  while (abertura > 4 &&
         R * Math.sin(rad(abertura)) + (w * Math.cos(rad(abertura)) + h * Math.sin(rad(abertura))) / 2
         > innerWidth / 2 + sobra) abertura -= 0.5;

  /* altura do leque: do topo da carta central até a base das cartas das pontas */
  const a = rad(abertura);
  const queda = PIVO * h - R * Math.cos(a) + (w * Math.sin(a) + h * Math.cos(a)) / 2;

  const rodape = document.getElementById('rodape').getBoundingClientRect();
  const base = Math.min(rodape.top - 12, innerHeight * 0.97);
  L = { w, h, R, abertura, left: (innerWidth - w) / 2, top: base - queda, desloc: h * 0.44 };
  baralho.forEach(c => { c.style.top = L.top + 'px'; c.style.height = h + 'px'; });

  /* o título flutua no vão entre o topo e o leque, em vez de ficar colado em cima */
  const cab = document.querySelector('header');
  cab.style.marginTop = '0px';
  const vao = L.top - L.desloc - 22 - cab.getBoundingClientRect().bottom;
  cab.style.marginTop = Math.max(0, vao * 0.42) + 'px';

  const heroW = Math.min(innerWidth * 0.74, 300, innerHeight * 0.27);
  L.heroH = heroW / RAZAO;
  L.heroS = heroW / w;
  L.heroV = { x: innerWidth / 2, y: innerHeight * 0.062 + L.heroH / 2 };
  leitura.style.top = (L.heroV.y + L.heroH / 2 + 14) + 'px';
}

/* a carta aberta encolhe o quanto for preciso pro texto daquela carta caber
   sem rolagem. O que varia é a tela e o tamanho do texto, não o layout */
function ajustarHero(){
  const sobra = leitura.scrollHeight - leitura.clientHeight;
  if (sobra <= 0) return;
  const nova = Math.max(L.heroH - sobra - 6, innerHeight * 0.18);
  L.heroS *= nova / L.heroH;
  L.heroH  = nova;
  L.heroV.y = innerHeight * 0.05 + nova / 2;
  leitura.style.top = (L.heroV.y + nova / 2 + 12) + 'px';
}

/* transform que leva o centro da carta ao ponto v, com escala s e giro 0 */
function levar(v, s){
  const Ox = L.left + L.w / 2;
  const Oy = L.top + PIVO * L.h;
  const tx = v.x - Ox;
  const ty = v.y - Oy + CENTRO * s * L.h;
  return `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) rotate(0deg) scale(${s.toFixed(4)})`;
}

function arco(cartas, subir, z, desvio = 0){
  const n = cartas.length;
  const passo = Math.min(9, 2 * L.abertura / Math.max(1, n - 1));
  cartas.forEach((c, i) => {
    c.style.zIndex = z + i;
    c.style.setProperty('--sombra', (0.5 * (1 - i / Math.max(1, n - 1)) + (subir ? 0.16 : 0)).toFixed(3));
    c.style.setProperty('--t',
      `translate(0px, ${-subir}px) rotate(${((i - (n - 1) / 2) * passo + desvio).toFixed(2)}deg)`);
  });
}

function posicionar(){
  const leque = baralho.filter(c => !lidas.includes(c));
  if (leque.length > 8){                     // muita carta num arco só não se distingue
    const corte = Math.ceil(leque.length / 2);
    const passo = 2 * L.abertura / Math.max(1, corte - 1);
    arco(leque.slice(0, corte), L.desloc, 1, passo / 2); // arco de trás: mais alto, mais escuro, meio passo deslocado
    arco(leque.slice(corte), 0, 9);           // arco da frente
  } else {
    arco(leque, 0, 1);
  }
  lidas.forEach((c, i) => {
    const slot = bandeja.children[i];
    if (!slot) return;
    const r = slot.getBoundingClientRect();
    c.style.zIndex = 18;
    c.style.setProperty('--t', levar({ x: r.left + r.width / 2, y: r.top + r.height / 2 }, r.width / L.w));
  });
}

/* ── abrir uma carta ─────────────────────────────────────────── */
async function abrir(el){
  if (ativa) return;
  ativa = el;
  const d = el.dados;
  const frente = el.querySelector('.frente img');
  if (!frente.src) frente.src = `assets/cartas/${d.id}.webp`;

  document.getElementById('l-nome').textContent  = d.nome;
  document.getElementById('l-verso').textContent = d.verso;
  document.getElementById('l-texto').textContent = d.texto;
  document.getElementById('l-temas').textContent = d.temas;

  medir();
  ajustarHero();
  el.classList.add('ativa');
  el.style.zIndex = 30;
  el.style.setProperty('--sombra', 0);
  el.style.setProperty('--t', levar(L.heroV, L.heroS));
  mesa.classList.add('lendo');
  palco.inert = true;
  guia.style.opacity = 0;

  await pausa(260);
  el.querySelector('.pivo').classList.add('virada');
  if (!lento) el.querySelector('.brilho').animate(
    [{ opacity: 0, transform: 'translateX(-70%)' },
     { opacity: .95, offset: .45 },
     { opacity: 0, transform: 'translateX(70%)' }],
    { duration: 820, delay: 300, easing: 'cubic-bezier(.4,0,.2,1)' });

  await pausa(620);
  mesa.classList.add('aberta');
  document.getElementById('fechar').focus({ preventScroll: true });
}

/* ── fechar ──────────────────────────────────────────────────── */
async function fechar(){
  if (!ativa) return;
  const el = ativa;
  mesa.classList.remove('aberta');
  leitura.scrollTop = 0;

  await pausa(340);          // a carta vai pra bandeja virada pra cima: vira coleção
  if (!lidas.includes(el)){
    lidas.push(el);
    const slot = document.createElement('i');
    slot.className = 'slot';
    bandeja.appendChild(slot);
    el.setAttribute('aria-label', 'Reler: ' + el.dados.nome);
    el.classList.add('mini');
  }
  medir();
  posicionar();
  mesa.classList.remove('lendo');
  el.classList.remove('ativa');
  palco.inert = false;
  ativa = null;
  placar();

  if (lidas.length === CARTAS.length){
    await pausa(1000);
    final.classList.add('ver');
    document.getElementById('cta').focus({ preventScroll: true });
  } else {
    guia.style.opacity = '';
    el.focus({ preventScroll: true });
  }
}

/* ── placar ──────────────────────────────────────────────────── */
function placar(){
  const n = lidas.length, t = CARTAS.length;
  contador.textContent = n === 0 ? 'Nenhuma carta revelada'
    : n === 1 ? '1 carta revelada de 16'
    : `${n} cartas reveladas de ${t}`;
  barra.style.width = (n / t * 100) + '%';
  guia.lastChild.textContent = n === 0 ? 'Deslize e escolha uma carta'
    : n === t ? 'Você tirou todas as cartas'
    : `Escolha outra. Faltam ${t - n}`;
}

/* ── escolher deslizando o dedo pelo leque ───────────────────── */
let realcada = null;

function sobCursor(x, y){
  const alvo = document.elementFromPoint(x, y);
  const c = alvo && alvo.closest('.carta');
  return (c && !c.classList.contains('mini') && !lidas.includes(c)) ? c : null;
}

function realcar(c){
  if (c === realcada) return;
  if (realcada) realcada.classList.remove('alta');
  realcada = c;
  if (c) c.classList.add('alta');
}

mesa.addEventListener('pointerdown', e => {
  if (ativa || mesa.classList.contains('lendo')) return;
  realcar(sobCursor(e.clientX, e.clientY));
});
addEventListener('pointermove', e => {
  if (!realcada || ativa) return;
  realcar(sobCursor(e.clientX, e.clientY));
}, { passive: true });
addEventListener('pointerup', () => {
  const c = realcada;
  realcar(null);
  if (c && !ativa) abrir(c);
});
addEventListener('pointercancel', () => realcar(null));

/* ── eventos ─────────────────────────────────────────────────── */
document.getElementById('fechar').onclick = fechar;
document.getElementById('veu').onclick    = fechar;
document.getElementById('denovo').onclick = montar;
document.getElementById('cta').href       = LINK_CURSO;
document.getElementById('cta').textContent = LINK_ROTULO;
addEventListener('keydown', e => { if (e.key === 'Escape') fechar(); });

let t0;
addEventListener('resize', () => {
  clearTimeout(t0);
  t0 = setTimeout(() => { medir(); if (ativa) ativa.style.setProperty('--t', levar(L.heroV, L.heroS)); posicionar(); }, 140);
});

montar();

/* pré-carrega as frentes quando a linha estiver livre */
(window.requestIdleCallback || (f => setTimeout(f, 1200)))(() => {
  CARTAS.forEach(c => { new Image().src = `assets/cartas/${c.id}.webp`; });
});
