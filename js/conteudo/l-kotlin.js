registrarDisciplina({
  id: 'kotlin',
  nome: 'Kotlin',
  semestre: 5,
  nivel: 2,
  icone: '🤖',
  eletiva: true,
  linguagem: 'Kotlin',
  resumo: 'A linguagem oficial do Android: roda na JVM como o Java, mas é mais curta, mais segura contra o temido erro de "nulo" e cheia de atalhos modernos.',
  aulas: [
    {
      id: 'kotlin-1',
      titulo: 'Olá, Kotlin: val, var e templates',
      minutos: 11,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Kotlin</strong> foi criado pela JetBrains (a empresa do IntelliJ, um editor de código muito usado) e, desde 2019, é a <strong>linguagem preferida do Google para Android</strong>. Hoje, a maioria dos apps Android novos é escrita em Kotlin.</p>
<p>O segredo: Kotlin <strong>compila para bytecode e roda na JVM</strong>, exatamente como o Java. Por isso um projeto pode misturar arquivos Java e Kotlin, e o Kotlin usa todas as bibliotecas do Java. É como um "Java repaginado": faz o mesmo com bem menos código.</p>` },
        { tipo: 'codigo', legenda: 'Kotlin', codigo: `fun main() {
    println("Olá, mundo!")
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá, mundo!` },
        { tipo: 'texto', html: `<p>Compare com o Java da disciplina anterior: aqui não precisa de classe em volta, nem de <code>public static void</code>, nem de <code>System.out</code>, nem de ponto e vírgula!</p>
<ul><li><code>fun</code> — declara uma função (como <code>function</code> no JS).</li>
<li><code>main()</code> — o ponto de partida do programa.</li>
<li><code>println</code> — mostra e pula linha. <code>print</code> mostra sem pular.</li></ul>` },
        { tipo: 'texto', html: `<p>Variáveis em Kotlin usam duas palavras:</p>
<ul><li><code>val</code> (de <em>value</em>, "valor") — <strong>não pode ser reatribuída</strong>. É o <code>const</code> do JavaScript.</li>
<li><code>var</code> (de <em>variable</em>, "variável") — pode mudar. É o <code>let</code> do JavaScript.</li></ul>
<p>Kotlin tem <strong>tipagem estática</strong> (como Java), mas com <strong>inferência de tipo</strong>: você não precisa escrever o tipo quando ele é óbvio pelo valor. Quando quiser escrever, o tipo vem <strong>depois</strong> do nome: <code>val idade: Int = 20</code>.</p>` },
        { tipo: 'codigo', legenda: 'Kotlin', codigo: `fun main() {
    val nome = "Ana"          // o Kotlin deduz: String
    var pontos = 10           // Int
    val altura: Double = 1.68 // tipo escrito explicitamente

    pontos = pontos + 5       // ok: var pode mudar
    // nome = "Bia"           // ERRO: val não pode ser reatribuída
    // pontos = "muitos"      // ERRO: pontos é Int

    println("Jogadora: $nome")
    println("Pontos: $pontos")
    println("Letras no nome: \${nome.length}")
    println("Pontos em dobro: \${pontos * 2}")
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Jogadora: Ana
Pontos: 15
Letras no nome: 3
Pontos em dobro: 30` },
        { tipo: 'texto', html: `<p>Isso é o <strong>template de string</strong>: dentro das aspas, <code>$nome</code> coloca o valor da variável. Para uma <strong>expressão</strong> (conta, propriedade, chamada), use chaves: <code>\${pontos * 2}</code>.</p>` },
        { tipo: 'codigo', codigo: `// Em JavaScript, a mesma ideia usa crases:
const nome = "Ana";
let pontos = 15;
console.log(\`Jogadora: \${nome}\`);
console.log(\`Pontos em dobro: \${pontos * 2}\`);`, executavel: true },
        { tipo: 'atencao', html: `<code>"$nome.length"</code> NÃO mostra o tamanho: o Kotlin pega só <code>$nome</code> e imprime "Ana.length". Para propriedades e contas, use sempre chaves: <code>"\${nome.length}"</code>.` },
        { tipo: 'dica', html: `Regra de ouro dos devs Kotlin: <strong>comece sempre com <code>val</code></strong>. Só troque para <code>var</code> se o valor realmente precisar mudar. Menos coisas mudando = menos bugs (falhas no programa).` },
        { tipo: 'check', pergunta: 'Qual declaração Kotlin cria um valor que NÃO pode ser reatribuído?', opcoes: ['var cidade = "Natal"', 'val cidade = "Natal"', 'let cidade = "Natal"', 'const var cidade = "Natal"'], correta: 1, explicacao: 'val cria uma referência que não pode ser reatribuída (como const no JS). var pode mudar; let é do JavaScript; e "const var" não existe.' },
        { tipo: 'trabalho', html: `Em equipes Android, é comum encontrar apps antigos em Java sendo <strong>migrados aos poucos</strong> para Kotlin: arquivo por arquivo, com os dois convivendo no mesmo projeto. Saber ler os dois é um diferencial em entrevistas para vagas mobile (de aplicativos de celular).` }
      ]
    },
    {
      id: 'kotlin-2',
      titulo: 'Null safety, when, ranges e listas',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>O erro mais comum em Java é o <strong>NullPointerException</strong>: tentar usar algo que está vazio (<code>null</code>). É como tentar abrir uma gaveta que não existe. O Kotlin resolve isso com a <strong>null safety</strong> ("segurança contra nulos"): por padrão, <strong>nenhuma variável pode ser null</strong>.</p>
<p>Se você quer permitir null, coloca um <code>?</code> no tipo: <code>String?</code> significa "um texto OU nada".</p>` },
        { tipo: 'codigo', legenda: 'Kotlin', codigo: `var nome: String = "Ana"
// nome = null             // ERRO de compilação: String não aceita null

var apelido: String? = null   // String? aceita null

// println(apelido.length)    // ERRO: o compilador obriga você a tratar o null
println(apelido?.length)       // ?.  "se não for null, acesse; senão, dê null"
println(apelido?.length ?: 0)  // ?:  "se der null, use este valor padrão"

apelido = "Aninha"
println(apelido?.length ?: 0)` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `null
0
6` },
        { tipo: 'texto', html: `<p>Resumo dos operadores:</p>
<table><tr><th>Operador</th><th>Nome</th><th>O que faz</th></tr>
<tr><td><code>?</code></td><td>tipo anulável</td><td><code>String?</code> permite guardar null</td></tr>
<tr><td><code>?.</code></td><td>chamada segura</td><td>só acessa se não for null; senão devolve null</td></tr>
<tr><td><code>?:</code></td><td>operador Elvis</td><td>valor padrão quando a esquerda é null (o nome vem do topete do Elvis Presley: olhe <code>?:</code> de lado!)</td></tr>
<tr><td><code>!!</code></td><td>afirmação de não nulo</td><td>"confia em mim, não é null" — se for, lança NullPointerException</td></tr></table>` },
        { tipo: 'atencao', html: `Evite o <code>!!</code>. Ele desliga a proteção do Kotlin e traz de volta o NullPointerException. Em revisão de código, muitos times pedem para trocar <code>!!</code> por <code>?.</code> com <code>?:</code>.` },
        { tipo: 'texto', html: `<p>O <code>when</code> é o "switch turbinado" do Kotlin. Ele aceita valores, listas de valores e <strong>faixas</strong>, não precisa de <code>break</code> e pode <strong>devolver um valor</strong>. Já os <strong>ranges</strong> (faixas) se escrevem com dois pontos:</p>
<ul><li><code>1..5</code> — de 1 a 5, <strong>incluindo</strong> o 5.</li>
<li><code>1 until 5</code> — de 1 a 4 (o 5 fica de fora).</li>
<li><code>5 downTo 1</code> — contagem regressiva.</li>
<li><code>1..10 step 3</code> — de 3 em 3: 1, 4, 7, 10.</li></ul>` },
        { tipo: 'codigo', legenda: 'Kotlin', codigo: `val nota = 8
val conceito = when (nota) {
    10 -> "Perfeito"
    in 7..9 -> "Aprovado"
    in 5..6 -> "Recuperação"
    else -> "Reprovado"
}
println(conceito)

for (i in 1..3) print("$i ")
println()
for (i in 5 downTo 1 step 2) print("$i ")
println()` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Aprovado
1 2 3
5 3 1 ` },
        { tipo: 'texto', html: `<p>Kotlin separa listas em dois tipos:</p>
<ul><li><code>listOf(...)</code> — lista <strong>imutável</strong> (só leitura): não dá para adicionar nem remover.</li>
<li><code>mutableListOf(...)</code> — lista <strong>mutável</strong>: tem <code>add</code>, <code>remove</code> etc.</li></ul>` },
        { tipo: 'codigo', legenda: 'Kotlin', codigo: `val cores = listOf("azul", "verde")
// cores.add("rosa")         // ERRO: listOf é só leitura

val compras = mutableListOf("arroz")
compras.add("feijão")        // ok, mesmo sendo val!
compras.add("café")
println(compras)
println("Itens: \${compras.size}, primeiro: \${compras[0]}")` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `[arroz, feijão, café]
Itens: 3, primeiro: arroz` },
        { tipo: 'check', pergunta: 'Se <code>val cidade: String? = null</code>, o que imprime <code>println(cidade?.length ?: -1)</code>?', opcoes: ['null', '0', '-1', 'Lança NullPointerException'], correta: 2, explicacao: 'cidade?.length dá null (pois cidade é null) e o Elvis ?: troca o null pelo valor padrão -1. Nada de exceção: ela só viria com !!.' },
        { tipo: 'trabalho', html: `Em apps reais, dados vindos da internet podem chegar faltando (o usuário não tem foto, o endereço veio vazio). Com <code>?.</code> e <code>?:</code>, o app mostra um valor padrão em vez de <strong>fechar sozinho</strong> (o famoso crash) na mão do cliente. O Google cita a null safety como um dos motivos de apps em Kotlin travarem menos.` }
      ]
    },
    {
      id: 'kotlin-3',
      titulo: 'Data class, extensões, lambdas e Android',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Lembra quanto código uma classe simples precisava em Java (atributos, construtor, getters...)? Em Kotlin, para classes que só guardam dados, existe a <strong>data class</strong>. Numa linha, ela ganha de brinde:</p>
<ul><li>construtor e propriedades;</li>
<li><code>toString()</code> legível (para imprimir bonito);</li>
<li><code>equals()</code> que compara o <strong>conteúdo</strong>;</li>
<li><code>copy()</code> para criar uma cópia alterando só alguns campos.</li></ul>` },
        { tipo: 'codigo', legenda: 'Kotlin', codigo: `data class Pessoa(val nome: String, val idade: Int)

fun main() {
    val ana = Pessoa("Ana", 20)
    val outraAna = Pessoa("Ana", 20)
    val anaMaisVelha = ana.copy(idade = 21)

    println(ana)
    println(ana == outraAna)     // compara o conteúdo
    println(anaMaisVelha)
    println(ana.nome)
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Pessoa(nome=Ana, idade=20)
true
Pessoa(nome=Ana, idade=21)
Ana` },
        { tipo: 'texto', html: `<p><strong>Funções de extensão</strong> permitem "ensinar um método novo" a uma classe que já existe — até a <code>String</code>, que você não escreveu! Você declara <code>fun Tipo.nomeDoMetodo()</code>, e dentro dela <code>this</code> é o objeto que chamou.</p>` },
        { tipo: 'codigo', legenda: 'Kotlin', codigo: `fun String.gritar(): String = this.uppercase() + "!"

fun Int.ehPar(): Boolean = this % 2 == 0

fun main() {
    println("olá".gritar())
    println(4.ehPar())
    println(7.ehPar())
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `OLÁ!
true
false` },
        { tipo: 'texto', html: `<p><strong>Lambdas</strong> são funções curtas passadas como valor — as arrow functions do JavaScript. Em Kotlin ficam entre chaves. Quando a lambda tem <strong>um único parâmetro</strong>, você pode chamá-lo de <code>it</code> ("isso") sem declarar.</p>` },
        { tipo: 'codigo', legenda: 'Kotlin', codigo: `val numeros = listOf(1, 2, 3, 4, 5, 6)

val pares = numeros.filter { it % 2 == 0 }
val dobros = numeros.map { it * 2 }
val soma = { a: Int, b: Int -> a + b }   // lambda guardada numa val

println(pares)
println(dobros)
println(soma(3, 4))` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `[2, 4, 6]
[2, 4, 6, 8, 10, 12]
7` },
        { tipo: 'codigo', codigo: `// O mesmo em JavaScript:
const numeros = [1, 2, 3, 4, 5, 6];
console.log(numeros.filter(n => n % 2 === 0));
console.log(numeros.map(n => n * 2));
const soma = (a, b) => a + b;
console.log(soma(3, 4));`, executavel: true },
        { tipo: 'texto', html: `<p>No <strong>Android</strong> moderno, as telas são construídas com o <strong>Jetpack Compose</strong>: em vez de desenhar a tela num arquivo separado, você escreve <strong>funções Kotlin</strong> marcadas com <code>@Composable</code> que descrevem o que aparece. A ideia é parecida com componentes do React: quando os dados mudam, a tela se redesenha sozinha.</p>` },
        { tipo: 'codigo', legenda: 'Kotlin', codigo: `@Composable
fun Saudacao(nome: String) {
    Column {
        Text(text = "Olá, $nome!")
        Button(onClick = { println("Clicou!") }) {
            Text("Toque aqui")
        }
    }
}` },
        { tipo: 'atencao', html: `Na data class, as propriedades do construtor precisam de <code>val</code> ou <code>var</code>: <code>data class Pessoa(nome: String)</code> não compila. E lembre que <code>it</code> só existe em lambdas com <strong>um</strong> parâmetro.` },
        { tipo: 'check', pergunta: 'O que imprime <code>println(listOf(1, 2, 3).map { it * 10 })</code>?', opcoes: ['[10, 20, 30]', '[1, 2, 3]', '60', '[11, 12, 13]'], correta: 0, explicacao: 'map aplica a lambda a cada item: it * 10 transforma 1, 2, 3 em 10, 20, 30, e o Kotlin imprime listas entre colchetes.' },
        { tipo: 'trabalho', html: `Onde Kotlin está: <strong>apps Android</strong> (bancos digitais, delivery, redes sociais), <strong>back-end</strong> com Spring Boot ou Ktor (servidores que antes seriam em Java) e até código compartilhado entre Android e iPhone com o <strong>Kotlin Multiplatform</strong>. Vaga de "Desenvolvedor Android" hoje praticamente exige Kotlin e Compose.` }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Por que Kotlin consegue usar bibliotecas Java e conviver com código Java no mesmo projeto?', opcoes: ['Porque Kotlin é só um apelido do Java', 'Porque Kotlin também compila para bytecode e roda na JVM', 'Porque Kotlin é convertido para JavaScript', 'Porque o Android traduz tudo para C#'], correta: 1, explicacao: 'Kotlin gera bytecode para a JVM, igual ao Java, então os dois conversam. É outra linguagem (não um apelido), e nem JavaScript nem C# entram nessa história.', dificuldade: 1 },
    { pergunta: 'Qual é a linguagem preferida pelo Google para criar apps Android hoje?', opcoes: ['Swift', 'C#', 'Kotlin', 'PHP'], correta: 2, explicacao: 'Desde 2019 o Google adota Kotlin como linguagem preferida do Android. Swift é para iPhone, C# é do .NET/Unity e PHP é da web.', dificuldade: 1 },
    { pergunta: 'Qual é o "Olá, mundo" correto em Kotlin?', opcoes: ['fun main() { println("Olá") }', 'public static void main() { println("Olá") }', 'function main() { console.log("Olá") }', 'def main(): print("Olá")'], correta: 0, explicacao: 'Em Kotlin, fun declara a função e println imprime. A segunda opção mistura Java, a terceira é JavaScript e a quarta é Python.', dificuldade: 1 },
    { pergunta: 'Qual a diferença entre <code>val</code> e <code>var</code>?', opcoes: ['val é para números e var para textos', 'Não há diferença', 'var não pode ser reatribuída e val pode', 'val não pode ser reatribuída e var pode'], correta: 3, explicacao: 'val é como const do JS (não reatribui) e var é como let (pode mudar). Nenhuma das duas está presa a um tipo específico de dado.', dificuldade: 1 },
    { pergunta: 'Em <code>val total = 42</code>, qual é o tipo de <code>total</code>?', opcoes: ['Não tem tipo, pois não foi escrito', 'Int, deduzido pelo compilador', 'String', 'Pode virar qualquer tipo depois'], correta: 1, explicacao: 'Kotlin tem tipagem estática com inferência: o compilador deduz Int pelo valor 42, e esse tipo não muda mais.', dificuldade: 1 },
    { pergunta: 'Com <code>val nome = "Ana"</code>, o que imprime <code>println("Oi, $nome! Seu nome tem \${nome.length} letras.")</code>?', opcoes: ['Oi, $nome! Seu nome tem \${nome.length} letras.', 'Oi, Ana! Seu nome tem 3 letras.', 'Oi, Ana! Seu nome tem Ana.length letras.', 'Erro de compilação'], correta: 1, explicacao: '$nome coloca o valor da variável, e \${nome.length} calcula a expressão entre chaves (3). Sem as chaves, sairia "Ana.length".', dificuldade: 2 },
    { pergunta: 'O que significa o tipo <code>String?</code>?', opcoes: ['Um texto que pode ser null', 'Uma pergunta para o usuário', 'Um texto que nunca muda', 'Uma lista de textos'], correta: 0, explicacao: 'O ? no tipo indica que a variável aceita null. Sem ele, o compilador impede guardar null. Não tem relação com perguntas, imutabilidade ou listas.', dificuldade: 1 },
    { pergunta: 'Se <code>val email: String? = null</code>, o que acontece em <code>println(email!!.length)</code>?', opcoes: ['Imprime 0', 'Imprime null', 'Lança NullPointerException ao executar', 'Imprime -1'], correta: 2, explicacao: 'O !! afirma que não é null; como é, o programa lança NullPointerException. Para evitar, use email?.length ?: 0.', dificuldade: 2 },
    { pergunta: 'Para que serve o operador Elvis <code>?:</code>?', opcoes: ['Para comparar dois textos', 'Para dar um valor padrão quando a expressão da esquerda for null', 'Para declarar uma variável anulável', 'Para criar um range'], correta: 1, explicacao: 'a ?: b devolve a se não for null; se for, devolve b. Quem declara tipo anulável é o ? no tipo, e ranges usam "..".', dificuldade: 2 },
    { pergunta: 'Quais números o laço <code>for (i in 1 until 4) print(i)</code> imprime?', opcoes: ['1234', '0123', '234', '123'], correta: 3, explicacao: 'until exclui o limite final: vai de 1 a 3. Para incluir o 4, seria 1..4.', dificuldade: 2 },
    { pergunta: 'O que fica em <code>r</code>?<pre>val n = 15\nval r = when {\n    n % 15 == 0 -&gt; "FizzBuzz"\n    n % 3 == 0 -&gt; "Fizz"\n    n % 5 == 0 -&gt; "Buzz"\n    else -&gt; n.toString()\n}</pre>', opcoes: ['"Fizz"', '"Buzz"', '"FizzBuzz"', '"15"'], correta: 2, explicacao: 'O when para no PRIMEIRO ramo verdadeiro. 15 % 15 == 0 já é verdade, então r = "FizzBuzz" e os outros ramos nem são testados (e não precisa de break).', dificuldade: 3 },
    { pergunta: 'Sobre <code>val itens = mutableListOf("a")</code>, qual afirmação está correta?', opcoes: ['itens.add("b") funciona, mas itens = mutableListOf() dá erro', 'itens.add("b") dá erro, porque é val', 'Nada pode ser feito com itens', 'itens.add("b") e itens = mutableListOf() funcionam'], correta: 0, explicacao: 'val impede REATRIBUIR a variável a outra lista, mas o conteúdo de uma lista mutável pode mudar com add. Com listOf, aí sim o add não existiria.', dificuldade: 3 },
    { pergunta: 'O que a data class gera automaticamente?', opcoes: ['Uma tela de Android', 'Uma tabela no banco de dados', 'Apenas um construtor vazio', 'toString legível, equals que compara conteúdo e copy, entre outros'], correta: 3, explicacao: 'data class ganha de brinde toString, equals/hashCode, copy e mais. Ela não cria telas nem tabelas, e o construtor tem as propriedades declaradas.', dificuldade: 2 },
    { pergunta: 'O que imprime?<pre>data class Ponto(val x: Int, val y: Int)\nval p = Ponto(1, 2)\nprintln(p.copy(y = 5))</pre>', opcoes: ['Ponto(x=1, y=2)', 'Ponto(x=1, y=5)', 'Ponto(x=5, y=2)', 'Erro, pois y é val'], correta: 1, explicacao: 'copy cria um NOVO objeto igual ao original, trocando só o que foi pedido (y = 5). O original não é alterado, por isso val não atrapalha.', dificuldade: 3 },
    { pergunta: 'Dada <code>fun String.dobrar() = this + this</code>, o que imprime <code>println("ab".dobrar())</code>?', opcoes: ['ab', 'Erro: String não tem o método dobrar', 'abab', 'ab ab'], correta: 2, explicacao: 'É uma função de extensão: ela adiciona dobrar() à String. Dentro dela, this é "ab", e this + this junta os textos: "abab".', dificuldade: 2 },
    { pergunta: 'No Jetpack Compose, o que a anotação <code>@Composable</code> indica?', opcoes: ['Que a função descreve um pedaço da interface (tela) do app', 'Que a função roda no servidor', 'Que a classe é uma data class', 'Que a variável pode ser null'], correta: 0, explicacao: 'Funções @Composable descrevem elementos da tela, que se redesenham quando os dados mudam. Não têm relação com servidor, data class ou null.', dificuldade: 2 }
  ],
  praticas: [
    {
      id: 'kotlin-p1',
      titulo: 'Primeiro programa em Kotlin',
      enunciado: '<p>Complete: declare a função principal, crie o nome como um valor que <strong>não pode ser reatribuído</strong> e use o template de string para mostrar o nome.</p>',
      legenda: 'Kotlin',
      codigo: '[[0]] main() {\n    [[1]] nome = "Ana"\n    println("Olá, [[2]]nome!")\n}',
      respostas: [['fun'], ['val'], ['$']],
      explicacao: 'fun declara funções, val cria um valor que não pode ser reatribuído e $nome coloca o valor da variável dentro do texto.'
    },
    {
      id: 'kotlin-p2',
      titulo: 'Protegendo contra null',
      enunciado: '<p>Complete: o apelido pode ser <strong>nulo</strong>; acesse o tamanho com <strong>chamada segura</strong> e use <strong>0 como padrão</strong> se for nulo.</p>',
      legenda: 'Kotlin',
      codigo: 'var apelido: String[[0]] = null\nval tamanho = apelido[[1]]length [[2]] 0\nprintln(tamanho)',
      respostas: [['?'], ['?.'], ['?:']],
      explicacao: 'String? permite null; ?. só acessa length se não for null; e o Elvis ?: troca o null por 0. O programa imprime 0.'
    },
    {
      id: 'kotlin-p3',
      titulo: 'Conceito com when e data class',
      enunciado: '<p>Complete: crie uma classe só de dados para o aluno e, com o "switch do Kotlin", dê o conceito usando a faixa de 7 a 9 (incluindo os dois) e um caso para todo o resto.</p>',
      legenda: 'Kotlin',
      codigo: '[[0]] class Aluno(val nome: String, val nota: Int)\n\nval aluno = Aluno("Bia", 8)\nval conceito = [[1]] (aluno.nota) {\n    10 -> "Perfeito"\n    in 7[[2]]9 -> "Aprovado"\n    [[3]] -> "Estude mais"\n}',
      respostas: [['data'], ['when'], ['..'], ['else']],
      explicacao: 'data class cria a classe de dados; when escolhe o ramo; 7..9 é a faixa de 7 a 9 incluindo os dois; e else cobre todos os outros casos.'
    }
  ],
  desafios: [],
  flashcards: [
    { frente: 'Kotlin e a JVM', verso: 'Kotlin compila para bytecode e roda na JVM, como Java. Os dois convivem no mesmo projeto e usam as mesmas bibliotecas.' },
    { frente: 'val x var', verso: 'val não pode ser reatribuída (como const no JS); var pode mudar (como let). Prefira val.' },
    { frente: 'Template de string', verso: '"$nome" coloca o valor da variável; "\${expressão}" calcula algo, como "\${nome.length}".' },
    { frente: 'Tipo anulável (String?)', verso: 'O ? no tipo permite guardar null. Sem ele, o compilador proíbe null.' },
    { frente: '?. e ?:', verso: '?. (chamada segura) só acessa se não for null. ?: (Elvis) dá um valor padrão quando for null.' },
    { frente: '!!', verso: 'Afirma que o valor não é null. Se for, lança NullPointerException. Evite.' },
    { frente: 'when', verso: 'O "switch turbinado": aceita valores, faixas (in 1..5) e else, não precisa de break e pode devolver um valor.' },
    { frente: 'Ranges', verso: '1..5 inclui o 5; 1 until 5 vai até 4; 5 downTo 1 conta para trás; step muda o passo.' },
    { frente: 'listOf x mutableListOf', verso: 'listOf: lista só de leitura. mutableListOf: permite add, remove etc.' },
    { frente: 'data class, extensões e Compose', verso: 'data class gera toString, equals e copy. Extensão: fun String.novo() adiciona métodos. Compose: telas Android com funções @Composable.' }
  ]
});
