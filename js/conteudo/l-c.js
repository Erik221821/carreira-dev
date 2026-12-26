registrarDisciplina({
  id: 'c',
  nome: 'Linguagem C',
  semestre: 5,
  nivel: 3,
  eletiva: true,
  linguagem: 'C',
  icone: '🔧',
  resumo: 'A linguagem "mãe" de muitas outras: compilada, rápida e perto do hardware. Entenda como um programa realmente usa a memória — base de sistemas operacionais, embarcados e de muitas disciplinas da faculdade.',
  aulas: [
    {
      id: 'c-1',
      titulo: 'Estrutura de um programa, tipos e compilação',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>C</strong> foi criada em 1972 por Dennis Ritchie, nos laboratórios Bell, para escrever o sistema operacional Unix. Mais de 50 anos depois, continua no coração do Linux, do Windows, de roteadores, carros e geladeiras inteligentes.</p>
<p>C é <strong>compilada</strong> (um compilador traduz o código para um executável antes de rodar), tem <strong>tipagem estática</strong> (você declara o tipo de cada variável) e é de <strong>baixo nível</strong>: você mesmo cuida da memória. É como dirigir um carro de câmbio manual: dá mais trabalho, mas você controla tudo.</p>` },
        { tipo: 'codigo', legenda: 'C', codigo: String.raw`#include <stdio.h>   // traz as funções de entrada e saída (printf, scanf)

int main(void) {     // todo programa C começa pela função main
    printf("Olá, mundo!\n");
    return 0;        // 0 avisa ao sistema: "terminei sem erro"
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá, mundo!` },
        { tipo: 'texto', html: `<p>Linha por linha:</p>
<ul>
<li><code>#include &lt;stdio.h&gt;</code>: inclui a <strong>biblioteca padrão de entrada e saída</strong> (<em>standard input/output</em>). Sem ela, o compilador não conhece <code>printf</code>.</li>
<li><code>int main(void)</code>: a função principal. O <code>int</code> diz que ela devolve um número inteiro.</li>
<li><code>printf</code>: mostra texto na tela. O <code>\\n</code> é a <strong>quebra de linha</strong> — o C não pula linha sozinho.</li>
<li>Toda instrução termina com <strong>ponto e vírgula</strong>, e os blocos ficam entre <strong>chaves</strong>.</li>
</ul>` },
        { tipo: 'texto', html: `<p><strong>Tipos básicos</strong> — em C, você <em>sempre</em> declara o tipo:</p>
<table>
<tr><th>Tipo</th><th>Guarda</th><th>Código no printf/scanf</th><th>Exemplo</th></tr>
<tr><td><code>int</code></td><td>Inteiro</td><td><code>%d</code></td><td><code>int idade = 20;</code></td></tr>
<tr><td><code>float</code></td><td>Decimal (precisão simples)</td><td><code>%f</code></td><td><code>float altura = 1.75;</code></td></tr>
<tr><td><code>double</code></td><td>Decimal com o dobro de precisão</td><td><code>%lf</code> no scanf, <code>%f</code> no printf</td><td><code>double pi = 3.14159265;</code></td></tr>
<tr><td><code>char</code></td><td>Um único caractere</td><td><code>%c</code></td><td><code>char letra = 'A';</code></td></tr>
</table>
<p>Os códigos com <code>%</code> são <strong>especificadores de formato</strong>: marcam onde e como um valor entra no texto.</p>` },
        { tipo: 'codigo', legenda: 'C', codigo: String.raw`#include <stdio.h>

int main(void) {
    int idade;
    float altura;

    printf("Idade: ");
    scanf("%d", &idade);      // lê um inteiro e guarda em idade
    printf("Altura: ");
    scanf("%f", &altura);

    printf("Você tem %d anos e %.2f m\n", idade, altura);
    return 0;
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Idade: 19
Altura: 1.7
Você tem 19 anos e 1.70 m` },
        { tipo: 'atencao', html: 'O erro clássico: esquecer o <code>&amp;</code> no <code>scanf</code>. <code>scanf("%d", idade)</code> compila (às vezes só com um aviso), mas na hora de rodar o programa pode travar. O <code>&amp;</code> diz <em>onde</em> guardar o valor — você vai entender o porquê na aula de ponteiros.' },
        { tipo: 'check', pergunta: 'Qual especificador de formato mostra um <code>int</code> no <code>printf</code>?', opcoes: ['%c', '%d', '%f'], correta: 1, explicacao: '%d é para inteiros (decimal). %c é para char e %f para float/double.' },
        { tipo: 'texto', html: `<p><strong>Compilando com gcc.</strong> O <strong>gcc</strong> (<em>GNU Compiler Collection</em>) é o compilador de C mais usado. Ele lê seu arquivo <code>.c</code> e gera um executável:</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `gcc ola.c -o ola        # compila: -o define o nome do executável
./ola                   # executa (no Windows: ola.exe)

gcc -Wall ola.c -o ola  # -Wall liga todos os avisos importantes` },
        { tipo: 'dica', html: 'Sempre compile com <code>-Wall</code> (<em>warnings all</em>, "todos os avisos"). Os avisos do compilador pegam muitos erros de iniciante, como o <code>&amp;</code> esquecido no scanf. No Windows, instale o gcc pelo MinGW ou use o WSL (Linux dentro do Windows).' },
        { tipo: 'atencao', html: 'Mudou o código? <strong>Compile de novo!</strong> Em C, o executável é uma "foto" do código no momento da compilação. Rodar o <code>./ola</code> antigo depois de editar o <code>.c</code> mostra o comportamento velho — e confunde muito iniciante.' },
        { tipo: 'trabalho', html: 'No mercado, C aparece em vagas de <strong>sistemas embarcados</strong> (indústria, automotivo, eletrônicos), <strong>desenvolvimento de drivers</strong> e <strong>sistemas operacionais</strong>. Mesmo quem trabalha com web se beneficia: entender C ajuda a entender por que algo é lento ou consome muita memória.' }
      ]
    },
    {
      id: 'c-2',
      titulo: 'Controle de fluxo, arrays e strings',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Boa notícia: <code>if</code>, <code>else</code>, <code>for</code> e <code>while</code> em C são quase idênticos ao JavaScript — o JavaScript herdou essa sintaxe do C! A diferença é que as variáveis precisam de tipo.</p>` },
        { tipo: 'codigo', legenda: 'C', codigo: String.raw`#include <stdio.h>

int main(void) {
    int nota = 8;

    if (nota >= 7) {
        printf("Aprovado\n");
    } else if (nota >= 4) {
        printf("Recuperação\n");
    } else {
        printf("Reprovado\n");
    }

    for (int i = 1; i <= 3; i++) {
        printf("Volta %d\n", i);
    }

    int n = 3;
    while (n > 0) {
        printf("%d... ", n);
        n--;
    }
    printf("Fogo!\n");
    return 0;
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Aprovado
Volta 1
Volta 2
Volta 3
3... 2... 1... Fogo!` },
        { tipo: 'atencao', html: 'Em C, a divisão entre dois inteiros descarta a parte decimal: <code>7 / 2</code> dá <code>3</code>. Para obter 3.5, pelo menos um dos lados precisa ser decimal: <code>7.0 / 2</code>.' },
        { tipo: 'texto', html: `<p><strong>Arrays (vetores)</strong> em C têm <strong>tamanho fixo</strong>, definido na criação, e todos os itens têm o mesmo tipo. Pense numa fileira de armários numerados: você decide quantos armários tem antes de construir a fileira.</p>` },
        { tipo: 'codigo', legenda: 'C', codigo: String.raw`int notas[4] = {7, 9, 5, 9};   // 4 posições: índices 0 a 3
int soma = 0;

for (int i = 0; i < 4; i++) {
    soma += notas[i];
}
printf("Média: %.1f\n", soma / 4.0);` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Média: 7.5` },
        { tipo: 'atencao', html: 'C <strong>não confere</strong> se o índice existe. <code>notas[10]</code> num array de 4 posições não dá erro claro: lê ou escreve num pedaço de memória que não é seu. Isso causa resultados estranhos, travamentos e até falhas de segurança (o famoso <em>buffer overflow</em>, "estouro de área").' },
        { tipo: 'check', pergunta: 'Num array declarado como <code>int v[5];</code>, quais são os índices válidos?', opcoes: ['1 a 5', '0 a 5', '0 a 4'], correta: 2, explicacao: 'Cinco posições, começando do 0: índices 0, 1, 2, 3 e 4.' },
        { tipo: 'texto', html: `<p><strong>Strings em C são vetores de <code>char</code></strong>. Não existe um tipo "texto" pronto. A palavra <code>"Ana"</code> é guardada como 4 caracteres: <code>'A'</code>, <code>'n'</code>, <code>'a'</code> e um caractere especial <code>'\\0'</code> (o <strong>terminador nulo</strong>), que marca onde o texto acaba.</p>
<table>
<tr><th>Índice</th><td>0</td><td>1</td><td>2</td><td>3</td></tr>
<tr><th>Conteúdo</th><td>'A'</td><td>'n'</td><td>'a'</td><td>'\\0'</td></tr>
</table>` },
        { tipo: 'codigo', legenda: 'C', codigo: String.raw`#include <stdio.h>
#include <string.h>    // funções de texto: strlen, strcpy, strcmp...

int main(void) {
    char nome[20] = "Ana";        // cabe até 19 letras + o '\0'
    printf("%s tem %d letras\n", nome, (int) strlen(nome));

    char copia[20];
    strcpy(copia, nome);          // copiar texto: NÃO dá para usar =
    if (strcmp(nome, copia) == 0) // comparar texto: NÃO dá para usar ==
        printf("Iguais!\n");
    return 0;
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Ana tem 3 letras
Iguais!` },
        { tipo: 'dica', html: 'Para strings use <code>%s</code> no printf. Lembre: aspas <strong>duplas</strong> para texto (<code>"A"</code> é uma string de 2 bytes com o <code>\\0</code>) e aspas <strong>simples</strong> para um único caractere (<code>\'A\'</code>).' },
        { tipo: 'trabalho', html: 'Muitas falhas de segurança famosas nasceram de strings em C copiadas para um vetor pequeno demais. Por isso, empresas que usam C seguem regras rígidas (como usar <code>strncpy</code> e <code>snprintf</code>, que limitam o tamanho) e ferramentas que analisam o código automaticamente.' }
      ]
    },
    {
      id: 'c-3',
      titulo: 'Ponteiros e memória — e por que C ainda importa',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>A memória do computador é como uma <strong>rua enorme de casas numeradas</strong>. Cada casa (byte) tem um <strong>endereço</strong>. Quando você cria <code>int idade = 20;</code>, o computador reserva uma casa, coloca o 20 dentro e anota que "idade" mora ali.</p>
<p>Um <strong>ponteiro</strong> é uma variável que guarda um <strong>endereço</strong>, e não um valor comum. É como um papel com o endereço de uma casa anotado: não é a casa, mas leva até ela.</p>` },
        { tipo: 'texto', html: `<p>Dois operadores para decorar:</p>
<ul>
<li><code>&amp;</code> → "<strong>endereço de</strong>". <code>&amp;idade</code> é o endereço onde idade mora.</li>
<li><code>*</code> → "<strong>o que está no endereço</strong>". Se <code>p</code> guarda um endereço, <code>*p</code> é o valor lá dentro. Na declaração, <code>int *p</code> significa "p é um ponteiro para int".</li>
</ul>` },
        { tipo: 'codigo', legenda: 'C', codigo: String.raw`#include <stdio.h>

int main(void) {
    int idade = 20;
    int *p = &idade;      // p guarda o endereço de idade

    printf("%d\n", idade);   // 20
    printf("%d\n", *p);      // 20 (vai até o endereço e lê)

    *p = 21;                 // muda o valor NO endereço
    printf("%d\n", idade);   // 21 — idade mudou!
    return 0;
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `20
20
21` },
        { tipo: 'check', pergunta: 'Se <code>int x = 5; int *p = &amp;x;</code>, o que é <code>*p</code>?', opcoes: ['O endereço de x', 'O valor 5, guardado em x', 'Um novo inteiro igual a 0'], correta: 1, explicacao: '*p segue o endereço guardado em p e devolve o que está lá: o 5 de x. O endereço em si é p (ou &x).' },
        { tipo: 'texto', html: `<p>Agora o mistério do <code>scanf</code> se resolve: <code>scanf("%d", &amp;idade)</code> recebe o <strong>endereço</strong> de idade para poder escrever lá dentro. É como dar seu endereço ao entregador em vez de entregar a sua casa.</p>
<p>O mesmo vale para funções: em C, argumentos são <strong>copiados</strong>. Para uma função alterar uma variável de fora, passe o endereço:</p>` },
        { tipo: 'codigo', legenda: 'C', codigo: String.raw`void dobrar(int *n) {
    *n = *n * 2;          // altera o valor no endereço recebido
}

int main(void) {
    int valor = 7;
    dobrar(&valor);
    printf("%d\n", valor);   // 14
    return 0;
}` },
        { tipo: 'texto', html: `<p><strong>Memória dinâmica:</strong> e se você só souber o tamanho do vetor durante a execução? Use <code>malloc</code> (<em>memory allocation</em>, "reserva de memória") da biblioteca <code>stdlib.h</code>. É como <strong>alugar um depósito</strong>: você pede o espaço, usa, e <strong>precisa devolver</strong> com <code>free</code> quando terminar.</p>` },
        { tipo: 'codigo', legenda: 'C', codigo: String.raw`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 3;
    int *v = malloc(n * sizeof(int));   // reserva espaço para 3 inteiros
    if (v == NULL) return 1;            // NULL = não conseguiu reservar

    for (int i = 0; i < n; i++) v[i] = (i + 1) * 10;
    for (int i = 0; i < n; i++) printf("%d ", v[i]);
    printf("\n");

    free(v);                            // devolve o "depósito"
    return 0;
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `10 20 30` },
        { tipo: 'atencao', html: 'Os três pecados da memória em C: <strong>(1) vazamento de memória</strong> — esquecer o <code>free</code>, e o programa vai consumindo cada vez mais memória; <strong>(2) usar depois de liberar</strong> — mexer em <code>v</code> depois do <code>free(v)</code>; <strong>(3) ponteiro nulo</strong> — usar <code>*p</code> quando <code>p</code> é <code>NULL</code>, o que costuma derrubar o programa (<em>segmentation fault</em>, "falha de segmentação").' },
        { tipo: 'dica', html: '<code>sizeof(int)</code> diz quantos bytes um <code>int</code> ocupa naquela máquina (geralmente 4). Usar <code>sizeof</code> em vez de escrever o número deixa o código correto em qualquer computador.' },
        { tipo: 'texto', html: `<p><strong>Por que C ainda importa?</strong></p>
<ul>
<li><strong>Sistemas operacionais</strong>: o núcleo do Linux, boa parte do Windows e do macOS são escritos em C.</li>
<li><strong>Embarcados</strong>: microcontroladores (pequenos computadores dentro de aparelhos) têm pouca memória; C gera programas pequenos e rápidos. O Arduino é programado em C/C++.</li>
<li><strong>Base de outras linguagens</strong>: o interpretador oficial do Python (CPython) é escrito em C, assim como muitos bancos de dados (PostgreSQL, SQLite).</li>
</ul>
<p><strong>Por que faculdades usam C?</strong> Porque C não esconde nada: ao programar nela você <em>vê</em> como memória, tipos e endereços funcionam. Isso é a base de disciplinas como Estruturas de Dados, Sistemas Operacionais e Arquitetura de Computadores. Quem entende ponteiros entende o que JavaScript e Python fazem "por baixo dos panos".</p>` },
        { tipo: 'trabalho', html: 'Linguagens como JavaScript, Python e Java têm <strong>coletor de lixo</strong> (<em>garbage collector</em>): um mecanismo que libera a memória sozinho. Em C, esse trabalho é seu. Quando você ouvir falar em "vazamento de memória" num sistema em produção, lembre do <code>malloc</code> sem <code>free</code> — a ideia é a mesma em qualquer linguagem.' },
        { tipo: 'check', pergunta: 'O que acontece se um programa chama <code>malloc</code> várias vezes e nunca chama <code>free</code>?', opcoes: ['Nada, o C libera sozinho a cada linha', 'Vazamento de memória: o consumo de memória só cresce', 'O compilador recusa compilar'], correta: 1, explicacao: 'C não tem coletor de lixo. Memória reservada com malloc só volta ao sistema com free (ou quando o programa termina).' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Por qual função todo programa em C começa a executar?', opcoes: ['start', 'main', 'init', 'printf'], correta: 1, explicacao: 'A execução começa sempre pela função main. printf só mostra texto; start e init não são especiais em C.', dificuldade: 1 },
    { pergunta: 'Para que serve <code>#include &lt;stdio.h&gt;</code>?', opcoes: ['Criar uma variável chamada stdio', 'Compilar o programa', 'Incluir as funções de entrada e saída, como printf e scanf', 'Terminar o programa'], correta: 2, explicacao: 'stdio.h é a biblioteca padrão de entrada e saída. Sem ela, o compilador não conhece printf e scanf.', dificuldade: 1 },
    { pergunta: 'Qual comando compila o arquivo <code>soma.c</code> gerando um executável chamado <code>soma</code>?', opcoes: ['gcc soma.c -o soma', 'python soma.c', 'run soma.c', 'node soma.c'], correta: 0, explicacao: 'gcc é o compilador de C, e -o define o nome do executável. python e node rodam outras linguagens; "run" não é um comando padrão.', dificuldade: 1 },
    { pergunta: 'Qual tipo guarda um único caractere em C?', opcoes: ['string', 'int', 'char', 'text'], correta: 2, explicacao: 'char guarda um caractere, como \'A\'. C não tem tipo string nem text: strings são vetores de char.', dificuldade: 1 },
    { pergunta: 'Qual a diferença entre <code>float</code> e <code>double</code>?', opcoes: ['float guarda inteiros e double guarda decimais', 'double tem cerca do dobro de precisão do float', 'Não há diferença', 'double só guarda números negativos'], correta: 1, explicacao: 'Ambos guardam decimais; double usa mais memória (normalmente 8 bytes contra 4) e tem o dobro de precisão.', dificuldade: 2 },
    { pergunta: 'Qual linha lê um inteiro digitado e guarda na variável <code>n</code>?', opcoes: ['scanf("%d", n);', 'scanf("%d", &amp;n);', 'scanf("%f", &amp;n);', 'input(n);'], correta: 1, explicacao: 'scanf precisa do endereço da variável (&n) e do especificador certo (%d para int). Sem o &, o programa pode travar; %f é para float; input é do Python.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre>int a = 7, b = 2;\nprintf("%d", a / b);</pre>', opcoes: ['3', '3.5', '4', '3.500000'], correta: 0, explicacao: 'Divisão entre dois int descarta a parte decimal: 7 / 2 = 3. Para 3.5, um dos operandos precisa ser decimal.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre>int s = 0;\nfor (int i = 1; i &lt;= 4; i++) {\n    s += i;\n}\nprintf("%d", s);</pre>', opcoes: ['4', '6', '10', '0'], correta: 2, explicacao: 'O laço vai de 1 a 4 (inclusive, por causa do <=): 1 + 2 + 3 + 4 = 10.', dificuldade: 1 },
    { pergunta: 'Como C marca o fim de uma string na memória?', opcoes: ['Com um espaço em branco', 'Com o caractere nulo \'\\0\'', 'Com um ponto final', 'Guardando o tamanho no início'], correta: 1, explicacao: 'Strings em C são vetores de char terminados por \'\\0\' (terminador nulo). Funções como strlen contam até encontrá-lo.', dificuldade: 2 },
    { pergunta: 'Qual o jeito correto de comparar se duas strings <code>a</code> e <code>b</code> têm o mesmo texto em C?', opcoes: ['a == b', 'strcmp(a, b) == 0', 'a.equals(b)', 'strlen(a) == strlen(b)'], correta: 1, explicacao: 'strcmp devolve 0 quando os textos são iguais. a == b compara endereços, não conteúdo; .equals é do Java; mesmo tamanho não significa mesmo texto.', dificuldade: 2 },
    { pergunta: 'O que acontece em C ao acessar <code>v[10]</code> num array declarado como <code>int v[5]</code>?', opcoes: ['O compilador sempre impede', 'O array cresce automaticamente', 'Retorna 0 com segurança', 'C não confere o limite: acessa memória que não pertence ao array, com resultado imprevisível'], correta: 3, explicacao: 'C não verifica limites de arrays. Acessar fora deles é comportamento indefinido: pode ler lixo, travar ou abrir falhas de segurança.', dificuldade: 3 },
    { pergunta: 'O que o operador <code>&amp;</code> faz em <code>&amp;idade</code>?', opcoes: ['Devolve o endereço de memória da variável idade', 'Multiplica idade por 2', 'Compara idade com outro valor', 'Apaga a variável'], correta: 0, explicacao: '& é o operador "endereço de". Ele devolve onde a variável está na memória.', dificuldade: 1 },
    { pergunta: 'O que este código imprime?<pre>int x = 5;\nint *p = &amp;x;\n*p = 9;\nprintf("%d", x);</pre>', opcoes: ['5', '9', 'O endereço de x', 'Erro de compilação'], correta: 1, explicacao: 'p aponta para x. *p = 9 escreve 9 no endereço de x, então x passa a valer 9.', dificuldade: 2 },
    { pergunta: 'Para que serve <code>malloc</code>?', opcoes: ['Mostrar texto na tela', 'Ler dados do teclado', 'Reservar memória durante a execução do programa', 'Liberar memória'], correta: 2, explicacao: 'malloc reserva (aloca) memória dinamicamente. Quem libera é free; printf mostra texto; scanf lê do teclado.', dificuldade: 1 },
    { pergunta: 'Qual o nome do problema de reservar memória com malloc e nunca liberá-la com free?', opcoes: ['Estouro de pilha', 'Vazamento de memória (memory leak)', 'Erro de sintaxe', 'Coletor de lixo'], correta: 1, explicacao: 'Memória reservada e nunca devolvida "vaza": o programa consome cada vez mais. Coletor de lixo é justamente o mecanismo que C NÃO tem.', dificuldade: 2 },
    { pergunta: 'Por que, em C, uma função precisa receber um ponteiro para alterar uma variável de quem a chamou?', opcoes: ['Porque C copia os argumentos; com o endereço, a função consegue escrever na variável original', 'Porque ponteiros deixam o programa mais bonito', 'Porque variáveis int não podem ser passadas para funções', 'Porque o compilador exige ponteiros em toda função'], correta: 0, explicacao: 'Em C, a passagem é por valor (cópia). Passando o endereço (&valor), a função usa *n para alterar o original.', dificuldade: 3 },
    { pergunta: 'Qual destas é uma razão real para C ainda ser muito usada hoje?', opcoes: ['É a única linguagem que roda no navegador', 'Tem coletor de lixo automático', 'Não precisa ser compilada', 'Gera programas pequenos e rápidos, ideais para sistemas operacionais e embarcados'], correta: 3, explicacao: 'C é compilada, rápida e próxima do hardware, por isso domina SOs e embarcados. Não roda no navegador, não tem coletor de lixo e precisa ser compilada.', dificuldade: 1 },
    { pergunta: 'Um programa em C dá "segmentation fault" logo depois de <code>int *p = NULL; *p = 3;</code>. Qual a causa?', opcoes: ['Faltou #include &lt;stdio.h&gt;', 'O valor 3 é grande demais para int', 'Tentou escrever num endereço nulo, que não aponta para memória válida', 'Faltou ponto e vírgula'], correta: 2, explicacao: 'NULL significa "não aponta para lugar nenhum". Escrever em *p nesse caso acessa memória proibida, e o sistema derruba o programa.', dificuldade: 3 }
  ],
  desafios: [],
  praticas: [
    {
      id: 'c-p1',
      titulo: 'O primeiro programa em C',
      enunciado: '<p>Complete o "Olá, mundo" em C.</p>',
      legenda: 'C',
      codigo: '#[[0]] <stdio.h>\n\nint [[1]](void) {\n    [[2]]("Olá, mundo!\\n");\n    [[3]] 0;\n}',
      respostas: [['include'], ['main'], ['printf'], ['return']],
      explicacao: '#include traz a biblioteca stdio.h, main é onde o programa começa, printf mostra o texto e return 0 avisa que terminou sem erro.'
    },
    {
      id: 'c-p2',
      titulo: 'Lendo e mostrando um número',
      enunciado: '<p>Complete para declarar um inteiro, ler o valor digitado e mostrar o dobro.</p>',
      legenda: 'C',
      codigo: '[[0]] n;\nscanf("%d", [[1]]n);\nprintf("Dobro: %[[2]]\\n", n * 2);',
      respostas: [['int'], ['&'], ['d']],
      explicacao: 'int declara o inteiro; scanf precisa do endereço da variável (&n); %d é o especificador para mostrar inteiros.'
    },
    {
      id: 'c-p3',
      titulo: 'Somando um vetor',
      enunciado: '<p>Complete o laço que soma os 5 valores do vetor.</p>',
      legenda: 'C',
      codigo: 'int v[5] = {2, 4, 6, 8, 10};\nint soma = 0;\n[[0]] (int i = 0; i [[1]] 5; i++) {\n    soma += v[[[2]]];\n}',
      respostas: [['for'], ['<'], ['i']],
      explicacao: 'O for vai de i = 0 enquanto i < 5 (índices 0 a 4) e soma v[i]. Usar <= 5 acessaria v[5], fora do vetor.'
    },
    {
      id: 'c-p4',
      titulo: 'Memória dinâmica',
      enunciado: '<p>Complete para reservar espaço para 10 inteiros, verificar se deu certo e liberar no final.</p>',
      legenda: 'C',
      codigo: 'int *v = [[0]](10 * [[1]](int));\nif (v == [[2]]) return 1;\n/* ... usa o vetor ... */\n[[3]](v);',
      respostas: [['malloc'], ['sizeof'], ['NULL'], ['free']],
      explicacao: 'malloc reserva a memória, sizeof(int) dá o tamanho de cada inteiro, NULL indica que a reserva falhou e free devolve a memória ao sistema.'
    }
  ],
  flashcards: [
    { frente: '#include &lt;stdio.h&gt;', verso: 'Inclui a biblioteca de entrada e saída (printf, scanf).' },
    { frente: 'int main(void)', verso: 'Função principal: onde todo programa C começa. return 0 indica sucesso.' },
    { frente: 'Especificadores de formato', verso: '%d int, %f float/double, %c char, %s string. Ex.: printf("%d", idade).' },
    { frente: 'gcc', verso: 'Compilador de C. gcc arquivo.c -o programa gera o executável; -Wall mostra avisos.' },
    { frente: 'String em C', verso: 'Vetor de char terminado por \'\\0\'. Copie com strcpy e compare com strcmp (nunca com = e ==).' },
    { frente: 'Array em C', verso: 'Tamanho fixo, mesmo tipo, índices de 0 a tamanho-1. C não confere os limites!' },
    { frente: 'Ponteiro', verso: 'Variável que guarda um endereço de memória. int *p = &x; faz p apontar para x.' },
    { frente: '& e *', verso: '&x = endereço de x. *p = valor que está no endereço guardado em p.' },
    { frente: 'malloc e free', verso: 'malloc reserva memória durante a execução; free devolve. Esquecer o free = vazamento de memória.' },
    { frente: 'Por que estudar C', verso: 'Mostra como memória e hardware funcionam; base de sistemas operacionais, embarcados e de outras linguagens.' }
  ]
});
