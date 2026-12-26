// Validador do conteúdo do jogo Carreira Dev.
// Uso: node ferramentas/validar.js
// Confere se cada disciplina segue o formato esperado e se as soluções
// dos desafios passam em todos os testes.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const raiz = path.join(__dirname, '..', 'js', 'conteudo');
const disciplinas = [];
const missoes = [];
const ctx = {
  registrarDisciplina: (d) => disciplinas.push(d),
  registrarMissoes: (lista) => missoes.push(...lista),
  console,
};
vm.createContext(ctx);

let erros = 0;
const erro = (onde, msg) => { erros++; console.log('  ERRO [' + onde + ']: ' + msg); };

for (const arq of fs.readdirSync(raiz).filter((a) => a.endsWith('.js')).sort()) {
  try {
    vm.runInContext(fs.readFileSync(path.join(raiz, arq), 'utf8'), ctx, { filename: arq });
  } catch (e) {
    erro(arq, 'arquivo não carrega: ' + e.message);
  }
}

// Desafios em Python: roda a solução e o código inicial no Python do computador.
function conferePython(w, ds) {
  const prog = 'import sys, json\nd = json.loads(sys.stdin.buffer.read())\nr = []\nfor c in ("solucao", "codigoInicial"):\n    a = {}\n    exec(d[c], a)\n    r.append([a[d["nomeFuncao"]](*json.loads(json.dumps(t["entrada"]))) == t["esperado"] for t in d["testes"]])\nprint(json.dumps(r))';
  const s = require('child_process').spawnSync('python', ['-I', '-c', prog], { input: JSON.stringify(ds), encoding: 'utf8' });
  if (s.error) { console.log('  (Python não instalado: não conferi ' + w + ')'); return; }
  if (s.status !== 0) { erro(w, 'solução não roda: ' + s.stderr); return; }
  const [sol, ini] = JSON.parse(s.stdout);
  if (!sol.every(Boolean)) erro(w, 'solução falha em algum teste');
  if (ini.every(Boolean)) erro(w, 'o código inicial já passa em todos os testes');
}

// Linguagens: da mais fácil para a mais difícil, na ordem do index.html.
const ordem = [...fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').matchAll(/conteudo\/(l-[\w-]+)\.js/g)].map((m) => m[1].slice(2));
const eletivas = disciplinas.filter((d) => d.eletiva);
for (const d of eletivas) { if (![1, 2, 3].includes(d.nivel)) erro(d.id, 'falta o nivel (1, 2 ou 3)'); if (!ordem.includes(d.id)) erro(d.id, 'não está no index.html'); }
ordem.map((id) => eletivas.find((d) => d.id === id)).filter(Boolean).forEach((d, i, l) => { if (i && (d.nivel < l[i - 1].nivel || d.semestre < l[i - 1].semestre)) erro(d.id, 'fora da ordem de dificuldade'); });

const ids = new Set();
const TIPOS = ['texto', 'codigo', 'dica', 'atencao', 'trabalho', 'check'];
function confereQuestao(onde, q) {
  if (!q.pergunta) erro(onde, 'questão sem pergunta');
  if (!Array.isArray(q.opcoes) || q.opcoes.length < 2) erro(onde, 'questão precisa de opções');
  else if (!(q.correta >= 0 && q.correta < q.opcoes.length)) erro(onde, 'índice "correta" inválido: ' + q.pergunta);
  if (!q.explicacao) erro(onde, 'questão sem explicação: ' + q.pergunta);
}

for (const d of disciplinas) {
  const o = d.id || '(sem id)';
  console.log('- ' + o + ' (semestre ' + d.semestre + '): ' +
    (d.aulas || []).length + ' aulas, ' + (d.questoes || []).length + ' questões, ' +
    (d.desafios || []).length + ' desafios, ' + (d.flashcards || []).length + ' flashcards');
  if (ids.has(d.id)) erro(o, 'id repetido');
  ids.add(d.id);
  for (const c of ['id', 'nome', 'semestre', 'icone', 'resumo']) if (!d[c]) erro(o, 'falta o campo ' + c);
  if (!Array.isArray(d.aulas) || d.aulas.length < 3) erro(o, 'precisa de pelo menos 3 aulas');
  if (!Array.isArray(d.questoes) || d.questoes.length < 15) erro(o, 'precisa de pelo menos 15 questões');
  if (!Array.isArray(d.flashcards) || d.flashcards.length < 8) erro(o, 'precisa de pelo menos 8 flashcards');
  for (const a of d.aulas || []) {
    if (!a.id || !a.titulo || !Array.isArray(a.conteudo)) { erro(o, 'aula incompleta: ' + a.titulo); continue; }
    if (ids.has(a.id)) erro(o, 'id de aula repetido: ' + a.id);
    ids.add(a.id);
    for (const b of a.conteudo) {
      if (!TIPOS.includes(b.tipo)) erro(a.id, 'bloco com tipo desconhecido: ' + b.tipo);
      if (b.tipo === 'check') confereQuestao(a.id, b);
      if (b.tipo === 'codigo' && typeof b.codigo !== 'string') erro(a.id, 'bloco de código sem código');
      if (b.tipo === 'codigo' && b.executavel) {
        try { new vm.Script('(function(){' + b.codigo + '\n})'); } catch (e) { erro(a.id, 'código executável com erro de sintaxe: ' + e.message); }
      }
    }
  }
  for (const q of d.questoes || []) confereQuestao(o, q);
  for (const f of d.flashcards || []) if (!f.frente || !f.verso) erro(o, 'flashcard incompleto');
  if (d.eletiva) {
    if (!d.linguagem) erro(o, 'eletiva sem campo linguagem');
    if (!Array.isArray(d.praticas) || d.praticas.length < 3) erro(o, 'eletiva precisa de pelo menos 3 práticas');
  }
  for (const p of d.praticas || []) {
    const w = o + '/' + (p.id || '?');
    for (const c of ['id', 'titulo', 'enunciado', 'codigo', 'respostas', 'explicacao']) if (!p[c]) erro(w, 'falta o campo ' + c);
    if (ids.has(p.id)) erro(w, 'id de prática repetido');
    ids.add(p.id);
    const marcas = (p.codigo || '').match(/\[\[\d+\]\]/g) || [];
    const nums = marcas.map((m) => Number(m.slice(2, -2))).sort((a, b) => a - b);
    if (!marcas.length) erro(w, 'prática sem lacunas [[n]]');
    nums.forEach((n, i) => { if (n !== i) erro(w, 'lacunas devem ser [[0]], [[1]], ... sem pular ou repetir'); });
    if (!Array.isArray(p.respostas) || p.respostas.length !== marcas.length) erro(w, 'número de respostas diferente do número de lacunas');
    else p.respostas.forEach((r, i) => { if (!Array.isArray(r) || !r.length || r.some((x) => typeof x !== 'string' || !x.trim())) erro(w, 'respostas da lacuna ' + i + ' inválidas'); });
  }
  for (const ds of d.desafios || []) {
    const w = o + '/' + (ds.id || '?');
    for (const c of ['id', 'titulo', 'enunciado', 'codigoInicial', 'nomeFuncao', 'testes', 'dica', 'solucao']) if (!ds[c]) erro(w, 'falta o campo ' + c);
    if (ids.has(ds.id)) erro(w, 'id de desafio repetido');
    ids.add(ds.id);
    if (ds.linguagem === 'python') { conferePython(w, ds); continue; }
    try {
      const fn = new vm.Script(ds.solucao + '\n;' + ds.nomeFuncao).runInNewContext({});
      for (const t of ds.testes || []) {
        const r = fn(...JSON.parse(JSON.stringify(t.entrada)));
        if (JSON.stringify(r) !== JSON.stringify(t.esperado)) {
          erro(w, 'solução falha no teste ' + JSON.stringify(t.entrada) + ': deu ' + JSON.stringify(r) + ', esperado ' + JSON.stringify(t.esperado));
        }
      }
      // o código inicial não pode já passar em tudo
      const ini = new vm.Script(ds.codigoInicial + '\n;' + ds.nomeFuncao).runInNewContext({});
      let passa = true;
      for (const t of ds.testes || []) {
        try { if (JSON.stringify(ini(...JSON.parse(JSON.stringify(t.entrada)))) !== JSON.stringify(t.esperado)) passa = false; } catch (e) { passa = false; }
      }
      if (passa) erro(w, 'o código inicial já passa em todos os testes');
    } catch (e) {
      erro(w, 'solução não roda: ' + e.message);
    }
  }
}

console.log('\nMissões: ' + missoes.length);
for (const m of missoes) {
  for (const c of ['id', 'titulo', 'semestreMinimo', 'cena', 'etapas']) if (!m[c]) erro('missão ' + m.id, 'falta o campo ' + c);
  for (const e of m.etapas || []) confereQuestao('missão ' + m.id, e);
}

console.log('\nTotal: ' + disciplinas.length + ' disciplinas. ' + (erros ? erros + ' erro(s).' : 'Tudo certo.'));
process.exit(erros ? 1 : 0);
