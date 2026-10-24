(function () {
  function diag(msg) {
    try {
      let el = document.getElementById('diagBox');
      if (!el) {
        el = document.createElement('div');
        el.id = 'diagBox';
        el.className = 'diag-box';
        el.addEventListener('click', () => el.remove());
        document.body.appendChild(el);
      }
      el.textContent = '⚠ ' + msg + ' (toque para fechar)';
    } catch (e) {}
  }
  window.addEventListener('error', (e) => diag('Erro: ' + e.message));
  window.addEventListener('unhandledrejection', (e) => diag('Erro: ' + ((e.reason && e.reason.message) || e.reason)));
  const wait = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('o servidor não respondeu')), ms))]);

  if (typeof sugStore === 'undefined' || typeof READONLY === 'undefined' || typeof ideasStore === 'undefined') {
    diag('O arquivo script.js está desatualizado (versão antiga). Troque pelo novo e aperte Ctrl+F5.');
    boot();
    return;
  }

  if (typeof supabase === 'undefined') {
    diag('Não consegui carregar o Supabase (internet ou bloqueador de anúncios). O livro abre sem a nuvem.');
    READONLY = true;
    document.body.classList.add('readonly');
    boot();
    return;
  }

  const SUPABASE_URL = 'https://pffsnwtymsqjrstfspab.supabase.co';
  const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBmZnNud3R5bXNxanJzdGZzcGFiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI4MDEzMjMsImV4cCI6MjEwODM3NzMyM30.N7DzJSyxpmynKadJsV0LIYwG4FBU3mkUdMotHqF3voU';
  const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
  const ROW = 'main';
  const CODE_KEY = 'grimorio-codigo';
  let CODE = '';
  let OWNER = false;
  let timer = null;
  let pending = null;
  let lastSeen = null;

  const local = {
    open: store.open.bind(store),
    get: store.get.bind(store),
    set: store.set.bind(store),
    del: store.del.bind(store),
    imgs: store.imgs.bind(store)
  };

  // chama uma função do banco; o código é conferido LÁ, não aqui
  async function rpc(fn, args) {
    let r;
    try {
      r = await wait(sb.rpc(fn, Object.assign({ p_code: CODE }, args || {})), 15000);
    } catch (e) {
      diag('Não consegui salvar: ' + e.message);
      return false;
    }
    if (r.error) {
      console.error(r.error.message);
      return false;
    }
    return r.data === true;
  }

  async function pushState() {
    if (!OWNER || !pending) return;
    const data = pending;
    pending = null;
    const ok = await rpc('grimorio_save_state', { p_data: data });
    if (!ok) console.error('Não foi possível salvar o livro.');
  }

  store.get = async function (k) {
    if (k === KEY) {
      try {
        const r = await wait(sb.from('grimorio_state').select('data,updated_at').eq('id', ROW).maybeSingle(), 8000);
        if (r.error) diag('Livro: ' + r.error.message);
        if (r.data) {
          lastSeen = r.data.updated_at;
          return r.data.data;
        }
      } catch (e) {
        diag('Não consegui carregar o livro: ' + e.message);
      }
    }
    return local.get(k);
  };

  store.set = async function (k, v) {
    if (!OWNER) return;
    try {
      await local.set(k, v);
    } catch (e) {}
    if (k === KEY) {
      pending = v;
      clearTimeout(timer);
      timer = setTimeout(pushState, 800);
    } else if (k.indexOf('img:') === 0) {
      await rpc('grimorio_save_image', { p_id: k.slice(4), p_data: v });
    }
  };

  store.del = async function (k) {
    if (!OWNER) return;
    await local.del(k);
    if (k.indexOf('img:') === 0) await rpc('grimorio_delete_image', { p_id: k.slice(4) });
  };

  store.imgs = async function () {
    const out = OWNER ? await local.imgs() : {};
    try {
      const r = await wait(sb.from('grimorio_images').select('id,data'), 8000);
      if (r.data) r.data.forEach((x) => (out[x.id] = x.data));
    } catch (e) {
      diag('Não consegui carregar as imagens: ' + e.message);
    }
    return out;
  };

  ideasStore.load = async function () {
    const r = await wait(sb.rpc('grimorio_ideas_get', { p_code: CODE }), 15000);
    if (r.error) throw r.error;
    if (!Array.isArray(r.data)) throw new Error('sem acesso');
    return r.data;
  };

  ideasStore.save = async function (list) {
    const r = await wait(sb.rpc('grimorio_ideas_save', { p_code: CODE, p_data: list }), 15000);
    if (r.error) throw r.error;
    if (r.data !== true) throw new Error('não salvou');
  };

  // ---------- Sugestões: todo mundo envia, só quem tem o código apaga ----------
  sugStore.list = async function () {
    const r = await sb.from('grimorio_suggestions').select('id,author,text,date,created_at').order('created_at', { ascending: false });
    if (r.error) throw r.error;
    return r.data;
  };

  sugStore.add = async function (s) {
    const r = await sb.from('grimorio_suggestions').insert({ author: s.author, text: s.text, date: s.date });
    if (r.error) throw r.error;
  };

  sugStore.del = async function (id) {
    await rpc('grimorio_delete_suggestion', { p_id: id });
  };

  // sugestões antigas (guardadas dentro do livro) passam para a tabela, uma vez
  async function migrateOldSuggestions() {
    if (!OWNER || !state.suggestions || !state.suggestions.length) return;
    const rows = state.suggestions.map((s) => ({ author: s.author, text: s.text, date: s.date }));
    const r = await sb.from('grimorio_suggestions').insert(rows);
    if (!r.error) {
      state.suggestions = [];
      save();
    } else console.error(r.error.message);
  }

  // ---------- Cadeado ----------
  function setupLockUI() {
    const btn = document.getElementById('authBtn');
    const dlg = document.getElementById('loginDialog');
    const input = document.getElementById('loginPass');
    const msg = document.getElementById('loginMsg');
    btn.textContent = OWNER ? '🔓' : '🔒';
    btn.title = OWNER ? 'Bloquear edição' : 'Liberar edição (pede o código)';
    btn.addEventListener('click', async () => {
      if (OWNER) {
        await pushState();
        try {
          localStorage.removeItem(CODE_KEY);
        } catch (e) {}
        location.reload();
      } else {
        msg.textContent = '';
        input.value = '';
        dlg.showModal();
        input.focus();
      }
    });
    document.getElementById('loginCancel').addEventListener('click', () => dlg.close());
    document.getElementById('loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      msg.textContent = 'Conferindo...';
      const code = input.value.trim();
      let r;
      try {
        r = await wait(sb.rpc('grimorio_check', { p_code: code }), 10000);
      } catch (err) {
        msg.textContent = 'Sem resposta do servidor. Tente de novo.';
        return;
      }
      if (r.error) {
        msg.textContent = 'Erro no servidor: ' + r.error.message;
        return;
      }
      if (r.data !== true) {
        msg.textContent = 'Código incorreto.';
        input.value = '';
        return;
      }
      try {
        localStorage.setItem(CODE_KEY, code);
      } catch (err) {}
      location.reload();
    });
  }

  // ---------- Aviso de novidades para quem só lê ----------
  function setupUpdateWatcher() {
    const bar = document.getElementById('updateBar');
    async function check() {
      if (document.visibilityState !== 'visible') return;
      const r = await sb.from('grimorio_state').select('updated_at').eq('id', ROW).maybeSingle();
      if (r.data && lastSeen && r.data.updated_at !== lastSeen) bar.hidden = false;
    }
    bar.addEventListener('click', () => location.reload());
    document.addEventListener('visibilitychange', check);
    setInterval(check, 60000);
  }

  window.addEventListener('pagehide', pushState);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') pushState();
  });

  (async function init() {
    try {
      CODE = localStorage.getItem(CODE_KEY) || '';
    } catch (e) {}
    if (CODE) {
      try {
        const r = await wait(sb.rpc('grimorio_check', { p_code: CODE }), 10000);
        OWNER = !r.error && r.data === true;
      } catch (e) {
        OWNER = false;
        diag('Não consegui conferir o código: ' + e.message);
      }
      if (!OWNER) {
        CODE = '';
        try {
          localStorage.removeItem(CODE_KEY);
        } catch (e) {}
      }
    }
    READONLY = !OWNER;
    document.body.classList.toggle('readonly', READONLY);
    setupLockUI();
    await boot();
    if (OWNER) migrateOldSuggestions();
    else setupUpdateWatcher();
  })();
})();