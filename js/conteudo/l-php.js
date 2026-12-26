registrarDisciplina({
  id: 'php',
  nome: 'PHP',
  semestre: 3,
  nivel: 1,
  icone: '🐘',
  eletiva: true,
  linguagem: 'PHP',
  resumo: 'A linguagem de servidor por trás do WordPress e do Laravel, muito pedida no mercado brasileiro. Aprenda a sintaxe, arrays, formulários e banco de dados com segurança.',
  aulas: [
    {
      id: 'php-1',
      titulo: 'O que é PHP e a sintaxe básica',
      minutos: 11,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>PHP</strong> é uma linguagem que roda no <strong>servidor</strong> (o computador que hospeda o site), e não no navegador. Quando alguém acessa uma página PHP, o servidor executa o código, monta o HTML e só então manda o resultado para o navegador. O visitante nunca vê o código PHP, só o HTML pronto.</p>
<p>Pense num restaurante: o JavaScript do navegador é o garçom na mesa; o PHP é a cozinha, que prepara o prato longe da vista do cliente.</p>` },
        { tipo: 'texto', html: `<p>Onde o PHP aparece:</p>
<ul>
<li><strong>WordPress</strong> — a plataforma de sites mais usada do mundo é feita em PHP.</li>
<li><strong>Laravel</strong> — o framework PHP mais popular para sistemas web.</li>
<li>Lojas virtuais, sistemas de gestão e milhares de sites de empresas brasileiras. Hospedagens baratas no Brasil quase sempre já vêm com PHP.</li>
</ul>` },
        { tipo: 'texto', html: `<p>Regras básicas da sintaxe:</p>
<ul>
<li>O código fica entre <code>&lt;?php</code> e <code>?&gt;</code> (em arquivos só de PHP, o <code>?&gt;</code> final é omitido).</li>
<li>Toda variável começa com <strong><code>$</code></strong>: <code>$nome</code>, <code>$idade</code>.</li>
<li>Toda instrução termina com <strong>ponto e vírgula</strong>.</li>
<li><code>echo</code> mostra algo na página (parecido com <code>console.log</code>, mas vai para o HTML).</li>
<li>Textos são <strong>concatenados com ponto</strong> (<code>.</code>), não com <code>+</code>.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'PHP', codigo: `<?php
$nome = "Ana";
$idade = 28;

echo "Olá, " . $nome . "!\\n";
echo "Você tem $idade anos.\\n";   // aspas duplas trocam $idade pelo valor
echo 'Sem troca: $idade';          // aspas simples mostram literalmente` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá, Ana!
Você tem 28 anos.
Sem troca: $idade` },
        { tipo: 'texto', html: `<p>Em JavaScript, o mesmo ficaria assim:</p>` },
        { tipo: 'codigo', executavel: true, codigo: `let nome = "Ana";
let idade = 28;
console.log("Olá, " + nome + "!");
console.log(\`Você tem \${idade} anos.\`);` },
        { tipo: 'check', pergunta: 'Como se junta (concatena) textos em PHP?', opcoes: ['Com +', 'Com . (ponto)', 'Com &'], correta: 1, explicacao: 'Em PHP o operador de concatenação é o ponto. O + é só para somar números.' },
        { tipo: 'atencao', html: 'Erros clássicos de quem vem do JavaScript: esquecer o <code>$</code> antes da variável, esquecer o <code>;</code> no fim da linha e usar <code>+</code> para juntar textos. Em PHP, <code>"10" + "5"</code> dá <code>15</code> (soma), e <code>"10" . "5"</code> dá <code>"105"</code>.' },
        { tipo: 'codigo', legenda: 'HTML', codigo: `<!-- PHP misturado com HTML (arquivo index.php) -->
<h1>Bem-vindo, <?php echo $nome; ?>!</h1>
<p>Hoje é <?= date("d/m/Y") ?></p>   <!-- <?= é atalho para echo -->` },
        { tipo: 'trabalho', html: 'Muitas vagas de júnior no Brasil são para manter sites WordPress ou sistemas PHP antigos (o chamado "legado"). Saber ler PHP abre portas em agências, e-commerces e empresas de software de gestão.' }
      ]
    },
    {
      id: 'php-2',
      titulo: 'Arrays, foreach e funções',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Em PHP, o <strong>array</strong> serve para duas coisas: lista com posições (como o array do JS) e <strong>array associativo</strong>, com chaves de texto (como um objeto do JS). As chaves apontam para os valores com <code>=&gt;</code>.</p>` },
        { tipo: 'codigo', legenda: 'PHP', codigo: `<?php
$frutas = ["maçã", "banana", "uva"];
echo $frutas[0] . "\\n";          // maçã
$frutas[] = "manga";              // adiciona no final (como push)
echo count($frutas) . "\\n";      // 4

$aluno = [
    "nome"  => "Bruno",
    "curso" => "ADS",
    "nota"  => 8.5
];
echo $aluno["nome"] . " cursa " . $aluno["curso"] . "\\n";` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `maçã
4
Bruno cursa ADS` },
        { tipo: 'texto', html: `<p>Para percorrer arrays, o PHP tem o <strong><code>foreach</code></strong>. Repare na ordem: primeiro o array, depois <code>as</code> e a variável de cada item. Com arrays associativos, dá para pegar chave e valor:</p>` },
        { tipo: 'codigo', legenda: 'PHP', codigo: `<?php
foreach ($frutas as $fruta) {
    echo "- $fruta\\n";
}

foreach ($aluno as $campo => $valor) {
    echo "$campo: $valor\\n";
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `- maçã
- banana
- uva
- manga
nome: Bruno
curso: ADS
nota: 8.5` },
        { tipo: 'check', pergunta: 'Qual é a forma correta do foreach em PHP?', opcoes: ['foreach ($item in $lista)', 'foreach ($lista as $item)', 'foreach ($item of $lista)'], correta: 1, explicacao: 'Em PHP é foreach ($lista as $item): primeiro o array, depois "as". "in" e "of" são de outras linguagens.' },
        { tipo: 'texto', html: `<p><strong>Funções</strong> são declaradas com <code>function</code>, como no JS. Os parâmetros também levam <code>$</code>, e você pode indicar tipos (opcional, mas recomendado no PHP moderno):</p>` },
        { tipo: 'codigo', legenda: 'PHP', codigo: `<?php
function media(array $notas): float {
    return array_sum($notas) / count($notas);
}

function saudar(string $nome, string $saudacao = "Bom dia"): string {
    return "$saudacao, $nome!";   // $saudacao tem valor padrão
}

echo media([7, 8, 9]) . "\\n";
echo saudar("Carla") . "\\n";
echo saudar("Carla", "Boa noite") . "\\n";` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `8
Bom dia, Carla!
Boa noite, Carla!` },
        { tipo: 'dica', html: 'Funções úteis de array: <code>count()</code> (tamanho), <code>in_array()</code> (contém?), <code>array_sum()</code>, <code>sort()</code>, <code>array_map()</code> e <code>array_filter()</code> (equivalentes ao map e filter do JS).' },
        { tipo: 'atencao', html: 'Em PHP, o nome das funções nativas tem ordem de parâmetros inconsistente (ex.: <code>in_array($agulha, $palheiro)</code>). Na dúvida, consulte o manual oficial em php.net, que tem versão em português.' },
        { tipo: 'trabalho', html: 'Ao pegar dados do banco, o PHP costuma devolver uma lista de arrays associativos (uma por linha da tabela). Percorrer isso com foreach para montar uma tabela HTML é uma das tarefas mais comuns do dia a dia.' }
      ]
    },
    {
      id: 'php-3',
      titulo: 'Formulários, banco de dados com PDO e Laravel',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Quando um formulário HTML é enviado, o PHP recebe os dados em dois arrays especiais (chamados <strong>superglobais</strong>):</p>
<ul>
<li><code>$_GET</code> — dados que vieram na URL (ex.: <code>busca.php?termo=café</code>). Bom para buscas e filtros.</li>
<li><code>$_POST</code> — dados enviados "por dentro" da requisição. Usado para login, cadastros e qualquer coisa que altera dados.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'HTML', codigo: `<form method="post" action="cadastro.php">
  <input name="nome">
  <input name="email" type="email">
  <button>Enviar</button>
</form>` },
        { tipo: 'codigo', legenda: 'PHP', codigo: `<?php
// cadastro.php
$nome  = $_POST["nome"] ?? "";    // ?? = valor padrão se não veio
$email = $_POST["email"] ?? "";

if ($nome === "") {
    echo "Preencha o nome.";
} else {
    echo "Obrigado, " . htmlspecialchars($nome) . "!";
}` },
        { tipo: 'atencao', html: 'Nunca confie no que vem do usuário. Ao mostrar um dado digitado na página, use <code>htmlspecialchars()</code>, senão alguém pode injetar código JavaScript malicioso (ataque chamado XSS).' },
        { tipo: 'texto', html: `<p>Para conversar com o banco de dados, o jeito moderno é o <strong>PDO</strong> (PHP Data Objects), que funciona com MySQL, PostgreSQL e outros. O ponto mais importante: usar <strong>prepared statements</strong> (consultas preparadas). Você escreve o SQL com marcadores (<code>?</code> ou <code>:nome</code>) e manda os valores separados. Assim o banco nunca confunde dado com comando.</p>` },
        { tipo: 'codigo', legenda: 'PHP', codigo: `<?php
$pdo = new PDO("mysql:host=localhost;dbname=loja", "usuario", "senha");

// ERRADO — vulnerável a SQL injection:
// $pdo->query("SELECT * FROM clientes WHERE email = '$email'");

// CERTO — prepared statement:
$stmt = $pdo->prepare("SELECT nome FROM clientes WHERE email = ?");
$stmt->execute([$email]);
$cliente = $stmt->fetch(PDO::FETCH_ASSOC);

if ($cliente) {
    echo "Encontrado: " . $cliente["nome"];
}` },
        { tipo: 'texto', html: `<p><strong>Por que o jeito errado é perigoso?</strong> Se alguém digitar no campo de e-mail algo como <code>' OR '1'='1</code>, o texto vira parte do comando SQL e a consulta passa a devolver <strong>todos</strong> os clientes. Isso se chama <strong>SQL injection</strong> e é uma das falhas mais exploradas da internet. Com prepared statements, esse texto é tratado apenas como um e-mail estranho, não como comando.</p>` },
        { tipo: 'check', pergunta: 'Qual a melhor defesa contra SQL injection no PHP?', opcoes: ['Juntar o texto do usuário direto no SQL com ponto', 'Usar prepared statements do PDO com marcadores ?', 'Esconder o código PHP do navegador'], correta: 1, explicacao: 'Prepared statements mandam os dados separados do comando, então o banco nunca executa o que o usuário digitou. O PHP já fica escondido do navegador, mas isso não protege o SQL.' },
        { tipo: 'texto', html: `<p><strong>Composer e Laravel (visão geral):</strong></p>
<ul>
<li><strong>Composer</strong> é o gerenciador de pacotes do PHP — o equivalente ao npm. As dependências ficam no arquivo <code>composer.json</code>.</li>
<li><strong>Laravel</strong> é um framework completo: rotas, banco de dados (com o ORM <em>Eloquent</em>, que transforma tabelas em objetos), autenticação, filas e mais. Ele segue o padrão MVC (Model, View, Controller) e já usa prepared statements por baixo dos panos.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `composer create-project laravel/laravel minha-loja
cd minha-loja
php artisan serve        # sobe o servidor de desenvolvimento` },
        { tipo: 'codigo', legenda: 'PHP', codigo: `<?php
// routes/web.php no Laravel
Route::get('/clientes', function () {
    $clientes = Cliente::where('ativo', true)->get();  // Eloquent
    return view('clientes', ['clientes' => $clientes]);
});` },
        { tipo: 'trabalho', html: 'Em empresas que usam PHP moderno, o dia a dia é Laravel + Composer + Git. Code review (revisão de código pelos colegas) reprova na hora qualquer SQL montado concatenando dados do usuário.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Onde o código PHP é executado?', opcoes: ['No navegador do visitante', 'No servidor, antes de enviar a página', 'No banco de dados', 'No celular do usuário'], correta: 1, explicacao: 'PHP roda no servidor e envia só o HTML resultante. O navegador nunca vê o código PHP.', dificuldade: 1 },
    { pergunta: 'Toda variável em PHP começa com qual símbolo?', opcoes: ['@', '#', '$', '&'], correta: 2, explicacao: 'Variáveis PHP sempre começam com $, como $nome.', dificuldade: 1 },
    { pergunta: 'Qual comando mostra um texto na página?', opcoes: ['print_console', 'echo', 'console.log', 'show'], correta: 1, explicacao: 'echo envia o texto para a saída (a página). console.log é do JavaScript; os outros não existem.', dificuldade: 1 },
    { pergunta: 'Qual plataforma de sites muito popular é feita em PHP?', opcoes: ['WordPress', 'React', 'Flutter', 'Excel'], correta: 0, explicacao: 'WordPress é escrito em PHP. React é biblioteca JS, Flutter é de Dart e Excel não é plataforma de sites.', dificuldade: 1 },
    { pergunta: 'Qual a tag de abertura de um bloco PHP?', opcoes: ['<php>', '<?php', '<script php>', '{{php'], correta: 1, explicacao: 'O código PHP começa com <?php.', dificuldade: 1 },
    { pergunta: 'Qual é o gerenciador de pacotes do PHP?', opcoes: ['npm', 'pip', 'Composer', 'Gradle'], correta: 2, explicacao: 'Composer é do PHP. npm é do JavaScript, pip do Python e Gradle do Java/Android.', dificuldade: 1 },
    { pergunta: 'Qual superglobal recebe os dados de um formulário com <code>method="post"</code>?', opcoes: ['$_GET', '$_FORM', '$_SERVER', '$_POST'], correta: 3, explicacao: '$_POST recebe dados de formulários enviados por POST. $_GET pega dados da URL; $_FORM não existe; $_SERVER traz informações do servidor.', dificuldade: 1 },
    { pergunta: 'Qual função conta os itens de um array?', opcoes: ['length()', 'count()', 'size()', 'total()'], correta: 1, explicacao: 'count($array) devolve o número de itens. length é propriedade do JS; size e total não são funções nativas para isso.', dificuldade: 1 },
    { pergunta: 'O que este código imprime? <pre>$a = "Olá";\n$b = "Mundo";\necho $a . " " . $b;</pre>', opcoes: ['Olá Mundo', 'OláMundo', '$a $b', 'Erro'], correta: 0, explicacao: 'O ponto concatena: "Olá" + " " + "Mundo" = "Olá Mundo".', dificuldade: 2 },
    { pergunta: 'O que este código imprime? <pre>$x = 5;\necho \'Valor: $x\';</pre>', opcoes: ['Valor: 5', 'Valor: $x', 'Valor:', 'Erro de sintaxe'], correta: 1, explicacao: 'Aspas simples não substituem variáveis: o texto sai literalmente "Valor: $x". Com aspas duplas sairia "Valor: 5".', dificuldade: 2 },
    { pergunta: 'Dado <code>$p = ["nome" =&gt; "Caneta", "preco" =&gt; 3];</code>, como acessar o preço?', opcoes: ['$p.preco', '$p->preco', '$p["preco"]', 'p["preco"]'], correta: 2, explicacao: 'Arrays associativos são acessados com colchetes e a chave: $p["preco"]. O ponto concatena, -> é para objetos e sem $ não é variável.', dificuldade: 2 },
    { pergunta: 'O que este código imprime? <pre>$n = [3, 4, 5];\n$t = 0;\nforeach ($n as $v) { $t = $t + $v; }\necho $t;</pre>', opcoes: ['345', '3', '12', '5'], correta: 2, explicacao: 'O foreach soma 3 + 4 + 5 = 12. O + aqui soma números; só o ponto concatenaria.', dificuldade: 2 },
    { pergunta: 'Qual linha adiciona "kiwi" ao final do array <code>$f</code>?', opcoes: ['$f + "kiwi";', '$f[] = "kiwi";', '$f.push("kiwi");', 'add($f, "kiwi");'], correta: 1, explicacao: '$f[] = valor adiciona no final (o mesmo que array_push). push com ponto é sintaxe de JS e add não existe.', dificuldade: 2 },
    { pergunta: 'Para que serve <code>htmlspecialchars()</code> ao mostrar um dado digitado pelo usuário?', opcoes: ['Deixar o texto em negrito', 'Evitar que código HTML/JS malicioso seja executado (XSS)', 'Proteger contra SQL injection', 'Traduzir o texto'], correta: 1, explicacao: 'Ela transforma < > & " em entidades HTML, impedindo XSS. Contra SQL injection a defesa é prepared statement.', dificuldade: 2 },
    { pergunta: 'Em <code>$nome = $_POST["nome"] ?? "";</code>, o que faz o <code>??</code>?', opcoes: ['Compara dois valores', 'Usa "" se $_POST["nome"] não existir ou for null', 'Concatena os textos', 'Apaga o campo nome'], correta: 1, explicacao: '?? é o operador de coalescência nula: devolve o valor da esquerda se ele existir e não for null; senão, o da direita.', dificuldade: 2 },
    { pergunta: 'Qual código é vulnerável a SQL injection?', opcoes: ['$stmt = $pdo->prepare("SELECT * FROM u WHERE id = ?"); $stmt->execute([$id]);', '$pdo->query("SELECT * FROM u WHERE email = \'$email\'");', '$stmt = $pdo->prepare("SELECT * FROM u WHERE email = :e"); $stmt->execute(["e" => $email]);', 'Cliente::where("email", $email)->get();'], correta: 1, explicacao: 'Colocar $email direto dentro do SQL permite que o usuário injete comandos. As outras usam marcadores (? ou :e) ou o Eloquent, que preparam a consulta.', dificuldade: 3 },
    { pergunta: 'O que este código imprime? <pre>echo "10" + "5";\necho " | ";\necho "10" . "5";</pre>', opcoes: ['105 | 105', '15 | 15', '15 | 105', 'Erro | 105'], correta: 2, explicacao: 'Em PHP, + sempre faz soma numérica ("10" + "5" = 15) e o ponto sempre concatena ("105"). Diferente do JS, onde "10" + "5" daria "105".', dificuldade: 3 },
    { pergunta: 'No Laravel, o que é o Eloquent?', opcoes: ['O servidor web do Laravel', 'O ORM que representa tabelas do banco como classes e objetos', 'O gerenciador de pacotes', 'O sistema de templates HTML'], correta: 1, explicacao: 'Eloquent é o ORM do Laravel. O servidor de desenvolvimento é iniciado pelo artisan, os pacotes vêm do Composer e os templates são o Blade.', dificuldade: 3 }
  ],
  desafios: [],
  praticas: [
    {
      id: 'php-p1',
      titulo: 'Variáveis e concatenação',
      enunciado: '<p>Complete para criar a variável <code>cidade</code> e mostrar a frase juntando os textos.</p>',
      legenda: 'PHP',
      codigo: '<?php\n[[0]]cidade = "Salvador";\n[[1]] "Moro em " [[2]] $cidade;',
      respostas: [['$'], ['echo'], ['.']],
      explicacao: 'Variáveis começam com $, echo mostra o texto e o ponto concatena.'
    },
    {
      id: 'php-p2',
      titulo: 'Percorrendo um array associativo',
      enunciado: '<p>Complete para listar cada produto com seu preço.</p>',
      legenda: 'PHP',
      codigo: '<?php\n$precos = ["pão" [[0]] 1.5, "leite" => 5];\n[[1]] ($precos [[2]] $produto => $preco) {\n    echo "$produto custa $preco\\n";\n}',
      respostas: [['=>'], ['foreach'], ['as']],
      explicacao: 'Em arrays associativos a chave aponta para o valor com =>; o foreach usa "as" e pode pegar chave => valor.'
    },
    {
      id: 'php-p3',
      titulo: 'Consulta segura com PDO',
      enunciado: '<p>Complete a consulta preparada que busca um cliente pelo e-mail recebido via POST.</p>',
      legenda: 'PHP',
      codigo: '<?php\n$email = [[0]]["email"] ?? "";\n$stmt = $pdo->[[1]]("SELECT nome FROM clientes WHERE email = [[2]]");\n$stmt->[[3]]([$email]);',
      respostas: [['$_POST'], ['prepare'], ['?'], ['execute']],
      explicacao: '$_POST traz os dados do formulário; prepare cria a consulta com o marcador ?; execute envia o valor separado, evitando SQL injection.'
    }
  ],
  flashcards: [
    { frente: 'PHP', verso: 'Linguagem que roda no servidor e gera HTML. Base do WordPress e do Laravel.' },
    { frente: '$variavel', verso: 'Toda variável PHP começa com $.' },
    { frente: 'echo', verso: 'Mostra um texto na saída (na página).' },
    { frente: 'Concatenação em PHP', verso: 'Feita com ponto: "Olá, " . $nome' },
    { frente: 'Array associativo', verso: 'Array com chaves de texto: ["nome" => "Ana"]. Parecido com objeto do JS.' },
    { frente: 'foreach', verso: 'foreach ($lista as $item) ou foreach ($lista as $chave => $valor).' },
    { frente: '$_GET e $_POST', verso: 'Superglobais com dados da URL ($_GET) e de formulários enviados por POST ($_POST).' },
    { frente: 'PDO', verso: 'Forma padrão de acessar bancos de dados no PHP, com suporte a prepared statements.' },
    { frente: 'Prepared statement', verso: 'Consulta com marcadores (?) e valores enviados à parte. Defesa contra SQL injection.' },
    { frente: 'Composer', verso: 'Gerenciador de pacotes do PHP (como o npm). Usa o arquivo composer.json.' }
  ]
});
