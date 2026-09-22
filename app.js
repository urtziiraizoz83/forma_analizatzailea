'use strict';

/* =========================================================
   HIZKUNTZAK / IDIOMAS  (euskara lehenetsia, castellano bigarrena)
   ========================================================= */
const I18N = {
  eu: {
    levels: ['', 'Atala', 'Azpi-atala', 'Azpi-azpi-atala'],
    marks:  ['', 'Marka', 'Azpi-marka', 'Azpi-azpi-marka'],
    swatches: ['Berdea', 'Gorria', 'Horia', 'Urdin argia', 'Urdina', 'Arrosa', 'Morea', 'Laranja', 'Marroia', 'Grisa', 'Zuria', 'Beltza'],
    docTitle: 'Forma musikalaren analizatzailea',
    appTitle: 'Forma-analizatzailea',
    menuToggle: 'Erakutsi edo ezkutatu marken menua',
    loadAudio: 'Kargatu audioa',
    saveAnalysis: 'Gorde analisia',
    saveAnalysisTitle: 'Deskargatu zure markak eta atalak dituen .json fitxategia',
    openAnalysis: 'Ireki analisia',
    openAnalysisTitle: 'Ireki aurretik gordetako .json fitxategi bat',
    marksHeading: 'Markak',
    addMark: '+ Marka',
    addMarkTitle: 'Gehitu marka bat momentuko posizioan (M tekla)',
    help1: 'Markak playerra dagoen puntuan jartzen dira. Ondoren, denbora zehatza idatz dezakezu edo lerroa erreproduzigailuaren gainean arrastatu.',
    help2: 'Atal bakoitzaren <b>+</b> botoiarekin azpi-markak sortzen dituzu haren barruan.',
    help3: 'Lasterbideak: <kbd>Zuriunea</kbd> erreproduzitu edo pausatu, <kbd>M</kbd> marka, <kbd>N</kbd> azpi-marka, <kbd>B</kbd> azpi-azpi-marka, <kbd>←</kbd> <kbd>→</kbd> 5 segundo.',
    dropTitle: 'Igo audio-fitxategi bat hona',
    dropText: 'edo sakatu «Kargatu audioa» (mp3, wav, ogg, m4a…). Fitxategia ez da inora igotzen: zure nabigatzailean bakarrik irekitzen da.',
    playTitle: 'Erreproduzitu edo gelditu (Zuriunea)',
    modalName: 'Izena',
    modalColor: 'Kolorea',
    colorPickerTitle: 'Aukeratu edozein kolore',
    listenHere: '▶ Entzun hemendik',
    done: 'Eginda',
    editTitle: 'Editatu {level}',
    subInside: '+ {mark} barruan',
    noAudioSuffix: ' (audiorik gabe)',
    markAdded: '{mark} gehitu da ({time}). Denbora menuan doi dezakezu.',
    markAddedShort: '{mark} gehitu da: {time}',
    noSpace: 'Ez dago lekurik beste {mark} bat jartzeko hemen.',
    needSub: 'Lehenik, sortu azpi-atalak atal honetan (N tekla).',
    tooClose: 'Beste marka batetik edo ertzetik hurbilegi.',
    loadToStart: 'Kargatu audio bat hasteko.',
    noName: '(izenik gabe)',
    editNameColor: 'Aldatu izena eta kolorea',
    addInside: 'Gehitu {mark}: «{label}»',
    listenFromMark: 'Entzun marka honetatik aurrera',
    markTimeTitle: 'Markaren denbora (adibidez 2:05 edo 2:05.5)',
    timeFormat: 'Idatzi denbora honela: 2:05 edo 2:05.5',
    cantCross: 'Markak ezin ditu beste markak gainditu: ahalik eta hurbilen jarri da.',
    breakTitle: 'Lerro-jauzia: erreproduzigailua marka honetan zatitzen da',
    breakWord: 'jauzia',
    deleteMark: 'Ezabatu marka hau (bi zatiak batu egiten dira)',
    lineN: '{n}. lerroa: ',
    removeBreak: 'Kendu lerro-jauzia',
    addBreak: 'Zatitu erreproduzigailua marka honetan (lerro-jauzia)',
    segTitle: '{label} ({range}). Egin klik izena eta kolorea aldatzeko.',
    trackTitle: 'Egin klik puntu horretara joateko',
    markLineTitle: '{mark}: {time}. Arrastatu mugitzeko; egin klik hemendik aurrera entzuteko.',
    hintSingle: 'Sakatu «+ Marka» (edo M tekla entzuten ari zaren bitartean) obra ataletan banatzeko.',
    hintMulti: 'Egin klik banda batean izena eta kolorea aldatzeko. Arrastatu lerro beltzak markak mugitzeko.',
    loadToListen: 'Kargatu audioa entzuteko.',
    cantPlay: 'Nabigatzaileak ezin du fitxategi hau erreproduzitu. Probatu mp3 edo wav formatuarekin.',
    defaultAnalysis: 'Analisia',
    notAudio: 'Fitxategi hori ez da audio-fitxategia, antza.',
    noDuration: 'Ezin izan da audioaren iraupena irakurri.',
    recovered: 'Audio honen aurreko analisia berreskuratu da.',
    nothingToSave: 'Oraindik ez dago gordetzeko ezer.',
    savedDownloads: 'Analisia deskargen karpetan gorde da.',
    invalidAnalysis: 'Fitxategi hori ez da baliozko analisi bat.',
    durationMismatch: 'Analisiaren iraupena ez dator bat kargatutako audioarekin. Ireki hala ere?',
    opened: 'Analisia ireki da.',
    openedNoAudio: 'Analisia ireki da. Kargatu audioa entzun ahal izateko.'
  },
  es: {
    levels: ['', 'Sección', 'Subsección', 'Sub-subsección'],
    marks:  ['', 'Marca', 'Submarca', 'Sub-submarca'],
    swatches: ['Verde', 'Rojo', 'Amarillo', 'Azul claro', 'Azul', 'Rosa', 'Morado', 'Naranja', 'Marrón', 'Gris', 'Blanco', 'Negro'],
    docTitle: 'Analizador de forma musical',
    appTitle: 'Analizador de forma',
    menuToggle: 'Mostrar u ocultar el menú de marcas',
    loadAudio: 'Cargar audio',
    saveAnalysis: 'Guardar análisis',
    saveAnalysisTitle: 'Descarga un archivo .json con tus marcas y secciones',
    openAnalysis: 'Abrir análisis',
    openAnalysisTitle: 'Abre un archivo .json guardado antes',
    marksHeading: 'Marcas',
    addMark: '+ Marca',
    addMarkTitle: 'Añade una marca en la posición actual (tecla M)',
    help1: 'Las marcas se colocan donde está sonando el audio. Después puedes escribir el tiempo exacto o arrastrar la línea sobre el player.',
    help2: 'Con el botón <b>+</b> de cada sección creas submarcas dentro de ella.',
    help3: 'Atajos: <kbd>Espacio</kbd> reproducir o pausar, <kbd>M</kbd> marca, <kbd>N</kbd> submarca, <kbd>B</kbd> sub-submarca, <kbd>←</kbd> <kbd>→</kbd> 5 segundos.',
    dropTitle: 'Arrastra aquí un archivo de audio',
    dropText: 'o pulsa «Cargar audio» (mp3, wav, ogg, m4a…). El archivo no se sube a ningún sitio: se abre solo en tu navegador.',
    playTitle: 'Reproducir o pausar (Espacio)',
    modalName: 'Nombre',
    modalColor: 'Color',
    colorPickerTitle: 'Elegir cualquier color',
    listenHere: '▶ Escuchar desde aquí',
    done: 'Hecho',
    editTitle: 'Editar {level}',
    subInside: '+ {mark} dentro',
    noAudioSuffix: ' (sin audio)',
    markAdded: '{mark} añadida en {time}. Puedes ajustar el tiempo en el menú.',
    markAddedShort: '{mark} añadida en {time}',
    noSpace: 'No queda espacio para otra {mark} aquí.',
    needSub: 'Primero crea subsecciones en esta sección (tecla N).',
    tooClose: 'Demasiado cerca de otra marca o del borde.',
    loadToStart: 'Carga un audio para empezar.',
    noName: '(sin nombre)',
    editNameColor: 'Cambiar nombre y color',
    addInside: 'Añadir {mark} dentro de «{label}»',
    listenFromMark: 'Escuchar desde esta marca',
    markTimeTitle: 'Tiempo de la marca (por ejemplo 2:05 o 2:05.5)',
    timeFormat: 'Escribe el tiempo así: 2:05 o 2:05.5',
    cantCross: 'La marca no puede cruzar otras marcas: se ha colocado lo más cerca posible.',
    breakTitle: 'Salto de línea: el player se parte en esta marca',
    breakWord: 'salto',
    deleteMark: 'Eliminar esta marca (las dos partes se unen)',
    lineN: 'Línea {n}: ',
    removeBreak: 'Quitar el salto de línea',
    addBreak: 'Partir el player en esta marca (salto de línea)',
    segTitle: '{label} ({range}). Clic para cambiar nombre y color.',
    trackTitle: 'Clic para ir a ese punto',
    markLineTitle: '{mark} en {time}. Arrastra para moverla, clic para escuchar desde aquí.',
    hintSingle: 'Pulsa «+ Marca» (o la tecla M mientras suena) para dividir la obra en secciones.',
    hintMulti: 'Clic en una franja para cambiar su nombre y color. Arrastra las líneas negras para mover las marcas.',
    loadToListen: 'Carga el audio para escucharlo.',
    cantPlay: 'El navegador no puede reproducir este archivo. Prueba con mp3 o wav.',
    defaultAnalysis: 'Análisis',
    notAudio: 'Ese archivo no parece de audio.',
    noDuration: 'No se ha podido leer la duración del audio.',
    recovered: 'Se ha recuperado el análisis que tenías de este audio.',
    nothingToSave: 'Todavía no hay nada que guardar.',
    savedDownloads: 'Análisis guardado en tu carpeta de descargas.',
    invalidAnalysis: 'Ese archivo no es un análisis válido.',
    durationMismatch: 'La duración del análisis no coincide con el audio cargado. ¿Abrirlo igualmente?',
    opened: 'Análisis abierto.',
    openedNoAudio: 'Análisis abierto. Carga el audio para poder escucharlo.'
  }
};

const LANG_KEY = 'analizador-forma:lang';
let lang = (() => {
  try { return localStorage.getItem(LANG_KEY) === 'es' ? 'es' : 'eu'; } catch (e) { return 'eu'; }
})();

// Testu bat itzuli / Traducir un texto: tr('clave', { param: valor })
function tr(key, p = {}) {
  const s = I18N[lang][key] ?? I18N.es[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k) => (p[k] ?? ''));
}

/* =========================================================
   KONFIGURAZIOA / CONFIGURACIÓN
   ========================================================= */
let LEVEL_NAMES = I18N[lang].levels;
let MARK_NAMES  = I18N[lang].marks;
const BAND_H   = [0, 46, 34, 28];   // altura (px) de cada franja: secciones, subsecciones, sub-subsecciones
const BAND_GAP = 3;
const MIN_GAP  = 0.2;               // segundos mínimos entre dos marcas

// Colores rápidos del editor (los nombres están en I18N)
const SWATCHES = ['#4caf50', '#e53935', '#fdd835', '#81d4fa', '#1e63c8', '#f48fb1',
                  '#8e24aa', '#fb8c00', '#8d6e63', '#9e9e9e', '#ffffff', '#222222'];
// Colores que se asignan automáticamente a las secciones nuevas
const AUTO_COLORS = ['#a5d6a7', '#ef9a9a', '#fff59d', '#90caf9', '#f8bbd0',
                     '#ce93d8', '#ffcc80', '#b0bec5', '#80cbc4', '#bcaaa4'];

/* =========================================================
   ESTADO
   =========================================================
   La obra es un árbol:
     root (nivel 0, toda la obra)
       └ secciones (nivel 1)
           └ subsecciones (nivel 2)
               └ sub-subsecciones (nivel 3)
   Cada nodo: { start, end, level, label, color, breakAfter, children }
   Una "marca" es la frontera entre dos hijos consecutivos.
   breakAfter = true → salto de línea en la marca que cierra ese nodo.
*/
const $ = id => document.getElementById(id);
const audio = $('audio');

let root = null;
let fileName = '';
let audioUrl = null;
let hasAudio = false;
let keepImported = false;
let colorIdx = 0;
let rowRefs = [];
let editing = null;
let drag = null;

/* =========================================================
   UTILIDADES
   ========================================================= */
function h(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

function fmt(t, decimals = false) {
  if (!isFinite(t) || t < 0) t = 0;
  if (decimals) {
    const tt = Math.round(t * 10) / 10;
    const m = Math.floor(tt / 60);
    return m + ':' + (tt - m * 60).toFixed(1).padStart(4, '0');
  }
  const tt = Math.floor(t);
  return Math.floor(tt / 60) + ':' + String(tt % 60).padStart(2, '0');
}

// Acepta "2:05", "2:05.5", "125", "1:02:03"
function parseTime(str) {
  str = String(str).trim().replace(',', '.');
  if (!str) return NaN;
  const parts = str.split(':').map(Number);
  if (parts.some(p => isNaN(p) || p < 0)) return NaN;
  return parts.reduce((acc, p) => acc * 60 + p, 0);
}

function textColor(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? '#1b1b1b' : '#ffffff';
}

let toastTimer = null;
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
}

/* =========================================================
   OPERACIONES SOBRE EL ÁRBOL
   ========================================================= */
function nextColor() { return AUTO_COLORS[colorIdx++ % AUTO_COLORS.length]; }

function newNode(start, end, level) {
  return { start, end, level, label: LEVEL_NAMES[level], color: nextColor(), breakAfter: false, children: [] };
}

function newRoot(duration) {
  colorIdx = 0;
  const r = { start: 0, end: duration, level: 0, label: '', color: '#ffffff', breakAfter: false, children: [] };
  r.children = [newNode(0, duration, 1)];
  return r;
}

// Un único hijo que ocupa todo el padre no aporta nada (salvo que tenga hijos propios)
function tidy(kids, parentLevel) {
  if (parentLevel === 0) return kids;
  if (kids.length > 1) return kids;
  if (kids.length === 1 && kids[0].children.length) return kids;
  return [];
}

// Parte un nodo en dos en el tiempo t. La parte izquierda conserva nombre y color.
function splitNode(node, t, copyProps) {
  const right = copyProps
    ? { ...node, children: [] }
    : newNode(t, node.end, node.level);
  right.start = t;
  right.end = node.end;
  right.breakAfter = node.breakAfter;
  node.breakAfter = false;

  const lk = [], rk = [];
  for (const c of node.children) {
    if (c.end <= t) lk.push(c);
    else if (c.start >= t) rk.push(c);
    else { const [l, r] = splitNode(c, t, true); lk.push(l); rk.push(r); }
  }
  node.end = t;
  node.children = tidy(lk, node.level);
  right.children = tidy(rk, node.level);
  return [node, right];
}

// Añade una marca (del nivel parent.level + 1) dentro de parent
function addMark(parent, t) {
  if (parent.level >= 3) return false;
  if (!(t > parent.start + MIN_GAP && t < parent.end - MIN_GAP)) return false;
  const wasEmpty = !parent.children.length;
  if (wasEmpty) parent.children = [newNode(parent.start, parent.end, parent.level + 1)];

  const i = parent.children.findIndex(c => t > c.start && t < c.end);
  const c = parent.children[i];
  if (i < 0 || t - c.start < MIN_GAP || c.end - t < MIN_GAP) {
    if (wasEmpty) parent.children = [];
    return false;
  }
  const [l, r] = splitNode(c, t, false);
  parent.children.splice(i, 1, l, r);
  return true;
}

function wholeChild(n) {
  // Convierte un nodo sin hijos en un hijo único con su mismo nombre y color
  return { start: n.start, end: n.end, level: n.level + 1, label: n.label, color: n.color, breakAfter: false, children: [] };
}

// Elimina la marca que separa los hijos i e i+1 (se fusionan)
function removeMark(parent, i) {
  const L = parent.children[i], R = parent.children[i + 1];
  if (L.children.length || R.children.length) {
    const lk = L.children.length ? L.children : [wholeChild(L)];
    const rk = R.children.length ? R.children : [wholeChild(R)];
    L.children = lk.concat(rk);
  }
  L.end = R.end;
  L.breakAfter = R.breakAfter;
  parent.children.splice(i + 1, 1);
  parent.children = tidy(parent.children, parent.level);
}

// Mueve la marca entre los hijos i e i+1 sin cruzar marcas interiores
function moveMark(parent, i, t) {
  const L = parent.children[i], R = parent.children[i + 1];
  let lo = L.start, hi = R.end, n;
  n = L; while (n.children.length) { n = n.children[n.children.length - 1]; lo = Math.max(lo, n.start); }
  n = R; while (n.children.length) { n = n.children[0]; hi = Math.min(hi, n.end); }
  const clamped = Math.min(hi - MIN_GAP, Math.max(lo + MIN_GAP, t));
  L.end = clamped;
  R.start = clamped;
  fit(L); fit(R);
  return Math.abs(clamped - t) < 0.05;
}

// Ajusta los hijos a los límites del nodo
function fit(node) {
  if (!node.children.length) return;
  let kids = node.children.filter(c => c.end > node.start + 1e-6 && c.start < node.end - 1e-6);
  if (!kids.length) { node.children = []; return; }
  kids.forEach(c => { c.start = Math.max(c.start, node.start); c.end = Math.min(c.end, node.end); });
  kids[0].start = node.start;
  kids[kids.length - 1].end = node.end;
  for (let k = kids.length - 1; k >= 0 && kids.length > 1; k--) {
    const c = kids[k];
    if (c.end - c.start < 0.05) {
      if (k > 0) { kids[k - 1].end = c.end; kids[k - 1].breakAfter = c.breakAfter; }
      else kids[1].start = c.start;
      kids.splice(k, 1);
    }
  }
  kids[kids.length - 1].breakAfter = false;
  kids.forEach(fit);
  node.children = tidy(kids, node.level);
}

function findAt(parent, t) {
  const k = parent.children;
  if (!k.length) return null;
  return k.find(c => t >= c.start && t < c.end) || (t >= parent.end ? k[k.length - 1] : k[0]);
}

function nodesAtLevel(level, n = root, out = []) {
  for (const c of n.children) {
    if (c.level === level) out.push(c);
    else if (c.level < level) nodesAtLevel(level, c, out);
  }
  return out;
}

// Recorre todas las marcas: cb(padre, índice, tiempo, nivel)
function forEachMark(cb, n = root) {
  n.children.forEach((c, i) => {
    if (i < n.children.length - 1) cb(n, i, c.end, c.level);
    forEachMark(cb, c);
  });
}

function depthUsed() {
  if (nodesAtLevel(3).length) return 3;
  if (nodesAtLevel(2).length) return 2;
  return 1;
}

// Filas (líneas) según los saltos de línea marcados
function getRows() {
  const breaks = new Set();
  forEachMark((p, i, t) => { if (p.children[i].breakAfter) breaks.add(t); });
  const b = [...breaks].sort((x, y) => x - y);
  const bounds = [root.start, ...b, root.end];
  const rows = [];
  for (let k = 0; k < bounds.length - 1; k++) rows.push([bounds[k], bounds[k + 1]]);
  return rows;
}

/* =========================================================
   AÑADIR MARCAS DESDE LA INTERFAZ
   ========================================================= */
// Botones "+": en la posición actual si cae dentro; si no, a mitad del tramo más largo
function addSubMark(node) {
  const L = node.level + 1;
  const t = hasAudio ? audio.currentTime : NaN;
  let ok = isFinite(t) && addMark(node, t);
  let where = t;
  if (!ok) {
    const spans = node.children.length ? node.children : [node];
    const big = spans.reduce((x, y) => (y.end - y.start > x.end - x.start ? y : x));
    where = (big.start + big.end) / 2;
    ok = addMark(node, where);
  }
  if (ok) {
    changed();
    toast(tr('markAdded', { mark: MARK_NAMES[L], time: fmt(where, true) }));
  } else {
    toast(tr('noSpace', { mark: MARK_NAMES[L].toLowerCase() }));
  }
}

// Atajos de teclado: siempre en la posición exacta que está sonando
function keyMark(L) {
  if (!root || !hasAudio) return;
  const t = audio.currentTime;
  let parent = root;
  for (let k = 1; k < L; k++) {
    const c = findAt(parent, t);
    if (!c) { toast(tr('needSub')); return; }
    parent = c;
  }
  if (addMark(parent, t)) {
    changed();
    toast(tr('markAddedShort', { mark: MARK_NAMES[L], time: fmt(t, true) }));
  } else {
    toast(tr('tooClose'));
  }
}

/* =========================================================
   DIBUJAR EL MENÚ DE MARCAS
   ========================================================= */
function renderMenu() {
  const tree = $('markTree');
  tree.innerHTML = '';
  $('addMarkBtn').disabled = !root;
  if (!root) {
    tree.append(h('p', 'muted', tr('loadToStart')));
    return;
  }
  tree.append(renderChildren(root));
}

function renderChildren(parent) {
  const wrap = h('div', 'children lvl-' + (parent.level + 1));
  parent.children.forEach((c, i) => {
    wrap.append(renderNodeItem(c));
    if (i < parent.children.length - 1) wrap.append(renderMarkItem(parent, i));
  });
  return wrap;
}

function renderNodeItem(node) {
  const item = h('div', 'node-item');
  const head = h('div', 'node-head');
  const dot = h('span', 'dot');
  dot.style.background = node.color;
  const name = h('button', 'node-name', node.label || tr('noName'));
  name.title = tr('editNameColor');
  name.onclick = () => openEditor(node);
  const range = h('span', 'node-range', `${fmt(node.start)}–${fmt(node.end)}`);
  head.append(dot, name, range);
  if (node.level < 3) {
    const add = h('button', 'mini-btn', '+');
    add.title = tr('addInside', { mark: MARK_NAMES[node.level + 1].toLowerCase(), label: node.label });
    add.onclick = () => addSubMark(node);
    head.append(add);
  }
  item.append(head);
  if (node.children.length) item.append(renderChildren(node));
  return item;
}

function renderMarkItem(parent, i) {
  const n = parent.children[i];
  const L = parent.level + 1;
  const row = h('div', 'mark-item l' + L);

  const name = h('button', 'mark-name', `◆ ${MARK_NAMES[L]} ${i + 1}`);
  name.title = tr('listenFromMark');
  name.onclick = () => seek(n.end);

  const input = h('input', 'time');
  input.value = fmt(n.end, true);
  input.title = tr('markTimeTitle');
  input.onkeydown = e => { if (e.key === 'Enter') input.blur(); };
  input.onchange = () => {
    const t = parseTime(input.value);
    if (isNaN(t)) { toast(tr('timeFormat')); input.value = fmt(n.end, true); return; }
    if (!moveMark(parent, i, t)) toast(tr('cantCross'));
    changed();
  };

  const brk = h('label', 'brk-check');
  brk.title = tr('breakTitle');
  const cb = h('input');
  cb.type = 'checkbox';
  cb.checked = n.breakAfter;
  cb.onchange = () => { n.breakAfter = cb.checked; changed(); };
  brk.append(cb, document.createTextNode(tr('breakWord')));

  const del = h('button', 'mini-btn del', '✕');
  del.title = tr('deleteMark');
  del.onclick = () => { removeMark(parent, i); changed(); };

  row.append(name, input, brk, del);
  return row;
}

/* =========================================================
   DIBUJAR EL PLAYER (una o varias líneas)
   ========================================================= */
function renderTimeline() {
  const tl = $('timeline');
  tl.innerHTML = '';
  rowRefs = [];
  if (!root) return;

  const rows = getRows();
  const maxDur = Math.max(...rows.map(([a, b]) => b - a));
  const depth = depthUsed();
  const fullW = tl.clientWidth || 800;
  const pxPerSec = fullW / maxDur;
  const step = [1, 2, 5, 10, 15, 20, 30, 60, 120, 300, 600].find(s => s * pxPerSec >= 60) || 900;

  rows.forEach(([a, b], ri) => {
    const dur = b - a;
    const P = t => ((t - a) / dur * 100) + '%';

    const row = h('div', 'row');
    // Cada línea es proporcional a su duración (la más larga ocupa todo el ancho)
    row.style.width = (dur / maxDur * 100) + '%';
    row.append(h('div', 'row-head',
      (rows.length > 1 ? tr('lineN', { n: ri + 1 }) : '') + `${fmt(a)} – ${fmt(b)}`));

    // Casillas de salto de línea sobre cada marca principal
    const tg = h('div', 'toggles');
    root.children.forEach((c, i) => {
      if (i === root.children.length - 1) return;
      const t = c.end;
      if (t <= a || t > b) return;
      const lab = h('label', 'brk' + (c.breakAfter ? ' on' : ''));
      lab.style.left = P(t);
      lab.title = c.breakAfter ? tr('removeBreak') : tr('addBreak');
      const cb = h('input');
      cb.type = 'checkbox';
      cb.checked = c.breakAfter;
      cb.onchange = () => { c.breakAfter = cb.checked; changed(); };
      lab.append(cb, h('span', null, '↵'));
      tg.append(lab);
    });
    row.append(tg);

    // Franjas de secciones
    const lanes = h('div', 'lanes');
    const bandTop = [0];
    let y = 0;
    for (let L = 1; L <= depth; L++) {
      bandTop[L] = y;
      const band = h('div', 'band');
      band.style.height = BAND_H[L] + 'px';
      band.style.marginBottom = BAND_GAP + 'px';
      nodesAtLevel(L).forEach(n => {
        if (n.end <= a || n.start >= b) return;
        const s = Math.max(n.start, a), e = Math.min(n.end, b);
        const seg = h('div', 'seg');
        seg.append(h('span', null, n.label));
        seg.style.left = P(s);
        seg.style.width = ((e - s) / dur * 100) + '%';
        seg.style.background = n.color;
        seg.style.color = textColor(n.color);
        if (L > 1) seg.style.fontSize = L === 2 ? '12px' : '11px';
        seg.title = tr('segTitle', { label: n.label, range: `${fmt(n.start)} – ${fmt(n.end)}` });
        seg.onclick = () => openEditor(n);
        band.append(seg);
      });
      lanes.append(band);
      y += BAND_H[L] + BAND_GAP;
    }

    // Línea del player
    const track = h('div', 'track');
    const prog = h('div', 'progress');
    track.append(prog);
    track.title = tr('trackTitle');
    track.onclick = e => {
      const r = track.getBoundingClientRect();
      seek(a + (e.clientX - r.left) / r.width * dur);
    };
    lanes.append(track);

    // Líneas de las marcas (arrastrables)
    forEachMark((p, i, t, L) => {
      if (t <= a || t >= b) return;
      const m = h('div', 'mark-line l' + L);
      m.style.left = P(t);
      m.style.top = bandTop[L] + 'px';
      m.title = tr('markLineTitle', { mark: MARK_NAMES[L], time: fmt(t, true) });
      m.onpointerdown = e => startDrag(e, p, i, lanes, a, b);
      lanes.append(m);
    });

    const ph = h('div', 'playhead');
    lanes.append(ph);
    row.append(lanes);

    // Regla de tiempos
    const ruler = h('div', 'ruler');
    for (let t = Math.ceil(a / step) * step; t <= b + 1e-6; t += step) {
      const tk = h('span', 'tick', fmt(t));
      tk.style.left = P(t);
      ruler.append(tk);
    }
    row.append(ruler);

    tl.append(row);
    rowRefs.push({ a, b, ph, prog, last: ri === rows.length - 1 });
  });

  const single = root.children.length === 1;
  $('timelineHint').textContent = single ? tr('hintSingle') : tr('hintMulti');

  updatePlayhead();
}

/* ---------- Arrastrar marcas ---------- */
function startDrag(e, parent, i, lanes, a, b) {
  e.preventDefault();
  e.stopPropagation();
  drag = { parent, i, rect: lanes.getBoundingClientRect(), a, b, x0: e.clientX, moved: false, t0: parent.children[i].end };
  document.addEventListener('pointermove', onDragMove);
  document.addEventListener('pointerup', onDragEnd, { once: true });
}
function onDragMove(e) {
  if (!drag) return;
  if (Math.abs(e.clientX - drag.x0) > 3) drag.moved = true;
  if (!drag.moved) return;
  const { rect, a, b } = drag;
  let t = a + (e.clientX - rect.left) / rect.width * (b - a);
  t = Math.min(b - MIN_GAP, Math.max(a + MIN_GAP, t));
  moveMark(drag.parent, drag.i, t);
  renderMenu();
  renderTimeline();
}
function onDragEnd() {
  document.removeEventListener('pointermove', onDragMove);
  if (drag) {
    if (drag.moved) save();
    else seek(drag.t0);
  }
  drag = null;
}

/* =========================================================
   REPRODUCCIÓN
   ========================================================= */
function seek(t) {
  if (!hasAudio) { toast(tr('loadToListen')); return; }
  audio.currentTime = Math.min(audio.duration, Math.max(0, t));
  updatePlayhead();
}

function togglePlay() {
  if (!hasAudio) return;
  if (audio.paused) audio.play(); else audio.pause();
}

function updatePlayhead() {
  const t = hasAudio ? audio.currentTime : 0;
  for (const r of rowRefs) {
    const len = r.b - r.a;
    const inRow = t >= r.a && (t < r.b || (r.last && t <= r.b));
    r.ph.style.display = inRow ? 'block' : 'none';
    if (inRow) r.ph.style.left = ((t - r.a) / len * 100) + '%';
    r.prog.style.width = (Math.min(1, Math.max(0, (t - r.a) / len)) * 100) + '%';
  }
  $('timeDisplay').textContent = `${fmt(t)} / ${fmt(root ? root.end : 0)}`;
}

function loop() {
  updatePlayhead();
  if (!audio.paused) requestAnimationFrame(loop);
}

audio.addEventListener('play', () => { $('playBtn').textContent = '❚❚'; loop(); });
audio.addEventListener('pause', () => { $('playBtn').textContent = '▶'; updatePlayhead(); });
audio.addEventListener('seeked', updatePlayhead);
audio.addEventListener('error', () => {
  if (audio.src) toast(tr('cantPlay'));
});

/* =========================================================
   CARGAR AUDIO, GUARDAR Y ABRIR ANÁLISIS
   ========================================================= */
function storageKey(name, dur) { return 'analizador-forma:' + name + ':' + Math.round(dur); }

function serialize() {
  return { app: 'analizador-forma', version: 1, fileName, duration: root.end, root };
}

// Guardado automático en el navegador (por nombre de archivo y duración)
function save() {
  if (!root || !hasAudio) return;
  try { localStorage.setItem(storageKey(fileName, root.end), JSON.stringify(serialize())); } catch (e) { /* sin espacio o bloqueado */ }
}

function sanitizeNode(n, level) {
  const node = {
    start: Number(n.start) || 0,
    end: Number(n.end) || 0,
    level,
    label: String(n.label ?? LEVEL_NAMES[level] ?? ''),
    color: /^#[0-9a-f]{6}$/i.test(n.color) ? n.color.toLowerCase() : nextColor(),
    breakAfter: !!n.breakAfter,
    children: []
  };
  if (level < 3 && Array.isArray(n.children)) node.children = n.children.map(c => sanitizeNode(c, level + 1));
  return node;
}

function makeContiguous(n) {
  n.children.sort((x, y) => x.start - y.start);
  n.children.forEach((c, k) => { c.start = k === 0 ? n.start : n.children[k - 1].end; });
  if (n.children.length) n.children[n.children.length - 1].end = n.end;
  n.children.forEach(makeContiguous);
}

function sanitizeDoc(d) {
  if (!d || !d.root || !(Number(d.root.end) > 0)) throw new Error('formato');
  const r = sanitizeNode(d.root, 0);
  r.start = 0;
  if (!r.children.length) r.children = [newNode(0, r.end, 1)];
  makeContiguous(r);
  fit(r);
  return { fileName: String(d.fileName || tr('defaultAnalysis')), root: r };
}

function loadAudioFile(file) {
  if (!file) return;
  if (!(file.type || '').startsWith('audio/') && !/\.(mp3|wav|ogg|oga|m4a|aac|flac|opus|webm)$/i.test(file.name)) {
    toast(tr('notAudio'));
    return;
  }
  keepImported = !!root && !hasAudio; // había un análisis abierto sin audio
  save();
  audio.pause();
  if (audioUrl) URL.revokeObjectURL(audioUrl);
  audioUrl = URL.createObjectURL(file);
  hasAudio = false;
  fileName = file.name;
  audio.src = audioUrl;
  audio.load();
}

audio.addEventListener('loadedmetadata', () => {
  const D = audio.duration;
  if (!isFinite(D) || D <= 0) { toast(tr('noDuration')); return; }
  hasAudio = true;
  if (keepImported && root && Math.abs(root.end - D) < 2) {
    root.end = D;
    fit(root);
  } else {
    let saved = null;
    try {
      const raw = localStorage.getItem(storageKey(fileName, D));
      if (raw) saved = sanitizeDoc(JSON.parse(raw));
    } catch (e) { saved = null; }
    if (saved) {
      root = saved.root;
      root.end = D;
      fit(root);
      toast(tr('recovered'));
    } else {
      root = newRoot(D);
    }
  }
  keepImported = false;
  showWorkspace();
  changed();
});

function exportAnalysis() {
  if (!root) { toast(tr('nothingToSave')); return; }
  const blob = new Blob([JSON.stringify(serialize(), null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = (fileName.replace(/\.[^.]+$/, '') || 'analisis') + '.analisis.json';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast(tr('savedDownloads'));
}

async function importAnalysis(file) {
  if (!file) return;
  let doc;
  try { doc = sanitizeDoc(JSON.parse(await file.text())); }
  catch (e) { toast(tr('invalidAnalysis')); return; }

  if (hasAudio) {
    if (Math.abs(doc.root.end - audio.duration) > 2 &&
        !confirm(tr('durationMismatch'))) return;
    root = doc.root;
    root.end = audio.duration;
    fit(root);
    toast(tr('opened'));
  } else {
    root = doc.root;
    fileName = doc.fileName;
    toast(tr('openedNoAudio'));
  }
  showWorkspace();
  changed();
}

/* =========================================================
   EDITOR DE SECCIONES (ventana)
   ========================================================= */
function buildSwatches() {
  const box = $('swatches');
  SWATCHES.forEach((c, i) => {
    const b = h('button', 'swatch');
    b.style.background = c;
    b.title = I18N[lang].swatches[i];
    b.dataset.color = c;
    b.onclick = () => {
      if (!editing) return;
      editing.color = c;
      $('modalColor').value = c;
      markSwatch();
      changed();
    };
    box.append(b);
  });
}

function markSwatch() {
  document.querySelectorAll('.swatch').forEach(s => s.classList.toggle('sel', editing && s.dataset.color === editing.color));
}

function openEditor(node) {
  editing = node;
  const L = node.level;
  $('modalTitle').textContent = tr('editTitle', { level: LEVEL_NAMES[L].toLowerCase() });
  $('modalRange').textContent = `${fmt(node.start, true)} – ${fmt(node.end, true)}`;
  $('modalLabel').value = node.label;
  $('modalColor').value = node.color;
  $('modalSub').hidden = L >= 3;
  if (L < 3) $('modalSub').textContent = tr('subInside', { mark: MARK_NAMES[L + 1] });
  $('modalPlay').disabled = !hasAudio;
  markSwatch();
  $('modal').hidden = false;
  setTimeout(() => { $('modalLabel').focus(); $('modalLabel').select(); }, 0);
}

function closeEditor() {
  $('modal').hidden = true;
  editing = null;
}

/* =========================================================
   HIZKUNTZA ALDATU / CAMBIAR IDIOMA
   ========================================================= */
function applyStatic() {
  document.documentElement.lang = lang;
  document.title = tr('docTitle');
  document.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = tr(e.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach(e => { e.innerHTML = tr(e.dataset.i18nHtml); });
  document.querySelectorAll('[data-i18n-title]').forEach(e => { e.title = tr(e.dataset.i18nTitle); });
  document.querySelectorAll('[data-i18n-aria]').forEach(e => { e.setAttribute('aria-label', tr(e.dataset.i18nAria)); });
  document.querySelectorAll('.lang-switch button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  document.querySelectorAll('.swatch').forEach((s, i) => { s.title = I18N[lang].swatches[i]; });
}

function setLang(l) {
  if (!I18N[l] || l === lang) return;
  const oldLevels = LEVEL_NAMES;
  lang = l;
  LEVEL_NAMES = I18N[l].levels;
  MARK_NAMES = I18N[l].marks;
  try { localStorage.setItem(LANG_KEY, l); } catch (e) { /* ez da gordetzen / no se guarda */ }
  // Izen lehenetsiak itzuli / traducir los nombres por defecto que no se han cambiado
  if (root) {
    (function walk(n) {
      n.children.forEach(c => { if (c.label === oldLevels[c.level]) c.label = LEVEL_NAMES[c.level]; walk(c); });
    })(root);
  }
  applyStatic();
  if (root) changed(); else renderMenu();
}

/* =========================================================
   GENERAL
   ========================================================= */
function showWorkspace() {
  $('empty').hidden = true;
  $('workspace').hidden = false;
}

function renderAll() {
  $('fileName').textContent = fileName + (hasAudio ? '' : tr('noAudioSuffix'));
  $('playBtn').disabled = !hasAudio;
  renderMenu();
  renderTimeline();
}

function changed() {
  renderAll();
  save();
}

/* ---------- Eventos ---------- */
$('audioInput').onchange = e => { loadAudioFile(e.target.files[0]); e.target.value = ''; };
$('jsonInput').onchange = e => { importAnalysis(e.target.files[0]); e.target.value = ''; };
$('exportBtn').onclick = exportAnalysis;
$('playBtn').onclick = togglePlay;
$('addMarkBtn').onclick = () => { if (root) addSubMark(root); };
$('toggleMenu').onclick = () => { $('sidebar').classList.toggle('collapsed'); renderTimeline(); };
$('empty').onclick = () => $('audioInput').click();

$('modalLabel').oninput = e => { if (editing) { editing.label = e.target.value; changed(); } };
$('modalLabel').onkeydown = e => { if (e.key === 'Enter') closeEditor(); };
$('modalColor').oninput = e => { if (editing) { editing.color = e.target.value; markSwatch(); changed(); } };
$('modalClose').onclick = closeEditor;
$('modalPlay').onclick = () => { const n = editing; closeEditor(); seek(n.start); audio.play(); };
$('modalSub').onclick = () => { const n = editing; closeEditor(); addSubMark(n); };
$('modal').onclick = e => { if (e.target === $('modal')) closeEditor(); };

// Arrastrar y soltar archivos
const main = $('main');
main.addEventListener('dragover', e => { e.preventDefault(); main.classList.add('over'); });
main.addEventListener('dragleave', e => { if (e.target === main) main.classList.remove('over'); });
main.addEventListener('drop', e => {
  e.preventDefault();
  main.classList.remove('over');
  const f = e.dataTransfer.files[0];
  if (!f) return;
  if (/\.json$/i.test(f.name)) importAnalysis(f); else loadAudioFile(f);
});

// Atajos de teclado
document.addEventListener('keydown', e => {
  if (!$('modal').hidden) { if (e.key === 'Escape') closeEditor(); return; }
  if (e.target.matches('input, textarea, select')) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
  else if (k === 'm') keyMark(1);
  else if (k === 'n') keyMark(2);
  else if (k === 'b') keyMark(3);
  else if (e.key === 'ArrowLeft' && hasAudio) seek(audio.currentTime - 5);
  else if (e.key === 'ArrowRight' && hasAudio) seek(audio.currentTime + 5);
});

// Redibujar al cambiar el tamaño de la ventana
let resizeRaf = 0;
window.addEventListener('resize', () => {
  cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(renderTimeline);
});

document.querySelectorAll('.lang-switch button').forEach(b => { b.onclick = () => setLang(b.dataset.lang); });

buildSwatches();
applyStatic();
renderMenu();
