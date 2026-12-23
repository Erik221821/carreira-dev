registrarDisciplina({
  id: 'poo',
  nome: 'Programação Orientada a Objetos',
  semestre: 4,
  icone: '🧩',
  resumo: 'Aprenda a organizar programas em classes e objetos que imitam coisas do mundo real — o jeito como a maior parte do software das empresas é escrito.',
  aulas: [
    {
      id: 'poo-1',
      titulo: 'Classes e objetos',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Você já usou objetos em JavaScript: <code>{ nome: "Ana", idade: 20 }</code>. Mas imagine criar 500 alunos, todos com os mesmos campos e as mesmas ações (matricular, calcular média...). Copiar e colar 500 vezes seria um caos.</p>
<p>A <strong>Programação Orientada a Objetos (POO)</strong> é um jeito de organizar o código em <strong>objetos</strong> que juntam <strong>dados</strong> (o que o objeto <em>tem</em>) e <strong>comportamentos</strong> (o que o objeto <em>faz</em>). E, para criar muitos objetos parecidos, usamos uma <strong>classe</strong>.</p>` },
        { tipo: 'texto', html: `<p>Analogia: a <strong>classe</strong> é a <strong>forma de bolo</strong> (ou a planta de uma casa); os <strong>objetos</strong> são os <strong>bolos</strong> feitos com ela. Uma forma, vários bolos — cada um pode ter um sabor diferente, mas todos têm o mesmo formato.</p>
<ul><li><strong>Atributos</strong> (ou propriedades): os dados do objeto. Ex.: nome, saldo, cor.</li>
<li><strong>Métodos</strong>: as funções que pertencem ao objeto. Ex.: depositar(), acelerar().</li>
<li><strong>Instância</strong>: outro nome para um objeto criado a partir de uma classe.</li></ul>` },
        { tipo: 'codigo', codigo: `class Cachorro {
  // constructor: roda automaticamente ao criar o objeto com "new"
  constructor(nome, raca) {
    this.nome = nome;   // atributo
    this.raca = raca;   // atributo
  }

  latir() {             // método
    console.log(this.nome + " diz: Au au!");
  }
}

const rex = new Cachorro("Rex", "vira-lata");
const bob = new Cachorro("Bob", "poodle");

rex.latir();            // Rex diz: Au au!
bob.latir();            // Bob diz: Au au!
console.log(bob.raca);  // poodle`, executavel: true },
        { tipo: 'texto', html: `<p>Peça por peça:</p>
<ul><li><code>class Cachorro</code> — declara a classe. Por convenção, o nome começa com <strong>letra maiúscula</strong>.</li>
<li><code>constructor(...)</code> — o "construtor": método especial que prepara o objeto novo, recebendo os valores iniciais.</li>
<li><code>this</code> — significa "<strong>este objeto aqui</strong>". Dentro do método, <code>this.nome</code> é o nome do cachorro que está executando aquele método.</li>
<li><code>new</code> — cria um objeto novo a partir da classe e chama o construtor.</li></ul>` },
        { tipo: 'check', pergunta: 'Qual palavra cria um novo objeto a partir de uma classe?', opcoes: ['class', 'new', 'this'], correta: 1, explicacao: '"new Cachorro(...)" cria uma instância. "class" declara a forma; "this" se refere ao objeto atual dentro dos métodos.' },
        { tipo: 'atencao', html: 'Erro comum: esquecer o <code>this</code>. Dentro do método, escrever só <code>nome</code> em vez de <code>this.nome</code> procura uma variável solta chamada nome — que não existe — e dá <code>ReferenceError</code>. Outro erro: chamar a classe sem <code>new</code> (<code>Cachorro("Rex")</code>), o que também dá erro.' },
        { tipo: 'codigo', codigo: `class Contador {
  constructor() {
    this.valor = 0;
  }
  incrementar() {
    this.valor++;
    return this.valor;
  }
}

const a = new Contador();
const b = new Contador();
a.incrementar();
a.incrementar();
b.incrementar();
// Cada objeto tem seus próprios dados:
console.log("a:", a.valor, "| b:", b.valor); // a: 2 | b: 1`, executavel: true },
        { tipo: 'dica', html: 'Para descobrir as classes de um sistema, leia a descrição do problema e procure os <strong>substantivos</strong> (Cliente, Pedido, Produto) — eles viram classes. Os <strong>verbos</strong> (pagar, cancelar, enviar) viram métodos.' },
        { tipo: 'trabalho', html: 'Linguagens muito usadas em empresas, como <strong>Java</strong> e <strong>C#</strong>, são fortemente orientadas a objetos, e frameworks de JavaScript/TypeScript também usam classes. Em entrevistas é comum pedirem: "modele as classes de um estacionamento" ou "de uma biblioteca".' },
        { tipo: 'check', pergunta: 'Dentro de um método, o que <code>this</code> representa?', opcoes: ['A classe inteira', 'O objeto que está executando o método', 'A última variável criada'], correta: 1, explicacao: 'this aponta para a instância atual: em rex.latir(), this é o rex.' }
      ]
    },
    {
      id: 'poo-2',
      titulo: 'Encapsulamento',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Encapsular</strong> é <strong>esconder os detalhes internos</strong> de um objeto e deixar o mundo de fora mexer nele só por métodos controlados. Pense no caixa eletrônico: você não abre o cofre e pega o dinheiro; você usa os botões (a "interface"), e a máquina confere se está tudo certo.</p>` },
        { tipo: 'codigo', codigo: `class ContaSemProtecao {
  constructor() {
    this.saldo = 0;
  }
}

const conta = new ContaSemProtecao();
conta.saldo = -1000000; // qualquer um muda o saldo como quiser!
console.log(conta.saldo);`, executavel: true },
        { tipo: 'texto', html: `<p>Em JavaScript moderno, um atributo que começa com <code>#</code> é um <strong>campo privado</strong>: só pode ser lido ou alterado <strong>de dentro da classe</strong>. Quem está fora precisa usar os métodos, que aplicam as regras.</p>` },
        { tipo: 'codigo', codigo: `class ContaBancaria {
  #saldo = 0; // campo privado

  depositar(valor) {
    if (valor <= 0) return false;      // regra: só valores positivos
    this.#saldo += valor;
    return true;
  }

  sacar(valor) {
    if (valor <= 0 || valor > this.#saldo) return false; // sem saldo? não saca
    this.#saldo -= valor;
    return true;
  }

  get saldo() {      // "getter": permite LER, mas não alterar
    return this.#saldo;
  }
}

const c = new ContaBancaria();
c.depositar(100);
console.log("Sacou 500?", c.sacar(500)); // false
c.sacar(30);
console.log("Saldo:", c.saldo);           // 70
// Não existe forma de mexer no #saldo por fora: só pelos métodos.`, executavel: true },
        { tipo: 'texto', html: `<p>O <strong>getter</strong> (<code>get saldo()</code>) é um método que é usado como se fosse um atributo: <code>c.saldo</code>, sem parênteses. Existe também o <strong>setter</strong> (<code>set</code>), para alterar um valor passando por uma validação.</p>` },
        { tipo: 'check', pergunta: 'O que acontece ao tentar ler <code>c.#saldo</code> fora da classe?', opcoes: ['Retorna o saldo normalmente', 'Dá erro, porque campos com # só podem ser acessados dentro da classe', 'Retorna undefined sem erro'], correta: 1, explicacao: 'Campos # são privados de verdade: acessá-los de fora é um erro de sintaxe. Por isso usamos métodos ou getters.' },
        { tipo: 'atencao', html: 'Antes do <code>#</code>, era comum usar um <code>_</code> no começo (<code>this._saldo</code>) para dizer "não mexa". Isso é só uma <strong>convenção</strong>: o campo continua acessível por fora. Só o <code>#</code> protege de verdade em JavaScript.' },
        { tipo: 'dica', html: 'Regra prática: comece com tudo privado e só exponha o que for realmente necessário. É mais fácil abrir uma porta depois do que fechar uma que todo mundo já está usando.' },
        { tipo: 'trabalho', html: 'Encapsulamento evita bugs (defeitos no programa) do tipo "alguém em outra parte do sistema mudou o saldo direto e pulou a validação". Em Java e C# você verá as palavras <code>private</code>, <code>public</code> e <code>protected</code>, que fazem o mesmo papel do <code>#</code>.' },
        { tipo: 'check', pergunta: 'Qual a principal vantagem do encapsulamento?', opcoes: ['Deixar o código mais curto', 'Proteger os dados internos, obrigando quem está fora a usar métodos que aplicam as regras', 'Fazer o programa rodar mais rápido'], correta: 1, explicacao: 'Encapsular garante que o estado do objeto só mude por caminhos controlados (ex.: não sacar mais que o saldo).' }
      ]
    },
    {
      id: 'poo-3',
      titulo: 'Herança e polimorfismo',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Herança</strong> permite criar uma classe nova a partir de uma existente, <strong>reaproveitando</strong> atributos e métodos. A classe original é a <strong>classe mãe</strong> (ou superclasse) e a nova é a <strong>classe filha</strong> (ou subclasse). A relação é do tipo <strong>"é um"</strong>: um Cachorro <em>é um</em> Animal.</p>
<p>Em JavaScript usamos <code>extends</code> para herdar e <code>super</code> para chamar o construtor (ou métodos) da classe mãe.</p>` },
        { tipo: 'codigo', codigo: `class Animal {
  constructor(nome) {
    this.nome = nome;
  }
  comer() {
    console.log(this.nome + " está comendo.");
  }
  falar() {
    console.log(this.nome + " faz um som.");
  }
}

class Gato extends Animal {
  constructor(nome, cor) {
    super(nome);        // chama o constructor de Animal
    this.cor = cor;
  }
  falar() {             // sobrescreve o método da mãe
    console.log(this.nome + " diz: Miau!");
  }
}

const mimi = new Gato("Mimi", "branca");
mimi.comer(); // herdado de Animal
mimi.falar(); // versão própria do Gato`, executavel: true },
        { tipo: 'atencao', html: 'Na classe filha com <code>constructor</code>, você <strong>precisa</strong> chamar <code>super(...)</code> <strong>antes</strong> de usar <code>this</code>. Senão o JavaScript dá erro: <em>"Must call super constructor..."</em>.' },
        { tipo: 'check', pergunta: 'Para que serve <code>super(nome)</code> no constructor da classe filha?', opcoes: ['Para criar uma nova classe', 'Para chamar o constructor da classe mãe', 'Para apagar o objeto'], correta: 1, explicacao: 'super(...) executa o constructor da superclasse, que inicializa os atributos herdados (aqui, this.nome).' },
        { tipo: 'texto', html: `<p>Quando a filha cria um método com o <strong>mesmo nome</strong> de um método da mãe, ela o <strong>sobrescreve</strong> (<em>override</em>). Isso abre caminho para o <strong>polimorfismo</strong> ("muitas formas"): <strong>a mesma chamada de método se comporta de jeitos diferentes dependendo do objeto</strong>.</p>` },
        { tipo: 'codigo', codigo: `class Forma {
  area() { return 0; }
}
class Retangulo extends Forma {
  constructor(l, a) { super(); this.l = l; this.a = a; }
  area() { return this.l * this.a; }
}
class Circulo extends Forma {
  constructor(r) { super(); this.r = r; }
  area() { return Math.PI * this.r * this.r; }
}

const formas = [new Retangulo(2, 3), new Circulo(1), new Retangulo(4, 4)];

// Polimorfismo: o mesmo "area()" funciona para qualquer forma
for (const f of formas) {
  console.log(f.constructor.name, "→", f.area().toFixed(2));
}`, executavel: true },
        { tipo: 'texto', html: `<p>Repare que o laço não precisa de nenhum <code>if (é retângulo) ... else if (é círculo)</code>. Cada objeto sabe calcular a própria área. Se amanhã surgir um <code>Triangulo</code>, basta criar a classe — o laço continua igual.</p>` },
        { tipo: 'dica', html: 'Polimorfismo no dia a dia: a tomada. Você pluga um carregador, um ventilador ou uma TV — a "chamada" é a mesma (ligar na tomada), mas cada aparelho faz uma coisa diferente.' },
        { tipo: 'trabalho', html: 'Sistemas de pagamento são um exemplo clássico: classes <code>PagamentoPix</code>, <code>PagamentoCartao</code> e <code>PagamentoBoleto</code>, todas com um método <code>pagar()</code>. O código do checkout (finalização da compra) só chama <code>pagamento.pagar()</code>, sem saber qual tipo é.' },
        { tipo: 'check', pergunta: 'O que é polimorfismo?', opcoes: ['Uma classe ter muitos atributos', 'A mesma chamada de método se comportar de forma diferente conforme o objeto', 'Criar muitos objetos da mesma classe'], correta: 1, explicacao: 'Polimorfismo = "muitas formas": forma.area() calcula de jeito diferente para retângulo e círculo.' }
      ]
    },
    {
      id: 'poo-4',
      titulo: 'Abstração, composição, interfaces e UML',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Abstração</strong> é representar só o que importa para o problema e ignorar o resto. Um <code>Aluno</code> num sistema de faculdade tem matrícula, nome e notas — não precisa de cor do cabelo. É como o mapa do metrô: não mostra ruas nem prédios, só as estações e as linhas, porque é isso que importa para quem vai pegar o metrô.</p>
<p>Uma <strong>classe abstrata</strong> é uma classe "molde" que não deve ser instanciada sozinha, só servir de base para as filhas. JavaScript não tem a palavra <code>abstract</code>, mas dá para imitar:</p>` },
        { tipo: 'codigo', codigo: `class Notificacao {
  constructor() {
    if (new.target === Notificacao) {
      throw new Error("Notificacao é abstrata: use uma classe filha.");
    }
  }
  enviar(msg) {
    throw new Error("A classe filha precisa implementar enviar()");
  }
}

class NotificacaoEmail extends Notificacao {
  enviar(msg) { console.log("📧 E-mail:", msg); }
}
class NotificacaoSMS extends Notificacao {
  enviar(msg) { console.log("📱 SMS:", msg); }
}

new NotificacaoEmail().enviar("Seu pedido saiu!");
new NotificacaoSMS().enviar("Código: 1234");
try {
  new Notificacao();
} catch (e) {
  console.log("Erro:", e.message);
}`, executavel: true },
        { tipo: 'texto', html: `<p>Uma <strong>interface</strong> é um <strong>contrato</strong>: uma lista de métodos que uma classe promete ter, sem dizer como são feitos. Ex.: "todo <em>Pagavel</em> tem <code>pagar()</code>". Em Java, C# e TypeScript existe a palavra <code>interface</code>. Em JavaScript puro não existe, mas a ideia vale: se todos os objetos têm o mesmo método, você pode tratá-los igual (isso é chamado de <em>duck typing</em>: "se anda como pato e grasna como pato, é um pato").</p>` },
        { tipo: 'check', pergunta: 'O que é uma interface em POO?', opcoes: ['Uma tela do sistema', 'Um contrato que lista métodos que uma classe deve ter', 'Um objeto sem atributos'], correta: 1, explicacao: 'Interface é um contrato de métodos. Não confundir com "interface gráfica" (a tela).' },
        { tipo: 'texto', html: `<p><strong>Composição</strong> é montar um objeto a partir de <strong>outros objetos</strong>. A relação é <strong>"tem um"</strong>: um Carro <em>tem um</em> Motor. Já a herança é "é um".</p>` },
        { tipo: 'codigo', codigo: `class Motor {
  constructor(potencia) { this.potencia = potencia; }
  ligar() { return "Motor de " + this.potencia + " cv ligado"; }
}

class Carro {
  constructor(modelo, motor) {
    this.modelo = modelo;
    this.motor = motor; // composição: o carro TEM um motor
  }
  partir() {
    console.log(this.modelo + ": " + this.motor.ligar());
  }
}

const carro = new Carro("Fusca", new Motor(50));
carro.partir();

// Trocar o motor é fácil, sem mudar a classe Carro:
carro.motor = new Motor(120);
carro.partir();`, executavel: true },
        { tipo: 'dica', html: 'Princípio famoso: <strong>"prefira composição a herança"</strong>. Herança cria uma ligação forte (mudar a mãe afeta todas as filhas) e árvores profundas ficam confusas. Use herança quando a relação for claramente "é um"; nos outros casos, componha.' },
        { tipo: 'atencao', html: 'Erro comum: herdar só para reaproveitar código. Ex.: <code>class Carro extends Motor</code> — um carro <strong>não é</strong> um motor! Pergunte "é um" ou "tem um" antes de usar <code>extends</code>.' },
        { tipo: 'texto', html: `<p>Para desenhar classes antes de programar, usamos o <strong>diagrama de classes UML</strong> (<em>Unified Modeling Language</em>, "linguagem de modelagem unificada"). Cada classe é uma caixa com três partes: <strong>nome</strong>, <strong>atributos</strong> e <strong>métodos</strong>. Os símbolos <code>-</code> e <code>+</code> indicam privado e público.</p>` },
        { tipo: 'codigo', legenda: 'Pseudocódigo', codigo: `┌──────────────────────┐
│    ContaBancaria     │   ← nome
├──────────────────────┤
│ - saldo: number      │   ← atributos (- = privado)
│ - titular: string    │
├──────────────────────┤
│ + depositar(v): bool │   ← métodos (+ = público)
│ + sacar(v): bool     │
└──────────────────────┘
          △
          │  (seta com triângulo vazado = herança)
┌──────────────────────┐
│   ContaPoupanca      │
├──────────────────────┤
│ + renderJuros(): void│
└──────────────────────┘` },
        { tipo: 'trabalho', html: 'Diagramas UML aparecem em documentação, em aulas de engenharia de software e em entrevistas ("desenhe as classes no quadro"). No dia a dia, times costumam desenhar rascunhos rápidos no quadro ou em ferramentas como draw.io antes de começar uma parte grande do sistema.' },
        { tipo: 'check', pergunta: 'Um Pedido possui uma lista de Itens. Qual relação é essa?', opcoes: ['Herança: Pedido extends Item', 'Composição: Pedido tem Itens', 'Polimorfismo'], correta: 1, explicacao: 'Pedido "tem" itens, não "é um" item. É composição.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Qual a relação entre classe e objeto?', opcoes: ['São a mesma coisa', 'A classe é o molde; o objeto é criado a partir dela', 'O objeto é o molde; a classe é criada a partir dele', 'Classe é só para números'], correta: 1, explicacao: 'Classe é a forma de bolo; objetos (instâncias) são os bolos. Não são iguais e a relação não é invertida.', dificuldade: 1 },
    { pergunta: 'Qual método roda automaticamente quando um objeto é criado com <code>new</code>?', opcoes: ['start', 'init', 'constructor', 'main'], correta: 2, explicacao: 'Em JavaScript, o constructor é chamado pelo new. Os outros nomes não têm significado especial em classes JS.', dificuldade: 1 },
    { pergunta: 'Num sistema de biblioteca, "emprestar" provavelmente seria:', opcoes: ['Uma classe', 'Um atributo', 'Um método', 'Uma chave primária'], correta: 2, explicacao: 'Verbos (ações) costumam virar métodos; substantivos como Livro e Leitor viram classes; dados como título viram atributos.', dificuldade: 1 },
    { pergunta: 'O que significa um campo como <code>#senha</code> dentro de uma classe JavaScript?', opcoes: ['É um comentário', 'É um campo privado, acessível só dentro da classe', 'É um campo obrigatório', 'É um campo estático compartilhado'], correta: 1, explicacao: 'O # torna o campo privado de verdade. Não é comentário (isso é //), nem obrigatório, nem estático (isso é static).', dificuldade: 1 },
    { pergunta: 'Qual palavra-chave faz uma classe herdar de outra em JavaScript?', opcoes: ['extends', 'inherits', 'implements', 'super'], correta: 0, explicacao: 'extends cria a herança. super chama a mãe; implements existe em Java/TypeScript para interfaces; inherits não existe em JS.', dificuldade: 1 },
    { pergunta: 'Herança representa uma relação do tipo:', opcoes: ['"tem um"', '"usa um"', '"é um"', '"cria um"'], correta: 2, explicacao: 'Herança é "é um" (Gato é um Animal). "Tem um" é composição.', dificuldade: 1 },
    { pergunta: 'Encapsulamento significa:', opcoes: ['Esconder os detalhes internos e expor só métodos controlados', 'Copiar uma classe', 'Criar várias classes no mesmo arquivo', 'Converter objeto em JSON'], correta: 0, explicacao: 'Encapsular é proteger o estado interno, deixando o acesso por métodos que aplicam regras.', dificuldade: 1 },
    { pergunta: 'No diagrama de classes UML, o que significa o sinal <code>-</code> antes de um atributo?', opcoes: ['Público', 'Atributo removido', 'Privado', 'Número negativo'], correta: 2, explicacao: 'No UML, - indica privado e + indica público.', dificuldade: 1 },
    { pergunta: 'O que este código imprime?<pre><code>class P {\n  constructor(n) { this.n = n; }\n  dobro() { return this.n * 2; }\n}\nconst x = new P(4);\nconsole.log(x.dobro());</code></pre>', opcoes: ['4', '8', 'undefined', 'NaN'], correta: 1, explicacao: 'O constructor guarda n = 4 em this.n; dobro() retorna 4 * 2 = 8.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>class A { falar() { return "A"; } }\nclass B extends A { falar() { return "B"; } }\nconst o = new B();\nconsole.log(o.falar());</code></pre>', opcoes: ['"A"', '"B"', '"AB"', 'Erro'], correta: 1, explicacao: 'B sobrescreve falar(). Como o objeto é um B, roda a versão de B.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>class A { oi() { return "oi de A"; } }\nclass B extends A {}\nconsole.log(new B().oi());</code></pre>', opcoes: ['Erro: B não tem oi', 'undefined', '"oi de A"', '"oi de B"'], correta: 2, explicacao: 'B não define oi(), então herda o método de A.', dificuldade: 2 },
    { pergunta: 'Numa classe filha com constructor, o que acontece se você usar <code>this</code> antes de chamar <code>super()</code>?', opcoes: ['Funciona normalmente', 'O JavaScript dá erro (ReferenceError)', 'O this vira a classe mãe', 'O super é chamado automaticamente depois'], correta: 1, explicacao: 'Na classe filha, o this só existe depois de super(). Usá-lo antes gera ReferenceError.', dificuldade: 2 },
    { pergunta: 'Um laço chama <code>pagamento.pagar()</code> em objetos PagamentoPix, PagamentoCartao e PagamentoBoleto, e cada um paga de um jeito. Isso é um exemplo de:', opcoes: ['Encapsulamento', 'Composição', 'Polimorfismo', 'Normalização'], correta: 2, explicacao: 'Mesma chamada, comportamento diferente conforme o objeto: polimorfismo. Normalização é assunto de banco de dados.', dificuldade: 2 },
    { pergunta: 'Qual opção é a melhor modelagem para "um Carro possui um Motor"?', opcoes: ['class Carro extends Motor', 'class Motor extends Carro', 'Carro com um atributo motor que guarda um objeto Motor', 'Uma única classe CarroMotor com tudo junto'], correta: 2, explicacao: 'Carro "tem um" motor: composição. Carro não "é um" motor, então herança está errada nas duas direções.', dificuldade: 2 },
    { pergunta: 'O que é uma interface em linguagens como Java e TypeScript?', opcoes: ['Um contrato com métodos que uma classe se compromete a ter', 'A tela gráfica do sistema', 'Uma classe com todos os campos privados', 'Um objeto criado com new'], correta: 0, explicacao: 'Interface define "o quê" (quais métodos), não "como". Não tem relação com tela.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>class C {\n  #v = 1;\n  inc() { this.#v++; }\n  get v() { return this.#v; }\n}\nconst c = new C();\nc.inc(); c.inc();\nconsole.log(c.v);</code></pre>', opcoes: ['undefined', '1', '3', 'Erro de sintaxe'], correta: 2, explicacao: '#v começa em 1 e inc() roda duas vezes: 3. O getter "get v()" permite ler c.v sem parênteses e devolve o valor do campo privado. Não há erro: o #v só é acessado de dentro da classe.', dificuldade: 3 },
    { pergunta: 'O que este código imprime?<pre><code>class Animal {\n  constructor(n) { this.n = n; }\n  apresentar() { return "Sou " + this.n + " e faço " + this.som(); }\n  som() { return "..."; }\n}\nclass Pato extends Animal {\n  som() { return "quack"; }\n}\nconsole.log(new Pato("Donald").apresentar());</code></pre>', opcoes: ['"Sou Donald e faço ..."', '"Sou Donald e faço quack"', '"Sou undefined e faço quack"', 'Erro, Pato não tem constructor'], correta: 1, explicacao: 'Pato herda o constructor e apresentar() de Animal. Dentro de apresentar(), this é um Pato, então this.som() chama a versão sobrescrita: "quack". Classes filhas sem constructor usam o da mãe automaticamente.', dificuldade: 3 },
    { pergunta: 'Por que se costuma dizer "prefira composição a herança"?', opcoes: ['Porque herança não existe em JavaScript', 'Porque composição deixa as classes menos acopladas (presas umas às outras) e mais fáceis de trocar partes', 'Porque composição é mais rápida de executar', 'Porque herança impede o uso de métodos'], correta: 1, explicacao: 'Herança cria dependência forte: mudar a mãe afeta todas as filhas. Com composição, você troca peças (ex.: o motor) sem mexer na estrutura. Não é questão de velocidade.', dificuldade: 3 },
    { pergunta: 'Qual afirmação sobre abstração está correta?', opcoes: ['É representar só as características relevantes para o problema, ignorando detalhes desnecessários', 'É deixar todos os atributos públicos', 'É criar uma classe para cada variável', 'É o mesmo que herança'], correta: 0, explicacao: 'Abstrair é escolher o que importa (como o mapa do metrô). Não tem relação com deixar tudo público e não é sinônimo de herança.', dificuldade: 2 },
    { pergunta: 'Uma classe <code>Notificacao</code> lança erro se alguém tentar <code>new Notificacao()</code>, servindo só de base para <code>NotificacaoEmail</code> e <code>NotificacaoSMS</code>. Ela está fazendo o papel de:', opcoes: ['Classe abstrata', 'Interface gráfica', 'Campo privado', 'Composição'], correta: 0, explicacao: 'Uma classe que não deve ser instanciada e só serve de molde para as filhas é uma classe abstrata.', dificuldade: 3 }
  ],
  desafios: [
    {
      id: 'poo-d1',
      titulo: 'Conta bancária',
      enunciado: '<p>Complete a classe <code>ContaBancaria</code> com um saldo <strong>privado</strong> (<code>#saldo</code>, começando em 0) e os métodos:</p><ul><li><code>depositar(valor)</code>: só aceita valores maiores que 0;</li><li><code>sacar(valor)</code>: só saca se o valor for maior que 0 e não passar do saldo (senão, ignora);</li><li><code>verSaldo()</code>: retorna o saldo.</li></ul><p>A função <code>simularConta(operacoes)</code> já está pronta: ela cria uma conta, executa uma lista de operações como <code>[["depositar", 100], ["sacar", 30]]</code> e retorna o saldo final. Os testes chamam <code>simularConta</code>.</p>',
      codigoInicial: 'class ContaBancaria {\n  #saldo = 0;\n\n  depositar(valor) {\n    // seu código aqui\n  }\n\n  sacar(valor) {\n    // seu código aqui\n  }\n\n  verSaldo() {\n    return this.#saldo;\n  }\n}\n\nfunction simularConta(operacoes) {\n  const conta = new ContaBancaria();\n  for (const [acao, valor] of operacoes) {\n    conta[acao](valor);\n  }\n  return conta.verSaldo();\n}',
      nomeFuncao: 'simularConta',
      testes: [
        { entrada: [[['depositar', 100], ['sacar', 30]]], esperado: 70 },
        { entrada: [[['depositar', 50], ['sacar', 80]]], esperado: 50 },
        { entrada: [[['depositar', -20], ['depositar', 10]]], esperado: 10 },
        { entrada: [[]], esperado: 0 },
        { entrada: [[['depositar', 100], ['sacar', 100], ['sacar', 1]]], esperado: 0 },
        { entrada: [[['depositar', 40], ['sacar', -5], ['depositar', 0]]], esperado: 40 }
      ],
      dica: 'Em depositar: if (valor > 0) this.#saldo += valor. Em sacar: if (valor > 0 && valor <= this.#saldo) this.#saldo -= valor.',
      solucao: 'class ContaBancaria {\n  #saldo = 0;\n\n  depositar(valor) {\n    if (valor > 0) this.#saldo += valor;\n  }\n\n  sacar(valor) {\n    if (valor > 0 && valor <= this.#saldo) this.#saldo -= valor;\n  }\n\n  verSaldo() {\n    return this.#saldo;\n  }\n}\n\nfunction simularConta(operacoes) {\n  const conta = new ContaBancaria();\n  for (const [acao, valor] of operacoes) {\n    conta[acao](valor);\n  }\n  return conta.verSaldo();\n}'
    },
    {
      id: 'poo-d2',
      titulo: 'Formas e polimorfismo',
      enunciado: '<p>Já existe a classe mãe <code>Forma</code>. Crie as classes filhas <code>Retangulo</code> (com <code>largura</code> e <code>altura</code>) e <code>Triangulo</code> (com <code>base</code> e <code>altura</code>), cada uma com seu próprio método <code>area()</code>:</p><ul><li>Retângulo: largura × altura</li><li>Triângulo: base × altura ÷ 2</li></ul><p>A função <code>calcularAreas(descricoes)</code> já está pronta: recebe objetos como <code>{ tipo: "retangulo", a: 2, b: 3 }</code>, cria a forma certa e retorna a lista de áreas. Os testes chamam <code>calcularAreas</code>.</p>',
      codigoInicial: 'class Forma {\n  area() {\n    return 0;\n  }\n}\n\nclass Retangulo extends Forma {\n  constructor(largura, altura) {\n    super();\n    // seu código aqui\n  }\n}\n\nclass Triangulo extends Forma {\n  constructor(base, altura) {\n    super();\n    // seu código aqui\n  }\n}\n\nfunction calcularAreas(descricoes) {\n  return descricoes.map(d => {\n    const forma = d.tipo === "retangulo" ? new Retangulo(d.a, d.b) : new Triangulo(d.a, d.b);\n    return forma.area();\n  });\n}',
      nomeFuncao: 'calcularAreas',
      testes: [
        { entrada: [[{ tipo: 'retangulo', a: 2, b: 3 }]], esperado: [6] },
        { entrada: [[{ tipo: 'triangulo', a: 4, b: 5 }]], esperado: [10] },
        { entrada: [[{ tipo: 'retangulo', a: 10, b: 10 }, { tipo: 'triangulo', a: 3, b: 3 }]], esperado: [100, 4.5] },
        { entrada: [[]], esperado: [] },
        { entrada: [[{ tipo: 'retangulo', a: 0, b: 7 }, { tipo: 'triangulo', a: 6, b: 1 }]], esperado: [0, 3] }
      ],
      dica: 'No constructor do Retangulo guarde this.largura = largura e this.altura = altura, e crie area() { return this.largura * this.altura; }. Faça o mesmo no Triangulo, dividindo por 2.',
      solucao: 'class Forma {\n  area() {\n    return 0;\n  }\n}\n\nclass Retangulo extends Forma {\n  constructor(largura, altura) {\n    super();\n    this.largura = largura;\n    this.altura = altura;\n  }\n  area() {\n    return this.largura * this.altura;\n  }\n}\n\nclass Triangulo extends Forma {\n  constructor(base, altura) {\n    super();\n    this.base = base;\n    this.altura = altura;\n  }\n  area() {\n    return this.base * this.altura / 2;\n  }\n}\n\nfunction calcularAreas(descricoes) {\n  return descricoes.map(d => {\n    const forma = d.tipo === "retangulo" ? new Retangulo(d.a, d.b) : new Triangulo(d.a, d.b);\n    return forma.area();\n  });\n}'
    },
    {
      id: 'poo-d3',
      titulo: 'Carrinho de compras (composição)',
      enunciado: '<p>Um <code>Carrinho</code> <strong>tem</strong> vários objetos <code>Item</code> (composição). Complete:</p><ul><li><code>Item.subtotal()</code>: retorna <code>preco × quantidade</code>;</li><li><code>Carrinho.adicionar(item)</code>: guarda o item na lista <code>this.itens</code>;</li><li><code>Carrinho.total()</code>: soma os subtotais de todos os itens.</li></ul><p>A função <code>totalCarrinho(produtos)</code> já está pronta: recebe uma lista como <code>[{ nome: "Caneta", preco: 2, qtd: 3 }]</code>, monta o carrinho e retorna o total. Os testes chamam <code>totalCarrinho</code>.</p>',
      codigoInicial: 'class Item {\n  constructor(nome, preco, quantidade) {\n    this.nome = nome;\n    this.preco = preco;\n    this.quantidade = quantidade;\n  }\n  subtotal() {\n    // seu código aqui\n  }\n}\n\nclass Carrinho {\n  constructor() {\n    this.itens = [];\n  }\n  adicionar(item) {\n    // seu código aqui\n  }\n  total() {\n    // seu código aqui\n    return 0;\n  }\n}\n\nfunction totalCarrinho(produtos) {\n  const carrinho = new Carrinho();\n  for (const p of produtos) {\n    carrinho.adicionar(new Item(p.nome, p.preco, p.qtd));\n  }\n  return carrinho.total();\n}',
      nomeFuncao: 'totalCarrinho',
      testes: [
        { entrada: [[{ nome: 'Caneta', preco: 2, qtd: 3 }]], esperado: 6 },
        { entrada: [[{ nome: 'Caderno', preco: 15, qtd: 2 }, { nome: 'Lápis', preco: 1, qtd: 5 }]], esperado: 35 },
        { entrada: [[]], esperado: 0 },
        { entrada: [[{ nome: 'Brinde', preco: 0, qtd: 10 }, { nome: 'Mochila', preco: 100, qtd: 1 }]], esperado: 100 },
        { entrada: [[{ nome: 'Borracha', preco: 3, qtd: 0 }]], esperado: 0 }
      ],
      dica: 'subtotal: return this.preco * this.quantidade. adicionar: this.itens.push(item). total: percorra this.itens somando item.subtotal().',
      solucao: 'class Item {\n  constructor(nome, preco, quantidade) {\n    this.nome = nome;\n    this.preco = preco;\n    this.quantidade = quantidade;\n  }\n  subtotal() {\n    return this.preco * this.quantidade;\n  }\n}\n\nclass Carrinho {\n  constructor() {\n    this.itens = [];\n  }\n  adicionar(item) {\n    this.itens.push(item);\n  }\n  total() {\n    let soma = 0;\n    for (const item of this.itens) soma += item.subtotal();\n    return soma;\n  }\n}\n\nfunction totalCarrinho(produtos) {\n  const carrinho = new Carrinho();\n  for (const p of produtos) {\n    carrinho.adicionar(new Item(p.nome, p.preco, p.qtd));\n  }\n  return carrinho.total();\n}'
    }
  ],
  flashcards: [
    { frente: 'Classe', verso: 'Molde para criar objetos (a forma de bolo). Define atributos e métodos.' },
    { frente: 'Objeto / instância', verso: 'Algo concreto criado a partir de uma classe com new (o bolo).' },
    { frente: 'constructor', verso: 'Método especial chamado pelo new para inicializar o objeto.' },
    { frente: 'this', verso: 'Dentro de um método, representa o objeto que está executando aquele método.' },
    { frente: 'Atributo x método', verso: 'Atributo: dado que o objeto tem (nome, saldo). Método: ação que o objeto faz (depositar()).' },
    { frente: 'Encapsulamento', verso: 'Esconder o estado interno (campos # privados) e permitir acesso só por métodos que aplicam regras.' },
    { frente: 'Herança (extends)', verso: 'Classe filha reaproveita atributos e métodos da mãe. Relação "é um". super() chama a mãe.' },
    { frente: 'Polimorfismo', verso: 'Mesma chamada de método, comportamentos diferentes conforme o objeto (forma.area()).' },
    { frente: 'Abstração', verso: 'Representar só o que importa para o problema. Classe abstrata: molde que não se instancia direto.' },
    { frente: 'Interface', verso: 'Contrato que lista métodos que uma classe deve ter, sem dizer como são feitos.' },
    { frente: 'Composição', verso: 'Objeto formado por outros objetos. Relação "tem um" (Carro tem Motor). Muitas vezes preferível à herança.' },
    { frente: 'Diagrama de classes UML', verso: 'Caixas com nome, atributos e métodos; - privado, + público; triângulo vazado indica herança.' }
  ]
});
