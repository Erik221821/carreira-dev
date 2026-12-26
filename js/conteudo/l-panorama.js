registrarDisciplina({
  id: 'panorama',
  nome: 'Panorama das Linguagens',
  semestre: 1,
  nivel: 1,
  eletiva: true,
  linguagem: 'Várias',
  icone: '🌐',
  resumo: 'Um mapa das linguagens de programação: por que existem tantas, como elas se diferenciam (paradigma, tipagem, compilação) e onde cada uma é usada — para você escolher com segurança e entender que a lógica vale para todas.',
  aulas: [
    {
      id: 'panorama-1',
      titulo: 'Por que existem tantas linguagens?',
      minutos: 11,
      conteudo: [
        { tipo: 'texto', html: `<p>Uma <strong>linguagem de programação</strong> é um jeito combinado de escrever instruções para o computador. O processador, lá no fundo, só entende <strong>código de máquina</strong>: sequências de números (zeros e uns). Ninguém quer escrever isso à mão. Por isso foram criadas linguagens mais parecidas com a escrita humana, que depois são <strong>traduzidas</strong> para a máquina.</p>
<p>Existem centenas de linguagens. Só as mais usadas no mercado passam de 30. Por quê?</p>` },
        { tipo: 'texto', html: `<p>Pense em <strong>ferramentas de uma oficina</strong>. Martelo, chave de fenda e serrote não competem entre si: cada um é melhor para um trabalho. Com linguagens é igual:</p>
<ul>
<li><strong>Problemas diferentes</strong>: controlar o freio de um carro exige velocidade e previsibilidade; montar um site exige rodar no navegador; analisar dados exige bibliotecas de estatística.</li>
<li><strong>Época diferente</strong>: COBOL (1959) nasceu para os computadores de banco da época; Rust (2010) nasceu para resolver problemas de segurança de memória que C deixava abertos.</li>
<li><strong>Gosto e filosofia</strong>: algumas priorizam ser fáceis de ler (Python), outras priorizam desempenho máximo (C++), outras priorizam segurança (Rust).</li>
<li><strong>Empresas</strong>: Google criou Go, Apple criou Swift, Microsoft criou C#, JetBrains criou Kotlin — cada uma para resolver seus próprios problemas.</li>
</ul>` },
        { tipo: 'check', pergunta: 'Qual é o principal motivo de existirem tantas linguagens?', opcoes: ['Os programadores não conseguem combinar uma só', 'Cada uma foi pensada para resolver melhor um tipo de problema', 'Linguagens antigas param de funcionar e precisam ser trocadas'], correta: 1, explicacao: 'Como ferramentas numa oficina, cada linguagem tem pontos fortes para certos problemas. Linguagens antigas como COBOL continuam funcionando até hoje.' },
        { tipo: 'texto', html: `<p><strong>Como o código vira algo que o computador executa?</strong> Existem três caminhos principais:</p>
<table>
<tr><th>Modelo</th><th>Como funciona</th><th>Analogia</th><th>Exemplos</th></tr>
<tr><td><strong>Compilada</strong></td><td>Um programa chamado <strong>compilador</strong> traduz todo o código para código de máquina <em>antes</em> de rodar, gerando um executável (como um <code>.exe</code>).</td><td>Traduzir um livro inteiro e imprimir a versão traduzida.</td><td>C, C++, Go, Rust, Swift</td></tr>
<tr><td><strong>Interpretada</strong></td><td>Um programa chamado <strong>interpretador</strong> lê o código e executa linha a linha, na hora.</td><td>Um intérprete traduzindo uma palestra ao vivo.</td><td>Python, Ruby, PHP, Bash</td></tr>
<tr><td><strong>Bytecode + máquina virtual</strong></td><td>O código é compilado para um formato intermediário (<strong>bytecode</strong>), que roda numa <strong>máquina virtual</strong> (um programa que simula um computador padrão).</td><td>Traduzir para "esperanto", que um tradutor local entende em qualquer país.</td><td>Java (JVM), Kotlin, Scala, C# (.NET)</td></tr>
</table>` },
        { tipo: 'texto', html: `<p>A vantagem da máquina virtual é a portabilidade: o mesmo bytecode Java roda em Windows, Linux e Mac, desde que exista uma <strong>JVM</strong> (<em>Java Virtual Machine</em>, máquina virtual Java) instalada. O lema do Java era <em>"escreva uma vez, rode em qualquer lugar"</em>.</p>
<p>Na prática a fronteira é borrada: o JavaScript, que parece interpretado, é <strong>compilado na hora</strong> pelos navegadores modernos, uma técnica chamada <strong>JIT</strong> (<em>just-in-time</em>, "bem na hora"). Python também gera um bytecode interno. Então pense nesses modelos como tendências, não como caixinhas rígidas.</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: String.raw`# C: compila primeiro, depois executa
gcc ola.c -o ola
./ola

# Python: o interpretador lê e executa direto
python ola.py

# Java: compila para bytecode (.class) e a JVM executa
javac Ola.java
java Ola` },
        { tipo: 'dica', html: 'Regra de bolso: <strong>compilada</strong> costuma ser mais rápida para executar; <strong>interpretada</strong> costuma ser mais rápida para escrever e testar. Bytecode fica no meio do caminho.' },
        { tipo: 'check', pergunta: 'O Java compila o código para um formato intermediário que roda na JVM. Como chamamos esse formato?', opcoes: ['Bytecode', 'Código-fonte', 'Pseudocódigo'], correta: 0, explicacao: 'Bytecode é o formato intermediário que a máquina virtual (JVM) executa. Código-fonte é o que você escreve; pseudocódigo é rascunho em português.' },
        { tipo: 'atencao', html: 'Erro comum: achar que "linguagem interpretada" é "linguagem de brinquedo". Python e JavaScript movem empresas gigantes. Desempenho é só um dos critérios; produtividade, bibliotecas e comunidade pesam muito.' },
        { tipo: 'texto', html: `<p>Outra ideia importante: <strong>alto nível x baixo nível</strong>. Linguagens de <strong>baixo nível</strong> (Assembly, C) ficam perto do hardware: você controla memória e detalhes da máquina. Linguagens de <strong>alto nível</strong> (Python, JavaScript) escondem esses detalhes e deixam você pensar no problema. Quanto mais alto o nível, mais fácil; quanto mais baixo, mais controle.</p>` },
        { tipo: 'trabalho', html: 'Numa empresa, é normal um mesmo sistema usar várias linguagens: o site em JavaScript/TypeScript, o servidor em Java ou Go, os relatórios em SQL, scripts de automação em Python ou Bash. Ninguém espera que você saiba todas — espera que você aprenda rápido a que o time usa.' }
      ]
    },
    {
      id: 'panorama-2',
      titulo: 'Paradigmas e tipagem',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Paradigma</strong> é o <em>estilo de pensar</em> a solução. É como estilos de cozinha: você pode seguir a receita passo a passo, organizar a cozinha por estações, ou só descrever o prato que quer e deixar o chef decidir. Os quatro paradigmas mais citados:</p>` },
        { tipo: 'texto', html: `<table>
<tr><th>Paradigma</th><th>Ideia central</th><th>Exemplos</th></tr>
<tr><td><strong>Imperativo</strong> (e procedural)</td><td>Dizer <em>como</em> fazer, passo a passo, mudando variáveis. "Procedural" é o imperativo organizado em funções (procedimentos).</td><td>C, Pascal, COBOL, Assembly</td></tr>
<tr><td><strong>Orientado a objetos (POO)</strong></td><td>Organizar o programa em <strong>objetos</strong> que juntam dados e comportamentos (ex.: um objeto <code>Conta</code> com saldo e o método <code>depositar</code>).</td><td>Java, C#, C++, Python, Ruby</td></tr>
<tr><td><strong>Funcional</strong></td><td>Montar o programa combinando <strong>funções</strong> que recebem valores e devolvem novos valores, evitando alterar dados já existentes.</td><td>Haskell, Elixir, Clojure, F#, Scala</td></tr>
<tr><td><strong>Declarativo</strong></td><td>Dizer <em>o que</em> você quer, não como obter. O sistema decide o caminho.</td><td>SQL, HTML, Prolog</td></tr>
</table>` },
        { tipo: 'codigo', legenda: 'SQL', codigo: `-- Declarativo: diz O QUE quer, não como procurar
SELECT nome FROM alunos WHERE nota >= 7;` },
        { tipo: 'codigo', executavel: true, codigo: `// Imperativo: diz COMO fazer, passo a passo
const notas = [5, 8, 9, 6];
const aprovadas = [];
for (let i = 0; i < notas.length; i++) {
  if (notas[i] >= 7) aprovadas.push(notas[i]);
}
console.log(aprovadas);

// Funcional: combina funções, sem alterar a lista original
console.log(notas.filter((n) => n >= 7));` },
        { tipo: 'dica', html: 'A maioria das linguagens modernas é <strong>multiparadigma</strong>: JavaScript, Python, Kotlin e C# permitem misturar estilos imperativo, orientado a objetos e funcional no mesmo programa.' },
        { tipo: 'check', pergunta: 'O comando SQL <code>SELECT nome FROM alunos WHERE nota >= 7</code> descreve o resultado desejado sem dizer como buscar. Isso é um exemplo de qual paradigma?', opcoes: ['Imperativo', 'Orientado a objetos', 'Declarativo'], correta: 2, explicacao: 'Declarativo: você declara O QUE quer e o banco de dados decide COMO buscar.' },
        { tipo: 'texto', html: `<p>Agora, <strong>tipagem</strong>: como a linguagem trata os <strong>tipos</strong> de dados (número, texto, verdadeiro/falso...). Há duas perguntas independentes:</p>
<p><strong>1. Quando os tipos são conferidos?</strong></p>
<ul>
<li><strong>Estática</strong>: o tipo de cada variável é conhecido <em>antes</em> de rodar (na compilação). Se você tenta guardar texto numa variável de número, o erro aparece antes de executar. Ex.: Java, C, C#, Go, Rust, TypeScript.</li>
<li><strong>Dinâmica</strong>: o tipo é descoberto <em>durante</em> a execução; a mesma variável pode guardar um número e depois um texto. Ex.: Python, JavaScript, Ruby, PHP.</li>
</ul>` },
        { tipo: 'texto', html: `<p><strong>2. A linguagem aceita misturar tipos sozinha?</strong></p>
<ul>
<li><strong>Forte</strong>: não converte tipos "por conta própria" em operações estranhas. Em Python, <code>"5" + 3</code> dá erro.</li>
<li><strong>Fraca</strong>: converte automaticamente (isso se chama <strong>coerção</strong>). Em JavaScript, <code>"5" + 3</code> vira <code>"53"</code>.</li>
</ul>
<p>Combinações possíveis: Python é <strong>dinâmica e forte</strong>; JavaScript é <strong>dinâmica e fraca</strong>; Java é <strong>estática e forte</strong>; C é <strong>estática e relativamente fraca</strong> (converte números e ponteiros com facilidade).</p>` },
        { tipo: 'codigo', executavel: true, codigo: `// JavaScript tem tipagem fraca: converte sozinho
console.log("5" + 3);   // "53" (juntou como texto)
console.log("5" * 3);   // 15 (converteu para número)
console.log(typeof ("5" + 3));` },
        { tipo: 'codigo', legenda: 'Python', codigo: `# Python tem tipagem forte: não mistura sozinho
print("5" + 3)        # TypeError: can only concatenate str (not "int") to str
print(int("5") + 3)   # 8  (você converte explicitamente)` },
        { tipo: 'atencao', html: 'Não confunda os eixos! <strong>Estática/dinâmica</strong> é sobre <em>quando</em> o tipo é conferido. <strong>Forte/fraca</strong> é sobre <em>quanto</em> a linguagem converte tipos sozinha. Python é dinâmica, mas forte.' },
        { tipo: 'check', pergunta: 'Em Python, a mesma variável pode guardar um número e depois um texto, mas <code>"5" + 3</code> dá erro. Python é:', opcoes: ['Estática e fraca', 'Dinâmica e forte', 'Estática e forte'], correta: 1, explicacao: 'Dinâmica porque o tipo é decidido na execução (a variável pode mudar de tipo); forte porque não mistura texto e número sozinha.' },
        { tipo: 'trabalho', html: 'Por que tantas empresas trocaram JavaScript por <strong>TypeScript</strong>? Porque a tipagem estática pega erros antes de o sistema ir para o ar. Em projetos grandes, com muita gente mexendo, isso economiza horas de caça a bugs (defeitos no código).' }
      ]
    },
    {
      id: 'panorama-3',
      titulo: 'Onde cada linguagem é usada e como escolher a primeira',
      minutos: 11,
      conteudo: [
        { tipo: 'texto', html: `<p>Cada área do mercado tem suas linguagens "da casa". Este mapa ajuda a entender vagas de emprego:</p>
<table>
<tr><th>Área</th><th>Linguagens mais comuns</th></tr>
<tr><td><strong>Web – front-end</strong> (a parte que aparece no navegador)</td><td>JavaScript, TypeScript (com HTML e CSS)</td></tr>
<tr><td><strong>Web – back-end</strong> (o servidor, regras e dados)</td><td>Java, C#, Python, PHP, Go, Node.js (JavaScript), Ruby, Kotlin</td></tr>
<tr><td><strong>Mobile</strong></td><td>Kotlin (Android), Swift (iPhone), Dart/Flutter e JavaScript/React Native (os dois ao mesmo tempo)</td></tr>
<tr><td><strong>Dados e Inteligência Artificial</strong></td><td>Python, SQL, R, Julia</td></tr>
<tr><td><strong>Jogos</strong></td><td>C++ (Unreal Engine), C# (Unity), Lua (scripts e mods), GDScript (Godot)</td></tr>
<tr><td><strong>Sistemas embarcados</strong> (computadores dentro de aparelhos: micro-ondas, carros, máquinas)</td><td>C, C++, Rust, Assembly</td></tr>
<tr><td><strong>Bancos e governo</strong></td><td>Java, COBOL (sistemas antigos que ainda rodam), C#, SQL</td></tr>
<tr><td><strong>Grandes empresas (sistemas corporativos)</strong></td><td>Java, C#, SQL, Python</td></tr>
<tr><td><strong>Infraestrutura e nuvem</strong></td><td>Go, Python, Bash, Rust</td></tr>
</table>` },
        { tipo: 'check', pergunta: 'Você quer criar um aplicativo nativo para iPhone. Qual linguagem é a escolha oficial da Apple hoje?', opcoes: ['Kotlin', 'Swift', 'PHP'], correta: 1, explicacao: 'Swift é a linguagem oficial da Apple desde 2014. Kotlin é a preferida do Android; PHP é usada em servidores web.' },
        { tipo: 'trabalho', html: 'No Brasil, as vagas mais numerosas para iniciantes costumam pedir <strong>JavaScript/TypeScript</strong>, <strong>Java</strong>, <strong>C#</strong>, <strong>Python</strong> e <strong>PHP</strong>, quase sempre com <strong>SQL</strong> junto. Bancos e seguradoras ainda contratam gente para manter sistemas em COBOL — e pagam bem, porque poucos sabem.' },
        { tipo: 'texto', html: `<p><strong>Como escolher a primeira linguagem?</strong> Responda três perguntas:</p>
<ol>
<li><strong>O que eu quero construir?</strong> Sites → JavaScript. Dados/IA → Python. Apps Android → Kotlin. Jogos → C# (Unity).</li>
<li><strong>O que minha faculdade usa?</strong> Muitas começam com C, Python ou Java. Estudar a mesma linguagem ajuda nas provas.</li>
<li><strong>Tem material e comunidade?</strong> Linguagens populares têm mais tutoriais, respostas prontas e vagas.</li>
</ol>
<p>Se não souber o que quer, <strong>JavaScript</strong> ou <strong>Python</strong> são ótimas portas de entrada: sintaxe amigável, resultado rápido e muito mercado.</p>` },
        { tipo: 'texto', html: `<p>A notícia boa: <strong>a lógica vale para todas</strong>. Variáveis, condições, repetições, funções e listas existem em praticamente qualquer linguagem. Muda a <strong>sintaxe</strong> (o jeito de escrever), não a ideia. Veja o mesmo "contar de 1 a 3":</p>` },
        { tipo: 'codigo', executavel: true, codigo: `// JavaScript
for (let i = 1; i <= 3; i++) {
  console.log(i);
}` },
        { tipo: 'codigo', legenda: 'Python', codigo: `# Python
for i in range(1, 4):
    print(i)` },
        { tipo: 'codigo', legenda: 'C', codigo: String.raw`// C
for (int i = 1; i <= 3; i++) {
    printf("%d\n", i);
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `1
2
3` },
        { tipo: 'dica', html: 'Aprender a segunda linguagem leva uma fração do tempo da primeira. A terceira, menos ainda. Quem domina lógica troca de linguagem como quem troca de carro: só precisa achar onde fica cada botão.' },
        { tipo: 'atencao', html: 'Erro comum de iniciante: pular de linguagem em linguagem toda semana ("qual é a melhor?"). Escolha uma, vá até construir projetos pequenos e só depois explore outras. Profundidade primeiro, variedade depois.' },
        { tipo: 'check', pergunta: 'Quem já sabe usar <code>if</code>, <code>for</code> e funções em JavaScript e vai aprender Python precisa principalmente aprender...', opcoes: ['A lógica de programação do zero', 'A nova sintaxe e as bibliotecas da linguagem', 'Matemática avançada'], correta: 1, explicacao: 'A lógica é a mesma; o que muda é a sintaxe (o jeito de escrever) e o ecossistema de bibliotecas.' }
      ]
    },
    {
      id: 'panorama-4',
      titulo: 'Fichas de 30 linguagens e o "Olá, mundo"',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Aqui estão as <strong>fichas</strong> de 30 linguagens que você vai ouvir falar na faculdade e no mercado. Não precisa decorar: use como mapa e volte aqui quando aparecer um nome novo. Os anos são aproximados (primeira versão pública).</p>` },
        { tipo: 'texto', html: `<table>
<tr><th>Linguagem</th><th>Ano</th><th>Paradigma principal</th><th>Onde é usada</th></tr>
<tr><td>JavaScript</td><td>1995</td><td>Multiparadigma, tipagem dinâmica</td><td>Navegadores, front-end, back-end (Node.js)</td></tr>
<tr><td>TypeScript</td><td>2012</td><td>JavaScript com tipagem estática</td><td>Front-end e back-end de projetos grandes</td></tr>
<tr><td>Python</td><td>1991</td><td>Multiparadigma, fácil de ler</td><td>Dados, IA, automação, back-end, ensino</td></tr>
<tr><td>Java</td><td>1995</td><td>Orientada a objetos, roda na JVM</td><td>Bancos, sistemas corporativos, Android antigo</td></tr>
<tr><td>C</td><td>1972</td><td>Imperativa/procedural, baixo nível</td><td>Sistemas operacionais, embarcados, drivers</td></tr>
<tr><td>C++</td><td>1985</td><td>Multiparadigma, alta performance</td><td>Jogos (Unreal), motores gráficos, finanças</td></tr>
<tr><td>C#</td><td>2000</td><td>Orientada a objetos, plataforma .NET</td><td>Sistemas corporativos, jogos (Unity), web</td></tr>
<tr><td>PHP</td><td>1995</td><td>Imperativa e orientada a objetos</td><td>Sites e back-end (WordPress, Laravel)</td></tr>
<tr><td>Go</td><td>2009</td><td>Imperativa, simples, concorrente</td><td>Nuvem, microsserviços, ferramentas (Docker)</td></tr>
<tr><td>Rust</td><td>2010</td><td>Multiparadigma, segura com a memória</td><td>Sistemas, navegadores, embarcados, ferramentas</td></tr>
<tr><td>Kotlin</td><td>2011</td><td>OO e funcional, roda na JVM</td><td>Android, back-end</td></tr>
<tr><td>Swift</td><td>2014</td><td>OO e funcional</td><td>Apps de iPhone, iPad e Mac</td></tr>
<tr><td>Dart</td><td>2011</td><td>Orientada a objetos</td><td>Apps multiplataforma com Flutter</td></tr>
<tr><td>Ruby</td><td>1995</td><td>Orientada a objetos</td><td>Back-end web (Ruby on Rails)</td></tr>
<tr><td>SQL</td><td>1974</td><td>Declarativa</td><td>Consultar e alterar bancos de dados</td></tr>
<tr><td>Bash</td><td>1989</td><td>Linguagem de script (comandos)</td><td>Automação no terminal Linux, servidores</td></tr>
<tr><td>R</td><td>1993</td><td>Funcional/estatística</td><td>Estatística, pesquisa acadêmica, gráficos</td></tr>
<tr><td>Lua</td><td>1993</td><td>Script leve, embutível</td><td>Scripts de jogos (Roblox), configurações — criada no Brasil, na PUC-Rio!</td></tr>
<tr><td>Scala</td><td>2004</td><td>OO e funcional, roda na JVM</td><td>Big data (Apache Spark), back-end</td></tr>
<tr><td>Elixir</td><td>2012</td><td>Funcional, concorrente</td><td>Sistemas de tempo real, chats — criada pelo brasileiro José Valim</td></tr>
<tr><td>Haskell</td><td>1990</td><td>Funcional pura</td><td>Pesquisa, finanças, compiladores, ensino</td></tr>
<tr><td>Perl</td><td>1987</td><td>Script, processamento de texto</td><td>Scripts antigos de servidor, bioinformática</td></tr>
<tr><td>COBOL</td><td>1959</td><td>Imperativa, voltada a negócios</td><td>Bancos, seguradoras, governo (mainframes)</td></tr>
<tr><td>Assembly</td><td>~1949</td><td>Baixo nível (instruções do processador)</td><td>Drivers, embarcados, partes críticas de desempenho</td></tr>
<tr><td>MATLAB</td><td>1984</td><td>Computação numérica (matrizes)</td><td>Engenharia, simulações, processamento de sinais</td></tr>
<tr><td>Julia</td><td>2012</td><td>Multiparadigma, científica</td><td>Computação científica de alto desempenho</td></tr>
<tr><td>Objective-C</td><td>1984</td><td>Orientada a objetos (C + mensagens)</td><td>Apps Apple antigos (antes do Swift)</td></tr>
<tr><td>Visual Basic</td><td>1991</td><td>Imperativa/eventos</td><td>Sistemas Windows antigos, macros do Excel (VBA)</td></tr>
<tr><td>Clojure</td><td>2007</td><td>Funcional (família Lisp), roda na JVM</td><td>Back-end, processamento de dados</td></tr>
<tr><td>F#</td><td>2005</td><td>Funcional, plataforma .NET</td><td>Finanças, análise de dados no ecossistema Microsoft</td></tr>
</table>` },
        { tipo: 'dica', html: 'Repare nas <strong>famílias</strong>: Java, Kotlin, Scala e Clojure rodam na mesma JVM; C# e F# rodam no .NET; C, C++, C#, Java e JavaScript têm sintaxe parecida (chaves <code>{ }</code> e ponto e vírgula), herança do C.' },
        { tipo: 'check', pergunta: 'Qual destas linguagens foi criada no Brasil?', opcoes: ['Go', 'Lua', 'Swift'], correta: 1, explicacao: 'Lua foi criada em 1993 na PUC-Rio e é muito usada em jogos (Roblox, mods). Go é do Google e Swift é da Apple.' },
        { tipo: 'texto', html: `<p><strong>"Olá, mundo"</strong> (em inglês, <em>Hello, world</em>) é a tradição de todo programador: o primeiro programa em uma linguagem nova só mostra essa frase na tela. Compare:</p>` },
        { tipo: 'codigo', executavel: true, codigo: `// JavaScript
console.log("Olá, mundo");` },
        { tipo: 'codigo', legenda: 'Python', codigo: `print("Olá, mundo")` },
        { tipo: 'codigo', legenda: 'C', codigo: String.raw`#include <stdio.h>

int main(void) {
    printf("Olá, mundo\n");
    return 0;
}` },
        { tipo: 'codigo', legenda: 'Java', codigo: `public class Ola {
    public static void main(String[] args) {
        System.out.println("Olá, mundo");
    }
}` },
        { tipo: 'codigo', legenda: 'Outras linguagens', codigo: String.raw`// C#
Console.WriteLine("Olá, mundo");

// Go
package main
import "fmt"
func main() { fmt.Println("Olá, mundo") }

// Rust
fn main() { println!("Olá, mundo"); }

// Kotlin
fun main() { println("Olá, mundo") }

// Swift
print("Olá, mundo")

// PHP
<?php echo "Olá, mundo"; ?>

# Ruby
puts "Olá, mundo"

# Bash
echo "Olá, mundo"

-- SQL
SELECT 'Olá, mundo';

-- Lua
print("Olá, mundo")` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá, mundo` },
        { tipo: 'atencao', html: 'Repare que o "Olá, mundo" em Java e C exige mais "cerimônia" (classe, <code>main</code>, <code>include</code>). Isso não torna a linguagem pior: essa estrutura ajuda em sistemas grandes. Só significa que o começo é um pouco mais verboso (com mais texto obrigatório).' },
        { tipo: 'check', pergunta: 'Em qual linguagem o "Olá, mundo" usa <code>System.out.println</code>?', opcoes: ['Java', 'Python', 'Ruby'], correta: 0, explicacao: 'Java usa System.out.println. Python usa print e Ruby usa puts.' },
        { tipo: 'trabalho', html: 'Em entrevistas de emprego é comum perguntarem "quais linguagens você conhece?". Uma boa resposta é honesta e mostra método: "Domino JavaScript, tenho noções de Python e SQL, e aprendo rápido porque a lógica é a mesma". Recrutadores valorizam mais a capacidade de aprender do que uma lista enorme.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'O que o processador entende diretamente, sem tradução?', opcoes: ['Python', 'Código de máquina', 'Pseudocódigo', 'HTML'], correta: 1, explicacao: 'O processador só executa código de máquina (instruções numéricas). Python, HTML e pseudocódigo precisam ser traduzidos ou interpretados antes — e pseudocódigo nem roda em computador.', dificuldade: 1 },
    { pergunta: 'Qual programa traduz TODO o código-fonte para código de máquina antes da execução, gerando um executável?', opcoes: ['Interpretador', 'Navegador', 'Compilador', 'Editor de texto'], correta: 2, explicacao: 'O compilador traduz tudo antes. O interpretador executa linha a linha na hora; navegador e editor não fazem essa tradução para executável.', dificuldade: 1 },
    { pergunta: 'Qual linguagem é tradicionalmente compilada para bytecode que roda na JVM?', opcoes: ['Java', 'C', 'Bash', 'SQL'], correta: 0, explicacao: 'Java gera bytecode (.class) executado pela JVM. C é compilada direto para código de máquina; Bash é interpretada pelo terminal; SQL é executada pelo banco de dados.', dificuldade: 1 },
    { pergunta: 'Qual é a principal vantagem de usar bytecode e máquina virtual?', opcoes: ['Dispensar variáveis', 'Deixar o código impossível de ter bugs', 'Eliminar a necessidade de testar', 'O mesmo programa roda em sistemas diferentes que tenham a máquina virtual'], correta: 3, explicacao: 'Portabilidade: o mesmo bytecode roda em Windows, Linux ou Mac com a máquina virtual instalada. Nenhuma tecnologia elimina bugs ou testes.', dificuldade: 2 },
    { pergunta: 'Qual paradigma organiza o programa em objetos que juntam dados e comportamentos?', opcoes: ['Declarativo', 'Orientado a objetos', 'Funcional', 'Assembly'], correta: 1, explicacao: 'Orientação a objetos junta dados (atributos) e comportamentos (métodos) em objetos. Assembly nem é paradigma, é uma linguagem de baixo nível.', dificuldade: 1 },
    { pergunta: 'SQL e HTML são exemplos de qual paradigma?', opcoes: ['Imperativo', 'Funcional', 'Declarativo', 'Orientado a objetos'], correta: 2, explicacao: 'Em ambos você descreve O QUE quer (o resultado da consulta, a estrutura da página), não o passo a passo de como obter.', dificuldade: 1 },
    { pergunta: 'Qual linguagem é conhecida como funcional pura?', opcoes: ['Haskell', 'COBOL', 'PHP', 'Visual Basic'], correta: 0, explicacao: 'Haskell é o exemplo clássico de linguagem funcional pura. COBOL e Visual Basic são imperativas; PHP é imperativa e orientada a objetos.', dificuldade: 2 },
    { pergunta: 'Em uma linguagem de tipagem ESTÁTICA, quando um erro de tipo (ex.: guardar texto numa variável de número) costuma ser descoberto?', opcoes: ['Só quando o usuário reclama', 'Nunca', 'Somente em produção', 'Antes de executar, na compilação'], correta: 3, explicacao: 'Na tipagem estática os tipos são conferidos antes da execução, então o compilador aponta o erro cedo. Na dinâmica, o erro só aparece ao executar aquela linha.', dificuldade: 2 },
    { pergunta: 'Em JavaScript, o que mostra <code>console.log("5" + 3)</code>?', opcoes: ['8', '"53" (o texto 53)', 'Um erro de tipo', 'undefined'], correta: 1, explicacao: 'JavaScript tem tipagem fraca: com um texto no meio, o + junta (concatena) e converte o 3 em texto, resultando em "53".', dificuldade: 2 },
    { pergunta: 'Python permite que uma variável guarde um número e depois um texto, mas <code>"5" + 3</code> gera erro. Como se classifica a tipagem de Python?', opcoes: ['Estática e fraca', 'Estática e forte', 'Dinâmica e forte', 'Dinâmica e fraca'], correta: 2, explicacao: 'Dinâmica: o tipo é definido durante a execução. Forte: não converte texto e número sozinha. JavaScript é que seria dinâmica e fraca.', dificuldade: 3 },
    { pergunta: 'O que é TypeScript?', opcoes: ['Uma versão antiga do Java', 'JavaScript com tipagem estática, que é convertido para JavaScript', 'Uma linguagem de banco de dados', 'Um sistema operacional'], correta: 1, explicacao: 'TypeScript (Microsoft, 2012) adiciona tipos estáticos ao JavaScript e é convertido (transpilado) para JavaScript comum. Não tem relação com Java, bancos ou sistemas operacionais.', dificuldade: 1 },
    { pergunta: 'Qual par combina corretamente plataforma mobile e linguagem oficial?', opcoes: ['Android → Swift', 'iPhone → Kotlin', 'Android → COBOL', 'Android → Kotlin'], correta: 3, explicacao: 'Kotlin é a linguagem recomendada pelo Google para Android. Swift é para iPhone; COBOL é de mainframes bancários.', dificuldade: 1 },
    { pergunta: 'Um banco precisa manter um sistema de mainframe dos anos 1970 que processa transações. Qual linguagem é mais provável nesse sistema?', opcoes: ['COBOL', 'Dart', 'TypeScript', 'Elixir'], correta: 0, explicacao: 'COBOL (1959) foi criado para negócios e ainda roda em mainframes de bancos e governos. Dart, TypeScript e Elixir são bem mais recentes.', dificuldade: 2 },
    { pergunta: 'O motor de jogos Unreal Engine usa principalmente qual linguagem?', opcoes: ['C#', 'Python', 'C++', 'PHP'], correta: 2, explicacao: 'Unreal usa C++. C# é a linguagem da Unity; Python e PHP não são usadas para o núcleo de motores de jogos.', dificuldade: 2 },
    { pergunta: 'Para controlar o software de um micro-ondas (sistema embarcado, com pouca memória), qual linguagem é a escolha mais tradicional?', opcoes: ['C', 'Ruby', 'R', 'SQL'], correta: 0, explicacao: 'C é rápida, gera programas pequenos e dá controle do hardware — por isso domina embarcados. Ruby e R precisam de interpretador pesado; SQL é para bancos de dados.', dificuldade: 2 },
    { pergunta: 'Qual afirmação sobre aprender uma segunda linguagem está correta?', opcoes: ['É preciso reaprender toda a lógica do zero', 'Conceitos como variáveis, condições, laços e funções se repetem; muda principalmente a sintaxe', 'Só é possível depois de 10 anos na primeira', 'Linguagens diferentes não têm nada em comum'], correta: 1, explicacao: 'A lógica é transferível. Por isso a segunda linguagem é aprendida muito mais rápido que a primeira.', dificuldade: 1 },
    { pergunta: 'Java, Kotlin, Scala e Clojure têm algo em comum. O quê?', opcoes: ['Todas são funcionais puras', 'Todas foram criadas pela Apple', 'Todas rodam na JVM (máquina virtual Java)', 'Todas são interpretadas pelo navegador'], correta: 2, explicacao: 'As quatro compilam para bytecode da JVM. Só Clojure é funcional (e não pura); nenhuma é da Apple; navegador roda JavaScript.', dificuldade: 3 },
    { pergunta: 'O que significa JIT (just-in-time) na execução de linguagens como JavaScript?', opcoes: ['O código é compilado durante a execução, "bem na hora", para rodar mais rápido', 'O programa só roda em horário comercial', 'O código nunca é traduzido', 'O programa é escrito em Assembly'], correta: 0, explicacao: 'Compiladores JIT traduzem trechos para código de máquina durante a execução. Por isso a divisão "compilada x interpretada" não é rígida.', dificuldade: 3 },
    { pergunta: 'Uma pessoa vai trabalhar com análise de dados e inteligência artificial. Qual combinação de linguagens é mais pedida nessa área?', opcoes: ['COBOL e Assembly', 'Swift e Objective-C', 'Python e SQL', 'Visual Basic e Perl'], correta: 2, explicacao: 'Python (bibliotecas como pandas e PyTorch) e SQL (para buscar dados) dominam dados e IA. As outras combinações são de nichos diferentes ou antigos.', dificuldade: 1 },
    { pergunta: 'Qual afirmação sobre "baixo nível" está correta?', opcoes: ['Linguagem de baixo nível é a de pior qualidade', 'Linguagens de baixo nível ficam perto do hardware e dão mais controle, exigindo cuidar de detalhes como memória', 'Python é a linguagem de mais baixo nível que existe', 'Baixo nível significa que só iniciantes usam'], correta: 1, explicacao: '"Nível" mede a distância do hardware, não a qualidade. Assembly e C são baixo nível (mais controle); Python é alto nível (mais abstração).', dificuldade: 3 }
  ],
  desafios: [],
  praticas: [
    {
      id: 'panorama-p1',
      titulo: 'Olá, mundo em Python',
      enunciado: '<p>Complete o programa em Python que mostra uma mensagem e depois define uma função que devolve o dobro de um número.</p>',
      legenda: 'Python',
      codigo: '[[0]]("Olá, mundo")\n\n[[1]] dobro(n):\n    [[2]] n * 2',
      respostas: [['print'], ['def'], ['return']],
      explicacao: 'Em Python, print() mostra na tela, def cria uma função e return devolve o resultado. Repare que não há chaves: os blocos são marcados pela indentação (o recuo).'
    },
    {
      id: 'panorama-p2',
      titulo: 'Olá, mundo em Java',
      enunciado: '<p>Complete o "Olá, mundo" em Java e a declaração de uma variável inteira.</p>',
      legenda: 'Java',
      codigo: 'public class Ola {\n    public static void [[0]](String[] args) {\n        [[1]] idade = 20;\n        System.out.[[2]]("Olá, mundo");\n    }\n}',
      respostas: [['main'], ['int'], ['println']],
      explicacao: 'O programa Java começa pelo método main. int declara um número inteiro (tipagem estática: o tipo vem escrito). System.out.println mostra uma linha na tela.'
    },
    {
      id: 'panorama-p3',
      titulo: 'Consulta declarativa em SQL',
      enunciado: '<p>Complete a consulta que busca o nome dos alunos com idade maior ou igual a 18.</p>',
      legenda: 'SQL',
      codigo: '[[0]] nome\n[[1]] alunos\n[[2]] idade >= 18;',
      respostas: [['SELECT', 'select'], ['FROM', 'from'], ['WHERE', 'where']],
      explicacao: 'SELECT escolhe as colunas, FROM indica a tabela e WHERE filtra as linhas. Você declara o que quer; o banco decide como buscar.'
    }
  ],
  flashcards: [
    { frente: 'Compilador', verso: 'Programa que traduz todo o código-fonte para código de máquina antes de executar (ex.: gcc para C).' },
    { frente: 'Interpretador', verso: 'Programa que lê e executa o código na hora, linha a linha (ex.: python).' },
    { frente: 'Bytecode', verso: 'Formato intermediário executado por uma máquina virtual (ex.: Java na JVM). Traz portabilidade.' },
    { frente: 'Paradigma', verso: 'Estilo de pensar a solução: imperativo, orientado a objetos, funcional, declarativo.' },
    { frente: 'Imperativo x Declarativo', verso: 'Imperativo diz COMO fazer, passo a passo. Declarativo diz O QUE quer (ex.: SQL).' },
    { frente: 'Tipagem estática x dinâmica', verso: 'Estática: tipos conferidos antes de rodar (Java, C). Dinâmica: tipos decididos durante a execução (Python, JS).' },
    { frente: 'Tipagem forte x fraca', verso: 'Forte: não mistura tipos sozinha (Python). Fraca: converte automaticamente, "5" + 3 = "53" (JavaScript).' },
    { frente: 'Linguagem multiparadigma', verso: 'Permite misturar estilos (imperativo, OO, funcional). Ex.: JavaScript, Python, Kotlin.' },
    { frente: 'Alto nível x baixo nível', verso: 'Alto nível esconde detalhes do hardware (Python). Baixo nível fica perto da máquina e dá mais controle (C, Assembly).' },
    { frente: 'Mobile nativo', verso: 'Android → Kotlin. iPhone → Swift. Os dois ao mesmo tempo → Flutter (Dart) ou React Native (JavaScript).' },
    { frente: 'Linguagens criadas por brasileiros', verso: 'Lua (PUC-Rio, 1993) e Elixir (José Valim, 2012).' },
    { frente: 'Olá, mundo', verso: 'Primeiro programa tradicional em uma linguagem nova: só mostra a frase na tela. Serve para testar se tudo está funcionando.' }
  ]
});
