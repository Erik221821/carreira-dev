// ============================================================
//  Motores: rodam Python, SQL e HTML dentro do jogo, sem internet.
//  JavaScript continua no executor.js. Python e SQL ficam em Web Workers,
//  então um laço infinito não trava a tela.
//  Abrindo o index.html direto do disco (file://) o navegador proíbe
//  carregar esses motores; no aplicativo e no site eles funcionam.
// ============================================================
(function () {
  'use strict';
  const NOMES = { js: 'JavaScript', python: 'Python', sql: 'SQL', html: 'HTML e CSS' };
  const LIMITE = { python: 10000, sql: 6000 };
  const CARREGAR = 90000;
  const vivos = {};

  const disponivel = (ling) => ling === 'js' || ling === 'html' || location.protocol !== 'file:';
  // Descobre a linguagem de um bloco de aula pela legenda (null = só leitura).
  function daLegenda(leg) {
    if (/^python/i.test(leg)) return 'python';
    if (/^sql/i.test(leg)) return 'sql';
    if (/^html/i.test(leg)) return 'html';
    return null;
  }
  function motor(ling) {
    if (vivos[ling]) return vivos[ling];
    const w = ling === 'python' ? new Worker('js/motores/python.js', { type: 'module' }) : new Worker('js/motores/sql.js');
    return (vivos[ling] = { w, pronto: false });
  }
  function matar(ling) { if (vivos[ling]) { vivos[ling].w.terminate(); delete vivos[ling]; } }

  let fila = Promise.resolve();
  /** pedido: { codigo, entradas?, nomeFuncao?, testes? } -> { logs, tabelas?, resultados?, erroGeral?, tempoEsgotado? } */
  function executar(ling, pedido, aoLog) {
    const vez = fila.then(() => rodar(ling, pedido, aoLog || (() => {})));
    fila = vez.catch(() => {});
    return vez;
  }
  function rodar(ling, pedido, aoLog) {
    return new Promise((resolve) => {
      if (!disponivel(ling)) return resolve({ logs: [], erroGeral: NOMES[ling] + ' só roda pelo aplicativo Carreira Dev (ou pelo site). Abra o jogo pelo ícone da Área de Trabalho.' });
      const m = motor(ling); const logs = []; let relogio;
      const fim = (r) => { clearTimeout(relogio); m.w.onmessage = m.w.onerror = null; r.logs = logs; resolve(r); };
      const contar = () => { clearTimeout(relogio); relogio = setTimeout(() => { matar(ling); fim({ tempoEsgotado: true }); }, LIMITE[ling]); };
      relogio = setTimeout(() => { matar(ling); fim({ erroGeral: 'Não consegui ligar o ' + NOMES[ling] + '. Tente de novo.' }); }, CARREGAR);
      m.w.onerror = (e) => { e.preventDefault(); matar(ling); fim({ erroGeral: 'Não consegui ligar o ' + NOMES[ling] + (e.message ? ': ' + e.message : '.') }); };
      m.w.onmessage = ({ data }) => {
        if (data.tipo === 'comecou') { m.pronto = true; contar(); }
        else if (data.tipo === 'log') { const l = { nivel: data.nivel, texto: data.texto }; logs.push(l); aoLog(l); }
        else if (data.tipo === 'fim') fim(data.r);
      };
      m.w.postMessage(pedido);
    });
  }
  const pronto = (ling) => !!(vivos[ling] && vivos[ling].pronto);

  function explicar(ling, t) {
    const regras = ling === 'python' ? [
      [/IndentationError|TabError/, 'IndentationError = os espaços no começo da linha não batem. Em Python, o que está dentro de if, for ou def precisa de 4 espaços.'],
      [/SyntaxError/, 'SyntaxError = o código está "escrito errado" para o Python. Confira os dois-pontos (:) no fim do if/for/def, aspas e parênteses.'],
      [/NameError/, 'NameError = você usou um nome que não existe. Confira as maiúsculas e se criou a variável antes de usar.'],
      [/TypeError/, 'TypeError = tipos que não combinam (ex.: somar texto com número). Use int(), float() ou str() para converter.'],
      [/ValueError/, 'ValueError = o tipo está certo, mas o valor não serve (ex.: int("abc")).'],
      [/IndexError/, 'IndexError = você pediu uma posição que a lista não tem. A contagem começa no 0.'],
      [/KeyError/, 'KeyError = essa chave não existe no dicionário.'],
      [/ZeroDivisionError/, 'ZeroDivisionError = não dá para dividir por zero.'],
      [/ModuleNotFoundError/, 'ModuleNotFoundError = essa biblioteca não vem no jogo. As que já vêm com o Python (math, random, datetime...) funcionam.'],
      [/EOFError/, 'EOFError = o programa pediu mais respostas do que você escreveu. Coloque uma resposta por linha no campo de entradas.']
    ] : [
      [/no such table/, 'Essa tabela não existe. As de exemplo são: clientes, pedidos, contas e alunos. Para usar outra, crie antes com CREATE TABLE.'],
      [/no such column/, 'Essa coluna não existe na tabela. Confira o nome. Textos vão entre aspas simples: \'Recife\'.'],
      [/syntax error|incomplete input/, 'O comando está "escrito errado". Confira vírgulas, aspas simples e o ponto e vírgula no fim.'],
      [/UNIQUE/, 'Já existe uma linha com esse valor, e ele não pode repetir.'],
      [/NOT NULL/, 'Faltou preencher uma coluna obrigatória.']
    ];
    const r = regras.find(([re]) => re.test(t)); return r ? r[1] : '';
  }
  // Mostra a página num quadro isolado: scripts rodam, mas não alcançam o jogo.
  function mostrarPagina(alvo, codigo) {
    const f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-scripts'); f.title = 'Resultado da página';
    f.srcdoc = '<base target="_blank">' + codigo;
    alvo.innerHTML = ''; alvo.appendChild(f);
  }
  window.Motores = { NOMES, disponivel, daLegenda, executar, explicar, mostrarPagina, pronto };
})();
