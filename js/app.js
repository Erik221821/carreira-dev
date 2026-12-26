// ============================================================
//  Carreira Dev — motor do jogo
//  Tudo roda no navegador; o progresso fica salvo no próprio
//  computador (localStorage) e pode ser exportado em arquivo.
// ============================================================
(function () {
  'use strict';

  const CHAVE_SAVE = 'carreiraDev.v1';
  const NOTA_MINIMA = 7;
  const QUESTOES_PROVA = 10;
  const QUESTOES_TCC = 20;
  const INTERVALOS_REVISAO = [1, 2, 4, 8, 16, 32]; // dias, por caixa (repetição espaçada)

  const CARGOS = [
    { titulo: 'Calouro(a)', emoji: '🎒', salario: 0, texto: 'Primeiro semestre da faculdade. Ainda sem emprego na área.' },
    { titulo: 'Estagiário(a)', emoji: '🧑‍🎓', salario: 1400, texto: 'Estágio na Nuvem Azul Software. Aprende observando e fazendo tarefas pequenas.' },
    { titulo: 'Trainee', emoji: '🌱', salario: 2800, texto: 'Já entrega tarefas sozinho(a), com acompanhamento.' },
    { titulo: 'Dev Júnior', emoji: '💻', salario: 4200, texto: 'Resolve tarefas do dia a dia e corrige bugs com pouca ajuda.' },
    { titulo: 'Dev Pleno', emoji: '🚀', salario: 7500, texto: 'Autonomia para funcionalidades inteiras. Ajuda os mais novos.' },
    { titulo: 'Dev Sênior', emoji: '🧠', salario: 12000, texto: 'Decide soluções técnicas, revisa código e prevê problemas.' },
    { titulo: 'Tech Lead', emoji: '👑', salario: 16000, texto: 'Lidera o time técnico, define arquitetura e forma pessoas.' }
  ];

  const C = window.CONTEUDO || { disciplinas: [], missoes: [] };
  C.disciplinas.sort((a, b) => a.semestre - b.semestre);
  const DISC = {};
  C.disciplinas.forEach((d) => {
    d.aulas = d.aulas || []; d.questoes = d.questoes || []; d.desafios = d.desafios || []; d.flashcards = d.flashcards || []; d.praticas = d.praticas || [];
    DISC[d.id] = d;
  });
  // Disciplinas obrigatórias (contam para a carreira) x eletivas (Trilha de Linguagens).
  const OBRIGATORIAS = C.disciplinas.filter((d) => !d.eletiva);
  const ELETIVAS = C.disciplinas.filter((d) => d.eletiva);
  const SEMESTRES = [1, 2, 3, 4, 5, 6].map((n) => ({ n, disciplinas: OBRIGATORIAS.filter((d) => d.semestre === n) }));
  const MISSOES = (C.missoes || []).slice().sort((a, b) => a.semestreMinimo - b.semestreMinimo);

  // ------------------------------------------------------------
  //  Utilidades
  // ------------------------------------------------------------
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hoje = (d) => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const somarDias = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return hoje(d); };
  const embaralhar = (l) => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const fmtNota = (n) => (n == null ? '—' : n.toFixed(1).replace('.', ','));
  const fmtNum = (n) => Number(n || 0).toLocaleString('pt-BR');
  const fmtReal = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  const fmtData = (iso) => { if (!iso) return ''; const [a, m, d] = iso.slice(0, 10).split('-'); return d + '/' + m + '/' + a; };
  const LETRAS = 'ABCDEFGH';
  // Deixa passar só as tags de formatação; qualquer outro <algo> (ex.: <int>, <T>) aparece como texto.
  const TAGS_OK = new Set('p strong b em i code pre ul ol li br table tr td th thead tbody h3 h4 span div a small kbd sup sub hr blockquote u mark s'.split(' '));
  const seguro = (t) => String(t == null ? '' : t).replace(/<(\/?)([a-zA-Z][\w.-]*)([^<>]*)>/g, (m, b, tag) => (TAGS_OK.has(tag.toLowerCase()) ? m : esc(m)));
  const primeiroNome = () => esc((E.nome || '').split(' ')[0]);

  // Ícones do menu (traço simples, seguem a cor do texto).
  const DESENHOS = {
    painel: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', grade: 'M2 9l10-5 10 5-10 5zM6 11.5V17q6 4 12 0v-5.500', linguagens: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3q-8 9 0 18M12 3q8 9 0 18',
    lab: 'M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14', missoes: 'M3 8h18v12H3zM9 8V5h6v3M3 13h18', revisao: 'M4 7h12v14H4zM8 7V3h12v14h-4', simulado: 'M3 5h18v12h-9l-5 4v-4H3zM8 11h8',
    tcc: 'M6 3h9l4 4v14H6zM9 12h7M9 16h7M15 3v4h4', boletim: 'M4 20V10M10 20V4M16 20v-7M21 20H3', conquistas: 'M7 4h10v6a5 5 0 01-10 0zM7 6H3q0 5 4 5M17 6h4q0 5-4 5M12 15v5M8 20h8',
    menu: 'M4 7h16M4 12h16M4 17h16', mensagens: 'M3 6h18v13H3zM3 7l9 7 9-7', config: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5', busca: 'M10.500 4a6.500 6.500 0 100 13 6.500 6.500 0 000-13zM15.500 15.500L21 21',
    lua: 'M20 14A8.500 8.500 0 0110 4a8.500 8.500 0 1010 10z', sol: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5',
    som: 'M4 9v6h4l5 4V5L8 9zM16.500 9q2.500 3 0 6', mudo: 'M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6', relogio: 'M12 5a8 8 0 100 16 8 8 0 000-16zM12 9v4l3 2M9 2h6'
  };
  const icone = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${DESENHOS[n]}"/></svg>`;

  // ------------------------------------------------------------
  //  Estado salvo
  // ------------------------------------------------------------
  const APP = window.appDesktop || null; // só existe no aplicativo do Windows
  let E = carregar();
  function carregar() {
    try { const t = localStorage.getItem(CHAVE_SAVE); if (t) return migrar(JSON.parse(t)); } catch (e) { /* tenta o arquivo do aplicativo */ }
    try { const t = APP && APP.ler(); return t ? migrar(JSON.parse(t)) : null; } catch (e) { return null; }
  }
  // Tema, tamanho da letra e som valem para a página inteira.
  function aplicarAparencia() {
    const c = E ? E.config : { tema: 'noite', letra: 'normal', som: true };
    document.documentElement.dataset.tema = c.tema;
    document.documentElement.dataset.letra = c.letra;
    Efeitos.ligarSom(c.som);
    Celular.corDoSistema(c.tema);
  }
  function migrar(s) {
    const base = novoEstado(s.nome || 'Dev', s.metaDiaria || 100);
    for (const k in base) if (s[k] === undefined) s[k] = base[k];
    for (const k in base.config) if (s.config[k] === undefined) s.config[k] = base.config[k];
    for (const k in base.contadores) if (s.contadores[k] === undefined) s.contadores[k] = base.contadores[k];
    return s;
  }
  function novoEstado(nome, meta) {
    return {
      versao: 1, nome, metaDiaria: meta, criadoEm: new Date().toISOString(), xp: 0,
      aulas: {}, questoes: {}, exercicios: {}, desafios: {}, praticas: {}, provas: {}, missoes: {}, cartoes: {},
      dias: {}, conquistas: {}, mensagens: [], cargoVisto: 0, tcc: null, simulados: [], lab: null, labs: {}, labLing: 'js',
      contadores: { cartoesRevisados: 0, labExecucoes: 0, checksCertos: 0, focos: 0, linguasRodadas: {} },
      config: { modoLivre: false, tema: 'noite', letra: 'normal', som: true }
    };
  }
  let timerSalvar = null;
  let salvarPendente = false;
  function salvar(agora) {
    clearTimeout(timerSalvar);
    salvarPendente = true;
    const f = () => {
      salvarPendente = false;
      if (!E) return;
      const texto = JSON.stringify(E);
      try { localStorage.setItem(CHAVE_SAVE, texto); } catch (e) { if (!APP) aviso('Não consegui salvar o progresso neste navegador.', 'erro'); }
      if (APP) APP.guardar(texto);
      Nuvem.mudou();
    };
    if (agora) f(); else timerSalvar = setTimeout(f, 300);
  }

  // ------------------------------------------------------------
  //  Regras do jogo (progresso, cargos, bloqueios)
  // ------------------------------------------------------------
  const aulasFeitas = (d) => d.aulas.filter((a) => E.aulas[a.id]).length;
  const desafiosFeitos = (d) => d.desafios.filter((x) => E.desafios[x.id] && E.desafios[x.id].concluido).length;
  const praticasFeitas = (d) => d.praticas.filter((x) => E.praticas[x.id] && E.praticas[x.id].concluida).length;
  const notaDisc = (d) => (E.provas[d.id] ? E.provas[d.id].melhor : null);
  const discAprovada = (d) => notaDisc(d) != null && notaDisc(d) >= NOTA_MINIMA;
  const semestreConcluido = (s) => s.disciplinas.length > 0 && s.disciplinas.every(discAprovada);
  function cargoIdx() {
    let n = 0;
    // cargoVisto: quem já foi promovido não perde o cargo quando uma matéria muda de semestre
    for (const s of SEMESTRES) { if (semestreConcluido(s) || E.cargoVisto >= s.n) n++; else break; }
    return n;
  }
  const semestreAtual = () => Math.min(cargoIdx() + 1, 6);
  const discLiberada = (d) => E.config.modoLivre || d.semestre <= semestreAtual() || aulasFeitas(d) > 0 || !!E.provas[d.id]; // o que já foi começado continua aberto
  const provaLiberada = (d) => E.config.modoLivre || aulasFeitas(d) === d.aulas.length;
  const missaoLiberada = (m) => E.config.modoLivre || m.semestreMinimo <= semestreAtual();
  const tccLiberado = () => E.config.modoLivre || cargoIdx() >= 6;
  function situacao(d) {
    if (!discLiberada(d)) return { cls: '', txt: d.eletiva ? '🔒 No ' + d.semestre + 'º semestre' : '🔒 Bloqueada' };
    if (discAprovada(d)) return { cls: 'verde', txt: '✔ Aprovado(a)' };
    if (E.provas[d.id] && E.provas[d.id].tentativas > 0) return { cls: 'vermelha', txt: '✖ Reprovado(a) — refaça' };
    if (aulasFeitas(d) > 0) return { cls: 'amarela', txt: 'Cursando' };
    return { cls: 'azul', txt: 'Não iniciada' };
  }
  function cr() {
    const notas = C.disciplinas.map(notaDisc).filter((n) => n != null);
    return notas.length ? notas.reduce((a, b) => a + b, 0) / notas.length : null;
  }
  const limiarNivel = (n) => 50 * (n - 1) * n; // nível 2 = 100 XP, 3 = 300, 4 = 600...
  function nivel(xp) { let n = 1; while (xp >= limiarNivel(n + 1)) n++; return n; }
  function sequenciaDias() {
    let n = 0; let d = new Date();
    if (!(E.dias[hoje(d)] > 0)) d.setDate(d.getDate() - 1);
    while (E.dias[hoje(d)] > 0) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  const xpHoje = () => E.dias[hoje()] || 0;

  function ganharXP(qtd, motivo) {
    qtd = Math.round(qtd);
    if (qtd <= 0) return;
    const antes = nivel(E.xp);
    E.xp += qtd;
    E.dias[hoje()] = (E.dias[hoje()] || 0) + qtd;
    aviso('+' + qtd + ' XP' + (motivo ? ' · ' + motivo : ''), 'xp');
    if (nivel(E.xp) > antes) aviso('⭐ Subiu para o nível ' + nivel(E.xp) + '!', 'xp');
    if (nivel(E.xp) > antes) Efeitos.som('nivel');
    salvar();
  }

  // ------------------------------------------------------------
  //  Mensagens da história (caixa de entrada)
  // ------------------------------------------------------------
  const HISTORIA = {
    boasVindas: () => ({
      de: 'Coordenação do Curso', assunto: 'Bem-vindo(a) ao curso de Desenvolvimento de Software!',
      html: `<p>Olá, ${primeiroNome()}! Sua matrícula foi confirmada. 🎉</p>
      <p><strong>Como o curso funciona:</strong></p>
      <ol>
        <li><strong>Aulas</strong> — leia com calma, rode os exemplos de código e responda as perguntinhas do meio.</li>
        <li><strong>Exercícios</strong> — treine sem medo: errar aqui não tira nota, e cada erro vem explicado.</li>
        <li><strong>Desafios de código</strong> — você escreve um programa de verdade e o jogo testa se funciona.</li>
        <li><strong>Revisão</strong> — cartões de memória que voltam nos dias certos para você não esquecer.</li>
        <li><strong>Prova</strong> — 10 questões, nota de 0 a 10. Precisa de <strong>${NOTA_MINIMA},0</strong> para passar. Pode refazer; vale a maior nota.</li>
      </ol>
      <p>Passando em todas as disciplinas de um semestre, você <strong>sobe de cargo</strong> na sua carreira. O caminho vai de Calouro(a) até Tech Lead, e no fim tem o <strong>TCC</strong> para se formar.</p>
      <p>Dica de quem já passou por isso: estude um pouco todo dia. 30 minutos diários valem mais que 5 horas no domingo.</p>`
    }),
    cargo1: () => ({ de: 'RH · Nuvem Azul Software', assunto: 'Você foi aprovado(a) no nosso estágio!', html: `<p>Oi, ${primeiroNome()}! Gostamos muito do seu desempenho no primeiro semestre. Você começa como <strong>Estagiário(a)</strong> no time de produto, com a Carla Mendes (Tech Lead) como sua gestora.</p><p>Na aba <strong>Missões</strong> vão aparecer situações reais do dia a dia. Use o que aprendeu na faculdade para decidir o que fazer.</p>` }),
    cargo2: () => ({ de: 'Carla Mendes · Tech Lead', assunto: 'Promoção para Trainee', html: `<p>${primeiroNome()}, você evoluiu rápido! Agora você é <strong>Trainee</strong>. Vai pegar tarefas sozinho(a) — e lembre: pedir ajuda depois de tentar é sinal de maturidade, não de fraqueza.</p>` }),
    cargo3: () => ({ de: 'Carla Mendes · Tech Lead', assunto: 'Bem-vindo(a) ao time como Dev Júnior', html: `<p>Efetivado(a)! Agora você é <strong>Dev Júnior</strong>. Vai mexer com banco de dados, APIs e bugs de verdade. Escreva commits claros e não tenha medo do code review: ele é onde mais se aprende.</p>` }),
    cargo4: () => ({ de: 'Carla Mendes · Tech Lead', assunto: 'Promoção para Dev Pleno 🚀', html: `<p>Você agora é <strong>Dev Pleno</strong>. Esperamos autonomia em funcionalidades inteiras, testes e boas conversas com o time de produto. E começa a ajudar os estagiários.</p>` }),
    cargo5: () => ({ de: 'Diretoria de Tecnologia', assunto: 'Promoção para Dev Sênior', html: `<p>Parabéns! Como <strong>Dev Sênior</strong> você responde por segurança, qualidade e decisões técnicas. Pensar no usuário e no negócio é tão importante quanto o código.</p>` }),
    cargo6: () => ({ de: 'Diretoria de Tecnologia', assunto: 'Você é o(a) novo(a) Tech Lead 👑', html: `<p>Você chegou a <strong>Tech Lead</strong>. Falta só uma coisa: o <strong>TCC</strong> da faculdade, a prova final que junta tudo o que você estudou. Ele já está liberado no menu.</p>` }),
    formatura: () => ({ de: 'Coordenação do Curso', assunto: '🎓 Você está formado(a)!', html: `<p>${primeiroNome()}, você concluiu todas as disciplinas e foi aprovado(a) no TCC. Parabéns pela dedicação!</p><p>Agora o estudo continua no mundo real: projetos próprios, documentação, comunidade e curiosidade. Você pode continuar usando o jogo para revisar e treinar a qualquer momento.</p>` }),
    reprovou: () => ({ de: 'Prof. Ricardo Alves', assunto: 'Sobre a sua prova', html: `<p>Oi, ${primeiroNome()}. Não passar numa prova acontece com todo mundo — inclusive com quem hoje é sênior. O que importa é o que você faz depois.</p><p>Sugestão: veja na correção quais questões errou, faça mais uma rodada de <strong>Exercícios</strong> e use <strong>Revisão → Revisar meus erros</strong>. Depois tente de novo. Vale a maior nota.</p>` })
  };
  function enviarMensagem(id) {
    if (E.mensagens.some((m) => m.id === id) || !HISTORIA[id]) return;
    const m = HISTORIA[id]();
    E.mensagens.unshift({ id, de: m.de, assunto: m.assunto, html: m.html, data: new Date().toISOString(), lida: false });
    salvar();
  }

  // ------------------------------------------------------------
  //  Conquistas
  // ------------------------------------------------------------
  const desafiosTotais = () => Object.values(E.desafios).filter((x) => x.concluido).length;
  const CONQUISTAS = [
    { id: 'hello', emoji: '👋', titulo: 'Hello, World!', desc: 'Conclua sua primeira aula.', teste: () => Object.keys(E.aulas).length >= 1 },
    { id: 'curioso', emoji: '📚', titulo: 'Rato de biblioteca', desc: 'Conclua 20 aulas.', teste: () => Object.keys(E.aulas).length >= 20 },
    { id: 'primeiro-codigo', emoji: '⌨️', titulo: 'Meu primeiro programa', desc: 'Resolva seu primeiro desafio de código.', teste: () => desafiosTotais() >= 1 },
    { id: 'resolvedor', emoji: '🧩', titulo: 'Resolvedor(a) de problemas', desc: 'Resolva 10 desafios de código.', teste: () => desafiosTotais() >= 10 },
    { id: 'sem-cola', emoji: '🙅', titulo: 'Sem cola', desc: 'Resolva 5 desafios sem olhar a solução.', teste: () => Object.values(E.desafios).filter((x) => x.concluido && !x.viuSolucaoAntes).length >= 5 },
    { id: 'aprovado', emoji: '✅', titulo: 'Aprovado(a)!', desc: 'Passe na sua primeira prova.', teste: () => C.disciplinas.some(discAprovada) },
    { id: 'nota10', emoji: '💯', titulo: 'Nota máxima', desc: 'Tire 10 em uma prova.', teste: () => Object.values(E.provas).some((p) => p.melhor === 10) },
    { id: 'volta', emoji: '🔁', titulo: 'Volta por cima', desc: 'Passe numa prova depois de ter reprovado nela.', teste: () => Object.values(E.provas).some((p) => p.melhor >= NOTA_MINIMA && p.historico.some((h) => h.nota < NOTA_MINIMA)) },
    { id: 'estagio', emoji: '🧑‍🎓', titulo: 'Contratado(a)!', desc: 'Conclua o 1º semestre e vire estagiário(a).', teste: () => cargoIdx() >= 1 },
    { id: 'junior', emoji: '💻', titulo: 'Dev Júnior', desc: 'Chegue ao cargo de Dev Júnior.', teste: () => cargoIdx() >= 3 },
    { id: 'pleno', emoji: '🚀', titulo: 'Dev Pleno', desc: 'Chegue ao cargo de Dev Pleno.', teste: () => cargoIdx() >= 4 },
    { id: 'senior', emoji: '🧠', titulo: 'Dev Sênior', desc: 'Chegue ao cargo de Dev Sênior.', teste: () => cargoIdx() >= 5 },
    { id: 'lead', emoji: '👑', titulo: 'Tech Lead', desc: 'Chegue ao topo da carreira.', teste: () => cargoIdx() >= 6 },
    { id: 'formado', emoji: '🎓', titulo: 'Formado(a)', desc: 'Seja aprovado(a) no TCC.', teste: () => E.tcc && E.tcc.melhor >= NOTA_MINIMA },
    { id: 'missoes5', emoji: '💼', titulo: 'Pronto(a) pro trabalho', desc: 'Conclua 5 missões no trabalho.', teste: () => Object.keys(E.missoes).length >= 5 },
    { id: 'missoes-todas', emoji: '🏢', titulo: 'Funcionário(a) do ano', desc: 'Conclua todas as missões no trabalho.', teste: () => MISSOES.length > 0 && Object.keys(E.missoes).length >= MISSOES.length },
    { id: 'memoria', emoji: '🐘', titulo: 'Memória de elefante', desc: 'Revise 100 cartões de memória.', teste: () => E.contadores.cartoesRevisados >= 100 },
    { id: 'cientista', emoji: '🧪', titulo: 'Cientista', desc: 'Rode 10 programas no Laboratório.', teste: () => E.contadores.labExecucoes >= 10 },
    { id: 'seq3', emoji: '🔥', titulo: 'Esquentando', desc: 'Estude 3 dias seguidos.', teste: () => sequenciaDias() >= 3 },
    { id: 'seq7', emoji: '🔥', titulo: 'Semana perfeita', desc: 'Estude 7 dias seguidos.', teste: () => sequenciaDias() >= 7 },
    { id: 'seq30', emoji: '🌋', titulo: 'Hábito formado', desc: 'Estude 30 dias seguidos.', teste: () => sequenciaDias() >= 30 },
    { id: 'entrevista', emoji: '🤝', titulo: 'Entrevista aprovada', desc: 'Tire 7 ou mais num simulado de entrevista.', teste: () => E.simulados.some((s) => s.nota >= NOTA_MINIMA) },
    { id: 'poliglota', emoji: '🗣️', titulo: 'Poliglota', desc: 'Seja aprovado(a) em 3 linguagens da Trilha de Linguagens.', teste: () => ELETIVAS.filter(discAprovada).length >= 3 },
    { id: 'poliglota-mestre', emoji: '🌍', titulo: 'Mestre das linguagens', desc: 'Seja aprovado(a) em todas as linguagens da trilha.', teste: () => ELETIVAS.length > 0 && ELETIVAS.every(discAprovada) },
    { id: 'lacunas', emoji: '✍️', titulo: 'Completou o código', desc: 'Resolva 10 práticas de completar código.', teste: () => Object.values(E.praticas).filter((p) => p.concluida).length >= 10 },
    { id: 'cientista-poli', emoji: '🔬', titulo: 'Laboratório completo', desc: 'Rode código nas 4 linguagens do Laboratório.', teste: () => Object.keys(E.contadores.linguasRodadas).length >= 4 },
    { id: 'foco', emoji: '⏳', titulo: 'Foco total', desc: 'Complete 5 blocos de foco de 25 minutos.', teste: () => E.contadores.focos >= 5 },
    { id: 'xp5000', emoji: '⭐', titulo: 'Dedicação', desc: 'Junte 5.000 XP.', teste: () => E.xp >= 5000 }
  ];
  function checarConquistas() {
    for (const c of CONQUISTAS) {
      if (!E.conquistas[c.id] && c.teste()) {
        E.conquistas[c.id] = new Date().toISOString();
        aviso(c.emoji + ' Conquista: ' + c.titulo, 'xp');
      }
    }
  }
  // Depois de qualquer avanço: confere promoção e conquistas.
  function aposProgresso() {
    const atual = cargoIdx();
    if (atual > E.cargoVisto) {
      for (let i = E.cargoVisto + 1; i <= atual; i++) enviarMensagem('cargo' + i);
      E.cargoVisto = atual;
      const c = CARGOS[atual];
      Efeitos.som('festa'); Efeitos.confete();
      abrirModal(`<div class="janela festa"><div class="grande-emoji">${c.emoji}</div>
        <h2>Promoção! Agora você é ${c.titulo}</h2>
        <p>${c.texto}</p>
        <p class="mudo">Salário no jogo: <strong>${fmtReal(c.salario)}</strong></p>
        ${atual < 6 ? `<p>O <strong>${atual + 1}º semestre</strong> foi liberado em Matérias.</p>` : '<p>O <strong>TCC</strong> foi liberado!</p>'}
        <div class="linha" style="justify-content:center"><a class="btn primario" href="#/mensagens" data-acao="fechar-modal">Ler mensagem</a><button class="btn" data-acao="fechar-modal">Continuar</button></div></div>`);
    }
    checarConquistas();
    salvar();
  }

  // ------------------------------------------------------------
  //  Avisos e janelas
  // ------------------------------------------------------------
  function aviso(texto, tipo) {
    const el = document.createElement('div');
    el.className = 'aviso-flutuante ' + (tipo || '');
    el.textContent = texto;
    const caixa = $('#avisos');
    while (caixa.children.length >= 4) caixa.firstChild.remove(); // no máximo 4 avisos na tela
    caixa.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }
  function abrirModal(html) { const m = $('#modal'); m.innerHTML = html; m.classList.remove('escondido'); const b = $('.btn', m); if (b) b.focus(); }
  function fecharModal() { const m = $('#modal'); m.classList.add('escondido'); m.innerHTML = ''; }

  // ------------------------------------------------------------
  //  Realce de código (cores)
  // ------------------------------------------------------------
  const RE_JS = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\b(\d+(?:\.\d+)?)\b|\b(const|let|var|function|return|if|else|for|while|do|of|in|new|class|extends|super|this|true|false|null|undefined|async|await|try|catch|finally|throw|switch|case|break|continue|default|typeof|instanceof|import|export|from|static|get|set)\b/g;
  const RE_SQL = /(--[^\n]*)|('(?:''|[^'])*')|\b(\d+(?:\.\d+)?)\b|\b(SELECT|FROM|WHERE|AND|OR|NOT|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|PRIMARY|KEY|FOREIGN|REFERENCES|JOIN|INNER|LEFT|RIGHT|ON|GROUP|BY|ORDER|ASC|DESC|LIMIT|HAVING|COUNT|SUM|AVG|MIN|MAX|AS|NULL|INT|INTEGER|VARCHAR|TEXT|DATE|DECIMAL|BOOLEAN|INDEX|BEGIN|COMMIT|ROLLBACK|DISTINCT|LIKE|IN|IS|DROP|ALTER|ADD|UNIQUE|DEFAULT|SERIAL|TRANSACTION)\b/gi;
  // Palavras-chave das outras linguagens (Python, Java, C, C#, Go, Rust, Kotlin, Swift, PHP, Ruby, Dart, Bash...).
  const KW_GERAL = 'def|elif|lambda|None|True|False|import|from|pass|print|println|and|or|not|is|with|as|yield|public|private|protected|static|void|int|float|double|char|bool|boolean|string|String|long|short|byte|struct|enum|interface|implements|package|func|fn|mut|impl|trait|match|use|pub|val|var|let|const|fun|when|data|object|guard|nil|null|self|Self|echo|end|do|then|fi|done|esac|elif|elsif|unless|module|require|include|namespace|using|template|typename|auto|new|delete|return|if|else|for|while|switch|case|break|continue|class|extends|super|this|try|catch|except|finally|raise|throw|throws|final|async|await|override|virtual|go|chan|defer|range|type|in|of|true|false|sizeof|unsigned|extern|typedef|foreach|function|abstract|readonly|internal|sealed|where|select|loop|crate|dynamic|required|late|global|local|export|unsafe|some|any|inout|dyn|ref|out|params|base|lock|event|delegate|operator|friend|constexpr|nullptr|std|cout|cin|endl|printf|scanf|malloc|free';
  const criarReGeral = (hash) => new RegExp(String.raw`(` + (hash ? String.raw`#[^\n]*|` : '') + String.raw`\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|` + '`' + String.raw`(?:\\.|[^` + '`' + String.raw`\\])*` + '`' + String.raw`)|\b(\d+(?:\.\d+)?)\b|\b(` + KW_GERAL + String.raw`)\b`, 'g');
  const RE_HTML = /(<!--[\s\S]*?-->)|("[^"\n]*"|'[^'\n]*')|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:px|rem|em|%|vh|vw)?\b)|(<\/?[a-zA-Z!][\w-]*|\/?>)/g;
  const RE_CSS = /(\/\*[\s\S]*?\*\/)|("[^"\n]*"|'[^'\n]*')|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s)?)|([\w-]+(?=\s*:)|@[\w-]+)/g;
  const RE_GERAL = criarReGeral(false);
  const RE_GERAL_HASH = criarReGeral(true);
  function realcar(codigo, legenda) {
    let re = null;
    const l = (legenda || 'JavaScript').toLowerCase();
    if (/^html/.test(l)) re = RE_HTML;
    else if (/^css/.test(l)) re = RE_CSS;
    else if (/sql/.test(l)) re = RE_SQL;
    else if (/javascript|node|jest|js|express/.test(l)) re = RE_JS;
    else if (/sa[ií]da|html|css|terminal|pseudo|json|http|documenta|resultado/.test(l)) re = null;
    else if (/python|ruby|bash|shell|^r$|dockerfile|yaml|perl|elixir/.test(l)) re = RE_GERAL_HASH;
    else re = RE_GERAL;
    if (!re) return esc(codigo);
    re.lastIndex = 0;
    let out = ''; let ult = 0; let m;
    while ((m = re.exec(codigo))) {
      out += esc(codigo.slice(ult, m.index));
      const cls = m[1] ? 'c-com' : m[2] ? 'c-str' : m[3] ? 'c-num' : 'c-kw';
      out += '<span class="' + cls + '">' + esc(m[0]) + '</span>';
      ult = re.lastIndex;
    }
    return out + esc(codigo.slice(ult));
  }

  // ------------------------------------------------------------
  //  Questões (embaralha alternativas para não decorar a letra)
  // ------------------------------------------------------------
  function prepararQuestao(q, extra) {
    const fixa = q.opcoes.some((o) => /anteriores|nenhuma das|todas as|ambas/i.test(o));
    const ordem = fixa ? q.opcoes.map((_, i) => i) : embaralhar(q.opcoes.map((_, i) => i));
    return Object.assign({ pergunta: q.pergunta, opcoes: ordem.map((i) => q.opcoes[i]), correta: ordem.indexOf(q.correta), explicacao: q.explicacao, dificuldade: q.dificuldade || 2 }, extra || {});
  }
  function htmlQuestao(q, escolha, mostrar, acao, numero) {
    return `<div class="pergunta">
      <div class="enunciado">${numero ? `<span class="mudo">${numero}</span> ` : ''}${seguro(q.pergunta)}</div>
      <div class="opcoes">${q.opcoes.map((o, i) => {
        let cls = '';
        if (mostrar) { if (i === q.correta) cls = 'certa'; else if (i === escolha) cls = 'errada'; }
        else if (i === escolha) cls = 'marcada';
        return `<button class="opcao ${cls}" data-acao="${acao}" data-i="${i}" ${mostrar ? 'disabled' : ''}><span class="letra">${LETRAS[i]}</span><span>${seguro(o)}</span></button>`;
      }).join('')}</div>
      ${mostrar ? `<div class="explicacao ${escolha === q.correta ? 'ok' : 'nao'}"><strong>${escolha === q.correta ? '✔ Correto!' : '✖ Não foi dessa vez.'}</strong> ${seguro(q.explicacao)}</div>` : ''}
    </div>`;
  }
  const chaveQ = (d, i) => d.id + ':' + i;
  function registrarResposta(chave, acertou) {
    const r = E.questoes[chave] || (E.questoes[chave] = { a: 0, e: 0 });
    if (acertou) r.a++; else r.e++;
  }
  // Escolhe questões priorizando: nunca vistas > erradas > o resto.
  function escolherQuestoes(lista, qtd) {
    const peso = (x) => { const r = E.questoes[x.chave]; if (!r) return 0; if (r.e > r.a) return 1; return 2; };
    return embaralhar(lista).sort((a, b) => peso(a) - peso(b)).slice(0, qtd);
  }
  function questoesDe(d) { return d.questoes.map((q, i) => ({ q, chave: chaveQ(d, i), disc: d.id })); }
  // Prova: mistura de dificuldades (4 fáceis, 4 médias, 2 difíceis, quando houver).
  function montarProva(lista, qtd) {
    const por = { 1: [], 2: [], 3: [] };
    embaralhar(lista).forEach((x) => por[x.q.dificuldade || 2].push(x));
    const alvo = { 1: Math.round(qtd * 0.4), 2: Math.round(qtd * 0.4), 3: qtd - 2 * Math.round(qtd * 0.4) };
    let sel = [];
    for (const k of [1, 2, 3]) sel = sel.concat(por[k].splice(0, alvo[k]));
    const resto = embaralhar(por[1].concat(por[2], por[3]));
    while (sel.length < qtd && resto.length) sel.push(resto.shift());
    return embaralhar(sel).map((x) => prepararQuestao(x.q, { chave: x.chave, disc: x.disc }));
  }

  // ------------------------------------------------------------
  //  Rotas (cada tela tem um endereço #/...)
  // ------------------------------------------------------------
  let foco = null; // bloco de foco em andamento
  let sessao = null; // dados temporários da tela atual (prova em andamento, etc.)
  const rota = () => (location.hash.replace(/^#\/?/, '') || 'painel').split('/').map(decodeURIComponent);
  const ir = (h) => { location.hash = h; };

  function paginaAtual() {
    const r = rota();
    const [p, a, b, c] = r;
    switch (p) {
      case 'painel': return pgPainel();
      case 'grade': return pgGrade();
      case 'linguagens': return pgLinguagens();
      case 'd': {
        const d = DISC[a];
        if (!d) return pgNaoEncontrada();
        if (!discLiberada(d)) return pgBloqueada(d);
        if (b === 'aula') return pgAula(d, c);
        if (b === 'desafio') return pgDesafio(d, c);
        if (b === 'pratica') return pgPratica(d, c);
        if (b === 'exercicios') return pgExercicios(d);
        if (b === 'prova') return pgProva(d);
        return pgDisciplina(d, b || 'aulas');
      }
      case 'missoes': return pgMissoes();
      case 'missao': return pgMissao(a);
      case 'revisao': return pgRevisao(a);
      case 'erros': return pgErros();
      case 'simulado': return pgSimulado();
      case 'tcc': return pgTCC();
      case 'diploma': return pgDiploma();
      case 'lab': return pgLab(a);
      case 'boletim': return pgBoletim();
      case 'conquistas': return pgConquistas();
      case 'mensagens': return pgMensagens();
      case 'config': return pgConfig();
      default: return pgNaoEncontrada();
    }
  }

  function render() {
    const app = $('#app');
    aplicarAparencia();
    if (!E) { app.innerHTML = telaAbertura(); ligarAbertura(); return; }
    const pg = paginaAtual();
    const menu = $('.lateral'); const rolagem = menu ? [menu.scrollTop, menu.scrollLeft] : null;
    app.innerHTML = casca(pg);
    if (rolagem) { $('.lateral').scrollTop = rolagem[0]; $('.lateral').scrollLeft = rolagem[1]; }
    ligarEditores();
    const aba = $('.aba.ativa'); if (aba) aba.parentElement.scrollLeft = aba.offsetLeft - aba.parentElement.offsetLeft - 40; // no celular, a aba atual fica à vista
    if (pg.depois) pg.depois();
  }
  // Re-desenha só a área de conteúdo (mantém a rolagem).
  function redesenhar() {
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
  }

  function casca(pg) {
    const r = rota()[0];
    const naoLidas = E.mensagens.filter((m) => !m.lida).length;
    const pend = cartoesPendentes().length;
    const n = nivel(E.xp);
    const pct = Math.min(100, ((E.xp - limiarNivel(n)) / (limiarNivel(n + 1) - limiarNivel(n))) * 100);
    const cargo = CARGOS[cargoIdx()];
    const discAberta = r === 'd' ? DISC[rota()[1]] : null;
    const eletivaAberta = !!(discAberta && discAberta.eletiva);
    const item = (rotaItem, nome, extra) => {
      const ativo = r === rotaItem || (rotaItem === 'grade' && r === 'd' && !eletivaAberta) || (rotaItem === 'linguagens' && eletivaAberta) || (rotaItem === 'missoes' && r === 'missao') || (rotaItem === 'revisao' && r === 'erros') || (rotaItem === 'tcc' && r === 'diploma');
      return `<a class="menu-item ${ativo ? 'ativo' : ''}" ${ativo ? 'aria-current="page"' : ''} href="#/${rotaItem}">${icone(rotaItem)}${nome}${extra ? `<span class="contador">${extra}</span>` : ''}</a>`;
    };
    const seq = sequenciaDias();
    return `<div class="layout">
      <nav class="lateral" id="menu" aria-label="Menu">
        <div class="marca"><img src="img/icone.svg" alt=""> Carreira Dev</div>
        ${item('painel', 'Início')}
        <div class="menu-grupo">Estudar</div>
        ${item('grade', 'Matérias')}
        ${item('linguagens', 'Linguagens')}
        ${item('revisao', 'Revisão', pend || '')}
        ${item('lab', 'Laboratório')}
        <div class="menu-grupo">Trabalho</div>
        ${item('missoes', 'Missões')}
        ${item('simulado', 'Entrevista')}
        ${item('mensagens', 'Mensagens', naoLidas || '')}
        <div class="menu-grupo">Você</div>
        ${item('boletim', 'Boletim')}
        ${item('conquistas', 'Conquistas')}
        ${item('tcc', 'TCC')}
        ${item('config', 'Ajustes')}
      </nav>
      <nav class="barra-celular" aria-label="Atalhos">${[['painel', 'Início'], ['grade', 'Matérias'], ['revisao', 'Revisão', pend > 99 ? '99+' : pend || ''], ['lab', 'Código']].map(([k, nome, q]) => { const at = r === k || (k === 'grade' && r === 'd') || (k === 'revisao' && r === 'erros'); return `<a href="#/${k}" class="${at ? 'ativo' : ''}">${icone(k)}${nome}${q ? `<span class="contador">${q}</span>` : ''}</a>`; }).join('')}<button data-acao="menu" aria-expanded="false" aria-controls="menu">${icone('menu')}Menu${naoLidas ? `<span class="contador">${naoLidas}</span>` : ''}</button></nav>
      <div class="principal">
        <header class="topo">
          <div class="perfil"><div class="avatar">${esc((E.nome || '?')[0].toUpperCase())}</div>
            <div><strong>${esc(E.nome)}</strong><div class="cargo">${cargo.titulo}, ${semestreAtual()}º semestre</div></div></div>
          <div class="status-topo">
            <div class="item"><span class="rotulo">Nível ${n} (${fmtNum(E.xp)} XP)</span><div class="barra-xp"><div class="progresso azul"><div style="width:${pct}%"></div></div></div></div>
            <div class="item"><span class="rotulo">Sequência</span><strong>🔥 ${seq} ${seq === 1 ? 'dia' : 'dias'}</strong></div>
            <div class="item so-largo"><span class="rotulo">Média</span><strong>${fmtNota(cr())}</strong></div>
            <div class="item so-largo"><span class="rotulo">Salário</span><strong>${fmtReal(cargo.salario)}</strong></div>
            <div class="ferramentas-topo">
              <button class="btn-icone" data-acao="buscar" title="Buscar (Ctrl+K)">${icone('busca')}<span class="so-largo">Buscar</span></button>
              <button class="btn-icone ${foco ? 'ligado' : ''}" id="btn-foco" data-acao="foco" title="Bloco de foco: 25 minutos de estudo e 5 de pausa">${icone('relogio')}<span>${textoFoco()}</span></button>
              <button class="btn-icone" data-acao="tema" title="Trocar entre claro e escuro" aria-label="Trocar entre claro e escuro">${icone(E.config.tema === 'dia' ? 'lua' : 'sol')}</button>
              <button class="btn-icone" data-acao="som" title="${E.config.som ? 'Desligar os sons' : 'Ligar os sons'}" aria-label="${E.config.som ? 'Desligar os sons' : 'Ligar os sons'}">${icone(E.config.som ? 'som' : 'mudo')}</button>
            </div>
          </div>
        </header>
        <main class="conteudo ${pg.largo ? 'largo' : ''}">${pg.html}</main>
      </div>
    </div>`;
  }

  // ------------------------------------------------------------
  //  Tela de abertura (novo jogo)
  // ------------------------------------------------------------
  function telaAbertura() {
    const c = Cena.desenhar({ cargo: 0, livros: 0, conquistas: 0, gato: true, formado: false });
    return `<div class="abertura"><div>
        <h1>Carreira Dev</h1>
        <p class="lema">Aprenda a programar do zero vivendo uma carreira. São 6 semestres de faculdade, com aulas, desafios e provas, enquanto você sobe de Calouro(a) até Tech Lead.</p>
        <div class="cena ${c.clara ? 'clara' : ''}" style="margin-top:24px">${c.svg}</div>
      </div>
      <div>${Celular.convite()}<form id="form-inicio" class="cartao">
        <h2>Fazer a matrícula</h2>
        <div class="campo"><label for="nome">Como você se chama?</label><input id="nome" maxlength="40" required placeholder="Seu nome" autocomplete="given-name"></div>
        <div class="campo"><label for="meta">Quanto tempo por dia você quer estudar?</label>
          <select id="meta"><option value="60">Leve: uns 15 minutos</option><option value="120" selected>Normal: uns 30 minutos</option><option value="250">Intenso: 1 hora ou mais</option></select></div>
        <button class="btn primario grande" type="submit">Começar minha carreira</button>
        ${Nuvem.existe ? '<p class="pequeno mudo" style="margin:18px 0 0">Já joga em outro aparelho? <button type="button" class="btn fantasma pequeno" data-acao="nuvem-entrar">Tenho um código</button></p>' : ''}
        <p class="pequeno mudo" style="margin:12px 0 0">Tem um arquivo de progresso? <label class="btn fantasma pequeno">Trazer meu progresso<input type="file" accept=".json,application/json,text/plain,application/octet-stream" id="importar-inicio" hidden></label></p>
      </form></div></div>`;
  }
  function ligarAbertura() {
    $('#form-inicio').addEventListener('submit', (e) => {
      e.preventDefault();
      E = novoEstado($('#nome').value.trim() || 'Dev', Number($('#meta').value));
      enviarMensagem('boasVindas');
      salvar(true);
      ir('#/painel');
      render();
      abrirModal(`<div class="janela"><h2>Olá, ${primeiroNome()}! 👋</h2>
        <p>Você acabou de entrar na faculdade. Seu primeiro passo é a disciplina <strong>Introdução à Computação</strong>.</p>
        <p>O painel sempre mostra o <strong>próximo passo recomendado</strong>. É só seguir.</p>
        <p class="mudo pequeno">${APP ? 'Seu progresso é salvo sozinho neste computador, com cópia de segurança todo dia.' : 'Seu progresso é salvo sozinho neste navegador. De vez em quando, use Ajustes e Exportar progresso para não perder.'}</p>
        <button class="btn primario" data-acao="fechar-modal">Bora!</button></div>`);
    });
    $('#importar-inicio').addEventListener('change', importarArquivo);
  }

  // ------------------------------------------------------------
  //  Painel
  // ------------------------------------------------------------
  function proximoPasso() {
    if (C.disciplinas.length === 0) return { icone: '⚠️', titulo: 'Conteúdo não encontrado', texto: 'Os arquivos das disciplinas não carregaram.', link: '#/config', botao: 'Ver ajustes' };
    for (const d of SEMESTRES.slice(0, semestreAtual()).flatMap((s) => s.disciplinas)) {
      if (discAprovada(d)) continue;
      const proxAula = d.aulas.find((a) => !E.aulas[a.id]);
      if (proxAula) return { icone: d.icone, titulo: 'Continue: ' + proxAula.titulo, texto: d.nome + ' · aula ' + (d.aulas.indexOf(proxAula) + 1) + ' de ' + d.aulas.length + ' · uns ' + (proxAula.minutos || 10) + ' min', link: '#/d/' + d.id + '/aula/' + proxAula.id, botao: 'Ir para a aula' };
      const pendDes = d.desafios.find((x) => !(E.desafios[x.id] && E.desafios[x.id].concluido));
      const pendPra = d.praticas.find((x) => !(E.praticas[x.id] && E.praticas[x.id].concluida));
      const ex = E.exercicios[d.id];
      if (!ex || ex.respondidas < 10) return { icone: '🏋️', titulo: 'Treine antes da prova de ' + d.nome, texto: 'Faça pelo menos 2 rodadas de exercícios. Errar aqui não conta nota.', link: '#/d/' + d.id + '/exercicios', botao: 'Fazer exercícios' };
      if (pendDes) return { icone: '⌨️', titulo: 'Desafio: ' + pendDes.titulo, texto: 'Coloque a mão no código antes da prova de ' + d.nome + '.', link: '#/d/' + d.id + '/desafio/' + pendDes.id, botao: 'Resolver desafio' };
      if (pendPra) return { icone: '✍️', titulo: 'Prática: ' + pendPra.titulo, texto: 'Complete o código antes da prova de ' + d.nome + '.', link: '#/d/' + d.id + '/pratica/' + pendPra.id, botao: 'Praticar' };
      return { icone: '📝', titulo: 'Hora da prova: ' + d.nome, texto: 'Você precisa de ' + NOTA_MINIMA + ',0 para passar. Pode refazer quantas vezes quiser.', link: '#/d/' + d.id + '/prova', botao: 'Fazer a prova' };
    }
    if (cargoIdx() >= 6 && !(E.tcc && E.tcc.melhor >= NOTA_MINIMA)) return { icone: '📜', titulo: 'Seu TCC está liberado', texto: 'A prova final com tudo o que você estudou.', link: '#/tcc', botao: 'Fazer o TCC' };
    return { icone: '🎓', titulo: 'Tudo concluído!', texto: 'Continue afiado(a): revise cartões, faça missões e simulados de entrevista.', link: '#/revisao', botao: 'Revisar' };
  }
  function pgPainel() {
    const p = proximoPasso();
    const ci = cargoIdx();
    const s = SEMESTRES[semestreAtual() - 1];
    const totalAulas = C.disciplinas.reduce((t, d) => t + d.aulas.length, 0);
    const totalDes = C.disciplinas.reduce((t, d) => t + d.desafios.length, 0);
    const pctMeta = Math.min(100, Math.round((xpHoje() / E.metaDiaria) * 100));
    const missoesDisp = MISSOES.filter((m) => missaoLiberada(m) && !E.missoes[m.id]).length;
    const pend = cartoesPendentes().length;
    const erros = questoesErradas().length;
    const cena = Cena.desenhar({ cargo: ci, livros: C.disciplinas.filter(discAprovada).length, conquistas: Object.keys(E.conquistas).length, gato: sequenciaDias() >= 3, formado: !!(E.tcc && E.tcc.melhor >= NOTA_MINIMA) });
    const hora = new Date().getHours();
    const semana = [6, 5, 4, 3, 2, 1, 0].map((n) => { const dt = new Date(); dt.setDate(dt.getDate() - n); return { fez: E.dias[hoje(dt)] > 0, letra: 'DSTQQSS'[dt.getDay()], hoje: n === 0 }; });
    const falta = E.metaDiaria - xpHoje();
    return { html: `
      <div class="cena ${cena.clara ? 'clara' : ''}">${cena.svg}
        <div class="fala"><h1>${hora >= 5 && hora < 12 ? 'Bom dia' : hora >= 12 && hora < 18 ? 'Boa tarde' : 'Boa noite'}, ${primeiroNome()}!</h1>
        <p>${cena.lugar}. Cada matéria aprovada vira um livro na estante${sequenciaDias() < 3 ? ', e 3 dias seguidos de estudo trazem o gato' : ''}.</p></div></div>
      <div class="cartao proximo-cartao"><div class="proximo-passo">
        <div class="icone">${p.icone}</div>
        <div style="flex:1;min-width:200px"><h2 style="margin:0 0 3px">${esc(p.titulo)}</h2><div class="mudo">${esc(p.texto)}</div></div>
        <a class="btn primario grande" href="${p.link}">${p.botao}</a>
      </div></div>

      <div class="grade grade-3" style="margin-top:18px">
        <div class="cartao"><div class="meta-dia"><div class="anel" style="--p:${pctMeta}"><span>${pctMeta}%</span></div>
          <div><strong>Meta de hoje</strong><div class="mudo pequeno">${xpHoje()} de ${E.metaDiaria} XP</div><div class="pequeno">${falta <= 0 ? '<span class="ok">Meta batida! 🎉</span>' : xpHoje() === 0 ? 'Uma aula já dá 50 XP.' : 'Faltam ' + falta + ' XP.'}</div></div></div>
          <div class="semana">${semana.map((x) => `<span class="${x.fez ? 'fez' : ''} ${x.hoje ? 'hoje' : ''}"><i></i>${x.letra}</span>`).join('')}</div></div>
        <div class="cartao"><strong>🃏 Revisão</strong><div class="numero-grande">${pend}</div><div class="mudo pequeno">cartões para revisar hoje</div>${pend ? '<a class="btn pequeno" style="margin-top:8px" href="#/revisao">Revisar agora</a>' : ''}</div>
        <div class="cartao"><strong>💼 Missões no trabalho</strong><div class="numero-grande">${missoesDisp}</div><div class="mudo pequeno">${ci === 0 ? 'para experimentar antes do estágio' : 'esperando por você'}</div>${missoesDisp ? '<a class="btn pequeno" style="margin-top:8px" href="#/missoes">Ver missões</a>' : ''}</div>
      </div>

      <div class="cartao" style="margin-top:16px"><h3>Sua carreira</h3>
        <div class="trilha">${CARGOS.map((c, i) => `<div class="degrau ${i < ci ? 'feito' : i === ci ? 'atual' : ''}"><span class="emoji"><b>${c.emoji}</b></span><strong>${c.titulo}</strong><div class="pequeno">${i === 0 ? 'início' : 'fim do ' + i + 'º sem.'}</div></div>`).join('')}</div>
      </div>

      <div class="cartao"><div class="linha"><h3 style="margin:0">${s.n}º semestre — disciplinas</h3><span class="espaco"></span><a href="#/grade" class="pequeno">Ver todas as matérias</a></div>
        <div class="grade grade-3" style="margin-top:12px">${s.disciplinas.map(cartaoDisc).join('')}</div>
      </div>

      <div class="cartao numeros-linha" style="margin-top:16px">
        <div><div class="numero-grande">${Object.keys(E.aulas).length}<span class="mudo pequeno"> de ${totalAulas}</span></div><div class="mudo pequeno">aulas concluídas</div></div>
        <div><div class="numero-grande">${desafiosTotais()}<span class="mudo pequeno"> de ${totalDes}</span></div><div class="mudo pequeno">desafios resolvidos</div></div>
        <div><div class="numero-grande">${OBRIGATORIAS.filter(discAprovada).length}<span class="mudo pequeno"> de ${OBRIGATORIAS.length}</span></div><div class="mudo pequeno">matérias aprovadas</div></div>
        <div><div class="numero-grande">${ELETIVAS.filter(discAprovada).length}<span class="mudo pequeno"> de ${ELETIVAS.length}</span></div><div class="mudo pequeno">linguagens aprovadas</div></div>
        <div><div class="numero-grande">${erros}</div><div class="mudo pequeno">${erros ? '<a href="#/erros">erros para revisar</a>' : 'erros para revisar'}</div></div>
      </div>` };
  }
  function cartaoDisc(d, selo) {
    const st = situacao(d);
    const pct = d.aulas.length ? Math.round((aulasFeitas(d) / d.aulas.length) * 100) : 0;
    return `<a class="cartao disc ${discLiberada(d) ? '' : 'bloqueada'}" href="#/d/${d.id}">
      <div class="topo-disc"><span class="emoji">${d.icone}</span><h3>${esc(d.nome)}</h3></div>
      ${typeof selo === 'string' ? selo : ''}<p>${esc(d.resumo)}</p>
      <div class="progresso"><div style="width:${pct}%"></div></div>
      <div class="linha pequeno"><span class="mudo">${aulasFeitas(d)}/${d.aulas.length} aulas</span><span class="espaco"></span><span class="etiqueta ${st.cls}">${st.txt}</span>${notaDisc(d) != null ? `<strong>${fmtNota(notaDisc(d))}</strong>` : ''}</div>
    </a>`;
  }

  // ------------------------------------------------------------
  //  Grade curricular
  // ------------------------------------------------------------
  function pgGrade() {
    return { html: `<div class="titulo-pagina"><span class="icone">🎓</span><div><h1>Matérias</h1><p>6 semestres. Passe em todas as disciplinas de um semestre (nota ≥ ${NOTA_MINIMA}) para ser promovido(a) e liberar o próximo.</p></div></div>
      ${SEMESTRES.map((s) => {
        const ok = semestreConcluido(s);
        const lib = E.config.modoLivre || s.n <= semestreAtual();
        return `<section class="semestre"><div class="semestre-cab"><h2>${s.n}º semestre</h2>
          <span class="etiqueta ${ok ? 'verde' : lib ? 'amarela' : ''}">${ok ? '✔ Concluído' : lib ? 'Em andamento' : '🔒 Bloqueado'}</span>
          <span class="mudo pequeno">Promoção: ${CARGOS[s.n].emoji} ${CARGOS[s.n].titulo}</span></div>
          <div class="grade grade-3">${s.disciplinas.map(cartaoDisc).join('') || '<p class="mudo">Sem disciplinas carregadas.</p>'}</div></section>`;
      }).join('')}
      ${ELETIVAS.length ? `<a class="cartao destaque linha" href="#/linguagens" style="text-decoration:none;color:inherit"><span style="font-size:2rem">🌐</span><div style="flex:1"><strong>Trilha de Linguagens (eletivas)</strong><div class="mudo pequeno">${ELETIVAS.length} linguagens: ${ELETIVAS.map((d) => d.linguagem).filter((l) => l !== 'Várias').join(', ')}.</div></div><span class="btn">Ver linguagens →</span></a>` : ''}` };
  }

  // ------------------------------------------------------------
  //  Trilha de Linguagens (eletivas)
  // ------------------------------------------------------------
  const NIVEIS = [
    { n: 1, nome: '🟢 Fáceis', texto: 'Código curto e fácil de ler. Comece por aqui.' },
    { n: 2, nome: '🟡 Médias', texto: 'Mais regras, tipos e classes. Boas depois de uma ou duas fáceis.' },
    { n: 3, nome: '🔴 Difíceis', texto: 'Você cuida da memória do computador. Deixe para o fim.' }
  ];
  function pgLinguagens() {
    const proxima = ELETIVAS.find((d) => !discAprovada(d) && discLiberada(d));
    const selo = (d) => `<div class="linha pequeno">${ELETIVAS.indexOf(d) ? `<span class="etiqueta">${ELETIVAS.indexOf(d)}ª da trilha</span>` : '<span class="etiqueta">Introdução</span>'}${d === proxima ? '<span class="etiqueta amarela">👉 Faça esta agora</span>' : ''}</div>`;
    return { html: `<div class="titulo-pagina"><span class="icone">🌐</span><div><h1>Trilha de Linguagens</h1><p>Da mais fácil para a mais difícil. Siga a ordem dos números. As linguagens <strong>não travam</strong> sua promoção, mas contam na média, e novas são liberadas conforme você avança nos semestres.</p></div></div>
      ${NIVEIS.map((v) => ({ v, lista: ELETIVAS.filter((d) => d.nivel === v.n) })).filter((g) => g.lista.length).map((g) => `<section class="semestre"><div class="semestre-cab"><h2>${g.v.nome}</h2><span class="mudo">${g.v.texto}</span></div>
        <div class="grade grade-3">${g.lista.map((d) => cartaoDisc(d, selo(d))).join('')}</div></section>`).join('') || '<div class="cartao">As linguagens não carregaram.</div>'}` };
  }

  // ------------------------------------------------------------
  //  Disciplina
  // ------------------------------------------------------------
  function cabDisc(d, atual) {
    const st = situacao(d);
    const abas = [['aulas', '📖 Aulas'], ['exercicios', '🏋️ Exercícios'], ['desafios', d.praticas.length && !d.desafios.length ? '✍️ Prática' : '⌨️ Desafios'], ['flashcards', '🃏 Cartões'], ['prova', '📝 Prova']];
    return `<div class="migalha">${d.eletiva ? `<a href="#/linguagens">Linguagens</a> › ${esc(d.linguagem)}` : `<a href="#/grade">Matérias</a> › ${d.semestre}º semestre`}</div>
      <div class="titulo-pagina"><span class="icone">${d.icone}</span><div style="flex:1"><h1>${esc(d.nome)}</h1><p>${esc(d.resumo)}</p></div>
        <div class="centro"><span class="etiqueta ${st.cls}">${st.txt}</span><div class="numero-grande">${fmtNota(notaDisc(d))}</div><div class="mudo pequeno">melhor nota</div></div></div>
      <div class="abas">${abas.map(([k, t]) => `<a class="aba ${atual === k ? 'ativa' : ''}" href="#/d/${d.id}${k === 'aulas' ? '' : '/' + k}">${t}</a>`).join('')}</div>`;
  }
  const listaDesafios = (d) => `<div class="lista-itens">${d.desafios.map((x, i) => {
    const st = E.desafios[x.id] || {};
    return `<a class="item-lista ${st.concluido ? 'feito' : ''}" href="#/d/${d.id}/desafio/${x.id}"><span class="num">${st.concluido ? '✔' : i + 1}</span>
      <span class="info"><strong>${esc(x.titulo)}</strong><small>${st.tentativas ? st.tentativas + ' tentativa(s)' : 'Ainda não tentado'}</small></span>
      <span class="etiqueta ${st.concluido ? 'verde' : ''}">${st.concluido ? 'Resolvido' : '+100 XP'}</span></a>`;
  }).join('')}</div>`;
  function pgDisciplina(d, aba) {
    let corpo = '';
    if (aba === 'aulas') {
      corpo = `<div class="lista-itens">${d.aulas.map((a, i) => `<a class="item-lista ${E.aulas[a.id] ? 'feito' : ''}" href="#/d/${d.id}/aula/${a.id}">
        <span class="num">${E.aulas[a.id] ? '✔' : i + 1}</span><span class="info"><strong>${esc(a.titulo)}</strong><small>⏱ ${a.minutos || 10} min · ${a.conteudo.filter((b) => b.tipo === 'check').length} pergunta(s) rápida(s)</small></span>
        <span class="etiqueta ${E.aulas[a.id] ? 'verde' : ''}">${E.aulas[a.id] ? 'Concluída' : '+50 XP'}</span></a>`).join('')}</div>
        <div class="cartao" style="margin-top:16px"><strong>Como estudar esta disciplina</strong><ol class="mudo" style="margin:8px 0 0"><li>Faça as aulas na ordem e rode os exemplos de código.</li><li>Treine nos Exercícios até acertar a maioria.</li><li>Resolva os Desafios de código (se houver).</li><li>Faça a Prova. Nota mínima: ${NOTA_MINIMA},0.</li></ol></div>`;
    } else if (aba === 'desafios' && d.praticas.length) {
      corpo = (d.desafios.length ? `<h2>Escreva o programa</h2><p class="mudo">Aqui você escreve ${esc(d.linguagem)} de verdade, e o jogo roda e testa.</p>${listaDesafios(d)}<h2 style="margin-top:28px">Complete o código</h2><p class="mudo">Aquecimento: preencha as lacunas.</p>`
        : `<p class="mudo">Aqui você pratica ${esc(d.linguagem)} <strong>completando o código</strong>: preencha as lacunas com a palavra-chave, função ou operador certo.</p>`) + `<div class="lista-itens">${d.praticas.map((x, i) => {
        const st = E.praticas[x.id] || {};
        return `<a class="item-lista ${st.concluida ? 'feito' : ''}" href="#/d/${d.id}/pratica/${x.id}"><span class="num">${st.concluida ? '✔' : i + 1}</span>
          <span class="info"><strong>${esc(x.titulo)}</strong><small>${x.respostas.length} lacuna(s)${st.tentativas ? ' · ' + st.tentativas + ' tentativa(s)' : ''}</small></span>
          <span class="etiqueta ${st.concluida ? 'verde' : ''}">${st.concluida ? 'Feita' : '+60 XP'}</span></a>`;
      }).join('')}</div>`;
    } else if (aba === 'desafios') {
      corpo = d.desafios.length ? listaDesafios(d) : `<div class="cartao"><p>Esta disciplina é mais teórica e não tem desafios de código. Use os <a href="#/d/${d.id}/exercicios">Exercícios</a> e os <a href="#/d/${d.id}/flashcards">Cartões</a> para fixar o conteúdo.</p><p class="mudo">Quer praticar código mesmo assim? Abra o <a href="#/lab">Laboratório</a>.</p></div>`;
    } else if (aba === 'flashcards') {
      return pgCartoesDisc(d);
    }
    return { html: cabDisc(d, aba) + corpo };
  }
  function pgBloqueada(d) {
    return { html: `<div class="cartao centro" style="padding:40px"><div style="font-size:3rem">🔒</div><h2>${esc(d.nome)} está bloqueada</h2>
      <p class="mudo">${d.eletiva ? 'Esta linguagem libera no ' + d.semestre + 'º semestre' : 'Ela é do ' + d.semestre + 'º semestre'}. Conclua o ${semestreAtual()}º semestre primeiro (todas as provas com nota ≥ ${NOTA_MINIMA}).</p>
      <p class="mudo pequeno">Quer estudar fora de ordem? Ative o "Modo livre" em Ajustes.</p><a class="btn" href="${d.eletiva ? '#/linguagens' : '#/grade'}">Voltar</a></div>` };
  }

  // ------------------------------------------------------------
  //  Prática de completar código (linguagens que o navegador não roda)
  // ------------------------------------------------------------
  const normalizar = (t) => String(t || '').replace(/\s+/g, '');
  function pgPratica(d, id) {
    const x = d.praticas.find((p) => p.id === id);
    if (!x) return pgNaoEncontrada();
    const st = E.praticas[x.id] || {};
    if (!sessao || sessao.chave !== 'pratica:' + x.id) sessao = { chave: 'pratica:' + x.id, valores: st.concluida ? x.respostas.map((r) => r[0]) : x.respostas.map(() => ''), resultado: null, mostrar: false };
    const s = sessao;
    const partes = x.codigo.split(/\[\[(\d+)\]\]/);
    let codigo = '';
    partes.forEach((p, i) => {
      if (i % 2 === 0) { codigo += realcar(p, x.legenda || d.linguagem); return; }
      const n = Number(p);
      const larg = Math.max(4, ...x.respostas[n].map((r) => r.length)) + 2;
      const cls = s.resultado ? (s.resultado[n] ? 'certa' : 'errada') : '';
      codigo += `<input class="lacuna ${cls}" data-n="${n}" size="${larg}" value="${esc(s.valores[n])}" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" aria-label="lacuna ${n + 1}">`;
    });
    const idx = d.praticas.indexOf(x);
    const prox = d.praticas[idx + 1];
    const tudoCerto = s.resultado && s.resultado.every(Boolean);
    return { html: `<div class="migalha">${d.eletiva ? '<a href="#/linguagens">Linguagens</a>' : '<a href="#/grade">Matérias</a>'} › <a href="#/d/${d.id}/desafios">${esc(d.nome)}</a> › Prática ${idx + 1} de ${d.praticas.length}</div>
      <div class="aula"><h1>✍️ ${esc(x.titulo)}</h1>
      <div class="enunciado" style="margin-bottom:14px">${seguro(x.enunciado)}</div>
      <div class="bloco-codigo"><div class="cab"><span>${esc(x.legenda || d.linguagem)} · preencha as lacunas</span></div><pre class="com-lacunas"><code>${codigo}</code></pre></div>
      <div class="linha" style="margin-top:12px"><button class="btn primario" data-acao="verificar-pratica" data-disc="${d.id}" data-id="${x.id}">✔ Verificar</button>
        <button class="btn fantasma" data-acao="respostas-pratica" data-disc="${d.id}" data-id="${x.id}">👀 Mostrar respostas</button><span class="espaco"></span>
        ${st.concluida ? (prox ? `<a class="btn" href="#/d/${d.id}/pratica/${prox.id}">Próxima prática →</a>` : `<a class="btn" href="#/d/${d.id}/prova">Ir para a prova →</a>`) : ''}</div>
      ${s.resultado ? `<div class="explicacao ${tudoCerto ? 'ok' : 'nao'}"><strong>${tudoCerto ? '🎉 Tudo certo!' : s.resultado.filter(Boolean).length + ' de ' + s.resultado.length + ' lacunas certas.'}</strong> ${tudoCerto || s.mostrar ? seguro(x.explicacao) : 'As lacunas em vermelho ainda não estão certas. Releia a aula ou o enunciado e tente de novo.'}</div>` : ''}
      <p class="mudo pequeno" style="margin-top:12px"><span class="so-teclado">Dica: Tab passa para a próxima lacuna e Enter verifica. </span>Atenção às maiúsculas e minúsculas — em programação, <code>Print</code> e <code>print</code> são coisas diferentes.</p></div>`,
      depois: () => {
        $$('.lacuna').forEach((inp) => {
          Celular.aspasRetas(inp);
          inp.addEventListener('input', () => { sessao.valores[Number(inp.dataset.n)] = inp.value; });
          inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('[data-acao="verificar-pratica"]').click(); } });
        });
        const primeira = $('.lacuna:not(.certa)'); if (primeira && !st.concluida && !Celular.toque) primeira.focus();
      } };
  }
  async function verificarPratica(discId, id, mostrar) {
    const d = DISC[discId]; const x = d.praticas.find((p) => p.id === id);
    const st = E.praticas[x.id] || (E.praticas[x.id] = { tentativas: 0 });
    if (mostrar) {
      if (!st.concluida && !await Efeitos.perguntar({ titulo: 'Mostrar as respostas?', texto: 'Se ver antes de acertar, a prática vale metade do XP.', sim: 'Mostrar', nao: 'Tentar mais um pouco' })) return;
      st.viuRespostas = true; sessao.mostrar = true;
      sessao.valores = x.respostas.map((r) => r[0]);
    } else st.tentativas++;
    sessao.resultado = x.respostas.map((r, i) => r.some((ok) => normalizar(ok) === normalizar(sessao.valores[i])));
    if (!mostrar) Efeitos.som(sessao.resultado.every(Boolean) ? 'certo' : 'erro');
    if (!mostrar && sessao.resultado.every(Boolean) && !st.concluida) {
      st.concluida = true; st.data = new Date().toISOString();
      ganharXP(st.viuRespostas ? 30 : 60, 'prática concluída');
      aposProgresso();
    }
    salvar(); redesenhar();
  }
  function pgNaoEncontrada() { return { html: '<div class="cartao"><h2>Página não encontrada</h2><a class="btn" href="#/painel">Voltar ao painel</a></div>' }; }

  // ------------------------------------------------------------
  //  Aula
  // ------------------------------------------------------------
  // Campo com as respostas do input() do Python (só aparece se o código usa input).
  const htmlEntradas = (id, codigo, valor) => `<label class="entradas ${/\binput\s*\(/.test(codigo) ? '' : 'escondido'}" id="${id}-caixa-entradas"><span>Respostas para o input(), uma por linha:</span><textarea id="${id}-entradas" rows="2" spellcheck="false">${esc(valor)}</textarea></label>`;
  const respostasPadrao = (codigo) => (codigo.match(/(\w+\()?\binput\s*\([^)]*/g) || []).map((x) => (/ano/i.test(x) ? '2005' : /^(int|float)/.test(x) ? '18' : (E.nome || 'Dev').split(' ')[0])).join('\n');
  function htmlBlocoCodigo(b, id) {
    const leg = b.legenda || 'JavaScript';
    const ling = b.executavel ? 'js' : Motores.daLegenda(leg);
    // bibliotecas de fora e linhas de "resultado" ficam só para leitura
    const roda = ling && Motores.disponivel(ling) && !(ling === 'python' && /\b(fastapi|flask|django|pandas|numpy|requests)\b/.test(b.codigo));
    if (roda) {
      return `<div class="bloco-codigo"><div class="cab"><span>${esc(leg)}, pode mexer à vontade</span><span class="espaco"></span>
        <button class="btn-mini cinza" data-acao="restaurar" data-alvo="${id}">Restaurar</button>
        <button class="btn-mini" data-acao="executar" data-alvo="${id}">▶ Executar</button></div>
        <textarea class="editavel" id="${id}" spellcheck="false" data-ling="${ling}" data-original="${esc(b.codigo)}" rows="${Math.min(22, b.codigo.split('\n').length + 1)}" aria-label="Código ${esc(leg)}">${esc(b.codigo)}</textarea>
        ${ling === 'python' ? htmlEntradas(id, b.codigo, respostasPadrao(b.codigo)) : ''}
        <div class="saida escondido" id="${id}-saida"></div></div>`;
    }
    return `<div class="bloco-codigo"><div class="cab"><span>${esc(leg)}</span></div><pre><code>${realcar(b.codigo, leg)}</code></pre></div>`;
  }
  function pgAula(d, aulaId) {
    const idx = d.aulas.findIndex((a) => a.id === aulaId);
    const aula = d.aulas[idx];
    if (!aula) return pgNaoEncontrada();
    const chaveSessao = 'aula:' + aula.id;
    if (!sessao || sessao.chave !== chaveSessao) {
      sessao = { chave: chaveSessao, checks: {}, questoes: {} };
      aula.conteudo.forEach((b, k) => { if (b.tipo === 'check') sessao.questoes[k] = prepararQuestao(b); });
    }
    const feita = !!E.aulas[aula.id];
    const prox = d.aulas[idx + 1];
    const blocos = aula.conteudo.map((b, k) => {
      if (b.tipo === 'texto') return `<div class="bloco texto">${seguro(b.html)}</div>`;
      if (b.tipo === 'codigo') return `<div class="bloco">${htmlBlocoCodigo(b, 'cod-' + k)}</div>`;
      if (b.tipo === 'dica') return `<div class="bloco caixa dica"><span class="titulo-caixa">Dica</span>${seguro(b.html)}</div>`;
      if (b.tipo === 'atencao') return `<div class="bloco caixa atencao"><span class="titulo-caixa">Atenção</span>${seguro(b.html)}</div>`;
      if (b.tipo === 'trabalho') return `<div class="bloco caixa trabalho"><span class="titulo-caixa">No trabalho</span>${seguro(b.html)}</div>`;
      if (b.tipo === 'check') return `<div class="bloco" id="check-${k}">${htmlCheck(k)}</div>`;
      return '';
    }).join('');
    const totalChecks = Object.keys(sessao.questoes).length;
    return { html: `<div class="aula">
      <div class="migalha">${d.eletiva ? '<a href="#/linguagens">Linguagens</a>' : '<a href="#/grade">Matérias</a>'} › <a href="#/d/${d.id}">${esc(d.nome)}</a> › Aula ${idx + 1} de ${d.aulas.length}</div>
      <h1>${esc(aula.titulo)}</h1><div class="linha" style="margin-bottom:20px"><span class="mudo">Uns ${aula.minutos || 10} minutos</span>${feita ? '<span class="etiqueta verde">✔ Concluída</span>' : ''}<span class="espaco"></span><button class="btn pequeno" id="btn-ouvir" data-acao="ouvir">🔊 Ouvir a aula</button></div>
      ${blocos}
      <div class="cartao" style="margin-top:24px"><div class="linha">
        <div><strong>${feita ? 'Aula concluída ✔' : 'Terminou?'}</strong><div class="mudo pequeno" id="info-checks">${feita ? 'Pode revisar quando quiser.' : `Responda as ${totalChecks} pergunta(s) rápida(s) para concluir.`}</div></div>
        <span class="espaco"></span>
        ${idx > 0 ? `<a class="btn" href="#/d/${d.id}/aula/${d.aulas[idx - 1].id}">← Anterior</a>` : ''}
        ${feita ? (prox ? `<a class="btn primario" href="#/d/${d.id}/aula/${prox.id}">Próxima aula →</a>` : `<a class="btn primario" href="#/d/${d.id}/exercicios">Ir para os exercícios →</a>`)
          : `<button class="btn primario" id="btn-concluir" data-acao="concluir-aula" data-disc="${d.id}" data-aula="${aula.id}" ${Object.keys(sessao.checks).length < totalChecks ? 'disabled' : ''}>Concluir aula (+50 XP)</button>`}
      </div></div></div>` };
  }
  function htmlCheck(k) {
    const q = sessao.questoes[k];
    const esc0 = sessao.checks[k];
    return `<div class="mudo pequeno" style="margin-bottom:6px">Pergunta rápida</div>` + htmlQuestao(q, esc0, esc0 !== undefined, 'check" data-k="' + k);
  }

  // ------------------------------------------------------------
  //  Exercícios (treino com correção na hora)
  // ------------------------------------------------------------
  function iniciarTreino(chave, lista, qtd, titulo, voltar) {
    sessao = { chave, titulo, voltar, questoes: escolherQuestoes(lista, qtd).map((x) => prepararQuestao(x.q, { chave: x.chave, disc: x.disc })), i: 0, escolha: undefined, acertos: 0, fim: false };
  }
  function pgExercicios(d) {
    if (!sessao || sessao.chave !== 'ex:' + d.id) iniciarTreino('ex:' + d.id, questoesDe(d), 5, d.nome, '#/d/' + d.id);
    return { html: cabDisc(d, 'exercicios') + htmlTreino() };
  }
  function htmlTreino() {
    const s = sessao;
    if (!s.questoes.length) return '<div class="cartao">Não há questões aqui ainda.</div>';
    if (s.fim) {
      const pct = Math.round((s.acertos / s.questoes.length) * 100);
      return `<div class="cartao centro"><div style="font-size:3rem">${pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '📚'}</div><h2>Você acertou ${s.acertos} de ${s.questoes.length}</h2>
        <p class="mudo">${pct >= 80 ? 'Muito bem! Você parece pronto(a) para a prova.' : pct >= 60 ? 'Bom caminho. Mais uma rodada e você fica firme.' : 'Releia as explicações e reveja as aulas. Repetição é o segredo.'}</p>
        <div class="linha" style="justify-content:center"><button class="btn primario" data-acao="treino-de-novo">Mais uma rodada</button><a class="btn" href="${s.voltar}">Voltar</a></div></div>`;
    }
    const q = s.questoes[s.i];
    const mostrou = s.escolha !== undefined;
    return `<div class="linha" style="margin-bottom:10px"><strong>${esc(s.titulo)}</strong><span class="espaco"></span><span class="mudo pequeno">Questão ${s.i + 1} de ${s.questoes.length} · ${'★'.repeat(q.dificuldade)}${'☆'.repeat(3 - q.dificuldade)}</span></div>
      <div class="progresso" style="margin-bottom:14px"><div style="width:${(s.i / s.questoes.length) * 100}%"></div></div>
      ${htmlQuestao(q, s.escolha, mostrou, 'treino')}
      <div class="linha" style="margin-top:12px"><span class="mudo pequeno so-teclado">Dica: use as teclas 1–4 para responder e Enter para avançar.</span><span class="espaco"></span>${mostrou ? `<button class="btn primario" data-acao="treino-proxima">${s.i + 1 < s.questoes.length ? 'Próxima →' : 'Ver resultado'}</button>` : ''}</div>`;
  }

  // ------------------------------------------------------------
  //  Desafio de código
  // ------------------------------------------------------------
  // Escreve um valor do jeito da linguagem do desafio (Python: True, False, None).
  function valorTxt(v, x) {
    if (x.linguagem !== 'python') return JSON.stringify(v);
    if (v === true) return 'True'; if (v === false) return 'False'; if (v == null) return 'None';
    if (Array.isArray(v)) return '[' + v.map((y) => valorTxt(y, x)).join(', ') + ']';
    if (typeof v === 'object') return '{' + Object.keys(v).map((k) => JSON.stringify(k) + ': ' + valorTxt(v[k], x)).join(', ') + '}';
    return JSON.stringify(v);
  }
  function pgDesafio(d, id) {
    const x = d.desafios.find((y) => y.id === id);
    if (!x) return pgNaoEncontrada();
    const st = E.desafios[x.id] || {};
    if (!sessao || sessao.chave !== 'des:' + x.id) sessao = { chave: 'des:' + x.id, mostrarDica: false, mostrarSolucao: !!st.viuSolucao, resultado: null };
    const idx = d.desafios.indexOf(x);
    const prox = d.desafios[idx + 1];
    return { largo: true, html: `<div class="migalha"><a href="#/${d.eletiva ? 'linguagens">Linguagens' : 'grade">Matérias'}</a> › <a href="#/d/${d.id}/desafios">${esc(d.nome)}</a> › Desafio ${idx + 1} de ${d.desafios.length}</div>
      <div class="desafio-layout">
        <div>
          <div class="cartao"><div class="linha"><h2 style="margin:0">⌨️ ${esc(x.titulo)}</h2><span class="espaco"></span>${st.concluido ? '<span class="etiqueta verde">✔ Resolvido</span>' : ''}</div>
            <div class="enunciado" style="margin-top:10px">${seguro(x.enunciado)}</div>
            <h3 style="margin-top:16px">Exemplos que serão testados</h3>
            <table class="testes"><tr><th>Entrada</th><th>Esperado</th></tr>${x.testes.map((t) => `<tr><td>${esc(x.nomeFuncao)}(${esc(t.entrada.map((v) => valorTxt(v, x)).join(', '))})</td><td>${esc(valorTxt(t.esperado, x))}</td></tr>`).join('')}</table>
          </div>
          <div class="cartao">
            <div class="linha"><button class="btn" data-acao="dica">💡 Ver dica</button><button class="btn fantasma" data-acao="ver-solucao" data-id="${x.id}">👀 Ver solução</button></div>
            ${sessao.mostrarDica ? `<div class="caixa dica" style="margin-top:12px">${esc(x.dica)}</div>` : ''}
            ${sessao.mostrarSolucao ? `<div style="margin-top:12px"><div class="mudo pequeno">Uma solução possível (existem outras!):</div>${`<div class="bloco-codigo"><pre><code>${realcar(x.solucao, x.linguagem || 'JavaScript')}</code></pre></div>`}</div>` : ''}
          </div>
        </div>
        <div>
          <div class="cartao">
            <div class="linha" style="margin-bottom:8px"><strong>Seu código</strong><span class="espaco"></span><span class="mudo pequeno so-teclado">Ctrl+Enter testa</span>
              <button class="btn-mini cinza" data-acao="resetar-desafio" data-id="${x.id}">↺ Recomeçar</button></div>
            <textarea class="editor" id="editor-desafio" aria-label="Seu código" spellcheck="false" data-ling="${x.linguagem || 'js'}" data-id="${x.id}">${esc(st.codigo != null ? st.codigo : x.codigoInicial)}</textarea>
            <div class="linha" style="margin-top:10px"><button class="btn primario" data-acao="testar" data-disc="${d.id}" data-id="${x.id}">▶ Testar meu código</button>
              <span class="espaco"></span>${st.concluido && prox ? `<a class="btn" href="#/d/${d.id}/desafio/${prox.id}">Próximo desafio →</a>` : st.concluido ? `<a class="btn" href="#/d/${d.id}/prova">Ir para a prova →</a>` : ''}</div>
            <div id="resultado">${sessao.resultado || `<p class="mudo pequeno" style="margin-top:12px">Escreva sua solução e clique em Testar. Você pode usar <code>${x.linguagem === 'python' ? 'print()' : 'console.log()'}</code> para investigar — a saída aparece aqui.</p>`}</div>
          </div>
        </div>
      </div>` };
  }
  async function testarDesafio(discId, id) {
    const d = DISC[discId]; const x = d.desafios.find((y) => y.id === id);
    const codigo = $('#editor-desafio').value;
    const st = E.desafios[x.id] || (E.desafios[x.id] = { tentativas: 0 });
    st.codigo = codigo; st.tentativas = (st.tentativas || 0) + 1;
    const py = x.linguagem === 'python';
    const s = sessao;
    if (s.testando) return;
    s.testando = true;
    $('#resultado').innerHTML = `<p class="mudo">${py && !Motores.pronto('python') ? 'Ligando o Python (só na primeira vez)...' : 'Executando...'}</p>`;
    let r;
    try { r = py ? await Motores.executar('python', { codigo, nomeFuncao: x.nomeFuncao, testes: x.testes }) : await Executor.executar(codigo, { nomeFuncao: x.nomeFuncao, testes: x.testes }); } finally { s.testando = false; }
    let html = '';
    if (r.tempoEsgotado) html = `<div class="explicacao nao"><strong>⏱ Seu código demorou demais.</strong> Provavelmente há um laço infinito (um <code>while</code> ou <code>for</code> que nunca termina). Confira a condição de parada.</div>`;
    else if (r.erroGeral) html = `<div class="explicacao nao"><strong>Erro:</strong> <code>${esc(r.erroGeral)}</code><br>${esc(py ? Motores.explicar('python', r.erroGeral) : Executor.explicarErro(r.erroGeral))}</div>`;
    else {
      const ok = r.resultados.filter((t) => t.ok).length;
      const tudo = ok === r.resultados.length;
      html = `<div class="explicacao ${tudo ? 'ok' : 'nao'}"><strong>${tudo ? '🎉 Todos os testes passaram!' : ok + ' de ' + r.resultados.length + ' testes passaram.'}</strong> ${tudo ? '' : 'Compare o que sua função devolveu com o esperado.'}</div>
        <table class="testes"><tr><th></th><th>Chamada</th><th>Esperado</th><th>Sua função devolveu</th></tr>
        ${r.resultados.map((t, i) => `<tr><td class="${t.ok ? 'ok' : 'falha'}">${t.ok ? '✔' : '✖'}</td><td>${esc(x.nomeFuncao)}(${esc(x.testes[i].entrada.map((v) => valorTxt(v, x)).join(', '))})</td><td>${esc(valorTxt(x.testes[i].esperado, x))}</td><td class="${t.ok ? '' : 'falha'}">${esc(t.erro || t.obtido)}</td></tr>`).join('')}</table>
        ${r.resultados.some((t) => !t.ok && (t.obtido === 'undefined' || (py && t.obtido === 'None'))) ? '<p class="pequeno mudo">💡 Devolveu <code>' + (py ? 'None' : 'undefined') + '</code>? Provavelmente faltou o <code>return</code>. Mostrar na tela não é o mesmo que devolver.</p>' : ''}`;
      Efeitos.som(tudo ? 'certo' : 'erro');
      if (tudo && !st.concluido) {
        Efeitos.confete();
        st.concluido = true; st.data = new Date().toISOString(); st.viuSolucaoAntes = !!st.viuSolucao;
        ganharXP(st.viuSolucao ? 50 : 100, 'desafio resolvido');
        aposProgresso();
        s.resultado = html;
        if (sessao === s) setTimeout(() => { if (sessao === s) redesenhar(); }, 50);
      }
    }
    if (r.logs && r.logs.length) html += `<div class="mudo pequeno" style="margin-top:10px">O que seu programa mostrou:</div><div class="saida">${r.logs.map((l) => `<div class="${l.nivel}">${esc(l.texto)}</div>`).join('')}</div>`;
    s.resultado = html;
    if (sessao === s && $('#resultado')) $('#resultado').innerHTML = html; // a pessoa pode ter mudado de tela
    salvar();
  }

  // ------------------------------------------------------------
  //  Prova / TCC / Simulado (sem correção até entregar)
  // ------------------------------------------------------------
  function iniciarProva(chave, questoes, tipo, titulo) {
    sessao = { chave, tipo, titulo, questoes, respostas: {}, i: 0, inicio: null, entregue: false, nota: null };
  }
  function htmlProvaIntro(info) {
    return `<div class="cartao" style="max-width:640px"><h2>${info.titulo}</h2>
      <ul><li><strong>${sessao.questoes.length} questões</strong> de múltipla escolha.</li><li>Nota de 0 a 10. Para passar: <strong>${NOTA_MINIMA},0</strong>.</li>
      <li>Você só vê a correção <strong>depois de entregar</strong> — como numa prova de verdade.</li><li>Sem consulta! Se precisar olhar as aulas, ainda não é hora da prova.</li>
      ${info.extra || ''}</ul>
      <button class="btn primario grande" data-acao="comecar-prova">Começar</button></div>`;
  }
  function htmlProva() {
    const s = sessao;
    if (!s.inicio) return '';
    if (s.entregue) return htmlResultadoProva();
    const q = s.questoes[s.i];
    const respondidas = Object.keys(s.respostas).length;
    return `<div class="cartao"><div class="linha"><strong>${esc(s.titulo)}</strong><span class="espaco"></span><span class="mudo pequeno" id="cronometro">⏱ 00:00</span></div>
      <div class="marcador-prova" style="margin-top:10px">${s.questoes.map((_, i) => `<button class="${s.respostas[i] !== undefined ? 'respondida' : ''} ${i === s.i ? 'atual' : ''}" data-acao="prova-ir" data-i="${i}">${i + 1}</button>`).join('')}</div></div>
      <div style="margin-top:14px">${htmlQuestao(q, s.respostas[s.i], false, 'prova-marcar', (s.i + 1) + '.')}</div>
      <div class="linha" style="margin-top:12px">
        <button class="btn" data-acao="prova-ir" data-i="${s.i - 1}" ${s.i === 0 ? 'disabled' : ''}>← Anterior</button>
        <button class="btn" data-acao="prova-ir" data-i="${s.i + 1}" ${s.i === s.questoes.length - 1 ? 'disabled' : ''}>Próxima →</button>
        <span class="espaco"></span><span class="mudo pequeno">${respondidas}/${s.questoes.length} respondidas</span>
        <button class="btn primario" data-acao="entregar-prova">Entregar prova</button></div>`;
  }
  function htmlResultadoProva() {
    const s = sessao;
    const aprovado = s.nota >= NOTA_MINIMA;
    return `<div class="cartao centro">
      <div class="mudo">${esc(s.titulo)} · resultado</div>
      <div class="nota-grande ${aprovado ? 'aprovado' : 'reprovado'}">${fmtNota(s.nota)}</div>
      <h2>${aprovado ? (s.nota === 10 ? 'Perfeito! Aprovado(a)!' : 'Aprovado(a)!') : 'Ainda não foi dessa vez'}</h2>
      <p class="mudo">Você acertou ${s.acertos} de ${s.questoes.length} questões em ${s.tempo}. ${s.melhorAntes != null ? 'Sua melhor nota anterior: ' + fmtNota(s.melhorAntes) + '.' : ''}</p>
      ${!aprovado && s.tipo === 'prova' ? '<p>Veja abaixo o que errou, treine nos Exercícios e tente de novo. Vale a maior nota.</p>' : ''}
      <div class="linha" style="justify-content:center">${s.voltar ? `<a class="btn" href="${s.voltar}">Voltar</a>` : ''}<button class="btn primario" data-acao="refazer-prova">Fazer outra</button></div></div>
      <h2 style="margin-top:24px">Correção</h2>
      ${s.questoes.map((q, i) => `<div style="margin-bottom:12px">${htmlQuestao(q, s.respostas[i], true, 'nada', (i + 1) + '.')}${s.respostas[i] === undefined ? '<p class="falha pequeno">Você deixou em branco.</p>' : ''}${q.disc && s.tipo !== 'prova' ? `<p class="mudo pequeno">Disciplina: ${esc(DISC[q.disc].nome)}</p>` : ''}</div>`).join('')}`;
  }
  function corrigirProva() {
    const s = sessao;
    let acertos = 0;
    s.questoes.forEach((q, i) => {
      const ok = s.respostas[i] === q.correta;
      if (ok) acertos++;
      if (q.chave) registrarResposta(q.chave, ok);
    });
    s.acertos = acertos;
    s.nota = Math.round((acertos / s.questoes.length) * 100) / 10;
    const seg = Math.round((Date.now() - s.inicio) / 1000);
    s.tempo = Math.floor(seg / 60) + ' min ' + (seg % 60) + ' s';
    s.entregue = true;
    clearInterval(s.relogio);
    if (s.nota >= NOTA_MINIMA) { Efeitos.som('festa'); Efeitos.confete(); } else Efeitos.som('erro');
    const hojeIso = new Date().toISOString();
    if (s.tipo === 'prova') {
      const p = E.provas[s.disc] || (E.provas[s.disc] = { melhor: null, tentativas: 0, historico: [] });
      s.melhorAntes = p.melhor;
      const antes = p.melhor || 0;
      p.tentativas++; p.historico.push({ nota: s.nota, data: hojeIso });
      if (p.melhor == null || s.nota > p.melhor) p.melhor = s.nota;
      let xp = Math.max(0, s.nota - antes) * 20;
      if (s.nota >= NOTA_MINIMA && antes < NOTA_MINIMA) xp += 100;
      ganharXP(xp, 'prova');
      if (s.nota < NOTA_MINIMA) enviarMensagem('reprovou');
    } else if (s.tipo === 'tcc') {
      const antes = E.tcc ? E.tcc.melhor : null;
      s.melhorAntes = antes;
      E.tcc = { melhor: Math.max(antes || 0, s.nota), data: hojeIso };
      if (s.nota >= NOTA_MINIMA && !(antes >= NOTA_MINIMA)) { ganharXP(500, 'TCC aprovado'); enviarMensagem('formatura'); setTimeout(() => abrirModal(`<div class="janela festa"><div class="grande-emoji">🎓</div><h2>Você se formou!</h2><p>Parabéns, ${primeiroNome()}! Do zero até Tech Lead, com TCC aprovado.</p><a class="btn primario" href="#/diploma" data-acao="fechar-modal">Ver meu diploma</a></div>`), 300); }
    } else if (s.tipo === 'simulado') {
      E.simulados.push({ nota: s.nota, data: hojeIso });
      ganharXP(acertos * 4, 'simulado');
    }
    aposProgresso();
    salvar();
  }
  function pgProva(d) {
    const chave = 'prova:' + d.id;
    if (!provaLiberada(d)) {
      return { html: cabDisc(d, 'prova') + `<div class="cartao centro" style="padding:30px"><div style="font-size:2.5rem">🔒</div><h2>A prova abre depois das aulas</h2>
        <p class="mudo">Faltam ${d.aulas.length - aulasFeitas(d)} aula(s). Conclua todas para liberar a prova.</p><a class="btn primario" href="#/d/${d.id}">Ver aulas</a></div>` };
    }
    if (!sessao || sessao.chave !== chave) {
      iniciarProva(chave, montarProva(questoesDe(d), QUESTOES_PROVA), 'prova', 'Prova de ' + d.nome);
      sessao.disc = d.id; sessao.voltar = '#/d/' + d.id;
    }
    const p = E.provas[d.id];
    const hist = p && p.historico.length ? `<li>Suas tentativas: ${p.historico.map((h) => `<strong class="${h.nota >= NOTA_MINIMA ? 'ok' : 'falha'}">${fmtNota(h.nota)}</strong>`).join(', ')}</li>` : '';
    const ex = E.exercicios[d.id];
    const aviso0 = !ex || ex.respondidas < 10 ? '<li class="falha">Você ainda treinou pouco nos Exercícios. Recomendo fazer pelo menos 2 rodadas antes.</li>' : '';
    return { html: cabDisc(d, 'prova') + (sessao.inicio ? htmlProva() : htmlProvaIntro({ titulo: '📝 Prova de ' + esc(d.nome), extra: hist + aviso0 })), depois: ligarCronometro };
  }
  function pgTCC() {
    if (!tccLiberado()) {
      return { html: `<div class="titulo-pagina"><span class="icone">📜</span><div><h1>TCC — Trabalho de Conclusão de Curso</h1><p>A prova final que junta todas as disciplinas.</p></div></div>
        <div class="cartao centro" style="padding:30px"><div style="font-size:2.5rem">🔒</div><h2>Liberado ao concluir o 6º semestre</h2><p class="mudo">Você está no ${semestreAtual()}º semestre. Continue firme!</p></div>` };
    }
    if (!sessao || sessao.chave !== 'tcc') {
      const todas = OBRIGATORIAS.flatMap(questoesDe).filter((x) => (x.q.dificuldade || 2) >= 2);
      iniciarProva('tcc', montarProva(todas, QUESTOES_TCC), 'tcc', 'TCC');
      sessao.voltar = '#/painel';
    }
    return { html: `<div class="titulo-pagina"><span class="icone">📜</span><div><h1>TCC — Trabalho de Conclusão de Curso</h1><p>${E.tcc ? 'Melhor nota: <strong>' + fmtNota(E.tcc.melhor) + '</strong>' + (E.tcc.melhor >= NOTA_MINIMA ? '. <a href="#/diploma">Ver meu diploma</a>' : '') : 'Questões médias e difíceis de todas as disciplinas.'}</p></div></div>` +
      (sessao.inicio ? htmlProva() : htmlProvaIntro({ titulo: '📜 TCC', extra: '<li>Questões médias e difíceis de <strong>todas</strong> as disciplinas.</li>' })), depois: ligarCronometro };
  }
  function pgDiploma() {
    if (!(E.tcc && E.tcc.melhor >= NOTA_MINIMA)) return { html: '<div class="cartao centro" style="padding:36px"><h2>Seu diploma fica pronto aqui</h2><p class="mudo">Passe em todas as matérias e no TCC para receber.</p><a class="btn" href="#/tcc">Ver o TCC</a></div>' };
    return { html: `<div class="linha nao-imprimir" style="margin-bottom:18px"><h1 style="margin:0">Seu diploma</h1><span class="espaco"></span><button class="btn primario" data-acao="imprimir">Imprimir ou salvar em PDF</button></div>
      <div class="diploma"><div><h1>Diploma de Conclusão</h1><p>O jogo Carreira Dev certifica que</p><div class="nome">${esc(E.nome)}</div>
        <p>concluiu os 6 semestres de Desenvolvimento de Software, com ${OBRIGATORIAS.length} matérias, média ${fmtNota(cr())} e nota ${fmtNota(E.tcc.melhor)} no TCC, em ${fmtData(E.tcc.data)}.</p>
        <div class="assinaturas"><span>Carla Mendes, Tech Lead</span><span>Prof. Ricardo Alves</span></div>
        <p class="pequeno" style="margin:26px 0 0">Certificado do jogo, sem valor acadêmico oficial.</p></div></div>` };
  }
  function pgSimulado() {
    const disp = C.disciplinas.filter((d) => discLiberada(d) && aulasFeitas(d) > 0);
    const intro = `<div class="titulo-pagina"><span class="icone">🤝</span><div><h1>Simulado de Entrevista Técnica</h1><p>15 perguntas sorteadas de tudo o que você já estudou — como numa entrevista de emprego. Ótimo para revisar o semestre inteiro.</p></div></div>`;
    if (!disp.length) return { html: intro + '<div class="cartao">Conclua pelo menos uma aula para liberar o simulado.</div>' };
    if (!sessao || sessao.chave !== 'simulado') {
      iniciarProva('simulado', montarProva(disp.flatMap(questoesDe), 15), 'simulado', 'Simulado de entrevista');
      sessao.voltar = '#/painel';
    }
    const hist = E.simulados.slice(-5).map((s) => fmtNota(s.nota)).join(', ');
    return { html: intro + (sessao.inicio ? htmlProva() : htmlProvaIntro({ titulo: '🤝 Simulado', extra: `<li>Disciplinas incluídas: ${disp.map((d) => d.icone + ' ' + esc(d.nome)).join(', ')}</li>${hist ? '<li>Últimas notas: ' + hist + '</li>' : ''}` })), depois: ligarCronometro };
  }
  function ligarCronometro() {
    const s = sessao;
    if (!s || !s.inicio || s.entregue) return;
    clearInterval(s.relogio);
    const atualiza = () => {
      const el = $('#cronometro');
      if (!el) { clearInterval(s.relogio); return; }
      const seg = Math.round((Date.now() - s.inicio) / 1000);
      el.textContent = '⏱ ' + String(Math.floor(seg / 60)).padStart(2, '0') + ':' + String(seg % 60).padStart(2, '0');
    };
    atualiza();
    s.relogio = setInterval(atualiza, 1000);
  }

  // ------------------------------------------------------------
  //  Missões no trabalho
  // ------------------------------------------------------------
  function pgMissoes() {
    const ci = cargoIdx();
    return { html: `<div class="titulo-pagina"><span class="icone">💼</span><div><h1>Missões no Trabalho</h1><p>Situações reais na <strong>Nuvem Azul Software</strong>. Decida o que fazer usando o que aprendeu na faculdade. Novas missões aparecem a cada semestre.</p></div></div>
      ${ci === 0 ? '<div class="caixa dica" style="margin-bottom:16px">Você ainda é calouro(a), mas já pode fazer as missões do 1º semestre como "dia de experiência" na empresa.</div>' : ''}
      ${MISSOES.length ? `<div class="lista-itens">${MISSOES.map((m, i) => {
        const lib = missaoLiberada(m); const st = E.missoes[m.id];
        return `<a class="item-lista ${st ? 'feito' : ''}" href="${lib ? '#/missao/' + m.id : '#/missoes'}" style="${lib ? '' : 'opacity:.5'}">
          <span class="num">${st ? '✔' : lib ? i + 1 : '🔒'}</span><span class="info"><strong>${esc(m.titulo)}</strong><small>${lib ? m.etapas.length + ' decisões' + (st ? ' · melhor desempenho: ' + Math.round(st.melhor * 100) + '%' : '') : 'Liberada no ' + m.semestreMinimo + 'º semestre'}</small></span>
          <span class="etiqueta ${st ? 'verde' : ''}">${st ? avaliacao(st.melhor) : '+' + (m.xp || 80) + ' XP'}</span></a>`;
      }).join('')}</div>` : '<div class="cartao">As missões não carregaram.</div>'}` };
  }
  const avaliacao = (p) => (p >= 1 ? '⭐ Excelente' : p >= 0.7 ? '👍 Bom' : '📚 Precisa melhorar');
  function pgMissao(id) {
    const m = MISSOES.find((x) => x.id === id);
    if (!m) return pgNaoEncontrada();
    if (!missaoLiberada(m)) return { html: '<div class="cartao">🔒 Esta missão ainda está bloqueada.</div>' };
    if (!sessao || sessao.chave !== 'missao:' + id) sessao = { chave: 'missao:' + id, i: 0, escolha: undefined, acertos: 0, fim: false, etapas: m.etapas.map((e) => prepararQuestao(e)) };
    const s = sessao;
    let corpo;
    if (s.fim) {
      const p = s.acertos / s.etapas.length;
      corpo = `<div class="cartao centro"><div style="font-size:3rem">${p >= 1 ? '⭐' : p >= 0.7 ? '👍' : '📚'}</div><h2>Avaliação da gestora: ${avaliacao(p)}</h2>
        <p class="mudo">Você tomou a melhor decisão em ${s.acertos} de ${s.etapas.length} momentos.</p>
        <div class="linha" style="justify-content:center"><a class="btn" href="#/missoes">Outras missões</a><button class="btn primario" data-acao="missao-de-novo">Jogar de novo</button></div></div>`;
    } else {
      corpo = `<div class="linha" style="margin-bottom:10px"><span class="mudo pequeno">Decisão ${s.i + 1} de ${s.etapas.length}</span></div>
        ${htmlQuestao(s.etapas[s.i], s.escolha, s.escolha !== undefined, 'missao')}
        ${s.escolha !== undefined ? `<div class="linha" style="margin-top:12px"><span class="espaco"></span><button class="btn primario" data-acao="missao-proxima" data-id="${m.id}">${s.i + 1 < s.etapas.length ? 'Continuar →' : 'Ver avaliação'}</button></div>` : ''}`;
    }
    return { html: `<div class="migalha"><a href="#/missoes">Missões</a></div><h1>💼 ${esc(m.titulo)}</h1>
      <div class="cartao enunciado" style="margin-bottom:16px">${seguro(m.cena)}</div>${corpo}` };
  }

  // ------------------------------------------------------------
  //  Revisão: cartões de memória (repetição espaçada) e erros
  // ------------------------------------------------------------
  function todosCartoes() {
    const lista = [];
    C.disciplinas.forEach((d) => {
      if (!discLiberada(d) || aulasFeitas(d) === 0) return;
      d.flashcards.forEach((f, i) => lista.push({ chave: d.id + ':' + i, f, d }));
    });
    return lista;
  }
  function cartoesPendentes() {
    if (!E) return [];
    const h = hoje();
    return todosCartoes().filter((c) => { const st = E.cartoes[c.chave]; return !st || st.proxima <= h; });
  }
  function questoesErradas() {
    const lista = [];
    C.disciplinas.forEach((d) => d.questoes.forEach((q, i) => { const r = E.questoes[chaveQ(d, i)]; if (r && r.e > r.a) lista.push({ q, chave: chaveQ(d, i), disc: d.id }); }));
    return lista;
  }
  function pgRevisao() {
    if (!sessao || sessao.chave !== 'revisao') sessao = { chave: 'revisao', fila: embaralhar(cartoesPendentes()).slice(0, 20), virado: false, feitos: 0 };
    const s = sessao;
    const erros = questoesErradas().length;
    const cab = `<div class="titulo-pagina"><span class="icone">🃏</span><div><h1>Revisão</h1><p>Cartões de memória com <strong>repetição espaçada</strong>: o que você lembra volta cada vez mais tarde; o que esquece volta logo. É a técnica de estudo mais eficiente para não esquecer.</p></div></div>
      <div class="linha" style="margin-bottom:16px"><a class="btn" href="#/erros">❌ Revisar meus erros (${erros})</a></div>`;
    if (!todosCartoes().length) return { html: cab + '<div class="cartao">Conclua sua primeira aula para liberar cartões de revisão.</div>' };
    if (!s.fila.length) {
      const prox = todosCartoes().map((c) => E.cartoes[c.chave]).filter(Boolean).map((x) => x.proxima).sort()[0];
      return { html: cab + `<div class="cartao centro" style="padding:30px"><div style="font-size:3rem">✅</div><h2>${s.feitos ? 'Revisão de hoje feita!' : 'Nada para revisar agora'}</h2><p class="mudo">${s.feitos ? 'Você revisou ' + s.feitos + ' cartão(ões). ' : ''}${prox ? 'Próxima revisão: ' + fmtData(prox) + '.' : ''}</p>
        <button class="btn" data-acao="revisao-extra">Revisar mais alguns mesmo assim</button></div>` };
    }
    const c = s.fila[0];
    const st = E.cartoes[c.chave];
    return { html: cab + `<div class="linha" style="margin-bottom:10px"><span class="mudo pequeno">${s.fila.length} na fila · ${c.d.icone} ${esc(c.d.nome)}</span><span class="espaco"></span><span class="etiqueta">${st ? 'Caixa ' + st.caixa : 'Novo'}</span></div>
      <div class="flashcard ${s.virado ? 'virado' : ''}" data-acao="virar" role="button" tabindex="0" aria-label="Virar o cartão" onclick=""><div class="giro">
        <div class="face frente"><small>Clique para ver a resposta</small>${seguro(c.f.frente)}</div>
        <div class="face verso"><small>Resposta</small>${seguro(c.f.verso)}</div></div></div>
      <div class="linha" style="justify-content:center;margin-top:18px">${s.virado ? `<button class="btn perigo" data-acao="cartao" data-ok="0">✖ Não lembrei</button><button class="btn primario" data-acao="cartao" data-ok="1">✔ Lembrei</button>` : '<button class="btn primario" data-acao="virar">Mostrar resposta<span class="so-teclado"> (espaço)</span></button>'}</div>` };
  }
  function responderCartao(ok) {
    const s = sessao; const c = s.fila.shift();
    const st = E.cartoes[c.chave] || { caixa: 0 };
    if (ok) { st.caixa = Math.min(st.caixa + 1, INTERVALOS_REVISAO.length); st.proxima = somarDias(INTERVALOS_REVISAO[st.caixa - 1]); }
    else { st.caixa = 1; st.proxima = somarDias(1); s.fila.push(c); }
    E.cartoes[c.chave] = st;
    E.contadores.cartoesRevisados++;
    s.feitos++; s.virado = false;
    ganharXP(2);
    checarConquistas();
    salvar();
  }
  function pgCartoesDisc(d) {
    const ch = 'cartoes:' + d.id;
    if (!sessao || sessao.chave !== ch) sessao = { chave: ch, i: 0, virado: false };
    const s = sessao; const f = d.flashcards[s.i];
    if (!f) return { html: cabDisc(d, 'flashcards') + '<div class="cartao">Sem cartões nesta disciplina.</div>' };
    return { html: cabDisc(d, 'flashcards') + `<p class="mudo centro">Folheie os cartões para estudar. Eles também entram na <a href="#/revisao">Revisão</a> com repetição espaçada.</p>
      <div class="flashcard ${s.virado ? 'virado' : ''}" data-acao="virar" role="button" tabindex="0" aria-label="Virar o cartão" onclick=""><div class="giro"><div class="face frente"><small>${s.i + 1} de ${d.flashcards.length}</small>${seguro(f.frente)}</div><div class="face verso"><small>Resposta</small>${seguro(f.verso)}</div></div></div>
      <div class="linha" style="justify-content:center;margin-top:16px"><button class="btn" data-acao="cartao-nav" data-d="-1" ${s.i === 0 ? 'disabled' : ''}>← Anterior</button><button class="btn" data-acao="virar">Virar</button><button class="btn" data-acao="cartao-nav" data-d="1" ${s.i === d.flashcards.length - 1 ? 'disabled' : ''}>Próximo →</button></div>` };
  }
  function pgErros() {
    const lista = questoesErradas();
    const cab = `<div class="migalha"><a href="#/revisao">Revisão</a></div><div class="titulo-pagina"><span class="icone">❌</span><div><h1>Revisar meus erros</h1><p>Questões que você mais errou do que acertou. Acertando, elas saem desta lista.</p></div></div>`;
    if (!lista.length && !(sessao && sessao.chave === 'erros')) return { html: cab + '<div class="cartao centro">🎉 Nenhum erro pendente. Mandou bem!</div>' };
    if (!sessao || sessao.chave !== 'erros') iniciarTreino('erros', lista, 10, 'Revisão de erros', '#/revisao');
    return { html: cab + htmlTreino() };
  }

  // ------------------------------------------------------------
  //  Laboratório (editor livre)
  // ------------------------------------------------------------
  const CODIGO_LAB = `// Laboratório: escreva qualquer JavaScript e clique em Executar.
// Use console.log() para ver resultados.

const nome = "Dev";
const notas = [8, 6.5, 9, 7];

let soma = 0;
for (const nota of notas) {
  soma = soma + nota;
}
const media = soma / notas.length;

console.log("Olá, " + nome + "!");
console.log("Sua média é", media.toFixed(1));
console.log(media >= 7 ? "Aprovado(a) ✔" : "Reprovado(a) ✖");
`;
  const EXEMPLOS_LAB = {
    js: CODIGO_LAB,
    python: `# Laboratório de Python: escreva e clique em Executar.
# Use print() para ver resultados.

nome = input("Qual é o seu nome? ")
notas = [8, 6.5, 9, 7]

media = sum(notas) / len(notas)

print(f"Olá, {nome}!")
print(f"Sua média é {media:.1f}")

if media >= 7:
    print("Aprovado(a)")
else:
    print("Reprovado(a)")
`,
    sql: `-- Laboratório de SQL. Já existem quatro tabelas: clientes, pedidos, contas e alunos.
-- Cada execução começa do zero, então pode mexer sem medo.

SELECT * FROM clientes;

-- Quanto cada cliente gastou
SELECT clientes.nome, SUM(pedidos.valor) AS total
FROM pedidos
JOIN clientes ON clientes.id = pedidos.cliente_id
GROUP BY clientes.nome
ORDER BY total DESC;
`,
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: sans-serif; background: #fff4dd; padding: 24px; }
    h1 { color: #8a5200; }
    button { padding: 10px 18px; font-size: 16px; }
  </style>
</head>
<body>
  <h1>Minha primeira página</h1>
  <p>Cliques: <strong id="total">0</strong></p>
  <button id="botao">Clique em mim</button>

  <script>
    let cliques = 0;
    document.querySelector("#botao").addEventListener("click", () => {
      cliques = cliques + 1;
      document.querySelector("#total").textContent = cliques;
    });
  </script>
</body>
</html>
`
  };
  const IDEIAS_LAB = {
    js: ['Mude os valores das notas.', 'Crie uma função que diz se um número é primo.', 'Faça a tabuada do 7 com for.'],
    python: ['Mude a lista de notas e veja a média.', 'Sorteie um número com random.randint(1, 10).', 'Conte as vogais de uma palavra.'],
    sql: ['Mostre só os clientes de Recife.', 'Insira um pedido novo e liste de novo.', 'Descubra o pedido de maior valor.'],
    html: ['Troque as cores do fundo e do título.', 'Coloque uma lista das suas músicas favoritas.', 'Faça o botão zerar a contagem.']
  };
  const codigoLab = (l) => (l === 'js' ? (E.lab != null ? E.lab : CODIGO_LAB) : (E.labs[l] != null ? E.labs[l] : EXEMPLOS_LAB[l]));
  function guardarLab(l, v) { if (l === 'js') E.lab = v; else E.labs[l] = v; salvar(); }
  function pgLab() {
    const l = EXEMPLOS_LAB[E.labLing] ? E.labLing : 'js';
    return { largo: true, html: `<div class="titulo-pagina"><span class="icone">🧪</span><div><h1>Laboratório</h1><p>Seu espaço livre para experimentar. Teste ideias das aulas, quebre coisas e veja o que acontece. Nada aqui vale nota.</p></div></div>
      <div class="linguas" role="group" aria-label="Linguagem">${Object.keys(EXEMPLOS_LAB).map((k) => `<button class="lingua ${k === l ? 'ativa' : ''}" aria-pressed="${k === l}" data-acao="lab-lingua" data-ling="${k}">${Motores.NOMES[k]}</button>`).join('')}</div>
      <div class="bloco-codigo"><div class="cab"><span>${Motores.NOMES[l]}</span><span class="espaco"></span><span class="so-largo so-teclado">Ctrl+Enter executa</span><button class="btn-mini cinza" data-acao="lab-limpar">Limpar resultado</button><button class="btn-mini cinza" data-acao="lab-exemplo">Exemplo</button><button class="btn-mini" data-acao="executar" data-alvo="lab-editor">▶ Executar</button></div>
      <textarea class="editavel" id="lab-editor" data-ling="${l}" aria-label="Seu código" spellcheck="false">${esc(codigoLab(l))}</textarea>
      ${l === 'python' ? htmlEntradas('lab-editor', codigoLab(l), E.labs.entradas != null ? E.labs.entradas : (E.nome || 'Dev').split(' ')[0]) : ''}
      <div class="saida" id="lab-editor-saida"><span class="info">O resultado aparece aqui.</span></div></div>
      <div class="grade grade-2" style="margin-top:16px">
        <div class="cartao"><strong>Ideias para testar</strong><ul class="mudo" style="margin:8px 0 0;padding-left:1.2em">${IDEIAS_LAB[l].map((x) => '<li>' + x + '</li>').join('')}</ul></div>
        <div class="cartao"><strong>Deu erro?</strong><p class="mudo" style="margin:8px 0 0">Leia a mensagem com calma. O jogo explica em português o que cada erro costuma ser. Seu código fica salvo sozinho.</p></div>
      </div>` };
  }
  async function executarLivre(alvo) {
    const ta = document.getElementById(alvo);
    const saida = document.getElementById(alvo + '-saida');
    if (!ta || !saida || ta.dataset.rodando) return;
    const ling = ta.dataset.ling || 'js';
    saida.classList.remove('escondido');
    if (alvo === 'lab-editor') { E.contadores.labExecucoes++; E.contadores.linguasRodadas[ling] = 1; checarConquistas(); salvar(); }
    if (ling === 'html') { Motores.mostrarPagina(saida, ta.value); return; }
    saida.innerHTML = `<span class="info">${ling !== 'js' && Motores.disponivel(ling) && !Motores.pronto(ling) ? 'Ligando o ' + Motores.NOMES[ling] + ' (só na primeira vez)...' : 'Executando...'}</span>`;
    let primeira = true;
    const limpar = () => { if (primeira) { saida.innerHTML = ''; primeira = false; } };
    const linha = (cls, texto) => { const div = document.createElement('div'); div.className = cls; div.textContent = texto; saida.appendChild(div); };
    let linhas = 0;
    const aoLog = (l) => { limpar(); linhas++; if (linhas <= 1000) linha(l.nivel, l.texto); else if (linhas === 1001) linha('aviso', '(muita coisa na saída, parei de mostrar aqui)'); };
    ta.dataset.rodando = '1';
    let r;
    try {
      const ent = document.getElementById(alvo + '-entradas');
      r = ling === 'js' ? await Executor.executar(ta.value, { aoLog }) : await Motores.executar(ling, { codigo: ta.value, entradas: ent && ent.value.trim() ? ent.value.replace(/\n+$/, '').split('\n') : [] }, aoLog);
    } finally { delete ta.dataset.rodando; }
    limpar();
    (r.tabelas || []).forEach((t) => {
      const d = document.createElement('div');
      d.innerHTML = `<table><tr>${t.colunas.map((c) => '<th>' + esc(c) + '</th>').join('')}</tr>${t.linhas.map((x) => '<tr>' + x.map((v) => (v == null ? '<td class="nulo">NULL</td>' : '<td>' + esc(v) + '</td>')).join('') + '</tr>').join('')}</table>${t.linhas.length ? '' : '<span class="info">Nenhuma linha encontrada.</span>'}`;
      saida.appendChild(d);
    });
    if (r.vazias) linha('info', 'Usei as tabelas de exemplo vazias, porque seus números já existiam nelas.');
    if (r.tempoEsgotado) linha('erro', '⏱ O código demorou demais e foi interrompido. Há um laço que nunca termina?');
    else if (r.erroGeral) linha('erro', '✖ ' + r.erroGeral + '\n' + (ling === 'js' ? Executor.explicarErro(r.erroGeral) : Motores.explicar(ling, r.erroGeral)));
    else if (ling === 'sql') { if (r.mudou) linha('info', '✔ Pronto! ' + r.mudou + (r.mudou === 1 ? ' linha alterada.' : ' linhas alteradas.')); else if (!r.tabelas.length) linha('info', '✔ Comando executado. Use SELECT para ver os dados.'); }
    else if (!r.logs.length) linha('info', 'O programa rodou, mas não mostrou nada. Use ' + (ling === 'python' ? 'print()' : 'console.log()') + ' para mostrar.');
  }

  // ------------------------------------------------------------
  //  Boletim
  // ------------------------------------------------------------
  function mapaEstudo() {
    const semanas = 26; const hj = new Date(); const ini = new Date(); ini.setDate(hj.getDate() - hj.getDay() - (semanas - 1) * 7);
    let s = '';
    for (let i = 0; i < semanas * 7; i++) {
      const dt = new Date(ini); dt.setDate(ini.getDate() + i);
      const xp = E.dias[hoje(dt)] || 0; const f = xp / E.metaDiaria;
      s += `<i class="${hoje(dt) > hoje() ? 'futuro' : !xp ? '' : f >= 1 ? 'n3' : f >= .5 ? 'n2' : 'n1'}" title="${fmtData(hoje(dt))}: ${xp} XP"></i>`;
    }
    return '<div class="mapa">' + s + '</div>';
  }
  function pgBoletim() {
    const media = cr();
    const totalH = OBRIGATORIAS.length * 80 + ELETIVAS.length * 40;
    const linhaBoletim = (d) => {
      const ex = E.exercicios[d.id]; const p = E.provas[d.id]; const st = situacao(d);
      const pratica = d.desafios.length ? desafiosFeitos(d) + '/' + d.desafios.length : d.praticas.length ? praticasFeitas(d) + '/' + d.praticas.length : '—';
      return `<tr><td>${d.icone} <a href="#/d/${d.id}">${esc(d.nome)}</a></td><td>${aulasFeitas(d)}/${d.aulas.length}</td><td>${ex && ex.respondidas ? Math.round((ex.acertos / ex.respondidas) * 100) + '% de ' + ex.respondidas : '—'}</td>
        <td>${pratica}</td><td>${p ? p.tentativas : 0}</td><td><strong>${fmtNota(notaDisc(d))}</strong></td><td><span class="etiqueta ${st.cls}">${st.txt}</span></td></tr>`;
    };
    const fracas = C.disciplinas.map((d) => ({ d, ex: E.exercicios[d.id] })).filter((x) => x.ex && x.ex.respondidas >= 5).map((x) => ({ d: x.d, pct: x.ex.acertos / x.ex.respondidas })).sort((a, b) => a.pct - b.pct).slice(0, 3);
    return { html: `<div class="titulo-pagina"><span class="icone">📊</span><div style="flex:1"><h1>Boletim Acadêmico</h1><p>${esc(E.nome)} · Curso de Desenvolvimento de Software · matrícula desde ${fmtData(E.criadoEm)}</p></div>
      <button class="btn nao-imprimir" data-acao="imprimir">Imprimir</button></div>
      <div class="grade grade-4">
        <div class="cartao"><div class="mudo pequeno">Média geral (CR)</div><div class="numero-grande ${media != null && media >= NOTA_MINIMA ? 'ok' : ''}">${fmtNota(media)}</div></div>
        <div class="cartao"><div class="mudo pequeno">Disciplinas aprovadas</div><div class="numero-grande">${OBRIGATORIAS.filter(discAprovada).length}/${OBRIGATORIAS.length}</div><div class="mudo pequeno">+ ${ELETIVAS.filter(discAprovada).length}/${ELETIVAS.length} eletivas</div></div>
        <div class="cartao"><div class="mudo pequeno">Carga horária cumprida</div><div class="numero-grande">${OBRIGATORIAS.filter(discAprovada).length * 80 + ELETIVAS.filter(discAprovada).length * 40}h</div><div class="mudo pequeno">de ${totalH}h (80h por obrigatória, 40h por eletiva)</div></div>
        <div class="cartao"><div class="mudo pequeno">TCC</div><div class="numero-grande">${E.tcc ? fmtNota(E.tcc.melhor) : '—'}</div></div>
      </div>
      <div class="cartao" style="margin-top:16px;overflow-x:auto"><table class="tabela">
        <tr><th>Disciplina</th><th>Aulas</th><th>Exercícios (acerto)</th><th>Desafios / práticas</th><th>Tentativas</th><th>Nota</th><th>Situação</th></tr>
        ${SEMESTRES.map((s) => `<tr class="sub"><td colspan="7">${s.n}º semestre ${semestreConcluido(s) ? '✔' : ''}</td></tr>` + s.disciplinas.map(linhaBoletim).join('')).join('')}
        ${ELETIVAS.length ? `<tr class="sub"><td colspan="7">🌐 Eletivas — Trilha de Linguagens</td></tr>` + ELETIVAS.map(linhaBoletim).join('') : ''}
      </table></div>
      <div class="cartao"><h3>Seus dias de estudo</h3><p class="mudo pequeno">Cada quadrado é um dia dos últimos 6 meses. Quanto mais forte a cor, mais você estudou.</p>${mapaEstudo()}</div>
      ${fracas.length ? `<div class="cartao"><h3>Onde focar</h3><p class="mudo">Disciplinas com menor taxa de acerto nos exercícios:</p>${fracas.map((x) => `<div class="linha" style="margin:6px 0"><span style="width:240px">${x.d.icone} ${esc(x.d.nome)}</span><div class="progresso" style="flex:1"><div style="width:${Math.round(x.pct * 100)}%"></div></div><strong>${Math.round(x.pct * 100)}%</strong><a class="btn pequeno nao-imprimir" href="#/d/${x.d.id}/exercicios">Treinar</a></div>`).join('')}</div>` : ''}` };
  }

  // ------------------------------------------------------------
  //  Conquistas, mensagens, configurações
  // ------------------------------------------------------------
  function pgConquistas() {
    const n = Object.keys(E.conquistas).length;
    return { html: `<div class="titulo-pagina"><span class="icone">🏆</span><div><h1>Conquistas</h1><p>${n} de ${CONQUISTAS.length} desbloqueadas.</p></div></div>
      <div class="grade grade-3">${CONQUISTAS.map((c) => `<div class="cartao conquista ${E.conquistas[c.id] ? '' : 'bloqueada'}"><div class="emoji">${c.emoji}</div><div><strong>${c.titulo}</strong><div class="mudo pequeno">${c.desc}</div>${E.conquistas[c.id] ? `<div class="ok pequeno">✔ ${fmtData(E.conquistas[c.id])}</div>` : ''}</div></div>`).join('')}</div>` };
  }
  function pgMensagens() {
    const html = `<div class="titulo-pagina"><span class="icone">✉️</span><div><h1>Mensagens</h1><p>Recados da faculdade e da empresa.</p></div></div>
      ${E.mensagens.map((m) => `<div class="cartao mensagem ${m.lida ? '' : 'nova'}"><div class="de">${esc(m.de)} · ${fmtData(m.data)} ${m.lida ? '' : '<span class="etiqueta amarela">Nova</span>'}</div><h3 style="margin:4px 0 8px">${esc(m.assunto)}</h3>${m.html}</div>`).join('') || '<div class="cartao">Nenhuma mensagem.</div>'}`;
    const algumaNova = E.mensagens.some((m) => !m.lida);
    E.mensagens.forEach((m) => { m.lida = true; });
    if (algumaNova) salvar();
    return { html };
  }
  function htmlNuvem() {
    if (!Nuvem.existe) return '';
    if (!Nuvem.ligado()) return `<div class="cartao" id="cartao-nuvem"><h3>Jogar no notebook e no celular</h3><p class="mudo">Ligue os aparelhos uma vez e o progresso passa sozinho de um para o outro. Vão para a internet só o seu nome no jogo e o seu progresso.</p>
        <div class="linha"><button class="btn primario" data-acao="nuvem-criar">Ligar outro aparelho</button><button class="btn" data-acao="nuvem-entrar">Tenho um código</button></div></div>`;
    return `<div class="cartao" id="cartao-nuvem"><h3>Jogar no notebook e no celular</h3><p><strong class="ok">✔ Aparelhos ligados.</strong> <span class="mudo" id="nuvem-estado">${esc(Nuvem.textoEstado())}</span></p>
        <div class="linha"><button class="btn primario" data-acao="nuvem-codigo">Ligar outro aparelho</button><button class="btn" data-acao="nuvem-desligar">Desligar este aparelho</button><button class="btn perigo" data-acao="nuvem-apagar">Apagar da internet</button></div></div>`;
  }
  // Mostra o código para digitar no outro aparelho.
  function mostrarCodigo(c) {
    const site = 'erik221821.github.io/carreira-dev';
    abrirModal(`<div class="janela centro"><h2>Digite este código no outro aparelho</h2><div class="codigo-ligar">${c.codigo.slice(0, 4)} ${c.codigo.slice(4)}</div>
      <ol style="text-align:left"><li>Abra o Carreira Dev no outro aparelho, pelo ícone.</li><li>Toque em <strong>Tenho um código</strong> (na primeira tela ou em Ajustes).</li><li>Digite o código acima.</li></ol>
      <p class="mudo pequeno">Vale por 10 minutos e uma vez só. Não mostre para outras pessoas. Ainda não tem o jogo lá? ${site}</p><button class="btn primario" data-acao="fechar-modal">Pronto</button></div>`);
  }
  function pedirCodigo() {
    abrirModal(`<div class="janela"><h2>Ligar este aparelho</h2><p class="mudo">No aparelho onde você já joga, abra Ajustes e toque em <strong>Ligar outro aparelho</strong>. Depois digite aqui o código que aparecer.</p>
      ${E ? '<p class="mudo">O progresso deste aparelho será juntado com o do outro. Nada se perde.</p>' : ''}
      <form id="form-codigo"><div class="campo"><label for="codigo-ligar">Código</label><input id="codigo-ligar" class="codigo-digitar" maxlength="9" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="ABCD 2345"></div><p class="falha" id="codigo-erro" role="alert"></p>
      <div class="linha"><span class="espaco"></span><button type="button" class="btn" data-acao="fechar-modal">Cancelar</button><button class="btn primario">Ligar</button></div></form></div>`);
    $('#codigo-ligar').focus();
    $('#form-codigo').addEventListener('submit', async (e) => {
      e.preventDefault(); const b = $('#form-codigo .primario'); const erro = $('#codigo-erro'); const cod = $('#codigo-ligar').value.replace(/[^A-Za-z0-9]/g, '');
      if (cod.length !== 8) { erro.textContent = 'O código tem 8 letras e números.'; return; }
      b.disabled = true; erro.textContent = '';
      try { const veio = await Nuvem.entrar(cod); if (veio) { E = migrar(veio); salvar(true); sessao = null; ir('#/painel'); } fecharModal(); render(); aviso('Pronto! Aparelhos ligados.'); Efeitos.som('nivel'); }
      catch (x) { b.disabled = false; erro.textContent = x.message; }
    });
  }
  // Chegou progresso do outro aparelho: atualiza a tela sem atrapalhar prova ou digitação.
  function chegouDaNuvem(mudou) {
    const digitando = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    const ocupado = digitando || (sessao && sessao.inicio && !sessao.entregue) || (sessao && (sessao.testando || sessao.escolha !== undefined)) || $('textarea[data-rodando]') || $('dialog[open]') || $('#modal:not(.escondido)') || Efeitos.estaLendo();
    if (!mudou) { if (!ocupado) redesenhar(); return; }
    if (ocupado) return;
    aposProgresso(); redesenhar(); aviso('Progresso atualizado do outro aparelho ✔');
  }
  const escolha = (nome, chave, ops) => `<div class="campo"><strong>${nome}</strong><div class="escolhas">${ops.map(([v, t]) => `<button class="lingua ${E.config[chave] === v ? 'ativa' : ''}" aria-pressed="${E.config[chave] === v}" data-acao="config" data-chave="${chave}" data-valor="${v}">${t}</button>`).join('')}</div></div>`;
  function pgConfig() {
    return { html: `<div class="titulo-pagina"><span class="icone">⚙️</span><div><h1>Ajustes</h1><p>Deixe o jogo do seu jeito.</p></div></div>
      ${Celular.convite()}<div class="cartao"><h3>Aparência e som</h3>
        ${escolha('Cores', 'tema', [['noite', 'Noite'], ['dia', 'Dia']])}
        ${escolha('Tamanho da letra', 'letra', [['normal', 'Normal'], ['grande', 'Grande'], ['maior', 'Maior']])}
        ${escolha('Sons', 'som', [[true, 'Ligados'], [false, 'Desligados']])}</div>
      <div class="cartao"><h3>Seu perfil</h3>
        <div class="campo"><label for="cfg-nome">Nome</label><input id="cfg-nome" value="${esc(E.nome)}" maxlength="40"></div>
        <div class="campo"><label for="cfg-meta">Meta diária</label><select id="cfg-meta">${[[60, 'Leve · 60 XP'], [120, 'Normal · 120 XP'], [250, 'Intenso · 250 XP']].map(([v, t]) => `<option value="${v}" ${E.metaDiaria === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
        <button class="btn primario" data-acao="salvar-perfil">Salvar</button></div>
      <div class="cartao"><h3>Modo livre</h3><p class="mudo">Libera todas as disciplinas, provas e missões, sem precisar seguir a ordem. Útil para estudar um assunto específico da faculdade. A carreira (cargos) continua dependendo das notas.</p>
        <label class="linha"><input type="checkbox" id="cfg-livre" ${E.config.modoLivre ? 'checked' : ''} data-acao="modo-livre"> Ativar modo livre</label></div>
      ${htmlNuvem()}
      <div class="cartao"><h3>Backup do progresso</h3><p class="mudo">${APP ? 'O aplicativo salva sozinho neste computador e guarda uma cópia de cada um dos últimos 14 dias. Para levar o progresso para outro lugar, exporte e importe o arquivo.' : 'O progresso fica salvo neste navegador. Para levar para o aplicativo ou para outro computador, exporte aqui e importe lá.'}</p>${APP ? '<button class="btn" style="margin-bottom:10px" data-acao="abrir-copias">Abrir a pasta das cópias</button>' : ''}
        <div class="linha"><button class="btn" data-acao="exportar">⬇ Exportar progresso</button><label class="btn">⬆ Importar progresso<input type="file" accept=".json,application/json,text/plain,application/octet-stream" id="importar" hidden></label></div></div>
      <div class="cartao"><h3>Sobre o conteúdo</h3><p class="mudo">${C.disciplinas.length} disciplinas · ${C.disciplinas.reduce((t, d) => t + d.aulas.length, 0)} aulas · ${C.disciplinas.reduce((t, d) => t + d.questoes.length, 0)} questões · ${C.disciplinas.reduce((t, d) => t + d.desafios.length, 0)} desafios de código · ${C.disciplinas.reduce((t, d) => t + d.praticas.length, 0)} práticas de completar código · ${ELETIVAS.length} disciplinas de linguagens · ${C.disciplinas.reduce((t, d) => t + d.flashcards.length, 0)} cartões · ${MISSOES.length} missões.</p>
        <p class="mudo pequeno">A grade foi inspirada nas matrizes curriculares de cursos de Análise e Desenvolvimento de Sistemas e no que empresas pedem de desenvolvedores iniciantes. Os nomes de empresa e pessoas são fictícios.</p></div>
      <div class="cartao"><h3 class="falha">Recomeçar do zero</h3><p class="mudo">${APP ? 'Apaga o progresso e volta para a matrícula. As cópias de segurança continuam guardadas.' : 'Apaga todo o progresso deste navegador. Não tem volta (a menos que você tenha exportado).'}</p><button class="btn perigo" data-acao="reiniciar">Apagar progresso</button></div>`,
      depois: () => { $('#importar').addEventListener('change', importarArquivo); } };
  }
  async function exportar() {
    const texto = JSON.stringify(E, null, 2);
    try { if (await Celular.compartilhar('carreira-dev-progresso-' + hoje() + '.json', texto)) return; } catch (e) { aviso('Não consegui exportar agora. Tente de novo.', 'erro'); return; }
    const blob = new Blob([texto], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'carreira-dev-progresso-' + hoje() + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function importarArquivo(e) {
    const arq = e.target.files[0];
    if (!arq) return;
    const leitor = new FileReader();
    leitor.onload = () => {
      try {
        const dados = JSON.parse(leitor.result);
        if (!dados || typeof dados.xp !== 'number' || !dados.aulas) throw new Error('formato');
        E = migrar(dados); salvar(true); sessao = null; Nuvem.esquecerBase();
        aviso('Progresso importado ✔');
        ir('#/painel'); render();
      } catch (err) { aviso('Esse arquivo não é um progresso válido do Carreira Dev.', 'erro'); }
    };
    leitor.readAsText(arq);
  }

  // ------------------------------------------------------------
  //  Editores de código: Tab e Ctrl+Enter
  // ------------------------------------------------------------
  // Cada caixa de código ganha números de linha e cores: o texto colorido fica
  // desenhado atrás, e a caixa de digitar (transparente) fica por cima.
  function vestirEditor(ta) {
    const ling = ta.dataset.ling || 'js';
    const caixa = document.createElement('div'); caixa.className = 'caixa-editor';
    caixa.innerHTML = '<div class="numeros" aria-hidden="true"></div><div class="area"><pre class="realce" aria-hidden="true"></pre></div>';
    Celular.aspasRetas(ta); // antes de pintar, para a cor sair certa
    ta.replaceWith(caixa);
    const [numeros, area] = caixa.children; const pre = area.firstChild; area.appendChild(ta);
    const pintar = () => {
      pre.innerHTML = realcar(ta.value, Motores.NOMES[ling] || ling) + '\n';
      const n = ta.value.split('\n').length;
      numeros.textContent = Array.from({ length: n }, (_, i) => i + 1).join('\n') + '\n\n';
      numeros.style.width = String(n).length + 'ch';
      const ent = document.getElementById(ta.id + '-caixa-entradas');
      if (ent) ent.classList.toggle('escondido', !/\binput\s*\(/.test(ta.value));
      rolar();
    };
    const rolar = () => { pre.scrollTop = numeros.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; };
    ta.addEventListener('input', pintar); ta.addEventListener('scroll', rolar);
    pintar();
  }
  function ligarEditores() {
    $$('textarea.editor, textarea.editavel').forEach((ta) => {
      vestirEditor(ta);
      const recuoBase = ta.dataset.ling === 'python' ? '    ' : '  ';
      ['autocapitalize', 'autocorrect', 'autocomplete'].forEach((x) => ta.setAttribute(x, 'off'));
      Celular.teclado(ta, recuoBase);
      // insertText mantém o Ctrl+Z funcionando
      const inserir = (texto) => document.execCommand('insertText', false, texto);
      ta.addEventListener('keydown', (e) => {
        if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); inserir(recuoBase); }
        else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          if (ta.id === 'editor-desafio') { const b = $('[data-acao="testar"]'); if (b) b.click(); }
          else executarLivre(ta.id);
        } else if (e.key === 'Enter') {
          // mantém o recuo da linha anterior e aumenta depois de { [ ( ou, em Python, de :
          const linha = ta.value.slice(0, ta.selectionStart).split('\n').pop();
          const abre = ta.dataset.ling === 'python' ? /[:{[(]\s*(#.*)?$/ : /[{[(]\s*$/;
          const recuo = (linha.match(/^\s*/) || [''])[0] + (abre.test(linha) ? recuoBase : '');
          if (recuo) { e.preventDefault(); inserir('\n' + recuo); }
        }
      });
    });
    const ent = $('#lab-editor-entradas');
    if (ent) ent.addEventListener('input', () => { E.labs.entradas = ent.value; salvar(); });
    const ed = $('#editor-desafio');
    if (ed) ed.addEventListener('input', () => { const st = E.desafios[ed.dataset.id] || (E.desafios[ed.dataset.id] = { tentativas: 0 }); st.codigo = ed.value; salvar(); });
    const lab = $('#lab-editor');
    if (lab) lab.addEventListener('input', () => { guardarLab(lab.dataset.ling, lab.value); });
  }

  // ------------------------------------------------------------
  //  Ações (cliques)
  // ------------------------------------------------------------
  const ACOES = {
    'fechar-modal': () => fecharModal(),
    'executar': (el) => executarLivre(el.dataset.alvo),
    'restaurar': (el) => { const ta = document.getElementById(el.dataset.alvo); ta.value = ta.dataset.original; ta.dispatchEvent(new Event('input')); const s = document.getElementById(el.dataset.alvo + '-saida'); s.classList.add('escondido'); },
    'check': (el) => {
      const k = el.dataset.k; const i = Number(el.dataset.i);
      if (sessao.checks[k] !== undefined) return;
      sessao.checks[k] = i;
      const certo = i === sessao.questoes[k].correta;
      Efeitos.som(certo ? 'certo' : 'erro');
      if (certo) { E.contadores.checksCertos++; ganharXP(5); }
      $('#check-' + k).innerHTML = htmlCheck(k);
      const total = Object.keys(sessao.questoes).length; const feitas = Object.keys(sessao.checks).length;
      const b = $('#btn-concluir'); if (b && feitas >= total) b.disabled = false;
      const inf = $('#info-checks'); if (inf && feitas < total) inf.textContent = 'Faltam ' + (total - feitas) + ' pergunta(s) rápida(s).'; else if (inf) inf.textContent = 'Tudo respondido. Pode concluir!';
    },
    'concluir-aula': (el) => {
      const d = DISC[el.dataset.disc]; const aid = el.dataset.aula;
      if (!E.aulas[aid]) { E.aulas[aid] = new Date().toISOString(); ganharXP(50, 'aula concluída'); Efeitos.som('certo'); }
      aposProgresso();
      const idx = d.aulas.findIndex((a) => a.id === aid);
      const prox = d.aulas[idx + 1];
      if (prox) ir('#/d/' + d.id + '/aula/' + prox.id);
      else {
        abrirModal(`<div class="janela festa"><div class="grande-emoji">📖</div><h2>Todas as aulas de ${esc(d.nome)} concluídas!</h2><p>A prova está liberada. Antes dela, treine nos exercícios${d.desafios.length ? ' e resolva os desafios de código' : ''}.</p>
          <div class="linha" style="justify-content:center"><a class="btn primario" href="#/d/${d.id}/exercicios" data-acao="fechar-modal">Fazer exercícios</a><a class="btn" href="#/d/${d.id}/prova" data-acao="fechar-modal">Ir para a prova</a></div></div>`);
        ir('#/d/' + d.id);
      }
    },
    'treino': (el) => {
      const s = sessao; if (s.escolha !== undefined) return;
      s.escolha = Number(el.dataset.i);
      const q = s.questoes[s.i]; const ok = s.escolha === q.correta;
      const antes = E.questoes[q.chave];
      registrarResposta(q.chave, ok);
      Efeitos.som(ok ? 'certo' : 'erro');
      const ex = E.exercicios[q.disc] || (E.exercicios[q.disc] = { respondidas: 0, acertos: 0 });
      ex.respondidas++; if (ok) { ex.acertos++; s.acertos++; ganharXP(antes && antes.a > 0 ? 2 : 10); }
      salvar(); redesenhar();
    },
    'treino-proxima': () => { const s = sessao; s.i++; s.escolha = undefined; if (s.i >= s.questoes.length) { s.fim = true; checarConquistas(); } redesenhar(); },
    'treino-de-novo': () => { sessao = null; redesenhar(); },
    'dica': () => { sessao.mostrarDica = true; redesenhar(); },
    'ver-solucao': async (el) => {
      const st = E.desafios[el.dataset.id] || (E.desafios[el.dataset.id] = { tentativas: 0 });
      if (!st.concluido && !st.viuSolucao && !await Efeitos.perguntar({ titulo: 'Ver a solução agora?', texto: 'Tentar sozinho(a) é como se aprende de verdade. Se ver antes de resolver, o desafio vale metade do XP.', sim: 'Ver a solução', nao: 'Tentar mais um pouco' })) return;
      st.viuSolucao = true; sessao.mostrarSolucao = true; salvar(); redesenhar();
    },
    'resetar-desafio': async (el) => {
      if (!await Efeitos.perguntar({ titulo: 'Recomeçar este desafio?', texto: 'O código que você escreveu aqui será apagado.', sim: 'Recomeçar', nao: 'Manter meu código' })) return;
      const d = DISC[rota()[1]]; const x = d.desafios.find((y) => y.id === el.dataset.id);
      if (E.desafios[x.id]) delete E.desafios[x.id].codigo;
      const ed = $('#editor-desafio'); ed.value = x.codigoInicial; ed.dispatchEvent(new Event('input')); salvar();
    },
    'testar': (el) => testarDesafio(el.dataset.disc, el.dataset.id),
    'verificar-pratica': (el) => verificarPratica(el.dataset.disc, el.dataset.id, false),
    'respostas-pratica': (el) => verificarPratica(el.dataset.disc, el.dataset.id, true),
    'comecar-prova': () => { sessao.inicio = Date.now(); redesenhar(); },
    'prova-ir': (el) => { const i = Number(el.dataset.i); if (i >= 0 && i < sessao.questoes.length) { sessao.i = i; redesenhar(); } },
    'prova-marcar': (el) => {
      const s = sessao; const n = s.i;
      s.respostas[n] = Number(el.dataset.i);
      Efeitos.som('virar');
      // só avança se a pessoa ainda está nesta mesma questão
      if (n < s.questoes.length - 1) { clearTimeout(s.avanco); s.avanco = setTimeout(() => { if (sessao === s && s.i === n && !s.entregue) { s.i++; redesenhar(); } }, 260); }
      redesenhar();
    },
    'entregar-prova': async () => {
      const falta = sessao.questoes.length - Object.keys(sessao.respostas).length;
      const s = sessao;
      if (falta > 0 && !await Efeitos.perguntar({ titulo: falta === 1 ? 'Falta 1 questão' : 'Faltam ' + falta + ' questões', texto: 'O que ficar em branco conta como erro.', sim: 'Entregar assim mesmo', nao: 'Voltar à prova' })) return;
      if (sessao !== s || s.entregue) return;
      corrigirProva(); window.scrollTo(0, 0); redesenhar();
    },
    'refazer-prova': () => { sessao = null; window.scrollTo(0, 0); redesenhar(); },
    'missao': (el) => {
      const s = sessao; if (s.escolha !== undefined) return;
      s.escolha = Number(el.dataset.i);
      const boa = s.escolha === s.etapas[s.i].correta;
      if (boa) s.acertos++;
      Efeitos.som(boa ? 'certo' : 'erro');
      redesenhar();
    },
    'missao-proxima': (el) => {
      const s = sessao; s.i++; s.escolha = undefined;
      if (s.i >= s.etapas.length) {
        s.fim = true;
        const m = MISSOES.find((x) => x.id === el.dataset.id);
        const p = s.acertos / s.etapas.length;
        const st = E.missoes[m.id];
        const antes = st ? st.melhor : 0;
        if (!st || p > st.melhor) E.missoes[m.id] = { melhor: p, data: new Date().toISOString() };
        ganharXP(Math.max(0, p - antes) * (m.xp || 80), 'missão');
        aposProgresso();
      }
      window.scrollTo(0, 0); redesenhar();
    },
    'missao-de-novo': () => { sessao = null; redesenhar(); },
    'virar': () => { sessao.virado = !sessao.virado; Efeitos.som('virar'); const f = $('.flashcard'); if (f) { f.classList.toggle('virado', sessao.virado); if (rota()[0] === 'revisao') redesenhar(); } },
    'cartao': (el) => { responderCartao(el.dataset.ok === '1'); redesenhar(); },
    'cartao-nav': (el) => { sessao.i += Number(el.dataset.d); sessao.virado = false; redesenhar(); },
    'revisao-extra': () => { sessao.fila = embaralhar(todosCartoes()).slice(0, 10); redesenhar(); },
    'lab-limpar': () => { $('#lab-editor-saida').innerHTML = ''; },
    'lab-exemplo': async () => {
      if (!await Efeitos.perguntar({ titulo: 'Trocar pelo exemplo?', texto: 'O código que está no Laboratório será substituído.', sim: 'Usar o exemplo', nao: 'Manter meu código' })) return;
      const ta = $('#lab-editor'); if (!ta) return; ta.value = EXEMPLOS_LAB[ta.dataset.ling]; ta.dispatchEvent(new Event('input'));
    },
    'lab-lingua': (el) => { E.labLing = el.dataset.ling; salvar(); render(); },
    'buscar': () => abrirBusca(),
    'instalar': () => Celular.instalar(),
    'menu': (el) => { const ab = $('.lateral').classList.toggle('aberto'); el.classList.toggle('ativo', ab); el.setAttribute('aria-expanded', ab); },
    'foco': () => alternarFoco(),
    'tema': () => { E.config.tema = E.config.tema === 'dia' ? 'noite' : 'dia'; salvar(); aplicarAparencia(); redesenhar(); },
    'som': () => { E.config.som = !E.config.som; salvar(); aplicarAparencia(); Efeitos.som('certo'); redesenhar(); },
    'config': (el) => { const v = el.dataset.valor; E.config[el.dataset.chave] = v === 'true' ? true : v === 'false' ? false : v; salvar(true); aplicarAparencia(); Efeitos.som('certo'); redesenhar(); },
    'abrir-copias': () => APP.abrirCopias(),
    'nuvem-criar': async (el) => { el.disabled = true; try { if (!Nuvem.ligado()) await Nuvem.criar(); redesenhar(); mostrarCodigo(await Nuvem.codigo()); } catch (x) { aviso(x.message, 'erro'); el.disabled = false; } },
    'nuvem-codigo': async (el) => { el.disabled = true; try { mostrarCodigo(await Nuvem.codigo()); } catch (x) { aviso(x.message, 'erro'); } el.disabled = false; },
    'nuvem-entrar': () => pedirCodigo(),
    'nuvem-desligar': async () => { if (!await Efeitos.perguntar({ titulo: 'Desligar este aparelho?', texto: 'O progresso continua aqui, mas para de passar para os outros. Para ligar de novo, você vai precisar de um código de outro aparelho ligado.', sim: 'Desligar', nao: 'Deixar ligado' })) return; Nuvem.desligar(); redesenhar(); },
    'nuvem-apagar': async () => { if (!await Efeitos.perguntar({ titulo: 'Apagar o progresso da internet?', texto: 'Cada aparelho continua com o progresso que tem, mas eles param de conversar entre si.', sim: 'Apagar da internet', nao: 'Manter', perigo: true })) return; try { await Nuvem.apagar(); aviso('Apagado da internet.'); } catch (x) { aviso(x.message, 'erro'); } redesenhar(); },
    'ouvir': () => {
      const b = $('#btn-ouvir'); const fim = () => { const x = $('#btn-ouvir'); if (x) x.textContent = '🔊 Ouvir a aula'; };
      if (Efeitos.estaLendo()) { Efeitos.calar(); fim(); return; }
      const partes = $$('.aula .bloco.texto > *, .aula .bloco.caixa').filter((x) => x.innerText.trim());
      if (Efeitos.ler(partes, fim)) b.textContent = '⏹ Parar de ouvir'; else aviso('Não achei uma voz em português neste aparelho.', 'erro');
    },
    'imprimir': () => window.print(),
    'salvar-perfil': () => { E.nome = $('#cfg-nome').value.trim() || E.nome; E.metaDiaria = Number($('#cfg-meta').value); salvar(true); aviso('Salvo ✔'); render(); },
    'modo-livre': (el) => { E.config.modoLivre = el.checked; salvar(true); aviso(el.checked ? 'Modo livre ativado' : 'Modo livre desativado'); },
    'exportar': () => exportar(),
    'reiniciar': async () => {
      if (!await Efeitos.perguntar({ titulo: 'Apagar todo o progresso?', texto: 'Aulas, notas, cargo e conquistas deste aparelho voltam ao zero.' + (Nuvem.ligado() ? ' Ele será desligado dos outros, que continuam com o progresso deles.' : ''), digitar: 'APAGAR', sim: 'Apagar tudo', nao: 'Manter meu progresso', perigo: true })) return;
      clearTimeout(timerSalvar); salvarPendente = false;
      Nuvem.desligar(); localStorage.removeItem(CHAVE_SAVE); if (APP) APP.apagar(); E = null; sessao = null; location.hash = ''; render();
    }
  };

  // ------------------------------------------------------------
  //  Foco: 25 minutos de estudo, 5 de pausa
  // ------------------------------------------------------------
  function textoFoco() {
    if (!foco) return 'Foco';
    const s = Math.max(0, Math.round((foco.fim - Date.now()) / 1000));
    return (foco.pausa ? 'Pausa ' : 'Foco ') + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
  function alternarFoco() {
    if (foco) { clearInterval(foco.relogio); foco = null; aviso('Foco encerrado.'); } else comecarFoco(false);
    redesenhar();
  }
  function comecarFoco(pausa) {
    if (foco) clearInterval(foco.relogio);
    foco = { pausa, fim: Date.now() + (pausa ? 5 : 25) * 60000 };
    aviso(pausa ? '☕ 5 minutos de pausa. Levante e beba água.' : '⏳ 25 minutos de foco. Bons estudos!');
    foco.relogio = setInterval(() => {
      if (Date.now() >= foco.fim) {
        Efeitos.som('sino');
        if (foco.pausa) { clearInterval(foco.relogio); foco = null; aviso('A pausa acabou. Bora mais um bloco?'); } else { E.contadores.focos++; ganharXP(15, 'bloco de foco'); checarConquistas(); comecarFoco(true); }
      }
      const b = $('#btn-foco'); if (b) { b.classList.toggle('ligado', !!foco); b.querySelector('span').textContent = textoFoco(); }
    }, 1000);
  }

  // ------------------------------------------------------------
  //  Busca (Ctrl+K): aulas, matérias, desafios, missões e telas
  // ------------------------------------------------------------
  const semAcento = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let indice = null;
  function montarIndice() {
    const l = [['painel', '🏠', 'Início'], ['grade', '🎓', 'Matérias'], ['linguagens', '🌐', 'Linguagens'], ['revisao', '🃏', 'Revisão'], ['erros', '❌', 'Revisar meus erros'], ['lab', '🧪', 'Laboratório'], ['missoes', '💼', 'Missões'], ['simulado', '🤝', 'Entrevista'], ['mensagens', '✉️', 'Mensagens'], ['boletim', '📊', 'Boletim'], ['conquistas', '🏆', 'Conquistas'], ['tcc', '📜', 'TCC'], ['config', '⚙️', 'Ajustes']].map(([r, ic, t]) => ({ ic, t, sub: 'Tela', link: '#/' + r }));
    C.disciplinas.forEach((d) => {
      l.push({ ic: d.icone, t: d.nome, sub: d.eletiva ? 'Linguagem' : 'Matéria do ' + d.semestre + 'º semestre', link: '#/d/' + d.id, d, resto: d.resumo });
      d.aulas.forEach((a) => l.push({ ic: '📖', t: a.titulo, sub: 'Aula de ' + d.nome, link: '#/d/' + d.id + '/aula/' + a.id, d, resto: a.conteudo.map((b) => (b.html || '').replace(/<[^>]+>/g, ' ')).join(' ') }));
      d.desafios.forEach((x) => l.push({ ic: '⌨️', t: x.titulo, sub: 'Desafio de ' + d.nome, link: '#/d/' + d.id + '/desafio/' + x.id, d }));
    });
    MISSOES.forEach((m) => l.push({ ic: '💼', t: m.titulo, sub: 'Missão', link: '#/missao/' + m.id }));
    l.forEach((x) => { x.nt = semAcento(x.t); x.nr = semAcento(x.sub + ' ' + (x.resto || '')); });
    return l;
  }
  function abrirBusca() {
    if ($('dialog[open]')) return;
    indice = indice || montarIndice();
    const dlg = document.createElement('dialog'); dlg.className = 'janela busca';
    dlg.innerHTML = '<input type="search" placeholder="O que você quer estudar?" aria-label="Buscar no jogo"><div class="achados"></div>';
    const inp = dlg.firstChild; const lista = dlg.lastChild; let sel = 0;
    const mostrar = () => {
      const ps = semAcento(inp.value).split(/\s+/).filter(Boolean);
      const achados = (ps.length ? indice.map((x) => ({ x, n: ps.every((p) => x.nt.includes(p)) ? (x.nt.startsWith(ps[0]) ? 0 : 1) : ps.every((p) => (x.nt + ' ' + x.nr).includes(p)) ? 2 : 9 })).filter((y) => y.n < 9).sort((a, b) => a.n - b.n).map((y) => y.x) : indice.slice(0, 13)).slice(0, 30);
      sel = 0;
      lista.innerHTML = achados.map((x, i) => `<a href="${x.link}" class="${i ? '' : 'ativo'}"><span>${x.ic}</span><span>${esc(x.t)}<small>${esc(x.sub)}${x.d && !discLiberada(x.d) ? ', ainda bloqueada' : ''}</small></span></a>`).join('') || '<p class="mudo centro">Nada encontrado. Tente outra palavra.</p>';
      lista.scrollTop = 0;
    };
    inp.addEventListener('input', mostrar);
    dlg.addEventListener('keydown', (e) => {
      const as = $$('a', lista);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!as.length) return; as[sel].classList.remove('ativo'); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + as.length) % as.length; as[sel].classList.add('ativo'); as[sel].scrollIntoView({ block: 'nearest' }); }
      else if (e.key === 'Enter' && document.activeElement === inp) { e.preventDefault(); if (as[sel]) as[sel].click(); }
    });
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('a')) dlg.close(); });
    dlg.addEventListener('close', () => dlg.remove());
    document.body.appendChild(dlg); mostrar(); dlg.showModal(); inp.focus();
  }


  document.addEventListener('click', (e) => {
    if (e.target.closest('.lateral.aberto a')) $('[data-acao="menu"]').click();
    const el = e.target.closest('[data-acao]');
    if (!el) return;
    const fn = ACOES[el.dataset.acao];
    if (!fn) return;
    if (el.tagName === 'A' && el.dataset.acao === 'fechar-modal') { fecharModal(); return; }
    if (el.tagName !== 'INPUT') e.preventDefault();
    fn(el);
  });
  $('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') fecharModal(); });

  // Botão voltar do Android: primeiro fecha o que está aberto. Devolve true se fechou algo.
  window.voltarCelular = () => {
    const d = $('dialog[open]'); if (d) { d.close(''); return true; }
    if ($('#modal:not(.escondido)')) { fecharModal(); return true; }
    if ($('.lateral.aberto')) { $('[data-acao="menu"]').click(); return true; }
    return false;
  };

  // Atalhos de teclado: 1–4 / A–D respondem, Enter avança, espaço vira cartão.
  document.addEventListener('keydown', (e) => {
    if (E && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); abrirBusca(); return; }
    if ($('dialog[open]')) return;
    if (e.key === 'Escape') { fecharModal(); return; }
    if (!E || !sessao || e.ctrlKey || e.metaKey || e.altKey || $('#modal:not(.escondido)')) return; // Ctrl+C não pode responder a letra C
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    const numero = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
    const r = rota()[0];
    if (numero >= 0) {
      const btn = $$('.opcao:not(:disabled)')[numero];
      if (btn) { e.preventDefault(); btn.click(); }
    } else if (e.key === 'Enter') {
      const b = $('[data-acao="treino-proxima"], [data-acao="missao-proxima"]');
      if (b) { e.preventDefault(); b.click(); }
    } else if (e.key === ' ' && (r === 'revisao' || rota()[2] === 'flashcards')) {
      e.preventDefault(); ACOES.virar();
    }
  });

  window.addEventListener('hashchange', () => { Efeitos.calar(); render(); window.scrollTo(0, 0); const m = $('main.conteudo'); if (m) m.classList.add('entrando'); });
  // Guarda o progresso ao fechar a janela.
  window.addEventListener('beforeunload', () => { if (E && salvarPendente) salvar(true); });

  render();
  if (E) aposProgresso();
  Nuvem.iniciar({ estado: () => E, guardar: () => { if (E) salvar(true); }, aplicou: chegouDaNuvem, aviso: (t) => aviso(t) });
})();
