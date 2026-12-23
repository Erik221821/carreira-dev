// Executor de código do aluno.
// Roda o JavaScript num "Web Worker" (uma linha de execução separada), assim um laço
// infinito não trava o jogo: depois de alguns segundos o worker é encerrado.
(function () {
  const CODIGO_WORKER = `
    function formatar(v) {
      if (typeof v === 'string') return v;
      if (v === undefined) return 'undefined';
      if (typeof v === 'function') return '[função ' + (v.name || 'anônima') + ']';
      if (typeof v === 'number' && !isFinite(v)) return String(v);
      if (v instanceof Error) return v.name + ': ' + v.message;
      if (v instanceof Map) return 'Map(' + v.size + ') ' + JSON.stringify(Array.from(v.entries()));
      if (v instanceof Set) return 'Set(' + v.size + ') ' + JSON.stringify(Array.from(v));
      try { const j = JSON.stringify(v); return j === undefined ? String(v) : j; } catch (e) { return String(v); }
    }
    function criarConsole() {
      const envia = (tipo) => (...args) => postMessage({ tipo: 'log', nivel: tipo, texto: args.map(formatar).join(' ') });
      return { log: envia('log'), info: envia('log'), table: envia('log'), debug: envia('log'), warn: envia('aviso'), error: envia('erro') };
    }
    function descreverErro(err) { return (err && err.name ? err.name + ': ' + err.message : String(err)); }
    self.addEventListener('unhandledrejection', (e) => postMessage({ tipo: 'log', nivel: 'erro', texto: 'Erro em código assíncrono: ' + descreverErro(e.reason) }));
    self.onerror = (msg) => { postMessage({ tipo: 'log', nivel: 'erro', texto: String(msg) }); return true; };
    self.onmessage = function (e) {
      const { codigo, nomeFuncao, testes } = e.data;
      const cons = criarConsole();
      try {
        if (nomeFuncao) {
          const fn = new Function('console', codigo + '\\n;return (typeof ' + nomeFuncao + ' === "function") ? ' + nomeFuncao + ' : undefined;')(cons);
          if (typeof fn !== 'function') {
            postMessage({ tipo: 'fim', erroGeral: 'Não encontrei a função "' + nomeFuncao + '". Não mude o nome dela.' });
            return;
          }
          const resultados = testes.map((t) => {
            try {
              const r = fn(...JSON.parse(JSON.stringify(t.entrada)));
              const texto = r === undefined ? 'undefined' : JSON.stringify(r);
              return { ok: texto === JSON.stringify(t.esperado), obtido: texto };
            } catch (err) {
              return { ok: false, erro: descreverErro(err) };
            }
          });
          postMessage({ tipo: 'fim', resultados });
        } else {
          new Function('console', codigo)(cons);
          postMessage({ tipo: 'fimSincrono' });
        }
      } catch (err) {
        postMessage({ tipo: 'fim', erroGeral: descreverErro(err) });
      }
    };
  `;

  let urlWorker = null;
  function criarWorker() {
    try {
      if (!urlWorker) urlWorker = URL.createObjectURL(new Blob([CODIGO_WORKER], { type: 'text/javascript' }));
      return new Worker(urlWorker);
    } catch (e) {
      return null;
    }
  }

  // Explica em português os erros mais comuns de iniciante.
  function explicarErro(texto) {
    if (!texto) return '';
    if (/ReferenceError/.test(texto)) return 'ReferenceError = você usou um nome (variável ou função) que não existe. Confira se digitou igual, com as mesmas maiúsculas, e se declarou antes de usar.';
    if (/TypeError/.test(texto)) return 'TypeError = você tentou fazer algo que esse tipo de valor não permite (ex.: chamar algo que não é função, ou ler propriedade de undefined).';
    if (/SyntaxError/.test(texto)) return 'SyntaxError = o código está "escrito errado" para o JavaScript: falta ou sobra parêntese, chave, aspas ou vírgula.';
    if (/RangeError/.test(texto)) return 'RangeError = um valor ficou fora do permitido. Muitas vezes é uma recursão que nunca para.';
    return '';
  }

  /**
   * Executa código.
   * opcoes.nomeFuncao + opcoes.testes => roda testes e devolve { resultados }
   * sem nomeFuncao => roda livre; opcoes.aoLog(log) recebe cada console.log
   * Devolve Promise<{ resultados?, erroGeral?, tempoEsgotado?, logs }>
   */
  function executar(codigo, opcoes) {
    opcoes = opcoes || {};
    const logs = [];
    const aoLog = (l) => { logs.push(l); if (opcoes.aoLog) opcoes.aoLog(l); };
    return new Promise((resolve) => {
      const worker = criarWorker();
      if (!worker) return resolve(executarSemWorker(codigo, opcoes, aoLog, logs));
      let terminou = false;
      let limiteAssincrono = null;
      const encerrar = (resultado) => {
        if (terminou) return;
        terminou = true;
        clearTimeout(limite);
        clearTimeout(limiteAssincrono);
        worker.terminate();
        resultado.logs = logs;
        resolve(resultado);
      };
      const limite = setTimeout(() => encerrar({ tempoEsgotado: true }), 3000);
      worker.onmessage = (e) => {
        const m = e.data;
        if (m.tipo === 'log') aoLog({ nivel: m.nivel, texto: m.texto });
        else if (m.tipo === 'fim') encerrar({ resultados: m.resultados, erroGeral: m.erroGeral });
        else if (m.tipo === 'fimSincrono') {
          // código síncrono terminou; espera um pouco por setTimeout/Promises
          clearTimeout(limite);
          limiteAssincrono = setTimeout(() => encerrar({}), opcoes.esperaAssincrona || 2500);
        }
      };
      worker.onerror = (e) => { e.preventDefault(); encerrar({ erroGeral: e.message || 'Erro ao executar' }); };
      worker.postMessage({ codigo, nomeFuncao: opcoes.nomeFuncao, testes: opcoes.testes });
    });
  }

  // Plano B, se o navegador não permitir Worker: roda direto (sem proteção contra laço infinito).
  function executarSemWorker(codigo, opcoes, aoLog, logs) {
    const fmt = (v) => (typeof v === 'string' ? v : (() => { try { return JSON.stringify(v); } catch (e) { return String(v); } })());
    const envia = (nivel) => (...a) => aoLog({ nivel, texto: a.map(fmt).join(' ') });
    const cons = { log: envia('log'), info: envia('log'), table: envia('log'), debug: envia('log'), warn: envia('aviso'), error: envia('erro') };
    try {
      if (opcoes.nomeFuncao) {
        const fn = new Function('console', codigo + '\n;return (typeof ' + opcoes.nomeFuncao + ' === "function") ? ' + opcoes.nomeFuncao + ' : undefined;')(cons);
        if (typeof fn !== 'function') return { erroGeral: 'Não encontrei a função "' + opcoes.nomeFuncao + '".', logs };
        const resultados = opcoes.testes.map((t) => {
          try {
            const r = fn(...JSON.parse(JSON.stringify(t.entrada)));
            const texto = r === undefined ? 'undefined' : JSON.stringify(r);
            return { ok: texto === JSON.stringify(t.esperado), obtido: texto };
          } catch (err) { return { ok: false, erro: err.name + ': ' + err.message }; }
        });
        return { resultados, logs };
      }
      new Function('console', codigo)(cons);
      return { logs };
    } catch (err) {
      return { erroGeral: err.name + ': ' + err.message, logs };
    }
  }

  window.Executor = { executar, explicarErro };
})();
