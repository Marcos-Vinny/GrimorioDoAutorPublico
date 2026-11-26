const KEY = 'grimorio-do-autor-v1';
const $ = (s, r) => (r || document).querySelector(s);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const FONTS = [
  ['EB Garamond', 'serif', 'Serifadas'],
  ['Crimson Text', 'serif', 'Serifadas'],
  ['Cormorant Garamond', 'serif', 'Serifadas'],
  ['Libre Baskerville', 'serif', 'Serifadas'],
  ['Lora', 'serif', 'Serifadas'],
  ['Merriweather', 'serif', 'Serifadas'],
  ['Playfair Display', 'serif', 'Serifadas'],
  ['IM Fell English', 'serif', 'Serifadas'],
  ['Times New Roman', 'serif', 'Serifadas'],
  ['Georgia', 'serif', 'Serifadas'],
  ['Palatino Linotype', 'serif', 'Serifadas'],
  ['Open Sans', 'sans-serif', 'Sem serifa'],
  ['Arial', 'sans-serif', 'Sem serifa'],
  ['Courier Prime', 'monospace', 'Máquina de escrever'],
  ['Courier New', 'monospace', 'Máquina de escrever'],
  ['Cinzel', 'serif', 'Medievais e títulos'],
  ['MedievalSharp', 'cursive', 'Medievais e títulos'],
  ['Almendra', 'serif', 'Medievais e títulos'],
  ['Uncial Antiqua', 'cursive', 'Medievais e títulos'],
  ['Metamorphous', 'serif', 'Medievais e títulos']
];

const GF = {
  'EB Garamond': 'EB+Garamond:ital,wght@0,400;0,700;1,400;1,700',
  'Crimson Text': 'Crimson+Text:ital,wght@0,400;0,700;1,400;1,700',
  'Cormorant Garamond': 'Cormorant+Garamond:ital,wght@0,400;0,700;1,400;1,700',
  'Libre Baskerville': 'Libre+Baskerville:ital,wght@0,400;0,700;1,400',
  'Lora': 'Lora:ital,wght@0,400;0,700;1,400;1,700',
  'Merriweather': 'Merriweather:ital,wght@0,400;0,700;1,400;1,700',
  'Playfair Display': 'Playfair+Display:ital,wght@0,400;0,700;1,400;1,700',
  'IM Fell English': 'IM+Fell+English:ital@0;1',
  'Open Sans': 'Open+Sans:ital,wght@0,400;0,700;1,400;1,700',
  'Courier Prime': 'Courier+Prime:ital,wght@0,400;0,700;1,400;1,700',
  'Cinzel': 'Cinzel:wght@500;700',
  'MedievalSharp': 'MedievalSharp',
  'Almendra': 'Almendra:ital,wght@0,400;0,700;1,400;1,700',
  'Uncial Antiqua': 'Uncial+Antiqua',
  'Metamorphous': 'Metamorphous'
};

function fontStack(name) {
  const f = FONTS.find((x) => x[0] === name);
  return "'" + name + "'," + (f ? f[1] : 'serif');
}

const PAGES = {
  '14x21': [14, 21, '14 × 21 cm (padrão editorial)'],
  '16x23': [16, 23, '16 × 23 cm'],
  a5: [14.8, 21, 'A5 (14,8 × 21 cm)'],
  bolso: [11, 18, 'Bolso (11 × 18 cm)'],
  a4: [21, 29.7, 'A4 (21 × 29,7 cm)'],
  carta: [21.59, 27.94, 'Carta (21,6 × 27,9 cm)']
};

const RATIOS = [
  ['1/1', 'Quadrado 1:1'],
  ['4/3', 'Paisagem 4:3'],
  ['3/2', 'Paisagem 3:2'],
  ['16/9', 'Panorama 16:9'],
  ['3/4', 'Retrato 3:4'],
  ['2/3', 'Retrato 2:3']
];

const SB_SYMBOLS = ['* * *', '***', '#', '✦', '❦', '⁂', '—'];

const AUTO_ALL = { quotes: true, dash: true, ellipsis: true, spaces: true, scene: true, caps: false };

const PRESETS = {
  romance: {
    n: 'Romance — 14×21 cm (padrão editorial BR)',
    note: 'Miolo clássico de ficção: serifada 11,5 pt, entrelinha ≈1,3, texto justificado, recuo de 0,5 cm sem espaço entre parágrafos, sem recuo após título e quebra de cena, capítulo em página nova com abertura baixa e margem interna maior.',
    f: { font: 'EB Garamond', size: 11.5, ls: 1.15, align: 'justify', indent: 0.5, gap: 0, fnoi: true, hyph: true, page: '14x21', mt: 2, mb: 2, mi: 2.5, mo: 2, pnum: true, newPage: true, chAlign: 'center', chSize: 20, chNum: 'word', chUpper: false, sink: 3.5, drop: false, sbSym: '* * *', titlePage: true, toc: true },
    a: AUTO_ALL
  },
  bolso: {
    n: 'Livro de bolso — 11×18 cm',
    note: 'Formato compacto: corpo 10 pt, entrelinha mais fechada, margens menores e título de capítulo discreto.',
    f: { font: 'Crimson Text', size: 10, ls: 1.1, align: 'justify', indent: 0.45, gap: 0, fnoi: true, hyph: true, page: 'bolso', mt: 1.5, mb: 1.5, mi: 1.8, mo: 1.4, pnum: true, newPage: true, chAlign: 'center', chSize: 15, chNum: 'num', chUpper: false, sink: 2, drop: false, sbSym: '✦', titlePage: true, toc: false },
    a: AUTO_ALL
  },
  fantasia: {
    n: 'Fantasia clássica — 16×23 cm com capitular',
    note: 'Visual de grimório: corpo 12 pt, capitular na abertura de cada capítulo, título em caixa-alta e ornamento nas quebras de cena.',
    f: { font: 'EB Garamond', size: 12, ls: 1.2, align: 'justify', indent: 0.6, gap: 0, fnoi: true, hyph: true, page: '16x23', mt: 2.3, mb: 2.3, mi: 3, mo: 2.3, pnum: true, newPage: true, chAlign: 'center', chSize: 22, chNum: 'num', chUpper: true, sink: 5, drop: true, sbSym: '❦', titlePage: true, toc: true },
    a: AUTO_ALL
  },
  manuscrito: {
    n: 'Manuscrito padrão (Shunn) — Carta',
    note: 'Formato de submissão a editoras e revistas: Times 12 pt, espaço duplo, recuo de 1,27 cm (meia polegada), margens de 2,54 cm, # centralizado nas quebras de cena, capítulo em página nova com abertura a cerca de um terço da página.',
    f: { font: 'Times New Roman', size: 12, ls: 2, align: 'left', indent: 1.27, gap: 0, fnoi: false, hyph: false, page: 'carta', mt: 2.54, mb: 2.54, mi: 2.54, mo: 2.54, pnum: true, newPage: true, chAlign: 'center', chSize: 12, chNum: 'word', chUpper: false, sink: 7, drop: false, sbSym: '#', titlePage: true, toc: false },
    a: AUTO_ALL
  },
  abnt: {
    n: 'Acadêmico — ABNT (A4)',
    note: 'Padrão ABNT/NBR 14724: A4, margens de 3 cm (superior e esquerda) e 2 cm (inferior e direita), Times 12 pt, entrelinha 1,5, justificado, recuo de 1,25 cm, títulos em caixa-alta e negrito.',
    f: { font: 'Times New Roman', size: 12, ls: 1.5, align: 'justify', indent: 1.25, gap: 0, fnoi: false, hyph: false, page: 'a4', mt: 3, mb: 2, mi: 3, mo: 2, pnum: true, newPage: true, chAlign: 'left', chSize: 14, chNum: 'num', chUpper: true, sink: 0, drop: false, sbSym: '* * *', titlePage: true, toc: true },
    a: { quotes: true, dash: false, ellipsis: true, spaces: true, scene: false, caps: false }
  },
  ebook: {
    n: 'E-book (EPUB / leitura em tela)',
    note: 'Pensado para telas: alinhado à esquerda, recuo curto, entrelinha 1,3 e sem número de página fixo.',
    f: { font: 'Georgia', size: 11, ls: 1.15, align: 'left', indent: 0.6, gap: 0, fnoi: true, hyph: false, page: 'a5', mt: 2, mb: 2, mi: 2, mo: 2, pnum: false, newPage: true, chAlign: 'center', chSize: 20, chNum: 'word', chUpper: false, sink: 2, drop: false, sbSym: '* * *', titlePage: true, toc: true },
    a: AUTO_ALL
  },
  web: {
    n: 'Web novel / blog (parágrafos espaçados)',
    note: 'Sem recuo, com espaço entre parágrafos e alinhamento à esquerda, no estilo de leitura em plataformas online.',
    f: { font: 'Lora', size: 12, ls: 1.2, align: 'left', indent: 0, gap: 9, fnoi: false, hyph: false, page: 'a4', mt: 2.5, mb: 2.5, mi: 2.5, mo: 2.5, pnum: false, newPage: false, chAlign: 'left', chSize: 20, chNum: 'none', chUpper: false, sink: 0, drop: false, sbSym: '* * *', titlePage: false, toc: false },
    a: AUTO_ALL
  }
};

const DEF_FORMAT = Object.assign({}, PRESETS.romance.f);
const DEF_AUTO = Object.assign({}, PRESETS.romance.a);

const IMG = {};

const IDEAS_KEY = 'grimorio-ideias-v1';
const ideasStore = {
  async load() {
    const v = await store.get(IDEAS_KEY);
    return Array.isArray(v) ? v : [];
  },
  async save(list) {
    await store.set(IDEAS_KEY, list);
  }
};

const sugStore = {
  async list() {
    return state.suggestions.slice();
  },
  async add(s) {
    state.suggestions.push(s);
    save();
  },
  async del(id) {
    state.suggestions = state.suggestions.filter((x) => x.id !== id);
    save();
  }
};

const store = {
  db: null,
  mem: new Map(),
  open() {
    return new Promise((res) => {
      try {
        const r = indexedDB.open('grimorio-db', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('kv');
        r.onsuccess = () => {
          this.db = r.result;
          res();
        };
        r.onerror = () => res();
        r.onblocked = () => res();
      } catch (e) {
        res();
      }
    });
  },
  get(k) {
    return new Promise((res) => {
      if (!this.db) return res(this.mem.get(k));
      const r = this.db.transaction('kv').objectStore('kv').get(k);
      r.onsuccess = () => res(r.result);
      r.onerror = () => res(undefined);
    });
  },
  set(k, v) {
    return new Promise((res, rej) => {
      if (!this.db) {
        this.mem.set(k, v);
        return res();
      }
      const t = this.db.transaction('kv', 'readwrite');
      t.objectStore('kv').put(v, k);
      t.oncomplete = () => res();
      t.onerror = () => rej(t.error);
      t.onabort = () => rej(t.error);
    });
  },
  del(k) {
    return new Promise((res) => {
      if (!this.db) {
        this.mem.delete(k);
        return res();
      }
      const t = this.db.transaction('kv', 'readwrite');
      t.objectStore('kv').delete(k);
      t.oncomplete = () => res();
      t.onerror = () => res();
    });
  },
  imgs() {
    return new Promise((res) => {
      const out = {};
      if (!this.db) {
        this.mem.forEach((v, k) => {
          if (k.indexOf('img:') === 0) out[k.slice(4)] = v;
        });
        return res(out);
      }
      const r = this.db.transaction('kv').objectStore('kv').openCursor(IDBKeyRange.bound('img:', 'img:\uffff'));
      r.onsuccess = () => {
        const c = r.result;
        if (c) {
          out[String(c.key).slice(4)] = c.value;
          c.continue();
        } else res(out);
      };
      r.onerror = () => res(out);
    });
  }
};

let state;

function textToHtml(text) {
  const lines = String(text || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  return lines.length ? lines.map((l) => '<p>' + esc(l) + '</p>').join('') : '<p><br></p>';
}

function newCover(id, ratio) {
  return { id: id, zoom: 1, cx: 0.5, cy: 0.5, ratio: ratio || '4/3' };
}

function migrateImages(obj, ratio) {
  if (!Array.isArray(obj.images)) {
    obj.images = [];
    if (obj.image) {
      const id = uid();
      IMG[id] = obj.image;
      store.set('img:' + id, obj.image);
      obj.images.push(id);
    }
  }
  delete obj.image;
  if (!obj.images.length) obj.cover = null;
  else if (!obj.cover || obj.images.indexOf(obj.cover.id) < 0) obj.cover = newCover(obj.images[0], ratio);
}

function defaults() {
  return {
    title: '',
    author: '',
    chapters: [{ id: uid(), title: 'Capítulo 1', html: '<p><br></p>' }],
    locations: [{ id: uid(), name: 'Primeira Categoria', creatures: [], parent: null, open: false }],
    map: { html: '<p><br></p>', images: [], cover: null },
    places: [{ id: uid(), title: 'Primeiro Local', html: '<p><br></p>', images: [], cover: null }],
    lore: [{ id: uid(), title: 'Primeiro Tópico', html: '<p><br></p>', images: [], cover: null, parent: null, open: false, view: 'page', entries: [] }],
    suggestions: [],
    cur: { chapter: null, location: null, lore: null, place: null },
    format: Object.assign({}, DEF_FORMAT),
    auto: Object.assign({}, DEF_AUTO)
  };
}

function normalize(saved) {
  const st = Object.assign(defaults(), saved || {});
  st.format = Object.assign({}, DEF_FORMAT, (saved && saved.format) || {});
  st.auto = Object.assign({}, DEF_AUTO, (saved && saved.auto) || {});
  st.cur = Object.assign({ chapter: null, location: null, lore: null, place: null }, st.cur || {});
  if (!Array.isArray(st.places) || !st.places.length) st.places = defaults().places;
  st.places.forEach((t) => {
    t.images = t.images || [];
    if (t.cover === undefined) t.cover = null;
  });
  st.chapters.forEach((c) => {
    if (c.html == null) c.html = textToHtml(c.text);
    delete c.text;
  });
  st.lore.forEach((t) => {
    if (t.html == null) t.html = textToHtml(t.text);
    delete t.text;
    migrateImages(t, '16/9');
  });
  const locById = {};
  st.locations.forEach((l) => (locById[l.id] = l));
  st.locations.forEach((l) => {
    if (!l.parent || !locById[l.parent] || l.parent === l.id) l.parent = null;
    if (l.open === undefined) l.open = false;
  });
  st.locations.forEach((l) => {
    let p = l;
    let n = 0;
    while (p && p.parent && n < 100) {
      p = locById[p.parent];
      n++;
    }
    if (n >= 100) l.parent = null;
  });
  const loreById = {};
  st.lore.forEach((t) => (loreById[t.id] = t));
  st.lore.forEach((t) => {
    if (!t.parent || !loreById[t.parent] || t.parent === t.id) t.parent = null;
    if (t.open === undefined) t.open = false;
    if (t.view !== 'cards') t.view = 'page';
    if (!Array.isArray(t.entries)) t.entries = [];
    t.entries.forEach((e) => {
      e.images = e.images || [];
      if (e.cover === undefined) e.cover = null;
      if (e.html == null) e.html = '<p><br></p>';
    });
  });
  st.lore.forEach((t) => {
    let p = t;
    let n = 0;
    while (p && p.parent && n < 100) {
      p = loreById[p.parent];
      n++;
    }
    if (n >= 100) t.parent = null;
  });
  st.locations.forEach((l) => {
    if (l.name === 'Primeiro Local') l.name = 'Primeira Categoria';
    if (l.name === 'Novo Local') l.name = 'Nova Categoria';
    l.creatures = l.creatures || [];
    l.creatures.forEach((cr) => {
      if (cr.html == null) cr.html = textToHtml(cr.desc);
      delete cr.desc;
      migrateImages(cr, '4/3');
    });
  });
  const m = st.map || {};
  if (m.html == null) m.html = textToHtml(m.text);
  delete m.text;
  migrateImages(m, '3/2');
  st.map = m;
  st.suggestions = st.suggestions || [];
  return st;
}

// ---------- Projetos ----------
// O que é salvo no navegador é o "workspace": { v: 2, projects: [{ id, name, data }] }.
// "state" continua sendo o livro do projeto aberto, então o resto do código não muda.
let WS;
const PROJ_KEY = KEY + '-proj';

function normalizeWorkspace(saved) {
  if (saved && Array.isArray(saved.projects) && saved.projects.length) {
    const ws = { v: 2, projects: saved.projects };
    ws.projects.forEach((p) => {
      p.id = p.id || uid();
      p.name = String(p.name || '').trim() || 'Sem nome';
      p.data = normalize(p.data);
    });
    return ws;
  }
  // livro antigo (um só): vira o primeiro projeto, sem perder nada
  const data = normalize(saved);
  return { v: 2, projects: [{ id: uid(), name: (data.title || '').trim() || 'Meu livro', data: data }] };
}

function newProject(name) {
  return { id: uid(), name: name, data: normalize(null) };
}

function currentProject() {
  return WS.projects.find((p) => p.data === state) || WS.projects[0];
}

function pickProject() {
  let id = null;
  try {
    id = localStorage.getItem(PROJ_KEY);
  } catch (e) {}
  return WS.projects.find((p) => p.id === id) || WS.projects[0];
}

function rememberProject(p) {
  try {
    localStorage.setItem(PROJ_KEY, p.id);
  } catch (e) {}
}

function projectImageIds(st) {
  const ids = [];
  const add = (m) => (m && m.images ? m.images : []).forEach((i) => ids.push(i));
  st.locations.forEach((l) => (l.creatures || []).forEach(add));
  add(st.map);
  st.places.forEach(add);
  st.lore.forEach((t) => {
    add(t);
    (t.entries || []).forEach(add);
  });
  return ids;
}

function projectStats(st) {
  const words = st.chapters.reduce((n, c) => {
    const d = document.createElement('div');
    d.innerHTML = c.html || '';
    return n + countWords(d.textContent || '');
  }, 0);
  return st.chapters.length + (st.chapters.length === 1 ? ' capítulo' : ' capítulos') + ' · ' + plural(words);
}

function save() {
  store.set(KEY, WS).catch(() => alert('Não foi possível salvar no armazenamento do navegador.'));
  return true;
}

function makeSaver(labelEl) {
  let timer;
  return function () {
    labelEl.textContent = 'Salvando...';
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (save()) labelEl.textContent = 'Salvo ✓';
    }, 400);
  };
}

function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function plural(n) {
  return n + (n === 1 ? ' palavra' : ' palavras');
}

function readImage(file, maxSize, quality) {
  return new Promise((res, rej) => {
    const reader = new FileReader();
    reader.onerror = () => rej(reader.error);
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => rej(new Error('imagem inválida'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        res(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function addImageFile(file) {
  const data = await readImage(file, 1800, 0.82);
  const id = uid();
  IMG[id] = data;
  await store.set('img:' + id, data);
  return id;
}

function dropImage(id) {
  delete IMG[id];
  store.del('img:' + id);
}

function paintFrame(el, id, cover, opt) {
  opt = opt || {};
  el.classList.add('frame');
  el.style.aspectRatio = (cover && cover.ratio) || opt.ratio || '4/3';
  el.innerHTML = '';
  el.onpointerdown = el.onpointermove = el.onpointerup = null;
  const src = id && IMG[id];
  if (!src) {
    el.classList.add('noimg');
    el.classList.remove('edit');
    el.textContent = opt.empty || '🐉';
    return { lay() {} };
  }
  el.classList.remove('noimg');
  const img = new Image();
  img.draggable = false;
  img.alt = '';
  el.appendChild(img);
  const c = cover || { zoom: 1, cx: 0.5, cy: 0.5 };
  const dim = { w: 1, h: 1 };
  function lay() {
    const fw = el.clientWidth;
    const fh = el.clientHeight;
    const nw = img.naturalWidth;
    const nh = img.naturalHeight;
    if (!fw || !fh || !nw) return;
    const s = Math.max(fw / nw, fh / nh) * (c.zoom || 1);
    const w = nw * s;
    const h = nh * s;
    let l = fw / 2 - (c.cx == null ? 0.5 : c.cx) * w;
    let t = fh / 2 - (c.cy == null ? 0.5 : c.cy) * h;
    l = Math.min(0, Math.max(fw - w, l));
    t = Math.min(0, Math.max(fh - h, t));
    dim.w = w;
    dim.h = h;
    if (opt.edit) {
      c.cx = (fw / 2 - l) / w;
      c.cy = (fh / 2 - t) / h;
    }
    img.style.width = w + 'px';
    img.style.height = h + 'px';
    img.style.left = l + 'px';
    img.style.top = t + 'px';
  }
  img.onload = lay;
  img.src = src;
  if (window.ResizeObserver) new ResizeObserver(lay).observe(el);
  if (opt.edit) {
    el.classList.add('edit');
    let d = null;
    el.onpointerdown = (e) => {
      d = { x: e.clientX, y: e.clientY };
      el.setPointerCapture(e.pointerId);
    };
    el.onpointermove = (e) => {
      if (!d) return;
      c.cx -= (e.clientX - d.x) / dim.w;
      c.cy -= (e.clientY - d.y) / dim.h;
      d.x = e.clientX;
      d.y = e.clientY;
      lay();
      if (opt.onChange) opt.onChange();
    };
    el.onpointerup = () => {
      d = null;
    };
  } else el.classList.remove('edit');
  return { lay: lay };
}

function mountGallery(host, model, o) {
  o = o || {};
  const defRatio = o.ratio || '4/3';
  host.innerHTML =
    '<div class="gal">' +
    '<div class="gal-frame"></div>' +
    '<div class="gal-ctrl">' +
    '<label>Zoom da capa<input type="range" class="g-zoom" min="1" max="4" step="0.05" value="1"></label>' +
    '<label>Proporção<select class="g-ratio">' +
    RATIOS.map((r) => '<option value="' + r[0] + '">' + r[1] + '</option>').join('') +
    '</select></label>' +
    '<button type="button" class="btn ghost g-center">Centralizar</button>' +
    '</div>' +
    '<p class="gal-hint">Arraste a imagem para posicionar a capa. Use ★ para escolher qual foto é a capa.</p>' +
    '<div class="gal-thumbs"></div>' +
    '<label class="btn gal-add">+ Anexar imagens<input type="file" class="g-file" accept="image/*" multiple hidden></label>' +
    '</div>';
  const frame = $('.gal-frame', host);
  const zoom = $('.g-zoom', host);
  const ratio = $('.g-ratio', host);
  const thumbs = $('.gal-thumbs', host);
  let ctl = null;

  function changed() {
    if (o.onChange) o.onChange();
  }

  function render() {
    if (model.images.length && (!model.cover || model.images.indexOf(model.cover.id) < 0)) {
      model.cover = newCover(model.images[0], model.cover ? model.cover.ratio : defRatio);
    }
    if (!model.images.length) model.cover = null;
    const cv = model.cover;
    ctl = paintFrame(frame, cv && cv.id, cv, { ratio: defRatio, edit: true, empty: 'Nenhuma imagem anexada', onChange: changed });
    zoom.value = cv ? cv.zoom : 1;
    ratio.value = cv ? cv.ratio : defRatio;
    zoom.disabled = ratio.disabled = !cv;
    thumbs.innerHTML = '';
    model.images.forEach((id, i) => {
      const t = document.createElement('div');
      t.className = 'thumb' + (cv && cv.id === id ? ' cur' : '');
      t.innerHTML = '<img alt=""><button type="button" class="t-cover" title="Usar como capa">★</button><button type="button" class="t-del" title="Remover">✕</button>';
      $('img', t).src = IMG[id] || '';
      $('img', t).addEventListener('click', () => openViewer(model.images, i));
      $('.t-cover', t).addEventListener('click', () => {
        model.cover = newCover(id, cv ? cv.ratio : defRatio);
        changed();
        render();
      });
      $('.t-del', t).addEventListener('click', () => {
        if (!confirm('Remover esta imagem?')) return;
        model.images = model.images.filter((x) => x !== id);
        if (o.onRemove) o.onRemove(id);
        else dropImage(id);
        changed();
        render();
      });
      thumbs.appendChild(t);
    });
  }

  zoom.addEventListener('input', () => {
    if (!model.cover) return;
    model.cover.zoom = parseFloat(zoom.value);
    ctl.lay();
    changed();
  });
  ratio.addEventListener('change', () => {
    if (!model.cover) return;
    model.cover.ratio = ratio.value;
    render();
    changed();
  });
  $('.g-center', host).addEventListener('click', () => {
    if (!model.cover) return;
    model.cover.cx = 0.5;
    model.cover.cy = 0.5;
    model.cover.zoom = 1;
    changed();
    render();
  });
  $('.g-file', host).addEventListener('change', async (e) => {
    const files = Array.from(e.target.files);
    e.target.value = '';
    for (const f of files) {
      try {
        const id = await addImageFile(f);
        model.images.push(id);
        if (o.onAdd) o.onAdd(id);
      } catch (err) {
        alert('Não foi possível ler a imagem "' + f.name + '".');
      }
    }
    changed();
    render();
  });
  render();
  return { render: render };
}

function renderShowcase(host, model, o) {
  o = o || {};
  host.innerHTML = '';
  if (!model.images || !model.images.length) {
    if (o.empty) host.innerHTML = '<p class="show-empty">' + esc(o.empty) + '</p>';
    return;
  }
  const cv = model.cover || newCover(model.images[0]);
  const fr = document.createElement('div');
  fr.className = 'show-cover';
  paintFrame(fr, cv.id, cv, {});
  fr.addEventListener('click', () => openViewer(model.images, Math.max(0, model.images.indexOf(cv.id))));
  host.appendChild(fr);
  if (model.images.length > 1) {
    const row = document.createElement('div');
    row.className = 'show-thumbs';
    model.images.forEach((id, i) => {
      const im = new Image();
      im.alt = '';
      im.src = IMG[id] || '';
      if (id === cv.id) im.className = 'cur';
      im.addEventListener('click', () => openViewer(model.images, i));
      row.appendChild(im);
    });
    host.appendChild(row);
  }
}

const viewer = $('#viewer');
const vStage = $('#vStage');
const vImg = $('#vImg');
const V = { ids: [], i: 0, s: 1, x: 0, y: 0 };
const ptrs = new Map();
let vMoved = false;
let vPinch = 0;

function vApply() {
  vImg.style.transform = 'translate(' + V.x + 'px,' + V.y + 'px) scale(' + V.s + ')';
}

function vShow(i) {
  V.i = (i + V.ids.length) % V.ids.length;
  V.s = 1;
  V.x = 0;
  V.y = 0;
  vImg.src = IMG[V.ids[V.i]] || '';
  vApply();
  $('#vCount').textContent = V.ids.length > 1 ? V.i + 1 + ' / ' + V.ids.length : '';
  $('#vPrev').hidden = $('#vNext').hidden = V.ids.length < 2;
}

function openViewer(ids, i) {
  if (!ids || !ids.length) return;
  V.ids = ids.slice();
  vShow(i || 0);
  if (!viewer.open) viewer.showModal();
}

function vZoom(f, cx, cy) {
  const ns = clamp(V.s * f, 1, 10);
  const k = ns / V.s;
  V.x = cx - (cx - V.x) * k;
  V.y = cy - (cy - V.y) * k;
  V.s = ns;
  if (ns === 1) {
    V.x = 0;
    V.y = 0;
  }
  vApply();
}

function vPoint(x, y) {
  const r = vStage.getBoundingClientRect();
  return [x - r.left - r.width / 2, y - r.top - r.height / 2];
}

vStage.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    const p = vPoint(e.clientX, e.clientY);
    vZoom(e.deltaY < 0 ? 1.2 : 1 / 1.2, p[0], p[1]);
  },
  { passive: false }
);

vStage.addEventListener('pointerdown', (e) => {
  vStage.setPointerCapture(e.pointerId);
  ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  vMoved = false;
  if (ptrs.size === 2) {
    const a = Array.from(ptrs.values());
    vPinch = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]);
  }
});

vStage.addEventListener('pointermove', (e) => {
  if (!ptrs.has(e.pointerId)) return;
  const old = ptrs.get(e.pointerId);
  const dx = e.clientX - old[0];
  const dy = e.clientY - old[1];
  ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  if (Math.abs(dx) + Math.abs(dy) > 2) vMoved = true;
  if (ptrs.size === 2) {
    const a = Array.from(ptrs.values());
    const d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]);
    if (vPinch) {
      const m = vPoint((a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2);
      vZoom(d / vPinch, m[0], m[1]);
    }
    vPinch = d;
  } else if (V.s > 1) {
    V.x += dx;
    V.y += dy;
    vApply();
  }
});

function vRelease(e) {
  ptrs.delete(e.pointerId);
  vPinch = 0;
}

vStage.addEventListener('pointerup', (e) => {
  const click = !vMoved && ptrs.size === 1 && e.target === vStage;
  vRelease(e);
  if (click) viewer.close();
});

vStage.addEventListener('pointercancel', vRelease);

vImg.addEventListener('dblclick', (e) => {
  if (V.s > 1) {
    V.s = 1;
    V.x = 0;
    V.y = 0;
    vApply();
  } else {
    const p = vPoint(e.clientX, e.clientY);
    vZoom(2.5, p[0], p[1]);
  }
});

$('#vPrev').addEventListener('click', () => vShow(V.i - 1));
$('#vNext').addEventListener('click', () => vShow(V.i + 1));
$('#vIn').addEventListener('click', () => vZoom(1.4, 0, 0));
$('#vOut').addEventListener('click', () => vZoom(1 / 1.4, 0, 0));
$('#vReset').addEventListener('click', () => vShow(V.i));
$('#vClose').addEventListener('click', () => viewer.close());

viewer.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') vShow(V.i - 1);
  else if (e.key === 'ArrowRight') vShow(V.i + 1);
  else if (e.key === '+' || e.key === '=') vZoom(1.4, 0, 0);
  else if (e.key === '-') vZoom(1 / 1.4, 0, 0);
  else if (e.key === '0') vShow(V.i);
});

const SB_RE = /^(\*\s*){3,}$|^[-—–]{3,}$|^#{1,3}$|^[✦❦⁂]$/;

function cleanFont(f) {
  return String(f || '').split(',')[0].replace(/["']/g, '').replace(/[^\w \-]/g, '').trim();
}

function styleOf(n, st) {
  const s = Object.assign({}, st);
  const t = n.tagName;
  if (t === 'B' || t === 'STRONG') s.b = true;
  if (t === 'I' || t === 'EM') s.i = true;
  if (t === 'U') s.u = true;
  if (t === 'FONT' && n.getAttribute('face')) s.f = cleanFont(n.getAttribute('face'));
  const raw = n.getAttribute('style') || '';
  const sty = raw.toLowerCase();
  if (/font-weight:\s*(bold|bolder|[6-9]00)/.test(sty)) s.b = true;
  else if (/font-weight:\s*(normal|[1-5]00)/.test(sty)) s.b = false;
  if (/font-style:\s*italic/.test(sty)) s.i = true;
  else if (/font-style:\s*normal/.test(sty)) s.i = false;
  if (/text-decoration[^;]*underline/.test(sty)) s.u = true;
  const m = /font-family:\s*([^;]+)/i.exec(raw);
  if (m) s.f = cleanFont(m[1]);
  return s;
}

function alignOf(n) {
  const m = /text-align:\s*(left|center|right|justify)/i.exec(n.getAttribute('style') || '');
  const a = m ? m[1].toLowerCase() : (n.getAttribute('align') || '').toLowerCase();
  return /^(left|center|right|justify)$/.test(a) ? a : null;
}

function parseBlocks(html) {
  const root = document.createElement('div');
  root.innerHTML = html || '';
  const out = [];
  let cur = null;
  const flush = () => {
    if (cur) out.push(cur);
    cur = null;
  };
  const open = (align, sb) => {
    flush();
    cur = { align: align || null, sb: !!sb, runs: [] };
  };
  function walk(n, st) {
    if (n.nodeType === 3) {
      if (!cur) open();
      cur.runs.push(Object.assign({ t: n.nodeValue.replace(/\u00a0/g, ' ').replace(/\u200b/g, '') }, st));
      return;
    }
    if (n.nodeType !== 1) return;
    const tag = n.tagName;
    if (tag === 'BR') {
      if (!cur) open();
      cur.runs.push({ br: true });
      return;
    }
    if (/^(P|DIV|H[1-6]|LI|BLOCKQUOTE)$/.test(tag)) {
      open(alignOf(n), n.classList.contains('sb'));
      const s2 = styleOf(n, st);
      n.childNodes.forEach((c) => walk(c, s2));
      flush();
      return;
    }
    const s2 = styleOf(n, st);
    n.childNodes.forEach((c) => walk(c, s2));
  }
  root.childNodes.forEach((c) => walk(c, {}));
  flush();
  const res = [];
  out.forEach((b) => {
    b.runs = b.runs.filter((r) => r.br || r.t !== '');
    while (b.runs.length && b.runs[b.runs.length - 1].br) b.runs.pop();
    while (b.runs.length && b.runs[0].br) b.runs.shift();
    const first = b.runs.find((r) => !r.br);
    const last = b.runs.slice().reverse().find((r) => !r.br);
    if (first) first.t = first.t.replace(/^\s+/, '');
    if (last) last.t = last.t.replace(/\s+$/, '');
    b.runs = b.runs.filter((r) => r.br || r.t !== '');
    const text = b.runs.map((r) => (r.br ? '\n' : r.t)).join('').trim();
    if (b.sb || SB_RE.test(text)) {
      b.sb = true;
      b.runs = [];
      res.push(b);
    } else if (text) res.push(b);
  });
  return res;
}

function markFirst(blocks) {
  blocks.forEach((b, i) => {
    b.first = !b.sb && (i === 0 || blocks[i - 1].sb);
  });
  return blocks;
}

function runHTML(r) {
  if (r.br) return '<br/>';
  let s = esc(r.t);
  if (r.b) s = '<strong>' + s + '</strong>';
  if (r.i) s = '<em>' + s + '</em>';
  if (r.u) s = '<u>' + s + '</u>';
  if (r.f) s = '<span style="font-family:' + fontStack(r.f) + '">' + s + '</span>';
  return s;
}

function renderBlocks(blocks, F) {
  return blocks
    .map((b) => {
      if (b.sb) return '<p class="sb">' + esc(F.sbSym) + '</p>';
      const cls = b.first && F.fnoi ? ' class="f"' : '';
      const st = b.align ? ' style="text-align:' + b.align + '"' : '';
      return '<p' + cls + st + '>' + b.runs.map(runHTML).join('') + '</p>';
    })
    .join('\n');
}

function safeHTML(html) {
  return renderBlocks(parseBlocks(html), { sbSym: '* * *', fnoi: false });
}

function hasText(html) {
  return parseBlocks(html).length > 0;
}

function textBefore(el, sel, full) {
  const r = sel.getRangeAt(0);
  let b = r.startContainer;
  while (b && b !== el && b.parentNode !== el) b = b.parentNode;
  if (!b || b === el || b.nodeType !== 1) return '';
  const pre = document.createRange();
  pre.selectNodeContents(b);
  pre.setEnd(r.startContainer, r.startOffset);
  const s = pre.toString();
  return full ? s : s.slice(-3);
}

function smartText(s, prev, a) {
  let t = s;
  if (a.spaces) {
    t = t.replace(/[ \u00a0]{2,}/g, ' ');
    if (/\s$/.test(prev)) t = t.replace(/^[ \u00a0]+/, '');
  }
  if (a.ellipsis) t = t.replace(/\.{3,}/g, '…');
  if (a.dash) {
    t = t.replace(/--+/g, '—');
    if (!prev) t = t.replace(/^\s*[-–](?=\s|$)/, '—');
  }
  if (a.quotes) {
    t = (prev + t)
      .replace(/(^|[\s(\[{—–“‘])"/g, '$1“')
      .replace(/"/g, '”')
      .replace(/(^|[\s(\[{—–“])'/g, '$1‘')
      .replace(/'/g, '’')
      .slice(prev.length);
  }
  if (a.caps) {
    t = (prev + t)
      .replace(/(^|[.!?]["”’)\]]*\s+|^[—–]\s*)(\p{Ll})/gu, (m, x, c) => x + c.toUpperCase())
      .slice(prev.length);
  }
  return t;
}

function fixHTML(html, a) {
  const box = document.createElement('div');
  box.innerHTML = html || '';
  Array.from(box.children).forEach((b) => {
    if (a.scene && !b.classList.contains('sb') && SB_RE.test(b.textContent.trim())) {
      b.className = 'sb';
      b.removeAttribute('style');
      b.setAttribute('contenteditable', 'false');
      b.textContent = '';
      return;
    }
    let prev = '';
    const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      const v = smartText(n.nodeValue, prev, a);
      n.nodeValue = v;
      if (v) prev = v.slice(-1);
    }
  });
  return box.innerHTML;
}

function applyFormat(el) {
  const F = state.format;
  el.style.setProperty('--ff', fontStack(F.font));
  el.style.setProperty('--fs', F.size);
  el.style.setProperty('--ls', (F.ls * 1.15).toFixed(3));
  el.style.setProperty('--al', F.align);
  el.style.setProperty('--ind', (F.indent / (F.size * 0.03528)).toFixed(3) + 'em');
  el.style.setProperty('--gap', F.gap + 'pt');
  el.style.setProperty('--sb', JSON.stringify(F.sbSym));
  el.classList.toggle('fnoi', !!F.fnoi);
  el.classList.toggle('hy', !!F.hyph);
}

const editors = new Set();

document.addEventListener('selectionchange', () => {
  editors.forEach((e) => {
    if (!e.el.isConnected) editors.delete(e);
    else e.sync();
  });
});

try {
  document.execCommand('defaultParagraphSeparator', false, 'p');
  document.execCommand('styleWithCSS', false, true);
} catch (e) {}

function alIcon(k) {
  const W = k === 3 ? [12, 12, 12, 12] : [12, 8, 12, 8];
  let p = '';
  W.forEach((w, i) => {
    const x = k === 1 ? (14 - w) / 2 : k === 2 ? 13 - w : 1;
    p += '<rect x="' + x + '" y="' + (1 + i * 3.5) + '" width="' + w + '" height="1.6"/>';
  });
  return '<svg viewBox="0 0 14 14" width="14" height="14" fill="currentColor">' + p + '</svg>';
}

function fontOptions() {
  const groups = {};
  FONTS.forEach((f) => {
    (groups[f[2]] = groups[f[2]] || []).push(f[0]);
  });
  return Object.keys(groups)
    .map((g) => '<optgroup label="' + g + '">' + groups[g].map((n) => '<option value="' + n + '">' + n + '</option>').join('') + '</optgroup>')
    .join('');
}

function mountEditor(host, o) {
  o = o || {};
  host.innerHTML = '';
  host.classList.add('ed');
  const tb = document.createElement('div');
  tb.className = 'tb';
  const BT = [
    ['bold', '<b>N</b>', 'Negrito (Ctrl+B)'],
    ['italic', '<i>I</i>', 'Itálico (Ctrl+I)'],
    ['underline', '<u>S</u>', 'Sublinhado (Ctrl+U)'],
    ['justifyLeft', alIcon(0), 'Alinhar à esquerda'],
    ['justifyCenter', alIcon(1), 'Centralizar'],
    ['justifyRight', alIcon(2), 'Alinhar à direita'],
    ['justifyFull', alIcon(3), 'Justificar']
  ];
  tb.innerHTML =
    '<select class="tb-font" title="Fonte do trecho selecionado"><option value="">Fonte</option>' +
    fontOptions() +
    '</select>' +
    BT.map((b) => '<button type="button" data-c="' + b[0] + '" title="' + b[2] + '">' + b[1] + '</button>').join('') +
    (o.book ? '<button type="button" data-c="scene" title="Inserir quebra de cena">✦</button>' : '') +
    '<button type="button" data-c="clear" title="Limpar formatação do trecho">Tx</button>' +
    (o.book ? '<button type="button" data-c="fmt" class="tb-fmt" title="Formatação do livro">⚙ Formatação</button>' : '');
  const el = document.createElement('div');
  el.className = 'rich' + (o.book ? ' book' : '');
  el.contentEditable = 'true';
  el.spellcheck = true;
  el.dataset.ph = o.placeholder || '';
  host.append(tb, el);
  const sel = $('.tb-font', tb);
  let last = null;

  function refreshEmpty() {
    el.classList.toggle('empty', !el.textContent.replace(/\u200b/g, '').trim() && !el.querySelector('.sb'));
  }

  function fire() {
    refreshEmpty();
    if (o.onChange) o.onChange();
  }

  function caret(n) {
    const r = document.createRange();
    r.setStart(n, 0);
    r.collapse(true);
    const s = getSelection();
    s.removeAllRanges();
    s.addRange(r);
  }

  function curBlock() {
    const s = getSelection();
    if (!s.rangeCount) return null;
    let n = s.anchorNode;
    while (n && n.parentNode !== el) n = n.parentNode;
    return n && n.nodeType === 1 ? n : null;
  }

  function sceneNode() {
    const p = document.createElement('p');
    p.className = 'sb';
    p.setAttribute('contenteditable', 'false');
    return p;
  }

  function toScene(b) {
    const sb = sceneNode();
    const np = document.createElement('p');
    np.innerHTML = '<br>';
    if (b && !b.textContent.trim() && !b.classList.contains('sb')) b.replaceWith(sb);
    else if (b) b.after(sb);
    else el.appendChild(sb);
    sb.after(np);
    caret(np);
    fire();
  }

  function sync() {
    const s = getSelection();
    if (!s.rangeCount || !el.contains(s.anchorNode)) return;
    last = s.getRangeAt(0).cloneRange();
    ['bold', 'italic', 'underline', 'justifyLeft', 'justifyCenter', 'justifyRight', 'justifyFull'].forEach((c) => {
      const b = $('[data-c="' + c + '"]', tb);
      let on = false;
      try {
        on = document.queryCommandState(c);
      } catch (e) {}
      if (b) b.classList.toggle('on', on);
    });
    let fn = '';
    try {
      fn = cleanFont(document.queryCommandValue('fontName'));
    } catch (e) {}
    sel.value = FONTS.some((f) => f[0] === fn) ? fn : '';
  }

  function restore() {
    el.focus();
    if (last) {
      const s = getSelection();
      s.removeAllRanges();
      s.addRange(last);
    }
  }

  tb.addEventListener('mousedown', (e) => {
    if (e.target.closest('button')) e.preventDefault();
  });

  tb.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const c = b.dataset.c;
    if (c === 'fmt') {
      if (o.onFormat) o.onFormat();
      return;
    }
    restore();
    if (c === 'scene') toScene(curBlock());
    else if (c === 'clear') document.execCommand('removeFormat');
    else document.execCommand(c, false, null);
    fire();
    sync();
  });

  sel.addEventListener('change', () => {
    if (!sel.value) return;
    restore();
    document.execCommand('fontName', false, sel.value);
    fire();
    sync();
  });

  el.addEventListener('input', () => {
    if (!el.firstChild || el.innerHTML === '<br>') {
      el.innerHTML = '<p><br></p>';
      caret(el.firstChild);
    }
    fire();
  });

  el.addEventListener('paste', (e) => {
    e.preventDefault();
    const t = (e.clipboardData || window.clipboardData).getData('text/plain');
    let lines = (t || '')
      .replace(/\r/g, '')
      .split('\n')
      .map((s) => s.replace(/\s+$/, ''))
      .filter((s) => s.trim());
    if (!lines.length) return;
    if (o.book) lines = lines.map((s) => smartText(s, '', state.auto));
    if (lines.length === 1) document.execCommand('insertText', false, lines[0]);
    else document.execCommand('insertHTML', false, lines.map((s) => '<p>' + esc(s) + '</p>').join(''));
  });

  el.addEventListener('keydown', (e) => {
    if (!o.book || e.ctrlKey || e.metaKey || e.altKey) return;
    const s = getSelection();
    if (!s.rangeCount) return;
    if (e.key === 'Enter' && !e.shiftKey && state.auto.scene) {
      const b = curBlock();
      if (b && !b.classList.contains('sb') && SB_RE.test(b.textContent.trim())) {
        e.preventDefault();
        const sb = sceneNode();
        const np = document.createElement('p');
        np.innerHTML = '<br>';
        b.replaceWith(sb);
        sb.after(np);
        caret(np);
        fire();
      }
    } else if (e.key === 'Backspace' && s.isCollapsed) {
      const b = curBlock();
      if (b && b.previousElementSibling && b.previousElementSibling.classList.contains('sb') && textBefore(el, s, true) === '') {
        e.preventDefault();
        b.previousElementSibling.remove();
        fire();
      }
    }
  });

  el.addEventListener('beforeinput', (e) => {
    if (!o.book || e.inputType !== 'insertText' || !e.data || e.data.length !== 1 || e.isComposing) return;
    const s = getSelection();
    if (!s.rangeCount) return;
    const a = state.auto;
    const ch = e.data;
    const before = textBefore(el, s, false);
    let rep = null;
    let back = 0;
    if (a.quotes && ch === '"') rep = /(^|[\s(\[{—–“‘-])$/.test(before) ? '“' : '”';
    else if (a.quotes && ch === "'") rep = /(^|[\s(\[{—–“])$/.test(before) ? '‘' : '’';
    else if (a.dash && ch === '-') {
      if (before === '') rep = '—';
      else if (before.slice(-1) === '-') {
        rep = '—';
        back = 1;
      }
    } else if (a.ellipsis && ch === '.' && before.slice(-2) === '..') {
      rep = '…';
      back = 2;
    } else if (a.spaces && ch === ' ' && before !== '' && /[ \u00a0]$/.test(before)) {
      e.preventDefault();
      return;
    } else if (a.caps && /\p{Ll}/u.test(ch) && (before === '' || /^[—–]\s*$/.test(before) || /[.!?]["”’)\]]*\s+$/.test(before))) {
      rep = ch.toUpperCase();
    }
    if (rep === null) return;
    e.preventDefault();
    for (let i = 0; i < back; i++) document.execCommand('delete');
    document.execCommand('insertText', false, rep);
  });

  const api = {
    el: el,
    sync: sync,
    setHTML(html) {
      el.innerHTML = html && html.trim() ? html : '<p><br></p>';
      last = null;
      refreshEmpty();
    },
    getHTML() {
      return el.innerHTML;
    },
    focus() {
      el.focus();
    }
  };
  editors.add(api);
  if (o.book) applyFormat(el);
  api.setHTML('');
  return api;
}

const X = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const tw = (cm) => Math.round(cm * 566.93);

function bookModel(scope) {
  const list = scope === 'current' ? [currentChapter()] : state.chapters;
  return {
    title: state.title || 'Meu Livro',
    author: state.author || '',
    F: Object.assign({}, state.format),
    secs: list.map((c) => ({
      title: c.title || '',
      n: state.chapters.indexOf(c) + 1,
      blocks: markFirst(parseBlocks(c.html))
    }))
  };
}

function chHead(M, s) {
  const F = M.F;
  const lines = [];
  if (F.chNum === 'word') lines.push('Capítulo ' + s.n);
  else if (F.chNum === 'num') lines.push(String(s.n));
  const dflt = /^cap[ií]tulo\s*\d+$/i.test(s.title.trim());
  if (s.title && !(dflt && lines.length)) lines.push(s.title);
  if (!lines.length) lines.push('Capítulo ' + s.n);
  return lines;
}

function safeName(t) {
  return (String(t || 'meu-livro').replace(/[^\w\- ]+/g, '').trim() || 'meu-livro').slice(0, 80);
}

function plainBlock(b) {
  return b.runs.map((r) => (r.br ? '\n' : r.t)).join('');
}

function toTXT(M) {
  const F = M.F;
  let o = M.title.toUpperCase() + '\n';
  if (M.author) o += '\n' + M.author + '\n';
  o += '\n\n';
  if (F.toc) {
    o += 'SUMÁRIO\n\n';
    M.secs.forEach((s) => {
      o += chHead(M, s).join(' — ') + '\n';
    });
    o += '\n\n';
  }
  M.secs.forEach((s) => {
    const h = chHead(M, s).join('\n');
    o += (F.chUpper ? h.toUpperCase() : h) + '\n\n';
    s.blocks.forEach((b) => {
      o += (b.sb ? F.sbSym : plainBlock(b)) + '\n\n';
    });
    o += '\n';
  });
  return o;
}

function mdWrap(t, m) {
  const x = /^(\s*)([\s\S]*?)(\s*)$/.exec(t);
  return x[2] ? x[1] + m + x[2] + m + x[3] : t;
}

function toMD(M) {
  const F = M.F;
  let o = '# ' + M.title + '\n\n';
  if (M.author) o += '*' + M.author + '*\n\n';
  if (F.toc) {
    o += '## Sumário\n\n';
    M.secs.forEach((s) => {
      o += '- ' + chHead(M, s).join(' — ') + '\n';
    });
    o += '\n';
  }
  M.secs.forEach((s) => {
    o += '\n## ' + chHead(M, s).join(' — ') + '\n\n';
    s.blocks.forEach((b) => {
      if (b.sb) {
        o += '* * *\n\n';
        return;
      }
      o +=
        b.runs
          .map((r) => {
            if (r.br) return '  \n';
            let t = r.t;
            if (r.b && r.i) t = mdWrap(t, '***');
            else if (r.b) t = mdWrap(t, '**');
            else if (r.i) t = mdWrap(t, '*');
            if (r.u) t = '<u>' + t + '</u>';
            return t;
          })
          .join('') + '\n\n';
    });
  });
  return o;
}

function usedFonts(M) {
  const used = new Set([M.F.font]);
  M.secs.forEach((s) => s.blocks.forEach((b) => b.runs.forEach((r) => r.f && used.add(r.f))));
  return Array.from(used);
}

function fontLink(M) {
  const fam = usedFonts(M)
    .filter((f) => GF[f])
    .map((f) => 'family=' + GF[f]);
  return fam.length ? '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?' + fam.join('&amp;') + '&amp;display=swap"/>' : '';
}

function bookCSS(F, mode) {
  const pg = PAGES[F.page] || PAGES['14x21'];
  const ep = mode === 'epub';
  const ind = (F.indent / (F.size * 0.03528)).toFixed(2) + 'em';
  const lh = (F.ls * 1.15).toFixed(2);
  let c = '';
  if (!ep) {
    c += '@page{size:' + pg[0] + 'cm ' + pg[1] + 'cm;margin:' + F.mt + 'cm ' + F.mo + 'cm ' + F.mb + 'cm ' + F.mi + 'cm}';
    c += '@page:right{margin-left:' + F.mi + 'cm;margin-right:' + F.mo + 'cm}';
    c += '@page:left{margin-left:' + F.mo + 'cm;margin-right:' + F.mi + 'cm}';
    if (F.pnum) {
      c += '@page{@bottom-center{content:counter(page);font-family:' + fontStack(F.font) + ';font-size:' + Math.max(8, F.size - 1.5) + 'pt}}';
      if (F.titlePage) c += '@page:first{@bottom-center{content:none}}';
    }
  }
  c += 'html,body{margin:0;padding:0}';
  c += 'body{font-family:' + fontStack(F.font) + ';' + (ep ? '' : 'font-size:' + F.size + 'pt;') + 'line-height:' + lh + ';text-align:' + F.align + ';hyphens:' + (F.hyph ? 'auto' : 'manual') + ';-webkit-hyphens:' + (F.hyph ? 'auto' : 'manual') + ';color:#000}';
  c += 'p{margin:0 0 ' + F.gap + 'pt;text-indent:' + ind + ';orphans:2;widows:2}';
  c += 'p.f{text-indent:0}';
  c += 'p.sb{text-align:center;text-indent:0;margin:1.1em 0;letter-spacing:.3em}';
  c += 'p.sb+p{text-indent:' + (F.fnoi ? '0' : ind) + '}';
  c += 'h2.ch{font-size:' + F.chSize + 'pt;text-align:' + F.chAlign + ';font-weight:bold;line-height:1.2;margin:' + (ep ? '3em' : F.sink + 'cm') + ' 0 1.4em;' + (F.chUpper ? 'text-transform:uppercase;' : '') + 'break-after:avoid;page-break-after:avoid;' + (F.newPage && !ep ? 'break-before:page;page-break-before:always;' : '') + '}';
  c += 'h2.ch .cn{display:block;font-size:.6em;font-weight:normal;letter-spacing:.15em;margin-bottom:.4em}';
  c += 'h2.ch+p{text-indent:' + (F.fnoi ? '0' : ind) + '}';
  if (F.drop) c += 'h2.ch+p::first-letter{float:left;font-size:3.6em;line-height:.8;padding:.06em .08em 0 0;font-weight:bold}';
  c += '.tp{text-align:center;padding-top:' + (ep ? '20%' : '6cm') + ';' + (ep ? '' : 'break-after:page;page-break-after:always;') + '}';
  c += '.tp h1{font-size:2.6em;line-height:1.15;margin:0 0 .6em}.tp .au{font-size:1.3em;margin-top:2em}';
  c += 'nav.toc h2{text-align:center;margin:1em 0 1.4em}nav.toc ol{list-style:none;margin:0;padding:0}nav.toc li{margin:.4em 0;text-indent:0}nav.toc a{color:inherit;text-decoration:none}';
  if (!ep) c += 'nav.toc{break-after:page;page-break-after:always}';
  if (!ep) c += '@media screen{body{max-width:' + pg[0] + 'cm;margin:0 auto;padding:' + F.mt + 'cm ' + F.mo + 'cm ' + F.mb + 'cm ' + F.mi + 'cm;background:#fff}}';
  return c;
}

function chapterMarkup(M, s) {
  const h = chHead(M, s);
  const hasNum = M.F.chNum !== 'none' && h.length > 1;
  const inner = h.map((t, k) => (hasNum && k === 0 ? '<span class="cn">' + esc(t) + '</span>' : '<span class="ct">' + esc(t) + '</span>')).join('');
  return '<section class="chap"><h2 class="ch" id="c' + s.n + '">' + inner + '</h2>\n' + renderBlocks(s.blocks, M.F) + '</section>';
}

function titleMarkup(M) {
  return '<div class="tp"><h1>' + esc(M.title) + '</h1>' + (M.author ? '<div class="au">' + esc(M.author) + '</div>' : '') + '</div>';
}

function tocMarkup(M) {
  return '<nav class="toc"><h2>Sumário</h2><ol>' + M.secs.map((s) => '<li><a href="#c' + s.n + '">' + esc(chHead(M, s).join(' — ')) + '</a></li>').join('') + '</ol></nav>';
}

function fullHTML(M) {
  const F = M.F;
  return (
    '<!DOCTYPE html>\n<html lang="pt-BR"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>' +
    esc(M.title) +
    '</title>' +
    fontLink(M) +
    '<style>' +
    bookCSS(F, 'html') +
    '</style></head><body>' +
    (F.titlePage ? titleMarkup(M) : '') +
    (F.toc ? tocMarkup(M) : '') +
    M.secs.map((s) => chapterMarkup(M, s)).join('\n') +
    '</body></html>'
  );
}

function printHTML(html) {
  const f = document.createElement('iframe');
  f.style.cssText = 'position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0';
  f.onload = () => {
    const w = f.contentWindow;
    const go = () => {
      w.focus();
      w.print();
      setTimeout(() => f.remove(), 120000);
    };
    const ready = w.document.fonts && w.document.fonts.ready ? w.document.fonts.ready : Promise.resolve();
    ready.then(() => setTimeout(go, 400));
  };
  f.srcdoc = html;
  document.body.appendChild(f);
}

const CRC = (() => {
  const t = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(u8) {
  let c = -1;
  for (let i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 255] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}

function zipBlob(files, type) {
  const enc = new TextEncoder();
  const parts = [];
  const cen = [];
  let off = 0;
  files.forEach((f) => {
    const name = enc.encode(f.name);
    const data = typeof f.data === 'string' ? enc.encode(f.data) : f.data;
    const crc = crc32(data);
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true);
    lh.setUint16(4, 20, true);
    lh.setUint16(12, 0x21, true);
    lh.setUint32(14, crc, true);
    lh.setUint32(18, data.length, true);
    lh.setUint32(22, data.length, true);
    lh.setUint16(26, name.length, true);
    parts.push(new Uint8Array(lh.buffer), name, data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true);
    ch.setUint16(4, 20, true);
    ch.setUint16(6, 20, true);
    ch.setUint16(14, 0x21, true);
    ch.setUint32(16, crc, true);
    ch.setUint32(20, data.length, true);
    ch.setUint32(24, data.length, true);
    ch.setUint16(28, name.length, true);
    ch.setUint32(42, off, true);
    cen.push(new Uint8Array(ch.buffer), name);
    off += 30 + name.length + data.length;
  });
  const size = cen.reduce((a, b) => a + b.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, size, true);
  end.setUint32(16, off, true);
  return new Blob(parts.concat(cen, [new Uint8Array(end.buffer)]), { type: type });
}

const XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
const NS_W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';

function toDOCX(M) {
  const F = M.F;
  const pg = PAGES[F.page] || PAGES['14x21'];
  const jc = { left: 'left', center: 'center', right: 'right', justify: 'both' };
  const rf = (f) => '<w:rFonts w:ascii="' + X(f) + '" w:hAnsi="' + X(f) + '" w:cs="' + X(f) + '" w:eastAsia="' + X(f) + '"/>';
  const BR = '<w:r><w:br/></w:r>';

  function runs(list, ex) {
    ex = ex || {};
    return list
      .map((r) => {
        if (r.br) return BR;
        let p = '';
        if (r.f) p += rf(r.f);
        if (r.b || ex.b) p += '<w:b/><w:bCs/>';
        if (r.i) p += '<w:i/><w:iCs/>';
        if (ex.caps) p += '<w:caps/>';
        if (ex.sz) p += '<w:sz w:val="' + ex.sz + '"/><w:szCs w:val="' + ex.sz + '"/>';
        if (r.u) p += '<w:u w:val="single"/>';
        return '<w:r>' + (p ? '<w:rPr>' + p + '</w:rPr>' : '') + '<w:t xml:space="preserve">' + X(r.t) + '</w:t></w:r>';
      })
      .join('');
  }

  const P = (ppr, inner) => '<w:p>' + (ppr ? '<w:pPr>' + ppr + '</w:pPr>' : '') + inner + '</w:p>';
  let body = '';
  let front = false;

  if (F.titlePage) {
    body += P('<w:spacing w:before="' + tw(5) + '" w:after="240"/><w:jc w:val="center"/>', runs([{ t: M.title }], { b: true, sz: 56 }));
    if (M.author) body += P('<w:spacing w:before="480"/><w:jc w:val="center"/>', runs([{ t: M.author }], { sz: 32 }));
    front = true;
  }
  if (F.toc) {
    body += P('<w:pageBreakBefore/><w:spacing w:after="360"/><w:jc w:val="center"/>', runs([{ t: 'Sumário' }], { b: true, sz: 32 }));
    M.secs.forEach((s) => {
      body += P('<w:ind w:firstLine="0"/><w:jc w:val="left"/>', runs([{ t: chHead(M, s).join(' — ') }]));
    });
    front = true;
  }

  M.secs.forEach((s, idx) => {
    const h = chHead(M, s);
    const hasNum = F.chNum !== 'none' && h.length > 1;
    const inner = h
      .map((t, k) => {
        const sz = hasNum && k === 0 ? Math.round(F.chSize * 1.2) : Math.round(F.chSize * 2);
        return runs([{ t: t }], { b: true, caps: F.chUpper, sz: sz }) + (k < h.length - 1 ? BR : '');
      })
      .join('');
    const pb = F.newPage || front || idx > 0;
    body += P('<w:pStyle w:val="Heading1"/><w:keepNext/>' + (pb ? '<w:pageBreakBefore/>' : '') + '<w:spacing w:before="' + tw(F.sink) + '" w:after="' + tw(1) + '"/><w:jc w:val="' + (F.chAlign === 'left' ? 'left' : 'center') + '"/>', inner);
    s.blocks.forEach((b) => {
      if (b.sb) {
        body += P('<w:keepLines/><w:spacing w:before="240" w:after="240"/><w:ind w:firstLine="0"/><w:jc w:val="center"/>', runs([{ t: F.sbSym }]));
        return;
      }
      const first = b.first && F.fnoi ? 0 : tw(F.indent);
      body += P('<w:ind w:firstLine="' + first + '"/><w:jc w:val="' + jc[b.align || F.align] + '"/>', runs(b.runs));
    });
  });

  const mirror = F.mi !== F.mo;
  const sect =
    '<w:sectPr>' +
    (F.pnum ? '<w:footerReference w:type="default" r:id="rId3"/>' : '') +
    '<w:pgSz w:w="' + tw(pg[0]) + '" w:h="' + tw(pg[1]) + '"/>' +
    '<w:pgMar w:top="' + tw(F.mt) + '" w:right="' + tw(F.mo) + '" w:bottom="' + tw(F.mb) + '" w:left="' + tw(F.mi) + '" w:header="567" w:footer="567" w:gutter="0"/>' +
    (F.pnum && F.titlePage ? '<w:titlePg/>' : '') +
    '</w:sectPr>';

  const doc = XML + '<w:document xmlns:w="' + NS_W + '" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>' + body + sect + '</w:body></w:document>';

  const styles =
    XML +
    '<w:styles xmlns:w="' + NS_W + '"><w:docDefaults><w:rPrDefault><w:rPr>' + rf(F.font) + '<w:sz w:val="' + Math.round(F.size * 2) + '"/><w:szCs w:val="' + Math.round(F.size * 2) + '"/><w:lang w:val="pt-BR"/></w:rPr></w:rPrDefault>' +
    '<w:pPrDefault><w:pPr><w:spacing w:after="' + Math.round(F.gap * 20) + '" w:line="' + Math.round(F.ls * 240) + '" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>' +
    '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>' +
    '<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:bCs/><w:sz w:val="' + Math.round(F.chSize * 2) + '"/></w:rPr></w:style></w:styles>';

  const settings = XML + '<w:settings xmlns:w="' + NS_W + '">' + (mirror ? '<w:mirrorMargins/>' : '') + '<w:defaultTabStop w:val="708"/>' + (F.hyph ? '<w:autoHyphenation/>' : '') + '<w:characterSpacingControl w:val="doNotCompress"/></w:settings>';

  const footer =
    XML +
    '<w:ftr xmlns:w="' + NS_W + '"><w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p></w:ftr>';

  const RT = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/';
  const files = [
    {
      name: '[Content_Types].xml',
      data:
        XML +
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>' +
        '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
        '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>' +
        '<Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/>' +
        (F.pnum ? '<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>' : '') +
        '</Types>'
    },
    { name: '_rels/.rels', data: XML + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + RT + 'officeDocument" Target="word/document.xml"/></Relationships>' },
    {
      name: 'word/_rels/document.xml.rels',
      data:
        XML +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + RT + 'styles" Target="styles.xml"/><Relationship Id="rId2" Type="' + RT + 'settings" Target="settings.xml"/>' +
        (F.pnum ? '<Relationship Id="rId3" Type="' + RT + 'footer" Target="footer1.xml"/>' : '') +
        '</Relationships>'
    },
    { name: 'word/document.xml', data: doc },
    { name: 'word/styles.xml', data: styles },
    { name: 'word/settings.xml', data: settings }
  ];
  if (F.pnum) files.push({ name: 'word/footer1.xml', data: footer });
  return zipBlob(files, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
}

function toEPUB(M) {
  const F = M.F;
  const id = 'urn:uuid:' + uid() + uid();
  const XH = '<?xml version="1.0" encoding="utf-8"?>\n';
  const page = (t, b) =>
    XH +
    '<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="pt-BR" xml:lang="pt-BR"><head><meta charset="utf-8"/><title>' +
    esc(t) +
    '</title><link rel="stylesheet" type="text/css" href="style.css"/></head><body>' +
    b +
    '</body></html>';
  const files = [
    { name: 'mimetype', data: 'application/epub+zip' },
    { name: 'META-INF/container.xml', data: XH + '<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>' },
    { name: 'OEBPS/style.css', data: bookCSS(F, 'epub') }
  ];
  const manifest = ['<item id="css" href="style.css" media-type="text/css"/>', '<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>', '<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>'];
  const head = [];
  const chap = [];
  if (F.titlePage) {
    files.push({ name: 'OEBPS/title.xhtml', data: page(M.title, titleMarkup(M)) });
    manifest.push('<item id="title" href="title.xhtml" media-type="application/xhtml+xml"/>');
    head.push('<itemref idref="title"/>');
  }
  if (F.toc) head.push('<itemref idref="nav"/>');
  M.secs.forEach((s) => {
    files.push({ name: 'OEBPS/ch' + s.n + '.xhtml', data: page(chHead(M, s).join(' — '), chapterMarkup(M, s)) });
    manifest.push('<item id="ch' + s.n + '" href="ch' + s.n + '.xhtml" media-type="application/xhtml+xml"/>');
    chap.push('<itemref idref="ch' + s.n + '"/>');
  });
  const spine = head.concat(chap);
  const navItems = M.secs.map((s) => '<li><a href="ch' + s.n + '.xhtml">' + esc(chHead(M, s).join(' — ')) + '</a></li>').join('');
  files.push({
    name: 'OEBPS/nav.xhtml',
    data: page('Sumário', '<nav epub:type="toc" id="toc"><h2>Sumário</h2><ol>' + navItems + '</ol></nav>')
  });
  files.push({
    name: 'OEBPS/toc.ncx',
    data:
      XH +
      '<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="' + id + '"/></head><docTitle><text>' + esc(M.title) + '</text></docTitle><navMap>' +
      M.secs.map((s, k) => '<navPoint id="n' + s.n + '" playOrder="' + (k + 1) + '"><navLabel><text>' + esc(chHead(M, s).join(' — ')) + '</text></navLabel><content src="ch' + s.n + '.xhtml"/></navPoint>').join('') +
      '</navMap></ncx>'
  });
  files.push({
    name: 'OEBPS/content.opf',
    data:
      XH +
      '<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="uid">' + id + '</dc:identifier><dc:title>' + esc(M.title) + '</dc:title><dc:language>pt-BR</dc:language>' +
      (M.author ? '<dc:creator>' + esc(M.author) + '</dc:creator>' : '') +
      '<meta property="dcterms:modified">' + new Date().toISOString().replace(/\.\d+Z$/, 'Z') + '</meta></metadata><manifest>' + manifest.join('') + '</manifest><spine toc="ncx">' + spine.join('') + '</spine></package>'
  });
  return zipBlob(files, 'application/epub+zip');
}

function rtfEsc(s) {
  let o = '';
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c === 92 || c === 123 || c === 125) o += '\\' + s[i];
    else if (c === 10) o += '\\line ';
    else if (c < 32 || c === 127) continue;
    else if (c < 128) o += s[i];
    else o += '\\u' + (c > 32767 ? c - 65536 : c) + '?';
  }
  return o;
}

function toRTF(M) {
  const F = M.F;
  const pg = PAGES[F.page] || PAGES['14x21'];
  const fonts = usedFonts(M);
  const fi = (f) => Math.max(0, fonts.indexOf(f || F.font));
  const al = { left: '\\ql', center: '\\qc', right: '\\qr', justify: '\\qj' };
  const line = Math.round(F.ls * 240);
  const gap = Math.round(F.gap * 20);

  function runs(list, ex) {
    ex = ex || {};
    return list
      .map((r) => {
        if (r.br) return '\\line ';
        let c = '';
        if (r.f) c += '\\f' + fi(r.f);
        if (r.b || ex.b) c += '\\b';
        if (r.i) c += '\\i';
        if (r.u) c += '\\ul';
        if (ex.caps) c += '\\caps';
        if (ex.fs) c += '\\fs' + ex.fs;
        return c ? '{' + c + ' ' + rtfEsc(r.t) + '}' : rtfEsc(r.t);
      })
      .join('');
  }

  let o =
    '{\\rtf1\\ansi\\ansicpg1252\\deff0\\deflang1046{\\fonttbl' +
    fonts.map((f, k) => '{\\f' + k + '\\fnil\\fcharset0 ' + rtfEsc(f) + ';}').join('') +
    '}\\paperw' + tw(pg[0]) + '\\paperh' + tw(pg[1]) + '\\margl' + tw(F.mi) + '\\margr' + tw(F.mo) + '\\margt' + tw(F.mt) + '\\margb' + tw(F.mb) +
    (F.mi !== F.mo ? '\\margmirror' : '') + '\\widowctrl' + (F.hyph ? '\\hyphauto1' : '') + (F.titlePage && F.pnum ? '\\titlepg' : '') + '\n';
  if (F.pnum) o += '{\\footer\\pard\\qc\\f' + fi() + '\\fs' + Math.round((F.size - 1.5) * 2) + '{\\field{\\*\\fldinst PAGE}{\\fldrslt 1}}\\par}\n';
  const base = '\\f' + fi() + '\\fs' + Math.round(F.size * 2);
  let front = false;
  if (F.titlePage) {
    o += '\\pard\\qc\\sb' + tw(5) + '\\sa240' + base + ' ' + runs([{ t: M.title }], { b: true, fs: 56 }) + '\\par\n';
    if (M.author) o += '\\pard\\qc\\sb480' + base + ' ' + runs([{ t: M.author }], { fs: 32 }) + '\\par\n';
    front = true;
  }
  if (F.toc) {
    o += '\\pard\\pagebb\\qc\\sa360' + base + ' ' + runs([{ t: 'Sumário' }], { b: true, fs: 32 }) + '\\par\n';
    M.secs.forEach((s) => {
      o += '\\pard\\ql' + base + ' ' + runs([{ t: chHead(M, s).join(' — ') }]) + '\\par\n';
    });
    front = true;
  }
  M.secs.forEach((s, idx) => {
    const h = chHead(M, s);
    const hasNum = F.chNum !== 'none' && h.length > 1;
    const pb = F.newPage || front || idx > 0;
    o +=
      '\\pard' + (pb ? '\\pagebb' : '') + '\\keepn' + (F.chAlign === 'left' ? '\\ql' : '\\qc') + '\\sb' + tw(F.sink) + '\\sa' + tw(1) + base + ' ' +
      h.map((t, k) => runs([{ t: t }], { b: true, caps: F.chUpper, fs: hasNum && k === 0 ? Math.round(F.chSize * 1.2) : Math.round(F.chSize * 2) })).join('\\line ') +
      '\\par\n';
    s.blocks.forEach((b) => {
      if (b.sb) {
        o += '\\pard\\qc\\sb240\\sa240' + base + ' ' + rtfEsc(F.sbSym) + '\\par\n';
        return;
      }
      const first = b.first && F.fnoi ? 0 : tw(F.indent);
      o += '\\pard' + al[b.align || F.align] + '\\fi' + first + '\\sa' + gap + '\\sl' + line + '\\slmult1' + base + ' ' + runs(b.runs) + '\\par\n';
    });
  });
  return new Blob([o + '}'], { type: 'application/rtf' });
}

function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

let chEditor;
let loEditor;
let mpEditor;
let plEditor;
let cEditor;

function renderSideList(ul, items, currentId, label, onSelect) {
  ul.innerHTML = '';
  items.forEach((item) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = label(item);
    if (item.id === currentId) btn.classList.add('active');
    btn.addEventListener('click', () => onSelect(item.id));
    li.appendChild(btn);
    ul.appendChild(li);
  });
}

function showTab(name) {
  document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === name));
  document.querySelectorAll('.view').forEach((v) => v.classList.toggle('active', v.id === 'view-' + name));
  try {
    localStorage.setItem(KEY + '-tab', name);
  } catch (e) {}
}

function currentChapter() {
  return state.chapters.find((c) => c.id === state.cur.chapter) || state.chapters[0];
}

function currentLocation() {
  return state.locations.find((l) => l.id === state.cur.location) || state.locations[0];
}

function currentPlace() {
  return state.places.find((t) => t.id === state.cur.place) || state.places[0];
}

function treeKids(list, pid) {
  return list.filter((t) => (t.parent || null) === (pid || null));
}

function treeBelow(list, id) {
  const out = [];
  treeKids(list, id).forEach((k) => {
    out.push(k);
    treeBelow(list, k.id).forEach((x) => out.push(x));
  });
  return out;
}

function treePath(list, id) {
  const out = [];
  let t = list.find((x) => x.id === id);
  let n = 0;
  while (t && n++ < 100) {
    out.unshift(t);
    const pid = t.parent;
    t = pid ? list.find((x) => x.id === pid) : null;
  }
  return out;
}

function renderTree(ul, list, curId, label, onSelect, onToggle) {
  ul.innerHTML = '';
  (function walk(pid, depth) {
    treeKids(list, pid).forEach((t) => {
      const kids = treeKids(list, t.id);
      const li = document.createElement('li');
      const row = document.createElement('div');
      row.className = 'tree-row';
      row.style.marginLeft = depth * 14 + 'px';
      const tog = document.createElement('button');
      tog.type = 'button';
      tog.className = 'tree-tog';
      tog.textContent = kids.length ? (t.open ? '▾' : '▸') : '·';
      tog.disabled = !kids.length;
      tog.title = t.open ? 'Recolher' : 'Expandir';
      tog.addEventListener('click', () => {
        t.open = !t.open;
        onToggle();
      });
      const name = document.createElement('button');
      name.type = 'button';
      name.className = 'tree-name';
      if (t.id === curId) name.classList.add('active');
      name.textContent = label(t);
      if (kids.length) {
        const n = document.createElement('span');
        n.className = 'tree-count';
        n.textContent = kids.length;
        name.appendChild(n);
      }
      name.addEventListener('click', () => onSelect(t.id));
      row.appendChild(tog);
      row.appendChild(name);
      li.appendChild(row);
      ul.appendChild(li);
      if (kids.length && t.open) walk(t.id, depth + 1);
    });
  })(null, 0);
}

function renderCrumb(host, list, id, label, onSelect) {
  const path = treePath(list, id);
  host.innerHTML = '';
  host.hidden = path.length < 2;
  path.forEach((p, i) => {
    if (i) {
      const sep = document.createElement('i');
      sep.textContent = '›';
      host.appendChild(sep);
    }
    if (i === path.length - 1) {
      const cur = document.createElement('span');
      cur.className = 'cur';
      cur.textContent = label(p);
      host.appendChild(cur);
    } else {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label(p);
      b.addEventListener('click', () => onSelect(p.id));
      host.appendChild(b);
    }
  });
}

function newLore(parent) {
  return { id: uid(), title: parent ? 'Novo Subtópico' : 'Novo Tópico', html: '<p><br></p>', images: [], cover: null, parent: parent || null, open: false, view: 'page', entries: [] };
}

function loreKids(pid) {
  return state.lore.filter((t) => (t.parent || null) === (pid || null));
}

function loreBelow(id) {
  const out = [];
  loreKids(id).forEach((k) => {
    out.push(k);
    loreBelow(k.id).forEach((x) => out.push(x));
  });
  return out;
}

function lorePath(id) {
  const out = [];
  let t = state.lore.find((x) => x.id === id);
  let n = 0;
  while (t && n++ < 100) {
    out.unshift(t);
    const pid = t.parent;
    t = pid ? state.lore.find((x) => x.id === pid) : null;
  }
  return out;
}

function currentLore() {
  return state.lore.find((t) => t.id === state.cur.lore) || state.lore[0];
}

function dropAll(model) {
  (model.images || []).forEach(dropImage);
}

function start() {
  document.querySelectorAll('.tab').forEach((b) => b.addEventListener('click', () => showTab(b.dataset.tab)));

  const bookTitle = $('#bookTitle');
  bookTitle.value = state.title;
  bookTitle.addEventListener('input', () => {
    state.title = bookTitle.value;
    save();
  });

  const chapterList = $('#chapterList');
  const chapterTitle = $('#chapterTitle');
  const wordCount = $('#wordCount');
  const saveChapter = makeSaver($('#saveState'));
  const formatDialog = $('#formatDialog');

  chEditor = mountEditor($('#chapterEditor'), {
    book: true,
    placeholder: 'Comece a escrever sua história...',
    onFormat: () => formatDialog.showModal(),
    onChange: () => {
      const c = currentChapter();
      c.html = chEditor.getHTML();
      wordCount.textContent = plural(countWords(chEditor.el.innerText || ''));
      saveChapter();
    }
  });

  function renderChapterList() {
    renderSideList(chapterList, state.chapters, state.cur.chapter, (c) => c.title || 'Sem título', (id) => {
      state.cur.chapter = id;
      save();
      renderChapters();
    });
  }

  function renderChapters() {
    if (!state.chapters.length) state.chapters.push({ id: uid(), title: 'Capítulo 1', html: '<p><br></p>' });
    const c = currentChapter();
    state.cur.chapter = c.id;
    renderChapterList();
    chapterTitle.value = c.title;
    chEditor.setHTML(c.html);
    wordCount.textContent = plural(countWords(chEditor.el.innerText || ''));
  }

  chapterTitle.addEventListener('input', () => {
    currentChapter().title = chapterTitle.value;
    renderChapterList();
    saveChapter();
  });

  $('#addChapter').addEventListener('click', () => {
    const c = { id: uid(), title: 'Capítulo ' + (state.chapters.length + 1), html: '<p><br></p>' };
    state.chapters.push(c);
    state.cur.chapter = c.id;
    save();
    renderChapters();
    chapterTitle.focus();
    chapterTitle.select();
  });

  $('#delChapter').addEventListener('click', () => {
    const c = currentChapter();
    if (!confirm('Excluir o capítulo "' + (c.title || 'Sem título') + '"? Isso não pode ser desfeito.')) return;
    state.chapters = state.chapters.filter((x) => x.id !== c.id);
    state.cur.chapter = null;
    save();
    renderChapters();
  });

  const fPreset = $('#fPreset');
  fPreset.innerHTML = '<option value="">Personalizado</option>' + Object.keys(PRESETS).map((k) => '<option value="' + k + '">' + PRESETS[k].n + '</option>').join('');
  $('[data-f="font"]', formatDialog).innerHTML = fontOptions();
  $('[data-f="page"]', formatDialog).innerHTML = Object.keys(PAGES).map((k) => '<option value="' + k + '">' + PAGES[k][2] + '</option>').join('');
  $('[data-f="sbSym"]', formatDialog).innerHTML = SB_SYMBOLS.map((s) => '<option value="' + esc(s) + '">' + esc(s) + '</option>').join('');
  const fInputs = formatDialog.querySelectorAll('[data-f]');
  const aInputs = formatDialog.querySelectorAll('[data-a]');

  function syncFormat() {
    fInputs.forEach((i) => {
      const v = state.format[i.dataset.f];
      if (i.type === 'checkbox') i.checked = !!v;
      else i.value = v;
    });
    aInputs.forEach((i) => {
      i.checked = !!state.auto[i.dataset.a];
    });
    $('#fPresetNote').textContent = fPreset.value ? PRESETS[fPreset.value].note : 'Ajuste cada opção abaixo; o editor e a exportação usam estes valores.';
  }

  fInputs.forEach((i) =>
    i.addEventListener('input', () => {
      const k = i.dataset.f;
      let v;
      if (i.type === 'checkbox') v = i.checked;
      else if (i.type === 'number') {
        v = parseFloat(i.value);
        if (isNaN(v)) return;
      } else v = i.value;
      state.format[k] = v;
      fPreset.value = '';
      save();
      applyFormat(chEditor.el);
      syncFormat();
    })
  );

  aInputs.forEach((i) =>
    i.addEventListener('input', () => {
      state.auto[i.dataset.a] = i.checked;
      save();
    })
  );

  fPreset.addEventListener('change', () => {
    const p = PRESETS[fPreset.value];
    if (p) {
      Object.assign(state.format, p.f);
      Object.assign(state.auto, p.a);
      save();
      applyFormat(chEditor.el);
    }
    syncFormat();
  });

  function fixCurrent() {
    chEditor.setHTML(fixHTML(chEditor.getHTML(), state.auto));
    const c = currentChapter();
    c.html = chEditor.getHTML();
    save();
  }

  $('#fApplyOne').addEventListener('click', () => {
    fixCurrent();
    alert('Formatação automática aplicada ao capítulo atual.');
  });

  $('#fApplyAll').addEventListener('click', () => {
    state.chapters.forEach((c) => {
      c.html = fixHTML(c.html, state.auto);
    });
    save();
    renderChapters();
    alert('Formatação automática aplicada a todos os capítulos.');
  });

  $('#fClose').addEventListener('click', () => formatDialog.close());
  $('#openFormat').addEventListener('click', () => {
    syncFormat();
    formatDialog.showModal();
  });
  formatDialog.addEventListener('close', () => {
    applyFormat(chEditor.el);
    save();
  });

  const exportDialog = $('#exportDialog');
  const xFormat = $('#xFormat');
  const XINFO = {
    pdf: 'Abre a janela de impressão: escolha “Salvar como PDF” e desative “Cabeçalhos e rodapés”. Tamanho de página, margens, fonte e numeração seguem a formatação do livro.',
    docx: 'Documento do Word com estilos, negrito, itálico, fontes, margens, tamanho de página e numeração.',
    epub: 'Livro digital para Kindle (via Send to Kindle), Kobo, Apple Livros e leitores de EPUB.',
    html: 'Página web com a formatação do livro; pode ser aberta em qualquer navegador.',
    md: 'Texto em Markdown com negrito e itálico preservados.',
    txt: 'Texto puro, sem formatação.',
    rtf: 'Formato RTF, aberto por Word, LibreOffice e Pages.'
  };

  function xInfo() {
    $('#xInfo').textContent = XINFO[xFormat.value];
  }

  xFormat.addEventListener('change', xInfo);

  $('#exportBook').addEventListener('click', () => {
    $('#xAuthor').value = state.author || '';
    xInfo();
    exportDialog.showModal();
  });

  $('#xCancel').addEventListener('click', () => exportDialog.close());

  $('#xGo').addEventListener('click', () => {
    state.author = $('#xAuthor').value.trim();
    save();
    const fmt = xFormat.value;
    const M = bookModel($('#xScope').value);
    const name = safeName(M.title);
    exportDialog.close();
    if (fmt === 'pdf') printHTML(fullHTML(M));
    else if (fmt === 'docx') download(toDOCX(M), name + '.docx');
    else if (fmt === 'epub') download(toEPUB(M), name + '.epub');
    else if (fmt === 'html') download(new Blob([fullHTML(M)], { type: 'text/html;charset=utf-8' }), name + '.html');
    else if (fmt === 'md') download(new Blob([toMD(M)], { type: 'text/markdown;charset=utf-8' }), name + '.md');
    else if (fmt === 'rtf') download(toRTF(M), name + '.rtf');
    else download(new Blob([toTXT(M)], { type: 'text/plain;charset=utf-8' }), name + '.txt');
  });

  const locationList = $('#locationList');
  const locationName = $('#locationName');
  const creatureGrid = $('#creatureGrid');
  const creatureView = $('#creatureView');
  const creatureDialog = $('#creatureDialog');
  const creatureForm = $('#creatureForm');
  const cName = $('#cName');
  let viewing = null;
  let cctx = null;
  const bestiaryCtx = {
    list: () => currentLocation().creatures,
    set: (a) => (currentLocation().creatures = a),
    render: () => renderBestiary(),
    noun: 'a criatura',
    title: ['Nova criatura', 'Editar criatura'],
    ph: 'Aparência, habitat, comportamento, fraquezas...'
  };
  const loreCtx = {
    list: () => currentLore().entries,
    set: (a) => (currentLore().entries = a),
    render: () => renderLore(),
    noun: 'a ficha',
    title: ['Nova ficha', 'Editar ficha'],
    ph: 'Aparência, personalidade, história, relações...'
  };
  let editing = null;
  let work = null;
  let added = [];
  let removed = [];
  let committed = false;
  let isEdit = false;

  const locCrumb = $('#locCrumb');
  const locKidsBox = $('#locKids');
  const locParent = $('#locParent');
  const locLabel = (l) => l.name || 'Sem nome';

  function selectLocation(id) {
    treePath(state.locations, id).slice(0, -1).forEach((a) => (a.open = true));
    state.cur.location = id;
    save();
    renderBestiary();
  }

  function renderLocationList() {
    renderTree(locationList, state.locations, state.cur.location, locLabel, selectLocation, () => {
      save();
      renderLocationList();
    });
  }

  function renderLocKids(loc) {
    const kids = treeKids(state.locations, loc.id);
    locKidsBox.innerHTML = '';
    locKidsBox.hidden = !kids.length;
    if (!kids.length) return;
    const h = document.createElement('h3');
    h.textContent = 'Subcategorias (' + kids.length + ')';
    locKidsBox.appendChild(h);
    const row = document.createElement('div');
    row.className = 'kids-grid';
    kids.forEach((k) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'kid';
      b.textContent = locLabel(k);
      const n = treeKids(state.locations, k.id).length;
      if (n) {
        const sm = document.createElement('small');
        sm.textContent = n + (n === 1 ? ' subcategoria' : ' subcategorias');
        b.appendChild(sm);
      }
      b.addEventListener('click', () => selectLocation(k.id));
      row.appendChild(b);
    });
    locKidsBox.appendChild(row);
  }

  function fillLocParent(loc) {
    const blocked = new Set([loc.id].concat(treeBelow(state.locations, loc.id).map((x) => x.id)));
    locParent.innerHTML = '';
    const root = document.createElement('option');
    root.value = '';
    root.textContent = 'Nenhuma (categoria principal)';
    locParent.appendChild(root);
    state.locations.forEach((x) => {
      if (blocked.has(x.id)) return;
      const o = document.createElement('option');
      o.value = x.id;
      o.textContent = treePath(state.locations, x.id).map(locLabel).join(' › ');
      locParent.appendChild(o);
    });
    locParent.value = loc.parent || '';
  }

  function renderBestiary() {
    if (!state.locations.length) state.locations.push({ id: uid(), name: 'Primeira Categoria', creatures: [], parent: null, open: false });
    const loc = currentLocation();
    state.cur.location = loc.id;
    renderLocationList();
    renderCrumb(locCrumb, state.locations, loc.id, locLabel, selectLocation);
    renderLocKids(loc);
    fillLocParent(loc);
    locationName.value = loc.name;
    creatureGrid.innerHTML = '';
    if (!loc.creatures.length) {
      creatureGrid.innerHTML = '<p class="empty">Nenhuma criatura nesta categoria ainda. Clique em "+ Criatura" para registrar a primeira.</p>';
      return;
    }
    loc.creatures.forEach((cr) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      const fr = document.createElement('div');
      paintFrame(fr, cr.cover && cr.cover.id, cr.cover, { ratio: '4/3' });
      const h = document.createElement('h4');
      h.textContent = cr.name;
      card.append(fr, h);
      card.addEventListener('click', () => openCreatureView(cr, bestiaryCtx));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCreatureView(cr, bestiaryCtx);
        }
      });
      creatureGrid.appendChild(card);
    });
  }

  locationName.addEventListener('input', () => {
    const l = currentLocation();
    l.name = locationName.value;
    renderLocationList();
    renderCrumb(locCrumb, state.locations, l.id, locLabel, selectLocation);
    fillLocParent(l);
    save();
  });

  locParent.addEventListener('change', () => {
    const l = currentLocation();
    l.parent = locParent.value || null;
    treePath(state.locations, l.id).slice(0, -1).forEach((a) => (a.open = true));
    save();
    renderBestiary();
  });

  function addLocation(parent) {
    const l = { id: uid(), name: parent ? 'Nova Subcategoria' : 'Nova Categoria', creatures: [], parent: parent ? parent.id : null, open: false };
    if (parent) parent.open = true;
    state.locations.push(l);
    state.cur.location = l.id;
    save();
    renderBestiary();
    locationName.focus();
    locationName.select();
  }

  $('#addLocation').addEventListener('click', () => addLocation(null));
  $('#addLocSub').addEventListener('click', () => addLocation(currentLocation()));

  $('#delLocation').addEventListener('click', () => {
    const l = currentLocation();
    const below = treeBelow(state.locations, l.id);
    const all = [l].concat(below);
    const total = all.reduce((n, x) => n + x.creatures.length, 0);
    let extra = '';
    if (below.length) extra += ' As ' + below.length + (below.length === 1 ? ' subcategoria dentro dela' : ' subcategorias dentro dela') + ' também serão apagadas.';
    if (total) extra += ' ' + total + (total === 1 ? ' criatura será apagada.' : ' criaturas serão apagadas.');
    if (!confirm('Excluir a categoria "' + locLabel(l) + '"?' + extra)) return;
    const gone = new Set(all.map((x) => x.id));
    all.forEach((x) => x.creatures.forEach(dropAll));
    state.locations = state.locations.filter((x) => !gone.has(x.id));
    state.cur.location = l.parent || null;
    save();
    renderBestiary();
  });

  function openCreatureView(cr, ctx) {
    if (ctx) cctx = ctx;
    viewing = cr;
    $('#cvName').textContent = cr.name;
    renderShowcase($('#cvShow'), cr, {});
    $('#cvDesc').innerHTML = hasText(cr.html) ? safeHTML(cr.html) : '<p class="muted">Sem descrição.</p>';
    creatureView.showModal();
    creatureView.scrollTop = 0;
  }

  $('#cvClose').addEventListener('click', () => creatureView.close());
  $('#cvEdit').addEventListener('click', () => {
    const cr = viewing;
    creatureView.close();
    openCreatureDialog(cr);
  });
  $('#cvDel').addEventListener('click', () => {
    const cr = viewing;
    if (!confirm('Excluir ' + cctx.noun + ' "' + cr.name + '"?')) return;
    dropAll(cr);
    cctx.set(cctx.list().filter((x) => x.id !== cr.id));
    save();
    creatureView.close();
    cctx.render();
  });

  cEditor = mountEditor($('#cDescEditor'), { placeholder: 'Aparência, habitat, comportamento, fraquezas...' });

  function openCreatureDialog(cr) {
    editing = cr || null;
    isEdit = !!cr;
    committed = false;
    added = [];
    removed = [];
    work = {
      images: cr ? cr.images.slice() : [],
      cover: cr && cr.cover ? Object.assign({}, cr.cover) : null
    };
    $('#creatureDialogTitle').textContent = cr ? cctx.title[1] : cctx.title[0];
    cEditor.el.dataset.ph = cctx.ph;
    cName.value = cr ? cr.name : '';
    cEditor.setHTML(cr ? cr.html : '');
    mountGallery($('#cGallery'), work, {
      ratio: '4/3',
      onAdd: (id) => added.push(id),
      onRemove: (id) => {
        if (added.indexOf(id) >= 0) dropImage(id);
        else removed.push(id);
      }
    });
    creatureDialog.showModal();
    creatureDialog.scrollTop = 0;
    cName.focus();
  }

  $('#addCreature').addEventListener('click', () => {
    cctx = bestiaryCtx;
    openCreatureDialog(null);
  });
  $('#cCancel').addEventListener('click', () => creatureDialog.close());

  creatureDialog.addEventListener('close', () => {
    if (!committed) added.forEach(dropImage);
    if (isEdit) openCreatureView(editing);
  });

  creatureForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = cName.value.trim();
    if (!name) return;
    removed.forEach(dropImage);
    const data = { name: name, html: cEditor.getHTML(), images: work.images, cover: work.cover };
    if (isEdit) Object.assign(editing, data);
    else {
      editing = Object.assign({ id: uid() }, data);
      cctx.list().push(editing);
    }
    committed = true;
    save();
    creatureDialog.close();
    cctx.render();
  });

  const galDialog = $('#galDialog');
  let galDone = null;

  function openGallery(model, title, ratio, done) {
    galDone = done;
    $('#galTitle').textContent = title;
    mountGallery($('#galHost'), model, { ratio: ratio, onChange: () => save() });
    galDialog.showModal();
  }

  $('#galClose').addEventListener('click', () => galDialog.close());
  galDialog.addEventListener('close', () => {
    save();
    if (galDone) galDone();
  });

  const saveMap = makeSaver($('#mapSave'));

  mpEditor = mountEditor($('#mapEditor'), {
    placeholder: 'Descreva o mundo, os reinos, as regiões, as distâncias...',
    onChange: () => {
      state.map.html = mpEditor.getHTML();
      saveMap();
    }
  });

  function renderMap() {
    mpEditor.setHTML(state.map.html);
    renderShowcase($('#mapShow'), state.map, { empty: 'Nenhuma imagem de mapa anexada ainda.' });
  }

  $('#mapImages').addEventListener('click', () => openGallery(state.map, 'Imagens do mapa', '3/2', renderMap));

  const placeList = $('#placeList');
  const placeTitle = $('#placeTitle');
  const placeWords = $('#placeWords');
  const savePlace = makeSaver($('#placeSave'));

  plEditor = mountEditor($('#placeEditor'), {
    placeholder: 'Descreva este local: geografia, habitantes, história, segredos...',
    onChange: () => {
      const t = currentPlace();
      t.html = plEditor.getHTML();
      placeWords.textContent = plural(countWords(plEditor.el.innerText || ''));
      savePlace();
    }
  });

  function renderPlaceList() {
    renderSideList(placeList, state.places, state.cur.place, (t) => t.title || 'Sem nome', (id) => {
      state.cur.place = id;
      save();
      renderPlaces();
    });
  }

  function renderPlaces() {
    if (!state.places.length) state.places.push({ id: uid(), title: 'Primeiro Local', html: '<p><br></p>', images: [], cover: null });
    const t = currentPlace();
    state.cur.place = t.id;
    renderPlaceList();
    placeTitle.value = t.title;
    plEditor.setHTML(t.html);
    placeWords.textContent = plural(countWords(plEditor.el.innerText || ''));
    renderShowcase($('#placeShow'), t, {});
  }

  placeTitle.addEventListener('input', () => {
    currentPlace().title = placeTitle.value;
    renderPlaceList();
    savePlace();
  });

  $('#placeImages').addEventListener('click', () => openGallery(currentPlace(), 'Imagens do local', '16/9', renderPlaces));

  $('#addPlace').addEventListener('click', () => {
    const t = { id: uid(), title: 'Novo Local', html: '<p><br></p>', images: [], cover: null };
    state.places.push(t);
    state.cur.place = t.id;
    save();
    renderPlaces();
    placeTitle.focus();
    placeTitle.select();
  });

  $('#delPlace').addEventListener('click', () => {
    const t = currentPlace();
    if (!confirm('Excluir o local "' + (t.title || 'Sem nome') + '"? Isso não pode ser desfeito.')) return;
    dropAll(t);
    state.places = state.places.filter((x) => x.id !== t.id);
    state.cur.place = null;
    save();
    renderPlaces();
  });

  const loreList = $('#loreList');
  const loreTitle = $('#loreTitle');
  const loreWords = $('#loreWords');
  const saveLore = makeSaver($('#loreSave'));

  loEditor = mountEditor($('#loreEditor'), {
    placeholder: 'Conte a história, os deuses, as guerras, as lendas...',
    onChange: () => {
      const t = currentLore();
      t.html = loEditor.getHTML();
      loreWords.textContent = plural(countWords(loEditor.el.innerText || ''));
      saveLore();
    }
  });

  const loreCrumb = $('#loreCrumb');
  const loreKidsBox = $('#loreKids');
  const loreParent = $('#loreParent');
  const loreView = $('#loreView');

  function selectLore(id) {
    lorePath(id).slice(0, -1).forEach((a) => (a.open = true));
    state.cur.lore = id;
    save();
    renderLore();
  }

  function renderLoreTree() {
    loreList.innerHTML = '';
    (function walk(pid, depth) {
      loreKids(pid).forEach((t) => {
        const kids = loreKids(t.id);
        const li = document.createElement('li');
        const row = document.createElement('div');
        row.className = 'tree-row';
        row.style.marginLeft = depth * 14 + 'px';
        const tog = document.createElement('button');
        tog.type = 'button';
        tog.className = 'tree-tog';
        tog.textContent = kids.length ? (t.open ? '▾' : '▸') : '·';
        tog.disabled = !kids.length;
        tog.title = t.open ? 'Recolher' : 'Expandir';
        tog.addEventListener('click', () => {
          t.open = !t.open;
          save();
          renderLoreTree();
        });
        const name = document.createElement('button');
        name.type = 'button';
        name.className = 'tree-name';
        if (t.id === state.cur.lore) name.classList.add('active');
        name.textContent = t.title || 'Sem título';
        if (kids.length) {
          const n = document.createElement('span');
          n.className = 'tree-count';
          n.textContent = kids.length;
          name.appendChild(n);
        }
        name.addEventListener('click', () => selectLore(t.id));
        row.appendChild(tog);
        row.appendChild(name);
        li.appendChild(row);
        loreList.appendChild(li);
        if (kids.length && t.open) walk(t.id, depth + 1);
      });
    })(null, 0);
  }

  function renderLoreCrumb(t) {
    const path = lorePath(t.id);
    loreCrumb.innerHTML = '';
    loreCrumb.hidden = path.length < 2;
    path.forEach((p, i) => {
      if (i) {
        const sep = document.createElement('i');
        sep.textContent = '›';
        loreCrumb.appendChild(sep);
      }
      if (i === path.length - 1) {
        const cur = document.createElement('span');
        cur.className = 'cur';
        cur.textContent = p.title || 'Sem título';
        loreCrumb.appendChild(cur);
      } else {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = p.title || 'Sem título';
        b.addEventListener('click', () => selectLore(p.id));
        loreCrumb.appendChild(b);
      }
    });
  }

  function addLoreSub() {
    const p = currentLore();
    const t = newLore(p.id);
    p.open = true;
    state.lore.push(t);
    state.cur.lore = t.id;
    save();
    renderLore();
    loreTitle.focus();
    loreTitle.select();
  }

  function renderLoreKids(t) {
    const kids = loreKids(t.id);
    const cards = t.view === 'cards';
    loreKidsBox.innerHTML = '';
    loreKidsBox.hidden = !kids.length && !cards;
    if (loreKidsBox.hidden) return;
    if (kids.length) {
      const h = document.createElement('h3');
      h.textContent = 'Subtópicos (' + kids.length + ')';
      loreKidsBox.appendChild(h);
      const row = document.createElement('div');
      row.className = 'kids-grid';
      kids.forEach((k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'kid';
        b.textContent = k.title || 'Sem título';
        const n = loreKids(k.id).length;
        if (n) {
          const sm = document.createElement('small');
          sm.textContent = n + (n === 1 ? ' subtópico' : ' subtópicos');
          b.appendChild(sm);
        }
        b.addEventListener('click', () => selectLore(k.id));
        row.appendChild(b);
      });
      loreKidsBox.appendChild(row);
    }
    if (!cards) return;
    const h2 = document.createElement('h3');
    h2.className = 'kids-sep';
    h2.textContent = 'Fichas (' + t.entries.length + ')';
    loreKidsBox.appendChild(h2);
    const grid = document.createElement('div');
    grid.className = 'grid lore-cards';
    t.entries.forEach((en) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      const fr = document.createElement('div');
      paintFrame(fr, en.cover && en.cover.id, en.cover, { ratio: '4/3', empty: '📜' });
      const h4 = document.createElement('h4');
      h4.textContent = en.name || 'Sem nome';
      card.append(fr, h4);
      card.addEventListener('click', () => openCreatureView(en, loreCtx));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCreatureView(en, loreCtx);
        }
      });
      grid.appendChild(card);
    });
    const add = document.createElement('button');
    add.type = 'button';
    add.className = 'card-add';
    add.textContent = '＋ Adicionar ficha';
    add.addEventListener('click', () => {
      cctx = loreCtx;
      openCreatureDialog(null);
    });
    grid.appendChild(add);
    loreKidsBox.appendChild(grid);
    if (!t.entries.length) {
      const e = document.createElement('p');
      e.className = 'empty';
      e.textContent = 'Nenhuma ficha aqui ainda.';
      loreKidsBox.appendChild(e);
    }
  }

  function fillLoreParent(t) {
    const blocked = new Set([t.id].concat(loreBelow(t.id).map((x) => x.id)));
    loreParent.innerHTML = '';
    const root = document.createElement('option');
    root.value = '';
    root.textContent = 'Nenhum (tópico principal)';
    loreParent.appendChild(root);
    state.lore.forEach((x) => {
      if (blocked.has(x.id)) return;
      const o = document.createElement('option');
      o.value = x.id;
      o.textContent = lorePath(x.id).map((p) => p.title || 'Sem título').join(' › ');
      loreParent.appendChild(o);
    });
    loreParent.value = t.parent || '';
  }

  function renderLore() {
    if (!state.lore.length) state.lore.push(newLore(null));
    const t = currentLore();
    state.cur.lore = t.id;
    renderLoreTree();
    renderLoreCrumb(t);
    renderLoreKids(t);
    fillLoreParent(t);
    loreView.value = t.view || 'page';
    loreTitle.value = t.title;
    loEditor.setHTML(t.html);
    loreWords.textContent = plural(countWords(loEditor.el.innerText || ''));
    renderShowcase($('#loreShow'), t, {});
  }

  loreTitle.addEventListener('input', () => {
    const t = currentLore();
    t.title = loreTitle.value;
    renderLoreTree();
    renderLoreCrumb(t);
    fillLoreParent(t);
    saveLore();
  });

  loreParent.addEventListener('change', () => {
    const t = currentLore();
    t.parent = loreParent.value || null;
    if (t.parent) {
      const p = state.lore.find((x) => x.id === t.parent);
      if (p) p.open = true;
    }
    lorePath(t.id).slice(0, -1).forEach((a) => (a.open = true));
    save();
    renderLore();
  });

  loreView.addEventListener('change', () => {
    currentLore().view = loreView.value === 'cards' ? 'cards' : 'page';
    save();
    renderLore();
  });

  $('#loreImages').addEventListener('click', () => openGallery(currentLore(), 'Imagens do tópico', '16/9', renderLore));

  $('#addLore').addEventListener('click', () => {
    const t = newLore(null);
    state.lore.push(t);
    state.cur.lore = t.id;
    save();
    renderLore();
    loreTitle.focus();
    loreTitle.select();
  });

  $('#addLoreSub').addEventListener('click', addLoreSub);

  $('#delLore').addEventListener('click', () => {
    const t = currentLore();
    const below = loreBelow(t.id);
    const extra = below.length ? ' e ' + below.length + (below.length === 1 ? ' subtópico dentro dele' : ' subtópicos dentro dele') : '';
    if (!confirm('Excluir o tópico "' + (t.title || 'Sem título') + '"' + extra + '? Isso não pode ser desfeito.')) return;
    const gone = new Set([t.id].concat(below.map((x) => x.id)));
    [t].concat(below).forEach((x) => {
      dropAll(x);
      (x.entries || []).forEach(dropAll);
    });
    state.lore = state.lore.filter((x) => !gone.has(x.id));
    state.cur.lore = t.parent || null;
    save();
    renderLore();
  });

  const ideaList = $('#ideaList');
  const ideaForm = $('#ideaForm');
  const ideaText = $('#ideaText');
  const ideaStatus = $('#ideaSave');
  let ideas = [];
  let otherIdeas = [];
  let ideasReady = false;
  let ideaTimer = null;
  let ideaDirty = false;
  // ideias antigas (sem projeto) pertencem ao primeiro projeto
  const ideaOwner = (it) => it.project || WS.projects[0].id;

  function setIdeaForm(on) {
    ideaForm.querySelectorAll('textarea,button').forEach((x) => (x.disabled = !on));
  }

  function queueIdeasSave() {
    ideaStatus.textContent = 'Salvando...';
    ideaDirty = true;
    clearTimeout(ideaTimer);
    ideaTimer = setTimeout(flushIdeas, 700);
  }

  async function flushIdeas() {
    clearTimeout(ideaTimer);
    if (!ideaDirty || !ideasReady) return;
    ideaDirty = false;
    try {
      await ideasStore.save(otherIdeas.concat(ideas));
      ideaStatus.textContent = 'Salvo ✓';
    } catch (e) {
      ideaDirty = true;
      ideaStatus.textContent = 'Não salvou. Tente de novo.';
    }
  }

  function renderIdeas() {
    ideaList.innerHTML = '';
    if (!ideas.length) {
      ideaList.innerHTML = '<p class="empty">Nenhuma ideia ainda.</p>';
      return;
    }
    ideas.forEach((it) => {
      const note = document.createElement('div');
      note.className = 'note idea';
      const ta = document.createElement('textarea');
      ta.rows = 3;
      ta.value = it.text;
      ta.addEventListener('input', () => {
        it.text = ta.value;
        queueIdeasSave();
      });
      const foot = document.createElement('footer');
      const sp = document.createElement('span');
      sp.textContent = it.date || '';
      const del = document.createElement('button');
      del.type = 'button';
      del.textContent = 'Apagar';
      del.addEventListener('click', () => {
        if (!confirm('Apagar esta ideia?')) return;
        ideas = ideas.filter((x) => x.id !== it.id);
        renderIdeas();
        queueIdeasSave();
      });
      foot.append(sp, del);
      note.append(ta, foot);
      ideaList.appendChild(note);
    });
  }

  async function loadIdeas() {
    ideaStatus.textContent = 'Carregando...';
    setIdeaForm(false);
    ideasReady = false;
    ideas = [];
    otherIdeas = [];
    ideaList.innerHTML = '';
    const mine = currentProject().id;
    try {
      const all = await ideasStore.load();
      if (currentProject().id !== mine) return; // trocou de projeto enquanto carregava
      all.forEach((it) => (ideaOwner(it) === mine ? ideas : otherIdeas).push(it));
      ideasReady = true;
      ideaStatus.textContent = 'Salvo ✓';
      setIdeaForm(true);
      renderIdeas();
    } catch (e) {
      ideaStatus.textContent = 'Não consegui carregar as ideias';
      ideaList.innerHTML = '<p class="empty">As ideias não carregaram, então nada foi alterado. Tente recarregar a página.</p>';
    }
  }

  ideaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!ideasReady) return;
    const text = ideaText.value.trim();
    if (!text) return;
    ideas.unshift({ id: uid(), text: text, date: new Date().toLocaleDateString('pt-BR'), project: currentProject().id });
    ideaText.value = '';
    renderIdeas();
    queueIdeasSave();
  });

  const suggestList = $('#suggestList');

  async function renderSuggestions() {
    let list = [];
    try {
      list = await sugStore.list();
    } catch (e) {
      console.error(e);
    }
    suggestList.innerHTML = '';
    if (!list.length) {
      suggestList.innerHTML = '<p class="empty">Nenhuma sugestão ainda.</p>';
      return;
    }
    list.forEach((s) => {
      const note = document.createElement('div');
      note.className = 'note';
      note.innerHTML = '<p>' + esc(s.text) + '</p><footer><span>— ' + esc(s.author) + ', ' + esc(s.date) + '</span>' + '<button type="button">Apagar</button>' + '</footer>';
      const del = note.querySelector('button');
      if (del)
        del.addEventListener('click', async () => {
          if (!confirm('Apagar esta sugestão?')) return;
          await sugStore.del(s.id);
          renderSuggestions();
        });
      suggestList.appendChild(note);
    });
  }

  $('#suggestForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const author = $('#sgAuthor').value.trim();
    const text = $('#sgText').value.trim();
    if (!author || !text) return;
    const btn = $('#suggestForm button');
    btn.disabled = true;
    try {
      await sugStore.add({ id: uid(), author: author, text: text, date: new Date().toLocaleDateString('pt-BR') });
      $('#sgText').value = '';
    } catch (err) {
      alert('Não foi possível enviar a sugestão. Tente de novo.');
    }
    btn.disabled = false;
    renderSuggestions();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') save();
  });
  window.addEventListener('pagehide', save);

  function refreshProject() {
    bookTitle.value = state.title || '';
    renderChapters();
    renderBestiary();
    renderMap();
    renderPlaces();
    renderLore();
    loadIdeas();
    syncFormat();
    renderProjectBtn();
  }

  // ---------- Projetos: lista, novo, renomear, excluir ----------
  const projBtn = $('#projBtn');
  const projDialog = $('#projDialog');
  const projList = $('#projList');
  const projNew = $('#projNewName');
  const projMsg = $('#projMsg');

  function renderProjectBtn() {
    projBtn.textContent = '📚 ' + currentProject().name;
    projBtn.title = 'Meus projetos';
  }

  async function openProject(p) {
    if (p.data === state) return;
    await flushIdeas();
    save();
    state = p.data;
    rememberProject(p);
    refreshProject();
    renderProjectList();
  }

  function renderProjectList() {
    projList.innerHTML = '';
    const cur = currentProject();
    WS.projects.forEach((p) => {
      const li = document.createElement('li');
      li.className = 'proj-item' + (p === cur ? ' current' : '');

      const info = document.createElement('div');
      info.className = 'proj-info';
      const name = document.createElement('input');
      name.className = 'proj-name';
      name.value = p.name;
      name.maxLength = 60;
      name.title = 'Clique para renomear';
      name.setAttribute('aria-label', 'Nome do projeto');
      name.addEventListener('input', () => {
        p.name = name.value.trim() || 'Sem nome';
        save();
        renderProjectBtn();
      });
      name.addEventListener('blur', () => {
        if (!name.value.trim()) name.value = p.name;
      });
      name.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') name.blur();
      });
      const meta = document.createElement('span');
      meta.className = 'proj-meta';
      meta.textContent = projectStats(p.data);
      info.append(name, meta);

      const acts = document.createElement('div');
      acts.className = 'proj-acts';
      const open = document.createElement('button');
      open.type = 'button';
      open.className = 'btn';
      open.textContent = p === cur ? 'Aberto' : 'Abrir';
      open.disabled = p === cur;
      open.addEventListener('click', async () => {
        await openProject(p);
        projDialog.close();
      });
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'btn danger';
      del.textContent = 'Excluir';
      del.addEventListener('click', () => deleteProject(p));
      acts.append(open, del);

      li.append(info, acts);
      projList.appendChild(li);
    });
  }

  async function deleteProject(p) {
    projMsg.textContent = '';
    if (WS.projects.length < 2) {
      projMsg.textContent = 'Você precisa ter pelo menos um projeto. Crie outro antes de excluir este.';
      return;
    }
    const imgs = projectImageIds(p.data).length;
    const msg = 'Excluir o projeto "' + p.name + '"?\n\n' + projectStats(p.data) + (imgs ? ' · ' + imgs + (imgs === 1 ? ' imagem' : ' imagens') : '') + '\n\nTudo dentro dele (capítulos, bestiário, mapa, lore, ideias) será apagado e isso não pode ser desfeito.';
    if (!confirm(msg)) return;
    if (p.data === state) {
      await openProject(WS.projects.find((x) => x !== p));
    }
    await flushIdeas();
    projectImageIds(p.data).forEach(dropImage);
    WS.projects = WS.projects.filter((x) => x !== p);
    save();
    // apaga também as ideias soltas desse projeto
    try {
      const all = await ideasStore.load();
      const keep = all.filter((it) => ideaOwner(it) !== p.id);
      if (keep.length !== all.length) await ideasStore.save(keep);
    } catch (e) {}
    renderProjectList();
    renderProjectBtn();
  }

  $('#projNewForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const p = newProject(projNew.value.trim() || 'Novo projeto');
    WS.projects.push(p);
    projNew.value = '';
    projMsg.textContent = '';
    await openProject(p);
    projDialog.close();
    showTab('livro');
    chapterTitle.focus();
    chapterTitle.select();
  });

  projBtn.addEventListener('click', () => {
    projMsg.textContent = '';
    renderProjectList();
    projDialog.showModal();
  });
  $('#projClose').addEventListener('click', () => projDialog.close());

  refreshProject();
  renderSuggestions();

  let lastTab = 'livro';
  try {
    lastTab = localStorage.getItem(KEY + '-tab') || 'livro';
  } catch (e) {}
  showTab(lastTab);
}

async function boot() {
  await store.open();
  if (!store.db) alert('Seu navegador bloqueou o armazenamento local. Os dados não serão mantidos ao fechar a página.');
  Object.assign(IMG, await store.imgs());
  let saved = await store.get(KEY);
  if (!saved) {
    try {
      saved = JSON.parse(localStorage.getItem(KEY));
    } catch (e) {}
  }
  WS = normalizeWorkspace(saved);
  const proj = pickProject();
  state = proj.data;
  rememberProject(proj);
  save();
  start();
}

boot();