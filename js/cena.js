// ============================================================
//  A sala do jogador, desenhada em SVG.
//  Muda com o cargo (móveis, telas, vista), com a hora do dia (céu e
//  luminária) e com o progresso: cada matéria aprovada vira um livro.
// ============================================================
(function () {
  'use strict';
  const LUGARES = ['Seu quarto', 'Sua mesa de estágio', 'Sua mesa de trainee', 'Sua mesa de dev júnior', 'Sua mesa de dev pleno', 'Sua mesa de dev sênior', 'Sua sala de tech lead'];
  const CORES_LIVRO = ['#ff8f6b', '#62d9a7', '#ffb84d', '#8cb0ff', '#e58bc4', '#f4e3c1', '#5ec4d6', '#c39bff'];

  function periodo(h) { return h >= 6 && h < 17 ? 'dia' : h >= 17 && h < 19 ? 'tarde' : 'noite'; }

  function ceu(p, x, y, w, h, cargo) {
    const tons = { dia: ['#7fc4f5', '#d8f0ff'], tarde: ['#7a5bb0', '#ffb27a'], noite: ['#0c1033', '#2b2f6b'] }[p];
    let s = `<linearGradient id="g-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${tons[0]}"/><stop offset="1" stop-color="${tons[1]}"/></linearGradient>
      <clipPath id="c-jan"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/></clipPath><g clip-path="url(#c-jan)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#g-ceu)"/>`;
    if (p === 'noite') {
      [[14, 18], [48, 40], [82, 14], [120, 34], [160, 20], [34, 66], [104, 60], [190, 52]].forEach(([a, b], i) => { if (a < w) s += `<circle class="${i % 3 === 0 ? 'estrela-pisca' : ''}" cx="${x + a}" cy="${y + b}" r="${i % 2 ? 1.2 : 1.8}" fill="#fff"/>`; });
      s += `<circle cx="${x + w - 38}" cy="${y + 34}" r="16" fill="#fff3cf"/><circle cx="${x + w - 31}" cy="${y + 29}" r="14" fill="${tons[0]}"/>`;
    } else {
      s += `<circle cx="${x + w - 42}" cy="${y + (p === 'tarde' ? 74 : 32)}" r="17" fill="${p === 'tarde' ? '#ffe1a8' : '#fff2b8'}"/>`;
      s += `<g fill="#fff" opacity=".85"><ellipse cx="${x + 40}" cy="${y + 34}" rx="22" ry="7"/><ellipse cx="${x + 54}" cy="${y + 28}" rx="14" ry="8"/></g>`;
    }
    // vista: casas no começo da carreira, prédios cada vez mais abaixo da janela no fim
    const base = y + h;
    const predio = { dia: '#8fa9d6', tarde: '#5a437f', noite: '#171b47' }[p];
    const luz = p === 'dia' ? '#d8e6ff' : '#ffd27a';
    if (cargo === 0) {
      for (let i = 0; i < 4; i++) { const a = x + i * 52 - 8; s += `<path d="M${a} ${base}v-28l22-17 22 17v28z" fill="${predio}"/><rect x="${a + 17}" y="${base - 23}" width="9" height="10" fill="${luz}"/>`; }
    } else {
      const alt = [44, 70, 52, 86, 60, 78, 48, 66, 56]; const corte = cargo >= 5 ? .62 : 1;
      alt.forEach((a, i) => {
        const px = x + i * 27 - 6; const ph = a * corte;
        s += `<rect x="${px}" y="${base - ph}" width="24" height="${ph}" fill="${predio}"/>`;
        for (let l = 0; l < Math.floor(ph / 14); l++) for (let c = 0; c < 2; c++) if ((i * 3 + l * 5 + c * 7) % 4) s += `<rect x="${px + 5 + c * 9}" y="${base - ph + 6 + l * 13}" width="5" height="6" fill="${luz}" opacity=".85"/>`;
      });
    }
    return s + '</g>';
  }

  function tela(x, y, w, h, semente) {
    const cores = ['#ff9db8', '#8cc7ff', '#a8e0a0', '#ffc870', '#9ea2c6'];
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#23274a"/><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="3" fill="#0d1022"/>`;
    const linhas = Math.floor((h - 18) / 8);
    let fimX = x + 12; let fimY = y + 12;
    for (let i = 0; i < linhas; i++) {
      const rec = [0, 1, 2, 2, 1, 1, 2, 0][(i + semente) % 8] * 7; const a = 9 + ((i * 13 + semente * 7) % 15); const b = 12 + ((i * 17 + semente * 5) % Math.max(10, w - 78));
      const ly = y + 12 + i * 8;
      s += `<rect x="${x + 11 + rec}" y="${ly}" width="${a}" height="3" rx="1.5" fill="${cores[(i + semente) % 5]}"/><rect x="${x + 15 + rec + a}" y="${ly}" width="${b}" height="3" rx="1.5" fill="${cores[(i + semente + 2) % 5]}" opacity=".75"/>`;
      fimX = x + 19 + rec + a + b; fimY = ly;
    }
    return s + `<rect class="cursor-tela" x="${fimX}" y="${fimY - 2}" width="3" height="7" fill="#ffb84d"/>`;
  }
  const monitor = (cx, base, w, h, n) => `<rect x="${cx - 5}" y="${base - 22}" width="10" height="20" fill="#3a406b"/><rect x="${cx - 24}" y="${base - 4}" width="48" height="5" rx="2.5" fill="#3a406b"/>` + tela(cx - w / 2, base - 20 - h, w, h, n);
  const notebook = (cx, base, n) => tela(cx - 48, base - 64, 96, 60, n) + `<path d="M${cx - 58} ${base - 4}h116l5 5h-126z" fill="#c9cde6"/>`;

  function planta(x, base, t) {
    let s = '';
    [[-34, -50], [-17, -72], [2, -82], [20, -70], [34, -47]].forEach(([a, b], i) => { s += `<path d="M${x} ${base - 26 * t}q${a * t * .2} ${b * t * .8} ${a * t} ${b * t}q${-a * t * .1 + 13 * t} ${-b * t * .35} ${-a * t} ${-b * t}" fill="${i % 2 ? '#3d9f78' : '#57c193'}"/>`; });
    return s + `<path d="M${x - 17 * t} ${base - 28 * t}h${34 * t}l${-5 * t} ${28 * t}h${-24 * t}z" fill="#e0794f"/>`;
  }
  function pessoa(cx, base, cargo) {
    const roupa = ['#ff8f6b', '#5ec4d6', '#57c193', '#8cb0ff', '#c39bff', '#e58bc4', '#35406f'][cargo];
    return `<path d="M${cx - 62} ${base + 34}q0-82 40-92h44q40 10 40 92z" fill="${roupa}"/>
      <path d="M${cx - 20} ${base - 56}q20 20 40 0l-3-9h-34z" fill="#000" opacity=".16"/>
      <rect x="${cx - 10}" y="${base - 74}" width="20" height="22" rx="8" fill="#c98a63"/>
      <path d="M${cx - 29} ${base - 88}q-5-40 29-41 34 1 29 41-3 25-29 25t-29-25z" fill="#33203a"/>
      <path d="M${cx - 31} ${base - 92}q-3-43 31-44 34 1 31 44" fill="none" stroke="#ffb84d" stroke-width="5"/>
      <rect x="${cx - 37}" y="${base - 101}" width="11" height="25" rx="5.5" fill="#ffb84d"/><rect x="${cx + 26}" y="${base - 101}" width="11" height="25" rx="5.5" fill="#ffb84d"/>
      <path d="M${cx - 48} ${base + 34}v-26q0-15 14-15h68q14 0 14 15v26z" fill="#1c2148"/><path d="M${cx - 38} ${base + 34}v-20q0-10 9-10h58q9 0 9 10v20z" fill="#2a3166"/>`;
  }
  function gato(x, base) {
    return `<path class="rabo" d="M${x + 32} ${base - 4}q24-4 17-29" fill="none" stroke="#e8954a" stroke-width="7" stroke-linecap="round"/>
      <path d="M${x} ${base}q-3-33 19-33t19 33z" fill="#f0a35a"/><circle cx="${x + 13}" cy="${base - 38}" r="14" fill="#f0a35a"/>
      <path d="M${x + 1} ${base - 43}l1-15 10 8zM${x + 25} ${base - 43}l-1-15-10 8z" fill="#f0a35a"/>
      <path d="M${x + 5} ${base - 38}q3 3 6 0M${x + 15} ${base - 38}q3 3 6 0" stroke="#3a2030" stroke-width="1.7" fill="none"/><path d="M${x + 11} ${base - 34}h4l-2 2.6z" fill="#c4555f"/>`;
  }
  // Estante: um livro por matéria aprovada; troféus pelas conquistas.
  function estante(x, y, livros, trofeus) {
    let s = '';
    for (let p = 0; p < 2; p++) s += `<rect x="${x}" y="${y + 58 + p * 66}" width="222" height="8" rx="3" fill="#8a5a3c"/><rect x="${x}" y="${y + 64 + p * 66}" width="222" height="2" fill="#000" opacity=".2"/>`;
    let bx = x + 8;
    for (let i = 0; i < Math.min(livros, 34); i++) {
      const p = i < 17 ? 0 : 1; if (i === 17) bx = x + 8;
      const alt = 34 + ((i * 7) % 15); const larg = 9 + (i % 3);
      s += `<rect x="${bx}" y="${y + 58 + p * 66 - alt}" width="${larg}" height="${alt}" rx="1.5" fill="${CORES_LIVRO[i % 8]}"/><rect x="${bx}" y="${y + 65 + p * 66 - alt}" width="${larg}" height="3" fill="#fff" opacity=".45"/>`;
      bx += larg + 1.5;
    }
    const n = Math.min(4, Math.ceil(trofeus / 6));
    if (livros <= 17) for (let i = 0; i < n; i++) { const tx = x + 26 + i * 44; const ty = y + 124; s += `<path d="M${tx - 11} ${ty - 34}h22q0 20-11 21-11-1-11-21z" fill="#ffc94f"/><path d="M${tx - 11} ${ty - 30}q-8 0-5 7t8 5M${tx + 11} ${ty - 30}q8 0 5 7t-8 5" fill="none" stroke="#ffc94f" stroke-width="2.5"/><rect x="${tx - 2}" y="${ty - 14}" width="4" height="7" fill="#d9a12c"/><rect x="${tx - 9}" y="${ty - 7}" width="18" height="7" rx="1.5" fill="#6b4530"/>`; }
    return s;
  }

  /** opcoes: { cargo, livros, conquistas, gato, formado, hora } */
  function desenhar(o) {
    const h = o.hora == null ? new Date().getHours() : o.hora;
    const p = periodo(h); const c = o.cargo; const clara = p === 'dia';
    const parede = { dia: ['#dfe6fb', '#f6e9dd'], tarde: ['#54407f', '#a5617a'], noite: ['#1d2150', '#33306a'] }[p];
    const chao = 210; // altura do tampo da mesa
    let s = `<svg viewBox="0 0 1100 262" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${LUGARES[c]}: ${o.livros} livro(s) na estante, um por matéria aprovada">
      <defs><linearGradient id="g-par" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${parede[0]}"/><stop offset="1" stop-color="${parede[1]}"/></linearGradient>
      <radialGradient id="g-luz"><stop offset="0" stop-color="#ffcf7d" stop-opacity=".62"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient></defs>
      <rect width="1100" height="262" fill="url(#g-par)"/>`;
    // janela (vai ficando maior com o cargo)
    const jw = [150, 160, 172, 184, 196, 208, 222][c]; const jx = 392; const jy = 26; const jh = 122;
    s += `<rect x="${jx - 7}" y="${jy - 7}" width="${jw + 14}" height="${jh + 14}" rx="9" fill="${clara ? '#fff' : '#e8dcc8'}"/>` + ceu(p, jx, jy, jw, jh, c)
      + `<rect x="${jx + jw / 2 - 2.5}" y="${jy}" width="5" height="${jh}" fill="${clara ? '#fff' : '#e8dcc8'}"/><rect x="${jx - 13}" y="${jy + jh + 6}" width="${jw + 26}" height="8" rx="3" fill="${clara ? '#fff' : '#d6c7ae'}"/>`;
    // estante e, quando se forma, o diploma
    s += estante(860, 14, o.livros, o.conquistas);
    if (o.formado) s += `<rect x="760" y="34" width="78" height="56" rx="3" fill="#8a5a3c"/><rect x="765" y="39" width="68" height="46" fill="#fff6e0"/><rect x="778" y="48" width="42" height="4" fill="#b87413"/><rect x="774" y="57" width="50" height="2.5" fill="#a99"/><rect x="782" y="63" width="34" height="2.5" fill="#a99"/><circle cx="799" cy="75" r="5" fill="#e0564f"/>`;
    else s += `<g transform="rotate(-3 798 62)"><rect x="766" y="32" width="64" height="62" rx="2" fill="#ffc870"/><text x="798" y="58" text-anchor="middle" font-family="Codigo, Consolas, monospace" font-size="17" font-weight="700" fill="#2a2146">&lt;/&gt;</text><text x="798" y="79" text-anchor="middle" font-family="Codigo, Consolas, monospace" font-size="10" fill="#2a2146">olá, mundo</text></g>`;
    // luz da luminária atrás de tudo que está na mesa
    if (!clara) s += `<circle cx="505" cy="190" r="185" fill="url(#g-luz)"/>`;
    // mesa
    s += `<rect x="330" y="${chao}" width="770" height="12" rx="3" fill="${c >= 5 ? '#6d4129' : '#a8704a'}"/><rect x="342" y="${chao + 12}" width="746" height="40" fill="${c >= 5 ? '#4d2c1c' : '#7f5236'}"/><rect x="342" y="${chao + 12}" width="746" height="5" fill="#000" opacity=".25"/>`;
    // telas: notebook -> um monitor -> dois -> três
    const mx = 672;
    if (c === 0) s += notebook(mx + 72, chao, 1);
    else if (c <= 2) s += monitor(mx + 72, chao, 158, 92, 2);
    else if (c <= 4) s += monitor(mx - 78, chao, 150, 90, 1) + monitor(mx + 78, chao, 150, 90, 4);
    else s += monitor(mx - 142, chao, 128, 84, 3) + monitor(mx + 142, chao, 128, 84, 5) + monitor(mx, chao, 156, 102, 1);
    // luminária
    const lx = c >= 5 ? 418 : 470;
    s += `<rect x="${lx - 18}" y="${chao - 6}" width="36" height="6" rx="3" fill="#e0564f"/><path d="M${lx} ${chao - 6}l-13-44 32-27" fill="none" stroke="#e0564f" stroke-width="5" stroke-linejoin="round"/><path d="M${lx + 9} ${chao - 86}l22-9 15 32-31 9z" fill="#ff6f61"/>${clara ? '' : `<circle cx="${lx + 32}" cy="${chao - 57}" r="7" fill="#fff0c2"/>`}`;
    // caneca com vapor, planta e gato
    const kx = c >= 5 ? 880 : 836;
    s += `<g fill="none" stroke="${clara ? '#9a8f9f' : '#fff'}" stroke-width="2.4" stroke-linecap="round"><path class="vapor" d="M${kx - 5} ${chao - 32}q-5-6 0-12t0-12"/><path class="vapor b" d="M${kx + 6} ${chao - 32}q-5-6 0-12t0-12"/></g><path d="M${kx - 13} ${chao - 27}h27v20q0 7-7 7h-13q-7 0-7-7z" fill="#5ec4d6"/><path d="M${kx + 14} ${chao - 22}q11-1 10 7t-11 7" fill="none" stroke="#5ec4d6" stroke-width="4"/>`;
    s += planta(1052, chao, .62 + c * .03);
    if (o.gato) s += gato(944, chao);
    s += pessoa(c <= 2 ? mx - 34 : mx, chao + 18, c);
    return { svg: s + '</svg>', clara, lugar: LUGARES[c] };
  }
  window.Cena = { desenhar, periodo };
})();
