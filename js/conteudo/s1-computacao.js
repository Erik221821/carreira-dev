registrarDisciplina({
  id: 'computacao',
  nome: 'Introdução à Computação',
  semestre: 1,
  icone: '💻',
  resumo: 'Entenda o que acontece dentro do computador, como ele guarda tudo em zeros e uns, o que é uma linguagem de programação e quais caminhos de carreira existem na área.',
  aulas: [
    {
      id: 'computacao-1',
      titulo: 'Como o computador funciona por dentro',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Um computador é uma máquina que faz três coisas o tempo todo: <strong>recebe dados</strong> (entrada), <strong>processa</strong> esses dados seguindo instruções e <strong>devolve um resultado</strong> (saída). Quando você digita no teclado (entrada), o computador processa e mostra a letra na tela (saída).</p>
<p>Para fazer isso, ele tem duas partes que trabalham juntas:</p>
<ul>
<li><strong>Hardware</strong>: a parte física, que dá para tocar — peças, placas, cabos, tela.</li>
<li><strong>Software</strong>: a parte lógica — os programas, que são listas de instruções dizendo ao hardware o que fazer.</li>
</ul>
<p>Pense numa cozinha: o fogão, as panelas e a geladeira são o hardware; a receita é o software.</p>` },
        { tipo: 'texto', html: `<p>As peças mais importantes do hardware são:</p>
<table>
<tr><th>Peça</th><th>O que faz</th><th>Analogia na cozinha</th></tr>
<tr><td><strong>CPU</strong> (processador)</td><td>Executa as instruções, faz contas e toma decisões. É o "cérebro".</td><td>O cozinheiro</td></tr>
<tr><td><strong>Memória RAM</strong></td><td>Guarda, de forma <em>temporária</em>, o que está sendo usado agora. É muito rápida, mas apaga tudo quando o computador desliga.</td><td>A bancada onde ficam os ingredientes em uso</td></tr>
<tr><td><strong>Armazenamento</strong> (HD ou SSD)</td><td>Guarda arquivos de forma <em>permanente</em>, mesmo desligado. É mais lento que a RAM.</td><td>A despensa e a geladeira</td></tr>
<tr><td><strong>Periféricos</strong></td><td>Dispositivos de entrada (teclado, mouse, microfone) e saída (tela, caixa de som, impressora).</td><td>Os pedidos que chegam e os pratos que saem</td></tr>
</table>` },
        { tipo: 'dica', html: 'Para não confundir: <strong>RAM = bancada</strong> (rápida, pequena, esvazia no fim do dia) e <strong>SSD/HD = despensa</strong> (grande, mais lenta, guarda tudo). Quando você abre um programa, ele é copiado da despensa (SSD) para a bancada (RAM) para o cozinheiro (CPU) trabalhar rápido.' },
        { tipo: 'check', pergunta: 'Você estava escrevendo um texto, a luz acabou e você não tinha salvado. O texto sumiu. Onde ele estava guardado?', opcoes: ['No SSD', 'Na memória RAM', 'Na CPU'], correta: 1, explicacao: 'Enquanto você edita, o texto fica na RAM, que é temporária e apaga ao perder energia. Só ao salvar ele vai para o armazenamento permanente (SSD/HD).' },
        { tipo: 'texto', html: `<p><strong>HD x SSD</strong>: o HD (disco rígido) tem um disco girando e uma agulha que lê os dados, como um toca-discos — por isso é mais lento. O SSD não tem peças móveis (usa chips de memória), então é bem mais rápido. Hoje, a maioria dos notebooks usa SSD.</p>
<p>A CPU também tem uma velocidade, medida em <strong>GHz</strong> (gigahertz: bilhões de ciclos por segundo), e vários <strong>núcleos</strong> — cada núcleo é como um cozinheiro extra que consegue trabalhar ao mesmo tempo.</p>` },
        { tipo: 'texto', html: `<p>Agora o software. Existem dois grandes tipos:</p>
<ul>
<li><strong>Sistema operacional (SO)</strong>: o programa principal, que liga tudo. Exemplos: Windows, macOS, Linux, Android, iOS. Ele gerencia a memória, decide qual programa usa a CPU em cada momento, cuida dos arquivos e conversa com os periféricos.</li>
<li><strong>Aplicativos</strong>: os programas que você usa para tarefas específicas — navegador, WhatsApp, jogos, editor de texto. Eles pedem coisas ao sistema operacional ("abra este arquivo", "mostre isto na tela").</li>
</ul>
<p>O sistema operacional é como o <strong>gerente do restaurante</strong>: organiza os cozinheiros, a bancada e a despensa para que vários pedidos (programas) sejam atendidos ao mesmo tempo sem bagunça.</p>` },
        { tipo: 'atencao', html: 'Erro comum: achar que "memória" e "armazenamento" são a mesma coisa. Um celular com "8 GB de RAM e 128 GB de armazenamento" tem 8 GB de bancada (velocidade para rodar apps) e 128 GB de despensa (espaço para fotos e arquivos). São coisas diferentes!' },
        { tipo: 'check', pergunta: 'Qual destes é um sistema operacional?', opcoes: ['Google Chrome', 'Linux', 'Microsoft Word'], correta: 1, explicacao: 'Linux é um sistema operacional. Chrome (navegador) e Word (editor de texto) são aplicativos que rodam em cima de um sistema operacional.' },
        { tipo: 'texto', html: `<p>Como um programa roda, passo a passo:</p>
<ol>
<li>Você dá dois cliques no ícone.</li>
<li>O sistema operacional busca o programa no SSD.</li>
<li>Copia o programa para a RAM.</li>
<li>A CPU lê as instruções da RAM, uma por uma, e executa — bilhões por segundo.</li>
<li>O resultado aparece na tela (saída).</li>
</ol>` },
        { tipo: 'trabalho', html: 'No trabalho de dev você vai ouvir frases como "o servidor está sem memória" ou "a CPU está em 100%". Isso significa que o programa está usando toda a bancada (RAM) ou deixando o cozinheiro (CPU) sem descanso. Saber o papel de cada peça ajuda a entender por que um sistema fica lento e onde investigar.' }
      ]
    },
    {
      id: 'computacao-2',
      titulo: 'Binário: bits e bytes',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Por dentro, o computador só entende <strong>eletricidade passando ou não passando</strong>. Isso vira dois símbolos: <strong>1</strong> (tem corrente) e <strong>0</strong> (não tem). Esse sistema com apenas dois dígitos se chama <strong>binário</strong>.</p>
<p>Tudo — textos, fotos, músicas, vídeos, programas — é guardado como sequências enormes de 0 e 1.</p>` },
        { tipo: 'texto', html: `<ul>
<li><strong>Bit</strong>: um único 0 ou 1. É a menor informação possível (vem de <em>binary digit</em>, "dígito binário").</li>
<li><strong>Byte</strong>: um grupo de <strong>8 bits</strong>, por exemplo <code>01000001</code>. Um byte consegue representar 256 valores diferentes (de 0 a 255). Uma letra simples, como "A", costuma ocupar 1 byte.</li>
</ul>
<p>Os múltiplos, na contagem tradicional da computação:</p>
<table>
<tr><th>Unidade</th><th>Tamanho</th></tr>
<tr><td>1 KB (kilobyte)</td><td>1024 bytes</td></tr>
<tr><td>1 MB (megabyte)</td><td>1024 KB</td></tr>
<tr><td>1 GB (gigabyte)</td><td>1024 MB</td></tr>
<tr><td>1 TB (terabyte)</td><td>1024 GB</td></tr>
</table>` },
        { tipo: 'dica', html: 'Por que 1024 e não 1000? Porque 1024 é uma potência de 2 (2 elevado a 10), e o computador conta em potências de 2. Fabricantes de HD costumam usar 1000 — é por isso que um HD de "1 TB" aparece no Windows com uns 931 GB. Não sumiu espaço, é só a conta diferente.' },
        { tipo: 'check', pergunta: 'Quantos bits tem um byte?', opcoes: ['2', '10', '8'], correta: 2, explicacao: '1 byte = 8 bits. Guarde isso: você vai ver muito.' },
        { tipo: 'texto', html: `<p><strong>Como ler um número binário.</strong> No nosso sistema decimal, cada posição vale 10 vezes a anterior: unidade (1), dezena (10), centena (100)... No binário, cada posição vale <strong>2 vezes</strong> a anterior, da direita para a esquerda: 1, 2, 4, 8, 16, 32, 64, 128.</p>
<p>Exemplo: <code>1011</code></p>
<table>
<tr><th>Posição</th><td>8</td><td>4</td><td>2</td><td>1</td></tr>
<tr><th>Dígito</th><td>1</td><td>0</td><td>1</td><td>1</td></tr>
</table>
<p>Somamos as posições que têm 1: 8 + 2 + 1 = <strong>11</strong>. Então <code>1011</code> em binário é 11 em decimal.</p>` },
        { tipo: 'texto', html: `<p><strong>De decimal para binário</strong>: divida o número por 2 várias vezes e anote os restos. Depois leia os restos <strong>de baixo para cima</strong>.</p>
<p>Exemplo com 13:</p>
<ul>
<li>13 ÷ 2 = 6, resto <strong>1</strong></li>
<li>6 ÷ 2 = 3, resto <strong>0</strong></li>
<li>3 ÷ 2 = 1, resto <strong>1</strong></li>
<li>1 ÷ 2 = 0, resto <strong>1</strong></li>
</ul>
<p>Lendo de baixo para cima: <code>1101</code>. Conferindo: 8 + 4 + 0 + 1 = 13. ✔</p>` },
        { tipo: 'codigo', codigo: `// O JavaScript sabe converter para você.
// toString(2) transforma um número em texto binário:
console.log((13).toString(2));   // 1101
console.log((255).toString(2));  // 11111111

// parseInt(texto, 2) faz o caminho inverso:
console.log(parseInt("1011", 2)); // 11
console.log(parseInt("11111111", 2)); // 255`, executavel: true },
        { tipo: 'atencao', html: 'Erro comum: ler os restos de cima para baixo. Na conversão por divisões, o <strong>primeiro resto é o último dígito</strong> (o da direita). Sempre confira somando as posições no final.' },
        { tipo: 'check', pergunta: 'Quanto vale o binário 110 em decimal?', opcoes: ['6', '3', '110'], correta: 0, explicacao: 'Posições 4, 2, 1. Dígitos 1, 1, 0. Soma: 4 + 2 = 6.' },
        { tipo: 'codigo', codigo: `// Convertendo tamanhos de arquivo
let bytes = 5242880;
let kb = bytes / 1024;
let mb = kb / 1024;
console.log("KB:", kb);  // 5120
console.log("MB:", mb);  // 5`, executavel: true },
        { tipo: 'texto', html: `<p>E as letras? Cada caractere tem um número combinado entre todos os computadores do mundo. Essa tabela se chama <strong>ASCII</strong> (a mais antiga, só com letras sem acento) e <strong>Unicode</strong> (a moderna, com acentos, emojis e todos os alfabetos). Por exemplo, "A" é 65, que em binário é <code>1000001</code>.</p>` },
        { tipo: 'trabalho', html: 'No dia a dia você vai lidar com limite de tamanho de upload ("a foto deve ter no máximo 2 MB"), cobrança de nuvem por GB armazenado e velocidade de internet em <strong>megabits</strong> por segundo (Mbps — repare no "b" minúsculo de bit, não byte). Uma internet de 100 Mbps baixa no máximo uns 12,5 MB por segundo, porque 100 ÷ 8 = 12,5.' }
      ]
    },
    {
      id: 'computacao-3',
      titulo: 'O que é uma linguagem de programação',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>A CPU só entende instruções em binário, chamadas de <strong>linguagem de máquina</strong>. Escrever programas direto em 0 e 1 seria quase impossível para um ser humano.</p>
<p>Por isso foram criadas as <strong>linguagens de programação</strong>: jeitos de escrever instruções com palavras e símbolos que pessoas conseguem ler, e que depois são traduzidos para linguagem de máquina.</p>` },
        { tipo: 'texto', html: `<p>As linguagens são classificadas pela distância que têm do hardware:</p>
<ul>
<li><strong>Baixo nível</strong>: perto da máquina. Muito controle, mas difícil de ler. Exemplo: <em>Assembly</em>, em que cada linha é quase uma instrução da CPU.</li>
<li><strong>Alto nível</strong>: perto da linguagem humana. Mais fácil de ler e escrever, e o programador não precisa pensar em detalhes do hardware. Exemplos: JavaScript, Python, Java, C#.</li>
</ul>
<p>A linguagem C fica no meio do caminho: é de alto nível, mas permite mexer diretamente na memória — por isso é usada em sistemas operacionais.</p>` },
        { tipo: 'codigo', legenda: 'Assembly (baixo nível)', codigo: `mov eax, 2
add eax, 3` },
        { tipo: 'codigo', codigo: `// JavaScript (alto nível): a mesma ideia, somar 2 + 3
let resultado = 2 + 3;
console.log(resultado);`, executavel: true },
        { tipo: 'check', pergunta: 'Qual linguagem é considerada de BAIXO nível?', opcoes: ['Python', 'JavaScript', 'Assembly'], correta: 2, explicacao: 'Assembly é praticamente a tradução direta das instruções da CPU. Python e JavaScript são de alto nível.' },
        { tipo: 'texto', html: `<p>Existem duas formas principais de traduzir o código para a máquina:</p>
<table>
<tr><th></th><th>Compilada</th><th>Interpretada</th></tr>
<tr><td>Como funciona</td><td>Um programa chamado <strong>compilador</strong> traduz o código inteiro <em>antes</em>, gerando um arquivo executável (como um <code>.exe</code>).</td><td>Um programa chamado <strong>interpretador</strong> lê e executa o código <em>linha por linha</em>, na hora.</td></tr>
<tr><td>Analogia</td><td>Traduzir um livro inteiro e imprimir a versão traduzida.</td><td>Um intérprete traduzindo uma palestra ao vivo.</td></tr>
<tr><td>Exemplos</td><td>C, C++, Go, Rust</td><td>Python, JavaScript (tradicionalmente)</td></tr>
</table>` },
        { tipo: 'dica', html: 'Hoje as coisas se misturam: o JavaScript, por exemplo, é interpretado, mas os navegadores modernos usam um truque chamado <strong>JIT</strong> (<em>just in time</em>, "na hora certa"), que compila partes do código enquanto ele roda para ficar mais rápido. Java e C# compilam para um formato intermediário que depois roda numa máquina virtual. Para a prova, lembre da ideia básica: compilada traduz tudo antes; interpretada traduz durante a execução.' },
        { tipo: 'atencao', html: 'Linguagem de programação não é a mesma coisa que linguagem de marcação. <strong>HTML</strong> só descreve a estrutura de uma página (título, parágrafo, imagem) — ele não toma decisões nem faz contas. Por isso se diz que HTML não é linguagem de programação.' },
        { tipo: 'texto', html: `<p>O código que você escreve se chama <strong>código-fonte</strong>. Ele tem regras de escrita, como a gramática de um idioma — essas regras se chamam <strong>sintaxe</strong>. Se você esquece um parêntese, é um <strong>erro de sintaxe</strong>, e o programa nem começa a rodar.</p>
<p>Neste jogo, você começa pelo mais fácil: primeiro monta páginas com <strong>HTML e CSS</strong>, depois aprende lógica e só então programa em <strong>JavaScript</strong>, a linguagem que roda em todo navegador. É a linguagem mais usada do mundo na web.</p>` },
        { tipo: 'check', pergunta: 'Qual a principal diferença entre compilador e interpretador?', opcoes: ['O compilador traduz todo o código antes de rodar; o interpretador traduz durante a execução', 'O compilador só funciona com Python; o interpretador só com C', 'Não existe diferença, são nomes diferentes para a mesma coisa'], correta: 0, explicacao: 'O compilador gera um executável traduzindo tudo antes. O interpretador lê e executa enquanto o programa roda.' },
        { tipo: 'trabalho', html: 'Nas empresas, a linguagem é escolhida pelo tipo de projeto: JavaScript/TypeScript para web, Python para dados e automação, Java e C# para sistemas corporativos grandes, Kotlin e Swift para apps de celular. Na entrevista de emprego vão perguntar a "stack" da vaga — <strong>stack</strong> é o conjunto de tecnologias que a equipe usa.' }
      ]
    },
    {
      id: 'computacao-4',
      titulo: 'A internet e as carreiras na área',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>A <strong>internet</strong> é uma rede gigante de computadores conectados no mundo todo, por cabos (inclusive cabos submarinos entre continentes), fibra óptica, antenas e satélites.</p>
<p>Quando você digita <code>www.exemplo.com.br</code> no navegador, acontece, em linhas gerais:</p>
<ol>
<li><strong>DNS</strong>: o navegador pergunta a um "catálogo telefônico da internet" qual é o endereço numérico (o <strong>IP</strong>, como <code>192.0.2.10</code>) daquele nome.</li>
<li><strong>Pedido (requisição)</strong>: o navegador manda uma mensagem para o computador naquele IP — o <strong>servidor</strong> — pedindo a página. Isso usa o protocolo <strong>HTTP</strong> (ou HTTPS, a versão com criptografia, o cadeado).</li>
<li><strong>Resposta</strong>: o servidor devolve arquivos HTML, CSS, JavaScript e imagens.</li>
<li><strong>Exibição</strong>: o navegador monta a página na sua tela.</li>
</ol>` },
        { tipo: 'dica', html: 'Analogia do restaurante: você (o <strong>cliente</strong>, que é o navegador) faz um pedido ao garçom; ele leva para a cozinha (o <strong>servidor</strong>), que prepara e devolve o prato (a página). Esse modelo se chama <strong>cliente-servidor</strong>.' },
        { tipo: 'texto', html: `<p>Os dados não viajam inteiros: eles são quebrados em pedacinhos chamados <strong>pacotes</strong>, que podem seguir caminhos diferentes e são remontados no destino. Equipamentos chamados <strong>roteadores</strong> decidem o caminho de cada pacote, como agências dos Correios encaminhando cartas.</p>
<p>Um <strong>protocolo</strong> é um conjunto de regras combinadas para os computadores conseguirem conversar — como o "alô" e o "tchau" numa ligação.</p>` },
        { tipo: 'check', pergunta: 'Para que serve o DNS?', opcoes: ['Para deixar a internet mais rápida', 'Para traduzir nomes de sites (como google.com) em endereços IP', 'Para criptografar senhas'], correta: 1, explicacao: 'DNS é o "catálogo telefônico": transforma o nome que você digita no endereço numérico (IP) do servidor.' },
        { tipo: 'atencao', html: '<strong>Internet</strong> e <strong>web</strong> não são sinônimos. A internet é a rede (a estrada). A web (os sites que você abre no navegador) é um dos serviços que usam essa estrada — e-mail, jogos online e WhatsApp também usam a internet sem serem "a web".' },
        { tipo: 'texto', html: `<p>Agora, as <strong>carreiras</strong>. Quem estuda desenvolvimento de software pode seguir vários caminhos:</p>
<table>
<tr><th>Área</th><th>O que faz</th><th>Ferramentas comuns</th></tr>
<tr><td><strong>Front-end</strong></td><td>A parte que o usuário vê e clica: telas, botões, layout.</td><td>HTML, CSS, JavaScript, React</td></tr>
<tr><td><strong>Back-end</strong></td><td>A parte "da cozinha": regras de negócio, banco de dados, servidores, segurança.</td><td>Node.js, Java, Python, C#, SQL</td></tr>
<tr><td><strong>Full stack</strong></td><td>Faz front-end e back-end.</td><td>Mistura das duas</td></tr>
<tr><td><strong>Mobile</strong></td><td>Aplicativos de celular.</td><td>Kotlin (Android), Swift (iPhone), Flutter, React Native</td></tr>
<tr><td><strong>Dados</strong></td><td>Analisa e organiza dados, cria relatórios e modelos de previsão e de inteligência artificial.</td><td>SQL, Python, Power BI</td></tr>
<tr><td><strong>QA</strong> (<em>Quality Assurance</em>, garantia de qualidade)</td><td>Testa o software, encontra defeitos (<em>bugs</em>) e cria testes automáticos.</td><td>Cypress, Selenium, Jest</td></tr>
<tr><td><strong>DevOps</strong></td><td>Cuida da infraestrutura e automatiza a entrega do software para produção (<em>deploy</em>).</td><td>Linux, Docker, nuvem (AWS, Azure), CI/CD</td></tr>
</table>` },
        { tipo: 'check', pergunta: 'Uma pessoa que cria testes automáticos para encontrar bugs antes do sistema chegar ao cliente trabalha com:', opcoes: ['DevOps', 'Front-end', 'QA'], correta: 2, explicacao: 'QA (garantia de qualidade) é a área focada em testar e garantir que o software funciona como esperado.' },
        { tipo: 'texto', html: `<p>Os níveis de carreira mais comuns no Brasil são:</p>
<ul>
<li><strong>Estagiário</strong>: ainda na faculdade, aprendendo com supervisão.</li>
<li><strong>Júnior</strong>: primeiro emprego, resolve tarefas mais simples com ajuda.</li>
<li><strong>Pleno</strong>: trabalha com autonomia na maioria das tarefas.</li>
<li><strong>Sênior</strong>: resolve problemas complexos, toma decisões técnicas e ensina os outros.</li>
</ul>` },
        { tipo: 'trabalho', html: 'Numa empresa, essas áreas trabalham juntas no mesmo time: o front-end mostra o carrinho de compras, o back-end calcula o frete e grava o pedido no banco, o QA testa se o desconto está certo, e o DevOps coloca a nova versão no ar. Você não precisa escolher sua área agora — a faculdade vai te mostrar um pouco de cada.' },
        { tipo: 'dica', html: 'Comece montando um <strong>portfólio</strong> desde o primeiro semestre: pequenos projetos publicados no GitHub (um site que guarda código) contam muito na hora de conseguir o primeiro estágio.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Qual componente é considerado o "cérebro" do computador, responsável por executar as instruções?', opcoes: ['Memória RAM', 'SSD', 'CPU', 'Monitor'], correta: 2, explicacao: 'A CPU (processador) executa as instruções. A RAM guarda dados temporários, o SSD guarda arquivos permanentes e o monitor é um periférico de saída.', dificuldade: 1 },
    { pergunta: 'Qual a principal característica da memória RAM?', opcoes: ['É permanente e guarda dados mesmo com o computador desligado', 'É temporária e rápida: perde os dados quando o computador desliga', 'É um tipo de processador', 'Só existe em celulares'], correta: 1, explicacao: 'A RAM é rápida, mas volátil: apaga tudo sem energia. Armazenamento permanente é papel do SSD/HD.', dificuldade: 1 },
    { pergunta: 'Qual destes é um exemplo de HARDWARE?', opcoes: ['Windows', 'Teclado', 'Navegador', 'WhatsApp'], correta: 1, explicacao: 'O teclado é uma peça física (periférico de entrada). Windows, navegador e WhatsApp são software.', dificuldade: 1 },
    { pergunta: 'Qual é a função do sistema operacional?', opcoes: ['Apenas mostrar o papel de parede', 'Gerenciar o hardware (memória, CPU, arquivos, periféricos) e permitir que os aplicativos funcionem', 'Substituir a CPU quando ela está ocupada', 'Navegar na internet'], correta: 1, explicacao: 'O SO é o "gerente": distribui CPU e memória entre os programas, cuida de arquivos e periféricos. Navegar é tarefa de um aplicativo (o navegador).', dificuldade: 1 },
    { pergunta: 'Um byte é formado por quantos bits?', opcoes: ['4', '16', '1024', '8'], correta: 3, explicacao: '1 byte = 8 bits. 1024 é a quantidade de bytes em 1 KB (na contagem tradicional).', dificuldade: 1 },
    { pergunta: 'Quanto vale o número binário <code>1010</code> em decimal?', opcoes: ['10', '1010', '5', '12'], correta: 0, explicacao: 'Posições 8, 4, 2, 1 com dígitos 1, 0, 1, 0: 8 + 2 = 10.', dificuldade: 1 },
    { pergunta: 'Como fica o número decimal 5 em binário?', opcoes: ['110', '101', '111', '011'], correta: 1, explicacao: '5 = 4 + 1, então as posições 4 e 1 ficam com 1 e a posição 2 com 0: 101. (110 = 6, 111 = 7, 011 = 3.)', dificuldade: 1 },
    { pergunta: 'Qual destes dispositivos é de ENTRADA?', opcoes: ['Impressora', 'Caixa de som', 'Microfone', 'Monitor'], correta: 2, explicacao: 'O microfone envia dados para o computador (entrada). Impressora, caixa de som e monitor recebem dados do computador (saída).', dificuldade: 1 },
    { pergunta: 'Considerando 1 KB = 1024 bytes, quantos bytes tem um arquivo de 4 KB?', opcoes: ['4000', '4096', '1024', '512'], correta: 1, explicacao: '4 × 1024 = 4096 bytes.', dificuldade: 2 },
    { pergunta: 'Qual é o MAIOR valor que cabe em 1 byte (8 bits), contando a partir de zero?', opcoes: ['8', '128', '256', '255'], correta: 3, explicacao: '8 bits permitem 256 combinações (2 elevado a 8). Como começamos do 0, o maior valor é 255 (11111111).', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>console.log((6).toString(2));</code></pre>', opcoes: ['110', '6', '011', '12'], correta: 0, explicacao: 'toString(2) converte o número para binário. 6 = 4 + 2, ou seja, 110.', dificuldade: 2 },
    { pergunta: 'Qual a diferença entre linguagem compilada e interpretada?', opcoes: ['A compilada é sempre de baixo nível e a interpretada sempre de alto nível', 'A compilada é traduzida inteira antes da execução; a interpretada é traduzida enquanto executa', 'A interpretada não tem erros de sintaxe', 'A compilada só roda na internet'], correta: 1, explicacao: 'O compilador gera um executável antes; o interpretador traduz na hora. O nível (alto/baixo) é outra classificação, independente disso — C é compilada e de alto nível.', dificuldade: 2 },
    { pergunta: 'Por que linguagens de alto nível são mais usadas no dia a dia das empresas?', opcoes: ['Porque rodam sem precisar de CPU', 'Porque são mais próximas da linguagem humana, mais fáceis de ler e manter', 'Porque não precisam ser traduzidas para linguagem de máquina', 'Porque só elas funcionam no Windows'], correta: 1, explicacao: 'Alto nível = mais legível e produtivo. Toda linguagem, no fim, precisa ser traduzida para linguagem de máquina e rodar na CPU.', dificuldade: 2 },
    { pergunta: 'Ao acessar um site, qual é o papel do servidor?', opcoes: ['Mostrar a página na tela do usuário', 'Traduzir o nome do site em IP', 'Receber o pedido e devolver os arquivos da página', 'Guardar a senha do Wi-Fi'], correta: 2, explicacao: 'O servidor responde às requisições enviando HTML, CSS, JS e imagens. Mostrar na tela é papel do navegador; traduzir nome em IP é papel do DNS.', dificuldade: 2 },
    { pergunta: 'Sobre HTTPS, é correto afirmar:', opcoes: ['É o mesmo que DNS', 'É a versão do HTTP com criptografia, protegendo os dados no caminho', 'É uma linguagem de programação', 'É um tipo de cabo de rede'], correta: 1, explicacao: 'HTTPS = HTTP + camada de segurança (criptografia). É o cadeado ao lado do endereço no navegador.', dificuldade: 2 },
    { pergunta: 'Qual área é responsável principalmente pela interface que o usuário vê e clica?', opcoes: ['Back-end', 'Dados', 'DevOps', 'Front-end'], correta: 3, explicacao: 'Front-end cuida das telas. Back-end cuida das regras e banco de dados; DevOps, da infraestrutura e entrega; Dados, da análise de informações.', dificuldade: 2 },
    { pergunta: 'Um celular tem "8 GB de RAM e 256 GB de armazenamento". O que os 256 GB representam?', opcoes: ['A velocidade do processador', 'O espaço permanente para apps, fotos e arquivos', 'A memória usada apenas enquanto os apps rodam', 'A velocidade da internet'], correta: 1, explicacao: 'Armazenamento é a "despensa" permanente. Os 8 GB de RAM são a memória temporária usada pelos apps abertos.', dificuldade: 2 },
    { pergunta: 'Uma internet de 80 Mbps (megabits por segundo) consegue baixar, no máximo, aproximadamente quantos megabytes por segundo?', opcoes: ['80 MB/s', '640 MB/s', '10 MB/s', '8 MB/s'], correta: 2, explicacao: 'Bits ÷ 8 = bytes. 80 ÷ 8 = 10 MB/s. O "b" minúsculo é bit; o "B" maiúsculo é byte.', dificuldade: 3 },
    { pergunta: 'Qual é o binário do número decimal 19?', opcoes: ['10011', '11001', '10101', '10010'], correta: 0, explicacao: '19 = 16 + 2 + 1 → posições 16, 8, 4, 2, 1 = 1, 0, 0, 1, 1 → 10011. (11001 = 25, 10101 = 21, 10010 = 18.)', dificuldade: 3 },
    { pergunta: 'Sobre HTML, qual afirmação está correta?', opcoes: ['É uma linguagem de programação compilada', 'É uma linguagem de marcação que descreve a estrutura da página, sem lógica de decisão', 'É o protocolo que transporta páginas na internet', 'É um sistema operacional para servidores'], correta: 1, explicacao: 'HTML marca a estrutura (títulos, parágrafos, imagens). A lógica fica com o JavaScript; o transporte é com o HTTP.', dificuldade: 3 }
  ],
  desafios: [
    {
      id: 'computacao-d1',
      titulo: 'Bytes para KB',
      enunciado: '<p>Escreva a função <code>bytesParaKB(bytes)</code> que recebe uma quantidade de bytes e <strong>retorna</strong> o valor em kilobytes, considerando 1 KB = 1024 bytes.</p><p>Exemplo: <code>bytesParaKB(2048)</code> retorna <code>2</code>.</p>',
      codigoInicial: 'function bytesParaKB(bytes) {\n  // divida pelo número certo e use return\n}',
      nomeFuncao: 'bytesParaKB',
      testes: [
        { entrada: [1024], esperado: 1 },
        { entrada: [2048], esperado: 2 },
        { entrada: [512], esperado: 0.5 },
        { entrada: [0], esperado: 0 },
        { entrada: [10240], esperado: 10 }
      ],
      dica: 'Basta dividir: return bytes / 1024;',
      solucao: 'function bytesParaKB(bytes) {\n  return bytes / 1024;\n}'
    },
    {
      id: 'computacao-d2',
      titulo: 'Contando os bits ligados',
      enunciado: '<p>Escreva a função <code>contarUns(binario)</code> que recebe um <strong>texto</strong> com um número binário (por exemplo <code>"1011"</code>) e retorna quantos dígitos <code>1</code> ele tem.</p><p>Exemplo: <code>contarUns("1011")</code> retorna <code>3</code>.</p>',
      codigoInicial: 'function contarUns(binario) {\n  let total = 0;\n  // percorra cada caractere do texto\n  return total;\n}',
      nomeFuncao: 'contarUns',
      testes: [
        { entrada: ['1011'], esperado: 3 },
        { entrada: ['0000'], esperado: 0 },
        { entrada: ['11111111'], esperado: 8 },
        { entrada: ['1'], esperado: 1 },
        { entrada: ['10101010'], esperado: 4 }
      ],
      dica: 'Use um laço for de 0 até binario.length e compare binario[i] === "1". Se for, some 1 em total.',
      solucao: 'function contarUns(binario) {\n  let total = 0;\n  for (let i = 0; i < binario.length; i++) {\n    if (binario[i] === "1") {\n      total++;\n    }\n  }\n  return total;\n}'
    }
  ],
  flashcards: [
    { frente: 'Hardware', verso: 'A parte física do computador: peças, placas, periféricos. O que dá para tocar.' },
    { frente: 'Software', verso: 'A parte lógica: programas, que são instruções dizendo ao hardware o que fazer.' },
    { frente: 'CPU (processador)', verso: 'O "cérebro" que executa as instruções e faz os cálculos.' },
    { frente: 'Memória RAM', verso: 'Memória rápida e temporária com o que está em uso agora. Apaga ao desligar.' },
    { frente: 'SSD / HD', verso: 'Armazenamento permanente de arquivos. O SSD não tem peças móveis e é mais rápido que o HD.' },
    { frente: 'Sistema operacional', verso: 'Programa principal que gerencia hardware e aplicativos. Ex.: Windows, Linux, Android.' },
    { frente: 'Bit e byte', verso: 'Bit é um único 0 ou 1. Byte é um grupo de 8 bits.' },
    { frente: '1 KB', verso: '1024 bytes (na contagem tradicional da computação, potência de 2).' },
    { frente: 'Compilada x interpretada', verso: 'Compilada: traduzida inteira antes de rodar (C, Go). Interpretada: traduzida enquanto roda (Python, JavaScript).' },
    { frente: 'Alto nível x baixo nível', verso: 'Alto nível: perto da linguagem humana (JavaScript). Baixo nível: perto da máquina (Assembly).' },
    { frente: 'DNS', verso: 'O "catálogo telefônico" da internet: transforma nomes de sites em endereços IP.' },
    { frente: 'Front-end x back-end', verso: 'Front-end: telas que o usuário vê. Back-end: regras, banco de dados e servidores por trás.' }
  ]
});
