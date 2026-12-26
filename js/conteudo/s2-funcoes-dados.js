registrarDisciplina({
  id: 'funcoes-dados',
  nome: 'Funções, Listas e Objetos',
  semestre: 2,
  icone: '📦',
  resumo: 'Organize seu código em funções reutilizáveis e aprenda a guardar e transformar coleções de dados com arrays e objetos — o dia a dia de qualquer sistema real.',
  aulas: [
    {
      id: 'funcoes-dados-1',
      titulo: 'Funções: parâmetros, retorno e escopo',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Uma <strong>função</strong> é um bloco de código com nome, que você escreve uma vez e usa quantas vezes quiser. É como uma receita guardada: em vez de explicar como fazer bolo toda vez, você diz "faça a receita de bolo".</p>
<p>Funções evitam repetição e deixam o código organizado em pedaços pequenos, cada um com uma tarefa clara.</p>` },
        { tipo: 'codigo', codigo: `// 1) Criar (declarar) a função
function saudar(nome) {
  console.log(\`Olá, \${nome}!\`);
}

// 2) Usar (chamar) a função
saudar("Ana");
saudar("Bruno");
saudar("Carla");`, executavel: true },
        { tipo: 'texto', html: `<p>Vocabulário importante:</p>
<ul>
<li><strong>Parâmetro</strong>: a variável que a função espera receber, na declaração (<code>nome</code> no exemplo).</li>
<li><strong>Argumento</strong>: o valor real que você passa na chamada (<code>"Ana"</code>).</li>
<li><strong>Retorno</strong>: o valor que a função devolve com a palavra <code>return</code>, para ser usado depois.</li>
</ul>` },
        { tipo: 'codigo', codigo: `function somar(a, b) {
  return a + b;
}

const resultado = somar(3, 4);
console.log(resultado);           // 7
console.log(somar(10, 20) * 2);   // 60: o retorno pode entrar em contas`, executavel: true },
        { tipo: 'atencao', html: '<code>console.log</code> e <code>return</code> são diferentes! O <code>console.log</code> só <em>mostra</em> o valor na tela; o <code>return</code> <em>devolve</em> o valor para quem chamou poder usar. Uma função sem <code>return</code> devolve <code>undefined</code>. Além disso, o <code>return</code> encerra a função: nada depois dele é executado.' },
        { tipo: 'check', pergunta: 'O que <code>console.log(dobro(5))</code> imprime se a função for <code>function dobro(n) { console.log(n * 2); }</code>?', opcoes: ['Só 10', '10 e depois undefined', 'Só undefined'], correta: 1, explicacao: 'Dentro da função, o console.log imprime 10. Como ela não tem return, devolve undefined, que o console.log de fora imprime em seguida.' },
        { tipo: 'texto', html: `<p><strong>Escopo</strong> é "onde uma variável existe". Uma variável criada com <code>let</code> ou <code>const</code> dentro de uma função (ou de qualquer bloco <code>{ }</code>) só existe ali dentro. Fora, ela é desconhecida.</p>` },
        { tipo: 'codigo', codigo: `const taxa = 0.1; // escopo global: visível em todo lugar

function calcularGorjeta(valor) {
  const gorjeta = valor * taxa; // escopo local: só existe aqui dentro
  return gorjeta;
}

console.log(calcularGorjeta(200)); // 20
console.log(typeof gorjeta);       // undefined: não existe aqui fora`, executavel: true },
        { tipo: 'texto', html: `<p>Existe um jeito mais curto de escrever funções: a <strong>arrow function</strong> ("função flecha"), por causa do símbolo <code>=&gt;</code>.</p>` },
        { tipo: 'codigo', codigo: `// Forma tradicional
function quadrado(n) {
  return n * n;
}

// Arrow function com chaves
const quadrado2 = (n) => {
  return n * n;
};

// Arrow function curta: uma única expressão, o return é automático
const quadrado3 = n => n * n;

console.log(quadrado(4), quadrado2(4), quadrado3(4)); // 16 16 16`, executavel: true },
        { tipo: 'dica', html: 'Na arrow function curta (sem chaves), o resultado é retornado automaticamente. Mas se você colocar chaves <code>{ }</code>, precisa escrever o <code>return</code>. Esquecer isso é um erro muito comum.' },
        { tipo: 'check', pergunta: 'O que <code>const triplo = x =&gt; x * 3;</code> retorna em <code>triplo(5)</code>?', opcoes: ['undefined', '15', '53'], correta: 1, explicacao: 'Arrow function sem chaves retorna a expressão automaticamente: 5 * 3 = 15.' },
        { tipo: 'trabalho', html: 'Em projetos reais, código é organizado em funções pequenas com nomes que dizem o que fazem: <code>calcularFrete</code>, <code>validarCpf</code>, <code>enviarEmail</code>. Uma regra usada nas empresas: se você copiou e colou o mesmo trecho três vezes, é hora de transformá-lo numa função.' }
      ]
    },
    {
      id: 'funcoes-dados-2',
      titulo: 'Arrays: listas de valores',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Um <strong>array</strong> (lista, vetor) guarda vários valores em uma única variável, em ordem. Pense numa fileira de armários numerados.</p>
<p>Arrays são escritos entre colchetes <code>[ ]</code>, com os itens separados por vírgula.</p>` },
        { tipo: 'codigo', codigo: `const frutas = ["maçã", "banana", "uva"];

console.log(frutas);         // a lista inteira
console.log(frutas[0]);      // maçã (primeiro item)
console.log(frutas[2]);      // uva (terceiro item)
console.log(frutas.length);  // 3 (quantidade de itens)`, executavel: true },
        { tipo: 'atencao', html: 'O <strong>índice</strong> (a posição) começa em <strong>0</strong>, não em 1! Num array de 3 itens, os índices são 0, 1 e 2. O último item é sempre <code>lista[lista.length - 1]</code>. Pedir uma posição que não existe (como <code>frutas[3]</code>) não dá erro: devolve <code>undefined</code>.' },
        { tipo: 'check', pergunta: 'Em <code>const cores = ["azul", "verde", "rosa", "preto"]</code>, quanto vale <code>cores[1]</code>?', opcoes: ['"azul"', '"verde"', '"rosa"'], correta: 1, explicacao: 'O índice começa em 0: cores[0] é "azul" e cores[1] é "verde".' },
        { tipo: 'codigo', codigo: `const tarefas = ["estudar"];
tarefas.push("treinar");      // adiciona no final
tarefas.push("ler");
console.log(tarefas, tarefas.length);

tarefas[0] = "estudar JS";    // troca um item pelo índice
const ultima = tarefas.pop(); // remove o último e devolve ele
console.log("Removida:", ultima);
console.log(tarefas);`, executavel: true },
        { tipo: 'dica', html: 'Por que posso dar <code>push</code> num array criado com <code>const</code>? Porque <code>const</code> impede trocar a variável por <em>outro</em> array, mas o conteúdo do array pode mudar. A caixa é a mesma; o que está dentro dela, não.' },
        { tipo: 'texto', html: `<p>Para passar por todos os itens de uma lista, use o <code>for...of</code> ("para cada item de"). Ele é mais simples que o <code>for</code> com contador quando você não precisa do índice.</p>` },
        { tipo: 'codigo', codigo: `const notas = [7, 9, 5, 8];
let soma = 0;

for (const nota of notas) {
  soma = soma + nota;
}

console.log("Soma:", soma);                  // 29
console.log("Média:", soma / notas.length);  // 7.25

// Mesmo resultado com o for clássico, usando índice
for (let i = 0; i < notas.length; i++) {
  console.log(\`Nota \${i + 1}: \${notas[i]}\`);
}`, executavel: true },
        { tipo: 'check', pergunta: 'Qual expressão pega o ÚLTIMO item de qualquer array <code>lista</code>?', opcoes: ['lista[lista.length]', 'lista[lista.length - 1]', 'lista[-1]'], correta: 1, explicacao: 'Se há 4 itens, os índices vão de 0 a 3, ou seja, até length - 1. lista[lista.length] e lista[-1] devolvem undefined em JavaScript.' },
        { tipo: 'codigo', codigo: `// Outros métodos úteis
const nomes = ["Rita", "Caio", "Lia"];
console.log(nomes.includes("Caio")); // true: está na lista?
console.log(nomes.indexOf("Lia"));   // 2: em que posição?
console.log(nomes.join(" - "));      // junta tudo num texto`, executavel: true },
        { tipo: 'trabalho', html: 'Quase todo dado que chega numa tela é uma lista: produtos de uma loja, mensagens de um chat, linhas de um relatório. Um bug clássico em sistemas reais é o "erro de um a mais" (<em>off-by-one</em>), que acontece quando alguém esquece que o índice começa em 0 e usa <code>&lt;=</code> no lugar de <code>&lt;</code> no laço.' }
      ]
    },
    {
      id: 'funcoes-dados-3',
      titulo: 'Transformando listas: map, filter, reduce e find',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Arrays têm métodos poderosos que recebem uma <strong>função</strong> como argumento e a aplicam a cada item. Essa função passada para outra é chamada de <strong>callback</strong> ("função de retorno de chamada"). Os quatro mais usados:</p>
<table>
<tr><th>Método</th><th>O que faz</th><th>Devolve</th></tr>
<tr><td><code>map</code></td><td>Transforma cada item</td><td>Nova lista do mesmo tamanho</td></tr>
<tr><td><code>filter</code></td><td>Mantém só os itens que passam num teste</td><td>Nova lista (igual ou menor)</td></tr>
<tr><td><code>find</code></td><td>Procura o primeiro item que passa no teste</td><td>Um item (ou <code>undefined</code>)</td></tr>
<tr><td><code>reduce</code></td><td>Combina todos os itens em um só valor</td><td>Um valor (soma, total...)</td></tr>
</table>` },
        { tipo: 'codigo', codigo: `const precos = [10, 25, 40];

// map: aplica R$ 5 de aumento em cada preço
const comAumento = precos.map(p => p + 5);
console.log(comAumento);

// map também transforma em outro tipo
const etiquetas = precos.map(p => \`R$ \${p}\`);
console.log(etiquetas);

console.log(precos); // a lista original não muda!`, executavel: true },
        { tipo: 'codigo', codigo: `const idades = [12, 25, 17, 40, 18];

// filter: fica só com quem passa no teste (retorna true)
const adultos = idades.filter(idade => idade >= 18);
console.log(adultos); // [25, 40, 18]

// find: devolve o PRIMEIRO que passa no teste
const primeiroAdulto = idades.find(idade => idade >= 18);
console.log(primeiroAdulto); // 25

const alguemCom100 = idades.find(idade => idade === 100);
console.log(alguemCom100);  // undefined: ninguém encontrado`, executavel: true },
        { tipo: 'check', pergunta: 'Qual a diferença entre <code>filter</code> e <code>find</code>?', opcoes: ['Nenhuma', 'filter devolve uma lista com todos os itens que passam; find devolve só o primeiro item', 'find devolve uma lista e filter um número'], correta: 1, explicacao: 'filter sempre devolve um array (pode ser vazio). find devolve um único item ou undefined.' },
        { tipo: 'texto', html: `<p>O <code>reduce</code> é o mais difícil no começo. Ele percorre a lista carregando um <strong>acumulador</strong> — como o <code>soma</code> que você usava nos laços. Recebe dois argumentos: a função e o <strong>valor inicial</strong> do acumulador.</p>` },
        { tipo: 'codigo', codigo: `const valores = [5, 10, 15];

const total = valores.reduce((acumulado, atual) => acumulado + atual, 0);
console.log(total); // 30

// Passo a passo do reduce acima:
// início: acumulado = 0
// item 5:  0 + 5   = 5
// item 10: 5 + 10  = 15
// item 15: 15 + 15 = 30`, executavel: true },
        { tipo: 'atencao', html: 'Sempre passe o valor inicial no <code>reduce</code> (o <code>0</code> no fim). Sem ele, o reduce de uma lista vazia gera <code>TypeError</code>. E lembre: <code>map</code>, <code>filter</code> e <code>reduce</code> <strong>não alteram</strong> a lista original — eles criam um resultado novo, então guarde-o numa variável.' },
        { tipo: 'codigo', codigo: `// Encadeando: soma dos quadrados dos números pares
const numeros = [1, 2, 3, 4, 5, 6];
const resultado = numeros
  .filter(n => n % 2 === 0)       // [2, 4, 6]
  .map(n => n * n)                // [4, 16, 36]
  .reduce((acc, n) => acc + n, 0); // 56
console.log(resultado);`, executavel: true },
        { tipo: 'dica', html: 'Para escolher o método, pergunte o que você quer de volta: "uma lista transformada" → <code>map</code>; "uma lista menor" → <code>filter</code>; "um item" → <code>find</code>; "um valor só, juntando tudo" → <code>reduce</code>.' },
        { tipo: 'check', pergunta: 'Você tem uma lista de preços e quer o valor total. Qual método é o mais adequado?', opcoes: ['reduce', 'map', 'find'], correta: 0, explicacao: 'Juntar todos os itens num único valor (a soma) é o papel do reduce.' },
        { tipo: 'trabalho', html: 'No front-end moderno (com React, por exemplo), <code>map</code> é usado o tempo todo para transformar uma lista de dados em uma lista de itens na tela, e <code>filter</code> para campos de busca ("mostrar só produtos que contêm o texto digitado"). Dominar esses métodos é exigido em praticamente toda entrevista de vaga júnior.' }
      ]
    },
    {
      id: 'funcoes-dados-4',
      titulo: 'Objetos, JSON e listas de objetos',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Um array guarda itens em ordem. Mas e para descrever <em>uma coisa</em> com várias características, como um aluno com nome, idade e curso? Para isso usamos um <strong>objeto</strong>: um conjunto de pares <strong>chave: valor</strong>, entre chaves <code>{ }</code>. Cada par é uma <strong>propriedade</strong>.</p>
<p>Pense numa ficha de cadastro: cada campo tem um rótulo (a chave) e o que foi preenchido (o valor).</p>` },
        { tipo: 'codigo', codigo: `const aluno = {
  nome: "Davi",
  idade: 22,
  curso: "ADS",
  matriculado: true
};

console.log(aluno.nome);      // Davi (notação de ponto)
console.log(aluno["curso"]);  // ADS (notação de colchetes)

aluno.idade = 23;             // alterar
aluno.cidade = "Recife";      // adicionar nova propriedade
console.log(aluno);`, executavel: true },
        { tipo: 'check', pergunta: 'Em <code>const carro = { marca: "Fiat", ano: 2020 }</code>, como acessar o ano?', opcoes: ['carro[1]', 'carro.ano', 'carro(ano)'], correta: 1, explicacao: 'Objetos são acessados pelo nome da propriedade: carro.ano ou carro["ano"]. Índices numéricos são para arrays.' },
        { tipo: 'texto', html: `<p>Um objeto também pode guardar <strong>funções</strong>. Uma função dentro de um objeto se chama <strong>método</strong>. Dentro dele, a palavra <code>this</code> significa "este objeto".</p>` },
        { tipo: 'codigo', codigo: `const conta = {
  titular: "Lu",
  saldo: 100,
  depositar(valor) {
    this.saldo = this.saldo + valor;
  },
  extrato() {
    return \`\${this.titular} tem R$ \${this.saldo}\`;
  }
};

conta.depositar(50);
console.log(conta.extrato()); // Lu tem R$ 150`, executavel: true },
        { tipo: 'atencao', html: 'Acessar uma propriedade que não existe devolve <code>undefined</code> (sem erro). Mas tentar ir um nível além — <code>aluno.endereco.rua</code> quando não existe <code>endereco</code> — gera o famoso <code>TypeError: Cannot read properties of undefined</code>. Confira se o objeto existe antes de entrar nele.' },
        { tipo: 'texto', html: `<p><strong>JSON</strong> (<em>JavaScript Object Notation</em>, "notação de objetos do JavaScript") é um formato de <strong>texto</strong> para guardar e trocar dados, inspirado nos objetos do JS. É a língua que sistemas usam para conversar pela internet.</p>
<p>Diferenças do JSON para um objeto JS: as chaves ficam <strong>sempre entre aspas duplas</strong>, textos só com aspas duplas, e não pode ter funções.</p>` },
        { tipo: 'codigo', codigo: `const produto = { nome: "Caneca", preco: 29.9 };

// Objeto -> texto JSON (para enviar ou salvar)
const texto = JSON.stringify(produto);
console.log(texto);        // {"nome":"Caneca","preco":29.9}
console.log(typeof texto); // string

// Texto JSON -> objeto (ao receber)
const deVolta = JSON.parse(texto);
console.log(deVolta.preco); // 29.9`, executavel: true },
        { tipo: 'texto', html: `<p>Agora junte tudo: na vida real, os dados quase sempre chegam como uma <strong>lista de objetos</strong>. E todos os métodos que você aprendeu funcionam aqui.</p>` },
        { tipo: 'codigo', codigo: `const carrinho = [
  { nome: "Camiseta", preco: 50, quantidade: 2 },
  { nome: "Boné", preco: 35, quantidade: 1 },
  { nome: "Meia", preco: 15, quantidade: 3 }
];

// Nomes de todos os produtos
console.log(carrinho.map(item => item.nome));

// Só os itens com preço acima de 30
console.log(carrinho.filter(item => item.preco > 30));

// Encontrar um produto pelo nome
console.log(carrinho.find(item => item.nome === "Boné"));

// Total do carrinho: preço x quantidade de cada item
const total = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
console.log(\`Total: R$ \${total}\`); // 100 + 35 + 45 = 180`, executavel: true },
        { tipo: 'check', pergunta: 'Qual o resultado de <code>JSON.stringify({ a: 1 })</code>?', opcoes: ['O objeto { a: 1 }', 'O texto \'{"a":1}\'', 'O número 1'], correta: 1, explicacao: 'JSON.stringify transforma o objeto em texto no formato JSON, com a chave entre aspas duplas. JSON.parse faz o caminho de volta.' },
        { tipo: 'dica', html: 'Quando estiver perdido numa estrutura grande, use <code>console.log</code> nela e vá entrando por partes: primeiro a lista, depois <code>lista[0]</code>, depois <code>lista[0].nome</code>. É assim que devs exploram dados que não conhecem.' },
        { tipo: 'trabalho', html: 'Quando um app de delivery mostra restaurantes, ele pede ao servidor (back-end) por meio de uma <strong>API</strong> — um "balcão de atendimento" de um sistema para outro — e recebe um JSON com uma lista de objetos. O front-end então usa <code>filter</code> para a busca, <code>map</code> para montar os cartões e <code>reduce</code> para somar o pedido. É exatamente o que você acabou de praticar.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Qual a principal vantagem de usar funções?', opcoes: ['Deixar o programa mais lento e seguro', 'Reutilizar código e organizá-lo em partes com tarefas claras', 'Evitar o uso de variáveis', 'Substituir os arrays'], correta: 1, explicacao: 'Funções evitam repetição e organizam o código. Elas não substituem variáveis nem arrays.', dificuldade: 1 },
    { pergunta: 'O que a palavra <code>return</code> faz dentro de uma função?', opcoes: ['Mostra o valor no console', 'Devolve um valor para quem chamou e encerra a função', 'Reinicia a função', 'Cria um parâmetro'], correta: 1, explicacao: 'return devolve o valor e encerra a execução da função. Mostrar no console é papel do console.log.', dificuldade: 1 },
    { pergunta: 'Em <code>function somar(a, b)</code> chamada como <code>somar(2, 3)</code>, o que são <code>a</code> e <code>b</code>?', opcoes: ['Argumentos', 'Retornos', 'Parâmetros', 'Métodos'], correta: 2, explicacao: 'a e b são parâmetros (na declaração). 2 e 3 são os argumentos (valores passados na chamada).', dificuldade: 1 },
    { pergunta: 'Qual o índice do primeiro item de um array em JavaScript?', opcoes: ['1', '0', '-1', 'Depende do tamanho'], correta: 1, explicacao: 'Arrays começam no índice 0.', dificuldade: 1 },
    { pergunta: 'Qual método adiciona um item no FINAL de um array?', opcoes: ['pop', 'push', 'find', 'length'], correta: 1, explicacao: 'push adiciona no final. pop remove o último; find procura um item; length é uma propriedade com o tamanho.', dificuldade: 1 },
    { pergunta: 'Em <code>const pessoa = { nome: "Ivo", idade: 30 }</code>, como obter "Ivo"?', opcoes: ['pessoa[0]', 'pessoa.nome', 'pessoa->nome', 'nome.pessoa'], correta: 1, explicacao: 'Acessamos propriedades por ponto (pessoa.nome) ou colchetes com o nome em texto (pessoa["nome"]).', dificuldade: 1 },
    { pergunta: 'O que é JSON?', opcoes: ['Uma linguagem de programação', 'Um formato de texto para guardar e trocar dados, baseado em objetos do JavaScript', 'Um banco de dados', 'Um método de array'], correta: 1, explicacao: 'JSON é um formato de dados em texto, usado principalmente para sistemas trocarem informações.', dificuldade: 1 },
    { pergunta: 'Qual método cria uma NOVA lista contendo só os itens que passam em um teste?', opcoes: ['map', 'reduce', 'push', 'filter'], correta: 3, explicacao: 'filter mantém apenas os itens para os quais a função retorna true.', dificuldade: 1 },
    { pergunta: 'O que este código imprime?<pre><code>const nums = [4, 8, 15];\nconsole.log(nums.length);</code></pre>', opcoes: ['2', '15', '3', '27'], correta: 2, explicacao: 'length é a quantidade de itens: 3.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>function f(x) {\n  return x + 1;\n  console.log("oi");\n}\nconsole.log(f(1));</code></pre>', opcoes: ['oi e 2', '2', 'oi', 'undefined'], correta: 1, explicacao: 'O return encerra a função antes do console.log("oi"), que nunca roda. f(1) devolve 2.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>const r = [1, 2, 3].map(n =&gt; n * 10);\nconsole.log(r);</code></pre>', opcoes: ['[10, 20, 30]', '60', '[1, 2, 3]', '[11, 12, 13]'], correta: 0, explicacao: 'map aplica a função a cada item e devolve uma lista do mesmo tamanho: [10, 20, 30].', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>const r = [5, 12, 8, 20].find(n =&gt; n &gt; 10);\nconsole.log(r);</code></pre>', opcoes: ['[12, 20]', '12', '20', 'true'], correta: 1, explicacao: 'find devolve o PRIMEIRO item que passa no teste: 12. Uma lista [12, 20] seria o resultado do filter.', dificuldade: 2 },
    { pergunta: 'O que acontece neste código?<pre><code>function teste() {\n  const segredo = 42;\n}\nteste();\nconsole.log(segredo);</code></pre>', opcoes: ['Imprime 42', 'Imprime undefined', 'ReferenceError, porque segredo só existe dentro da função', 'SyntaxError'], correta: 2, explicacao: 'segredo tem escopo local da função. Fora dela o nome não existe, gerando ReferenceError: segredo is not defined.', dificuldade: 2 },
    { pergunta: 'Qual arrow function é equivalente a <code>function dobro(n) { return n * 2; }</code>?', opcoes: ['const dobro = n => { n * 2 };', 'const dobro = n => n * 2;', 'const dobro => n * 2;', 'const dobro = (n) = n * 2;'], correta: 1, explicacao: 'Sem chaves, o return é automático. Com chaves e sem return (primeira opção), a função devolve undefined. As outras têm sintaxe inválida.', dificuldade: 2 },
    { pergunta: 'Qual o valor de <code>total</code>?<pre><code>const total = [3, 4, 5].reduce((acc, n) =&gt; acc + n, 10);</code></pre>', opcoes: ['12', '22', '60', '10'], correta: 1, explicacao: 'O acumulador começa em 10 (valor inicial): 10 + 3 + 4 + 5 = 22.', dificuldade: 2 },
    { pergunta: 'Qual destes é um JSON válido?', opcoes: ["{ nome: 'Ana' }", '{ "nome": "Ana" }', "{ 'nome': 'Ana' }", '{ "nome": "Ana", }'], correta: 1, explicacao: 'Em JSON, chaves e textos usam sempre aspas duplas e não pode haver vírgula sobrando no final.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>const lista = ["a", "b", "c"];\nconsole.log(lista[lista.length]);</code></pre>', opcoes: ['"c"', '3', 'undefined', 'Um erro'], correta: 2, explicacao: 'lista.length é 3, mas os índices vão de 0 a 2. lista[3] não existe e devolve undefined (sem erro).', dificuldade: 3 },
    { pergunta: 'Dado <code>const ps = [{ n: "A", p: 10 }, { n: "B", p: 30 }, { n: "C", p: 25 }]</code>, qual expressão devolve <code>["B", "C"]</code>?', opcoes: ['ps.filter(x => x.p > 20)', 'ps.map(x => x.p > 20)', 'ps.filter(x => x.p > 20).map(x => x.n)', 'ps.find(x => x.p > 20).n'], correta: 2, explicacao: 'Primeiro filtra os objetos com p > 20, depois transforma cada um no seu nome. Só o filter devolve os objetos inteiros; só o map devolve [false, true, true]; o find pega apenas "B".', dificuldade: 3 },
    { pergunta: 'O que este código imprime?<pre><code>const a = [1, 2, 3];\nconst b = a.map(n =&gt; n * 2);\nconsole.log(a, b);</code></pre>', opcoes: ['[2, 4, 6] [2, 4, 6]', '[1, 2, 3] [2, 4, 6]', '[1, 2, 3] [1, 2, 3]', '[1, 2, 3] undefined'], correta: 1, explicacao: 'map não altera a lista original; ele cria uma nova. a continua [1, 2, 3] e b é [2, 4, 6].', dificuldade: 3 },
    { pergunta: 'O que este código imprime?<pre><code>const user = { nome: "Rui" };\nconsole.log(user.endereco);\nconsole.log(user.endereco.rua);</code></pre>', opcoes: ['undefined e depois undefined', 'Erro já na primeira linha', 'undefined e depois TypeError', '"" e ""'], correta: 2, explicacao: 'Ler propriedade inexistente dá undefined. Mas tentar ler .rua de undefined gera TypeError: Cannot read properties of undefined.', dificuldade: 3 }
  ],
  desafios: [
    {
      id: 'funcoes-dados-d1',
      titulo: 'Média das notas',
      enunciado: '<p>Escreva a função <code>media(notas)</code> que recebe um array de números e retorna a média deles. Se a lista estiver vazia, retorne <code>0</code>.</p><p>Exemplo: <code>media([6, 8, 10])</code> retorna <code>8</code>.</p>',
      codigoInicial: 'function media(notas) {\n  // some tudo e divida pela quantidade\n}',
      nomeFuncao: 'media',
      testes: [
        { entrada: [[6, 8, 10]], esperado: 8 },
        { entrada: [[10]], esperado: 10 },
        { entrada: [[]], esperado: 0 },
        { entrada: [[7, 8]], esperado: 7.5 },
        { entrada: [[0, 0, 0, 4]], esperado: 1 }
      ],
      dica: 'Verifique primeiro se notas.length === 0. Depois some com reduce (ou um for...of) e divida por notas.length.',
      solucao: 'function media(notas) {\n  if (notas.length === 0) {\n    return 0;\n  }\n  const soma = notas.reduce((acc, n) => acc + n, 0);\n  return soma / notas.length;\n}'
    },
    {
      id: 'funcoes-dados-d2',
      titulo: 'Lista de aprovados',
      enunciado: '<p>Escreva a função <code>aprovados(alunos)</code> que recebe uma lista de objetos no formato <code>{ nome: "Ana", nota: 8 }</code> e retorna uma lista apenas com os <strong>nomes</strong> de quem tirou nota <strong>7 ou mais</strong>, na mesma ordem.</p>',
      codigoInicial: 'function aprovados(alunos) {\n  return [];\n}',
      nomeFuncao: 'aprovados',
      testes: [
        { entrada: [[{ nome: 'Ana', nota: 8 }, { nome: 'Beto', nota: 5 }, { nome: 'Caio', nota: 7 }]], esperado: ['Ana', 'Caio'] },
        { entrada: [[{ nome: 'Duda', nota: 6.9 }]], esperado: [] },
        { entrada: [[]], esperado: [] },
        { entrada: [[{ nome: 'Eva', nota: 10 }, { nome: 'Fábio', nota: 7 }]], esperado: ['Eva', 'Fábio'] }
      ],
      dica: 'Encadeie: alunos.filter(a => a.nota >= 7).map(a => a.nome)',
      solucao: 'function aprovados(alunos) {\n  return alunos\n    .filter(a => a.nota >= 7)\n    .map(a => a.nome);\n}'
    },
    {
      id: 'funcoes-dados-d3',
      titulo: 'Contar palavras',
      enunciado: '<p>Escreva a função <code>contarPalavras(frase)</code> que retorna quantas palavras a frase tem. As palavras são separadas por espaços, e pode haver espaços sobrando no início, no fim ou entre as palavras. Frase vazia (ou só com espaços) tem 0 palavras.</p><p>Exemplo: <code>contarPalavras("eu amo programar")</code> retorna <code>3</code>.</p>',
      codigoInicial: 'function contarPalavras(frase) {\n  // dica: frase.split(" ") quebra o texto numa lista\n  return 0;\n}',
      nomeFuncao: 'contarPalavras',
      testes: [
        { entrada: ['eu amo programar'], esperado: 3 },
        { entrada: ['olá'], esperado: 1 },
        { entrada: [''], esperado: 0 },
        { entrada: ['  muitos   espaços  aqui '], esperado: 3 },
        { entrada: ['   '], esperado: 0 }
      ],
      dica: 'frase.split(" ") gera uma lista, mas com textos vazios onde havia espaços sobrando. Use filter para remover os vazios (p => p !== "") e depois veja o length.',
      solucao: 'function contarPalavras(frase) {\n  return frase.split(" ").filter(p => p !== "").length;\n}'
    },
    {
      id: 'funcoes-dados-d4',
      titulo: 'Total do carrinho',
      enunciado: '<p>Escreva a função <code>totalCarrinho(itens)</code> que recebe uma lista de objetos no formato <code>{ nome: "Camiseta", preco: 50, quantidade: 2 }</code> e retorna o valor total (preço × quantidade de cada item, somados). Carrinho vazio vale <code>0</code>.</p>',
      codigoInicial: 'function totalCarrinho(itens) {\n  let total = 0;\n  // percorra os itens\n  return total;\n}',
      nomeFuncao: 'totalCarrinho',
      testes: [
        { entrada: [[{ nome: 'Camiseta', preco: 50, quantidade: 2 }, { nome: 'Boné', preco: 35, quantidade: 1 }]], esperado: 135 },
        { entrada: [[]], esperado: 0 },
        { entrada: [[{ nome: 'Meia', preco: 15, quantidade: 3 }]], esperado: 45 },
        { entrada: [[{ nome: 'Caneta', preco: 2, quantidade: 10 }, { nome: 'Caderno', preco: 20, quantidade: 0 }]], esperado: 20 },
        { entrada: [[{ nome: 'A', preco: 1, quantidade: 1 }, { nome: 'B', preco: 2, quantidade: 2 }, { nome: 'C', preco: 3, quantidade: 3 }]], esperado: 14 }
      ],
      dica: 'Use reduce: itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0). Ou um for...of somando em total.',
      solucao: 'function totalCarrinho(itens) {\n  return itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0);\n}'
    },
    {
      id: 'html-css-d1',
      titulo: 'Montando um link',
      enunciado: `<p>Escreva a função <code>criarLink(texto, url)</code> que retorna o texto HTML de um link.</p>
<p>Exemplo: <code>criarLink("Google", "https://google.com")</code> deve retornar <code>&lt;a href="https://google.com"&gt;Google&lt;/a&gt;</code>.</p>
<p>Se o <code>texto</code> vier vazio (<code>""</code>), use a própria url como texto do link.</p>`,
      codigoInicial: 'function criarLink(texto, url) {\n  // seu código aqui\n}',
      nomeFuncao: 'criarLink',
      testes: [
        { entrada: ['Google', 'https://google.com'], esperado: '<a href="https://google.com">Google</a>' },
        { entrada: ['Contato', '/contato'], esperado: '<a href="/contato">Contato</a>' },
        { entrada: ['', 'https://exemplo.com'], esperado: '<a href="https://exemplo.com">https://exemplo.com</a>' },
        { entrada: ['Ver mais receitas', 'receitas.html'], esperado: '<a href="receitas.html">Ver mais receitas</a>' }
      ],
      dica: 'Junte pedaços de texto com +. Cuidado com as aspas: use aspas simples por fora para poder escrever aspas duplas dentro, como \'<a href="\'. Para o caso vazio, teste if (texto === "").',
      solucao: 'function criarLink(texto, url) {\n  if (texto === "") {\n    texto = url;\n  }\n  return \'<a href="\' + url + \'">\' + texto + \'</a>\';\n}'
    },
    {
      id: 'html-css-d2',
      titulo: 'De RGB para hexadecimal',
      enunciado: `<p>Escreva a função <code>rgbParaHex(r, g, b)</code> que recebe três números de 0 a 255 e retorna a cor em hexadecimal, em letras minúsculas, começando com <code>#</code>.</p>
<p>Exemplos: <code>rgbParaHex(255, 0, 0)</code> retorna <code>"#ff0000"</code> e <code>rgbParaHex(255, 165, 0)</code> retorna <code>"#ffa500"</code>.</p>
<p>Atenção: cada cor precisa ter <strong>sempre dois dígitos</strong>. O número 5 vira <code>"05"</code>, e não <code>"5"</code>.</p>`,
      codigoInicial: 'function rgbParaHex(r, g, b) {\n  // seu código aqui\n}',
      nomeFuncao: 'rgbParaHex',
      testes: [
        { entrada: [255, 0, 0], esperado: '#ff0000' },
        { entrada: [255, 165, 0], esperado: '#ffa500' },
        { entrada: [0, 0, 0], esperado: '#000000' },
        { entrada: [255, 255, 255], esperado: '#ffffff' },
        { entrada: [5, 10, 200], esperado: '#050ac8' }
      ],
      dica: 'Em JavaScript, numero.toString(16) converte para base 16 (ex.: (165).toString(16) dá "a5"). Para garantir dois dígitos, use .padStart(2, "0"). Crie uma função auxiliar e use-a nas três cores.',
      solucao: 'function rgbParaHex(r, g, b) {\n  function doisDigitos(n) {\n    return n.toString(16).padStart(2, "0");\n  }\n  return "#" + doisDigitos(r) + doisDigitos(g) + doisDigitos(b);\n}'
    }
  ],
  flashcards: [
    { frente: 'Função', verso: 'Bloco de código com nome, escrito uma vez e chamado quantas vezes for preciso.' },
    { frente: 'Parâmetro x argumento', verso: 'Parâmetro: variável na declaração da função. Argumento: valor passado na chamada.' },
    { frente: 'return', verso: 'Devolve um valor para quem chamou e encerra a função. Sem return, a função devolve undefined.' },
    { frente: 'Escopo', verso: 'Onde uma variável existe. Variáveis criadas dentro de uma função ou bloco só existem ali.' },
    { frente: 'Arrow function', verso: 'Forma curta de função: const dobro = n => n * 2; (sem chaves, retorna automaticamente).' },
    { frente: 'Array', verso: 'Lista ordenada de valores entre [ ]. Índices começam em 0; length dá o tamanho.' },
    { frente: 'push / pop', verso: 'push adiciona no final do array; pop remove e devolve o último item.' },
    { frente: 'map', verso: 'Transforma cada item e devolve uma nova lista do mesmo tamanho.' },
    { frente: 'filter / find', verso: 'filter devolve uma lista com todos que passam no teste; find devolve só o primeiro (ou undefined).' },
    { frente: 'reduce', verso: 'Combina todos os itens num único valor usando um acumulador e um valor inicial.' },
    { frente: 'Objeto', verso: 'Conjunto de pares chave: valor entre { }. Acesso por obj.chave ou obj["chave"]. Função dentro dele é um método.' },
    { frente: 'JSON', verso: 'Formato de texto para trocar dados. JSON.stringify: objeto → texto. JSON.parse: texto → objeto.' }
  ]
});
