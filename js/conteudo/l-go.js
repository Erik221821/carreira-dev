registrarDisciplina({
  id: 'go',
  nome: 'Go (Golang)',
  semestre: 4,
  nivel: 2,
  icone: '🐹',
  eletiva: true,
  linguagem: 'Go',
  resumo: 'Conheça Go, a linguagem simples e rápida criada no Google, muito usada em back-end e nuvem: tipos, slices, maps, tratamento de erros, structs e concorrência com goroutines.',
  aulas: [
    {
      id: 'go-1',
      titulo: 'Primeiros passos: package main, variáveis e tipos',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Go</strong> (também chamada de <em>Golang</em>) foi criada no <strong>Google</strong> em 2009. A ideia era ter uma linguagem <strong>simples</strong> (poucas palavras-chave, fácil de ler), <strong>rápida</strong> (é <em>compilada</em>: o código vira um programa executável antes de rodar, como um livro traduzido de uma vez) e boa para sistemas que fazem muitas coisas ao mesmo tempo, como servidores.</p>
<p>O mascote é um esquilo-gopher 🐹, por isso quem programa em Go às vezes é chamado de "gopher".</p>` },
        { tipo: 'codigo', legenda: 'Go', codigo: `package main

import "fmt"

func main() {
    fmt.Println("Olá, mundo!")
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá, mundo!` },
        { tipo: 'texto', html: `<ul>
<li><code>package main</code>: todo arquivo Go pertence a um <strong>pacote</strong> (grupo de código). O pacote <code>main</code> é especial: é o que vira um programa executável.</li>
<li><code>import "fmt"</code>: traz o pacote <code>fmt</code> (de "format"), que cuida de mostrar e formatar textos.</li>
<li><code>func main()</code>: a função por onde o programa <strong>começa</strong>.</li>
<li><code>fmt.Println</code>: mostra uma linha na tela (o <code>console.log</code> do Go). Repare que funções exportadas de pacotes começam com letra maiúscula.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `go run main.go      # compila e roda na hora
go build main.go    # gera o executável "main"` },
        { tipo: 'texto', html: `<p>Go tem <strong>tipagem estática</strong>: cada variável tem um tipo fixo, conferido pelo compilador antes de rodar. Há duas formas de criar variáveis:</p>
<ul>
<li><code>var idade int = 20</code> — forma completa, com o tipo escrito.</li>
<li><code>idade := 20</code> — forma curta: o Go <strong>deduz</strong> o tipo pelo valor. Só pode ser usada dentro de funções.</li>
</ul>
<p>Tipos básicos: <code>int</code> (inteiro), <code>float64</code> (decimal), <code>string</code> (texto) e <code>bool</code> (true/false).</p>` },
        { tipo: 'codigo', legenda: 'Go', codigo: `package main

import "fmt"

func main() {
    var nome string = "Bia"
    idade := 19          // int deduzido
    altura := 1.68       // float64 deduzido
    aprovada := true     // bool

    idade = idade + 1    // mudar o valor usa = (sem os dois-pontos)
    fmt.Println(nome, idade, altura, aprovada)
    fmt.Printf("%s tem %d anos\\n", nome, idade)
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Bia 20 1.68 true
Bia tem 20 anos` },
        { tipo: 'dica', html: 'Leia <code>:=</code> como "declara e atribui" (cria a variável) e <code>=</code> como "muda o valor" de uma variável que já existe. No <code>Printf</code>, <code>%s</code> é texto, <code>%d</code> é inteiro e <code>%v</code> é "qualquer valor".' },
        { tipo: 'atencao', html: 'Go é rígido de propósito: <strong>variável criada e não usada dá erro de compilação</strong>, assim como import não usado. E não dá para misturar tipos: <code>idade := 20</code> seguido de <code>idade = "vinte"</code> não compila (em JavaScript funcionaria).' },
        { tipo: 'codigo', codigo: `// Em JavaScript o tipo pode mudar sem reclamar:
let idade = 20;
idade = "vinte";
console.log(typeof idade); // string — em Go isso nem compilaria`, executavel: true },
        { tipo: 'check', pergunta: 'Qual linha cria uma variável nova com tipo deduzido em Go?', opcoes: ['let x = 10', 'x := 10', 'x == 10'], correta: 1, explicacao: ':= declara e deduz o tipo. let não existe em Go e == é comparação.' },
        { tipo: 'trabalho', html: 'Go é muito usado para escrever <strong>APIs</strong> (serviços que outros sistemas chamam pela internet) e ferramentas de nuvem. Empresas como Uber, Mercado Livre, Nubank e iFood têm serviços em Go. A rigidez (não deixar variável sobrando, formatação padrão com <code>go fmt</code>) deixa o código de times grandes parecido e fácil de revisar.' }
      ]
    },
    {
      id: 'go-2',
      titulo: 'if, for, slices, maps e funções com erro',
      minutos: 15,
      conteudo: [
        { tipo: 'texto', html: `<p>O <code>if</code> do Go é parecido com o de JavaScript, mas <strong>sem parênteses</strong> na condição e com as chaves <strong>obrigatórias</strong>.</p>` },
        { tipo: 'codigo', legenda: 'Go', codigo: `nota := 7.5
if nota >= 7 {
    fmt.Println("Aprovado")
} else if nota >= 5 {
    fmt.Println("Recuperação")
} else {
    fmt.Println("Reprovado")
}` },
        { tipo: 'texto', html: `<p>Go tem <strong>um único laço: o <code>for</code></strong>. Não existe <code>while</code>! O <code>for</code> faz os dois papéis:</p>` },
        { tipo: 'codigo', legenda: 'Go', codigo: `// for clássico (como em JavaScript, sem parênteses)
for i := 0; i < 3; i++ {
    fmt.Println("i =", i)
}

// for como "while"
n := 1
for n < 100 {
    n = n * 2
}
fmt.Println(n)` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `i = 0
i = 1
i = 2
128` },
        { tipo: 'texto', html: `<p>Um <strong>slice</strong> é a lista do Go (parecido com o array do JavaScript), mas todos os itens têm o <strong>mesmo tipo</strong>. Para adicionar, usamos <code>append</code>. Para percorrer, <code>for ... range</code>, que entrega o índice e o valor.</p>
<p>Um <strong>map</strong> guarda pares chave → valor (como um objeto JavaScript usado de dicionário).</p>` },
        { tipo: 'codigo', legenda: 'Go', codigo: `frutas := []string{"maçã", "banana"}
frutas = append(frutas, "uva")
for i, f := range frutas {
    fmt.Println(i, f)
}
fmt.Println(len(frutas))

estoque := map[string]int{"caneta": 10, "caderno": 3}
estoque["borracha"] = 7
fmt.Println(estoque["caneta"])` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `0 maçã
1 banana
2 uva
3
10` },
        { tipo: 'atencao', html: '<code>append</code> <strong>devolve</strong> um novo slice; é preciso guardar o resultado: <code>frutas = append(frutas, "uva")</code>. Escrever só <code>append(frutas, "uva")</code> nem compila. Se você não precisa do índice no <code>range</code>, use <code>_</code> (sublinhado) para descartá-lo: <code>for _, f := range frutas</code>.' },
        { tipo: 'texto', html: `<p>Funções em Go declaram o tipo dos parâmetros e do retorno, e podem <strong>retornar vários valores</strong>. Isso é usado no jeito Go de tratar erros: em vez de <code>try/catch</code>, a função devolve o resultado <strong>e</strong> um erro. Se deu certo, o erro é <code>nil</code> (o "nada" do Go, parecido com <code>null</code>).</p>` },
        { tipo: 'codigo', legenda: 'Go', codigo: `package main

import (
    "errors"
    "fmt"
)

func dividir(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("divisão por zero")
    }
    return a / b, nil
}

func main() {
    resultado, err := dividir(10, 0)
    if err != nil {
        fmt.Println("Erro:", err)
        return
    }
    fmt.Println(resultado)
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Erro: divisão por zero` },
        { tipo: 'codigo', codigo: `// Em JavaScript o mais comum seria lançar uma exceção:
function dividir(a, b) {
  if (b === 0) throw new Error("divisão por zero");
  return a / b;
}
try {
  console.log(dividir(10, 0));
} catch (e) {
  console.log("Erro:", e.message);
}`, executavel: true },
        { tipo: 'check', pergunta: 'Em Go, como se escreve um laço que repete enquanto x < 10?', opcoes: ['while x < 10 { }', 'for x < 10 { }', 'loop x < 10 { }'], correta: 1, explicacao: 'Go não tem while: o for com só a condição faz esse papel.' },
        { tipo: 'trabalho', html: 'Em código Go profissional você vai ver <code>if err != nil</code> o tempo todo. Pode parecer repetitivo, mas obriga o dev a pensar no que fazer quando algo dá errado (o banco caiu, o arquivo não existe), e isso torna os servidores mais confiáveis.' }
      ]
    },
    {
      id: 'go-3',
      titulo: 'Structs, métodos, goroutines e channels',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Go <strong>não tem classes</strong>. No lugar, usa <strong>structs</strong> (estruturas que agrupam campos, como um molde de objeto) e <strong>métodos</strong> ligados a elas. Se você estudou POO, pense numa classe só com atributos, e os métodos declarados do lado de fora.</p>` },
        { tipo: 'codigo', legenda: 'Go', codigo: `type Conta struct {
    Titular string
    Saldo   float64
}

// método: o (c *Conta) antes do nome diz "este método é da Conta"
func (c *Conta) Depositar(valor float64) {
    c.Saldo += valor
}

func main() {
    conta := Conta{Titular: "Ana", Saldo: 100}
    conta.Depositar(50)
    fmt.Println(conta.Titular, conta.Saldo)
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Ana 150` },
        { tipo: 'dica', html: 'O <code>*</code> em <code>(c *Conta)</code> indica um <strong>ponteiro</strong>: o método recebe o endereço da conta original e pode alterá-la. Sem o <code>*</code>, ele receberia uma cópia e o depósito se perderia. Outra regra: campos e funções com <strong>letra maiúscula</strong> são públicos (visíveis fora do pacote); minúscula, privados.' },
        { tipo: 'codigo', codigo: `// O equivalente em JavaScript com classe:
class Conta {
  constructor(titular, saldo) {
    this.titular = titular;
    this.saldo = saldo;
  }
  depositar(valor) { this.saldo += valor; }
}
const conta = new Conta("Ana", 100);
conta.depositar(50);
console.log(conta.titular, conta.saldo);`, executavel: true },
        { tipo: 'check', pergunta: 'O que Go usa no lugar de classes?', opcoes: ['Structs com métodos', 'Protótipos', 'Módulos herdados'], correta: 0, explicacao: 'Go agrupa dados em structs e associa métodos a elas. Não existe class nem herança tradicional.' },
        { tipo: 'texto', html: `<p>O grande trunfo do Go é a <strong>concorrência</strong>: fazer várias tarefas ao mesmo tempo. Uma <strong>goroutine</strong> é uma tarefa leve que roda em paralelo — basta colocar <code>go</code> antes da chamada da função. Dá para ter milhares delas sem pesar o computador.</p>
<p>Para as goroutines conversarem, usamos <strong>channels</strong> (canais): um "tubo" por onde uma goroutine envia um valor e outra recebe. O operador é a setinha <code>&lt;-</code>.</p>` },
        { tipo: 'codigo', legenda: 'Go', codigo: `func buscarPreco(produto string, canal chan string) {
    // imagine aqui uma consulta demorada a outro sistema
    canal <- produto + ": R$ 10"   // envia para o canal
}

func main() {
    canal := make(chan string)
    go buscarPreco("café", canal)   // roda em paralelo
    go buscarPreco("leite", canal)

    fmt.Println(<-canal)   // espera e recebe a 1ª resposta
    fmt.Println(<-canal)   // espera e recebe a 2ª resposta
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `leite: R$ 10
café: R$ 10
(a ordem pode variar: quem terminar primeiro chega primeiro)` },
        { tipo: 'atencao', html: 'Se o <code>main</code> terminar, o programa acaba — mesmo com goroutines ainda trabalhando. Por isso precisamos esperar por elas (recebendo do channel, como acima, ou usando <code>sync.WaitGroup</code>). Esquecer disso faz o programa "não imprimir nada" sem dar erro.' },
        { tipo: 'texto', html: `<p><strong>Onde Go é usado:</strong></p>
<ul>
<li><strong>Back-end e APIs</strong> rápidas que atendem muitos usuários ao mesmo tempo.</li>
<li><strong>Nuvem e infraestrutura</strong>: o <strong>Docker</strong> (que empacota aplicações em contêineres) e o <strong>Kubernetes</strong> (que gerencia milhares de contêineres) foram escritos em Go.</li>
<li><strong>Ferramentas de linha de comando</strong>: o programa compilado é um único arquivo, fácil de distribuir.</li>
</ul>` },
        { tipo: 'check', pergunta: 'Como se inicia uma goroutine?', opcoes: ['async minhaFuncao()', 'go minhaFuncao()', 'thread minhaFuncao()'], correta: 1, explicacao: 'Basta a palavra go antes da chamada. async é do JavaScript e thread não é palavra-chave do Go.' },
        { tipo: 'trabalho', html: 'Vagas de Go costumam ser de back-end, plataforma e DevOps (cultura que une desenvolvimento e operação de servidores). Como Docker e Kubernetes são feitos em Go, quem trabalha com infraestrutura acaba lendo e escrevendo Go com frequência.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Qual empresa criou a linguagem Go?', opcoes: ['Microsoft', 'Apple', 'Google', 'Mozilla'], correta: 2, explicacao: 'Go foi criada no Google em 2009. A Microsoft criou C#, a Apple criou Swift e a Mozilla patrocinou Rust.', dificuldade: 1 },
    { pergunta: 'Por qual função um programa Go começa a rodar?', opcoes: ['start()', 'main()', 'init.go', 'run()'], correta: 1, explicacao: 'A execução começa em func main() do package main. As outras não são o ponto de entrada.', dificuldade: 1 },
    { pergunta: 'Qual a função para imprimir uma linha na tela em Go?', opcoes: ['console.log', 'print_line', 'fmt.Println', 'echo'], correta: 2, explicacao: 'fmt.Println, do pacote fmt. console.log é do JavaScript e echo do Bash.', dificuldade: 1 },
    { pergunta: 'Qual a diferença entre <code>:=</code> e <code>=</code> em Go?', opcoes: [':= cria uma variável nova; = muda o valor de uma existente', 'São iguais', ':= compara valores', '= só funciona com textos'], correta: 0, explicacao: ':= declara e atribui (deduzindo o tipo); = atribui a uma variável já declarada. Comparar é com ==.', dificuldade: 1 },
    { pergunta: 'Quantos tipos de laço Go possui?', opcoes: ['Três: for, while e do-while', 'Dois: for e while', 'Um: só o for', 'Nenhum, usa recursão'], correta: 2, explicacao: 'Go tem apenas o for, que também faz o papel do while (for condição { }).', dificuldade: 1 },
    { pergunta: 'O que acontece se você declarar uma variável e nunca usá-la em Go?', opcoes: ['Nada', 'Um aviso amarelo, mas compila', 'Erro de compilação', 'A variável é apagada automaticamente'], correta: 2, explicacao: 'Go trata variável local não usada como erro de compilação, para manter o código limpo.', dificuldade: 2 },
    { pergunta: 'Como adicionar "uva" ao slice <code>frutas</code>?', opcoes: ['frutas.push("uva")', 'frutas = append(frutas, "uva")', 'append(frutas, "uva")', 'frutas.add("uva")'], correta: 1, explicacao: 'append devolve um novo slice e o resultado precisa ser guardado. push é de JavaScript e add não existe para slices; chamar append sem guardar não compila.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre>total := 0\nfor i := 1; i &lt;= 4; i++ {\n    total += i\n}\nfmt.Println(total)</pre>', opcoes: ['4', '10', '15', '0'], correta: 1, explicacao: 'Soma 1 + 2 + 3 + 4 = 10. O laço para quando i passa de 4.', dificuldade: 2 },
    { pergunta: 'Qual tipo representa uma coleção de pares chave-valor em Go?', opcoes: ['slice', 'struct', 'map', 'channel'], correta: 2, explicacao: 'map guarda chave → valor. slice é uma lista, struct agrupa campos fixos e channel serve para comunicação entre goroutines.', dificuldade: 1 },
    { pergunta: 'Em <code>resultado, err := abrir("x.txt")</code>, como se verifica que deu erro?', opcoes: ['if err == nil', 'if err != nil', 'try { } catch { }', 'if resultado == false'], correta: 1, explicacao: 'O padrão é if err != nil: se o erro NÃO é nil, algo deu errado. err == nil significa sucesso; try/catch não existe em Go.', dificuldade: 2 },
    { pergunta: 'O que significa uma função com assinatura <code>func f() (int, error)</code>?', opcoes: ['Ela recebe um int e um error', 'Ela retorna dois valores: um int e um error', 'Ela pode retornar int OU error, nunca os dois', 'Ela não compila'], correta: 1, explicacao: 'Os tipos entre parênteses depois dos parâmetros são os retornos. Go permite múltiplos retornos e sempre devolve os dois.', dificuldade: 2 },
    { pergunta: 'O que Go usa no lugar de classes?', opcoes: ['Interfaces apenas', 'Structs com métodos', 'Funções anônimas', 'Prototypes'], correta: 1, explicacao: 'Dados ficam em structs e métodos são associados a elas. Interfaces existem, mas descrevem comportamentos, não guardam dados.', dificuldade: 2 },
    { pergunta: 'Num struct, por que o campo <code>Nome</code> começa com letra maiúscula?', opcoes: ['É só estilo, não muda nada', 'Para ficar visível (público) fora do pacote', 'Porque é obrigatório em todos os campos', 'Para virar uma constante'], correta: 1, explicacao: 'Em Go, nomes com inicial maiúscula são exportados (públicos); minúscula é privado ao pacote. Não é obrigatório nem cria constante.', dificuldade: 3 },
    { pergunta: 'O que faz <code>go processar(pedido)</code>?', opcoes: ['Compila a função processar', 'Executa processar em uma goroutine, em paralelo', 'Pula para a linha da função', 'Executa processar duas vezes'], correta: 1, explicacao: 'A palavra go inicia uma goroutine: a função roda concorrentemente e o código seguinte continua sem esperar.', dificuldade: 2 },
    { pergunta: 'Em <code>valor := &lt;-canal</code>, o que acontece?', opcoes: ['Envia valor para o canal', 'Fecha o canal', 'Espera e recebe um valor do canal', 'Compara valor com canal'], correta: 2, explicacao: 'Com a seta à esquerda do canal (&lt;-canal), a operação é de recebimento e espera até chegar algo. Enviar seria canal &lt;- valor.', dificuldade: 3 },
    { pergunta: 'Qual destas ferramentas famosas foi escrita em Go?', opcoes: ['Docker', 'Photoshop', 'Microsoft Word', 'Excel'], correta: 0, explicacao: 'Docker (e Kubernetes) foram escritos em Go. Os outros programas são feitos principalmente em C/C++.', dificuldade: 3 }
  ],
  desafios: [],
  praticas: [
    {
      id: 'go-p1',
      titulo: 'Olá, Go!',
      enunciado: '<p>Complete o programa mínimo em Go que imprime uma mensagem.</p>',
      legenda: 'Go',
      codigo: 'package [[0]]\n\nimport "[[1]]"\n\n[[2]] main() {\n    fmt.[[3]]("Olá, Go!")\n}',
      respostas: [['main'], ['fmt'], ['func'], ['Println']],
      explicacao: 'O executável fica no package main, o pacote fmt cuida da impressão, funções são declaradas com func e fmt.Println imprime uma linha.'
    },
    {
      id: 'go-p2',
      titulo: 'Somando um slice',
      enunciado: '<p>Complete para criar a variável <code>total</code> com tipo deduzido e somar os números do slice, ignorando o índice.</p>',
      legenda: 'Go',
      codigo: 'numeros := []int{3, 5, 7}\ntotal [[0]] 0\nfor [[1]], n := [[2]] numeros {\n    total += n\n}\nfmt.Println(total)',
      respostas: [[':='], ['_'], ['range']],
      explicacao: ':= cria a variável, range percorre o slice entregando índice e valor, e o _ descarta o índice que não vamos usar.'
    },
    {
      id: 'go-p3',
      titulo: 'Tratando o erro',
      enunciado: '<p>Complete a função que pode falhar e o tratamento do erro na chamada.</p>',
      legenda: 'Go',
      codigo: 'func sacar(saldo, valor float64) (float64, [[0]]) {\n    if valor > saldo {\n        return 0, errors.New("saldo insuficiente")\n    }\n    return saldo - valor, [[1]]\n}\n\nnovo, err := sacar(50, 80)\nif err [[2]] nil {\n    fmt.Println("Erro:", err)\n}',
      respostas: [['error'], ['nil'], ['!=']],
      explicacao: 'A função retorna (valor, error); em caso de sucesso o erro é nil; e quem chama confere se err != nil.'
    }
  ],
  flashcards: [
    { frente: 'Go (Golang)', verso: 'Linguagem compilada, simples e rápida, criada no Google em 2009.' },
    { frente: 'package main + func main()', verso: 'Pacote que vira executável e função por onde o programa começa.' },
    { frente: ':= x var', verso: 'x := 10 declara com tipo deduzido (só em funções); var x int = 10 é a forma completa.' },
    { frente: 'for em Go', verso: 'Único laço da linguagem. for condição { } faz o papel do while.' },
    { frente: 'Slice', verso: 'Lista de itens do mesmo tipo: []string{"a"}. Cresce com x = append(x, item).' },
    { frente: 'Map', verso: 'Dicionário chave → valor: map[string]int{"caneta": 10}.' },
    { frente: 'if err != nil', verso: 'Padrão de tratamento de erro: a função retorna (resultado, error) e quem chama confere o erro.' },
    { frente: 'Struct', verso: 'Agrupa campos (como um molde de objeto). Go usa structs + métodos no lugar de classes.' },
    { frente: 'Goroutine', verso: 'Tarefa leve que roda em paralelo, iniciada com a palavra go antes da chamada.' },
    { frente: 'Channel', verso: 'Canal para goroutines trocarem valores: canal <- v envia, <-canal recebe.' }
  ]
});
