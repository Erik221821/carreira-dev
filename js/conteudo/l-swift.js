registrarDisciplina({
  id: 'swift',
  nome: 'Swift',
  semestre: 5,
  nivel: 2,
  icone: '🍎',
  eletiva: true,
  linguagem: 'Swift',
  resumo: 'Aprenda Swift, a linguagem da Apple para criar apps de iPhone, iPad e Mac: constantes e variáveis, optionals, coleções, funções, structs e uma visão geral do SwiftUI.',
  aulas: [
    {
      id: 'swift-1',
      titulo: 'Conhecendo o Swift: print, let, var e tipos',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Swift</strong> é a linguagem criada pela <strong>Apple</strong> em 2014 para desenvolver apps de <strong>iOS</strong> (iPhone e iPad), <strong>macOS</strong> (computadores Mac), watchOS (Apple Watch) e outros. Ela substituiu aos poucos o Objective-C, uma linguagem mais antiga e difícil de ler.</p>
<p>O programa usado para escrever apps Apple é o <strong>Xcode</strong>, um <em>IDE</em> (ambiente de desenvolvimento: editor + compilador + simulador de iPhone num só lugar). Ele só roda no Mac. Para só treinar a linguagem, existem os <strong>Playgrounds</strong>, onde o resultado aparece na hora.</p>` },
        { tipo: 'codigo', legenda: 'Swift', codigo: `print("Olá, mundo!")` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá, mundo!` },
        { tipo: 'texto', html: `<p>Repare: não precisa de função <code>main</code> nem de ponto e vírgula. O <code>print</code> é o <code>console.log</code> do Swift.</p>
<p>Para guardar valores, Swift tem duas palavras:</p>
<ul>
<li><code>let</code> — <strong>constante</strong>: o valor não muda depois de criado (como o <code>const</code> do JavaScript).</li>
<li><code>var</code> — <strong>variável</strong>: o valor pode mudar (como o <code>let</code> do JavaScript).</li>
</ul>` },
        { tipo: 'atencao', html: 'Cuidado com a troca de nomes! O <code>let</code> do Swift é o <strong>contrário</strong> do <code>let</code> do JavaScript: em Swift, <code>let</code> não pode mudar. Tentar <code>let x = 1</code> e depois <code>x = 2</code> dá erro de compilação. A Apple recomenda usar <code>let</code> sempre que possível.' },
        { tipo: 'texto', html: `<p>Swift tem <strong>tipagem estática</strong> com <strong>inferência de tipo</strong>: o compilador descobre o tipo pelo valor, mas depois ele não muda. Você também pode escrever o tipo explicitamente com dois-pontos.</p>
<p>Tipos básicos: <code>Int</code> (inteiro), <code>Double</code> (decimal), <code>String</code> (texto) e <code>Bool</code> (true/false). Todos com inicial maiúscula.</p>` },
        { tipo: 'codigo', legenda: 'Swift', codigo: `let nome = "Bia"          // String (inferido)
var idade = 19            // Int (inferido)
let altura: Double = 1.68 // tipo escrito explicitamente
var matriculada: Bool = true

idade += 1
print("\\(nome) tem \\(idade) anos e \\(altura) m")` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Bia tem 20 anos e 1.68 m` },
        { tipo: 'texto', html: `<p>O <code>\\(...)</code> dentro de uma String é a <strong>interpolação</strong>: o Swift troca pelo valor da variável. É o equivalente ao <code>\${...}</code> das template strings do JavaScript.</p>` },
        { tipo: 'codigo', codigo: `// Em JavaScript seria assim:
const nome = "Bia";
let idade = 19;
idade += 1;
console.log(\`\${nome} tem \${idade} anos\`);`, executavel: true },
        { tipo: 'check', pergunta: 'Em Swift, qual palavra cria um valor que NÃO pode ser alterado depois?', opcoes: ['var', 'let', 'const'], correta: 1, explicacao: 'let cria uma constante em Swift. var é mutável e const não existe em Swift.' },
        { tipo: 'dica', html: 'Swift não mistura tipos sem você pedir: <code>let total = 3 + 1.5</code> funciona (os literais viram Double), mas somar uma variável <code>Int</code> com uma <code>Double</code> dá erro. Converta antes: <code>Double(idade) + altura</code>.' },
        { tipo: 'trabalho', html: 'Quem trabalha com apps iOS (o chamado <strong>dev iOS</strong>) usa Swift e Xcode no dia a dia. Bancos digitais, apps de delivery e de transporte costumam ter times separados para iOS e Android, e vagas de iOS costumam pagar bem por haver menos gente especializada.' }
      ]
    },
    {
      id: 'swift-2',
      titulo: 'Optionals, coleções, for-in e switch',
      minutos: 15,
      conteudo: [
        { tipo: 'texto', html: `<p>Em JavaScript, qualquer variável pode virar <code>null</code> ou <code>undefined</code> — e isso causa muitos erros do tipo "não é possível ler propriedade de undefined". Swift resolve isso com os <strong>optionals</strong>: uma variável só pode ficar "vazia" (<code>nil</code>) se o tipo tiver um <code>?</code>.</p>
<p>Pense numa <strong>caixa de presente</strong>: um <code>String?</code> é uma caixa que pode ter uma String dentro ou estar vazia. Antes de usar, você precisa abrir a caixa.</p>` },
        { tipo: 'codigo', legenda: 'Swift', codigo: `var apelido: String? = nil    // pode ficar vazio
var nome: String = "Ana"      // nunca pode ser nil

apelido = "Aninha"

// if let: "se tiver algo na caixa, tire e chame de a"
if let a = apelido {
    print("Apelido: \\(a)")
} else {
    print("Sem apelido")
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Apelido: Aninha` },
        { tipo: 'texto', html: `<p>Formas de abrir um optional:</p>
<ul>
<li><code>if let</code> — abre com segurança dentro de um bloco.</li>
<li><code>guard let</code> — abre e, se estiver vazio, <strong>sai da função</strong> logo no início. O valor fica disponível no resto da função.</li>
<li><code>!</code> (desembrulho forçado) — "confia, tem algo aqui". Se estiver <code>nil</code>, o app <strong>fecha na hora</strong> (crash).</li>
<li><code>??</code> — valor padrão: <code>apelido ?? "sem apelido"</code> (igual ao JavaScript).</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Swift', codigo: `func saudar(_ nome: String?) {
    guard let n = nome else {
        print("Nome não informado")
        return
    }
    print("Olá, \\(n)!")
}

saudar("Leo")
saudar(nil)` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá, Leo!
Nome não informado` },
        { tipo: 'atencao', html: 'Evite o <code>!</code> para "calar" o compilador. Ele é a causa mais comum de crash em apps iOS de iniciantes. Prefira <code>if let</code>, <code>guard let</code> ou <code>??</code>.' },
        { tipo: 'check', pergunta: 'O que acontece ao usar ! num optional que está nil?', opcoes: ['Retorna uma String vazia', 'O app trava (crash)', 'O compilador troca por 0'], correta: 1, explicacao: 'O desembrulho forçado em um valor nil causa erro fatal em tempo de execução e o app fecha.' },
        { tipo: 'texto', html: `<p><strong>Arrays</strong> (listas) e <strong>dicionários</strong> (chave → valor) usam colchetes. O <code>for-in</code> percorre coleções e intervalos como <code>1...3</code> (de 1 até 3, incluindo o 3).</p>` },
        { tipo: 'codigo', legenda: 'Swift', codigo: `var frutas = ["maçã", "banana"]
frutas.append("uva")
print(frutas.count)

let precos: [String: Double] = ["café": 5.5, "pão": 1.0]
if let p = precos["café"] {   // ler um dicionário devolve optional!
    print("Café custa \\(p)")
}

for fruta in frutas {
    print(fruta)
}
for i in 1...3 {
    print(i)
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `3
Café custa 5.5
maçã
banana
uva
1
2
3` },
        { tipo: 'texto', html: `<p>O <code>switch</code> do Swift é mais poderoso que o do JavaScript: <strong>não precisa de break</strong> (não "vaza" para o próximo caso), aceita intervalos e precisa cobrir todos os casos possíveis (por isso costuma ter <code>default</code>).</p>` },
        { tipo: 'codigo', legenda: 'Swift', codigo: `let nota = 8
switch nota {
case 9...10:
    print("Excelente")
case 7..<9:
    print("Bom")
default:
    print("Precisa melhorar")
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Bom` },
        { tipo: 'trabalho', html: 'Optionals aparecem o tempo todo em apps: o usuário pode não ter foto de perfil, a resposta da internet pode não chegar, o campo pode estar vazio. Em revisões de código (<em>code review</em>), times iOS costumam barrar o uso de <code>!</code> justamente para evitar crashes em produção.' }
      ]
    },
    {
      id: 'swift-3',
      titulo: 'Funções, struct x class e SwiftUI',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Funções em Swift usam <code>func</code>, tipos nos parâmetros e <code>-&gt;</code> para indicar o tipo de retorno. Uma característica marcante são os <strong>rótulos de argumento</strong>: na chamada, você escreve o nome do parâmetro, o que deixa o código parecido com uma frase.</p>` },
        { tipo: 'codigo', legenda: 'Swift', codigo: `func area(largura: Double, altura: Double) -> Double {
    return largura * altura
}
print(area(largura: 3, altura: 2))

// rótulo externo diferente do nome interno
func saudar(para nome: String) {
    print("Oi, \\(nome)!")
}
saudar(para: "Ana")

// _ remove o rótulo na chamada
func dobro(_ n: Int) -> Int {
    return n * 2
}
print(dobro(5))` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `6.0
Oi, Ana!
10` },
        { tipo: 'atencao', html: 'Se a função foi declarada com rótulos, você <strong>precisa</strong> escrevê-los: <code>area(3, 2)</code> dá erro; o certo é <code>area(largura: 3, altura: 2)</code>. Para chamar sem rótulo, a função precisa usar <code>_</code> na declaração.' },
        { tipo: 'check', pergunta: 'Dada func saudar(para nome: String), qual chamada está correta?', opcoes: ['saudar("Ana")', 'saudar(nome: "Ana")', 'saudar(para: "Ana")'], correta: 2, explicacao: '"para" é o rótulo externo (usado na chamada) e "nome" é o nome interno (usado dentro da função).' },
        { tipo: 'texto', html: `<p>Swift tem <strong>struct</strong> e <strong>class</strong>. Os dois têm propriedades e métodos, mas a diferença principal é:</p>
<table>
<tr><th></th><th>struct</th><th>class</th></tr>
<tr><td>Tipo</td><td><strong>de valor</strong>: ao atribuir, faz uma <strong>cópia</strong></td><td><strong>de referência</strong>: as variáveis apontam para o <strong>mesmo</strong> objeto</td></tr>
<tr><td>Herança</td><td>não tem</td><td>tem</td></tr>
<tr><td>Inicializador</td><td>gerado automaticamente</td><td>você escreve o <code>init</code></td></tr>
</table>
<p>Analogia: struct é como uma <strong>fotocópia</strong> de um documento — rabiscar na cópia não muda o original. Class é como um <strong>link compartilhado</strong> do Google Docs — todo mundo edita o mesmo arquivo.</p>` },
        { tipo: 'codigo', legenda: 'Swift', codigo: `struct PontoS { var x: Int }
class PontoC {
    var x: Int
    init(x: Int) { self.x = x }
}

var a = PontoS(x: 1)
var b = a        // cópia
b.x = 99
print(a.x)       // original intacto

let c = PontoC(x: 1)
let d = c        // mesma referência
d.x = 99
print(c.x)       // mudou também!` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `1
99` },
        { tipo: 'codigo', codigo: `// Em JavaScript, objetos se comportam como a class do Swift (referência):
const c = { x: 1 };
const d = c;
d.x = 99;
console.log(c.x); // 99
// Para imitar a struct, seria preciso copiar:
const e = { ...c };
e.x = 5;
console.log(c.x); // continua 99`, executavel: true },
        { tipo: 'dica', html: 'Na dúvida, a Apple recomenda começar com <strong>struct</strong>. Use <strong>class</strong> quando precisar de herança ou quando várias partes do app tiverem que compartilhar e alterar o mesmo objeto.' },
        { tipo: 'texto', html: `<p><strong>SwiftUI</strong> é o jeito moderno de criar as telas dos apps Apple. Ele é <strong>declarativo</strong>: você descreve <em>como a tela deve ser</em> e o SwiftUI cuida de desenhá-la e atualizá-la quando os dados mudam — a mesma ideia do React no front-end web.</p>` },
        { tipo: 'codigo', legenda: 'Swift', codigo: `import SwiftUI

struct ContadorView: View {
    @State private var cliques = 0   // estado: quando muda, a tela redesenha

    var body: some View {
        VStack {                      // empilha na vertical
            Text("Cliques: \\(cliques)")
            Button("Somar 1") {
                cliques += 1
            }
        }
    }
}` },
        { tipo: 'check', pergunta: 'Ao fazer var b = a, sendo a uma struct, e depois alterar b, o que acontece com a?', opcoes: ['Muda também', 'Continua igual, pois b é uma cópia', 'O código não compila'], correta: 1, explicacao: 'Structs são tipos de valor: a atribuição copia os dados, então a não é afetada.' },
        { tipo: 'trabalho', html: 'Apps novos da Apple são feitos cada vez mais em SwiftUI, mas muitos apps de empresas ainda têm telas no framework antigo, o <strong>UIKit</strong>. Em vagas iOS é comum pedirem noção dos dois. Para publicar na App Store é preciso uma conta de desenvolvedor Apple e passar pela revisão da loja.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Swift foi criada por qual empresa?', opcoes: ['Google', 'Apple', 'Microsoft', 'Meta'], correta: 1, explicacao: 'A Apple lançou Swift em 2014 para seus sistemas. Google criou Go e Kotlin é a aposta do Google para Android.', dificuldade: 1 },
    { pergunta: 'Qual é o ambiente oficial (IDE) para desenvolver apps iOS em Swift?', opcoes: ['Android Studio', 'Visual Studio', 'Xcode', 'Eclipse'], correta: 2, explicacao: 'Xcode é o IDE da Apple, que roda no Mac. Android Studio é para Android; Visual Studio e Eclipse são de outros ecossistemas.', dificuldade: 1 },
    { pergunta: 'Qual comando mostra um texto na tela em Swift?', opcoes: ['print("Oi")', 'console.log("Oi")', 'echo "Oi"', 'System.out.println("Oi")'], correta: 0, explicacao: 'print é a função de saída do Swift. As outras são de JavaScript, Bash e Java.', dificuldade: 1 },
    { pergunta: 'O que acontece com este código Swift?<pre>let pi = 3.14\npi = 3.1416</pre>', opcoes: ['pi passa a valer 3.1416', 'Erro: let é constante e não pode ser alterada', 'pi vira uma String', 'Cria uma segunda variável pi'], correta: 1, explicacao: 'let declara constante em Swift. Para poder alterar, seria necessário var.', dificuldade: 1 },
    { pergunta: 'O que este código imprime?<pre>let fruta = "uva"\nlet qtd = 3\nprint("\\(qtd) cachos de \\(fruta)")</pre>', opcoes: ['\\(qtd) cachos de \\(fruta)', '3 cachos de uva', 'qtd cachos de fruta', 'Dá erro'], correta: 1, explicacao: 'A interpolação \\( ) substitui pelo valor das variáveis: 3 cachos de uva.', dificuldade: 1 },
    { pergunta: 'Qual o tipo inferido em <code>var preco = 9.90</code>?', opcoes: ['Int', 'String', 'Double', 'Bool'], correta: 2, explicacao: 'Um número com casas decimais é inferido como Double. Int seria um número inteiro.', dificuldade: 1 },
    { pergunta: 'O que significa o tipo <code>String?</code>?', opcoes: ['Uma String obrigatória', 'Uma String que pode estar vazia (nil)', 'Uma pergunta ao usuário', 'Uma lista de Strings'], correta: 1, explicacao: 'O ? cria um optional: pode conter uma String ou nil. Lista de Strings seria [String].', dificuldade: 1 },
    { pergunta: 'Qual forma de abrir um optional pode fazer o app TRAVAR se o valor for nil?', opcoes: ['if let', 'guard let', '??', '! (desembrulho forçado)'], correta: 3, explicacao: 'O ! força a abertura e gera crash se for nil. if let, guard let e ?? tratam o caso vazio com segurança.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre>let apelido: String? = nil\nprint(apelido ?? "Anônimo")</pre>', opcoes: ['nil', 'Anônimo', 'Optional("Anônimo")', 'Dá crash'], correta: 1, explicacao: '?? devolve o valor padrão quando o optional é nil. Não há crash porque nada foi forçado.', dificuldade: 2 },
    { pergunta: 'Qual a principal característica do <code>guard let</code>?', opcoes: ['Repete um bloco várias vezes', 'Se o valor for nil, sai cedo (else com return); senão, o valor fica disponível no resto da função', 'Transforma o optional em array', 'Ignora valores nil sem fazer nada'], correta: 1, explicacao: 'guard let exige um else que saia do escopo (return, por exemplo) e, depois dele, a constante já desembrulhada pode ser usada no resto da função.', dificuldade: 2 },
    { pergunta: 'Quantas linhas este laço imprime?<pre>for i in 1...4 {\n    print(i)\n}</pre>', opcoes: ['3', '4', '5', '1'], correta: 1, explicacao: '1...4 é intervalo fechado: inclui o 1 e o 4, então imprime 1, 2, 3, 4. Com 1..&lt;4 seriam 3 linhas.', dificuldade: 2 },
    { pergunta: 'O que é verdade sobre o <code>switch</code> do Swift?', opcoes: ['Precisa de break em cada case', 'Não vaza para o case seguinte e precisa cobrir todos os casos', 'Só funciona com números', 'Não aceita default'], correta: 1, explicacao: 'Em Swift cada case termina sozinho (sem break), o switch deve ser exaustivo (geralmente com default) e aceita textos, intervalos e mais.', dificuldade: 2 },
    { pergunta: 'Com <code>func enviar(para email: String)</code>, qual chamada é válida?', opcoes: ['enviar("a@b.com")', 'enviar(email: "a@b.com")', 'enviar(para: "a@b.com")', 'enviar(para email: "a@b.com")'], correta: 2, explicacao: '"para" é o rótulo externo, usado na chamada. "email" é o nome interno, usado dentro da função.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre>struct Caixa { var valor: Int }\nvar a = Caixa(valor: 1)\nvar b = a\nb.valor = 5\nprint(a.valor)</pre>', opcoes: ['1', '5', '6', 'Dá erro'], correta: 0, explicacao: 'struct é tipo de valor: b recebeu uma cópia. Alterar b não muda a, que continua com 1. Se Caixa fosse class, imprimiria 5.', dificuldade: 3 },
    { pergunta: 'Sobre o SwiftUI, qual afirmação está correta?', opcoes: ['É um banco de dados da Apple', 'É declarativo: você descreve a tela e ela é redesenhada quando o estado (@State) muda', 'Só funciona em apps Android', 'Substitui a linguagem Swift'], correta: 1, explicacao: 'SwiftUI é um framework declarativo de interface, escrito em Swift, para plataformas Apple. Não é banco de dados nem roda em Android.', dificuldade: 3 }
  ],
  desafios: [],
  praticas: [
    {
      id: 'swift-p1',
      titulo: 'Constante, variável e interpolação',
      enunciado: '<p>Complete: o nome não muda (constante), os pontos mudam (variável) e a mensagem usa interpolação.</p>',
      legenda: 'Swift',
      codigo: '[[0]] nome = "Leo"\n[[1]] pontos = 10\npontos += 5\n[[2]]("\\([[3]]) fez \\(pontos) pontos")',
      respostas: [['let'], ['var'], ['print'], ['nome']],
      explicacao: 'let cria constante, var cria variável, print mostra na tela e \\(nome) insere o valor dentro do texto.'
    },
    {
      id: 'swift-p2',
      titulo: 'Abrindo um optional com segurança',
      enunciado: '<p>Complete para declarar um optional e abri-lo com segurança usando <code>if let</code>.</p>',
      legenda: 'Swift',
      codigo: 'var telefone: String[[0]] = "99999-0000"\n[[1]] [[2]] t = telefone {\n    print("Ligar para \\(t)")\n} else {\n    print("Sem telefone")\n}',
      respostas: [['?'], ['if'], ['let']],
      explicacao: 'String? permite nil; if let só entra no bloco se houver valor, já desembrulhado na constante t.'
    },
    {
      id: 'swift-p3',
      titulo: 'Função com rótulo e retorno',
      enunciado: '<p>Complete a função que recebe um preço e devolve o valor com desconto de 10%, sem rótulo na chamada.</p>',
      legenda: 'Swift',
      codigo: '[[0]] comDesconto([[1]] preco: Double) [[2]] Double {\n    [[3]] preco * 0.9\n}\nprint(comDesconto(100))',
      respostas: [['func'], ['_'], ['->'], ['return']],
      explicacao: 'func declara a função, _ remove o rótulo externo (por isso comDesconto(100) funciona), -> indica o tipo de retorno e return devolve o valor.'
    }
  ],
  flashcards: [
    { frente: 'Swift', verso: 'Linguagem da Apple (2014) para apps de iOS, macOS, watchOS. Escrita no Xcode.' },
    { frente: 'let x var (Swift)', verso: 'let = constante (não muda); var = variável (pode mudar). Atenção: oposto do let do JavaScript.' },
    { frente: 'Interpolação \\( )', verso: 'Insere valores no texto: "Olá, \\(nome)". Equivale ao ${ } do JavaScript.' },
    { frente: 'Optional (?)', verso: 'Tipo que pode ter valor ou ser nil: String?. Precisa ser aberto antes de usar.' },
    { frente: 'if let / guard let', verso: 'Formas seguras de abrir optionals. guard let sai cedo da função se for nil.' },
    { frente: '! (desembrulho forçado)', verso: 'Abre o optional sem checar. Se for nil, o app trava (crash). Evite.' },
    { frente: 'Array e dicionário', verso: '["a", "b"] é array; ["chave": valor] é dicionário. Ler do dicionário devolve optional.' },
    { frente: 'Rótulo de argumento', verso: 'Nome usado na chamada: func saudar(para nome: String) é chamada como saudar(para: "Ana"). _ remove o rótulo.' },
    { frente: 'struct x class', verso: 'struct é tipo de valor (copia ao atribuir); class é tipo de referência (compartilha) e tem herança.' },
    { frente: 'SwiftUI', verso: 'Framework declarativo da Apple para criar telas; redesenha quando o estado (@State) muda.' }
  ]
});
