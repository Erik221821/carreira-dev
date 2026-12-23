registrarDisciplina({
  id: 'javascript',
  nome: 'Primeiros Passos em JavaScript',
  semestre: 1,
  icone: '🟨',
  resumo: 'Escreva seus primeiros programas de verdade em JavaScript, a linguagem que roda em todo navegador, e aprenda a ler mensagens de erro sem medo.',
  aulas: [
    {
      id: 'javascript-1',
      titulo: 'Olá, mundo: console.log, let e const',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>JavaScript</strong> (ou JS) é a linguagem de programação dos navegadores: é ela que faz um site reagir ao clique, validar um formulário ou atualizar o feed sem recarregar a página. Hoje ela também roda em servidores (com o <strong>Node.js</strong>) e até em apps de celular.</p>
<p>Atenção ao nome: JavaScript <strong>não tem nada a ver com Java</strong>. São linguagens diferentes, de empresas diferentes — o nome parecido foi só marketing nos anos 90.</p>` },
        { tipo: 'texto', html: `<p>O primeiro comando que todo dev aprende é o <code>console.log()</code>. Ele mostra uma mensagem no <strong>console</strong>, a área de saída de texto do programa. É o jeito de o programa "falar" com você.</p>` },
        { tipo: 'codigo', codigo: `console.log("Olá, mundo!");
console.log(2 + 3);
console.log("Tenho", 20, "anos");`, executavel: true },
        { tipo: 'dica', html: 'Clique em <strong>Executar</strong> em todos os exemplos e depois <strong>mude o código</strong> para ver o que acontece. Ninguém aprende a programar só lendo — é como aprender a andar de bicicleta.' },
        { tipo: 'texto', html: `<p>Para guardar valores, criamos variáveis. Em JavaScript moderno há duas palavras para isso:</p>
<ul>
<li><code>let</code>: cria uma variável que <strong>pode mudar</strong> depois.</li>
<li><code>const</code>: cria uma <strong>constante</strong>, que não pode receber outro valor.</li>
</ul>
<p>Você também vai ver <code>var</code> em códigos antigos. Ele funciona, mas tem comportamentos confusos — prefira sempre <code>let</code> e <code>const</code>.</p>` },
        { tipo: 'codigo', codigo: `const nome = "Carlos";
let pontos = 0;
console.log(nome, "tem", pontos, "pontos");

pontos = pontos + 10;  // let pode mudar
console.log(nome, "agora tem", pontos, "pontos");`, executavel: true },
        { tipo: 'check', pergunta: 'Você quer guardar a data de nascimento de um usuário, que nunca vai mudar no programa. O que usar?', opcoes: ['let', 'const', 'console.log'], correta: 1, explicacao: 'Se o valor não vai mudar, use const. Isso também evita que alguém troque o valor sem querer.' },
        { tipo: 'codigo', codigo: `const pi = 3.14;
pi = 3; // tentar mudar uma constante dá erro!
console.log(pi);`, executavel: true },
        { tipo: 'atencao', html: 'O exemplo acima mostra um <code>TypeError: Assignment to constant variable</code> ("atribuição a uma variável constante"). Erros não são o fim do mundo: são o computador explicando o que deu errado. Vamos aprender a lê-los na aula 4.' },
        { tipo: 'texto', html: `<p>Regras para nomes de variáveis:</p>
<ul>
<li>Não podem ter espaço nem começar com número.</li>
<li>Maiúsculas e minúsculas fazem diferença: <code>nome</code> e <code>Nome</code> são variáveis diferentes.</li>
<li>Por convenção, usamos <strong>camelCase</strong>: palavras juntas, cada nova palavra com inicial maiúscula — <code>precoTotal</code>, <code>nomeDoCliente</code>.</li>
<li>Comentários começam com <code>//</code> e são ignorados pelo computador. Servem para explicar o código para pessoas.</li>
</ul>` },
        { tipo: 'trabalho', html: 'Na empresa, o <code>console.log</code> é a ferramenta de investigação mais usada do mundo: quando algo não funciona, o dev coloca logs para ver o valor das variáveis em cada ponto. Só lembre de tirar os logs de teste antes de entregar o código — e escolha nomes de variáveis claros, porque outras pessoas vão ler seu código depois.' }
      ]
    },
    {
      id: 'javascript-2',
      titulo: 'Tipos de dados e template strings',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Todo valor em JavaScript tem um tipo. Os primeiros que você precisa conhecer:</p>
<table>
<tr><th>Tipo</th><th>O que é</th><th>Exemplo</th></tr>
<tr><td><code>number</code></td><td>Qualquer número, inteiro ou decimal</td><td><code>42</code>, <code>-7</code>, <code>3.5</code></td></tr>
<tr><td><code>string</code></td><td>Texto, entre aspas</td><td><code>"Olá"</code>, <code>'Ana'</code></td></tr>
<tr><td><code>boolean</code></td><td>Verdadeiro ou falso</td><td><code>true</code>, <code>false</code></td></tr>
<tr><td><code>undefined</code></td><td>Variável que ainda não recebeu valor</td><td><code>let x;</code></td></tr>
<tr><td><code>null</code></td><td>"Vazio de propósito": o dev disse que não há valor</td><td><code>let carro = null;</code></td></tr>
</table>` },
        { tipo: 'codigo', codigo: `// typeof mostra o tipo de um valor
console.log(typeof 42);        // number
console.log(typeof "Olá");     // string
console.log(typeof true);      // boolean
let semValor;
console.log(semValor);         // undefined
console.log(typeof semValor);  // undefined`, executavel: true },
        { tipo: 'dica', html: '<strong>undefined x null</strong>: undefined é a gaveta que ninguém abriu ainda. null é a gaveta que alguém abriu e deixou vazia de propósito. (Curiosidade: <code>typeof null</code> devolve <code>"object"</code> — é um erro antigo da linguagem que nunca foi corrigido para não quebrar sites existentes.)' },
        { tipo: 'texto', html: `<p>Cuidado: o <code>+</code> faz coisas diferentes conforme o tipo. Com números, soma. Com textos, <strong>junta</strong> (isso se chama <strong>concatenar</strong>). Se misturar texto com número, o JavaScript transforma o número em texto e junta.</p>` },
        { tipo: 'codigo', codigo: `console.log(5 + 5);       // 10
console.log("5" + "5");   // 55 (juntou os textos)
console.log("5" + 5);     // 55 (número virou texto)
console.log(Number("5") + 5); // 10 (converteu antes)`, executavel: true },
        { tipo: 'check', pergunta: 'O que <code>console.log("2" + 3)</code> imprime?', opcoes: ['5', '23', 'Erro'], correta: 1, explicacao: 'Como um dos lados é texto, o + concatena: "2" + "3" = "23".' },
        { tipo: 'atencao', html: 'Dados digitados pelo usuário em formulários quase sempre chegam como <strong>texto</strong>, mesmo que pareçam números. Somar <code>"10" + "5"</code> dá <code>"105"</code>, não 15! Converta com <code>Number()</code> antes de fazer contas.' },
        { tipo: 'texto', html: `<p>Montar frases com <code>+</code> fica confuso rápido. A solução moderna são as <strong>template strings</strong> (textos-modelo): use crases <code>\`</code> em vez de aspas e coloque variáveis dentro de <code>\${ }</code>.</p>` },
        { tipo: 'codigo', codigo: `const nome = "Júlia";
const idade = 21;

// Jeito antigo, com +
console.log("Meu nome é " + nome + " e tenho " + idade + " anos.");

// Template string: mais fácil de ler
console.log(\`Meu nome é \${nome} e tenho \${idade} anos.\`);

// Dá para fazer contas dentro do \${ }
console.log(\`Ano que vem terei \${idade + 1} anos.\`);`, executavel: true },
        { tipo: 'check', pergunta: 'Qual linha usa template string corretamente?', opcoes: ['"Olá, ${nome}"', '`Olá, ${nome}`', '`Olá, $nome`'], correta: 1, explicacao: 'Template strings usam crase (`) e a variável vai dentro de ${ }. Com aspas normais, o ${nome} aparece literalmente, sem trocar pelo valor.' },
        { tipo: 'codigo', codigo: `// Algumas coisas úteis com textos
const curso = "Desenvolvimento";
console.log(curso.length);        // quantidade de caracteres
console.log(curso.toUpperCase()); // tudo maiúsculo
console.log(curso[0]);            // primeira letra (posição 0)`, executavel: true },
        { tipo: 'trabalho', html: 'Template strings estão em todo lugar no trabalho: montar mensagens ("Olá, Maria, seu pedido nº 123 foi enviado"), endereços de API e trechos de HTML. E o bug do <code>"10" + "5" = "105"</code> já apareceu em carrinho de compras de muita loja virtual — sempre confira o tipo dos dados que vêm de formulários.' }
      ]
    },
    {
      id: 'javascript-3',
      titulo: 'Decisões e repetições em JS',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Na Lógica de Programação você aprendeu <em>se/senão</em> e laços. Em JavaScript eles são <code>if</code>, <code>else if</code>, <code>else</code>, <code>for</code> e <code>while</code>. Vamos praticar com detalhes próprios da linguagem.</p>` },
        { tipo: 'codigo', codigo: `const hora = 14;
if (hora < 12) {
  console.log("Bom dia!");
} else if (hora < 18) {
  console.log("Boa tarde!");
} else {
  console.log("Boa noite!");
}`, executavel: true },
        { tipo: 'texto', html: `<p>Para comparar igualdade, o JavaScript tem dois operadores:</p>
<ul>
<li><code>===</code> (igualdade <strong>estrita</strong>): compara valor <em>e</em> tipo. <code>5 === "5"</code> é <code>false</code>.</li>
<li><code>==</code> (igualdade <strong>solta</strong>): tenta converter os tipos antes de comparar. <code>5 == "5"</code> é <code>true</code>.</li>
</ul>
<p>O mesmo vale para diferente: <code>!==</code> (estrito) e <code>!=</code> (solto).</p>` },
        { tipo: 'codigo', codigo: `console.log(5 === "5");   // false: tipos diferentes
console.log(5 == "5");    // true: converteu o texto
console.log(0 == false);  // true (!)
console.log(0 === false); // false
console.log(null == undefined);  // true
console.log(null === undefined); // false`, executavel: true },
        { tipo: 'atencao', html: 'Use <strong>sempre</strong> <code>===</code> e <code>!==</code>. As conversões automáticas do <code>==</code> geram resultados surpreendentes (como <code>0 == false</code> ser verdadeiro) e são fonte clássica de bugs. Muitas empresas configuram ferramentas que proíbem o <code>==</code> no código.' },
        { tipo: 'check', pergunta: 'Qual o resultado de <code>"10" === 10</code>?', opcoes: ['true', 'false', 'Dá erro'], correta: 1, explicacao: 'O === compara valor E tipo. Um é string e o outro é number, então dá false.' },
        { tipo: 'codigo', codigo: `// for: quando você sabe quantas vezes repetir
for (let i = 1; i <= 3; i++) {
  console.log(\`Volta número \${i}\`);
}

// while: repete enquanto a condição for verdadeira
let saldo = 100;
let meses = 0;
while (saldo < 150) {
  saldo = saldo * 1.1; // rende 10% ao mês
  meses++;
}
console.log(\`Levou \${meses} meses para passar de 150\`);`, executavel: true },
        { tipo: 'texto', html: `<p>Dois comandos ajudam a controlar laços:</p>
<ul>
<li><code>break</code>: sai do laço imediatamente.</li>
<li><code>continue</code>: pula o resto desta volta e vai para a próxima.</li>
</ul>` },
        { tipo: 'codigo', codigo: `for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue; // pula os pares
  }
  if (i > 7) {
    break;    // para tudo depois do 7
  }
  console.log(i);
}
// Imprime 1, 3, 5, 7`, executavel: true },
        { tipo: 'dica', html: 'Contar de trás para frente também é fácil: <code>for (let i = 10; i &gt;= 1; i--)</code>. O <code>i--</code> diminui 1 a cada volta — perfeito para uma contagem regressiva.' },
        { tipo: 'check', pergunta: 'O que o <code>break</code> faz dentro de um laço?', opcoes: ['Pula só a volta atual', 'Encerra o laço imediatamente', 'Reinicia o laço do zero'], correta: 1, explicacao: 'break sai do laço de vez. Quem pula só a volta atual é o continue.' },
        { tipo: 'trabalho', html: 'Em revisões de código (quando um colega lê seu código antes de ele ir para o sistema, o famoso <em>code review</em>), usar <code>==</code> em vez de <code>===</code> é um dos comentários mais comuns que juniores recebem. Use <code>===</code> desde já e você evita esse puxão de orelha.' }
      ]
    },
    {
      id: 'javascript-4',
      titulo: 'Lendo erros e depurando',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Todo programador, do estagiário ao sênior, vê erros o dia inteiro. A diferença é que o experiente <strong>lê a mensagem</strong> em vez de entrar em pânico. Uma mensagem de erro tem, geralmente:</p>
<ul>
<li>O <strong>tipo</strong> do erro (ex.: <code>ReferenceError</code>).</li>
<li>Uma <strong>descrição</strong> (ex.: <code>nome is not defined</code>, "nome não está definido").</li>
<li>A <strong>linha</strong> onde aconteceu.</li>
</ul>
<p>As mensagens vêm em inglês, então vale aprender as mais comuns.</p>` },
        { tipo: 'texto', html: `<table>
<tr><th>Erro</th><th>Significa</th><th>Causa comum</th></tr>
<tr><td><code>SyntaxError</code></td><td>Erro de sintaxe: o código está "mal escrito"</td><td>Faltou fechar parêntese, chave ou aspas. O programa nem começa.</td></tr>
<tr><td><code>ReferenceError</code></td><td>Erro de referência: usou um nome que não existe</td><td>Erro de digitação no nome da variável, ou usou antes de criar.</td></tr>
<tr><td><code>TypeError</code></td><td>Erro de tipo: fez algo que aquele tipo de valor não permite</td><td>Chamar algo que não é função, mexer em propriedade de <code>undefined</code>/<code>null</code>, mudar uma <code>const</code>.</td></tr>
</table>` },
        { tipo: 'codigo', codigo: `const mensagem = "Oi!";
console.log(mensgem); // erro de digitação no nome`, executavel: true },
        { tipo: 'check', pergunta: 'Que erro o exemplo acima mostra?', opcoes: ['SyntaxError', 'TypeError', 'ReferenceError'], correta: 2, explicacao: 'A variável "mensgem" não existe (foi digitada errado). Usar um nome que não existe gera ReferenceError: mensgem is not defined.' },
        { tipo: 'codigo', codigo: `let usuario; // ainda é undefined
console.log("Antes do erro");
console.log(usuario.nome); // undefined não tem propriedades!
console.log("Esta linha nunca roda");`, executavel: true },
        { tipo: 'atencao', html: 'Repare: quando um erro acontece, o programa <strong>para naquela linha</strong>. As linhas seguintes não rodam. Por isso, um único erro pode fazer uma tela inteira parar de funcionar. <code>Cannot read properties of undefined</code> ("não dá para ler propriedades de undefined") é provavelmente o erro mais comum do JavaScript.' },
        { tipo: 'codigo', legenda: 'Exemplo de SyntaxError (não executável)', codigo: `console.log("Olá";
// SyntaxError: missing ) after argument list
// ("faltou o ) depois da lista de argumentos")` },
        { tipo: 'texto', html: `<p><strong>Depurar</strong> (em inglês, <em>debug</em>, "tirar os insetos") é o processo de encontrar e corrigir um defeito — um <strong>bug</strong>. Um roteiro que funciona:</p>
<ol>
<li><strong>Leia a mensagem</strong> inteira: tipo, descrição e linha.</li>
<li><strong>Vá até a linha</strong> indicada (e olhe também a linha anterior — às vezes o problema começa antes).</li>
<li><strong>Coloque <code>console.log</code></strong> para ver o valor real das variáveis.</li>
<li><strong>Compare</strong> o valor real com o que você esperava. A diferença é o bug.</li>
<li><strong>Mude uma coisa de cada vez</strong> e teste de novo.</li>
</ol>` },
        { tipo: 'codigo', codigo: `// Bug: a média deveria ser 7, mas sai outra coisa
const nota1 = "6";  // veio de um formulário (texto!)
const nota2 = 8;
console.log("nota1:", nota1, typeof nota1); // investigando
const media = (nota1 + nota2) / 2;
console.log("Média:", media); // 34 ?!
// Correção: (Number(nota1) + nota2) / 2`, executavel: true },
        { tipo: 'dica', html: 'Copiar a mensagem de erro e pesquisar na internet é uma habilidade profissional, não "cola". Sites como o Stack Overflow (fórum de perguntas de programação) e a documentação MDN têm explicação para quase todo erro.' },
        { tipo: 'check', pergunta: 'Qual o primeiro passo ao ver um erro no console?', opcoes: ['Apagar o código e começar de novo', 'Ler a mensagem: tipo do erro, descrição e linha', 'Trocar todas as variáveis de let para const'], correta: 1, explicacao: 'A mensagem diz o que aconteceu e onde. Ler com calma resolve a maioria dos casos.' },
        { tipo: 'trabalho', html: 'Numa empresa, boa parte do tempo de um dev vai em investigar bugs relatados por usuários ou pelo time de QA. Quando pedir ajuda a um colega, leve: a mensagem de erro completa, a linha, o que você esperava e o que já tentou. Isso mostra profissionalismo e acelera muito a solução.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Para que serve o <code>console.log()</code>?', opcoes: ['Para criar variáveis', 'Para mostrar valores e mensagens no console', 'Para apagar erros', 'Para fechar o programa'], correta: 1, explicacao: 'console.log exibe informações na saída do programa. É a principal ferramenta para ver o que está acontecendo.', dificuldade: 1 },
    { pergunta: 'Qual a diferença entre <code>let</code> e <code>const</code>?', opcoes: ['let é para textos e const para números', 'Não há diferença', 'Variáveis com let podem receber novo valor; com const, não', 'const é mais antigo que let'], correta: 2, explicacao: 'const não aceita reatribuição. O tipo do valor não importa: ambos guardam qualquer tipo.', dificuldade: 1 },
    { pergunta: 'Qual é o tipo de <code>"42"</code> (com aspas)?', opcoes: ['number', 'boolean', 'undefined', 'string'], correta: 3, explicacao: 'Tudo entre aspas é texto (string), mesmo que pareça número.', dificuldade: 1 },
    { pergunta: 'Qual o valor de uma variável criada com <code>let x;</code> sem receber nada?', opcoes: ['0', 'null', 'undefined', '""'], correta: 2, explicacao: 'Variável declarada sem valor fica undefined. null só aparece se alguém atribuir null de propósito.', dificuldade: 1 },
    { pergunta: 'Qual nome de variável segue a convenção camelCase?', opcoes: ['preco_total', 'PrecoTotal', 'precoTotal', 'preco total'], correta: 2, explicacao: 'camelCase começa minúsculo e cada nova palavra tem inicial maiúscula. "preco total" nem é permitido (tem espaço).', dificuldade: 1 },
    { pergunta: 'O que este código imprime?<pre><code>const nome = "Leo";\nconsole.log(`Oi, ${nome}!`);</code></pre>', opcoes: ['Oi, ${nome}!', 'Oi, Leo!', 'Oi, nome!', 'Erro'], correta: 1, explicacao: 'Com crases, o ${nome} é substituído pelo valor da variável: "Oi, Leo!".', dificuldade: 1 },
    { pergunta: 'Que tipo de erro aparece quando você usa uma variável que não existe?', opcoes: ['SyntaxError', 'ReferenceError', 'TypeError', 'NameError'], correta: 1, explicacao: 'ReferenceError: x is not defined. SyntaxError é código mal escrito; TypeError é operação inválida para o tipo. NameError existe em Python, não em JavaScript.', dificuldade: 1 },
    { pergunta: 'O que significa "depurar" (debug)?', opcoes: ['Escrever código mais rápido', 'Encontrar e corrigir defeitos (bugs) no programa', 'Apagar comentários', 'Publicar o site'], correta: 1, explicacao: 'Depurar é investigar e corrigir bugs. Publicar o site é outra etapa (deploy).', dificuldade: 1 },
    { pergunta: 'O que este código imprime?<pre><code>console.log("3" + 4);</code></pre>', opcoes: ['7', '34', '"3" + 4', 'Erro'], correta: 1, explicacao: 'Com um texto envolvido, o + concatena: o 4 vira "4" e o resultado é "34".', dificuldade: 2 },
    { pergunta: 'Qual o resultado de <code>7 == "7"</code> e de <code>7 === "7"</code>, respectivamente?', opcoes: ['true e true', 'false e false', 'false e true', 'true e false'], correta: 3, explicacao: '== converte o texto em número antes de comparar (true). === exige tipo igual (false).', dificuldade: 2 },
    { pergunta: 'O que acontece ao executar?<pre><code>const limite = 10;\nlimite = 20;</code></pre>', opcoes: ['limite passa a valer 20', 'TypeError: não é permitido reatribuir uma constante', 'ReferenceError', 'Nada acontece'], correta: 1, explicacao: 'Tentar dar novo valor a uma const gera TypeError: Assignment to constant variable.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>for (let i = 3; i &gt;= 1; i--) {\n  console.log(i);\n}</code></pre>', opcoes: ['1, 2, 3', '3, 2, 1', '3, 2, 1, 0', 'Nada'], correta: 1, explicacao: 'Começa em 3, diminui de 1 em 1 (i--) e para quando i fica menor que 1. Imprime 3, 2, 1.', dificuldade: 2 },
    { pergunta: 'Qual é a causa mais provável de um <code>SyntaxError</code>?', opcoes: ['Uma variável com nome digitado errado', 'Um parêntese, chave ou aspa que não foi fechado', 'Tentar ler propriedade de undefined', 'Uma divisão por zero'], correta: 1, explicacao: 'SyntaxError = o código está escrito fora das regras da linguagem. Nome errado gera ReferenceError; ler propriedade de undefined, TypeError; divisão por zero em JS dá Infinity, sem erro.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>let total = 0;\nlet i = 1;\nwhile (i &lt; 4) {\n  total = total + i;\n  i++;\n}\nconsole.log(total);</code></pre>', opcoes: ['10', '4', '6', '3'], correta: 2, explicacao: 'i vale 1, 2 e 3 (para quando vira 4). total = 1 + 2 + 3 = 6.', dificuldade: 2 },
    { pergunta: 'O que <code>typeof true</code> retorna?', opcoes: ['"true"', '"string"', '"boolean"', '"number"'], correta: 2, explicacao: 'true e false são do tipo boolean.', dificuldade: 2 },
    { pergunta: 'Um usuário digitou idade "17" num formulário. Qual código decide corretamente se ele é maior de idade?', opcoes: ['if (idade == 18)', 'if (Number(idade) >= 18)', 'if (idade + 1 > 18)', 'if (idade === 18)'], correta: 1, explicacao: 'Converte o texto para número e compara com >= 18. Note que "17" + 1 seria "171" (concatenação), e os testes de igualdade só aceitam exatamente 18.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>for (let i = 1; i &lt;= 5; i++) {\n  if (i === 3) {\n    continue;\n  }\n  console.log(i);\n}</code></pre>', opcoes: ['1, 2', '1, 2, 3, 4, 5', '1, 2, 4, 5', '3'], correta: 2, explicacao: 'O continue pula só a volta em que i é 3. Se fosse break, imprimiria apenas 1, 2.', dificuldade: 3 },
    { pergunta: 'Qual linha gera <code>TypeError: Cannot read properties of undefined</code>?', opcoes: ['let a; console.log(a);', 'let a; console.log(a.tamanho);', 'let a = "oi"; console.log(a.length);', 'console.log(b);'], correta: 1, explicacao: 'a é undefined, e undefined não tem propriedades. Imprimir a sozinho só mostra undefined; "oi".length é válido (2); console.log(b) sem b declarado gera ReferenceError.', dificuldade: 3 },
    { pergunta: 'O que este código imprime?<pre><code>const a = "5";\nconst b = 2;\nconsole.log(a * b, a + b);</code></pre>', opcoes: ['10 52', '10 7', '52 52', 'Erro'], correta: 0, explicacao: 'O * só funciona com números, então o JS converte "5" em 5: 5 * 2 = 10. Já o + com texto concatena: "5" + 2 = "52".', dificuldade: 3 },
    { pergunta: 'Quantas vezes "x" é impresso?<pre><code>let n = 10;\nwhile (n &gt; 0) {\n  console.log("x");\n  n = n - 3;\n}</code></pre>', opcoes: ['3', '4', '10', 'Infinitas'], correta: 1, explicacao: 'n vale 10, 7, 4, 1 (imprime 4 vezes) e então vira -2, encerrando o laço.', dificuldade: 3 }
  ],
  desafios: [
    {
      id: 'javascript-d1',
      titulo: 'Saudação personalizada',
      enunciado: '<p>Escreva a função <code>saudacao(nome, idade)</code> que <strong>retorna</strong> o texto no formato exato:</p><p><code>"Olá, Ana! Você tem 20 anos."</code></p><p>Use template string.</p>',
      codigoInicial: 'function saudacao(nome, idade) {\n  return "";\n}',
      nomeFuncao: 'saudacao',
      testes: [
        { entrada: ['Ana', 20], esperado: 'Olá, Ana! Você tem 20 anos.' },
        { entrada: ['Bruno', 35], esperado: 'Olá, Bruno! Você tem 35 anos.' },
        { entrada: ['Zé', 70], esperado: 'Olá, Zé! Você tem 70 anos.' },
        { entrada: ['Maria Clara', 18], esperado: 'Olá, Maria Clara! Você tem 18 anos.' }
      ],
      dica: 'return `Olá, ${nome}! Você tem ${idade} anos.`; — com crases e atenção à pontuação.',
      solucao: 'function saudacao(nome, idade) {\n  return `Olá, ${nome}! Você tem ${idade} anos.`;\n}'
    },
    {
      id: 'javascript-d2',
      titulo: 'Classificar a temperatura',
      enunciado: '<p>Escreva a função <code>clima(graus)</code> que retorna:</p><ul><li><code>"frio"</code> se a temperatura for menor que 15;</li><li><code>"agradável"</code> se for de 15 até 25 (incluindo 15 e 25);</li><li><code>"quente"</code> se for maior que 25.</li></ul>',
      codigoInicial: 'function clima(graus) {\n  // use if, else if e else\n}',
      nomeFuncao: 'clima',
      testes: [
        { entrada: [10], esperado: 'frio' },
        { entrada: [15], esperado: 'agradável' },
        { entrada: [25], esperado: 'agradável' },
        { entrada: [26], esperado: 'quente' },
        { entrada: [-5], esperado: 'frio' },
        { entrada: [20], esperado: 'agradável' }
      ],
      dica: 'Teste primeiro graus < 15, depois graus <= 25, e o resto é quente. Cuidado com os limites 15 e 25!',
      solucao: 'function clima(graus) {\n  if (graus < 15) {\n    return "frio";\n  } else if (graus <= 25) {\n    return "agradável";\n  } else {\n    return "quente";\n  }\n}'
    },
    {
      id: 'javascript-d3',
      titulo: 'Somar textos numéricos',
      enunciado: '<p>Dois valores chegaram de um formulário <strong>como texto</strong>. Escreva a função <code>somarTextos(a, b)</code> que retorna a <strong>soma numérica</strong> deles.</p><p>Exemplo: <code>somarTextos("10", "5")</code> deve retornar <code>15</code>, e não <code>"105"</code>.</p>',
      codigoInicial: 'function somarTextos(a, b) {\n  return a + b;\n}',
      nomeFuncao: 'somarTextos',
      testes: [
        { entrada: ['10', '5'], esperado: 15 },
        { entrada: ['0', '0'], esperado: 0 },
        { entrada: ['2.5', '2.5'], esperado: 5 },
        { entrada: ['-3', '10'], esperado: 7 },
        { entrada: ['100', '1'], esperado: 101 }
      ],
      dica: 'Converta cada texto com Number() antes de somar.',
      solucao: 'function somarTextos(a, b) {\n  return Number(a) + Number(b);\n}'
    },
    {
      id: 'javascript-d4',
      titulo: 'Contagem regressiva',
      enunciado: '<p>Escreva a função <code>contagem(n)</code> que retorna um texto com os números de <code>n</code> até 1 separados por espaço, terminando com <code>"Fogo!"</code>.</p><p>Exemplo: <code>contagem(3)</code> retorna <code>"3 2 1 Fogo!"</code>. Se <code>n</code> for 0, retorne só <code>"Fogo!"</code>.</p>',
      codigoInicial: 'function contagem(n) {\n  let texto = "";\n  // use um laço que diminui i\n  return texto;\n}',
      nomeFuncao: 'contagem',
      testes: [
        { entrada: [3], esperado: '3 2 1 Fogo!' },
        { entrada: [1], esperado: '1 Fogo!' },
        { entrada: [0], esperado: 'Fogo!' },
        { entrada: [5], esperado: '5 4 3 2 1 Fogo!' }
      ],
      dica: 'for (let i = n; i >= 1; i--) { texto = texto + i + " "; } e, depois do laço, junte "Fogo!".',
      solucao: 'function contagem(n) {\n  let texto = "";\n  for (let i = n; i >= 1; i--) {\n    texto = texto + i + " ";\n  }\n  return texto + "Fogo!";\n}'
    }
  ],
  flashcards: [
    { frente: 'console.log()', verso: 'Mostra valores e mensagens no console. Principal ferramenta para ver o que o programa está fazendo.' },
    { frente: 'let', verso: 'Cria uma variável que pode receber novos valores.' },
    { frente: 'const', verso: 'Cria uma constante: não aceita novo valor (tentar gera TypeError).' },
    { frente: 'Tipos primitivos básicos', verso: 'number, string, boolean, undefined e null.' },
    { frente: 'undefined x null', verso: 'undefined: ainda não recebeu valor. null: vazio de propósito, definido pelo dev.' },
    { frente: 'Template string', verso: 'Texto entre crases com variáveis dentro de ${ }. Ex.: `Olá, ${nome}`.' },
    { frente: '=== x ==', verso: '=== compara valor e tipo (use sempre). == converte tipos antes e causa surpresas.' },
    { frente: 'break x continue', verso: 'break encerra o laço. continue pula para a próxima volta.' },
    { frente: 'SyntaxError', verso: 'Código escrito fora das regras (parêntese, chave ou aspas sem fechar). Nem começa a rodar.' },
    { frente: 'ReferenceError', verso: 'Uso de um nome que não existe (variável digitada errado ou não declarada).' },
    { frente: 'TypeError', verso: 'Operação inválida para o tipo: ler propriedade de undefined, chamar o que não é função, mudar const.' },
    { frente: 'Bug e depurar', verso: 'Bug é um defeito no programa. Depurar (debug) é encontrá-lo e corrigi-lo.' }
  ]
});
