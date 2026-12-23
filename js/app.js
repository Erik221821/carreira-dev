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

  // ------------------------------------------------------------
  //  Estado salvo
  // ------------------------------------------------------------
  let E = carregar();
  function carregar() {
    try { const t = localStorage.getItem(CHAVE_SAVE); return t ? migrar(JSON.parse(t)) : null; } catch (e) { return null; }
  }
  function migrar(s) {
    const base = novoEstado(s.nome || 'Dev', s.metaDiaria || 100);
    for (const k in base) if (s[k] === undefined) s[k] = base[k];
    return s;
  }
  function novoEstado(nome, meta) {
    return {
      versao: 1, nome, metaDiaria: meta, criadoEm: new Date().toISOString(), xp: 0,
      aulas: {}, questoes: {}, exercicios: {}, desafios: {}, praticas: {}, provas: {}, missoes: {}, cartoes: {},
      dias: {}, conquistas: {}, mensagens: [], cargoVisto: 0, tcc: null, simulados: [], lab: null,
      contadores: { cartoesRevisados: 0, labExecucoes: 0, checksCertos: 0 },
      config: { modoLivre: false }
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
      try { localStorage.setItem(CHAVE_SAVE, JSON.stringify(E)); } catch (e) { aviso('Não consegui salvar o progresso neste navegador.', 'erro'); }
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
    for (const s of SEMESTRES) { if (semestreConcluido(s)) n++; else break; }
    return n;
  }
  const semestreAtual = () => Math.min(cargoIdx() + 1, 6);
  const discLiberada = (d) => E.config.modoLivre || d.semestre <= semestreAtual();
  const provaLiberada = (d) => E.config.modoLivre || aulasFeitas(d) === d.aulas.length;
  const missaoLiberada = (m) => E.config.modoLivre || m.semestreMinimo <= semestreAtual();
  const tccLiberado = () => E.config.modoLivre || cargoIdx() >= 6;
  function situacao(d) {
    if (!discLiberada(d)) return { cls: '', txt: '🔒 Bloqueada' };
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
    cargo1: () => ({ de: 'RH · Nuvem Azul Software', assunto: 'Você foi aprovado(a) no nosso estágio!', html: `<p>Oi, ${primeiroNome()}! Gostamos muito do seu desempenho no primeiro semestre. Você começa como <strong>Estagiário(a)</strong> no time de produto, com a Carla Mendes (Tech Lead) como sua gestora.</p><p>Na aba <strong>Missões no Trabalho</strong> vão aparecer situações reais do dia a dia. Use o que aprendeu na faculdade para decidir o que fazer.</p>` }),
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
      abrirModal(`<div class="janela festa"><div class="grande-emoji">${c.emoji}</div>
        <h2>Promoção! Agora você é ${c.titulo}</h2>
        <p>${c.texto}</p>
        <p class="mudo">Salário no jogo: <strong>${fmtReal(c.salario)}</strong></p>
        ${atual < 6 ? `<p>O <strong>${atual + 1}º semestre</strong> foi liberado na Grade Curricular.</p>` : '<p>O <strong>TCC</strong> foi liberado!</p>'}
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
  function abrirModal(html) { const m = $('#modal'); m.innerHTML = html; m.classList.remove('escondido'); }
  function fecharModal() { const m = $('#modal'); m.classList.add('escondido'); m.innerHTML = ''; }

  // ------------------------------------------------------------
  //  Realce de código (cores)
  // ------------------------------------------------------------
  const RE_JS = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\b(\d+(?:\.\d+)?)\b|\b(const|let|var|function|return|if|else|for|while|do|of|in|new|class|extends|super|this|true|false|null|undefined|async|await|try|catch|finally|throw|switch|case|break|continue|default|typeof|instanceof|import|export|from|static|get|set)\b/g;
  const RE_SQL = /(--[^\n]*)|('(?:''|[^'])*')|\b(\d+(?:\.\d+)?)\b|\b(SELECT|FROM|WHERE|AND|OR|NOT|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|PRIMARY|KEY|FOREIGN|REFERENCES|JOIN|INNER|LEFT|RIGHT|ON|GROUP|BY|ORDER|ASC|DESC|LIMIT|HAVING|COUNT|SUM|AVG|MIN|MAX|AS|NULL|INT|INTEGER|VARCHAR|TEXT|DATE|DECIMAL|BOOLEAN|INDEX|BEGIN|COMMIT|ROLLBACK|DISTINCT|LIKE|IN|IS|DROP|ALTER|ADD|UNIQUE|DEFAULT|SERIAL|TRANSACTION)\b/gi;
  // Palavras-chave das outras linguagens (Python, Java, C, C#, Go, Rust, Kotlin, Swift, PHP, Ruby, Dart, Bash...).
  const KW_GERAL = 'def|elif|lambda|None|True|False|import|from|pass|print|println|and|or|not|is|with|as|yield|public|private|protected|static|void|int|float|double|char|bool|boolean|string|String|long|short|byte|struct|enum|interface|implements|package|func|fn|mut|impl|trait|match|use|pub|val|var|let|const|fun|when|data|object|guard|nil|null|self|Self|echo|end|do|then|fi|done|esac|elif|elsif|unless|module|require|include|namespace|using|template|typename|auto|new|delete|return|if|else|for|while|switch|case|break|continue|class|extends|super|this|try|catch|except|finally|raise|throw|throws|final|async|await|override|virtual|go|chan|defer|range|type|in|of|true|false|sizeof|unsigned|extern|typedef|foreach|function|abstract|readonly|internal|sealed|where|select|loop|crate|dynamic|required|late|global|local|export|unsafe|some|any|inout|dyn|ref|out|params|base|lock|event|delegate|operator|friend|constexpr|nullptr|std|cout|cin|endl|printf|scanf|malloc|free';
  const criarReGeral = (hash) => new RegExp(String.raw`(` + (hash ? String.raw`#[^\n]*|` : '') + String.raw`\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|` + '`' + String.raw`(?:\\.|[^` + '`' + String.raw`\\])*` + '`' + String.raw`)|\b(\d+(?:\.\d+)?)\b|\b(` + KW_GERAL + String.raw`)\b`, 'g');
  const RE_GERAL = criarReGeral(false);
  const RE_GERAL_HASH = criarReGeral(true);
  function realcar(codigo, legenda) {
    let re = null;
    const l = (legenda || 'JavaScript').toLowerCase();
    if (/sql/.test(l)) re = RE_SQL;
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
      case 'lab': return pgLab();
      case 'boletim': return pgBoletim();
      case 'conquistas': return pgConquistas();
      case 'mensagens': return pgMensagens();
      case 'config': return pgConfig();
      default: return pgNaoEncontrada();
    }
  }

  function render() {
    const app = $('#app');
    if (!E) { app.innerHTML = telaAbertura(); ligarAbertura(); return; }
    const pg = paginaAtual();
    app.innerHTML = casca(pg);
    ligarEditores();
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
    const item = (rotaItem, emoji, nome, extra) => `<a class="menu-item ${r === rotaItem || (rotaItem === 'grade' && r === 'd' && !eletivaAberta) || (rotaItem === 'linguagens' && eletivaAberta) || (rotaItem === 'missoes' && r === 'missao') || (rotaItem === 'revisao' && r === 'erros') ? 'ativo' : ''}" href="#/${rotaItem}"><span class="emoji">${emoji}</span>${nome}${extra ? `<span class="contador">${extra}</span>` : ''}</a>`;
    return `<div class="layout">
      <nav class="lateral">
        <div class="marca"><span class="logo">&lt;/&gt;</span> Carreira Dev</div>
        ${item('painel', '🏠', 'Painel')}
        ${item('grade', '🎓', 'Grade Curricular')}
        ${item('linguagens', '🌐', 'Linguagens')}
        ${item('missoes', '💼', 'Missões no Trabalho')}
        ${item('revisao', '🃏', 'Revisão', pend || '')}
        ${item('lab', '🧪', 'Laboratório')}
        ${item('simulado', '🤝', 'Simulado de Entrevista')}
        ${item('tcc', '📜', 'TCC')}
        <div class="menu-sep"></div>
        ${item('boletim', '📊', 'Boletim')}
        ${item('conquistas', '🏆', 'Conquistas')}
        ${item('mensagens', '✉️', 'Mensagens', naoLidas || '')}
        ${item('config', '⚙️', 'Configurações')}
      </nav>
      <div class="principal">
        <header class="topo">
          <div class="perfil"><div class="avatar">${esc((E.nome || '?')[0].toUpperCase())}</div>
            <div><div><strong>${esc(E.nome)}</strong></div><div class="cargo">${cargo.emoji} ${cargo.titulo} · ${semestreAtual()}º semestre</div></div></div>
          <div class="status-topo">
            <div class="item"><span class="rotulo">Nível ${n}</span><div class="barra-xp"><div class="progresso azul"><div style="width:${pct}%"></div></div></div><span class="pequeno mudo">${fmtNum(E.xp)} XP</span></div>
            <div class="item"><span class="rotulo">Sequência</span><strong>🔥 ${sequenciaDias()} dia(s)</strong></div>
            <div class="item"><span class="rotulo">Média geral</span><strong>${fmtNota(cr())}</strong></div>
            <div class="item"><span class="rotulo">Salário</span><strong>${fmtReal(cargo.salario)}</strong></div>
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
    return `<div class="abertura"><div class="janela cartao">
      <div class="terminal-intro" id="intro"></div>
      <h1>Carreira Dev</h1>
      <p class="mudo">Do zero ao Tech Lead. Você vai cursar 6 semestres de faculdade de desenvolvimento de software — com aulas, exercícios, desafios de código e provas com nota — enquanto sobe de cargo numa empresa de tecnologia.</p>
      <form id="form-inicio">
        <div class="campo"><label for="nome">Como você se chama?</label><input id="nome" maxlength="40" required placeholder="Seu nome" autocomplete="given-name"></div>
        <div class="campo"><label for="meta">Quanto tempo por dia você quer estudar?</label>
          <select id="meta"><option value="60">Leve · uns 15 minutos (60 XP)</option><option value="120" selected>Normal · uns 30 minutos (120 XP)</option><option value="250">Intenso · 1 hora ou mais (250 XP)</option></select></div>
        <button class="btn primario grande" type="submit">Começar minha carreira →</button>
      </form>
      <p class="pequeno mudo" style="margin-top:14px">Já tem um progresso salvo em arquivo? <label class="btn fantasma pequeno" style="padding:2px 8px">Carregar arquivo<input type="file" accept=".json" id="importar-inicio" hidden></label></p>
    </div></div>`;
  }
  function ligarAbertura() {
    const linhas = ['$ matricula --curso "Desenvolvimento de Software"', '> Matrícula confirmada ✔', '$ carreira iniciar', '> Cargo atual: Calouro(a)', '> Objetivo: Tech Lead', '> Carregando primeira aula...'];
    const el = $('#intro'); let i = 0; let j = 0;
    const passo = () => {
      if (!el.isConnected || i >= linhas.length) return;
      if (j <= linhas[i].length) { el.textContent = linhas.slice(0, i).join('\n') + (i ? '\n' : '') + linhas[i].slice(0, j) + '▌'; j++; setTimeout(passo, 28); }
      else { i++; j = 0; setTimeout(passo, 250); }
    };
    passo();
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
        <p class="mudo pequeno">Seu progresso é salvo sozinho neste navegador. Para não perder, de vez em quando use Configurações → Exportar progresso.</p>
        <button class="btn primario" data-acao="fechar-modal">Bora!</button></div>`);
    });
    $('#importar-inicio').addEventListener('change', importarArquivo);
  }

  // ------------------------------------------------------------
  //  Painel
  // ------------------------------------------------------------
  function proximoPasso() {
    if (C.disciplinas.length === 0) return { icone: '⚠️', titulo: 'Conteúdo não encontrado', texto: 'Os arquivos das disciplinas não carregaram.', link: '#/config', botao: 'Ver configurações' };
    const s = SEMESTRES[semestreAtual() - 1];
    for (const d of s.disciplinas) {
      if (discAprovada(d)) continue;
      const proxAula = d.aulas.find((a) => !E.aulas[a.id]);
      if (proxAula) return { icone: d.icone, titulo: 'Continue: ' + proxAula.titulo, texto: d.nome + ' · aula ' + (d.aulas.indexOf(proxAula) + 1) + ' de ' + d.aulas.length + ' · uns ' + (proxAula.minutos || 10) + ' min', link: '#/d/' + d.id + '/aula/' + proxAula.id, botao: 'Ir para a aula' };
      const pendDes = d.desafios.find((x) => !(E.desafios[x.id] && E.desafios[x.id].concluido));
      const ex = E.exercicios[d.id];
      if (!ex || ex.respondidas < 10) return { icone: '🏋️', titulo: 'Treine antes da prova de ' + d.nome, texto: 'Faça pelo menos 2 rodadas de exercícios. Errar aqui não conta nota.', link: '#/d/' + d.id + '/exercicios', botao: 'Fazer exercícios' };
      if (pendDes) return { icone: '⌨️', titulo: 'Desafio: ' + pendDes.titulo, texto: 'Coloque a mão no código antes da prova de ' + d.nome + '.', link: '#/d/' + d.id + '/desafio/' + pendDes.id, botao: 'Resolver desafio' };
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
    return { html: `
      <h1>Olá, ${primeiroNome()}! ${new Date().getHours() < 12 ? '☀️' : new Date().getHours() < 18 ? '🌤️' : '🌙'}</h1>
      <div class="cartao destaque"><div class="proximo-passo">
        <div class="icone">${p.icone}</div>
        <div style="flex:1"><div class="mudo pequeno">PRÓXIMO PASSO RECOMENDADO</div><h2 style="margin:2px 0 4px">${esc(p.titulo)}</h2><div class="mudo">${esc(p.texto)}</div></div>
        <a class="btn primario grande" href="${p.link}">${p.botao} →</a>
      </div></div>

      <div class="grade grade-3" style="margin-top:16px">
        <div class="cartao"><div class="meta-dia"><div class="anel" style="--p:${pctMeta}"><span>${pctMeta}%</span></div>
          <div><strong>Meta de hoje</strong><div class="mudo pequeno">${xpHoje()} de ${E.metaDiaria} XP</div><div class="pequeno">${pctMeta >= 100 ? '✔ Meta batida! 🎉' : 'Falta pouco, continue.'}</div></div></div></div>
        <div class="cartao"><strong>🃏 Revisão</strong><div class="numero-grande">${pend}</div><div class="mudo pequeno">cartões para revisar hoje</div>${pend ? '<a class="btn pequeno" style="margin-top:8px" href="#/revisao">Revisar agora</a>' : ''}</div>
        <div class="cartao"><strong>💼 Missões no trabalho</strong><div class="numero-grande">${missoesDisp}</div><div class="mudo pequeno">${ci === 0 ? 'Disponíveis (o estágio começa ao fim do 1º semestre)' : 'missões esperando por você'}</div>${missoesDisp ? '<a class="btn pequeno" style="margin-top:8px" href="#/missoes">Ver missões</a>' : ''}</div>
      </div>

      <div class="cartao" style="margin-top:16px"><h3>🧗 Sua carreira</h3>
        <div class="trilha">${CARGOS.map((c, i) => `<div class="degrau ${i < ci ? 'feito' : i === ci ? 'atual' : ''}"><span class="emoji">${c.emoji}</span><strong>${c.titulo}</strong><div class="mudo pequeno">${i === 0 ? 'início' : i + 'º sem.'}</div></div>`).join('')}</div>
      </div>

      <div class="cartao"><div class="linha"><h3 style="margin:0">${s.n}º semestre — disciplinas</h3><span class="espaco"></span><a href="#/grade" class="pequeno">Ver grade completa</a></div>
        <div class="grade grade-3" style="margin-top:12px">${s.disciplinas.map(cartaoDisc).join('')}</div>
      </div>

      <div class="grade grade-4" style="margin-top:16px">
        <div class="cartao"><div class="mudo pequeno">Aulas concluídas</div><div class="numero-grande">${Object.keys(E.aulas).length}<span class="mudo pequeno">/${totalAulas}</span></div></div>
        <div class="cartao"><div class="mudo pequeno">Desafios resolvidos</div><div class="numero-grande">${desafiosTotais()}<span class="mudo pequeno">/${totalDes}</span></div></div>
        <div class="cartao"><div class="mudo pequeno">Disciplinas aprovadas</div><div class="numero-grande">${OBRIGATORIAS.filter(discAprovada).length}<span class="mudo pequeno">/${OBRIGATORIAS.length}</span></div><div class="mudo pequeno">🌐 Linguagens: ${ELETIVAS.filter(discAprovada).length}/${ELETIVAS.length}</div></div>
        <div class="cartao"><div class="mudo pequeno">Questões para refazer</div><div class="numero-grande">${erros}</div>${erros ? '<a class="pequeno" href="#/erros">Revisar meus erros</a>' : ''}</div>
      </div>` };
  }
  function cartaoDisc(d) {
    const st = situacao(d);
    const pct = d.aulas.length ? Math.round((aulasFeitas(d) / d.aulas.length) * 100) : 0;
    return `<a class="cartao disc ${discLiberada(d) ? '' : 'bloqueada'}" href="#/d/${d.id}">
      <div class="topo-disc"><span class="emoji">${d.icone}</span><h3>${esc(d.nome)}</h3></div>
      <p>${esc(d.resumo)}</p>
      <div class="progresso"><div style="width:${pct}%"></div></div>
      <div class="linha pequeno"><span class="mudo">${aulasFeitas(d)}/${d.aulas.length} aulas</span><span class="espaco"></span><span class="etiqueta ${st.cls}">${st.txt}</span>${notaDisc(d) != null ? `<strong>${fmtNota(notaDisc(d))}</strong>` : ''}</div>
    </a>`;
  }

  // ------------------------------------------------------------
  //  Grade curricular
  // ------------------------------------------------------------
  function pgGrade() {
    return { html: `<div class="titulo-pagina"><span class="icone">🎓</span><div><h1>Grade Curricular</h1><p>6 semestres. Passe em todas as disciplinas de um semestre (nota ≥ ${NOTA_MINIMA}) para ser promovido(a) e liberar o próximo.</p></div></div>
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
  function pgLinguagens() {
    const grupos = [1, 2, 3, 4, 5, 6].map((n) => ({ n, lista: ELETIVAS.filter((d) => d.semestre === n) })).filter((g) => g.lista.length);
    return { html: `<div class="titulo-pagina"><span class="icone">🌐</span><div><h1>Trilha de Linguagens</h1><p>Disciplinas eletivas: cada uma ensina uma linguagem do mercado, com aulas, exercícios, práticas de completar código, cartões e prova com nota. Elas <strong>não travam</strong> sua promoção, mas contam na média geral e no boletim. Novas linguagens liberam conforme você avança nos semestres.</p></div></div>
      <div class="caixa dica" style="margin-bottom:20px">Comece pelo <strong>Panorama das Linguagens</strong>: ele explica por que existem tantas, como são diferentes e qual estudar para cada objetivo. A lógica que você aprende numa vale para todas.</div>
      ${grupos.map((g) => `<section class="semestre"><div class="semestre-cab"><h2>A partir do ${g.n}º semestre</h2>${E.config.modoLivre || g.n <= semestreAtual() ? '<span class="etiqueta verde">Liberadas</span>' : '<span class="etiqueta">🔒 Bloqueadas</span>'}</div>
        <div class="grade grade-3">${g.lista.map(cartaoDisc).join('')}</div></section>`).join('') || '<div class="cartao">As linguagens não carregaram.</div>'}` };
  }

  // ------------------------------------------------------------
  //  Disciplina
  // ------------------------------------------------------------
  function cabDisc(d, atual) {
    const st = situacao(d);
    const abas = [['aulas', '📖 Aulas'], ['exercicios', '🏋️ Exercícios'], ['desafios', d.praticas.length && !d.desafios.length ? '✍️ Prática' : '⌨️ Desafios'], ['flashcards', '🃏 Cartões'], ['prova', '📝 Prova']];
    return `<div class="migalha">${d.eletiva ? `<a href="#/linguagens">Linguagens</a> › ${esc(d.linguagem)}` : `<a href="#/grade">Grade</a> › ${d.semestre}º semestre`}</div>
      <div class="titulo-pagina"><span class="icone">${d.icone}</span><div style="flex:1"><h1>${esc(d.nome)}</h1><p>${esc(d.resumo)}</p></div>
        <div class="centro"><span class="etiqueta ${st.cls}">${st.txt}</span><div class="numero-grande">${fmtNota(notaDisc(d))}</div><div class="mudo pequeno">melhor nota</div></div></div>
      <div class="abas">${abas.map(([k, t]) => `<a class="aba ${atual === k ? 'ativa' : ''}" href="#/d/${d.id}${k === 'aulas' ? '' : '/' + k}">${t}</a>`).join('')}</div>`;
  }
  function pgDisciplina(d, aba) {
    let corpo = '';
    if (aba === 'aulas') {
      corpo = `<div class="lista-itens">${d.aulas.map((a, i) => `<a class="item-lista ${E.aulas[a.id] ? 'feito' : ''}" href="#/d/${d.id}/aula/${a.id}">
        <span class="num">${E.aulas[a.id] ? '✔' : i + 1}</span><span class="info"><strong>${esc(a.titulo)}</strong><small>⏱ ${a.minutos || 10} min · ${a.conteudo.filter((b) => b.tipo === 'check').length} pergunta(s) rápida(s)</small></span>
        <span class="etiqueta ${E.aulas[a.id] ? 'verde' : ''}">${E.aulas[a.id] ? 'Concluída' : '+50 XP'}</span></a>`).join('')}</div>
        <div class="cartao" style="margin-top:16px"><strong>Como estudar esta disciplina</strong><ol class="mudo" style="margin:8px 0 0"><li>Faça as aulas na ordem e rode os exemplos de código.</li><li>Treine nos Exercícios até acertar a maioria.</li><li>Resolva os Desafios de código (se houver).</li><li>Faça a Prova. Nota mínima: ${NOTA_MINIMA},0.</li></ol></div>`;
    } else if (aba === 'desafios' && d.praticas.length) {
      corpo = `<p class="mudo">O navegador só executa JavaScript, então aqui você pratica ${esc(d.linguagem)} <strong>completando o código</strong>: preencha as lacunas com a palavra-chave, função ou operador certo.</p>
        <div class="lista-itens">${d.praticas.map((x, i) => {
        const st = E.praticas[x.id] || {};
        return `<a class="item-lista ${st.concluida ? 'feito' : ''}" href="#/d/${d.id}/pratica/${x.id}"><span class="num">${st.concluida ? '✔' : i + 1}</span>
          <span class="info"><strong>${esc(x.titulo)}</strong><small>${x.respostas.length} lacuna(s)${st.tentativas ? ' · ' + st.tentativas + ' tentativa(s)' : ''}</small></span>
          <span class="etiqueta ${st.concluida ? 'verde' : ''}">${st.concluida ? 'Feita' : '+60 XP'}</span></a>`;
      }).join('')}</div>`;
    } else if (aba === 'desafios') {
      corpo = d.desafios.length ? `<div class="lista-itens">${d.desafios.map((x, i) => {
        const st = E.desafios[x.id] || {};
        return `<a class="item-lista ${st.concluido ? 'feito' : ''}" href="#/d/${d.id}/desafio/${x.id}"><span class="num">${st.concluido ? '✔' : i + 1}</span>
          <span class="info"><strong>${esc(x.titulo)}</strong><small>${st.tentativas ? st.tentativas + ' tentativa(s)' : 'Ainda não tentado'}</small></span>
          <span class="etiqueta ${st.concluido ? 'verde' : ''}">${st.concluido ? 'Resolvido' : '+100 XP'}</span></a>`;
      }).join('')}</div>` : `<div class="cartao"><p>Esta disciplina é mais teórica e não tem desafios de código. Use os <a href="#/d/${d.id}/exercicios">Exercícios</a> e os <a href="#/d/${d.id}/flashcards">Cartões</a> para fixar o conteúdo.</p><p class="mudo">Quer praticar código mesmo assim? Abra o <a href="#/lab">Laboratório</a>.</p></div>`;
    } else if (aba === 'flashcards') {
      return pgCartoesDisc(d);
    }
    return { html: cabDisc(d, aba) + corpo };
  }
  function pgBloqueada(d) {
    return { html: `<div class="cartao centro" style="padding:40px"><div style="font-size:3rem">🔒</div><h2>${esc(d.nome)} está bloqueada</h2>
      <p class="mudo">${d.eletiva ? 'Esta linguagem libera no ' + d.semestre + 'º semestre' : 'Ela é do ' + d.semestre + 'º semestre'}. Conclua o ${semestreAtual()}º semestre primeiro (todas as provas com nota ≥ ${NOTA_MINIMA}).</p>
      <p class="mudo pequeno">Quer estudar fora de ordem? Ative o "Modo livre" em Configurações.</p><a class="btn" href="${d.eletiva ? '#/linguagens' : '#/grade'}">Voltar</a></div>` };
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
      codigo += `<input class="lacuna ${cls}" data-n="${n}" size="${larg}" value="${esc(s.valores[n])}" spellcheck="false" autocomplete="off" aria-label="lacuna ${n + 1}">`;
    });
    const idx = d.praticas.indexOf(x);
    const prox = d.praticas[idx + 1];
    const tudoCerto = s.resultado && s.resultado.every(Boolean);
    return { html: `<div class="migalha"><a href="#/linguagens">Linguagens</a> › <a href="#/d/${d.id}/desafios">${esc(d.nome)}</a> › Prática ${idx + 1} de ${d.praticas.length}</div>
      <div class="aula"><h1>✍️ ${esc(x.titulo)}</h1>
      <div class="enunciado" style="margin-bottom:14px">${seguro(x.enunciado)}</div>
      <div class="bloco-codigo"><div class="cab"><span>${esc(x.legenda || d.linguagem)} · preencha as lacunas</span></div><pre class="com-lacunas"><code>${codigo}</code></pre></div>
      <div class="linha" style="margin-top:12px"><button class="btn primario" data-acao="verificar-pratica" data-disc="${d.id}" data-id="${x.id}">✔ Verificar</button>
        <button class="btn fantasma" data-acao="respostas-pratica" data-disc="${d.id}" data-id="${x.id}">👀 Mostrar respostas</button><span class="espaco"></span>
        ${st.concluida ? (prox ? `<a class="btn" href="#/d/${d.id}/pratica/${prox.id}">Próxima prática →</a>` : `<a class="btn" href="#/d/${d.id}/prova">Ir para a prova →</a>`) : ''}</div>
      ${s.resultado ? `<div class="explicacao ${tudoCerto ? 'ok' : 'nao'}"><strong>${tudoCerto ? '🎉 Tudo certo!' : s.resultado.filter(Boolean).length + ' de ' + s.resultado.length + ' lacunas certas.'}</strong> ${tudoCerto || s.mostrar ? seguro(x.explicacao) : 'As lacunas em vermelho ainda não estão certas. Releia a aula ou o enunciado e tente de novo.'}</div>` : ''}
      <p class="mudo pequeno" style="margin-top:12px">Dica: Tab passa para a próxima lacuna e Enter verifica. Atenção às maiúsculas e minúsculas — em programação, <code>Print</code> e <code>print</code> são coisas diferentes.</p></div>`,
      depois: () => {
        $$('.lacuna').forEach((inp) => {
          inp.addEventListener('input', () => { sessao.valores[Number(inp.dataset.n)] = inp.value; });
          inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('[data-acao="verificar-pratica"]').click(); } });
        });
        const primeira = $('.lacuna:not(.certa)'); if (primeira && !st.concluida) primeira.focus();
      } };
  }
  function verificarPratica(discId, id, mostrar) {
    const d = DISC[discId]; const x = d.praticas.find((p) => p.id === id);
    const st = E.praticas[x.id] || (E.praticas[x.id] = { tentativas: 0 });
    if (mostrar) {
      if (!st.concluida && !confirm('Mostrar as respostas? Se ver antes de acertar, a prática vale metade do XP.')) return;
      st.viuRespostas = true; sessao.mostrar = true;
      sessao.valores = x.respostas.map((r) => r[0]);
    } else st.tentativas++;
    sessao.resultado = x.respostas.map((r, i) => r.some((ok) => normalizar(ok) === normalizar(sessao.valores[i])));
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
  function htmlBlocoCodigo(b, id) {
    const leg = b.legenda || 'JavaScript';
    if (b.executavel) {
      return `<div class="bloco-codigo"><div class="cab"><span>${esc(leg)} · você pode editar e executar</span><span class="espaco"></span>
        <button class="btn-mini cinza" data-acao="restaurar" data-alvo="${id}">↺ Restaurar</button>
        <button class="btn-mini" data-acao="executar" data-alvo="${id}">▶ Executar</button></div>
        <textarea class="editavel" id="${id}" spellcheck="false" data-original="${esc(b.codigo)}" rows="${Math.min(22, b.codigo.split('\n').length + 1)}">${esc(b.codigo)}</textarea>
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
      <div class="migalha">${d.eletiva ? '<a href="#/linguagens">Linguagens</a>' : '<a href="#/grade">Grade</a>'} › <a href="#/d/${d.id}">${esc(d.nome)}</a> › Aula ${idx + 1} de ${d.aulas.length}</div>
      <h1>${esc(aula.titulo)}</h1><p class="mudo">⏱ uns ${aula.minutos || 10} minutos ${feita ? '· <span class="ok">✔ concluída</span>' : ''}</p>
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
    return `<div class="mudo pequeno" style="margin-bottom:6px">✋ PERGUNTA RÁPIDA</div>` + htmlQuestao(q, esc0, esc0 !== undefined, 'check" data-k="' + k);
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
      <div class="linha" style="margin-top:12px"><span class="mudo pequeno">Dica: use as teclas 1–4 para responder e Enter para avançar.</span><span class="espaco"></span>${mostrou ? `<button class="btn primario" data-acao="treino-proxima">${s.i + 1 < s.questoes.length ? 'Próxima →' : 'Ver resultado'}</button>` : ''}</div>`;
  }

  // ------------------------------------------------------------
  //  Desafio de código
  // ------------------------------------------------------------
  function pgDesafio(d, id) {
    const x = d.desafios.find((y) => y.id === id);
    if (!x) return pgNaoEncontrada();
    const st = E.desafios[x.id] || {};
    if (!sessao || sessao.chave !== 'des:' + x.id) sessao = { chave: 'des:' + x.id, mostrarDica: false, mostrarSolucao: !!st.viuSolucao, resultado: null };
    const idx = d.desafios.indexOf(x);
    const prox = d.desafios[idx + 1];
    return { largo: true, html: `<div class="migalha"><a href="#/grade">Grade</a> › <a href="#/d/${d.id}/desafios">${esc(d.nome)}</a> › Desafio ${idx + 1} de ${d.desafios.length}</div>
      <div class="desafio-layout">
        <div>
          <div class="cartao"><div class="linha"><h2 style="margin:0">⌨️ ${esc(x.titulo)}</h2><span class="espaco"></span>${st.concluido ? '<span class="etiqueta verde">✔ Resolvido</span>' : ''}</div>
            <div class="enunciado" style="margin-top:10px">${seguro(x.enunciado)}</div>
            <h3 style="margin-top:16px">Exemplos que serão testados</h3>
            <table class="testes"><tr><th>Entrada</th><th>Esperado</th></tr>${x.testes.map((t) => `<tr><td>${esc(x.nomeFuncao)}(${esc(t.entrada.map((v) => JSON.stringify(v)).join(', '))})</td><td>${esc(JSON.stringify(t.esperado))}</td></tr>`).join('')}</table>
          </div>
          <div class="cartao">
            <div class="linha"><button class="btn" data-acao="dica">💡 Ver dica</button><button class="btn fantasma" data-acao="ver-solucao" data-id="${x.id}">👀 Ver solução</button></div>
            ${sessao.mostrarDica ? `<div class="caixa dica" style="margin-top:12px">${esc(x.dica)}</div>` : ''}
            ${sessao.mostrarSolucao ? `<div style="margin-top:12px"><div class="mudo pequeno">Uma solução possível (existem outras!):</div>${htmlBlocoCodigo({ codigo: x.solucao }, 'solucao')}</div>` : ''}
          </div>
        </div>
        <div>
          <div class="cartao">
            <div class="linha" style="margin-bottom:8px"><strong>Seu código</strong><span class="espaco"></span><span class="mudo pequeno">Ctrl+Enter testa</span>
              <button class="btn-mini cinza" data-acao="resetar-desafio" data-id="${x.id}">↺ Recomeçar</button></div>
            <textarea class="editor" id="editor-desafio" spellcheck="false" data-id="${x.id}" data-ctrl-enter="testar">${esc(st.codigo != null ? st.codigo : x.codigoInicial)}</textarea>
            <div class="linha" style="margin-top:10px"><button class="btn primario" data-acao="testar" data-disc="${d.id}" data-id="${x.id}">▶ Testar meu código</button>
              <span class="espaco"></span>${st.concluido && prox ? `<a class="btn" href="#/d/${d.id}/desafio/${prox.id}">Próximo desafio →</a>` : st.concluido ? `<a class="btn" href="#/d/${d.id}/prova">Ir para a prova →</a>` : ''}</div>
            <div id="resultado">${sessao.resultado || '<p class="mudo pequeno" style="margin-top:12px">Escreva sua solução e clique em Testar. Você pode usar <code>console.log()</code> para investigar — a saída aparece aqui.</p>'}</div>
          </div>
        </div>
      </div>` };
  }
  async function testarDesafio(discId, id) {
    const d = DISC[discId]; const x = d.desafios.find((y) => y.id === id);
    const codigo = $('#editor-desafio').value;
    const st = E.desafios[x.id] || (E.desafios[x.id] = { tentativas: 0 });
    st.codigo = codigo; st.tentativas = (st.tentativas || 0) + 1;
    $('#resultado').innerHTML = '<p class="mudo">Executando...</p>';
    const r = await Executor.executar(codigo, { nomeFuncao: x.nomeFuncao, testes: x.testes });
    let html = '';
    if (r.tempoEsgotado) html = `<div class="explicacao nao"><strong>⏱ Seu código demorou demais.</strong> Provavelmente há um laço infinito (um <code>while</code> ou <code>for</code> que nunca termina). Confira a condição de parada.</div>`;
    else if (r.erroGeral) html = `<div class="explicacao nao"><strong>Erro:</strong> <code>${esc(r.erroGeral)}</code><br>${esc(Executor.explicarErro(r.erroGeral))}</div>`;
    else {
      const ok = r.resultados.filter((t) => t.ok).length;
      const tudo = ok === r.resultados.length;
      html = `<div class="explicacao ${tudo ? 'ok' : 'nao'}"><strong>${tudo ? '🎉 Todos os testes passaram!' : ok + ' de ' + r.resultados.length + ' testes passaram.'}</strong> ${tudo ? '' : 'Compare o que sua função devolveu com o esperado.'}</div>
        <table class="testes"><tr><th></th><th>Chamada</th><th>Esperado</th><th>Sua função devolveu</th></tr>
        ${r.resultados.map((t, i) => `<tr><td class="${t.ok ? 'ok' : 'falha'}">${t.ok ? '✔' : '✖'}</td><td>${esc(x.nomeFuncao)}(${esc(x.testes[i].entrada.map((v) => JSON.stringify(v)).join(', '))})</td><td>${esc(JSON.stringify(x.testes[i].esperado))}</td><td class="${t.ok ? '' : 'falha'}">${esc(t.erro || t.obtido)}</td></tr>`).join('')}</table>
        ${r.resultados.some((t) => t.obtido === 'undefined') ? '<p class="pequeno mudo">💡 Devolveu <code>undefined</code>? Provavelmente faltou o <code>return</code>. Mostrar com console.log não é o mesmo que devolver.</p>' : ''}`;
      if (tudo && !st.concluido) {
        st.concluido = true; st.data = new Date().toISOString(); st.viuSolucaoAntes = !!st.viuSolucao;
        ganharXP(st.viuSolucao ? 50 : 100, 'desafio resolvido');
        aposProgresso();
        setTimeout(() => { sessao.resultado = html; redesenhar(); }, 50);
      }
    }
    if (r.logs && r.logs.length) html += `<div class="mudo pequeno" style="margin-top:10px">Saída do console.log:</div><div class="saida">${r.logs.map((l) => `<div class="${l.nivel}">${esc(l.texto)}</div>`).join('')}</div>`;
    sessao.resultado = html;
    $('#resultado').innerHTML = html;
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
      <h2>${aprovado ? (s.nota === 10 ? '💯 Perfeito! Aprovado(a)!' : '✅ Aprovado(a)!') : '❌ Ainda não foi dessa vez'}</h2>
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
      if (s.nota >= NOTA_MINIMA && !(antes >= NOTA_MINIMA)) { ganharXP(500, 'TCC aprovado'); enviarMensagem('formatura'); setTimeout(() => abrirModal(`<div class="janela festa"><div class="grande-emoji">🎓</div><h2>Você se formou!</h2><p>Parabéns, ${primeiroNome()}! Do zero até Tech Lead, com TCC aprovado.</p><button class="btn primario" data-acao="fechar-modal">Comemorar 🎉</button></div>`), 300); }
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
    return { html: `<div class="titulo-pagina"><span class="icone">📜</span><div><h1>TCC — Trabalho de Conclusão de Curso</h1><p>${E.tcc ? 'Melhor nota: <strong>' + fmtNota(E.tcc.melhor) + '</strong>' : 'Questões médias e difíceis de todas as disciplinas.'}</p></div></div>` +
      (sessao.inicio ? htmlProva() : htmlProvaIntro({ titulo: '📜 TCC', extra: '<li>Questões médias e difíceis de <strong>todas</strong> as disciplinas.</li>' })), depois: ligarCronometro };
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
      <div class="flashcard ${s.virado ? 'virado' : ''}" data-acao="virar"><div class="giro">
        <div class="face frente"><small>Clique para ver a resposta</small>${seguro(c.f.frente)}</div>
        <div class="face verso"><small>Resposta</small>${seguro(c.f.verso)}</div></div></div>
      <div class="linha" style="justify-content:center;margin-top:18px">${s.virado ? `<button class="btn perigo" data-acao="cartao" data-ok="0">✖ Não lembrei</button><button class="btn primario" data-acao="cartao" data-ok="1">✔ Lembrei</button>` : '<button class="btn primario" data-acao="virar">Mostrar resposta (espaço)</button>'}</div>` };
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
      <div class="flashcard ${s.virado ? 'virado' : ''}" data-acao="virar"><div class="giro"><div class="face frente"><small>${s.i + 1} de ${d.flashcards.length}</small>${seguro(f.frente)}</div><div class="face verso"><small>Resposta</small>${seguro(f.verso)}</div></div></div>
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

const nome = "${'Dev'}";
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
  function pgLab() {
    return { largo: true, html: `<div class="titulo-pagina"><span class="icone">🧪</span><div><h1>Laboratório</h1><p>Seu espaço livre para experimentar. Teste ideias das aulas, quebre coisas, veja o que acontece. Nada aqui vale nota. (Ctrl+Enter executa)</p></div></div>
      <div class="bloco-codigo"><div class="cab"><span>JavaScript</span><span class="espaco"></span><button class="btn-mini cinza" data-acao="lab-limpar">Limpar saída</button><button class="btn-mini cinza" data-acao="lab-exemplo">Exemplo</button><button class="btn-mini" data-acao="executar" data-alvo="lab-editor">▶ Executar</button></div>
      <textarea class="editavel" id="lab-editor" spellcheck="false" style="min-height:360px">${esc(E.lab != null ? E.lab : CODIGO_LAB)}</textarea>
      <div class="saida" id="lab-editor-saida"><span class="info">A saída do seu programa aparece aqui.</span></div></div>
      <div class="grade grade-3" style="margin-top:16px">
        <div class="cartao"><strong>💡 Ideias para testar</strong><ul class="mudo pequeno"><li>Mude os valores das notas.</li><li>Crie uma função que diz se um número é primo.</li><li>Faça uma tabuada do 7 com <code>for</code>.</li></ul></div>
        <div class="cartao"><strong>🐞 Errou?</strong><p class="mudo pequeno">Leia a mensagem de erro: o nome dela (ReferenceError, TypeError, SyntaxError) já diz muito. O jogo explica cada uma.</p></div>
        <div class="cartao"><strong>💾 Salvo</strong><p class="mudo pequeno">O código do laboratório fica salvo automaticamente.</p></div>
      </div>` };
  }
  async function executarLivre(alvo) {
    const ta = document.getElementById(alvo);
    const saida = document.getElementById(alvo + '-saida');
    if (!ta || !saida) return;
    saida.classList.remove('escondido');
    saida.innerHTML = '<span class="info">Executando...</span>';
    let primeira = true;
    const r = await Executor.executar(ta.value, { aoLog: (l) => {
      if (primeira) { saida.innerHTML = ''; primeira = false; }
      const div = document.createElement('div'); div.className = l.nivel; div.textContent = l.texto; saida.appendChild(div);
    } });
    if (primeira) saida.innerHTML = '';
    const fim = document.createElement('div');
    if (r.tempoEsgotado) { fim.className = 'erro'; fim.textContent = '⏱ O código demorou demais e foi interrompido. Há um laço infinito?'; }
    else if (r.erroGeral) { fim.className = 'erro'; fim.textContent = '✖ ' + r.erroGeral + '\n' + Executor.explicarErro(r.erroGeral); }
    else { fim.className = 'info'; fim.textContent = r.logs.length ? '— fim da execução —' : '(o programa rodou, mas não mostrou nada — use console.log)'; }
    saida.appendChild(fim);
    if (alvo === 'lab-editor') { E.contadores.labExecucoes++; checarConquistas(); salvar(); }
  }

  // ------------------------------------------------------------
  //  Boletim
  // ------------------------------------------------------------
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
      <button class="btn nao-imprimir" data-acao="imprimir">🖨️ Imprimir</button></div>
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
      ${fracas.length ? `<div class="cartao"><h3>🎯 Onde focar</h3><p class="mudo">Disciplinas com menor taxa de acerto nos exercícios:</p>${fracas.map((x) => `<div class="linha" style="margin:6px 0"><span style="width:240px">${x.d.icone} ${esc(x.d.nome)}</span><div class="progresso" style="flex:1"><div style="width:${Math.round(x.pct * 100)}%"></div></div><strong>${Math.round(x.pct * 100)}%</strong><a class="btn pequeno nao-imprimir" href="#/d/${x.d.id}/exercicios">Treinar</a></div>`).join('')}</div>` : ''}` };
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
  function pgConfig() {
    return { html: `<div class="titulo-pagina"><span class="icone">⚙️</span><div><h1>Configurações</h1></div></div>
      <div class="cartao"><h3>Seu perfil</h3>
        <div class="campo"><label for="cfg-nome">Nome</label><input id="cfg-nome" value="${esc(E.nome)}" maxlength="40"></div>
        <div class="campo"><label for="cfg-meta">Meta diária</label><select id="cfg-meta">${[[60, 'Leve · 60 XP'], [120, 'Normal · 120 XP'], [250, 'Intenso · 250 XP']].map(([v, t]) => `<option value="${v}" ${E.metaDiaria === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
        <button class="btn primario" data-acao="salvar-perfil">Salvar</button></div>
      <div class="cartao"><h3>Modo livre</h3><p class="mudo">Libera todas as disciplinas, provas e missões, sem precisar seguir a ordem. Útil para estudar um assunto específico da faculdade. A carreira (cargos) continua dependendo das notas.</p>
        <label class="linha"><input type="checkbox" id="cfg-livre" ${E.config.modoLivre ? 'checked' : ''} data-acao="modo-livre"> Ativar modo livre</label></div>
      <div class="cartao"><h3>Backup do progresso</h3><p class="mudo">O progresso fica salvo neste navegador. Se limpar os dados do navegador ou trocar de computador, use estes botões.</p>
        <div class="linha"><button class="btn" data-acao="exportar">⬇ Exportar progresso</button><label class="btn">⬆ Importar progresso<input type="file" accept=".json" id="importar" hidden></label></div></div>
      <div class="cartao"><h3>Sobre o conteúdo</h3><p class="mudo">${C.disciplinas.length} disciplinas · ${C.disciplinas.reduce((t, d) => t + d.aulas.length, 0)} aulas · ${C.disciplinas.reduce((t, d) => t + d.questoes.length, 0)} questões · ${C.disciplinas.reduce((t, d) => t + d.desafios.length, 0)} desafios de código · ${C.disciplinas.reduce((t, d) => t + d.praticas.length, 0)} práticas de completar código · ${ELETIVAS.length} disciplinas de linguagens ·${C.disciplinas.reduce((t, d) => t + d.flashcards.length, 0)} cartões · ${MISSOES.length} missões.</p>
        <p class="mudo pequeno">A grade foi inspirada nas matrizes curriculares de cursos de Análise e Desenvolvimento de Sistemas e no que empresas pedem de desenvolvedores iniciantes. Os nomes de empresa e pessoas são fictícios.</p></div>
      <div class="cartao"><h3 class="falha">Recomeçar do zero</h3><p class="mudo">Apaga todo o progresso deste navegador. Não tem volta (a menos que você tenha exportado).</p><button class="btn perigo" data-acao="reiniciar">Apagar progresso</button></div>`,
      depois: () => { $('#importar').addEventListener('change', importarArquivo); } };
  }
  function exportar() {
    const blob = new Blob([JSON.stringify(E, null, 2)], { type: 'application/json' });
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
        E = migrar(dados); salvar(true); sessao = null;
        aviso('Progresso importado ✔');
        ir('#/painel'); render();
      } catch (err) { aviso('Esse arquivo não é um progresso válido do Carreira Dev.', 'erro'); }
    };
    leitor.readAsText(arq);
  }

  // ------------------------------------------------------------
  //  Editores de código: Tab e Ctrl+Enter
  // ------------------------------------------------------------
  function ligarEditores() {
    $$('textarea.editor, textarea.editavel').forEach((ta) => {
      ta.addEventListener('keydown', (e) => {
        if (e.key === 'Tab' && !e.shiftKey) {
          e.preventDefault();
          const i = ta.selectionStart;
          ta.value = ta.value.slice(0, i) + '  ' + ta.value.slice(ta.selectionEnd);
          ta.selectionStart = ta.selectionEnd = i + 2;
          ta.dispatchEvent(new Event('input'));
        } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          if (ta.id === 'editor-desafio') { const b = $('[data-acao="testar"]'); if (b) b.click(); }
          else executarLivre(ta.id);
        } else if (e.key === 'Enter') {
          // mantém a indentação da linha anterior
          const i = ta.selectionStart;
          const linha = ta.value.slice(0, i).split('\n').pop();
          const recuo = (linha.match(/^\s*/) || [''])[0] + (/[{[(]\s*$/.test(linha) ? '  ' : '');
          if (recuo) {
            e.preventDefault();
            ta.value = ta.value.slice(0, i) + '\n' + recuo + ta.value.slice(ta.selectionEnd);
            ta.selectionStart = ta.selectionEnd = i + 1 + recuo.length;
            ta.dispatchEvent(new Event('input'));
          }
        }
      });
    });
    const ed = $('#editor-desafio');
    if (ed) ed.addEventListener('input', () => { const st = E.desafios[ed.dataset.id] || (E.desafios[ed.dataset.id] = { tentativas: 0 }); st.codigo = ed.value; salvar(); });
    const lab = $('#lab-editor');
    if (lab) lab.addEventListener('input', () => { E.lab = lab.value; salvar(); });
  }

  // ------------------------------------------------------------
  //  Ações (cliques)
  // ------------------------------------------------------------
  const ACOES = {
    'fechar-modal': () => fecharModal(),
    'executar': (el) => executarLivre(el.dataset.alvo),
    'restaurar': (el) => { const ta = document.getElementById(el.dataset.alvo); ta.value = ta.dataset.original; const s = document.getElementById(el.dataset.alvo + '-saida'); s.classList.add('escondido'); },
    'check': (el) => {
      const k = el.dataset.k; const i = Number(el.dataset.i);
      if (sessao.checks[k] !== undefined) return;
      sessao.checks[k] = i;
      if (i === sessao.questoes[k].correta) { E.contadores.checksCertos++; ganharXP(5); }
      $('#check-' + k).innerHTML = htmlCheck(k);
      const total = Object.keys(sessao.questoes).length; const feitas = Object.keys(sessao.checks).length;
      const b = $('#btn-concluir'); if (b && feitas >= total) b.disabled = false;
      const inf = $('#info-checks'); if (inf && feitas < total) inf.textContent = 'Faltam ' + (total - feitas) + ' pergunta(s) rápida(s).'; else if (inf) inf.textContent = 'Tudo respondido. Pode concluir!';
    },
    'concluir-aula': (el) => {
      const d = DISC[el.dataset.disc]; const aid = el.dataset.aula;
      if (!E.aulas[aid]) { E.aulas[aid] = new Date().toISOString(); ganharXP(50, 'aula concluída'); }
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
      const ex = E.exercicios[q.disc] || (E.exercicios[q.disc] = { respondidas: 0, acertos: 0 });
      ex.respondidas++; if (ok) { ex.acertos++; s.acertos++; ganharXP(antes && antes.a > 0 ? 2 : 10); }
      salvar(); redesenhar();
    },
    'treino-proxima': () => { const s = sessao; s.i++; s.escolha = undefined; if (s.i >= s.questoes.length) { s.fim = true; checarConquistas(); } redesenhar(); },
    'treino-de-novo': () => { sessao = null; redesenhar(); },
    'dica': () => { sessao.mostrarDica = true; redesenhar(); },
    'ver-solucao': (el) => {
      const st = E.desafios[el.dataset.id] || (E.desafios[el.dataset.id] = { tentativas: 0 });
      if (!st.concluido && !st.viuSolucao && !confirm('Ver a solução agora? Tentar sozinho(a) é como se aprende de verdade.\nSe ver antes de resolver, o desafio vale metade do XP.')) return;
      st.viuSolucao = true; sessao.mostrarSolucao = true; salvar(); redesenhar();
    },
    'resetar-desafio': (el) => {
      if (!confirm('Apagar seu código e voltar ao início?')) return;
      const d = DISC[rota()[1]]; const x = d.desafios.find((y) => y.id === el.dataset.id);
      if (E.desafios[x.id]) delete E.desafios[x.id].codigo;
      $('#editor-desafio').value = x.codigoInicial; salvar();
    },
    'testar': (el) => testarDesafio(el.dataset.disc, el.dataset.id),
    'verificar-pratica': (el) => verificarPratica(el.dataset.disc, el.dataset.id, false),
    'respostas-pratica': (el) => verificarPratica(el.dataset.disc, el.dataset.id, true),
    'comecar-prova': () => { sessao.inicio = Date.now(); redesenhar(); },
    'prova-ir': (el) => { const i = Number(el.dataset.i); if (i >= 0 && i < sessao.questoes.length) { sessao.i = i; redesenhar(); } },
    'prova-marcar': (el) => {
      sessao.respostas[sessao.i] = Number(el.dataset.i);
      if (sessao.i < sessao.questoes.length - 1) setTimeout(() => { sessao.i++; redesenhar(); }, 220);
      redesenhar();
    },
    'entregar-prova': () => {
      const falta = sessao.questoes.length - Object.keys(sessao.respostas).length;
      if (falta > 0 && !confirm('Você deixou ' + falta + ' questão(ões) em branco. Entregar mesmo assim?')) return;
      corrigirProva(); window.scrollTo(0, 0); redesenhar();
    },
    'refazer-prova': () => { sessao = null; window.scrollTo(0, 0); redesenhar(); },
    'missao': (el) => {
      const s = sessao; if (s.escolha !== undefined) return;
      s.escolha = Number(el.dataset.i);
      if (s.escolha === s.etapas[s.i].correta) s.acertos++;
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
    'virar': () => { sessao.virado = !sessao.virado; const f = $('.flashcard'); if (f) { f.classList.toggle('virado', sessao.virado); if (rota()[0] === 'revisao') redesenhar(); } },
    'cartao': (el) => { responderCartao(el.dataset.ok === '1'); redesenhar(); },
    'cartao-nav': (el) => { sessao.i += Number(el.dataset.d); sessao.virado = false; redesenhar(); },
    'revisao-extra': () => { sessao.fila = embaralhar(todosCartoes()).slice(0, 10); redesenhar(); },
    'lab-limpar': () => { $('#lab-editor-saida').innerHTML = ''; },
    'lab-exemplo': () => { if (confirm('Trocar seu código pelo exemplo?')) { $('#lab-editor').value = CODIGO_LAB; E.lab = CODIGO_LAB; salvar(); } },
    'imprimir': () => window.print(),
    'salvar-perfil': () => { E.nome = $('#cfg-nome').value.trim() || E.nome; E.metaDiaria = Number($('#cfg-meta').value); salvar(true); aviso('Salvo ✔'); render(); },
    'modo-livre': (el) => { E.config.modoLivre = el.checked; salvar(true); aviso(el.checked ? 'Modo livre ativado' : 'Modo livre desativado'); },
    'exportar': () => exportar(),
    'reiniciar': () => {
      if (!confirm('Tem certeza? Todo o progresso será apagado.')) return;
      if (prompt('Para confirmar, digite APAGAR') !== 'APAGAR') return;
      localStorage.removeItem(CHAVE_SAVE); E = null; sessao = null; location.hash = ''; render();
    }
  };

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-acao]');
    if (!el) return;
    const fn = ACOES[el.dataset.acao];
    if (!fn) return;
    if (el.tagName === 'A' && el.dataset.acao === 'fechar-modal') { fecharModal(); return; }
    if (el.tagName !== 'INPUT') e.preventDefault();
    fn(el);
  });
  $('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') fecharModal(); });

  // Atalhos de teclado: 1–4 / A–D respondem, Enter avança, espaço vira cartão.
  document.addEventListener('keydown', (e) => {
    if (!E || !sessao || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    if (e.key === 'Escape') { fecharModal(); return; }
    const numero = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
    const r = rota()[0];
    if (numero >= 0) {
      const btn = $$('.opcao:not(:disabled)')[numero];
      if (btn && !$('#modal:not(.escondido)')) { e.preventDefault(); btn.click(); }
    } else if (e.key === 'Enter') {
      const b = $('[data-acao="treino-proxima"], [data-acao="missao-proxima"]');
      if (b) { e.preventDefault(); b.click(); }
    } else if (e.key === ' ' && (r === 'revisao' || rota()[2] === 'flashcards')) {
      e.preventDefault(); ACOES.virar();
    }
  });

  window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
  // Guarda o progresso ao fechar a janela.
  window.addEventListener('beforeunload', () => { if (E && salvarPendente) salvar(true); });

  render();
  if (E) aposProgresso();
})();
