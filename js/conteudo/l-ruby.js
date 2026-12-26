registrarDisciplina({
  id: 'ruby',
  nome: 'Ruby',
  semestre: 2,
  nivel: 1,
  icone: '💎',
  eletiva: true,
  linguagem: 'Ruby',
  resumo: 'Uma linguagem feita para o programador ser feliz: código curto e legível. Conheça blocos, hashes, classes e o Ruby on Rails, usado por startups e grandes empresas.',
  aulas: [
    {
      id: 'ruby-1',
      titulo: 'Filosofia, puts, variáveis e símbolos',
      minutos: 10,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Ruby</strong> foi criada no Japão por Yukihiro Matsumoto ("Matz"), em 1995, com um objetivo declarado: <strong>deixar o programador feliz</strong>. Por isso o código Ruby parece quase uma frase em inglês, tem pouca pontuação e oferece vários atalhos para coisas comuns.</p>
<p>Em Ruby, <strong>tudo é objeto</strong> — até números. Por isso dá para escrever <code>5.times</code> ("5 vezes") ou <code>"ana".upcase</code>.</p>` },
        { tipo: 'texto', html: `<p>Diferenças rápidas para o JavaScript:</p>
<ul>
<li><code>puts</code> mostra um texto e pula linha (como <code>console.log</code>).</li>
<li>Variáveis não têm <code>let</code> nem <code>const</code>: basta <code>nome = "Ana"</code>.</li>
<li>Não precisa de ponto e vírgula, e os parênteses em chamadas de método são opcionais.</li>
<li>Blocos terminam com <code>end</code>, em vez de chaves.</li>
<li>Comentários começam com <code>#</code>.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Ruby', codigo: `nome = "Ana"
idade = 28

puts "Olá, " + nome
puts "Você tem #{idade} anos"        # interpolação com #{ }
puts "Em 5 anos: #{idade + 5}"
puts nome.upcase
3.times { puts "Ruby!" }` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá, Ana
Você tem 28 anos
Em 5 anos: 33
ANA
Ruby!
Ruby!
Ruby!` },
        { tipo: 'texto', html: `<p>Compare com o JavaScript, que usa <code>\${ }</code> dentro de crases para interpolar:</p>` },
        { tipo: 'codigo', executavel: true, codigo: `let nome = "Ana";
let idade = 28;
console.log(\`Você tem \${idade} anos\`);
console.log(nome.toUpperCase());
for (let i = 0; i < 3; i++) console.log("JavaScript!");` },
        { tipo: 'check', pergunta: 'Como se interpola uma variável num texto em Ruby?', opcoes: ['"Olá, ${nome}"', '"Olá, #{nome}"', '"Olá, " . nome'], correta: 1, explicacao: 'Ruby usa #{ } dentro de aspas duplas. ${ } é do JavaScript e o ponto é do PHP.' },
        { tipo: 'texto', html: `<p><strong>Símbolos</strong> são nomes fixos que começam com dois-pontos: <code>:ativo</code>, <code>:nome</code>. Eles parecem textos, mas são imutáveis e únicos na memória — ótimos para rótulos e chaves. Pense neles como etiquetas, e nas strings como conteúdo que pode mudar.</p>` },
        { tipo: 'codigo', legenda: 'Ruby', codigo: `status = :pago
puts status            # pago
puts status == :pago   # true
puts :pago.class       # Symbol
puts "pago".class      # String` },
        { tipo: 'atencao', html: 'Aspas simples em Ruby <strong>não</strong> interpolam: <code>\'Oi #{nome}\'</code> mostra literalmente <code>Oi #{nome}</code>. Use aspas duplas quando precisar de <code>#{ }</code>.' },
        { tipo: 'trabalho', html: 'Ruby é muito usada em startups e empresas como GitHub, Shopify e várias brasileiras de tecnologia. Por ser enxuta, permite criar um produto funcionando rapidamente, o que é valioso quando a empresa ainda está validando a ideia.' }
      ]
    },
    {
      id: 'ruby-2',
      titulo: 'Arrays, hashes, blocos e métodos',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Arrays</strong> funcionam como no JS. <strong>Hashes</strong> são pares chave-valor, como os objetos do JS — e normalmente usam símbolos como chave:</p>` },
        { tipo: 'codigo', legenda: 'Ruby', codigo: `frutas = ["maçã", "banana", "uva"]
frutas << "manga"            # adiciona no final (como push)
puts frutas.length           # 4
puts frutas.first            # maçã

aluno = { nome: "Bruno", curso: "ADS", nota: 8.5 }
puts aluno[:nome]            # Bruno (a chave é o símbolo :nome)
aluno[:nota] = 9.0` },
        { tipo: 'texto', html: `<p>Um <strong>bloco</strong> é um pedaço de código passado para um método, entre <code>{ }</code> (uma linha) ou <code>do ... end</code> (várias linhas). A variável do item fica entre barras verticais: <code>|x|</code>. É o equivalente às arrow functions passadas para <code>forEach</code>, <code>map</code> e <code>filter</code> no JS.</p>` },
        { tipo: 'codigo', legenda: 'Ruby', codigo: `numeros = [1, 2, 3, 4, 5]

numeros.each do |n|
  puts n * 10
end

dobros = numeros.map { |n| n * 2 }
pares  = numeros.select { |n| n.even? }

puts dobros.inspect
puts pares.inspect` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `10
20
30
40
50
[2, 4, 6, 8, 10]
[2, 4]` },
        { tipo: 'codigo', executavel: true, codigo: `// O mesmo em JavaScript
const numeros = [1, 2, 3, 4, 5];
numeros.forEach(n => console.log(n * 10));
console.log(numeros.map(n => n * 2));
console.log(numeros.filter(n => n % 2 === 0));` },
        { tipo: 'check', pergunta: 'Qual método Ruby equivale ao <code>filter</code> do JavaScript?', opcoes: ['each', 'map', 'select'], correta: 2, explicacao: 'select mantém os itens em que o bloco devolve true, igual ao filter. each só percorre e map transforma.' },
        { tipo: 'texto', html: `<p><strong>Métodos</strong> (as funções do Ruby) são criados com <code>def ... end</code>. A última linha executada é <strong>retornada automaticamente</strong> — não precisa escrever <code>return</code>. Por convenção, métodos que devolvem true/false terminam com <code>?</code> (como <code>even?</code>).</p>` },
        { tipo: 'codigo', legenda: 'Ruby', codigo: `def media(notas)
  notas.sum / notas.length.to_f
end

def aprovado?(nota)
  nota >= 7
end

puts media([6, 8, 10])
puts aprovado?(6.5)` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `8.0
false` },
        { tipo: 'atencao', html: 'Em Ruby, divisão entre inteiros descarta a parte decimal: <code>7 / 2</code> dá <code>3</code>. Para obter <code>3.5</code>, converta um dos lados para decimal com <code>.to_f</code> (ex.: <code>7 / 2.0</code>).' },
        { tipo: 'trabalho', html: 'Código Ruby profissional usa muito <code>map</code>, <code>select</code> e blocos em vez de laços <code>for</code>. Em code review, um <code>for</code> com contador costuma receber a sugestão de virar um <code>each</code> ou <code>map</code>.' }
      ]
    },
    {
      id: 'ruby-3',
      titulo: 'Classes e Ruby on Rails',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Classes em Ruby são criadas com <code>class ... end</code>. O construtor se chama <code>initialize</code>, e os atributos do objeto (variáveis de instância) começam com <code>@</code>. Para criar um objeto, use <code>NomeDaClasse.new</code>.</p>` },
        { tipo: 'codigo', legenda: 'Ruby', codigo: `class Conta
  attr_reader :titular, :saldo     # cria métodos para ler os atributos

  def initialize(titular)
    @titular = titular
    @saldo = 0
  end

  def depositar(valor)
    @saldo += valor
  end
end

c = Conta.new("Ana")
c.depositar(100)
puts "#{c.titular}: R$ #{c.saldo}"` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Ana: R$ 100` },
        { tipo: 'texto', html: `<p>Comparando com JavaScript: <code>initialize</code> ≈ <code>constructor</code>, <code>@saldo</code> ≈ <code>this.saldo</code>, <code>Conta.new("Ana")</code> ≈ <code>new Conta("Ana")</code>.</p>` },
        { tipo: 'check', pergunta: 'Qual é o nome do construtor de uma classe em Ruby?', opcoes: ['constructor', 'initialize', 'new'], correta: 1, explicacao: 'Você define initialize; quem chama é Classe.new. constructor é o nome no JavaScript.' },
        { tipo: 'texto', html: `<p><strong>Ruby on Rails</strong> (ou só "Rails") é o framework web que tornou o Ruby famoso. Ele segue o padrão <strong>MVC</strong>:</p>
<ul>
<li><strong>Model</strong> — os dados e regras de negócio (ex.: <code>Produto</code>, ligado à tabela <code>produtos</code>).</li>
<li><strong>View</strong> — o que o usuário vê (HTML com Ruby embutido, arquivos <code>.html.erb</code>).</li>
<li><strong>Controller</strong> — recebe a requisição, conversa com o model e escolhe a view.</li>
</ul>` },
        { tipo: 'texto', html: `<p>O lema do Rails é <strong>"convenção sobre configuração"</strong>: se você seguir os nomes padrão, quase nada precisa ser configurado. Exemplo: um model chamado <code>Produto</code> automaticamente usa a tabela <code>produtos</code>, e o controller <code>ProdutosController</code> automaticamente procura as views na pasta <code>views/produtos</code>.</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `rails new minha_loja
cd minha_loja
rails generate scaffold Produto nome:string preco:decimal
rails db:migrate
rails server` },
        { tipo: 'codigo', legenda: 'Ruby', codigo: `# app/controllers/produtos_controller.rb
class ProdutosController < ApplicationController
  def index
    @produtos = Produto.where(ativo: true).order(:nome)
  end
end` },
        { tipo: 'dica', html: 'O comando <code>scaffold</code> gera de uma vez model, migração do banco, controller, views e rotas para cadastrar, listar, editar e excluir. Ótimo para entender como as peças do MVC se encaixam.' },
        { tipo: 'atencao', html: 'Fugir das convenções do Rails (nomes no singular/plural errados, pastas fora do padrão) faz as "mágicas" pararem de funcionar. Quando algo não é encontrado, confira primeiro os nomes.' },
        { tipo: 'trabalho', html: 'Em empresas que usam Rails, um dev júnior entra num projeto grande e já sabe onde está cada coisa, porque todo projeto Rails segue a mesma estrutura. Isso acelera muito o onboarding (a integração de quem acabou de chegar ao time).' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Qual foi o objetivo declarado do criador do Ruby?', opcoes: ['Ser a linguagem mais rápida do mundo', 'Deixar o programador feliz e produtivo', 'Substituir o HTML', 'Rodar só em celulares'], correta: 1, explicacao: 'Matz criou o Ruby pensando na felicidade do programador: código legível e agradável de escrever.', dificuldade: 1 },
    { pergunta: 'Qual comando Ruby mostra um texto e pula linha?', opcoes: ['echo', 'print_line', 'console.log', 'puts'], correta: 3, explicacao: 'puts mostra e pula linha. echo é do PHP e console.log do JavaScript.', dificuldade: 1 },
    { pergunta: 'Como blocos de código (if, def, class) terminam em Ruby?', opcoes: ['Com }', 'Com end', 'Com ;', 'Com a indentação apenas'], correta: 1, explicacao: 'Ruby fecha blocos com a palavra end. Chaves são usadas só em blocos curtos de métodos como map.', dificuldade: 1 },
    { pergunta: 'O que é <code>:ativo</code> em Ruby?', opcoes: ['Um símbolo', 'Um comentário', 'Uma string mutável', 'Uma variável global'], correta: 0, explicacao: 'Nomes que começam com dois-pontos são símbolos: rótulos imutáveis, muito usados como chaves de hash.', dificuldade: 1 },
    { pergunta: 'Como se cria um objeto da classe <code>Conta</code>?', opcoes: ['new Conta()', 'Conta.create', 'Conta.new', 'criar Conta'], correta: 2, explicacao: 'Em Ruby se chama .new na classe. new Conta() é a sintaxe do JavaScript.', dificuldade: 1 },
    { pergunta: 'O que significa MVC?', opcoes: ['Model, View, Controller', 'Main, Variable, Class', 'Método, Valor, Comando', 'Module, Vector, Cache'], correta: 0, explicacao: 'MVC = Model (dados), View (tela) e Controller (coordena os dois).', dificuldade: 1 },
    { pergunta: 'O que este código imprime? <pre>nome = "Lia"\nputs "Oi, #{nome}!"</pre>', opcoes: ['Oi, #{nome}!', 'Oi, Lia!', 'Oi, nome!', 'Erro'], correta: 1, explicacao: 'Com aspas duplas, #{nome} é substituído pelo valor da variável.', dificuldade: 2 },
    { pergunta: 'O que este código imprime? <pre>puts [1, 2, 3].map { |x| x * 3 }.inspect</pre>', opcoes: ['[1, 2, 3]', '[3, 6, 9]', '18', '[3]'], correta: 1, explicacao: 'map aplica o bloco a cada item e devolve um novo array: [3, 6, 9].', dificuldade: 2 },
    { pergunta: 'Qual o resultado de <code>[1, 2, 3, 4].select { |n| n &gt; 2 }</code>?', opcoes: ['[3, 4]', '[1, 2]', 'true', '[false, false, true, true]'], correta: 0, explicacao: 'select mantém os itens em que o bloco é verdadeiro: 3 e 4. O array de true/false seria o resultado de map.', dificuldade: 2 },
    { pergunta: 'Dado <code>p = { nome: "Caneta", preco: 3 }</code>, como acessar o preço?', opcoes: ['p.preco', 'p["preco"]', 'p[:preco]', 'p->preco'], correta: 2, explicacao: 'A sintaxe { preco: 3 } cria a chave como símbolo :preco, então o acesso é p[:preco]. p["preco"] procuraria uma chave string, que não existe (daria nil).', dificuldade: 2 },
    { pergunta: 'Em um método Ruby sem <code>return</code>, o que é devolvido?', opcoes: ['nil sempre', 'O valor da última expressão executada', 'O primeiro parâmetro', 'Dá erro'], correta: 1, explicacao: 'Ruby tem retorno implícito: a última expressão avaliada é o valor de retorno.', dificuldade: 2 },
    { pergunta: 'Dentro de uma classe, o que indica o <code>@</code> em <code>@saldo</code>?', opcoes: ['Uma variável global', 'Um símbolo', 'Uma variável de instância (atributo do objeto)', 'Um comentário'], correta: 2, explicacao: '@ marca variáveis de instância, que pertencem a cada objeto — como this.saldo no JS.', dificuldade: 2 },
    { pergunta: 'O que significa "convenção sobre configuração" no Rails?', opcoes: ['Toda configuração deve ser feita em XML', 'Seguindo nomes e pastas padrão, quase nada precisa ser configurado', 'O desenvolvedor decide tudo do zero', 'Configurações ficam só no banco de dados'], correta: 1, explicacao: 'Rails assume padrões (ex.: model Produto ↔ tabela produtos). Seguindo-os, você evita arquivos de configuração.', dificuldade: 2 },
    { pergunta: 'O que este código imprime? <pre>def f(a, b)\n  a / b\nend\nputs f(7, 2)</pre>', opcoes: ['3.5', '3', '4', '3.0'], correta: 1, explicacao: 'Divisão entre dois inteiros em Ruby descarta a parte decimal: 7 / 2 = 3. Para 3.5 seria preciso 7 / 2.0 ou .to_f.', dificuldade: 3 },
    { pergunta: 'O que este código imprime? <pre>x = 5\nputs \'Valor: #{x}\'</pre>', opcoes: ['Valor: 5', 'Valor: #{x}', 'Valor: x', 'Erro de sintaxe'], correta: 1, explicacao: 'Aspas simples não interpolam em Ruby: o texto sai literalmente "Valor: #{x}".', dificuldade: 3 }
  ],
  desafios: [],
  praticas: [
    {
      id: 'ruby-p1',
      titulo: 'Mostrando com interpolação',
      enunciado: '<p>Complete para mostrar a frase com o nome da cidade interpolado.</p>',
      legenda: 'Ruby',
      codigo: 'cidade = "Manaus"\n[[0]] "Moro em [[1]]{cidade}"',
      respostas: [['puts'], ['#']],
      explicacao: 'puts mostra o texto; a interpolação em Ruby é #{variavel}, dentro de aspas duplas.'
    },
    {
      id: 'ruby-p2',
      titulo: 'Blocos com map e select',
      enunciado: '<p>Complete: <code>caros</code> deve ter só os preços acima de 50 e <code>com_taxa</code> deve ter cada preço somado de 5.</p>',
      legenda: 'Ruby',
      codigo: 'precos = [30, 80, 120]\ncaros = precos.[[0]] { |p| p > 50 }\ncom_taxa = precos.[[1]] { [[2]]p| p + 5 }',
      respostas: [['select'], ['map'], ['|']],
      explicacao: 'select filtra, map transforma; a variável do bloco fica entre barras verticais |p|.'
    },
    {
      id: 'ruby-p3',
      titulo: 'Criando uma classe',
      enunciado: '<p>Complete a classe <code>Aluno</code> com construtor e crie um objeto.</p>',
      legenda: 'Ruby',
      codigo: 'class Aluno\n  def [[0]](nome)\n    [[1]]nome = nome\n  end\n[[2]]\n\na = Aluno.[[3]]("Davi")',
      respostas: [['initialize'], ['@'], ['end'], ['new']],
      explicacao: 'O construtor é initialize, atributos usam @, a classe fecha com end e o objeto é criado com .new.'
    }
  ],
  flashcards: [
    { frente: 'Filosofia do Ruby', verso: 'Felicidade e produtividade do programador: código legível, quase como frases.' },
    { frente: 'puts', verso: 'Mostra um texto e pula linha (como console.log).' },
    { frente: 'Interpolação em Ruby', verso: '"Olá, #{nome}" — só funciona com aspas duplas.' },
    { frente: 'Símbolo', verso: 'Rótulo imutável que começa com dois-pontos, como :ativo. Muito usado como chave de hash.' },
    { frente: 'Hash', verso: 'Pares chave-valor: { nome: "Ana", idade: 28 }. Acesso com h[:nome].' },
    { frente: 'Bloco', verso: 'Código passado a um método, entre { } ou do...end, com a variável em |x|.' },
    { frente: 'each / map / select', verso: 'Percorrer / transformar cada item / filtrar itens (como forEach, map e filter do JS).' },
    { frente: 'def ... end', verso: 'Define um método. A última expressão é retornada automaticamente.' },
    { frente: 'initialize e @', verso: 'initialize é o construtor; @atributo é variável de instância (como this.atributo).' },
    { frente: 'Ruby on Rails', verso: 'Framework web MVC em Ruby, com o lema "convenção sobre configuração".' }
  ]
});
