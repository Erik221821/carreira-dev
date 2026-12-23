// ============================================================
//  Efeitos: sons (feitos na hora, sem arquivo), confete,
//  janelas de confirmação e leitura em voz alta.
// ============================================================
(function () {
  'use strict';
  let ligado = true; let ctx = null;
  // nota: [frequência, começo, duração]
  const SONS = {
    certo: { onda: 'triangle', v: .16, notas: [[659, 0, .1], [988, .08, .18]] },
    erro: { onda: 'sine', v: .16, notas: [[247, 0, .14], [196, .11, .2]] },
    xp: { onda: 'triangle', v: .1, notas: [[784, 0, .07], [1047, .06, .12]] },
    virar: { onda: 'sine', v: .07, notas: [[520, 0, .05]] },
    nivel: { onda: 'triangle', v: .16, notas: [[523, 0, .12], [659, .1, .12], [784, .2, .12], [1047, .3, .3]] },
    festa: { onda: 'triangle', v: .18, notas: [[523, 0, .14], [523, .15, .1], [523, .26, .1], [698, .38, .3], [880, .38, .3], [784, .7, .14], [1047, .85, .5], [1319, .85, .5]] },
    sino: { onda: 'sine', v: .2, notas: [[880, 0, .7], [1320, .02, .6], [880, .8, .9]] }
  };
  function som(nome) {
    if (!ligado || !SONS[nome]) return;
    try {
      ctx = ctx || new AudioContext();
      if (ctx.state === 'suspended') ctx.resume();
      const s = SONS[nome]; const t0 = ctx.currentTime + .01;
      s.notas.forEach(([f, t, d]) => {
        const o = ctx.createOscillator(); const g = ctx.createGain();
        o.type = s.onda; o.frequency.value = f;
        g.gain.setValueAtTime(0, t0 + t); g.gain.linearRampToValueAtTime(s.v, t0 + t + .012); g.gain.exponentialRampToValueAtTime(.0005, t0 + t + d + .1);
        o.connect(g).connect(ctx.destination); o.start(t0 + t); o.stop(t0 + t + d + .12);
      });
    } catch (e) { /* sem áudio, segue o jogo */ }
  }

  function confete() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.getElementById('confete')) return;
    const c = document.createElement('canvas'); c.id = 'confete'; document.body.appendChild(c);
    const L = c.width = innerWidth; const A = c.height = innerHeight; const g = c.getContext('2d');
    const cores = ['#ffb84d', '#62d9a7', '#8cb0ff', '#ff8f6b', '#e58bc4', '#fff'];
    const ps = Array.from({ length: 150 }, (_, i) => ({ x: i % 2 ? 0 : L, y: A * .75, vx: (i % 2 ? 1 : -1) * (4 + Math.random() * 13), vy: -10 - Math.random() * 14, r: Math.random() * 6, vr: (Math.random() - .5) * .4, w: 6 + Math.random() * 7, cor: cores[i % 6] }));
    const ini = performance.now(); let ant = ini;
    const passo = (t) => {
      const dt = Math.min(3, (t - ant) / 16.7); ant = t;
      g.clearRect(0, 0, L, A);
      ps.forEach((p) => { p.vy += .36 * dt; p.vx *= Math.pow(.985, dt); p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.cor; g.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2); g.restore(); });
      if (t - ini < 4200) requestAnimationFrame(passo); else c.remove();
    };
    requestAnimationFrame(passo);
  }

  // Pergunta de sim/não. Com `digitar`, só confirma se a pessoa escrever a palavra.
  function perguntar(o) {
    return new Promise((resolve) => {
      const d = document.createElement('dialog'); d.className = 'janela';
      d.innerHTML = '<form method="dialog"><h2></h2><p class="mudo"></p>' + (o.digitar ? '<div class="campo"><label for="dlg-palavra"></label><input id="dlg-palavra" autocomplete="off"></div>' : '')
        + '<div class="linha"><span class="espaco"></span><button class="btn" type="button" data-nao>' + (o.nao || 'Cancelar') + '</button><button class="btn ' + (o.perigo ? 'perigo' : 'primario') + '" value="sim"></button></div></form>';
      d.querySelector('h2').textContent = o.titulo; d.querySelector('p').textContent = o.texto || '';
      const sim = d.querySelector('[value="sim"]'); sim.textContent = o.sim || 'Sim';
      if (o.digitar) { d.querySelector('label').textContent = 'Para confirmar, digite ' + o.digitar; const inp = d.querySelector('input'); sim.disabled = true; inp.oninput = () => { sim.disabled = inp.value.trim().toUpperCase() !== o.digitar; }; }
      d.querySelector('[data-nao]').onclick = () => d.close('');
      d.addEventListener('close', () => { d.remove(); resolve(d.returnValue === 'sim'); });
      document.body.appendChild(d); d.showModal();
    });
  }

  // Leitura em voz alta, com a voz em português do próprio computador.
  let lendo = false;
  const vozBr = () => { const v = window.speechSynthesis ? speechSynthesis.getVoices() : []; return v.find((x) => /pt[-_]BR/i.test(x.lang)) || v.find((x) => /^pt/i.test(x.lang)); };
  function calar() { lendo = false; if (window.speechSynthesis) speechSynthesis.cancel(); document.querySelectorAll('.lendo').forEach((e) => e.classList.remove('lendo')); }
  function ler(elementos, aoFim) {
    calar(); const voz = vozBr(); if (!voz) return false;
    lendo = true; let i = 0; const vez = {}; ler.vez = vez;
    const prox = () => {
      document.querySelectorAll('.lendo').forEach((e) => e.classList.remove('lendo'));
      if (!lendo || ler.vez !== vez) return;
      const el = elementos[i++]; if (!el || !el.isConnected) { calar(); aoFim(); return; }
      el.classList.add('lendo'); el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      const u = new SpeechSynthesisUtterance(el.innerText); u.voice = voz; u.lang = voz.lang; u.rate = 1.05; u.onend = prox; u.onerror = prox; speechSynthesis.speak(u);
    };
    prox(); return true;
  }
  if (window.speechSynthesis) speechSynthesis.getVoices();
  window.Efeitos = { som, confete, perguntar, ler, calar, estaLendo: () => lendo, ligarSom: (v) => { ligado = v; } };
})();
