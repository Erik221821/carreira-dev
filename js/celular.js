// ============================================================
//  Celular: instalar na tela inicial, abrir sem internet,
//  guardar/compartilhar o progresso e teclas de programação.
//  No computador nada disso aparece.
// ============================================================
(function () {
  'use strict';
  const nativo = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); // app Android
  const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const instalado = nativo || !!window.appDesktop || navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  const toque = matchMedia('(pointer: coarse)').matches;
  document.documentElement.classList.toggle('toque', toque);
  document.documentElement.classList.toggle('app-android', nativo);

  // ---------- funcionar sem internet (site instalado) ----------
  if ('serviceWorker' in navigator && location.protocol === 'https:' && !nativo) {
    navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then((r) => {
      // instalado: guarda também Python e SQL (uns 14 MB), para usar sem internet
      if (instalado) { r.active.postMessage('guardar-linguagens'); if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); }
    }).catch(() => {});
  }

  // ---------- convite para instalar ----------
  let pedido = null; // Chrome no Android entrega um pedido de instalação pronto
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); pedido = e; document.querySelectorAll('.instalar').forEach((x) => { x.outerHTML = convite(); }); });
  window.addEventListener('appinstalled', () => { pedido = null; document.querySelectorAll('.instalar').forEach((x) => x.remove()); });
  function convite() {
    if (instalado || !toque) return '';
    if (iphone) return `<div class="cartao destaque instalar"><h3>Coloque o jogo na tela do iPhone</h3>
      <ol><li>No Safari, toque em <strong>Compartilhar</strong> (o quadrado com uma seta para cima). Se não aparecer, toque antes nos três pontinhos.</li><li>Escolha <strong>Adicionar à Tela de Início</strong> e confirme.</li><li>Abra pelo ícone novo e comece por lá.</li></ol>
      <p class="mudo pequeno" style="margin:0">O jogo do ícone guarda o progresso separado do Safari, por isso é melhor instalar antes de começar.</p></div>`;
    return `<div class="cartao destaque instalar"><h3>Coloque o jogo na tela do celular</h3>${pedido ? '<p>Abre em tela cheia e funciona sem internet.</p><button type="button" class="btn primario" data-acao="instalar">Instalar</button>' : '<p style="margin:0">No Chrome, toque nos três pontinhos e escolha <strong>Adicionar à tela inicial</strong>.</p>'}</div>`;
  }
  async function instalar() { if (!pedido) return; const p = pedido; pedido = null; p.prompt(); }

  // ---------- mandar o progresso para fora do celular ----------
  // Devolve true se resolveu; false = baixar do jeito comum.
  async function compartilhar(nome, texto) {
    const cancelou = (e) => /abort|cancel/i.test((e && (e.name + ' ' + e.message)) || '');
    if (nativo) { await window.Capacitor.Plugins.Progresso.compartilhar({ nome, texto }); return true; }
    if (!toque || !navigator.canShare) return false;
    const f = new File([texto], nome, { type: 'application/json' });
    if (!navigator.canShare({ files: [f] })) return false;
    try { await navigator.share({ files: [f] }); } catch (e) { if (!cancelou(e)) return false; }
    return true;
  }

  // ---------- teclas que o teclado do celular esconde ----------
  const TECLAS = { js: ['{', '}', '(', ')', '[', ']', ';', '"', "'", '`', '=', '<', '>', '+', '-', '*', '/', '%', '!', '&', '|', '.', ','], python: [':', '(', ')', '[', ']', '{', '}', '"', "'", '=', '<', '>', '+', '-', '*', '/', '%', '#', '_', '.', ','], sql: [';', '*', '(', ')', "'", '=', '<', '>', ',', '.', '_', '%', '-'], html: ['<', '>', '/', '=', '"', '{', '}', ':', ';', '#', '.', '-', '(', ')'] };
  function teclado(ta, recuo) {
    if (!toque) return;
    const barra = document.createElement('div'); barra.className = 'teclas'; barra.setAttribute('role', 'group'); barra.setAttribute('aria-label', 'Teclas de programação');
    barra.innerHTML = '<button type="button" data-t="recuo">Tab</button><button type="button" data-t="esq" aria-label="Cursor para a esquerda">←</button><button type="button" data-t="dir" aria-label="Cursor para a direita">→</button>';
    TECLAS[ta.dataset.ling || 'js'].forEach((t) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.t = t; b.textContent = t; barra.appendChild(b); });
    barra.addEventListener('mousedown', (e) => e.preventDefault()); // não deixa o teclado fechar
    barra.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const t = b.dataset.t; ta.focus({ preventScroll: true });
      if (t === 'esq' || t === 'dir') { const p = Math.max(0, Math.min(ta.value.length, ta.selectionStart + (t === 'dir' ? 1 : -1))); ta.setSelectionRange(p, p); return; }
      document.execCommand('insertText', false, t === 'recuo' ? recuo : t);
    });
    const caixa = ta.closest('.caixa-editor'); caixa.before(barra);
  }
  // O iPhone troca aspas retas por aspas curvas, e o código para de funcionar: desfaz.
  function aspasRetas(ta) {
    ta.addEventListener('input', (e) => {
      if (!e.data || !/^[“”„‘’‚]+$/.test(e.data)) return;
      const fim = ta.selectionStart; const ini = fim - e.data.length;
      ta.value = ta.value.slice(0, ini) + e.data.replace(/[“”„]/g, '"').replace(/[‘’‚]/g, "'") + ta.value.slice(fim);
      ta.setSelectionRange(fim, fim);
    });
  }
  // Barra de cima do sistema acompanha o tema do jogo.
  function corDoSistema(tema) {
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = tema === 'dia' ? '#edf0f9' : '#12152a';
    const b = nativo && window.Capacitor.Plugins.SystemBars; if (b) b.setStyle({ style: tema === 'dia' ? 'LIGHT' : 'DARK' }).catch(() => {});
  }
  window.Celular = { toque, nativo, instalado, convite, instalar, compartilhar, teclado, aspasRetas, corDoSistema };
})();
