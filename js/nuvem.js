// ============================================================
//  Nuvem: passa o progresso sozinho entre os aparelhos.
//  Regra de ouro: juntar, nunca apagar. Cada aparelho lembra como o
//  progresso estava na última conversa com o servidor ("base"); assim dá
//  para saber o que mudou em cada lado e somar as duas partes.
// ============================================================
(function (raiz) {
  'use strict';
  const URL_SERVIDOR = raiz.NUVEM_TESTE || '';
  const GUARDADO = 'carreiraDev.nuvem';

  // ---------- juntar dois progressos (função pura) ----------
  const obj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const igual = (a, b) => { // compara sem ligar para a ordem dos campos
    if (a === b) return true;
    if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => igual(x, b[i]));
    if (!obj(a) || !obj(b)) return false;
    const ka = Object.keys(a); return ka.length === Object.keys(b).length && ka.every((k) => k in b && igual(a[k], b[k]));
  };
  const copia = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
  // contagens: o que cada aparelho fez se soma
  const SOMA = /^(xp|dias\.[^.]+|contadores\.(cartoesRevisados|labExecucoes|checksCertos|focos)|questoes\..+\.[ae]|exercicios\.[^.]+\.(respondidas|acertos)|(desafios|praticas|provas)\.[^.]+\.tentativas)$/;
  const MAIOR = /^(cargoVisto|versao|(provas|missoes)\.[^.]+\.melhor|tcc\.melhor)$/;
  const MAIS_ANTIGO = /^(criadoEm|aulas\..+|conquistas\..+|(desafios|praticas)\.[^.]+\.data)$/;
  const INTEIRO = /^cartoes\.[^.]+$/; // a caixa e a data de um cartão andam juntas

  // conhecida = existe uma base; sem ela não dá para saber o que é novo, e somar contaria em dobro
  function juntar(base, aqui, la, cam, conhecida) {
    if (cam === undefined) { cam = ''; conhecida = base !== undefined; }
    // iguais nos dois lados: pronto. Mas contagens iguais que cresceram nos dois lugares ainda precisam somar.
    if (igual(aqui, la) && (!conhecida || igual(aqui, base) || (!obj(aqui) && !SOMA.test(cam)))) return copia(aqui);
    if (base !== undefined && igual(aqui, base)) return copia(la);
    if (base !== undefined && igual(la, base)) return copia(aqui);
    if (aqui === undefined || aqui === null) return copia(la);
    if (la === undefined || la === null) return copia(aqui);
    if (SOMA.test(cam)) return !conhecida ? Math.max(aqui, la) : Math.max(0, Math.round((aqui + la - (base || 0)) * 1000) / 1000);
    if (MAIOR.test(cam)) return Math.max(aqui, la);
    if (MAIS_ANTIGO.test(cam)) return String(aqui) < String(la) ? aqui : la;
    if (typeof aqui === 'boolean' && typeof la === 'boolean' && cam !== 'config.modoLivre') return aqui || la; // concluído num lugar vale nos dois
    if (Array.isArray(aqui) && Array.isArray(la)) return juntarListas(base, aqui, la);
    if (obj(aqui) && obj(la) && !INTEIRO.test(cam)) {
      const r = {}; const b = obj(base) ? base : undefined;
      for (const k of new Set([...Object.keys(la), ...Object.keys(aqui)])) {
        const v = juntar(b ? b[k] : undefined, aqui[k], la[k], cam ? cam + '.' + k : k, conhecida);
        if (v !== undefined) r[k] = v;
      }
      return r;
    }
    return copia(aqui); // os dois mudaram a mesma coisa: vale o deste aparelho, que está em uso agora
  }
  // listas (mensagens, histórico de notas): une sem repetir, por id ou por data
  function juntarListas(base, aqui, la) {
    const id = (x) => (obj(x) ? (x.id != null ? 'i' + x.id : JSON.stringify([x.data, x.nota])) : JSON.stringify(x));
    const m = new Map();
    for (const x of [...la, ...aqui]) { const k = id(x); const v = m.get(k); m.set(k, v ? Object.assign({}, v, x, v.lida || x.lida ? { lida: true } : {}) : copia(x)); }
    const r = [...m.values()]; const nasc = r.some((x) => x && x.assunto) ? -1 : 1; // mensagens: a mais nova primeiro
    return r.sort((x, y) => nasc * String((x && x.data) || '').localeCompare(String((y && y.data) || '')));
  }
  // Passa `novo` para dentro de `alvo` sem trocar os objetos: telas abertas continuam apontando certo.
  function aplicar(alvo, novo) {
    for (const k of Object.keys(alvo)) if (!(k in novo)) delete alvo[k];
    for (const k of Object.keys(novo)) { if (obj(alvo[k]) && obj(novo[k])) aplicar(alvo[k], novo[k]); else if (!igual(alvo[k], novo[k])) alvo[k] = novo[k]; }
  }
  // Tema, letra e som são de cada aparelho e não viajam.
  function paraEnviar(E) { const c = copia(E); c.config = { modoLivre: !!(E.config && E.config.modoLivre) }; return c; }

  // ---------- conversa com o servidor ----------
  let jogo = null; // { estado(), aplicou(mudou), guardar() }
  let g = null; // { chave, versao, base, pendente }
  let rodando = null; let denovo = false; let relogio = null; let estado = { cor: 'ok', texto: '' }; let ultima = 0;
  const ler = () => { try { return JSON.parse(localStorage.getItem(GUARDADO)); } catch (e) { return null; } };
  const gravar = () => { if (g) localStorage.setItem(GUARDADO, JSON.stringify(g)); else localStorage.removeItem(GUARDADO); };
  if (URL_SERVIDOR && typeof localStorage !== 'undefined') g = ler(); // já no começo: a primeira tela precisa saber
  async function pedir(metodo, rota, corpo, chave) {
    const c = new AbortController(); const t = setTimeout(() => c.abort(), 20000);
    try {
      const h = {}; if (corpo) h['Content-Type'] = 'application/json'; if (chave) h.Authorization = 'Bearer ' + chave;
      const r = await fetch(URL_SERVIDOR + rota, { method: metodo, headers: h, body: corpo ? JSON.stringify(corpo) : undefined, signal: c.signal, cache: 'no-store' });
      return { status: r.status, corpo: await r.json().catch(() => ({})) };
    } finally { clearTimeout(t); }
  }
  const avisar = (cor, texto) => { estado = { cor, texto }; const el = document.getElementById('nuvem-estado'); if (el) el.textContent = textoEstado(); };
  function textoEstado() {
    if (estado.texto) return estado.texto;
    if (!ultima) return 'Conferindo...';
    const min = Math.floor((Date.now() - ultima) / 60000);
    return 'Tudo em dia. Conferido ' + (min < 1 ? 'agora há pouco.' : min === 1 ? 'há 1 minuto.' : 'há ' + min + ' minutos.');
  }

  function sincronizar() {
    if (!g || !jogo || !jogo.estado()) return Promise.resolve();
    if (rodando) { denovo = true; return rodando; }
    rodando = (async () => {
      try { do { denovo = false; await rodada(); } while (denovo && g); } catch (e) { avisar('espera', 'Sem conexão agora. Seu progresso está salvo aqui e passa assim que a internet voltar.'); } finally { rodando = null; }
    })();
    return rodando;
  }
  async function rodada() {
    for (let volta = 0; volta < 6; volta++) {
      const eu = g; if (!eu) return;
      const r = await pedir('GET', '/progresso?v=' + (eu.versao || 0), null, eu.chave);
      if (g !== eu || !jogo.estado()) return; // desligou enquanto esperava
      if (r.status === 404 || r.status === 401) { g = null; gravar(); jogo.aplicou(false); avisar('ok', ''); jogo.aviso('O progresso guardado na internet foi apagado. Este aparelho continua com o dele.'); return; }
      if (r.status !== 200) throw new Error('servidor ' + r.status);
      if (!r.corpo.igual) {
        const la = JSON.parse(r.corpo.dados);
        // o envio anterior chegou, mas a resposta se perdeu: ele já faz parte do que está lá
        if (eu.pendente && (r.corpo.envios || []).includes(eu.pendente.envio)) eu.base = eu.pendente.dados;
        const E = jogo.estado(); const antes = paraEnviar(E);
        const novo = juntar(eu.base === undefined || eu.base === null ? undefined : eu.base, antes, la);
        const mudou = !igual(novo, antes);
        if (mudou) { novo.config = Object.assign({}, E.config, { modoLivre: novo.config.modoLivre }); aplicar(E, novo); }
        eu.base = la; eu.versao = r.corpo.versao; eu.pendente = null;
        jogo.guardar(); gravar(); // os dois juntos, no mesmo instante
        if (mudou) jogo.aplicou(true);
      }
      const envio = paraEnviar(jogo.estado());
      if (igual(envio, eu.base)) { ultima = Date.now(); avisar('ok', ''); return; }
      eu.pendente = { envio: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12), dados: envio }; gravar();
      const p = await pedir('PUT', '/progresso', { versao: eu.versao, envio: eu.pendente.envio, dados: JSON.stringify(envio) }, eu.chave);
      if (g !== eu) return;
      if (p.status === 200) { eu.base = envio; eu.versao = p.corpo.versao; eu.pendente = null; gravar(); ultima = Date.now(); avisar('ok', ''); return; }
      if (p.status !== 409) { if (p.status === 404) continue; throw new Error('servidor ' + p.status); }
      eu.pendente = null; gravar(); // outro aparelho gravou no meio: busca, junta e tenta de novo
    }
    denovo = true; await new Promise((ok) => setTimeout(ok, 1500));
  }

  const frase = (s) => (s === 429 ? 'Muitas tentativas seguidas. Espere uns minutos.' : s === 404 ? 'Esse código não vale mais. Peça outro no aparelho onde você já joga.' : 'Não consegui falar com o servidor. Confira a internet e tente de novo.');
  async function tentar(f) { try { return await f(); } catch (e) { if (e.amigavel) throw e; const x = new Error(frase(0)); x.amigavel = true; throw x; } }
  const falhar = (s) => { const x = new Error(frase(s)); x.amigavel = true; throw x; };

  // Primeiro aparelho: cria o lugar na internet.
  const criar = () => tentar(async () => {
    const dados = paraEnviar(jogo.estado());
    const r = await pedir('POST', '/conta', { dados: JSON.stringify(dados) }); if (r.status !== 201) falhar(r.status);
    g = { chave: r.corpo.chave, versao: 1, base: dados, pendente: null }; gravar(); ultima = Date.now(); avisar('ok', ''); ligarRelogio();
  });
  const codigo = () => tentar(async () => { const r = await pedir('POST', '/codigo', {}, g.chave); if (r.status !== 201) falhar(r.status === 404 ? 0 : r.status); return r.corpo; });
  // Aparelho novo. Sem progresso aqui: devolve o que está na internet. Com progresso: junta os dois.
  const entrar = (cod) => tentar(async () => {
    const r = await pedir('POST', '/ligar', { codigo: cod }); if (r.status !== 200) falhar(r.status);
    const nova = { chave: r.corpo.chave, versao: 0, base: null, pendente: null };
    if (jogo.estado()) { try { localStorage.setItem('carreiraDev.antesDeLigar', JSON.stringify(jogo.estado())); } catch (e) { /* sem espaço para a cópia */ } g = nova; gravar(); ligarRelogio(); await sincronizar(); return null; }
    const p = await pedir('GET', '/progresso?v=0', null, nova.chave); if (p.status !== 200) falhar(0);
    const la = JSON.parse(p.corpo.dados); nova.base = la; nova.versao = p.corpo.versao; g = nova; gravar(); ultima = Date.now(); ligarRelogio();
    return copia(la);
  });
  const desligar = () => { g = null; gravar(); clearInterval(relogio); avisar('ok', ''); };
  const apagar = () => tentar(async () => { const r = await pedir('DELETE', '/progresso', null, g.chave); if (r.status !== 200) falhar(0); desligar(); });
  // depois de importar um arquivo, o "como estava" antigo não serve mais
  const esquecerBase = () => { if (g) { g.base = null; g.versao = 0; g.pendente = null; gravar(); mudou(); } };

  let espera = null;
  // A base é regravada junto com o progresso: com duas abas abertas, os dois guardados têm de ser da mesma aba.
  function mudou() { if (!g) return; gravar(); clearTimeout(espera); espera = setTimeout(sincronizar, 2500); }
  function ligarRelogio() { clearInterval(relogio); relogio = setInterval(() => { if (document.visibilityState === 'visible') sincronizar(); }, 40000); }
  function iniciar(j) {
    jogo = j; if (!URL_SERVIDOR) return;
    window.addEventListener('storage', (e) => { if (e.key === GUARDADO && !e.newValue) g = null; }); // outra aba desligou
    document.addEventListener('visibilitychange', () => { if (g) { clearTimeout(espera); sincronizar(); } }); // ao sair manda, ao voltar busca
    window.addEventListener('online', sincronizar); window.addEventListener('focus', sincronizar);
    if (g) { ligarRelogio(); sincronizar(); }
  }
  const api = { juntar, aplicar, paraEnviar, igual, iniciar, mudou, sincronizar, criar, codigo, entrar, desligar, apagar, esquecerBase, textoEstado, ligado: () => !!g, existe: !!URL_SERVIDOR };
  if (typeof module !== 'undefined') module.exports = api; else raiz.Nuvem = api;
})(typeof window !== 'undefined' ? window : globalThis);
