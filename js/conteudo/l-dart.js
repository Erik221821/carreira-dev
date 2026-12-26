registrarDisciplina({
  id: 'dart',
  nome: 'Dart e Flutter',
  semestre: 4,
  nivel: 2,
  icone: '🎯',
  eletiva: true,
  linguagem: 'Dart',
  resumo: 'A linguagem do Flutter, que cria apps para Android e iOS com um código só. Aprenda tipos, null safety, coleções, classes, widgets e programação assíncrona.',
  aulas: [
    {
      id: 'dart-1',
      titulo: 'Dart, Flutter, variáveis e null safety',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Dart</strong> é uma linguagem criada pelo Google. Ela ficou famosa por causa do <strong>Flutter</strong>, um framework (conjunto de ferramentas) para criar aplicativos de <strong>Android e iOS com um único código</strong> — além de web e desktop. Antes, uma empresa precisava de dois times: um para Android (Kotlin/Java) e outro para iPhone (Swift). Com Flutter, um time só atende os dois.</p>` },
        { tipo: 'texto', html: `<p>Todo programa Dart começa pela função <code>main()</code>. Para mostrar algo, usa-se <code>print()</code>. As instruções terminam com <code>;</code> e os blocos usam chaves, como no JavaScript. A interpolação usa <code>$variavel</code> ou <code>\${expressão}</code>.</p>` },
        { tipo: 'codigo', legenda: 'Dart', codigo: `void main() {
  var nome = "Ana";        // tipo inferido: String
  int idade = 28;
  double altura = 1.65;
  bool ativo = true;

  print("Olá, $nome!");
  print("Em 5 anos: \${idade + 5}");
  print("Altura: $altura, ativo: $ativo");
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá, Ana!
Em 5 anos: 33
Altura: 1.65, ativo: true` },
        { tipo: 'texto', html: `<p>Dart é <strong>tipada</strong>: <code>int</code> (inteiro), <code>double</code> (decimal), <code>String</code>, <code>bool</code>. Três formas de declarar:</p>
<ul>
<li><code>var</code> — pode mudar de valor; o tipo é inferido e <strong>não muda</strong> depois.</li>
<li><code>final</code> — recebe valor uma vez só (definido quando o programa roda). Parecido com o <code>const</code> do JS.</li>
<li><code>const</code> — constante de <strong>compilação</strong>: o valor precisa ser conhecido antes de rodar (ex.: <code>const pi = 3.14;</code>).</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Dart', codigo: `var contador = 0;
contador = 5;            // ok
contador = "cinco";      // ERRO: contador é int

final agora = DateTime.now();   // ok: valor definido ao rodar
const taxa = 0.1;               // ok: valor fixo no código
const hoje = DateTime.now();    // ERRO: não é conhecido na compilação` },
        { tipo: 'check', pergunta: 'Qual declaração aceita <code>DateTime.now()</code>?', opcoes: ['const', 'final', 'Nenhuma das duas'], correta: 1, explicacao: 'final aceita valores calculados ao rodar. const exige valor conhecido em tempo de compilação, e a hora atual só existe quando o programa roda.' },
        { tipo: 'texto', html: `<p><strong>Null safety</strong> (segurança contra nulo): em Dart, uma variável <strong>não pode</strong> ser <code>null</code>, a menos que você diga que pode, colocando <code>?</code> no tipo. Isso elimina um dos bugs mais comuns: tentar usar algo que não existe.</p>
<ul>
<li><code>String?</code> — pode ser texto ou <code>null</code>.</li>
<li><code>??</code> — usa um valor padrão se for null (igual ao <code>??</code> do JS).</li>
<li><code>!</code> — "garanto que não é null" (se for, o app quebra).</li>
<li><code>?.</code> — só acessa se não for null.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Dart', codigo: `String? apelido;              // começa null
String nome = "Bruno";
// String erro = null;        // ERRO: String não aceita null

print(apelido ?? "sem apelido");
print(apelido?.length);       // null, sem quebrar
apelido = "Bru";
print(apelido!.toUpperCase()); // BRU` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `sem apelido
null
BRU` },
        { tipo: 'atencao', html: 'Usar <code>!</code> para "calar" o compilador é perigoso: se o valor for null, o app fecha com erro na mão do usuário. Prefira <code>??</code>, <code>?.</code> ou um <code>if (x != null)</code>.' },
        { tipo: 'trabalho', html: 'Flutter é muito usado por bancos digitais, fintechs e startups brasileiras que querem lançar o app nas duas lojas (Google Play e App Store) com um time só. Vagas de "Desenvolvedor Flutter" costumam pedir Dart com null safety bem dominado.' }
      ]
    },
    {
      id: 'dart-2',
      titulo: 'Listas, mapas, funções e classes',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Listas</strong> (<code>List</code>) são como os arrays do JS, mas tipadas. <strong>Mapas</strong> (<code>Map</code>) guardam pares chave-valor, como objetos do JS:</p>` },
        { tipo: 'codigo', legenda: 'Dart', codigo: `List<String> frutas = ["maçã", "banana"];
frutas.add("uva");
print(frutas.length);        // 3

Map<String, double> precos = {"pão": 1.5, "leite": 5.0};
precos["café"] = 12.0;
print(precos["leite"]);      // 5.0

var dobros = [1, 2, 3].map((n) => n * 2).toList();
var pares = [1, 2, 3, 4].where((n) => n % 2 == 0).toList();
print(dobros);               // [2, 4, 6]
print(pares);                // [2, 4]` },
        { tipo: 'dica', html: 'Equivalências com JavaScript: <code>add</code> ≈ <code>push</code>, <code>where</code> ≈ <code>filter</code>, <code>map</code> ≈ <code>map</code>. Mas em Dart o <code>map</code> e o <code>where</code> devolvem um "iterável preguiçoso"; use <code>.toList()</code> para ter uma lista de verdade.' },
        { tipo: 'texto', html: `<p><strong>Funções</strong> têm o tipo de retorno na frente do nome. Funções de uma linha podem usar a seta <code>=&gt;</code>. Parâmetros <strong>nomeados</strong> ficam entre chaves e são muito usados no Flutter:</p>` },
        { tipo: 'codigo', legenda: 'Dart', codigo: `int somar(int a, int b) {
  return a + b;
}

double dobro(double x) => x * 2;

String saudar({required String nome, String periodo = "dia"}) {
  return "Bom $periodo, $nome!";
}

void main() {
  print(somar(2, 3));
  print(dobro(4));
  print(saudar(nome: "Carla"));
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `5
8.0
Bom dia, Carla!` },
        { tipo: 'check', pergunta: 'Em Dart, como chamar <code>void abrir({required String url})</code>?', opcoes: ['abrir("site.com")', 'abrir(url: "site.com")', 'abrir(url = "site.com")'], correta: 1, explicacao: 'Parâmetros nomeados (entre chaves) são passados com nome: valor. required indica que é obrigatório.' },
        { tipo: 'texto', html: `<p><strong>Classes</strong> em Dart são bem parecidas com as do JS. O construtor tem o mesmo nome da classe, e há um atalho para guardar os parâmetros direto nos atributos: <code>this.nome</code>.</p>` },
        { tipo: 'codigo', legenda: 'Dart', codigo: `class Produto {
  final String nome;
  double preco;

  Produto(this.nome, this.preco);   // atalho de construtor

  void aplicarDesconto(double pct) {
    preco = preco - preco * pct / 100;
  }
}

void main() {
  var p = Produto("Caneca", 40);  // "new" é opcional em Dart
  p.aplicarDesconto(25);
  print("\${p.nome}: R\\$ \${p.preco}");   // \\$ mostra o cifrão literal
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Caneca: R$ 30.0` },
        { tipo: 'atencao', html: 'Para interpolar uma propriedade, use chaves: <code>"\${p.nome}"</code>. Escrevendo <code>"$p.nome"</code>, o Dart interpola só <code>$p</code> (o objeto inteiro) e coloca ".nome" como texto.' },
        { tipo: 'trabalho', html: 'No Flutter, os dados que vêm de uma API em JSON são convertidos em classes Dart (os "models"). Assim o editor autocompleta os campos e o compilador avisa se você acessar algo que não existe.' }
      ]
    },
    {
      id: 'dart-3',
      titulo: 'Widgets no Flutter e programação assíncrona',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>No Flutter, <strong>tudo na tela é um widget</strong>: texto, botão, espaçamento, a página inteira. Widgets são montados uns dentro dos outros, formando uma árvore — parecido com componentes do React ou tags HTML aninhadas.</p>
<ul>
<li><strong>StatelessWidget</strong> — widget <em>sem estado</em>: só mostra o que recebe, nunca muda sozinho (ex.: um título).</li>
<li><strong>StatefulWidget</strong> — widget <em>com estado</em>: guarda dados que mudam (ex.: um contador, um formulário).</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Dart', codigo: `class Titulo extends StatelessWidget {
  final String texto;
  const Titulo(this.texto, {super.key});

  @override
  Widget build(BuildContext context) {
    return Text(texto, style: const TextStyle(fontSize: 24));
  }
}` },
        { tipo: 'texto', html: `<p>Num <strong>StatefulWidget</strong>, para mudar algo na tela você altera a variável <strong>dentro de <code>setState</code></strong>. Isso avisa o Flutter que o estado mudou e que o widget precisa ser redesenhado (o método <code>build</code> roda de novo):</p>` },
        { tipo: 'codigo', legenda: 'Dart', codigo: `class Contador extends StatefulWidget {
  const Contador({super.key});
  @override
  State<Contador> createState() => _ContadorState();
}

class _ContadorState extends State<Contador> {
  int cliques = 0;

  @override
  Widget build(BuildContext context) {
    return ElevatedButton(
      onPressed: () {
        setState(() {
          cliques++;
        });
      },
      child: Text("Cliques: $cliques"),
    );
  }
}` },
        { tipo: 'check', pergunta: 'O que acontece se você fizer <code>cliques++</code> fora do <code>setState</code>?', opcoes: ['A tela atualiza normalmente', 'O valor muda, mas a tela não é redesenhada', 'O app não compila'], correta: 1, explicacao: 'A variável muda, mas o Flutter não sabe que precisa chamar build de novo. É o setState que dispara o redesenho.' },
        { tipo: 'texto', html: `<p><strong>Programação assíncrona:</strong> buscar dados na internet demora. Em Dart, uma operação que vai terminar no futuro devolve um <strong><code>Future</code></strong> — o equivalente à <code>Promise</code> do JavaScript. E, como no JS, você usa <code>async</code> e <code>await</code> para esperar o resultado sem travar o app.</p>` },
        { tipo: 'codigo', legenda: 'Dart', codigo: `Future<String> buscarNome() async {
  await Future.delayed(Duration(seconds: 2)); // simula a internet
  return "Ana";
}

void main() async {
  print("Buscando...");
  String nome = await buscarNome();
  print("Recebido: $nome");
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Buscando...
Recebido: Ana` },
        { tipo: 'codigo', executavel: true, codigo: `// O mesmo em JavaScript, com Promise
function buscarNome() {
  return new Promise(resolve => setTimeout(() => resolve("Ana"), 1000));
}
async function main() {
  console.log("Buscando...");
  const nome = await buscarNome();
  console.log("Recebido: " + nome);
}
main();` },
        { tipo: 'atencao', html: 'Esquecer o <code>await</code> é um erro clássico: <code>var nome = buscarNome();</code> guarda o <code>Future</code> (a "promessa"), não o texto. E só se pode usar <code>await</code> dentro de funções marcadas com <code>async</code>.' },
        { tipo: 'dica', html: 'No Flutter, para mostrar um carregamento enquanto o <code>Future</code> não termina, existe o widget <code>FutureBuilder</code>, que redesenha a tela quando o dado chega.' },
        { tipo: 'trabalho', html: 'No dia a dia de um dev Flutter: montar telas com widgets, guardar estado (com setState em telas simples ou bibliotecas como Provider/Riverpod/Bloc em apps grandes) e chamar APIs com async/await. O "hot reload" do Flutter mostra a mudança na tela em menos de um segundo, sem reiniciar o app.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Para que o Flutter é mais usado?', opcoes: ['Criar bancos de dados', 'Criar apps Android e iOS com um único código', 'Substituir o sistema operacional', 'Editar planilhas'], correta: 1, explicacao: 'Flutter cria apps multiplataforma (Android, iOS, web, desktop) a partir de um só código em Dart.', dificuldade: 1 },
    { pergunta: 'Por qual função todo programa Dart começa?', opcoes: ['start()', 'init()', 'main()', 'run()'], correta: 2, explicacao: 'A execução começa em main(). As outras não são o ponto de entrada.', dificuldade: 1 },
    { pergunta: 'Qual comando mostra um texto no console em Dart?', opcoes: ['puts', 'echo', 'console.log', 'print'], correta: 3, explicacao: 'Dart usa print(). puts é Ruby, echo é PHP e console.log é JavaScript.', dificuldade: 1 },
    { pergunta: 'Qual tipo Dart guarda um número decimal?', opcoes: ['int', 'double', 'String', 'bool'], correta: 1, explicacao: 'double é para decimais; int só inteiros; String textos; bool verdadeiro/falso.', dificuldade: 1 },
    { pergunta: 'O que significa <code>String?</code>?', opcoes: ['Um texto que pode ser null', 'Um texto obrigatório', 'Uma pergunta ao usuário', 'Uma lista de textos'], correta: 0, explicacao: 'O ? depois do tipo permite null. Sem ele, String nunca pode ser null.', dificuldade: 1 },
    { pergunta: 'Qual widget é usado quando a tela precisa mudar com interações (ex.: contador)?', opcoes: ['StatelessWidget', 'Text', 'StatefulWidget', 'const'], correta: 2, explicacao: 'StatefulWidget guarda estado que muda. StatelessWidget só exibe; Text é um widget específico; const é palavra-chave.', dificuldade: 1 },
    { pergunta: 'O que este código imprime? <pre>var n = "Lia";\nprint("Oi, $n!");</pre>', opcoes: ['Oi, $n!', 'Oi, Lia!', 'Oi, n!', 'Erro'], correta: 1, explicacao: 'Em Dart, $variavel dentro de aspas é substituído pelo valor.', dificuldade: 2 },
    { pergunta: 'O que este código imprime? <pre>String? apelido;\nprint(apelido ?? "anônimo");</pre>', opcoes: ['null', 'anônimo', 'Erro: apelido não foi iniciado', 'apelido'], correta: 1, explicacao: 'apelido é null (tipo com ? começa null), então ?? usa o valor padrão "anônimo".', dificuldade: 2 },
    { pergunta: 'Qual a diferença entre <code>final</code> e <code>const</code>?', opcoes: ['Não há diferença', 'final pode mudar de valor; const não', 'final recebe valor uma vez ao rodar; const precisa ser conhecido na compilação', 'const pode mudar de valor; final não'], correta: 2, explicacao: 'Os dois não podem ser reatribuídos. A diferença é o momento: final é definido em execução (ex.: DateTime.now()); const precisa ser fixo no código.', dificuldade: 2 },
    { pergunta: 'Qual método da List equivale ao <code>filter</code> do JavaScript?', opcoes: ['where', 'select', 'map', 'add'], correta: 0, explicacao: 'Em Dart, where filtra os itens. select é do Ruby; map transforma; add adiciona.', dificuldade: 2 },
    { pergunta: 'Para que serve <code>setState</code> no Flutter?', opcoes: ['Salvar dados no banco', 'Avisar que o estado mudou, para a tela ser redesenhada', 'Criar um novo widget', 'Fechar o app'], correta: 1, explicacao: 'setState dispara um novo build do widget com os dados atualizados.', dificuldade: 2 },
    { pergunta: 'Qual é o equivalente da <code>Promise</code> do JavaScript em Dart?', opcoes: ['Stream', 'Future', 'Async', 'Task'], correta: 1, explicacao: 'Future representa um valor que ficará pronto no futuro, como a Promise. Stream é uma sequência de vários valores ao longo do tempo.', dificuldade: 2 },
    { pergunta: 'O que este código imprime? <pre>var p = [1, 2, 3, 4].where((n) =&gt; n &gt; 2).toList();\nprint(p);</pre>', opcoes: ['[1, 2]', '[3, 4]', '[false, false, true, true]', '2'], correta: 1, explicacao: 'where mantém só os itens maiores que 2: [3, 4].', dificuldade: 2 },
    { pergunta: 'Dado <code>class P { String nome = "Bia"; }</code> e <code>var p = P();</code>, o que <code>print("Oi $p.nome")</code> mostra?', opcoes: ['Oi Bia', 'Oi Instance of \'P\'.nome', 'Oi $p.nome', 'Erro de compilação'], correta: 1, explicacao: 'Sem chaves, só $p é interpolado (o objeto vira "Instance of \'P\'") e ".nome" fica como texto. O certo é "Oi ${p.nome}".', dificuldade: 3 },
    { pergunta: 'Considere <pre>Future&lt;int&gt; idade() async =&gt; 30;\nvoid main() {\n  var x = idade();\n  print(x);\n}</pre> O que é impresso?', opcoes: ['30', "Instance of 'Future<int>'", 'null', 'Erro: falta return'], correta: 1, explicacao: 'Sem await, x guarda o Future, não o número. Para obter 30 seria preciso main() async e var x = await idade().', dificuldade: 3 }
  ],
  desafios: [],
  praticas: [
    {
      id: 'dart-p1',
      titulo: 'Null safety na prática',
      enunciado: '<p>Complete: <code>cidade</code> pode ser nula, e na hora de mostrar use "Não informada" como padrão.</p>',
      legenda: 'Dart',
      codigo: 'void [[0]]() {\n  String[[1]] cidade;\n  [[2]](cidade [[3]] "Não informada");\n}',
      respostas: [['main'], ['?'], ['print'], ['??']],
      explicacao: 'main() é o ponto de entrada; String? aceita null; print mostra; ?? fornece o valor padrão.'
    },
    {
      id: 'dart-p2',
      titulo: 'Lista e classe',
      enunciado: '<p>Complete a classe <code>Aluno</code> com o atalho de construtor e crie uma lista tipada de nomes.</p>',
      legenda: 'Dart',
      codigo: 'class Aluno {\n  [[0]] String nome;\n  Aluno([[1]].nome);\n}\n\nvoid main() {\n  [[2]]<String> nomes = ["Ana", "Davi"];\n  nomes.[[3]]("Eva");\n}',
      respostas: [['final'], ['this'], ['List'], ['add']],
      explicacao: 'final impede reatribuir o nome; this.nome guarda o parâmetro no atributo; List<String> é lista de textos; add adiciona no final.'
    },
    {
      id: 'dart-p3',
      titulo: 'Esperando um Future',
      enunciado: '<p>Complete para buscar a cotação de forma assíncrona e mostrar o resultado.</p>',
      legenda: 'Dart',
      codigo: '[[0]]<double> cotacao() [[1]] {\n  await Future.delayed(Duration(seconds: 1));\n  return 5.4;\n}\n\nvoid main() async {\n  double valor = [[2]] cotacao();\n  print("Dólar: $valor");\n}',
      respostas: [['Future'], ['async'], ['await']],
      explicacao: 'A função devolve Future<double>, é marcada com async, e quem chama usa await para receber o número.'
    }
  ],
  flashcards: [
    { frente: 'Flutter', verso: 'Framework do Google para criar apps Android, iOS, web e desktop com um só código em Dart.' },
    { frente: 'main()', verso: 'Função por onde todo programa Dart começa.' },
    { frente: 'var / final / const', verso: 'var pode mudar; final recebe valor uma vez ao rodar; const é fixo já na compilação.' },
    { frente: 'Null safety', verso: 'Tipos não aceitam null, a menos que tenham ? (ex.: String?).' },
    { frente: '?? em Dart', verso: 'Valor padrão quando a expressão é null: apelido ?? "anônimo".' },
    { frente: '! em Dart', verso: 'Afirma que o valor não é null. Se for, o app quebra. Use com cuidado.' },
    { frente: 'List e Map', verso: 'List<T> é lista tipada (como array); Map<K, V> guarda pares chave-valor.' },
    { frente: 'StatelessWidget x StatefulWidget', verso: 'Sem estado (só exibe) x com estado que muda e redesenha a tela.' },
    { frente: 'setState', verso: 'Altera o estado e avisa o Flutter para redesenhar o widget.' },
    { frente: 'Future + async/await', verso: 'Future é um valor que chega depois (como Promise); await espera por ele dentro de função async.' }
  ]
});
