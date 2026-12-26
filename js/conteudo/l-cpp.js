registrarDisciplina({
  id: 'cpp',
  nome: 'C++',
  semestre: 6,
  nivel: 3,
  eletiva: true,
  linguagem: 'C++',
  icone: '⚙️',
  resumo: 'O C com superpoderes: orientação a objetos, biblioteca padrão rica (STL) e desempenho máximo. É a linguagem de motores de jogos, sistemas de alta performance e competições de programação.',
  aulas: [
    {
      id: 'cpp-1',
      titulo: 'De C para C++: iostream, namespace e string',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>C++</strong> foi criada pelo dinamarquês Bjarne Stroustrup a partir de 1979 (primeira versão comercial em 1985). A ideia: pegar o C, rápido e próximo do hardware, e somar <strong>classes</strong> e outras ferramentas para organizar programas grandes. O nome é uma piada de programador: <code>++</code> é o operador "somar um", então C++ é "C mais um".</p>
<p>Quase todo código C compila em C++, mas o C++ moderno tem jeitos próprios — mais seguros e práticos — de fazer as coisas. A linguagem é atualizada a cada três anos (C++11, C++14, C++17, C++20, C++23...).</p>` },
        { tipo: 'codigo', legenda: 'C++', codigo: `#include <iostream>   // entrada e saída em C++ (substitui o stdio.h)
#include <string>

int main() {
    std::string nome;
    std::cout << "Qual é o seu nome? ";
    std::cin >> nome;
    std::cout << "Olá, " << nome << "!" << std::endl;
    return 0;
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Qual é o seu nome? Lia
Olá, Lia!` },
        { tipo: 'texto', html: `<p>O que mudou em relação ao C:</p>
<ul>
<li><code>std::cout</code> (<em>character output</em>, "saída de caracteres") mostra na tela; o operador <code>&lt;&lt;</code> "empurra" os valores para a saída. Não precisa de <code>%d</code> nem <code>%s</code>: o C++ descobre o tipo sozinho.</li>
<li><code>std::cin</code> (<em>character input</em>) lê do teclado; o <code>&gt;&gt;</code> "puxa" o valor para a variável. Sem <code>&amp;</code>!</li>
<li><code>std::endl</code> quebra a linha (você também pode usar <code>"\\n"</code>).</li>
<li><code>std::string</code> é um <strong>tipo de texto de verdade</strong>: dá para somar com <code>+</code>, comparar com <code>==</code> e perguntar o tamanho com <code>.size()</code>. Adeus <code>strcpy</code> e <code>strcmp</code>.</li>
</ul>` },
        { tipo: 'dica', html: 'Para lembrar a direção das setas: em <code>cout &lt;&lt; x</code>, o valor vai <strong>para</strong> a tela; em <code>cin &gt;&gt; x</code>, o valor vem do teclado <strong>para</strong> a variável. A seta aponta para onde o dado vai.' },
        { tipo: 'texto', html: `<p>E o <code>std::</code>? É o <strong>namespace</strong> (espaço de nomes) da biblioteca padrão. Namespace é como um <strong>sobrenome</strong>: evita confusão quando duas bibliotecas têm algo com o mesmo nome. <code>std::string</code> é "a string da família std".</p>
<p>Para não repetir <code>std::</code> o tempo todo, muitos exemplos usam <code>using namespace std;</code>:</p>` },
        { tipo: 'codigo', legenda: 'C++', codigo: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string a = "Carreira";
    string b = "Dev";
    string junto = a + " " + b;      // soma de strings
    cout << junto << " tem " << junto.size() << " caracteres\\n";
    if (b == "Dev") cout << "Comparação com == funciona!\\n";
    return 0;
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Carreira Dev tem 12 caracteres
Comparação com == funciona!` },
        { tipo: 'atencao', html: '<code>using namespace std;</code> é ótimo em exercícios e competições, mas <strong>evite em arquivos de cabeçalho</strong> (<code>.h</code>/<code>.hpp</code>) de projetos grandes: ele "despeja" todos os nomes da biblioteca no seu código e pode causar conflitos de nomes difíceis de achar. Outro detalhe: <code>cin &gt;&gt; nome</code> para no primeiro espaço; para ler uma linha inteira use <code>getline(cin, nome)</code>.' },
        { tipo: 'check', pergunta: 'Qual linha mostra o valor da variável <code>x</code> na tela em C++?', opcoes: ['cin >> x;', 'cout << x;', 'printf(x);'], correta: 1, explicacao: 'cout << x envia x para a saída. cin >> x LÊ um valor; printf precisa de um texto de formato como "%d".' },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `g++ -std=c++17 -Wall ola.cpp -o ola   # g++ é o compilador de C++ do GCC
./ola` },
        { tipo: 'trabalho', html: 'Arquivos C++ usam a extensão <code>.cpp</code> e são compilados com <strong>g++</strong>, <strong>clang++</strong> ou o compilador do Visual Studio (MSVC). Em empresas, projetos C++ grandes usam o <strong>CMake</strong>, uma ferramenta que organiza a compilação de centenas de arquivos.' }
      ]
    },
    {
      id: 'cpp-2',
      titulo: 'Classes, construtores, herança e referências',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Uma <strong>classe</strong> é um molde (como a planta de uma casa) e um <strong>objeto</strong> é algo construído a partir do molde (a casa de verdade). A classe junta <strong>atributos</strong> (dados) e <strong>métodos</strong> (funções que agem sobre esses dados).</p>
<p>Em C++, os membros podem ser <code>private</code> (só a própria classe acessa) ou <code>public</code> (qualquer um acessa). Esconder os dados e só permitir mexer por métodos se chama <strong>encapsulamento</strong>.</p>` },
        { tipo: 'codigo', legenda: 'C++', codigo: `#include <iostream>
#include <string>
using namespace std;

class Conta {
private:
    string titular;
    double saldo;

public:
    // construtor: roda automaticamente quando o objeto é criado
    Conta(string t, double inicial) : titular(t), saldo(inicial) {}

    void depositar(double valor) {
        if (valor > 0) saldo += valor;
    }

    double getSaldo() const { return saldo; }
};

int main() {
    Conta c("Ana", 100);
    c.depositar(50);
    cout << c.getSaldo() << "\\n";
    // c.saldo = 1000000;  // ERRO de compilação: saldo é private
    return 0;
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `150` },
        { tipo: 'texto', html: `<p>O <strong>construtor</strong> é um método especial com o <strong>mesmo nome da classe</strong> e sem tipo de retorno. Ele prepara o objeto no nascimento. O trecho <code>: titular(t), saldo(inicial)</code> é a <strong>lista de inicialização</strong>: preenche os atributos antes de o corpo do construtor rodar.</p>
<p>O <code>const</code> depois de <code>getSaldo()</code> promete que o método só lê, sem alterar o objeto.</p>` },
        { tipo: 'atencao', html: 'Erro clássico: esquecer o <strong>ponto e vírgula depois da chave que fecha a classe</strong> (<code>};</code>). Sem ele, o compilador mostra erros confusos em linhas bem abaixo. Em C++, <code>class</code> termina com <code>};</code>, diferente de funções.' },
        { tipo: 'texto', html: `<p><strong>Herança</strong>: uma classe pode herdar de outra e reaproveitar tudo dela, como um filho herda características dos pais. Com <code>virtual</code> e <code>override</code>, a classe filha pode <strong>reescrever</strong> um método — e o C++ chama a versão certa de acordo com o objeto real (isso é <strong>polimorfismo</strong>).</p>` },
        { tipo: 'codigo', legenda: 'C++', codigo: `class Animal {
public:
    virtual string som() const { return "..."; }
    virtual ~Animal() {}          // destrutor virtual: boa prática em classes-base
};

class Cachorro : public Animal {  // Cachorro herda de Animal
public:
    string som() const override { return "Au au"; }
};

class Gato : public Animal {
public:
    string som() const override { return "Miau"; }
};

void apresentar(const Animal& a) {   // recebe uma REFERÊNCIA
    cout << a.som() << "\\n";
}

int main() {
    Cachorro rex;
    Gato mia;
    apresentar(rex);
    apresentar(mia);
    return 0;
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Au au
Miau` },
        { tipo: 'check', pergunta: 'Na declaração <code>class Cachorro : public Animal</code>, o que está acontecendo?', opcoes: ['Animal está herdando de Cachorro', 'Cachorro está herdando de Animal', 'As duas classes estão sendo apagadas'], correta: 1, explicacao: 'A classe à esquerda dos dois-pontos (Cachorro) herda da classe à direita (Animal).' },
        { tipo: 'texto', html: `<p>Repare no <code>const Animal&amp; a</code>. O <code>&amp;</code> na declaração cria uma <strong>referência</strong>: um <strong>apelido</strong> para uma variável que já existe. Se a Maria tem o apelido "Mari", chamar "Mari" é chamar a mesma pessoa. Diferente do ponteiro do C, a referência não pode ser nula, não precisa de <code>*</code> para usar e não muda de alvo.</p>` },
        { tipo: 'codigo', legenda: 'C++', codigo: `void dobrar(int& n) {   // n é um apelido para a variável original
    n = n * 2;
}

int main() {
    int valor = 7;
    dobrar(valor);       // nada de &valor como no C
    cout << valor;       // 14
}` },
        { tipo: 'dica', html: 'Regra prática para parâmetros: objetos grandes (como <code>string</code> e <code>vector</code>) que você só vai <strong>ler</strong> → passe como <code>const Tipo&amp;</code> (evita copiar). Se a função precisa <strong>alterar</strong> → <code>Tipo&amp;</code>. Números simples → passe por valor mesmo.' },
        { tipo: 'trabalho', html: 'Em motores de jogos, quase tudo é uma classe: <code>Personagem</code>, <code>Arma</code>, <code>Inimigo</code>, com hierarquias de herança. Na <strong>Unreal Engine</strong>, por exemplo, seus personagens herdam de classes prontas como <code>ACharacter</code> e você reescreve métodos como o que roda a cada quadro do jogo.' }
      ]
    },
    {
      id: 'cpp-3',
      titulo: 'STL, smart pointers e onde C++ é usado',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>A <strong>STL</strong> (<em>Standard Template Library</em>, "biblioteca padrão de modelos") é a caixa de ferramentas do C++: estruturas de dados e algoritmos prontos, testados e muito rápidos. As peças mais usadas:</p>
<ul>
<li><code>vector</code>: lista que cresce sozinha (o "array do JavaScript" do C++).</li>
<li><code>map</code>: pares chave → valor, mantidos em ordem de chave (como um dicionário).</li>
<li><code>&lt;algorithm&gt;</code>: funções como <code>sort</code> (ordenar), <code>find</code> (procurar), <code>count</code> (contar), <code>reverse</code> (inverter).</li>
</ul>` },
        { tipo: 'codigo', legenda: 'C++', codigo: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> notas = {7, 4, 9, 6};
    notas.push_back(8);                 // adiciona no fim
    sort(notas.begin(), notas.end());   // ordena

    for (int n : notas) {               // "for each": para cada n em notas
        cout << n << " ";
    }
    cout << "\\nTotal de notas: " << notas.size() << "\\n";
    return 0;
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `4 6 7 8 9
Total de notas: 5` },
        { tipo: 'texto', html: `<p>O <code>&lt;int&gt;</code> em <code>vector&lt;int&gt;</code> diz o tipo dos itens. Isso é um <strong>template</strong> (modelo): o mesmo <code>vector</code> funciona para <code>int</code>, <code>string</code> ou qualquer classe sua. <code>begin()</code> e <code>end()</code> são <strong>iteradores</strong>: marcadores do início e do fim do contêiner, usados pelos algoritmos.</p>` },
        { tipo: 'codigo', legenda: 'C++', codigo: `#include <map>

map<string, int> estoque;
estoque["caneta"] = 30;
estoque["caderno"] = 12;
estoque["caneta"] -= 5;

for (const auto& [item, qtd] : estoque) {   // auto: o compilador deduz o tipo
    cout << item << ": " << qtd << "\\n";
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `caderno: 12
caneta: 25` },
        { tipo: 'check', pergunta: 'Qual contêiner da STL é uma lista que cresce sozinha, com <code>push_back</code>?', opcoes: ['map', 'vector', 'string'], correta: 1, explicacao: 'vector é o array dinâmico da STL; push_back adiciona no fim. map guarda pares chave → valor.' },
        { tipo: 'atencao', html: 'No <code>map</code>, só <strong>consultar</strong> com colchetes uma chave que não existe a <strong>cria</strong> com valor zero: <code>estoque["borracha"]</code> adiciona "borracha" com 0. Para apenas verificar, use <code>estoque.count("borracha")</code> ou <code>estoque.find(...)</code>.' },
        { tipo: 'texto', html: `<p><strong>Smart pointers (ponteiros inteligentes)</strong> — visão geral. Lembra do <code>malloc</code>/<code>free</code> do C e do risco de esquecer de liberar? Em C++ existe <code>new</code>/<code>delete</code>, com o mesmo risco. Os smart pointers resolvem isso: são ponteiros que <strong>liberam a memória sozinhos</strong> quando ninguém mais precisa dela.</p>
<ul>
<li><code>unique_ptr</code>: um único dono. Quando o dono sai de cena, a memória é liberada.</li>
<li><code>shared_ptr</code>: vários donos; conta quantos existem e libera quando o último sai.</li>
</ul>
<p>Essa ideia de "o objeto cuida dos próprios recursos e os libera ao ser destruído" tem nome: <strong>RAII</strong> (<em>Resource Acquisition Is Initialization</em>, algo como "pegar o recurso ao criar, devolver ao destruir").</p>` },
        { tipo: 'codigo', legenda: 'C++', codigo: `#include <memory>

void exemplo() {
    // jeito antigo, arriscado:
    Conta* c1 = new Conta("Ana", 100);
    delete c1;                       // se esquecer: vazamento de memória

    // jeito moderno:
    auto c2 = make_unique<Conta>("Bia", 200);
    c2->depositar(10);
}   // c2 é liberado automaticamente aqui` },
        { tipo: 'dica', html: 'Regra do C++ moderno: <strong>evite <code>new</code> e <code>delete</code> soltos</strong>. Prefira <code>vector</code>, <code>string</code> e <code>make_unique</code>. Assim você ganha a velocidade do C++ com muito menos chance de vazamento.' },
        { tipo: 'texto', html: `<p><strong>Onde o C++ é usado:</strong></p>
<ul>
<li><strong>Jogos</strong>: a Unreal Engine é escrita em C++ e seus jogos também; muitos jogos grandes e consoles usam C++.</li>
<li><strong>Motores e programas pesados</strong>: navegadores (Chrome, Firefox), Photoshop, softwares de edição de vídeo e de engenharia.</li>
<li><strong>Alta performance</strong>: sistemas de bolsa de valores, bancos de dados (MySQL, MongoDB), bibliotecas de IA (o núcleo do PyTorch e do TensorFlow).</li>
<li><strong>Competições de programação</strong> (Maratona de Programação, OBI, ICPC): C++ é a mais usada, pela velocidade e pela STL pronta.</li>
</ul>` },
        { tipo: 'check', pergunta: 'Qual o principal benefício de usar <code>unique_ptr</code> em vez de <code>new</code>/<code>delete</code>?', opcoes: ['A memória é liberada automaticamente, evitando vazamentos', 'O programa fica mais lento, porém mais bonito', 'Permite usar Python dentro do C++'], correta: 0, explicacao: 'Smart pointers liberam a memória sozinhos quando saem de cena (RAII), evitando o esquecimento do delete.' },
        { tipo: 'trabalho', html: 'Vagas de C++ costumam ser em <strong>estúdios de jogos</strong>, <strong>indústria</strong> (automação, automotivo, aeroespacial), <strong>mercado financeiro</strong> e <strong>empresas de software de alto desempenho</strong>. São vagas exigentes e bem pagas. Mesmo que você não trabalhe com C++, treinar em competições com ele melhora muito sua lógica e entrevistas técnicas.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Qual cabeçalho traz <code>cout</code> e <code>cin</code>?', opcoes: ['&lt;stdio.h&gt;', '&lt;iostream&gt;', '&lt;vector&gt;', '&lt;memory&gt;'], correta: 1, explicacao: 'iostream é a biblioteca de entrada/saída do C++. stdio.h é a do C (printf/scanf); vector e memory trazem contêineres e smart pointers.', dificuldade: 1 },
    { pergunta: 'O que significa o <code>std::</code> em <code>std::cout</code>?', opcoes: ['Que cout é uma variável global do programa', 'Que o código está em modo de depuração', 'Que cout pertence ao namespace std, da biblioteca padrão', 'Que cout é um ponteiro'], correta: 2, explicacao: 'std é o namespace (espaço de nomes) da biblioteca padrão. Funciona como um sobrenome que evita conflitos de nomes.', dificuldade: 1 },
    { pergunta: 'Qual linha lê um número do teclado para a variável <code>idade</code>?', opcoes: ['cin >> idade;', 'cout << idade;', 'cin << idade;', 'scan(idade);'], correta: 0, explicacao: 'cin >> idade: a seta aponta para a variável, que recebe o valor. cout << mostra; cin << é inválido; scan não existe.', dificuldade: 1 },
    { pergunta: 'O que este código imprime?<pre>string a = "Bom";\nstring b = "dia";\ncout &lt;&lt; a + " " + b &lt;&lt; " " &lt;&lt; b.size();</pre>', opcoes: ['Bom dia 3', 'Bomdia 3', 'Bom dia 7', 'Erro: não dá para somar strings'], correta: 0, explicacao: 'std::string aceita + para juntar textos: "Bom dia". Depois mostra um espaço e b.size(), que é 3.', dificuldade: 2 },
    { pergunta: 'O que é um construtor em C++?', opcoes: ['Uma função que apaga o objeto', 'Um método com o mesmo nome da classe, chamado automaticamente quando o objeto é criado', 'Um tipo de laço de repetição', 'Uma biblioteca da STL'], correta: 1, explicacao: 'O construtor prepara o objeto no momento da criação. Quem roda na destruição é o destrutor (~NomeDaClasse).', dificuldade: 1 },
    { pergunta: 'Um atributo declarado como <code>private</code> dentro de uma classe pode ser acessado...', opcoes: ['Por qualquer parte do programa', 'Somente pela função main', 'Somente pelos métodos da própria classe', 'Por nenhum código, nunca'], correta: 2, explicacao: 'private restringe o acesso à própria classe (encapsulamento). public liberaria para todos.', dificuldade: 1 },
    { pergunta: 'Qual erro clássico de sintaxe é comum ao declarar uma classe em C++?', opcoes: ['Usar chaves', 'Esquecer o ponto e vírgula após a chave que fecha a classe', 'Escrever public em minúsculas', 'Colocar métodos dentro da classe'], correta: 1, explicacao: 'A declaração de classe termina com }; e o ponto e vírgula é obrigatório. Chaves, public minúsculo e métodos dentro da classe estão corretos.', dificuldade: 2 },
    { pergunta: 'Em <code>class Moto : public Veiculo</code>, qual afirmação é correta?', opcoes: ['Veiculo herda de Moto', 'Moto e Veiculo são a mesma classe', 'Moto herda os membros de Veiculo', 'Moto não pode ter métodos próprios'], correta: 2, explicacao: 'A classe da esquerda (Moto) herda da classe da direita (Veiculo) e pode adicionar ou reescrever métodos.', dificuldade: 1 },
    { pergunta: 'O que este código imprime?<pre>class A { public: virtual string f() const { return "A"; } };\nclass B : public A { public: string f() const override { return "B"; } };\n\nvoid mostra(const A&amp; x) { cout &lt;&lt; x.f(); }\n\nint main() { B obj; mostra(obj); }</pre>', opcoes: ['A', 'AB', 'Erro de compilação', 'B'], correta: 3, explicacao: 'f é virtual e B a reescreve com override. Mesmo recebendo uma referência para A, o C++ chama a versão do objeto real (B). Isso é polimorfismo.', dificuldade: 3 },
    { pergunta: 'O que este código imprime?<pre>void soma10(int&amp; n) { n += 10; }\n\nint main() {\n    int x = 5;\n    soma10(x);\n    cout &lt;&lt; x;\n}</pre>', opcoes: ['5', '10', '15', 'O endereço de x'], correta: 2, explicacao: 'int& n é uma referência: um apelido para x. Somar 10 em n altera o próprio x, que vira 15.', dificuldade: 2 },
    { pergunta: 'Qual a diferença entre referência (C++) e ponteiro?', opcoes: ['A referência é um apelido para uma variável existente, não pode ser nula e não precisa de * para ser usada', 'Não existe diferença', 'Ponteiros não existem em C++', 'A referência sempre copia o valor'], correta: 0, explicacao: 'Referência é um apelido fixo, sempre ligado a algo válido. Ponteiro guarda um endereço, pode ser nulo e trocar de alvo. C++ tem os dois.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre>vector&lt;int&gt; v = {3, 1, 2};\nv.push_back(0);\nsort(v.begin(), v.end());\ncout &lt;&lt; v[0] &lt;&lt; v.size();</pre>', opcoes: ['34', '04', '03', '14'], correta: 1, explicacao: 'Depois do push_back, v = {3, 1, 2, 0}. Ordenado: {0, 1, 2, 3}. v[0] é 0 e o tamanho é 4, impressos juntos: "04".', dificuldade: 3 },
    { pergunta: 'Qual contêiner da STL guarda pares chave → valor?', opcoes: ['vector', 'string', 'map', 'iostream'], correta: 2, explicacao: 'map associa chaves a valores (como um dicionário). vector é uma lista; string é texto; iostream nem é contêiner.', dificuldade: 1 },
    { pergunta: 'O que significa STL?', opcoes: ['Standard Template Library, a biblioteca padrão com contêineres e algoritmos', 'Um compilador de C++', 'Um motor de jogos', 'Um tipo de ponteiro'], correta: 0, explicacao: 'STL (Standard Template Library) traz vector, map, sort, find e muito mais. Não é compilador nem motor de jogos.', dificuldade: 2 },
    { pergunta: 'Por que o C++ moderno recomenda <code>make_unique</code> em vez de <code>new</code>/<code>delete</code>?', opcoes: ['Porque new foi removido da linguagem', 'Porque deixa o programa mais lento de propósito', 'Porque só funciona em jogos', 'Porque o unique_ptr libera a memória sozinho ao sair de cena, evitando vazamentos'], correta: 3, explicacao: 'Smart pointers aplicam RAII: liberam o recurso automaticamente. new ainda existe, mas esquecer o delete causa vazamento.', dificuldade: 3 },
    { pergunta: 'Em qual destas áreas o C++ é especialmente forte?', opcoes: ['Planilhas de escritório com macros', 'Motores de jogos como a Unreal Engine e sistemas de alta performance', 'Páginas HTML estáticas', 'Consultas a banco de dados'], correta: 1, explicacao: 'C++ domina motores de jogos, navegadores, sistemas financeiros e competições. Macros são VBA, páginas estáticas são HTML e consultas são SQL.', dificuldade: 1 }
  ],
  desafios: [],
  praticas: [
    {
      id: 'cpp-p1',
      titulo: 'Olá em C++',
      enunciado: '<p>Complete o programa que lê um nome e cumprimenta a pessoa.</p>',
      legenda: 'C++',
      codigo: '#include <[[0]]>\n#include <string>\nusing [[1]] std;\n\nint main() {\n    [[2]] nome;\n    cin >> nome;\n    [[3]] << "Olá, " << nome << "\\n";\n}',
      respostas: [['iostream'], ['namespace'], ['string'], ['cout']],
      explicacao: 'iostream traz cin e cout; using namespace std evita escrever std:: toda hora; string guarda o texto; cout mostra na tela.'
    },
    {
      id: 'cpp-p2',
      titulo: 'Uma classe com construtor',
      enunciado: '<p>Complete a classe Produto: dados escondidos, métodos públicos e o construtor.</p>',
      legenda: 'C++',
      codigo: '[[0]] Produto {\n[[1]]:\n    string nome;\n    double preco;\n[[2]]:\n    [[3]](string n, double p) : nome(n), preco(p) {}\n    double getPreco() const { return preco; }\n};',
      respostas: [['class'], ['private'], ['public'], ['Produto']],
      explicacao: 'class declara a classe; private esconde os atributos; public libera os métodos; o construtor tem o mesmo nome da classe (Produto).'
    },
    {
      id: 'cpp-p3',
      titulo: 'Vector e algoritmos',
      enunciado: '<p>Complete para criar um vetor de inteiros, adicionar um item, ordenar e mostrar o tamanho.</p>',
      legenda: 'C++',
      codigo: '[[0]]<int> v = {5, 2, 8};\nv.[[1]](1);\n[[2]](v.begin(), v.end());\ncout << v.[[3]]();',
      respostas: [['vector'], ['push_back'], ['sort'], ['size']],
      explicacao: 'vector<int> cria a lista de inteiros, push_back adiciona no fim, sort (de <algorithm>) ordena entre begin() e end(), e size() devolve 4.'
    }
  ],
  flashcards: [
    { frente: 'cout e cin', verso: 'cout << x mostra na tela; cin >> x lê do teclado. Vêm de &lt;iostream&gt;.' },
    { frente: 'namespace std', verso: 'Espaço de nomes da biblioteca padrão. Funciona como um sobrenome: std::string, std::vector.' },
    { frente: 'std::string', verso: 'Texto de verdade em C++: junta com +, compara com ==, tamanho com .size().' },
    { frente: 'Classe x Objeto', verso: 'Classe é o molde (planta da casa); objeto é algo criado a partir dele (a casa).' },
    { frente: 'Construtor', verso: 'Método com o mesmo nome da classe, sem tipo de retorno, que roda quando o objeto é criado.' },
    { frente: 'Herança', verso: 'class Filha : public Mae — a classe filha reaproveita os membros da mãe. virtual + override permitem reescrever métodos.' },
    { frente: 'Referência (&)', verso: 'Apelido para uma variável existente. void f(int& n) altera o original sem precisar de ponteiro.' },
    { frente: 'vector', verso: 'Lista dinâmica da STL: push_back adiciona, size() conta, v[i] acessa.' },
    { frente: 'map', verso: 'Pares chave → valor em ordem de chave. Cuidado: m["x"] cria a chave se ela não existir.' },
    { frente: 'Smart pointers', verso: 'unique_ptr (um dono) e shared_ptr (vários donos) liberam a memória sozinhos (RAII). Prefira make_unique a new/delete.' }
  ]
});
