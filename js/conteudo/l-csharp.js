registrarDisciplina({
  id: 'csharp',
  nome: 'C#',
  semestre: 4,
  nivel: 2,
  icone: '🟣',
  eletiva: true,
  linguagem: 'C#',
  resumo: 'A linguagem da Microsoft para sistemas de empresa, APIs com ASP.NET Core e jogos na Unity. Moderna, tipada e muito parecida com Java — com atalhos que deixam o código bem enxuto.',
  aulas: [
    {
      id: 'csharp-1',
      titulo: '.NET, Console e tipos',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>C#</strong> (fala-se "cê-charp" ou "si-sharp") foi criado pela Microsoft em 2000. Ele roda sobre o <strong>.NET</strong> (fala-se "dot net"): uma <strong>plataforma</strong>, ou seja, um conjunto de ferramentas, bibliotecas prontas e um ambiente de execução.</p>
<p>O funcionamento lembra muito o Java:</p>
<ul><li>Você escreve código <code>.cs</code>.</li>
<li>O compilador traduz para uma <strong>linguagem intermediária</strong> (IL, de Intermediate Language).</li>
<li>O <strong>CLR</strong> (Common Language Runtime, "ambiente de execução comum") executa esse código — é o "primo" da JVM do Java.</li></ul>
<p>Hoje o .NET é <strong>gratuito, de código aberto</strong> e roda em Windows, Linux e Mac.</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `dotnet new console -o MeuApp   # cria um projeto de console
cd MeuApp
dotnet run                     # compila e executa` },
        { tipo: 'codigo', legenda: 'C#', codigo: `// Program.cs (C# moderno: pode escrever direto, sem classe em volta)
Console.WriteLine("Olá, mundo!");
Console.Write("Sem pular linha... ");
Console.WriteLine("agora pulou.");` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá, mundo!
Sem pular linha... agora pulou.` },
        { tipo: 'texto', html: `<p><code>Console.WriteLine</code> é o <code>console.log</code> do C#. Nas versões novas (.NET 6 em diante), o arquivo principal pode ter as instruções "soltas", como acima — são as <strong>top-level statements</strong> ("instruções de nível superior"). Em projetos antigos você vai ver a forma completa, com classe e método <code>Main</code>, bem parecida com Java:</p>` },
        { tipo: 'codigo', legenda: 'C#', codigo: `class Program
{
    static void Main(string[] args)
    {
        Console.WriteLine("Olá, mundo!");
    }
}` },
        { tipo: 'texto', html: `<p>Como Java, C# tem <strong>tipagem estática</strong>: cada variável tem um tipo fixo, conferido na compilação.</p>
<table><tr><th>Tipo</th><th>Guarda</th><th>Exemplo</th></tr>
<tr><td><code>int</code></td><td>inteiro</td><td><code>int idade = 20;</code></td></tr>
<tr><td><code>double</code></td><td>número com decimais</td><td><code>double altura = 1.75;</code></td></tr>
<tr><td><code>decimal</code></td><td>dinheiro (decimais exatos)</td><td><code>decimal preco = 9.99m;</code></td></tr>
<tr><td><code>bool</code></td><td>verdadeiro ou falso</td><td><code>bool ativo = true;</code></td></tr>
<tr><td><code>char</code></td><td>um caractere</td><td><code>char letra = 'A';</code></td></tr>
<tr><td><code>string</code></td><td>texto</td><td><code>string nome = "Ana";</code></td></tr></table>
<p>A palavra <code>var</code> deixa o compilador <strong>descobrir o tipo sozinho</strong> pelo valor (isso se chama <strong>inferência de tipo</strong>). Mas atenção: o tipo continua fixo depois!</p>` },
        { tipo: 'codigo', legenda: 'C#', codigo: `var cidade = "Recife";   // o compilador entende: string
var ano = 2026;          // int
// ano = "dois mil";     // ERRO: ano é int, não aceita texto

string nome = "Ana";
int idade = 20;

// interpolação: $ antes das aspas e variáveis entre { }
Console.WriteLine($"{nome} tem {idade} anos e mora em {cidade}.");
Console.WriteLine($"Daqui a 5 anos: {idade + 5}");
Console.WriteLine(7 / 2);   // divisão entre inteiros` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Ana tem 20 anos e mora em Recife.
Daqui a 5 anos: 25
3` },
        { tipo: 'codigo', codigo: `// Em JavaScript, a interpolação usa crase e \${ }
const nome = "Ana";
const idade = 20;
console.log(\`\${nome} tem \${idade} anos.\`);`, executavel: true },
        { tipo: 'atencao', html: `Esquecer o <code>$</code> antes das aspas é o erro nº 1: <code>"Olá, {nome}"</code> imprime literalmente <code>Olá, {nome}</code>. E lembre: <code>var</code> do C# <strong>não</strong> é o <code>var</code> do JavaScript — aqui o tipo é decidido na hora e nunca muda.` },
        { tipo: 'dica', html: `Diferença boa em relação ao Java: em C#, <code>==</code> compara o <strong>conteúdo</strong> de duas strings. <code>if (resposta == "sim")</code> funciona do jeito que você espera.` },
        { tipo: 'check', pergunta: 'O que imprime <code>Console.WriteLine($"Total: {2 + 3}");</code>?', opcoes: ['Total: {2 + 3}', 'Total: 5', 'Total: 23', 'Erro de compilação'], correta: 1, explicacao: 'Com o $ antes das aspas, o que está entre chaves é calculado: 2 + 3 = 5. Sem o $, sairia o texto literal.' },
        { tipo: 'trabalho', html: `Muitas empresas que usam produtos Microsoft (Windows Server, SQL Server, Azure — a nuvem da Microsoft) têm seus sistemas internos em C#/.NET. Em vagas você vai ver "Desenvolvedor .NET" ou "Desenvolvedor C#" — é a mesma coisa.` }
      ]
    },
    {
      id: 'csharp-2',
      titulo: 'Classes, propriedades, listas e LINQ',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Classes em C# funcionam como em Java, com um atalho poderoso: as <strong>propriedades</strong>. Em vez de escrever um atributo <code>private</code> + um <code>getX()</code> + um <code>setX()</code>, você escreve uma linha só: <code>{ get; set; }</code>.</p>
<ul><li><code>get</code> — permite ler o valor.</li>
<li><code>set</code> — permite alterar o valor.</li>
<li><code>private set</code> — só a própria classe pode alterar.</li></ul>
<p>Convenção: em C#, nomes de propriedades, métodos e classes começam com <strong>Maiúscula</strong> (PascalCase): <code>Nome</code>, <code>Depositar()</code>.</p>` },
        { tipo: 'codigo', legenda: 'C#', codigo: `class Conta
{
    public string Titular { get; set; }       // lê e altera livremente
    public decimal Saldo { get; private set; } // de fora, só leitura

    public Conta(string titular)   // construtor: mesmo nome da classe
    {
        Titular = titular;
        Saldo = 0;
    }

    public void Depositar(decimal valor)
    {
        if (valor > 0) Saldo += valor;
    }
}

var c = new Conta("Ana");
c.Depositar(100);
c.Titular = "Ana Souza";     // permitido: set público
// c.Saldo = 1000000;        // ERRO: set é privado
Console.WriteLine($"{c.Titular}: {c.Saldo}");` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Ana Souza: 100` },
        { tipo: 'texto', html: `<p>Herança usa dois-pontos: <code>class Gerente : Funcionario</code>. Para permitir que um método seja reescrito, a classe mãe o marca como <code>virtual</code>, e a filha usa <code>override</code>. Interfaces, por convenção, começam com <strong>I</strong>: <code>IPagavel</code>.</p>` },
        { tipo: 'texto', html: `<p>A lista que cresce sozinha em C# é a <code>List&lt;T&gt;</code>. O <code>T</code> é o tipo dos itens: <code>List&lt;int&gt;</code>, <code>List&lt;string&gt;</code>... (diferente do Java, aqui <code>int</code> pode entrar direto).</p>` },
        { tipo: 'codigo', legenda: 'C#', codigo: `var frutas = new List<string> { "maçã", "uva" };
frutas.Add("pera");
frutas.Remove("uva");
Console.WriteLine(frutas[0]);       // acesso por posição, como no JS
Console.WriteLine(frutas.Count);    // tamanho: Count

foreach (var f in frutas)
{
    Console.WriteLine($"- {f}");
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `maçã
2
- maçã
- pera` },
        { tipo: 'texto', html: `<p>Agora a joia do C#: o <strong>LINQ</strong> (Language Integrated Query, "consulta integrada à linguagem"). Ele permite filtrar e transformar coleções com métodos encadeados — exatamente como <code>filter</code> e <code>map</code> do JavaScript:</p>
<ul><li><code>Where</code> = <code>filter</code> (fica com os itens que passam no teste)</li>
<li><code>Select</code> = <code>map</code> (transforma cada item)</li></ul>
<p>A setinha <code>n =&gt; n * 2</code> é uma <strong>expressão lambda</strong> — o mesmo que a arrow function do JS. Para usar LINQ, o arquivo precisa de <code>using System.Linq;</code> (nos projetos novos ele já vem incluído).</p>` },
        { tipo: 'codigo', legenda: 'C#', codigo: `using System.Linq;

var numeros = new List<int> { 1, 2, 3, 4, 5, 6 };

var pares  = numeros.Where(n => n % 2 == 0).ToList();
var dobros = numeros.Select(n => n * 2).ToList();
var grandesDobrados = numeros.Where(n => n > 4).Select(n => n * 10).ToList();

Console.WriteLine(string.Join(", ", pares));
Console.WriteLine(string.Join(", ", dobros));
Console.WriteLine(string.Join(", ", grandesDobrados));` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `2, 4, 6
2, 4, 6, 8, 10, 12
50, 60` },
        { tipo: 'codigo', codigo: `// O mesmo em JavaScript:
const numeros = [1, 2, 3, 4, 5, 6];
console.log(numeros.filter(n => n % 2 === 0).join(", "));
console.log(numeros.map(n => n * 2).join(", "));
console.log(numeros.filter(n => n > 4).map(n => n * 10).join(", "));`, executavel: true },
        { tipo: 'atencao', html: `Em C#, o tamanho de uma <code>List</code> é <code>.Count</code>; o de um array é <code>.Length</code>. E o <code>Where</code>/<code>Select</code> não devolvem uma lista pronta: termine com <code>.ToList()</code> quando precisar de uma <code>List</code> de verdade.` },
        { tipo: 'check', pergunta: 'Qual método LINQ faz o papel do <code>filter</code> do JavaScript?', opcoes: ['Select', 'Where', 'Add', 'Count'], correta: 1, explicacao: 'Where filtra (fica só com os itens que passam no teste). Select transforma cada item, como o map. Add insere e Count conta.' },
        { tipo: 'trabalho', html: `LINQ aparece em praticamente todo sistema .NET: filtrar pedidos de um cliente, somar valores, ordenar relatórios. Com o <strong>Entity Framework</strong> (biblioteca que conversa com o banco de dados), a mesma consulta LINQ é traduzida para SQL automaticamente.` }
      ]
    },
    {
      id: 'csharp-3',
      titulo: 'ASP.NET Core, Unity e onde o C# é usado',
      minutos: 11,
      conteudo: [
        { tipo: 'texto', html: `<p>Saber a linguagem é metade do caminho; a outra metade é conhecer onde ela é usada. Os dois mundos mais famosos do C# são:</p>
<ul><li><strong>ASP.NET Core</strong> — framework para criar <strong>sites e APIs</strong> (serviços que respondem a pedidos pela internet). É o "concorrente" do Spring Boot (Java) e do Express (JavaScript).</li>
<li><strong>Unity</strong> — um dos motores de jogos (<em>game engines</em>, programas para criar jogos) mais usados do mundo. Os scripts dos jogos na Unity são escritos em C#.</li></ul>` },
        { tipo: 'codigo', legenda: 'C#', codigo: `// Program.cs de uma API mínima com ASP.NET Core
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/ola", () => "Olá do ASP.NET Core!");
app.MapGet("/dobro/{n}", (int n) => n * 2);

app.Run();` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `GET http://localhost:5000/ola      ->  Olá do ASP.NET Core!
GET http://localhost:5000/dobro/21 ->  42` },
        { tipo: 'texto', html: `<p>Repare no <code>MapGet</code>: ele diz "quando alguém pedir este endereço, rode esta função". O <code>{n}</code> no endereço vira o parâmetro <code>n</code> da lambda. Em sistemas maiores, o código é organizado em <strong>Controllers</strong> (classes que agrupam os endereços de um assunto, como <code>PedidosController</code>).</p>` },
        { tipo: 'texto', html: `<p>Na <strong>Unity</strong>, cada comportamento do jogo é uma classe que herda de <code>MonoBehaviour</code>. A Unity chama alguns métodos automaticamente:</p>
<ul><li><code>Start()</code> — uma vez, quando o objeto aparece na cena.</li>
<li><code>Update()</code> — <strong>a cada quadro</strong> (frame) do jogo, dezenas de vezes por segundo.</li></ul>` },
        { tipo: 'codigo', legenda: 'C#', codigo: `using UnityEngine;

public class Jogador : MonoBehaviour
{
    public float velocidade = 5f;   // aparece editável no painel da Unity

    void Start()
    {
        Debug.Log("Jogador entrou em cena!");
    }

    void Update()
    {
        // setas esquerda/direita: valor entre -1 e 1
        float h = Input.GetAxis("Horizontal");
        transform.Translate(h * velocidade * Time.deltaTime, 0, 0);
    }
}` },
        { tipo: 'dica', html: `<code>Time.deltaTime</code> é o tempo desde o último quadro. Multiplicar por ele faz o personagem andar na mesma velocidade num computador rápido ou lento.` },
        { tipo: 'atencao', html: `Não coloque tarefas pesadas (ler arquivos, procurar objetos na cena inteira) dentro do <code>Update()</code>: ele roda dezenas de vezes por segundo, e o jogo começa a "travar". Prepare tudo no <code>Start()</code>.` },
        { tipo: 'texto', html: `<p>C# e Java são "primos". Comparando rapidinho:</p>
<table><tr><th></th><th>Java</th><th>C#</th></tr>
<tr><td>Mostrar na tela</td><td><code>System.out.println</code></td><td><code>Console.WriteLine</code></td></tr>
<tr><td>Executa em</td><td>JVM</td><td>CLR (.NET)</td></tr>
<tr><td>Getter/setter</td><td>métodos <code>getX()</code>/<code>setX()</code></td><td>propriedade <code>{ get; set; }</code></td></tr>
<tr><td>Herança</td><td><code>extends</code></td><td><code>:</code></td></tr>
<tr><td>Comparar strings</td><td><code>.equals()</code></td><td><code>==</code></td></tr>
<tr><td>Gerenciador de pacotes</td><td>Maven / Gradle</td><td>NuGet</td></tr></table>` },
        { tipo: 'check', pergunta: 'Na Unity, qual método é chamado a cada quadro do jogo?', opcoes: ['Start()', 'Main()', 'Update()', 'MapGet()'], correta: 2, explicacao: 'Update() roda a cada frame. Start() roda uma vez no começo, Main() é o ponto de partida de programas de console e MapGet() é do ASP.NET Core.' },
        { tipo: 'trabalho', html: `Onde o C# está: <strong>sistemas corporativos</strong> e de bancos (principalmente em empresas que usam Microsoft e Azure), <strong>APIs</strong> com ASP.NET Core, <strong>jogos</strong> com Unity (de jogos de celular a independentes famosos), aplicativos de <strong>desktop</strong> para Windows e até apps de celular com o .NET MAUI. Quem aprende Java consegue migrar para C# em poucas semanas — e vice-versa.` }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Qual comando mostra um texto e pula linha em C#?', opcoes: ['System.out.println("Oi");', 'print("Oi")', 'Console.WriteLine("Oi");', 'console.log("Oi");'], correta: 2, explicacao: 'Console.WriteLine é o comando do C#. System.out.println é Java, print é Python e console.log é JavaScript.', dificuldade: 1 },
    { pergunta: 'O que é o .NET?', opcoes: ['Uma plataforma com ferramentas, bibliotecas e o ambiente que executa programas C#', 'Um site de domínio .net', 'Um banco de dados da Microsoft', 'Um editor de texto'], correta: 0, explicacao: '.NET é a plataforma onde o C# roda: compilador, bibliotecas e o ambiente de execução (CLR). Não é site, banco nem editor.', dificuldade: 1 },
    { pergunta: 'Qual é o papel do CLR no .NET?', opcoes: ['Escrever o código C#', 'Executar o código intermediário compilado, como a JVM faz no Java', 'Criar páginas HTML', 'Gerenciar pacotes, como o npm'], correta: 1, explicacao: 'O CLR executa a linguagem intermediária (IL) gerada pela compilação — é o equivalente da JVM. Quem gerencia pacotes no .NET é o NuGet.', dificuldade: 2 },
    { pergunta: 'O que imprime este código?<pre>string nome = "Bia";\nConsole.WriteLine("Olá, {nome}!");</pre>', opcoes: ['Olá, Bia!', 'Erro de compilação', 'Olá, !', 'Olá, {nome}!'], correta: 3, explicacao: 'Faltou o $ antes das aspas. Sem ele não há interpolação, e o texto sai literalmente com {nome}. O certo seria $"Olá, {nome}!".', dificuldade: 2 },
    { pergunta: 'Sobre <code>var total = 10;</code> em C#, é correto afirmar:', opcoes: ['total pode receber um texto depois, como no JavaScript', 'var é proibido em C#', 'O compilador deduz que total é int, e o tipo não muda mais', 'total vira uma constante'], correta: 2, explicacao: 'var usa inferência de tipo: o compilador deduz int pelo valor, e a variável continua sendo int para sempre. O valor pode mudar (não é constante), mas o tipo não.', dificuldade: 2 },
    { pergunta: 'Qual tipo é o mais indicado para guardar valores em dinheiro em C#?', opcoes: ['decimal', 'int', 'bool', 'char'], correta: 0, explicacao: 'decimal guarda decimais exatos, ideal para dinheiro (ex.: 9.99m). int não tem centavos, bool é verdadeiro/falso e char é um caractere.', dificuldade: 1 },
    { pergunta: 'O que imprime <code>Console.WriteLine(7 / 2);</code> em C#?', opcoes: ['3.5', '3', '4', '3,5'], correta: 1, explicacao: 'Divisão entre dois inteiros descarta a parte decimal: 7 / 2 = 3. Para obter 3,5 seria preciso usar um valor com decimais, como 7.0 / 2.', dificuldade: 2 },
    { pergunta: 'Em C#, <code>if (resposta == "sim")</code> compara...', opcoes: ['se as duas strings são o mesmo objeto na memória, como em Java', 'só o tamanho dos textos', 'nada: dá erro de compilação', 'o conteúdo das duas strings'], correta: 3, explicacao: 'Em C#, o == de string compara o conteúdo, diferente do Java (que exige equals()). Por isso o código funciona como esperado.', dificuldade: 3 },
    { pergunta: 'O que a linha <code>public string Nome { get; set; }</code> cria?', opcoes: ['Um método chamado get', 'Uma propriedade que pode ser lida e alterada', 'Uma constante', 'Uma lista de nomes'], correta: 1, explicacao: 'É uma propriedade automática: get permite ler e set permite alterar. Substitui o trio atributo privado + getNome() + setNome() do Java.', dificuldade: 1 },
    { pergunta: 'Com <code>public decimal Saldo { get; private set; }</code>, o que acontece em <code>conta.Saldo = 500;</code> fora da classe?', opcoes: ['Funciona normalmente', 'O saldo vira 0', 'Erro de compilação, pois o set é privado', 'O valor é ignorado em silêncio'], correta: 2, explicacao: 'private set só deixa a própria classe alterar o valor. De fora, a propriedade é somente leitura e a atribuição nem compila.', dificuldade: 2 },
    { pergunta: 'Como se pega a quantidade de itens de uma <code>List&lt;string&gt;</code> em C#?', opcoes: ['lista.Count', 'lista.size()', 'lista.length()', 'len(lista)'], correta: 0, explicacao: 'List tem a propriedade Count. size() é do Java, length() é de String em Java e len() é do Python. (Arrays em C# usam Length.)', dificuldade: 1 },
    { pergunta: 'Qual método LINQ corresponde ao <code>map</code> do JavaScript?', opcoes: ['Where', 'OrderBy', 'Sum', 'Select'], correta: 3, explicacao: 'Select transforma cada item e devolve os resultados, como o map. Where filtra, OrderBy ordena e Sum soma.', dificuldade: 1 },
    { pergunta: 'O que fica em <code>r</code>?<pre>var nums = new List&lt;int&gt; { 1, 2, 3, 4, 5 };\nvar r = nums.Where(n =&gt; n &gt; 2).Select(n =&gt; n * 10).ToList();</pre>', opcoes: ['10, 20, 30, 40, 50', '30, 40, 50', '3, 4, 5', '10, 20'], correta: 1, explicacao: 'O Where fica com 3, 4 e 5 (maiores que 2) e o Select multiplica cada um por 10: 30, 40, 50.', dificuldade: 3 },
    { pergunta: 'Para que serve o ASP.NET Core?', opcoes: ['Criar jogos 3D', 'Criar sites e APIs web com C#', 'Editar planilhas', 'Gerenciar o banco de dados SQL'], correta: 1, explicacao: 'ASP.NET Core é o framework web do .NET, para sites e APIs (como o Spring Boot no Java). Jogos são com Unity.', dificuldade: 1 },
    { pergunta: 'Num script da Unity, por que se multiplica a velocidade por <code>Time.deltaTime</code> dentro do <code>Update()</code>?', opcoes: ['Para o jogo rodar mais rápido em computadores potentes', 'Porque a Unity exige, senão não compila', 'Para o movimento ter a mesma velocidade independentemente de quantos quadros por segundo o computador roda', 'Para pausar o jogo'], correta: 2, explicacao: 'Update roda uma vez por quadro, e cada computador roda um número diferente de quadros por segundo. Multiplicar pelo tempo do último quadro deixa o movimento igual em todas as máquinas.', dificuldade: 3 },
    { pergunta: 'Na Unity, de qual classe os scripts de comportamento normalmente herdam?', opcoes: ['MonoBehaviour', 'Controller', 'Console', 'List'], correta: 0, explicacao: 'Scripts de componentes na Unity herdam de MonoBehaviour, que dá acesso a Start(), Update(), transform etc. Controller é conceito do ASP.NET, Console é para terminal e List é coleção.', dificuldade: 3 }
  ],
  praticas: [
    {
      id: 'csharp-p1',
      titulo: 'Cumprimentando com interpolação',
      enunciado: '<p>Complete: deixe o compilador <strong>descobrir sozinho</strong> o tipo da idade, e mostre a frase (pulando linha) usando <strong>interpolação</strong>.</p>',
      legenda: 'C#',
      codigo: 'string nome = "Ana";\n[[0]] idade = 20;\nConsole.[[1]]([[2]]"{nome} tem {idade} anos.");',
      respostas: [['var'], ['WriteLine'], ['$']],
      explicacao: 'var infere o tipo int pelo valor. Console.WriteLine mostra e pula linha, e o $ antes das aspas ativa a interpolação das variáveis entre chaves.'
    },
    {
      id: 'csharp-p2',
      titulo: 'Classe com propriedade e lista',
      enunciado: '<p>Complete a propriedade <code>Nome</code> para que possa ser <strong>lida e alterada</strong>, crie uma lista de inteiros e adicione a nota 10 nela.</p>',
      legenda: 'C#',
      codigo: 'class Aluno\n{\n    public string Nome { [[0]]; [[1]]; }\n}\n\nvar notas = new List<[[2]]>();\nnotas.[[3]](10);\nConsole.WriteLine(notas.Count);',
      respostas: [['get'], ['set'], ['int'], ['Add']],
      explicacao: '{ get; set; } cria uma propriedade de leitura e escrita. List<int> guarda inteiros, e Add() insere um item na lista.'
    },
    {
      id: 'csharp-p3',
      titulo: 'Filtrando e transformando com LINQ',
      enunciado: '<p>Complete para importar o LINQ, <strong>filtrar</strong> só os números pares e depois <strong>transformar</strong> cada número no seu dobro.</p>',
      legenda: 'C#',
      codigo: 'using System.[[0]];\n\nvar numeros = new List<int> { 1, 2, 3, 4 };\nvar pares = numeros.[[1]](n => n % 2 == 0).ToList();\nvar dobros = numeros.[[2]](n => n * 2).ToList();',
      respostas: [['Linq'], ['Where'], ['Select']],
      explicacao: 'using System.Linq habilita os métodos LINQ. Where filtra (como filter no JS) e Select transforma (como map).'
    }
  ],
  desafios: [],
  flashcards: [
    { frente: '.NET', verso: 'Plataforma da Microsoft (gratuita e multiplataforma) onde o C# roda: compilador, bibliotecas e ambiente de execução.' },
    { frente: 'CLR', verso: 'Common Language Runtime: executa o código intermediário (IL) gerado pelo compilador. É o equivalente da JVM.' },
    { frente: 'Console.WriteLine', verso: 'Mostra um texto no terminal e pula linha. Console.Write mostra sem pular.' },
    { frente: 'var (em C#)', verso: 'O compilador deduz o tipo pelo valor (inferência). O tipo fica fixo depois — diferente do var do JavaScript.' },
    { frente: 'Interpolação $""', verso: 'Com $ antes das aspas, o que está entre { } é calculado: $"Olá, {nome}!".' },
    { frente: '{ get; set; }', verso: 'Propriedade automática: get permite ler e set permite alterar. private set deixa só a classe alterar.' },
    { frente: 'List<T>', verso: 'Lista que cresce sozinha. T é o tipo dos itens. Métodos: Add, Remove; tamanho em Count.' },
    { frente: 'LINQ: Where e Select', verso: 'Where filtra (como filter do JS); Select transforma cada item (como map). Termine com ToList() para ter uma lista.' },
    { frente: 'ASP.NET Core', verso: 'Framework do .NET para criar sites e APIs web. Equivalente ao Spring Boot do Java.' },
    { frente: 'Unity e MonoBehaviour', verso: 'Motor de jogos que usa C#. Scripts herdam de MonoBehaviour; Start() roda uma vez e Update() a cada quadro.' }
  ]
});
