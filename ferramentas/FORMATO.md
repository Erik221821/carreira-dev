# Formato do conteúdo — Carreira Dev

Jogo educativo "modo carreira" para quem **nunca programou** e vai cursar faculdade de Análise e Desenvolvimento de Sistemas / Engenharia de Software. Tudo em **português do Brasil**, tom amigável, frases curtas, analogias do dia a dia, sem pressupor conhecimento. Todo termo técnico é explicado na primeira vez que aparece. A linguagem de programação usada nos exemplos executáveis e desafios é **JavaScript** (roda no navegador, sem instalar nada).

Cada disciplina fica em um arquivo `js/conteudo/sN-<id>.js` (N = semestre), que chama `registrarDisciplina({...})` uma vez. É JavaScript puro carregado por `<script>` (sem `import`/`export`). Use template strings (crases) para HTML longo e escape crases internas (`\``) e `${` (`\${`) quando aparecerem dentro de template strings.

```js
registrarDisciplina({
  id: 'logica',                 // único, minúsculas, sem acento
  nome: 'Lógica de Programação',
  semestre: 1,                  // 1 a 6
  icone: '🧠',                  // um emoji
  resumo: 'Uma frase dizendo o que se aprende e por que importa.',
  aulas: [                      // 4 aulas (mínimo 3), da mais básica para a mais avançada
    {
      id: 'logica-1',           // único no jogo todo: <idDisciplina>-<n>
      titulo: 'O que é um algoritmo',
      minutos: 10,              // tempo estimado de leitura
      conteudo: [               // 8 a 14 blocos por aula
        { tipo: 'texto', html: '<p>Parágrafos, <strong>negrito</strong>, <code>código</code>, listas <ul><li>..</li></ul>, tabelas simples.</p>' },
        { tipo: 'codigo', codigo: 'let nome = "Ana";\nconsole.log("Olá, " + nome);', executavel: true },
        // executavel: true => aparece botão "Executar" e a saída de console.log é mostrada.
        // Só marque executavel em JavaScript válido que rode sozinho no navegador (sem DOM, sem require, sem fetch).
        // Para HTML, SQL, comandos de terminal, pseudocódigo: omita executavel e use legenda: 'SQL' / 'Terminal' / 'HTML' / 'Pseudocódigo'.
        { tipo: 'codigo', legenda: 'SQL', codigo: 'SELECT nome FROM alunos;' },
        { tipo: 'dica', html: 'Dica ou macete para memorizar.' },
        { tipo: 'atencao', html: 'Erro comum de iniciante e como evitar.' },
        { tipo: 'trabalho', html: 'Como isso aparece no dia a dia de um dev numa empresa.' },
        { tipo: 'check', pergunta: 'Pergunta rápida no meio da aula', opcoes: ['A', 'B', 'C'], correta: 1, explicacao: 'Por que a B está certa.' }
      ]
    }
  ],
  questoes: [                   // banco de 20 questões (mínimo 15) usado em Exercícios e na Prova
    { pergunta: '...', opcoes: ['..', '..', '..', '..'], correta: 2, explicacao: 'Explica a certa E por que as outras erram.', dificuldade: 1 }
    // dificuldade 1 (fácil), 2 (média), 3 (difícil). Misture: ~8 fáceis, ~8 médias, ~4 difíceis.
    // Sempre 4 opções. Varie a posição da correta (não deixe sempre na mesma letra).
    // Inclua questões de "o que este código imprime?" (use <code> e <pre> na pergunta) quando fizer sentido.
  ],
  desafios: [                   // desafios de código em JavaScript (2 a 4 nas disciplinas de programação; pode ser [] nas teóricas)
    {
      id: 'logica-d1',
      titulo: 'Par ou ímpar',
      enunciado: '<p>Escreva a função <code>parOuImpar(n)</code> que retorna <code>"par"</code> ou <code>"ímpar"</code>.</p>',
      codigoInicial: 'function parOuImpar(n) {\n  // seu código aqui\n}',
      nomeFuncao: 'parOuImpar',
      testes: [ { entrada: [4], esperado: 'par' }, { entrada: [7], esperado: 'ímpar' } ], // entrada = lista de argumentos; 4 a 6 testes, incluindo casos de borda
      dica: 'Use o operador % (resto da divisão).',
      solucao: 'function parOuImpar(n) {\n  return n % 2 === 0 ? "par" : "ímpar";\n}'
    }
    // A função deve RETORNAR o valor (não usar console.log). Entradas e saídas devem ser JSON (números, textos, listas, objetos, true/false, null).
    // O codigoInicial não pode já passar nos testes.
  ],
  flashcards: [                 // 12 cartões (mínimo 8) para revisão
    { frente: 'Algoritmo', verso: 'Sequência finita de passos para resolver um problema.' }
  ]
});
```

## Trilha de Linguagens (disciplinas eletivas)

Arquivos `js/conteudo/l-<id>.js`. Mesmo formato acima, com estas diferenças:
- `eletiva: true` — não conta para a promoção de cargo; aparece na tela "Linguagens".
- `semestre` = a partir de qual semestre a linguagem é liberada.
- `linguagem: 'Python'` — nome da linguagem (usado no realce de cores dos blocos de código).
- Blocos `codigo` na linguagem estudada usam `legenda: 'Python'` (ou o nome da linguagem) e NÃO são executáveis (o navegador só roda JavaScript). Pode haver blocos executáveis em JavaScript para comparar ("em JavaScript seria assim").
- Mostre a **saída esperada** dos exemplos num bloco com `legenda: 'Saída'`.
- `desafios: []` e, no lugar, `praticas` (3 a 4) — exercícios de **completar o código**:

```js
praticas: [
  {
    id: 'python-p1',            // único no jogo
    titulo: 'Lendo e mostrando um nome',
    enunciado: '<p>Complete para perguntar o nome e cumprimentar a pessoa.</p>',
    legenda: 'Python',
    codigo: 'nome = [[0]]("Qual é o seu nome? ")\n[[1]](f"Olá, {nome}!")',   // [[n]] = lacuna n (começa em 0)
    respostas: [ ['input'], ['print'] ],   // para cada lacuna, a lista de respostas aceitas
    explicacao: 'input() lê o que a pessoa digita; print() mostra na tela.'
  }
]
```
Cada lacuna deve ter UMA resposta curta e inequívoca (uma palavra-chave, um operador, um nome de função, um tipo). A comparação ignora espaços. Use 2 a 5 lacunas por prática.

## Qualidade
- Ensinar de verdade, do zero: cada aula explica o conceito, mostra exemplo, alerta para erro comum e liga ao mundo do trabalho.
- Cada aula tem pelo menos 1 bloco `check` e pelo menos 1 bloco `trabalho`.
- As questões cobrem todas as aulas e precisam ser corretas tecnicamente (sem ambiguidades, uma única resposta certa).
- Nada de inglês sem tradução: quando usar termo em inglês (deploy, bug, commit), explique.

## Validação
Depois de escrever, rode na pasta do jogo: `node ferramentas/validar.js` e corrija até não ter erro nos seus arquivos.
