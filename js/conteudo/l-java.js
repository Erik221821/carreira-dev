registrarDisciplina({
  id: 'java',
  nome: 'Java',
  semestre: 4,
  nivel: 2,
  icone: '☕',
  eletiva: true,
  linguagem: 'Java',
  resumo: 'A linguagem dos bancos e das grandes empresas: tipagem forte, orientação a objetos de verdade e um ecossistema gigante. Aprenda a ler e escrever Java comparando com o JavaScript que você já conhece.',
  aulas: [
    {
      id: 'java-1',
      titulo: 'Primeiros passos: JVM, JDK e tipos',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Java</strong> nasceu em 1995 com uma promessa: <em>"escreva uma vez, rode em qualquer lugar"</em>. Apesar do nome parecido, Java e JavaScript são linguagens <strong>totalmente diferentes</strong> (é como "carro" e "carpete").</p>
<p>Em JavaScript, o navegador lê seu código e executa direto. Em Java, existe um passo a mais: a <strong>compilação</strong>.</p>
<ul><li>Você escreve o código em um arquivo <code>.java</code>.</li>
<li>O <strong>compilador</strong> (<code>javac</code>) traduz esse código para <strong>bytecode</strong>, um arquivo <code>.class</code>. Bytecode é uma "língua intermediária", que nenhum processador entende diretamente.</li>
<li>A <strong>JVM</strong> (Java Virtual Machine, "Máquina Virtual Java") lê o bytecode e o executa no computador.</li></ul>` },
        { tipo: 'texto', html: `<p>Analogia: o bytecode é como um <strong>filme com legenda universal</strong>, e a JVM é o <strong>aparelho de DVD</strong>. Existe um aparelho para Windows, outro para Linux, outro para Mac — e todos tocam o mesmo filme. Por isso o mesmo <code>.class</code> roda em qualquer sistema que tenha JVM.</p>
<p>Para <strong>programar</strong> em Java você instala o <strong>JDK</strong> (Java Development Kit, "kit de desenvolvimento Java"): ele traz o compilador <code>javac</code>, a JVM e várias ferramentas. Quem só vai <em>usar</em> um programa pronto precisa apenas da JVM.</p>` },
        { tipo: 'codigo', legenda: 'Java', codigo: `// Arquivo: Main.java
public class Main {
    public static void main(String[] args) {
        System.out.println("Olá, mundo!");
    }
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá, mundo!` },
        { tipo: 'texto', html: `<p>Peça por peça:</p>
<ul><li><code>public class Main</code> — em Java <strong>todo código mora dentro de uma classe</strong>. Não existe função solta como em JavaScript.</li>
<li><code>public static void main(String[] args)</code> — o <strong>ponto de partida</strong> do programa. A JVM procura exatamente esse método para começar. <code>void</code> quer dizer "não devolve nada"; <code>static</code> quer dizer que ele pertence à classe e não precisa de um objeto criado com <code>new</code>.</li>
<li><code>System.out.println(...)</code> — é o <code>console.log</code> do Java: mostra um texto e pula linha (<code>println</code> = "print line"). Já <code>System.out.print</code> mostra sem pular linha.</li>
<li>Toda instrução termina com <code>;</code> — aqui ele é <strong>obrigatório</strong>.</li></ul>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `javac Main.java     # compila: gera Main.class (bytecode)
java Main           # a JVM executa o bytecode` },
        { tipo: 'atencao', html: `Se a classe é <code>public class Main</code>, o arquivo <strong>precisa</strong> se chamar <code>Main.java</code> — com a mesma letra maiúscula. Nome diferente = erro de compilação.` },
        { tipo: 'texto', html: `<p>A maior diferença para o JavaScript: Java tem <strong>tipagem estática</strong>. Você declara o <strong>tipo</strong> de cada variável, e ele nunca muda. O compilador confere tudo <em>antes</em> de rodar — muitos erros aparecem já na compilação, e não na cara do usuário.</p>
<table><tr><th>Tipo</th><th>Guarda</th><th>Exemplo</th></tr>
<tr><td><code>int</code></td><td>número inteiro</td><td><code>int idade = 20;</code></td></tr>
<tr><td><code>long</code></td><td>inteiro bem grande</td><td><code>long populacao = 8000000000L;</code></td></tr>
<tr><td><code>double</code></td><td>número com casas decimais</td><td><code>double altura = 1.75;</code></td></tr>
<tr><td><code>boolean</code></td><td>verdadeiro ou falso</td><td><code>boolean ativo = true;</code></td></tr>
<tr><td><code>char</code></td><td>UM caractere (aspas simples)</td><td><code>char letra = 'A';</code></td></tr>
<tr><td><code>String</code></td><td>texto (aspas duplas)</td><td><code>String nome = "Ana";</code></td></tr></table>
<p>Os tipos em minúsculas (<code>int</code>, <code>double</code>, <code>boolean</code>, <code>char</code>...) são <strong>primitivos</strong>: guardam o valor direto, são simples e rápidos. <code>String</code> começa com maiúscula porque é uma <strong>classe</strong>: cada texto é um objeto, com métodos como <code>nome.length()</code> e <code>nome.toUpperCase()</code>.</p>` },
        { tipo: 'codigo', legenda: 'Java', codigo: `int idade = 20;
idade = "vinte";        // ERRO de compilação: String não cabe em int

int a = 7;
int b = 2;
System.out.println(a / b);    // divisão entre inteiros: corta o decimal
System.out.println(7.0 / 2);  // com double, mantém o decimal

final double PI = 3.14159;    // final = não pode ser alterado (como const)` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `3
3.5` },
        { tipo: 'codigo', codigo: `// Em JavaScript, a variável aceita qualquer tipo:
let idade = 20;
idade = "vinte";   // o JS não reclama!
console.log(idade);
console.log(7 / 2); // e a divisão já dá 3.5`, executavel: true },
        { tipo: 'dica', html: `Macete: <strong>tipo primitivo = minúscula</strong> (<code>int</code>, <code>double</code>, <code>boolean</code>). <strong>Classe = Maiúscula</strong> (<code>String</code>, <code>Scanner</code>, <code>ArrayList</code>).` },
        { tipo: 'check', pergunta: 'Quem executa o bytecode (.class) gerado pelo compilador Java?', opcoes: ['O navegador', 'A JVM', 'O próprio arquivo .java', 'O sistema operacional diretamente, sem intermediário'], correta: 1, explicacao: 'O javac gera bytecode, e quem lê e executa esse bytecode é a JVM (Máquina Virtual Java). É isso que permite o mesmo programa rodar em Windows, Linux e Mac.' },
        { tipo: 'trabalho', html: `Em empresas, você vai ouvir "qual versão do Java o projeto usa?". As versões <strong>LTS</strong> (Long Term Support, "suporte de longo prazo") como 17 e 21 são as preferidas, porque recebem correções por anos. Muito sistema de banco roda há mais de 15 anos em Java — e a JVM continua rodando tudo isso.` }
      ]
    },
    {
      id: 'java-2',
      titulo: 'Decisões, repetições, arrays e Scanner',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Boa notícia: <code>if</code>, <code>for</code> e <code>while</code> em Java são <strong>quase idênticos</strong> ao JavaScript. A diferença principal é que você declara o tipo da variável do laço (<code>int i</code> em vez de <code>let i</code>).</p>` },
        { tipo: 'codigo', legenda: 'Java', codigo: `int nota = 8;
if (nota >= 7) {
    System.out.println("Aprovado");
} else if (nota >= 5) {
    System.out.println("Recuperação");
} else {
    System.out.println("Reprovado");
}

for (int i = 1; i <= 3; i++) {
    System.out.println("Volta " + i);
}

int contador = 3;
while (contador > 0) {
    System.out.println(contador);
    contador--;
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Aprovado
Volta 1
Volta 2
Volta 3
3
2
1` },
        { tipo: 'atencao', html: `Para comparar <strong>textos</strong> em Java, use <code>.equals()</code>, e não <code>==</code>. O <code>==</code> compara se são <em>o mesmo objeto na memória</em>, não se têm o mesmo conteúdo. Certo: <code>if (resposta.equals("sim"))</code>. Esse é um dos erros mais clássicos de quem vem do JavaScript.` },
        { tipo: 'texto', html: `<p>O <code>switch</code> escolhe um caminho entre vários valores. No estilo clássico, cada <code>case</code> precisa de <code>break</code> — senão a execução "cai" no próximo caso. Nas versões modernas (Java 14+) existe o estilo com seta <code>-&gt;</code>, que não precisa de <code>break</code>.</p>` },
        { tipo: 'codigo', legenda: 'Java', codigo: `int dia = 2;

// estilo clássico
switch (dia) {
    case 1:
        System.out.println("Domingo");
        break;
    case 2:
        System.out.println("Segunda");
        break;
    default:
        System.out.println("Outro dia");
}

// estilo moderno (Java 14+): devolve um valor
String nome = switch (dia) {
    case 1 -> "Domingo";
    case 2 -> "Segunda";
    default -> "Outro dia";
};
System.out.println(nome);` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Segunda
Segunda` },
        { tipo: 'texto', html: `<p><strong>Arrays</strong> em Java têm <strong>tamanho fixo</strong> e <strong>um único tipo</strong>. Diferente do array do JavaScript, você não consegue dar <code>push</code> para crescer. O tamanho se lê com <code>.length</code> (sem parênteses).</p>` },
        { tipo: 'codigo', legenda: 'Java', codigo: `int[] notas = {7, 9, 10};      // já com valores
String[] nomes = new String[3]; // 3 posições vazias (null)
nomes[0] = "Ana";

int soma = 0;
for (int i = 0; i < notas.length; i++) {
    soma += notas[i];
}
System.out.println("Soma: " + soma);

// "for-each": percorre cada item, como o for...of do JS
for (int n : notas) {
    System.out.println(n);
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Soma: 26
7
9
10` },
        { tipo: 'texto', html: `<p>Para <strong>ler o que o usuário digita</strong> no terminal, usamos a classe <code>Scanner</code>. Ela precisa ser importada com <code>import</code> no topo do arquivo.</p>` },
        { tipo: 'codigo', legenda: 'Java', codigo: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);  // System.in = teclado

        System.out.print("Seu nome: ");
        String nome = sc.nextLine();          // lê uma linha de texto

        System.out.print("Sua idade: ");
        int idade = sc.nextInt();             // lê um número inteiro

        System.out.println("Olá, " + nome + "! Ano que vem você terá " + (idade + 1));
    }
}` },
        { tipo: 'check', pergunta: 'Qual o jeito certo de verificar se a String <code>senha</code> tem o texto "1234"?', opcoes: ['senha == "1234"', 'senha === "1234"', 'senha.equals("1234")', 'senha.length("1234")'], correta: 2, explicacao: 'Em Java, textos se comparam com .equals(). O == compara se é o mesmo objeto na memória, e === nem existe em Java.' },
        { tipo: 'trabalho', html: `Na vida real quase ninguém usa <code>Scanner</code> num sistema de empresa — os dados chegam por telas, APIs e bancos de dados. Mas ele aparece muito em <strong>testes técnicos de entrevista</strong> e em exercícios de faculdade, então vale dominar.` }
      ]
    },
    {
      id: 'java-3',
      titulo: 'Orientação a Objetos em Java',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Java foi feito <strong>para</strong> orientação a objetos. Tudo o que você aprendeu em POO — classes, encapsulamento, herança, polimorfismo — aparece aqui de forma bem explícita. A diferença é que você declara o <strong>tipo de cada atributo</strong> e o <strong>nível de acesso</strong> de cada coisa.</p>
<ul><li><code>private</code> — só a própria classe enxerga.</li>
<li><code>public</code> — todo mundo enxerga.</li>
<li><code>protected</code> — a classe e suas filhas (e o mesmo pacote).</li></ul>` },
        { tipo: 'codigo', legenda: 'Java', codigo: `public class Conta {
    private String titular;   // atributos privados: encapsulamento
    private double saldo;

    // construtor: tem o MESMO nome da classe
    public Conta(String titular) {
        this.titular = titular;
        this.saldo = 0;
    }

    public void depositar(double valor) {
        if (valor > 0) {
            saldo += valor;
        }
    }

    // getter: dá acesso de leitura
    public double getSaldo() {
        return saldo;
    }

    public String getTitular() {
        return titular;
    }

    // setter: altera com regras
    public void setTitular(String titular) {
        if (!titular.isEmpty()) {
            this.titular = titular;
        }
    }
}` },
        { tipo: 'codigo', legenda: 'Java', codigo: `Conta c = new Conta("Ana");
c.depositar(100);
c.depositar(-50);   // ignorado pela regra do método
System.out.println(c.getTitular() + ": " + c.getSaldo());
// c.saldo = 1000000;  // ERRO: saldo é private` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Ana: 100.0` },
        { tipo: 'codigo', codigo: `// Comparando com JavaScript: o # faz o papel do private
class Conta {
  #saldo = 0;
  constructor(titular) { this.titular = titular; }
  depositar(valor) { if (valor > 0) this.#saldo += valor; }
  getSaldo() { return this.#saldo; }
}
const c = new Conta("Ana");
c.depositar(100);
console.log(c.titular + ": " + c.getSaldo());`, executavel: true },
        { tipo: 'dica', html: `O padrão <strong>getters e setters</strong> (<code>getNome()</code>, <code>setNome()</code>) é tão comum em Java que as IDEs (programas para escrever código, como IntelliJ e Eclipse) geram tudo com um clique.` },
        { tipo: 'texto', html: `<p><strong>Herança</strong> usa <code>extends</code>, igual ao JavaScript. Para chamar o construtor da mãe, usa-se <code>super(...)</code>. Ao reescrever um método da mãe, colocamos a <strong>anotação</strong> <code>@Override</code> ("sobrescrever") — ela pede ao compilador para conferir se o método realmente existe na mãe.</p>
<p>Uma <strong>interface</strong> é um <strong>contrato</strong>: lista métodos que uma classe <em>promete</em> ter, sem dizer como. A classe assina o contrato com <code>implements</code>. Uma classe só pode ter <strong>uma</strong> classe mãe, mas pode implementar <strong>várias</strong> interfaces.</p>` },
        { tipo: 'codigo', legenda: 'Java', codigo: `interface Pagavel {
    double calcularPagamento();
}

class Funcionario implements Pagavel {
    protected String nome;
    protected double salario;

    public Funcionario(String nome, double salario) {
        this.nome = nome;
        this.salario = salario;
    }

    @Override
    public double calcularPagamento() {
        return salario;
    }
}

class Gerente extends Funcionario {
    public Gerente(String nome, double salario) {
        super(nome, salario);          // chama o construtor da mãe
    }

    @Override
    public double calcularPagamento() {
        return salario + 1000;         // gerente ganha bônus
    }
}` },
        { tipo: 'texto', html: `<p><strong>Polimorfismo</strong>: uma variável do tipo da interface (ou da mãe) pode guardar qualquer objeto que "assine" aquele tipo. Na hora de chamar o método, roda a versão do objeto real.</p>` },
        { tipo: 'codigo', legenda: 'Java', codigo: `Pagavel[] folha = {
    new Funcionario("Bia", 3000),
    new Gerente("Caio", 5000)
};

for (Pagavel p : folha) {
    System.out.println(p.calcularPagamento());
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `3000.0
6000.0` },
        { tipo: 'atencao', html: `Esquecer o <code>super(...)</code> quando a mãe só tem construtor com parâmetros dá erro de compilação. E cuidado: em Java, <code>extends</code> é para classes e <code>implements</code> é para interfaces — trocar um pelo outro também não compila.` },
        { tipo: 'check', pergunta: 'Uma classe Java pode...', opcoes: ['estender várias classes e implementar só uma interface', 'estender uma classe e implementar várias interfaces', 'apenas implementar interfaces, nunca estender', 'estender e implementar no máximo uma coisa no total'], correta: 1, explicacao: 'Java permite só UMA classe mãe (extends), mas quantas interfaces quiser (implements A, B, C).' },
        { tipo: 'trabalho', html: `Em projetos reais, interfaces são usadas o tempo todo para "desacoplar" (separar) as partes: o código depende da interface <code>RepositorioDeClientes</code>, e não de um banco específico. Assim dá para trocar o banco de dados ou usar uma versão falsa nos testes sem reescrever o resto.` }
      ]
    },
    {
      id: 'java-4',
      titulo: 'Coleções, exceções e o ecossistema Java',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Como o array do Java tem tamanho fixo, no dia a dia usamos as <strong>coleções</strong>, que crescem sozinhas:</p>
<ul><li><code>ArrayList</code> — lista que aumenta e diminui (o mais próximo do array do JavaScript).</li>
<li><code>HashMap</code> — guarda pares <strong>chave → valor</strong> (parecido com um objeto <code>{}</code> ou um <code>Map</code> do JavaScript).</li></ul>
<p>O tipo dos itens vai entre <code>&lt; &gt;</code> — isso se chama <strong>genéricos</strong>. Atenção: ali dentro só entram classes, então usamos <code>Integer</code> no lugar de <code>int</code> e <code>Double</code> no lugar de <code>double</code>.</p>` },
        { tipo: 'codigo', legenda: 'Java', codigo: `import java.util.ArrayList;
import java.util.HashMap;

ArrayList<String> frutas = new ArrayList<>();
frutas.add("maçã");
frutas.add("uva");
frutas.add("pera");
frutas.remove("uva");
System.out.println(frutas.get(0));    // pega pela posição
System.out.println(frutas.size());    // tamanho: size(), não length

HashMap<String, Integer> estoque = new HashMap<>();
estoque.put("caneta", 50);
estoque.put("caderno", 12);
System.out.println(estoque.get("caneta"));
System.out.println(estoque.get("borracha"));  // chave que não existe
System.out.println(estoque.containsKey("caderno"));` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `maçã
2
50
null
true` },
        { tipo: 'codigo', codigo: `// O mesmo em JavaScript, para comparar
const frutas = ["maçã", "uva", "pera"];
frutas.splice(1, 1);
console.log(frutas[0], frutas.length);

const estoque = new Map();
estoque.set("caneta", 50);
console.log(estoque.get("caneta"), estoque.get("borracha"));`, executavel: true },
        { tipo: 'dica', html: `Tamanho em Java confunde todo mundo. Macete: <strong>array</strong> → <code>.length</code> (atributo, sem parênteses); <strong>String</strong> → <code>.length()</code> (método); <strong>coleções</strong> → <code>.size()</code>.` },
        { tipo: 'texto', html: `<p>Quando algo dá errado durante a execução (dividir por zero, converter "abc" em número...), o Java lança uma <strong>exceção</strong>. Se ninguém tratar, o programa para. Para tratar, usamos <code>try</code>/<code>catch</code> — igual ao JavaScript, mas no <code>catch</code> você diz <strong>qual tipo</strong> de exceção quer capturar.</p>` },
        { tipo: 'codigo', legenda: 'Java', codigo: `try {
    int numero = Integer.parseInt("abc");   // texto que não é número
    System.out.println(numero);
} catch (NumberFormatException e) {
    System.out.println("Isso não é um número válido!");
} finally {
    System.out.println("Fim da conversão.");  // roda sempre
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Isso não é um número válido!
Fim da conversão.` },
        { tipo: 'atencao', html: `Um <code>catch (Exception e) { }</code> vazio "engole" o erro: o programa segue como se nada tivesse acontecido e o bug fica escondido. No mínimo, registre o erro (um <strong>log</strong>, ou seja, uma anotação do que aconteceu) para alguém conseguir investigar depois.` },
        { tipo: 'texto', html: `<p>Projetos reais usam dezenas de <strong>bibliotecas</strong> (código pronto de terceiros). Para baixar e organizar tudo isso existem as ferramentas de <strong>build</strong> (construção do projeto):</p>
<ul><li><strong>Maven</strong> — configura o projeto num arquivo <code>pom.xml</code>.</li>
<li><strong>Gradle</strong> — configura num arquivo <code>build.gradle</code>; muito usado no Android.</li></ul>
<p>Elas fazem o papel que o <strong>npm</strong> faz no JavaScript: baixam dependências, compilam, rodam os testes e empacotam o sistema.</p>
<p>E o framework mais famoso do Java é o <strong>Spring Boot</strong>: com ele você cria APIs (serviços que respondem a pedidos pela internet) com pouquíssimo código, usando anotações como <code>@RestController</code> e <code>@GetMapping</code>.</p>` },
        { tipo: 'codigo', legenda: 'Java', codigo: `@RestController
public class OlaController {

    @GetMapping("/ola")
    public String ola() {
        return "Olá do Spring Boot!";
    }
}
// Ao acessar http://localhost:8080/ola, a resposta é o texto acima.` },
        { tipo: 'check', pergunta: 'O que <code>estoque.get("borracha")</code> devolve num HashMap que não tem essa chave?', opcoes: ['0', 'Uma String vazia', 'Erro de compilação', 'null'], correta: 3, explicacao: 'Quando a chave não existe, o get do HashMap devolve null (ausência de valor). Não é erro de compilação, pois o código está correto.' },
        { tipo: 'trabalho', html: `Onde Java está: <strong>bancos</strong> e corretoras, sistemas de <strong>governo</strong>, <strong>e-commerces</strong> grandes, sistemas de seguradoras e telecomunicações, e foi a linguagem principal do <strong>Android</strong> por muitos anos (hoje o Kotlin assumiu, mas existe muito app legado — código antigo ainda em produção — em Java). Vagas de "Desenvolvedor Java com Spring Boot" estão entre as mais comuns do mercado brasileiro.` }
      ]
    }
  ],
  questoes: [
    { pergunta: 'O que o compilador <code>javac</code> gera a partir de um arquivo <code>.java</code>?', opcoes: ['Um arquivo .exe do Windows', 'Bytecode, em um arquivo .class', 'Código JavaScript', 'Uma página HTML'], correta: 1, explicacao: 'O javac gera bytecode (.class), que a JVM executa. Não gera .exe (que seria específico do Windows), nem JavaScript ou HTML.', dificuldade: 1 },
    { pergunta: 'Qual é a função da JVM?', opcoes: ['Executar o bytecode em qualquer sistema que a tenha instalada', 'Escrever o código Java automaticamente', 'Converter Java em JavaScript', 'Guardar o banco de dados do sistema'], correta: 0, explicacao: 'A JVM (Máquina Virtual Java) lê e executa o bytecode. É ela que permite o "escreva uma vez, rode em qualquer lugar". Ela não escreve código, não converte para JS e não é banco de dados.', dificuldade: 1 },
    { pergunta: 'Para DESENVOLVER programas em Java (e não só rodar), o que você precisa instalar?', opcoes: ['Apenas um navegador', 'O Node.js', 'O JDK', 'Apenas o Maven'], correta: 2, explicacao: 'O JDK (kit de desenvolvimento) traz o compilador javac e a JVM. Navegador e Node.js são do mundo JavaScript, e o Maven sozinho não compila sem o JDK.', dificuldade: 1 },
    { pergunta: 'Qual é o equivalente do <code>console.log</code> em Java?', opcoes: ['print.console()', 'Console.WriteLine()', 'echo()', 'System.out.println()'], correta: 3, explicacao: 'System.out.println() mostra o texto e pula linha. Console.WriteLine é do C#, echo é de PHP/terminal e print.console não existe.', dificuldade: 1 },
    { pergunta: 'A classe <code>public class Pedido</code> precisa estar em qual arquivo?', opcoes: ['pedido.java', 'Pedido.java', 'Pedido.class', 'Qualquer nome terminado em .java'], correta: 1, explicacao: 'O arquivo deve ter exatamente o nome da classe pública, com a mesma maiúscula: Pedido.java. O .class é gerado pelo compilador, não escrito por você.', dificuldade: 1 },
    { pergunta: 'Qual declaração está CORRETA em Java?', opcoes: ['int idade = "20";', 'char letra = "A";', 'boolean ativo = true;', 'String nome = \'Ana\';'], correta: 2, explicacao: 'boolean recebe true/false. int não recebe texto, char usa aspas SIMPLES (\'A\') e String usa aspas DUPLAS ("Ana").', dificuldade: 1 },
    { pergunta: 'O que este código imprime?<pre>int a = 7;\nint b = 2;\nSystem.out.println(a / b);</pre>', opcoes: ['3', '3.5', '4', 'Erro de compilação'], correta: 0, explicacao: 'Divisão entre dois int em Java descarta a parte decimal: 7 / 2 = 3. Para ter 3.5, um dos valores precisa ser double (ex.: 7.0 / 2).', dificuldade: 2 },
    { pergunta: 'Por que <code>String</code> começa com letra maiúscula e <code>int</code> não?', opcoes: ['Foi só um capricho, não tem significado', 'Porque String é mais rápido', 'Porque int é uma classe e String é primitivo', 'Porque String é uma classe e int é um tipo primitivo'], correta: 3, explicacao: 'Tipos primitivos (int, double, boolean, char) são minúsculos e guardam valores simples. String é uma classe: cada texto é um objeto com métodos como length() e toUpperCase().', dificuldade: 2 },
    { pergunta: 'O que significa dizer que Java tem <strong>tipagem estática</strong>?', opcoes: ['As variáveis não podem mudar de valor', 'O tipo de cada variável é definido no código e conferido na compilação', 'O programa só roda em um sistema operacional', 'Não é possível criar classes'], correta: 1, explicacao: 'Tipagem estática: o tipo é declarado e checado antes de rodar; uma variável int nunca vira String. O VALOR pode mudar normalmente (a não ser que seja final).', dificuldade: 2 },
    { pergunta: 'Num <code>switch</code> no estilo clássico, o que acontece se você esquecer o <code>break</code> de um <code>case</code>?', opcoes: ['Dá erro de compilação', 'O programa fecha', 'A execução continua no case seguinte', 'O switch é ignorado'], correta: 2, explicacao: 'Sem break, a execução "cai" (fall-through) no próximo case e executa ele também. Não é erro de compilação — por isso o bug é traiçoeiro. O estilo moderno com -> evita isso.', dificuldade: 2 },
    { pergunta: 'Como se descobre o tamanho do array <code>int[] notas</code>?', opcoes: ['notas.length', 'notas.length()', 'notas.size()', 'len(notas)'], correta: 0, explicacao: 'Em arrays, length é um atributo, sem parênteses. length() é de String, size() é de coleções como ArrayList e len() é do Python.', dificuldade: 2 },
    { pergunta: 'Para que serve <code>Scanner sc = new Scanner(System.in);</code>?', opcoes: ['Para escanear vírus no computador', 'Para ler dados digitados no teclado', 'Para imprimir textos na tela', 'Para abrir uma página web'], correta: 1, explicacao: 'Scanner com System.in lê o que o usuário digita no terminal, com métodos como nextLine() e nextInt(). Imprimir é com System.out.', dificuldade: 1 },
    { pergunta: 'Por que, em Java, <code>if (nome == "Ana")</code> é considerado um erro?', opcoes: ['Porque == não existe em Java', 'Porque Strings não podem ser comparadas', 'Porque == compara se é o mesmo objeto na memória; para comparar o conteúdo usa-se equals()', 'Porque o certo seria ==='], correta: 2, explicacao: 'O == em objetos compara a referência (mesmo objeto), e pode dar false mesmo com textos iguais. O correto é nome.equals("Ana"). Java não tem ===.', dificuldade: 2 },
    { pergunta: 'Qual palavra-chave impede que um atributo seja acessado de fora da classe?', opcoes: ['public', 'static', 'void', 'private'], correta: 3, explicacao: 'private deixa o atributo visível só dentro da própria classe (encapsulamento). public libera para todos; static e void não tratam de acesso.', dificuldade: 1 },
    { pergunta: 'Em Java, a classe <code>Gerente</code> herda de <code>Funcionario</code> e assina a interface <code>Avaliavel</code>. Qual declaração está correta?', opcoes: ['class Gerente implements Funcionario extends Avaliavel', 'class Gerente extends Funcionario implements Avaliavel', 'class Gerente extends Funcionario, Avaliavel', 'class Gerente inherits Funcionario'], correta: 1, explicacao: 'extends é para a classe mãe e implements para interfaces, nessa ordem. Trocar as palavras não compila, e "inherits" não existe em Java.', dificuldade: 3 },
    { pergunta: 'Considere <code>Pagavel p = new Gerente("Caio", 5000);</code>, onde Gerente sobrescreve <code>calcularPagamento()</code>. Ao chamar <code>p.calcularPagamento()</code>, qual versão roda?', opcoes: ['A versão de Gerente, o objeto real', 'Nenhuma: interfaces não executam código', 'A versão de Funcionario, sempre', 'Dá erro, pois p é do tipo Pagavel'], correta: 0, explicacao: 'Isso é polimorfismo: a variável é do tipo da interface, mas o método executado é o do objeto real (Gerente). Não é erro, pois Gerente cumpre o contrato Pagavel.', dificuldade: 3 },
    { pergunta: 'Por que <code>ArrayList&lt;int&gt;</code> não compila?', opcoes: ['Porque ArrayList só guarda textos', 'Porque o certo seria ArrayList(int)', 'Porque genéricos só aceitam classes; usa-se ArrayList&lt;Integer&gt;', 'Porque int não existe em Java'], correta: 2, explicacao: 'Dentro de < > só entram classes. Para inteiros, usa-se a classe "embrulho" Integer. ArrayList guarda qualquer tipo de objeto, não só textos.', dificuldade: 3 },
    { pergunta: 'O que este código imprime?<pre>ArrayList&lt;String&gt; l = new ArrayList&lt;&gt;();\nl.add("a");\nl.add("b");\nl.add("c");\nl.remove("b");\nSystem.out.println(l.size() + " " + l.get(1));</pre>', opcoes: ['3 b', '2 b', '2 a', '2 c'], correta: 3, explicacao: 'Depois de remover "b", sobram ["a", "c"]: size() = 2 e a posição 1 agora é "c".', dificuldade: 3 },
    { pergunta: 'Num <code>try/catch/finally</code>, quando o bloco <code>finally</code> é executado?', opcoes: ['Sempre, com ou sem exceção', 'Só quando dá erro', 'Só quando NÃO dá erro', 'Nunca, é só um comentário'], correta: 0, explicacao: 'O finally roda sempre, tendo ou não acontecido exceção. É usado para "arrumar a casa", como fechar arquivos e conexões.', dificuldade: 2 },
    { pergunta: 'Qual a relação entre Maven/Gradle e Spring Boot?', opcoes: ['São três nomes para a mesma coisa', 'Maven e Gradle são ferramentas de build e dependências; Spring Boot é um framework para criar aplicações e APIs', 'Spring Boot compila o Java e Maven executa o bytecode', 'Maven e Gradle são bancos de dados usados pelo Spring Boot'], correta: 1, explicacao: 'Maven e Gradle gerenciam dependências, compilam e empacotam (como o npm no JS). Spring Boot é o framework usado para construir os sistemas. Quem compila é o javac e quem executa é a JVM.', dificuldade: 2 }
  ],
  praticas: [
    {
      id: 'java-p1',
      titulo: 'O primeiro programa',
      enunciado: '<p>Complete o "Olá, mundo" em Java: declare a classe, o método principal (que pertence à classe, sem precisar de objeto) e mostre a mensagem <strong>pulando linha</strong>.</p>',
      legenda: 'Java',
      codigo: 'public [[0]] Main {\n    public [[1]] void main(String[] args) {\n        System.out.[[2]]("Olá, mundo!");\n    }\n}',
      respostas: [['class'], ['static'], ['println']],
      explicacao: 'Todo código Java fica dentro de uma class. O main é public static void, e System.out.println mostra o texto e pula linha.'
    },
    {
      id: 'java-p2',
      titulo: 'Média das notas',
      enunciado: '<p>Complete para percorrer o array somando as notas e depois calcular a média <strong>com casas decimais</strong>.</p>',
      legenda: 'Java',
      codigo: 'int[] notas = {7, 8, 10};\nint soma = 0;\nfor (int i = 0; i < notas.[[0]]; i++) {\n    soma [[1]] notas[i];\n}\n[[2]] media = soma / 3.0;\nSystem.out.println(media);',
      respostas: [['length'], ['+='], ['double']],
      explicacao: 'Arrays têm o atributo length (sem parênteses). soma += notas[i] acumula cada nota, e double guarda números com casas decimais.'
    },
    {
      id: 'java-p3',
      titulo: 'Encapsulamento e herança',
      enunciado: '<p>Complete: o atributo <code>nome</code> deve ficar escondido de fora da classe, deve existir um getter para ele, e <code>Gato</code> deve herdar de <code>Animal</code> reescrevendo o método <code>som()</code>.</p>',
      legenda: 'Java',
      codigo: 'class Animal {\n    [[0]] String nome;\n    public String [[1]]() { return nome; }\n    public String som() { return "..."; }\n}\n\nclass Gato [[2]] Animal {\n    @[[3]]\n    public String som() { return "Miau"; }\n}',
      respostas: [['private'], ['getNome'], ['extends'], ['Override']],
      explicacao: 'private esconde o atributo; o getter segue o padrão getNome(); extends cria a herança; e @Override indica que o método da mãe está sendo reescrito.'
    },
    {
      id: 'java-p4',
      titulo: 'Lista e tratamento de erro',
      enunciado: '<p>Complete para criar uma lista de textos, adicionar um nome nela e tratar o erro de conversão de texto em número.</p>',
      legenda: 'Java',
      codigo: 'ArrayList<[[0]]> nomes = new ArrayList<>();\nnomes.[[1]]("Ana");\n\n[[2]] {\n    int n = Integer.parseInt("abc");\n} [[3]] (NumberFormatException e) {\n    System.out.println("Número inválido");\n}',
      respostas: [['String'], ['add'], ['try'], ['catch']],
      explicacao: 'ArrayList<String> é uma lista de textos e add() insere um item. O código arriscado vai no try e o tratamento no catch, indicando o tipo da exceção.'
    }
  ],
  desafios: [],
  flashcards: [
    { frente: 'JVM', verso: 'Java Virtual Machine: a máquina virtual que executa o bytecode. Existe uma para cada sistema, por isso o mesmo programa roda em todos.' },
    { frente: 'Bytecode', verso: 'Código intermediário (.class) gerado pelo compilador javac a partir do .java. Quem executa é a JVM.' },
    { frente: 'JDK', verso: 'Java Development Kit: kit para desenvolver em Java. Inclui o compilador javac, a JVM e outras ferramentas.' },
    { frente: 'public static void main(String[] args)', verso: 'O ponto de partida de um programa Java. A JVM começa a execução por esse método.' },
    { frente: 'Tipagem estática', verso: 'O tipo de cada variável é declarado no código e conferido na compilação. Uma variável int nunca guarda texto.' },
    { frente: 'Primitivo x String', verso: 'Primitivos (int, double, boolean, char) são minúsculos e guardam valores simples. String é uma classe: cada texto é um objeto.' },
    { frente: 'equals() x ==', verso: 'Para comparar o conteúdo de Strings use equals(). O == compara se é o mesmo objeto na memória.' },
    { frente: 'length, length() e size()', verso: 'Array: .length (sem parênteses). String: .length(). Coleções (ArrayList, HashMap): .size().' },
    { frente: 'extends x implements', verso: 'extends herda de UMA classe mãe; implements assina uma ou várias interfaces (contratos).' },
    { frente: 'ArrayList e HashMap', verso: 'ArrayList: lista que cresce sozinha (add, get, remove, size). HashMap: pares chave → valor (put, get, containsKey).' },
    { frente: 'try / catch / finally', verso: 'try: código arriscado. catch: trata um tipo de exceção. finally: roda sempre, com ou sem erro.' },
    { frente: 'Maven, Gradle e Spring Boot', verso: 'Maven e Gradle: ferramentas de build e dependências (como o npm). Spring Boot: framework para criar APIs e sistemas em Java.' }
  ]
});
