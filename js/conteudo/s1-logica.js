registrarDisciplina({
  id: 'logica',
  nome: 'Lógica de Programação',
  semestre: 1,
  icone: '🧠',
  resumo: 'Aprenda a pensar como programador: quebrar problemas em passos, guardar informações em variáveis, tomar decisões e repetir tarefas — a base de qualquer linguagem.',
  aulas: [
    {
      id: 'logica-1',
      titulo: 'Algoritmos e pseudocódigo',
      minutos: 11,
      conteudo: [
        { tipo: 'texto', html: `<p>Um <strong>algoritmo</strong> é uma sequência finita e ordenada de passos para resolver um problema. Você já usa algoritmos todo dia sem perceber: uma receita de bolo, o caminho até o trabalho, o manual para montar um móvel.</p>
<p>Programar é, antes de tudo, escrever algoritmos — só que para um computador, que é muito rápido mas <strong>não tem bom senso</strong>: ele faz exatamente o que você mandar, nem mais nem menos.</p>` },
        { tipo: 'texto', html: `<p>Exemplo — algoritmo para fazer café:</p>
<ol>
<li>Ferver a água.</li>
<li>Colocar o filtro no suporte.</li>
<li>Colocar 2 colheres de pó no filtro.</li>
<li>Despejar a água quente sobre o pó.</li>
<li>Esperar coar.</li>
</ol>
<p>Repare: a <strong>ordem importa</strong>. Se você despejar a água antes de colocar o pó, o resultado é água quente, não café. Um bom algoritmo é <strong>claro</strong> (sem dúvidas), <strong>ordenado</strong> e <strong>termina</strong> (é finito).</p>` },
        { tipo: 'check', pergunta: 'Qual destas NÃO é uma característica de um bom algoritmo?', opcoes: ['Ter passos em uma ordem definida', 'Ser infinito, para nunca parar', 'Não deixar dúvidas sobre o que fazer'], correta: 1, explicacao: 'Algoritmo precisa terminar (ser finito). Um programa que nunca para geralmente é um defeito.' },
        { tipo: 'texto', html: `<p>Toda solução costuma ter três partes:</p>
<ul>
<li><strong>Entrada</strong>: os dados que chegam (ex.: as notas de um aluno).</li>
<li><strong>Processamento</strong>: o que se faz com eles (ex.: calcular a média).</li>
<li><strong>Saída</strong>: o resultado (ex.: mostrar "Aprovado" ou "Reprovado").</li>
</ul>` },
        { tipo: 'texto', html: `<p>Antes de escrever em uma linguagem de verdade, muitas faculdades ensinam com <strong>pseudocódigo</strong>: um jeito de escrever algoritmos em português estruturado, sem se preocupar com as regras de uma linguagem específica. No Brasil, o mais comum é o <strong>Portugol</strong> (usado em ferramentas como VisuAlg e Portugol Studio).</p>` },
        { tipo: 'codigo', legenda: 'Pseudocódigo', codigo: `algoritmo "MediaDoAluno"
var
   nota1, nota2, media: real
inicio
   escreva("Digite a primeira nota: ")
   leia(nota1)
   escreva("Digite a segunda nota: ")
   leia(nota2)
   media <- (nota1 + nota2) / 2
   escreval("Sua média é ", media)
fimalgoritmo` },
        { tipo: 'dica', html: 'Em Portugol, <code>leia</code> é entrada, <code>escreva</code> é saída e a setinha <code>&lt;-</code> significa "recebe" (atribuição). Leia <code>media &lt;- 7</code> como "media recebe 7".' },
        { tipo: 'codigo', codigo: `// O mesmo algoritmo em JavaScript.
// Aqui as notas já vêm prontas (no lugar do "leia"):
let nota1 = 8;
let nota2 = 6;
let media = (nota1 + nota2) / 2;
console.log("Sua média é", media);`, executavel: true },
        { tipo: 'atencao', html: 'Erro comum de iniciante: pular direto para o código sem entender o problema. Antes de programar, escreva os passos em português, mesmo que num papel. Se você não consegue explicar a solução em palavras, o computador também não vai conseguir executá-la.' },
        { tipo: 'check', pergunta: 'No algoritmo da média, calcular (nota1 + nota2) / 2 é qual parte?', opcoes: ['Entrada', 'Processamento', 'Saída'], correta: 1, explicacao: 'Ler as notas é entrada, calcular é processamento e mostrar a média é saída.' },
        { tipo: 'trabalho', html: 'Devs experientes fazem isso o tempo todo: antes de mexer no código de uma tarefa, escrevem a lógica em comentários ou desenham um <strong>fluxograma</strong> (diagrama com caixas e setas mostrando os passos). Em entrevistas de emprego, explicar seu raciocínio em voz alta antes de codar conta muitos pontos.' }
      ]
    },
    {
      id: 'logica-2',
      titulo: 'Variáveis, tipos e operadores',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Uma <strong>variável</strong> é uma caixinha com nome onde o programa guarda um valor para usar depois. Como uma gaveta etiquetada "idade" com o número 20 dentro. O valor pode mudar (por isso "variável"), mas o nome da gaveta continua o mesmo.</p>` },
        { tipo: 'texto', html: `<p>Cada valor tem um <strong>tipo</strong>. Os básicos:</p>
<table>
<tr><th>Tipo</th><th>Portugol</th><th>Exemplos</th></tr>
<tr><td>Número inteiro</td><td><code>inteiro</code></td><td>10, -3, 0</td></tr>
<tr><td>Número com casas decimais</td><td><code>real</code></td><td>7.5, 3.14</td></tr>
<tr><td>Texto</td><td><code>caractere</code></td><td>"Ana", "Rua A, 10"</td></tr>
<tr><td>Booleano (verdadeiro ou falso)</td><td><code>logico</code></td><td>verdadeiro, falso</td></tr>
</table>
<p>Textos ficam entre aspas. Repare que em programação usamos <strong>ponto</strong> para casas decimais: <code>7.5</code>, não 7,5.</p>` },
        { tipo: 'codigo', codigo: `let nome = "Bia";        // texto
let idade = 19;          // número
let altura = 1.68;       // número com decimais
let matriculada = true;  // booleano (true = verdadeiro)
console.log(nome, idade, altura, matriculada);

idade = idade + 1;       // a variável mudou!
console.log("Ano que vem:", idade);`, executavel: true },
        { tipo: 'texto', html: `<p><strong>Operadores aritméticos</strong> fazem contas:</p>
<table>
<tr><th>Operador</th><th>Significado</th><th>Exemplo</th><th>Resultado</th></tr>
<tr><td><code>+</code></td><td>soma</td><td>5 + 2</td><td>7</td></tr>
<tr><td><code>-</code></td><td>subtração</td><td>5 - 2</td><td>3</td></tr>
<tr><td><code>*</code></td><td>multiplicação</td><td>5 * 2</td><td>10</td></tr>
<tr><td><code>/</code></td><td>divisão</td><td>5 / 2</td><td>2.5</td></tr>
<tr><td><code>%</code></td><td>resto da divisão</td><td>5 % 2</td><td>1</td></tr>
</table>
<p>O <code>%</code> (em Portugol, <code>mod</code>) é muito útil: se <code>n % 2</code> dá 0, o número é par.</p>` },
        { tipo: 'texto', html: `<p><strong>Operadores relacionais</strong> comparam valores e sempre dão um booleano (verdadeiro ou falso):</p>
<ul>
<li><code>&gt;</code> maior, <code>&lt;</code> menor, <code>&gt;=</code> maior ou igual, <code>&lt;=</code> menor ou igual</li>
<li><code>===</code> igual e <code>!==</code> diferente (em JavaScript; em Portugol é <code>=</code> e <code>&lt;&gt;</code>)</li>
</ul>` },
        { tipo: 'check', pergunta: 'Quanto vale 17 % 5?', opcoes: ['3', '2', '3.4'], correta: 1, explicacao: '17 dividido por 5 dá 3 e sobra 2. O operador % devolve o resto: 2.' },
        { tipo: 'texto', html: `<p><strong>Operadores lógicos</strong> combinam condições:</p>
<ul>
<li><strong>E</strong> (<code>&amp;&amp;</code> em JS): verdadeiro só se <em>as duas</em> forem verdadeiras.</li>
<li><strong>OU</strong> (<code>||</code> em JS): verdadeiro se <em>pelo menos uma</em> for verdadeira.</li>
<li><strong>NÃO</strong> (<code>!</code> em JS): inverte o valor.</li>
</ul>
<p>A <strong>tabela-verdade</strong> mostra todas as combinações (V = verdadeiro, F = falso):</p>
<table>
<tr><th>A</th><th>B</th><th>A E B</th><th>A OU B</th><th>NÃO A</th></tr>
<tr><td>V</td><td>V</td><td>V</td><td>V</td><td>F</td></tr>
<tr><td>V</td><td>F</td><td>F</td><td>V</td><td>F</td></tr>
<tr><td>F</td><td>V</td><td>F</td><td>V</td><td>V</td></tr>
<tr><td>F</td><td>F</td><td>F</td><td>F</td><td>V</td></tr>
</table>` },
        { tipo: 'dica', html: 'Macete: <strong>E é exigente</strong> (precisa de tudo verdadeiro). <strong>OU é bonzinho</strong> (basta um verdadeiro). "Pode entrar quem tem ingresso E documento" — faltou um, não entra. "Pagamento em Pix OU cartão" — qualquer um serve.' },
        { tipo: 'codigo', codigo: `let idade = 20;
let temIngresso = true;
console.log(idade >= 18 && temIngresso); // E: true
console.log(idade < 18 || temIngresso);  // OU: true
console.log(!temIngresso);               // NÃO: false
console.log(10 % 2 === 0);               // 10 é par? true`, executavel: true },
        { tipo: 'atencao', html: 'Não confunda <strong>atribuição</strong> com <strong>comparação</strong>. Em JavaScript, <code>=</code> guarda um valor (<code>x = 5</code>, "x recebe 5"). Para comparar, use <code>===</code> (<code>x === 5</code>, "x é igual a 5?"). Usar <code>=</code> dentro de uma condição é um dos bugs mais clássicos.' },
        { tipo: 'check', pergunta: 'Se A é verdadeiro e B é falso, quanto vale (A E B) OU (NÃO B)?', opcoes: ['Falso', 'Verdadeiro', 'Depende do valor de A'], correta: 1, explicacao: 'A E B = falso. NÃO B = verdadeiro. falso OU verdadeiro = verdadeiro.' },
        { tipo: 'trabalho', html: 'Regras de negócio são cheias de operadores lógicos: "frete grátis se o valor for maior que 200 <strong>E</strong> o CEP for da capital", "desconto para estudante <strong>OU</strong> idoso". Boa parte dos bugs reais vem de trocar um E por um OU — por isso devs e testadores (QA) montam tabelas-verdade para testar todas as combinações.' }
      ]
    },
    {
      id: 'logica-3',
      titulo: 'Decisões: se e senão',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Até agora os algoritmos seguiam uma linha reta. Mas a vida real tem decisões: <em>se</em> estiver chovendo, leve o guarda-chuva; <em>senão</em>, vá de boné.</p>
<p>Em programação isso se chama <strong>estrutura condicional</strong>. O computador avalia uma condição (que resulta em verdadeiro ou falso) e escolhe qual caminho seguir.</p>` },
        { tipo: 'codigo', legenda: 'Pseudocódigo', codigo: `se media >= 7 entao
   escreval("Aprovado")
senao
   escreval("Reprovado")
fimse` },
        { tipo: 'codigo', codigo: `let media = 6.5;
if (media >= 7) {
  console.log("Aprovado");
} else {
  console.log("Reprovado");
}
// Mude a média para 8 e execute de novo!`, executavel: true },
        { tipo: 'texto', html: `<p>Em JavaScript, <code>if</code> significa "se" e <code>else</code> significa "senão". A condição vai entre parênteses e o que deve acontecer vai entre chaves <code>{ }</code>.</p>
<p>Quando há mais de dois caminhos, encadeamos condições com <code>else if</code> ("senão, se"):</p>` },
        { tipo: 'codigo', codigo: `let media = 5;
if (media >= 7) {
  console.log("Aprovado");
} else if (media >= 4) {
  console.log("Recuperação");
} else {
  console.log("Reprovado");
}`, executavel: true },
        { tipo: 'dica', html: 'A ordem importa: o computador testa de cima para baixo e para no <strong>primeiro</strong> caminho verdadeiro. Se você testasse <code>media &gt;= 4</code> primeiro, uma média 9 cairia em "Recuperação"! Comece pela condição mais restrita.' },
        { tipo: 'check', pergunta: 'No código acima, o que aparece se media for 7?', opcoes: ['Recuperação', 'Reprovado', 'Aprovado'], correta: 2, explicacao: '7 >= 7 é verdadeiro, então a primeira condição já é aceita e imprime "Aprovado".' },
        { tipo: 'codigo', codigo: `// Maior de três números
let a = 12, b = 30, c = 7;
let maior = a;
if (b > maior) {
  maior = b;
}
if (c > maior) {
  maior = c;
}
console.log("O maior é", maior);`, executavel: true },
        { tipo: 'atencao', html: 'Cuidado com os <strong>limites</strong>. "Maior que 18" (<code>&gt; 18</code>) não inclui o 18; "a partir de 18" (<code>&gt;= 18</code>) inclui. Esse detalhe de um número só causa muitos bugs — sempre teste o valor exato do limite.' },
        { tipo: 'check', pergunta: 'Uma loja dá desconto para compras a partir de R$ 100. Qual condição está correta?', opcoes: ['valor > 100', 'valor >= 100', 'valor < 100'], correta: 1, explicacao: '"A partir de 100" inclui o próprio 100, então usamos >=. Com > 100, uma compra de exatamente R$ 100 ficaria sem desconto.' },
        { tipo: 'trabalho', html: 'Condicionais estão em todo sistema: validar se a senha tem 8 caracteres, decidir se mostra o botão "Comprar" ou "Esgotado", calcular imposto por faixa de salário. Quando um cliente diz "às vezes o sistema faz a coisa errada", quase sempre o culpado é uma condição com limite errado ou na ordem errada.' }
      ]
    },
    {
      id: 'logica-4',
      titulo: 'Repetições e teste de mesa',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Imagine imprimir os números de 1 a 1000. Escrever mil linhas? Não! Usamos uma <strong>estrutura de repetição</strong>, também chamada de <strong>laço</strong> ou <em>loop</em> (inglês para "volta").</p>
<p>Os dois laços mais comuns:</p>
<ul>
<li><strong>enquanto</strong> (<code>while</code>): repete <em>enquanto</em> uma condição for verdadeira. Bom quando você não sabe quantas vezes vai repetir.</li>
<li><strong>para</strong> (<code>for</code>): repete um número conhecido de vezes, com um contador.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Pseudocódigo', codigo: `i <- 1
enquanto i <= 5 faca
   escreval(i)
   i <- i + 1
fimenquanto

para i de 1 ate 5 faca
   escreval(i)
fimpara` },
        { tipo: 'codigo', codigo: `// enquanto (while)
let i = 1;
while (i <= 5) {
  console.log("while:", i);
  i = i + 1;
}

// para (for): início; condição; passo
for (let j = 1; j <= 5; j++) {
  console.log("for:", j);
}`, executavel: true },
        { tipo: 'dica', html: '<code>j++</code> é um atalho para <code>j = j + 1</code>. O <code>for</code> junta em uma linha as três partes de todo laço: <strong>onde começa</strong> (<code>let j = 1</code>), <strong>até quando vai</strong> (<code>j &lt;= 5</code>) e <strong>como avança</strong> (<code>j++</code>).' },
        { tipo: 'atencao', html: '<strong>Laço infinito</strong>: se você esquecer de avançar o contador (o <code>i = i + 1</code>), a condição nunca fica falsa e o programa trava repetindo para sempre. Sempre confira: alguma coisa dentro do laço faz a condição um dia ficar falsa?' },
        { tipo: 'codigo', codigo: `// Somar de 1 até n, usando um "acumulador"
let n = 4;
let soma = 0;
for (let i = 1; i <= n; i++) {
  soma = soma + i;
}
console.log("Soma de 1 até", n, "=", soma); // 10`, executavel: true },
        { tipo: 'texto', html: `<p>Como ter certeza de que o algoritmo está certo? Fazendo um <strong>teste de mesa</strong>: você simula a execução no papel, linha por linha, anotando o valor de cada variável numa tabela.</p>
<p>Teste de mesa do código acima (n = 4):</p>
<table>
<tr><th>Volta</th><th>i</th><th>soma antes</th><th>soma depois</th></tr>
<tr><td>1ª</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td>2ª</td><td>2</td><td>1</td><td>3</td></tr>
<tr><td>3ª</td><td>3</td><td>3</td><td>6</td></tr>
<tr><td>4ª</td><td>4</td><td>6</td><td>10</td></tr>
</table>
<p>Quando <code>i</code> vira 5, a condição <code>i &lt;= 4</code> fica falsa e o laço termina. Resultado: 10. ✔</p>` },
        { tipo: 'check', pergunta: 'Quantas vezes este laço repete? <code>for (let i = 0; i &lt; 3; i++)</code>', opcoes: ['2 vezes', '3 vezes', '4 vezes'], correta: 1, explicacao: 'i vale 0, 1 e 2. Quando vira 3, a condição i < 3 fica falsa. Total: 3 vezes.' },
        { tipo: 'codigo', codigo: `// FizzBuzz: um clássico de entrevista
for (let i = 1; i <= 15; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}`, executavel: true },
        { tipo: 'check', pergunta: 'No FizzBuzz acima, por que testamos "divisível por 3 E por 5" primeiro?', opcoes: ['Porque senão o 15 cairia em "Fizz" e nunca chegaria em "FizzBuzz"', 'Porque o JavaScript exige que o && venha primeiro', 'Não faz diferença a ordem'], correta: 0, explicacao: 'Os testes param no primeiro verdadeiro. 15 % 3 === 0 é verdadeiro, então se o teste do 3 viesse antes, ele imprimiria "Fizz".' },
        { tipo: 'trabalho', html: 'Laços aparecem em qualquer sistema que processa listas: enviar e-mail para todos os clientes, somar os itens do carrinho, gerar os boletos do mês. E o teste de mesa não é coisa só de faculdade: quando um código dá resultado errado, devs fazem exatamente isso — acompanham os valores das variáveis passo a passo (com papel ou com uma ferramenta chamada <strong>depurador</strong>) até achar onde a conta desanda.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'O que é um algoritmo?', opcoes: ['Um tipo de computador', 'Uma sequência finita e ordenada de passos para resolver um problema', 'Uma linguagem de programação específica', 'Um erro no programa'], correta: 1, explicacao: 'Algoritmo é a receita de passos. Não é máquina, não é uma linguagem (pode ser escrito em qualquer uma) e não é erro.', dificuldade: 1 },
    { pergunta: 'Para que serve o pseudocódigo (como o Portugol)?', opcoes: ['Para rodar programas mais rápido', 'Para escrever algoritmos em português estruturado, sem as regras de uma linguagem real', 'Para substituir o sistema operacional', 'Para criar páginas web'], correta: 1, explicacao: 'Pseudocódigo é uma forma de planejar e ensinar lógica. Ele não roda diretamente como um programa comum.', dificuldade: 1 },
    { pergunta: 'Qual tipo de dado é mais adequado para guardar se um usuário está logado ou não?', opcoes: ['Texto', 'Número inteiro', 'Booleano (lógico)', 'Número real'], correta: 2, explicacao: 'Só há duas possibilidades (sim/não), exatamente o que o booleano representa: verdadeiro ou falso.', dificuldade: 1 },
    { pergunta: 'Quanto vale <code>10 % 3</code>?', opcoes: ['3', '1', '3.33', '0'], correta: 1, explicacao: '10 ÷ 3 = 3 e sobra 1. O operador % retorna o resto: 1.', dificuldade: 1 },
    { pergunta: 'Na tabela-verdade, quando "A E B" é verdadeiro?', opcoes: ['Quando pelo menos um é verdadeiro', 'Quando os dois são falsos', 'Somente quando os dois são verdadeiros', 'Sempre'], correta: 2, explicacao: 'O E exige que as duas condições sejam verdadeiras. "Pelo menos um" descreve o OU.', dificuldade: 1 },
    { pergunta: 'Se A é falso, quanto vale NÃO A?', opcoes: ['Falso', 'Verdadeiro', 'Zero', 'Indefinido'], correta: 1, explicacao: 'O NÃO inverte o valor: NÃO falso = verdadeiro.', dificuldade: 1 },
    { pergunta: 'Qual estrutura é usada para tomar decisões no algoritmo?', opcoes: ['enquanto', 'para', 'se / senão', 'var'], correta: 2, explicacao: 'se/senão (if/else) escolhe um caminho. enquanto e para são laços de repetição; var declara variáveis.', dificuldade: 1 },
    { pergunta: 'O que é um teste de mesa?', opcoes: ['Testar o computador sobre a mesa', 'Simular a execução do algoritmo no papel, anotando os valores das variáveis passo a passo', 'Um tipo de laço de repetição', 'Uma prova prática da faculdade'], correta: 1, explicacao: 'Teste de mesa é acompanhar, manualmente, como as variáveis mudam a cada linha, para conferir se o algoritmo está certo.', dificuldade: 1 },
    { pergunta: 'Qual o valor de <code>idade</code> no final?<pre><code>let idade = 15;\nidade = idade + 3;\nidade = idade * 2;</code></pre>', opcoes: ['18', '36', '33', '30'], correta: 1, explicacao: 'Começa em 15, vira 15 + 3 = 18 e depois 18 × 2 = 36.', dificuldade: 2 },
    { pergunta: 'Com A = verdadeiro, B = falso e C = verdadeiro, quanto vale <code>A E (B OU C)</code>?', opcoes: ['Verdadeiro', 'Falso', 'Não dá para saber', 'Depende de B'], correta: 0, explicacao: 'B OU C = falso OU verdadeiro = verdadeiro. Depois, A E verdadeiro = verdadeiro E verdadeiro = verdadeiro.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>let x = 8;\nif (x &gt; 10) {\n  console.log("A");\n} else if (x &gt; 5) {\n  console.log("B");\n} else {\n  console.log("C");\n}</code></pre>', opcoes: ['A', 'B', 'C', 'B e C'], correta: 1, explicacao: '8 > 10 é falso; 8 > 5 é verdadeiro, então imprime "B" e para — o else não é executado.', dificuldade: 2 },
    { pergunta: 'Quantas vezes "oi" é impresso?<pre><code>for (let i = 1; i &lt;= 4; i++) {\n  console.log("oi");\n}</code></pre>', opcoes: ['3', '5', '4', '1'], correta: 2, explicacao: 'i vale 1, 2, 3 e 4. Quando vira 5, a condição i <= 4 fica falsa. São 4 repetições.', dificuldade: 2 },
    { pergunta: 'Qual condição verifica corretamente se um número <code>n</code> é ímpar?', opcoes: ['n % 2 === 0', 'n / 2 === 1', 'n % 2 !== 0', 'n % 1 === 0'], correta: 2, explicacao: 'Ímpar é quando a divisão por 2 deixa resto diferente de zero. n % 2 === 0 testa par; n % 1 é sempre 0 para inteiros.', dificuldade: 2 },
    { pergunta: 'Qual a diferença principal entre os laços "enquanto" e "para"?', opcoes: ['"para" só funciona com textos', '"enquanto" repete enquanto uma condição for verdadeira; "para" é usado quando se sabe quantas vezes repetir, com um contador', '"enquanto" nunca pode virar laço infinito', 'Não existe diferença nenhuma de uso'], correta: 1, explicacao: 'O enquanto é guiado por uma condição; o para organiza contador, condição e passo em um lugar. Ambos podem virar laço infinito se mal escritos.', dificuldade: 2 },
    { pergunta: 'O que acontece com este código?<pre><code>let i = 1;\nwhile (i &lt;= 3) {\n  console.log(i);\n}</code></pre>', opcoes: ['Imprime 1, 2, 3', 'Imprime só 1', 'Não imprime nada', 'Fica preso num laço infinito imprimindo 1'], correta: 3, explicacao: 'Ninguém aumenta o i dentro do laço, então i <= 3 é sempre verdadeiro: laço infinito.', dificuldade: 2 },
    { pergunta: 'Ingresso de cinema: meia-entrada para estudantes OU maiores de 60 anos. Qual expressão representa isso?', opcoes: ['estudante && idade > 60', 'estudante || idade > 60', '!estudante || idade > 60', 'estudante && !(idade > 60)'], correta: 1, explicacao: 'Basta uma das condições ser verdadeira, então é OU (||). Com && só teria meia-entrada quem fosse estudante E maior de 60.', dificuldade: 2 },
    { pergunta: 'Qual o valor de <code>soma</code> ao final?<pre><code>let soma = 0;\nfor (let i = 2; i &lt;= 6; i = i + 2) {\n  soma = soma + i;\n}</code></pre>', opcoes: ['12', '20', '6', '10'], correta: 0, explicacao: 'O passo é de 2 em 2: i vale 2, 4 e 6. Soma = 2 + 4 + 6 = 12.', dificuldade: 3 },
    { pergunta: 'Um programador escreveu:<pre><code>if (nota &gt;= 5) {\n  console.log("Recuperação");\n} else if (nota &gt;= 7) {\n  console.log("Aprovado");\n}</code></pre>Qual o problema?', opcoes: ['Nenhum, está correto', 'Falta um else no final, por isso dá erro de sintaxe', 'Uma nota 9 imprime "Recuperação", pois o primeiro teste já é verdadeiro e o segundo nunca é alcançado', 'O operador >= não existe em JavaScript'], correta: 2, explicacao: 'A ordem está invertida: toda nota >= 7 também é >= 5. Deveria testar >= 7 primeiro. O else final é opcional.', dificuldade: 3 },
    { pergunta: 'O que este código imprime?<pre><code>let c = 0;\nfor (let i = 1; i &lt;= 10; i++) {\n  if (i % 3 === 0) {\n    c++;\n  }\n}\nconsole.log(c);</code></pre>', opcoes: ['10', '3', '4', '30'], correta: 1, explicacao: 'Conta os múltiplos de 3 entre 1 e 10: 3, 6 e 9. Total: 3.', dificuldade: 3 },
    { pergunta: 'Qual expressão é verdadeira APENAS quando x está entre 1 e 10, incluindo os dois?', opcoes: ['x >= 1 || x <= 10', 'x > 1 && x < 10', 'x >= 1 && x <= 10', '!(x >= 1) && x <= 10'], correta: 2, explicacao: 'Precisa ser ao mesmo tempo >= 1 E <= 10. Com OU, qualquer número passaria; com > e < os limites 1 e 10 ficariam de fora.', dificuldade: 3 }
  ],
  desafios: [
    {
      id: 'logica-d1',
      titulo: 'Par ou ímpar',
      enunciado: '<p>Escreva a função <code>parOuImpar(n)</code> que retorna o texto <code>"par"</code> se o número for par, ou <code>"ímpar"</code> se for ímpar (com acento).</p>',
      codigoInicial: 'function parOuImpar(n) {\n  // use o operador % e retorne "par" ou "ímpar"\n}',
      nomeFuncao: 'parOuImpar',
      testes: [
        { entrada: [4], esperado: 'par' },
        { entrada: [7], esperado: 'ímpar' },
        { entrada: [0], esperado: 'par' },
        { entrada: [1], esperado: 'ímpar' },
        { entrada: [100], esperado: 'par' }
      ],
      dica: 'Se n % 2 === 0, o número é par. Use if/else e return.',
      solucao: 'function parOuImpar(n) {\n  if (n % 2 === 0) {\n    return "par";\n  } else {\n    return "ímpar";\n  }\n}'
    },
    {
      id: 'logica-d2',
      titulo: 'O maior de três',
      enunciado: '<p>Escreva a função <code>maiorDeTres(a, b, c)</code> que retorna o maior dos três números recebidos.</p><p>Não vale usar <code>Math.max</code>: resolva com <code>if</code>!</p>',
      codigoInicial: 'function maiorDeTres(a, b, c) {\n  let maior = a;\n  // compare com b e com c\n  return 0;\n}',
      nomeFuncao: 'maiorDeTres',
      testes: [
        { entrada: [1, 2, 3], esperado: 3 },
        { entrada: [9, 4, 7], esperado: 9 },
        { entrada: [5, 8, 2], esperado: 8 },
        { entrada: [4, 4, 4], esperado: 4 },
        { entrada: [-3, -1, -7], esperado: -1 }
      ],
      dica: 'Comece supondo que o maior é a. Se b for maior que ele, o maior passa a ser b. Depois faça o mesmo com c. No fim, retorne maior.',
      solucao: 'function maiorDeTres(a, b, c) {\n  let maior = a;\n  if (b > maior) {\n    maior = b;\n  }\n  if (c > maior) {\n    maior = c;\n  }\n  return maior;\n}'
    },
    {
      id: 'logica-d3',
      titulo: 'Soma de 1 até n',
      enunciado: '<p>Escreva a função <code>somaAte(n)</code> que retorna a soma de todos os números inteiros de 1 até <code>n</code>. Se <code>n</code> for 0, retorne 0.</p><p>Exemplo: <code>somaAte(4)</code> retorna <code>10</code> (1 + 2 + 3 + 4).</p>',
      codigoInicial: 'function somaAte(n) {\n  let soma = 0;\n  // use um laço for de 1 até n\n  return soma;\n}',
      nomeFuncao: 'somaAte',
      testes: [
        { entrada: [4], esperado: 10 },
        { entrada: [1], esperado: 1 },
        { entrada: [0], esperado: 0 },
        { entrada: [10], esperado: 55 },
        { entrada: [100], esperado: 5050 }
      ],
      dica: 'for (let i = 1; i <= n; i++) { soma = soma + i; }',
      solucao: 'function somaAte(n) {\n  let soma = 0;\n  for (let i = 1; i <= n; i++) {\n    soma = soma + i;\n  }\n  return soma;\n}'
    },
    {
      id: 'logica-d4',
      titulo: 'FizzBuzz de um número',
      enunciado: '<p>Escreva a função <code>fizzBuzz(n)</code> que retorna:</p><ul><li><code>"FizzBuzz"</code> se <code>n</code> for divisível por 3 e por 5;</li><li><code>"Fizz"</code> se for divisível só por 3;</li><li><code>"Buzz"</code> se for divisível só por 5;</li><li>o próprio número, <strong>como texto</strong>, nos outros casos (ex.: <code>"7"</code>).</li></ul>',
      codigoInicial: 'function fizzBuzz(n) {\n  // lembre: teste primeiro o caso de 3 E 5\n}',
      nomeFuncao: 'fizzBuzz',
      testes: [
        { entrada: [3], esperado: 'Fizz' },
        { entrada: [10], esperado: 'Buzz' },
        { entrada: [15], esperado: 'FizzBuzz' },
        { entrada: [7], esperado: '7' },
        { entrada: [30], esperado: 'FizzBuzz' },
        { entrada: [1], esperado: '1' }
      ],
      dica: 'Use if / else if / else. Para transformar o número em texto, use String(n).',
      solucao: 'function fizzBuzz(n) {\n  if (n % 3 === 0 && n % 5 === 0) {\n    return "FizzBuzz";\n  } else if (n % 3 === 0) {\n    return "Fizz";\n  } else if (n % 5 === 0) {\n    return "Buzz";\n  } else {\n    return String(n);\n  }\n}'
    }
  ],
  flashcards: [
    { frente: 'Algoritmo', verso: 'Sequência finita e ordenada de passos para resolver um problema.' },
    { frente: 'Pseudocódigo / Portugol', verso: 'Algoritmo escrito em português estruturado, sem as regras de uma linguagem real.' },
    { frente: 'Entrada, processamento e saída', verso: 'Dados que chegam → o que se faz com eles → resultado mostrado.' },
    { frente: 'Variável', verso: 'Caixinha com nome que guarda um valor que pode mudar durante o programa.' },
    { frente: 'Tipos básicos', verso: 'Número (inteiro/real), texto (caractere) e booleano (lógico: verdadeiro/falso).' },
    { frente: 'Operador %', verso: 'Resto da divisão. n % 2 === 0 significa que n é par.' },
    { frente: 'E (&&)', verso: 'Verdadeiro só quando as duas condições são verdadeiras.' },
    { frente: 'OU (||)', verso: 'Verdadeiro quando pelo menos uma condição é verdadeira.' },
    { frente: 'NÃO (!)', verso: 'Inverte o valor: verdadeiro vira falso e vice-versa.' },
    { frente: 'se / senão (if / else)', verso: 'Estrutura condicional: escolhe um caminho conforme a condição for verdadeira ou falsa.' },
    { frente: 'Laço infinito', verso: 'Repetição que nunca termina porque a condição nunca fica falsa (ex.: esqueceu de aumentar o contador).' },
    { frente: 'Teste de mesa', verso: 'Simular o algoritmo no papel, anotando o valor das variáveis a cada passo.' }
  ]
});
