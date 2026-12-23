registrarDisciplina({
  id: 'estruturas-dados',
  nome: 'Estruturas de Dados e Algoritmos',
  semestre: 3,
  icone: '🧱',
  resumo: 'Aprenda a guardar dados do jeito certo e a medir se um algoritmo é rápido ou lento — a base das entrevistas técnicas e de programas que aguentam muitos usuários.',
  aulas: [
    {
      id: 'estruturas-dados-1',
      titulo: 'Complexidade e notação Big O',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Dois programas podem dar a <strong>mesma resposta</strong>, mas um demorar 1 segundo e o outro 1 hora. Quando a lista tem 10 itens, ninguém percebe a diferença. Quando tem 10 milhões, ela vira o problema principal.</p>
<p><strong>Complexidade</strong> é o estudo de <em>como o tempo (ou a memória) de um algoritmo cresce quando a entrada cresce</em>. Não medimos em segundos — porque isso depende do computador — e sim em <strong>número de passos</strong> em relação ao tamanho da entrada, que chamamos de <code>n</code>.</p>` },
        { tipo: 'texto', html: `<p>Para descrever esse crescimento usamos a <strong>notação Big O</strong> (lê-se "big ó", algo como "Ó grande"). Ela fala do <strong>pior caso</strong> e ignora detalhes pequenos. As mais comuns, com analogias:</p>
<ul>
<li><strong>O(1) — constante:</strong> pegar o primeiro livro da pilha. Não importa se a pilha tem 5 ou 5.000 livros: é 1 passo.</li>
<li><strong>O(log n) — logarítmica:</strong> procurar uma palavra no dicionário abrindo no meio e descartando metade a cada vez. Dobrar o dicionário acrescenta só <em>um</em> passo.</li>
<li><strong>O(n) — linear:</strong> procurar sua chave olhando cada gaveta, uma por uma. O dobro de gavetas = o dobro do trabalho.</li>
<li><strong>O(n²) — quadrática:</strong> numa festa, todo mundo aperta a mão de todo mundo. 10 pessoas ≈ 100 apertos; 1.000 pessoas ≈ 1.000.000.</li>
</ul>` },
        { tipo: 'texto', html: `<p>Veja quantos passos cada uma dá conforme <code>n</code> cresce:</p>
<table><tr><th>n</th><th>O(1)</th><th>O(log n)</th><th>O(n)</th><th>O(n²)</th></tr>
<tr><td>10</td><td>1</td><td>~3</td><td>10</td><td>100</td></tr>
<tr><td>1.000</td><td>1</td><td>~10</td><td>1.000</td><td>1.000.000</td></tr>
<tr><td>1.000.000</td><td>1</td><td>~20</td><td>1.000.000</td><td>1.000.000.000.000</td></tr></table>
<p>Repare como O(log n) quase não cresce e como O(n²) explode.</p>` },
        { tipo: 'codigo', codigo: `const lista = [7, 3, 9, 1];

// O(1): um único acesso, não importa o tamanho
console.log("Primeiro:", lista[0]);

// O(n): passa uma vez por cada item
let soma = 0;
for (let i = 0; i < lista.length; i++) {
  soma += lista[i];
}
console.log("Soma:", soma);

// O(n²): um laço dentro do outro, compara todos com todos
let pares = 0;
for (let i = 0; i < lista.length; i++) {
  for (let j = 0; j < lista.length; j++) {
    pares++;
  }
}
console.log("Comparações:", pares); // 4 x 4 = 16`, executavel: true },
        { tipo: 'dica', html: 'Macete rápido: <strong>um laço</strong> que percorre a lista costuma ser O(n); <strong>dois laços aninhados</strong> (um dentro do outro) sobre a mesma lista costumam ser O(n²); algo que <strong>corta o problema pela metade</strong> a cada passo costuma ser O(log n).' },
        { tipo: 'texto', html: `<p>O Big O <strong>ignora constantes</strong>. Um laço que faz 3 coisas por item é O(3n), mas escrevemos só <strong>O(n)</strong>, porque o que importa é o formato do crescimento. Também guardamos só o termo que mais cresce: O(n² + n) vira <strong>O(n²)</strong>.</p>` },
        { tipo: 'check', pergunta: 'Um código tem dois laços "for" separados, um depois do outro (não um dentro do outro), cada um percorrendo a lista inteira. Qual é a complexidade?', opcoes: ['O(n²)', 'O(n)', 'O(1)'], correta: 1, explicacao: 'Dois laços em sequência dão n + n = 2n passos. Ignorando a constante, fica O(n). Seria O(n²) só se um estivesse DENTRO do outro.' },
        { tipo: 'atencao', html: 'Erro comum: achar que um código "rápido no meu computador" é eficiente. Você testou com 20 itens; o cliente vai usar com 2 milhões. Sempre se pergunte: <em>"e se a lista for 1.000 vezes maior?"</em>' },
        { tipo: 'texto', html: `<p>Existe também a <strong>complexidade de espaço</strong>: quanta memória extra o algoritmo usa. Criar uma cópia da lista inteira, por exemplo, gasta O(n) de memória. Muitas vezes trocamos memória por tempo (guardar algo pronto para não recalcular).</p>` },
        { tipo: 'trabalho', html: 'Em entrevistas de emprego para dev é muito comum o entrevistador perguntar <em>"qual a complexidade da sua solução?"</em> e <em>"dá para melhorar?"</em>. No dia a dia, é o Big O que explica por que uma tela que listava 100 clientes funcionava bem e travou quando a empresa chegou a 100 mil.' },
        { tipo: 'check', pergunta: 'Qual destas complexidades cresce MAIS DEVAGAR quando n aumenta?', opcoes: ['O(n)', 'O(n²)', 'O(log n)'], correta: 2, explicacao: 'O(log n) cresce muito devagar: com 1 milhão de itens são cerca de 20 passos. O(n) seria 1 milhão e O(n²) um trilhão.' }
      ]
    },
    {
      id: 'estruturas-dados-2',
      titulo: 'Busca e ordenação',
      minutos: 15,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Buscar</strong> é encontrar um item numa coleção. O jeito mais simples é a <strong>busca linear</strong>: olhar item por item, do começo ao fim, até achar. Funciona em qualquer lista, ordenada ou não, mas é <strong>O(n)</strong>.</p>` },
        { tipo: 'codigo', codigo: `function buscaLinear(lista, alvo) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i] === alvo) return i; // achou: devolve a posição
  }
  return -1; // -1 significa "não encontrei"
}

console.log(buscaLinear([5, 8, 2, 9], 2)); // 2
console.log(buscaLinear([5, 8, 2, 9], 7)); // -1`, executavel: true },
        { tipo: 'texto', html: `<p>Se a lista estiver <strong>ordenada</strong>, dá para fazer muito melhor com a <strong>busca binária</strong> — o jogo do "pensei num número de 1 a 100, maior ou menor?":</p>
<ol><li>Olhe o item do <strong>meio</strong>.</li><li>Se for o alvo, achou.</li><li>Se o alvo for <strong>menor</strong>, descarte a metade da direita; se for <strong>maior</strong>, descarte a da esquerda.</li><li>Repita na metade que sobrou.</li></ol>
<p>Como cada passo corta o problema pela metade, ela é <strong>O(log n)</strong>: 1 milhão de itens em ~20 passos.</p>` },
        { tipo: 'codigo', codigo: `function buscaBinaria(lista, alvo) {
  let inicio = 0;
  let fim = lista.length - 1;
  while (inicio <= fim) {
    const meio = Math.floor((inicio + fim) / 2);
    console.log("Olhando posição", meio, "valor", lista[meio]);
    if (lista[meio] === alvo) return meio;
    if (alvo < lista[meio]) fim = meio - 1;
    else inicio = meio + 1;
  }
  return -1;
}

const ordenada = [1, 3, 5, 7, 9, 11, 13, 15];
console.log("Resultado:", buscaBinaria(ordenada, 11));`, executavel: true },
        { tipo: 'atencao', html: 'A busca binária <strong>só funciona em lista ordenada</strong>. Numa lista bagunçada ela pode descartar justamente a metade onde o item estava e responder "não encontrei" mesmo ele estando lá.' },
        { tipo: 'check', pergunta: 'Em qual lista a busca binária pode ser usada corretamente?', opcoes: ['[9, 2, 7, 4]', '[2, 4, 7, 9]', 'Em qualquer lista'], correta: 1, explicacao: 'A busca binária exige lista ordenada, porque decide qual metade descartar comparando com o item do meio.' },
        { tipo: 'texto', html: `<p><strong>Ordenar</strong> é colocar os itens em ordem. O algoritmo mais fácil de entender é o <strong>bubble sort</strong> (ordenação bolha): percorre a lista comparando vizinhos e troca os que estão fora de ordem. A cada volta, o maior item "sobe" para o fim, como uma bolha. Como tem dois laços aninhados, é <strong>O(n²)</strong>.</p>` },
        { tipo: 'codigo', codigo: `function bubbleSort(original) {
  const lista = [...original]; // cópia, para não estragar a original
  for (let volta = 0; volta < lista.length - 1; volta++) {
    for (let i = 0; i < lista.length - 1 - volta; i++) {
      if (lista[i] > lista[i + 1]) {
        const temp = lista[i];      // troca os dois vizinhos
        lista[i] = lista[i + 1];
        lista[i + 1] = temp;
      }
    }
  }
  return lista;
}

console.log(bubbleSort([5, 1, 4, 2, 8])); // [1, 2, 4, 5, 8]`, executavel: true },
        { tipo: 'texto', html: `<p>Existem algoritmos bem mais rápidos, na casa de <strong>O(n log n)</strong>:</p>
<ul>
<li><strong>Merge sort</strong> (ordenação por intercalação): divide a lista ao meio, ordena cada metade, e depois <em>intercala</em> as duas metades já ordenadas — como juntar dois montes de cartas já em ordem pegando sempre a menor do topo.</li>
<li><strong>Quick sort</strong> (ordenação rápida): escolhe um item como <em>pivô</em>, joga os menores para a esquerda e os maiores para a direita, e repete em cada lado. Em média é O(n log n), mas no pior caso (pivô sempre ruim) vira O(n²).</li>
</ul>` },
        { tipo: 'atencao', html: 'Cuidado com o <code>sort()</code> do JavaScript em números: <code>[10, 9, 1].sort()</code> dá <code>[1, 10, 9]</code>, porque ele compara como <em>texto</em>. Para números use <code>lista.sort((a, b) =&gt; a - b)</code>.' },
        { tipo: 'trabalho', html: 'Na prática você quase nunca escreve um algoritmo de ordenação do zero: usa o <code>sort()</code> da linguagem ou o <code>ORDER BY</code> do banco de dados. Mas saber como funcionam te ajuda a escolher, por exemplo, guardar dados já ordenados para permitir busca binária, e a responder perguntas clássicas de entrevista.' },
        { tipo: 'check', pergunta: 'Qual a complexidade do bubble sort?', opcoes: ['O(n log n)', 'O(log n)', 'O(n²)'], correta: 2, explicacao: 'O bubble sort usa dois laços aninhados sobre a lista, o que dá O(n²). Merge sort e quick sort (em média) é que são O(n log n).' }
      ]
    },
    {
      id: 'estruturas-dados-3',
      titulo: 'Pilha, fila, mapa e conjunto',
      minutos: 15,
      conteudo: [
        { tipo: 'texto', html: `<p>Uma <strong>estrutura de dados</strong> é um jeito organizado de guardar informações para que certas operações fiquem fáceis e rápidas. O array (lista) você já conhece. Agora vamos ver quatro estruturas muito usadas.</p>
<p><strong>Pilha (stack, em inglês)</strong>: pense numa pilha de pratos. Você só coloca e tira pratos <strong>do topo</strong>. O último que entrou é o primeiro que sai — a regra <strong>LIFO</strong> (<em>Last In, First Out</em>, "último a entrar, primeiro a sair"). Em JavaScript, um array com <code>push</code> (empilhar) e <code>pop</code> (desempilhar) já funciona como pilha.</p>` },
        { tipo: 'codigo', codigo: `const pilha = [];
pilha.push("página inicial");
pilha.push("produtos");
pilha.push("carrinho");
console.log("Topo:", pilha[pilha.length - 1]); // carrinho

// Botão "voltar" do navegador: tira do topo
console.log("Voltando de:", pilha.pop()); // carrinho
console.log("Agora estou em:", pilha[pilha.length - 1]); // produtos`, executavel: true },
        { tipo: 'texto', html: `<p><strong>Fila (queue)</strong>: a fila do banco. Quem chega entra <strong>no fim</strong>, quem é atendido sai <strong>da frente</strong>. Regra <strong>FIFO</strong> (<em>First In, First Out</em>, "primeiro a entrar, primeiro a sair"). Com array: <code>push</code> para entrar e <code>shift</code> para sair da frente.</p>` },
        { tipo: 'codigo', codigo: `const fila = [];
fila.push("Ana");
fila.push("Bruno");
fila.push("Carla");
console.log("Atendendo:", fila.shift()); // Ana
console.log("Atendendo:", fila.shift()); // Bruno
console.log("Ainda na fila:", fila);    // ["Carla"]`, executavel: true },
        { tipo: 'check', pergunta: 'O recurso "desfazer" (Ctrl+Z) de um editor desfaz primeiro a ÚLTIMA ação feita. Qual estrutura combina com isso?', opcoes: ['Fila (FIFO)', 'Pilha (LIFO)', 'Conjunto'], correta: 1, explicacao: 'Desfazer sempre pega a ação mais recente: último a entrar, primeiro a sair. É uma pilha.' },
        { tipo: 'texto', html: `<p><strong>Mapa (ou dicionário)</strong>: guarda pares <strong>chave → valor</strong>, como uma agenda onde o nome leva ao telefone. A grande vantagem: achar um valor pela chave é, em média, <strong>O(1)</strong> — não precisa percorrer tudo. Em JavaScript dá para usar um objeto comum <code>{}</code> ou a estrutura <code>Map</code>, que aceita qualquer tipo de chave e tem métodos próprios.</p>` },
        { tipo: 'codigo', codigo: `// Contar quantas vezes cada fruta aparece
const frutas = ["maçã", "banana", "maçã", "uva", "maçã", "banana"];
const contagem = {};
for (const f of frutas) {
  contagem[f] = (contagem[f] || 0) + 1;
}
console.log(contagem); // { maçã: 3, banana: 2, uva: 1 }

// O mesmo com Map
const mapa = new Map();
for (const f of frutas) {
  mapa.set(f, (mapa.get(f) || 0) + 1);
}
console.log("Bananas:", mapa.get("banana")); // 2
console.log("Tem kiwi?", mapa.has("kiwi")); // false`, executavel: true },
        { tipo: 'texto', html: `<p><strong>Conjunto (Set)</strong>: uma coleção que <strong>não aceita repetidos</strong>. Ótimo para remover duplicatas e para perguntar "esse item existe?" rapidinho (<code>has</code>, em média O(1), contra O(n) do <code>includes</code> num array).</p>` },
        { tipo: 'codigo', codigo: `const emails = ["a@x.com", "b@x.com", "a@x.com", "c@x.com"];
const unicos = new Set(emails);
console.log("Quantos únicos:", unicos.size); // 3
console.log("Tem b@x.com?", unicos.has("b@x.com")); // true

// Voltar para array
const listaSemRepetidos = [...unicos];
console.log(listaSemRepetidos);`, executavel: true },
        { tipo: 'dica', html: 'Resumo para decorar: <strong>pilha</strong> = pratos (LIFO); <strong>fila</strong> = fila do banco (FIFO); <strong>mapa</strong> = agenda (chave → valor); <strong>conjunto</strong> = lista de convidados sem nome repetido.' },
        { tipo: 'atencao', html: 'Erro comum: procurar algo com <code>includes</code> dentro de um laço sobre outra lista grande. Isso vira O(n²) escondido. Transforme a lista de busca num <code>Set</code> antes, e cada consulta passa a ser rápida.' },
        { tipo: 'trabalho', html: 'Filas aparecem em sistemas de mensagens (pedidos esperando para serem processados, e-mails na fila de envio). Mapas estão em todo lugar: cache (guardar resultados prontos), contagem de acessos, buscar usuário pelo id. Escolher a estrutura certa é uma decisão diária de um dev.' }
      ]
    },
    {
      id: 'estruturas-dados-4',
      titulo: 'Recursão',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Recursão</strong> é quando uma função <strong>chama a si mesma</strong> para resolver uma versão menor do mesmo problema. Pense em bonecas russas (matrioskas): para chegar na menor, você abre uma boneca, e dentro tem outra igual, só que menor, e repete.</p>
<p>Toda função recursiva precisa de duas partes:</p>
<ul><li><strong>Caso base:</strong> a situação simples em que a função responde direto, <em>sem</em> chamar a si mesma. É o que faz a recursão parar.</li>
<li><strong>Passo recursivo:</strong> a função chama a si mesma com um problema <em>menor</em>, chegando cada vez mais perto do caso base.</li></ul>` },
        { tipo: 'codigo', codigo: `function contagemRegressiva(n) {
  if (n === 0) {            // caso base
    console.log("Fogo! 🚀");
    return;
  }
  console.log(n);
  contagemRegressiva(n - 1); // passo recursivo: problema menor
}

contagemRegressiva(3);`, executavel: true },
        { tipo: 'texto', html: `<p>Exemplo clássico: o <strong>fatorial</strong>. 5! = 5 × 4 × 3 × 2 × 1. Repare que 5! = 5 × 4!, e 4! = 4 × 3!... até chegar em 1! = 1 (caso base).</p>` },
        { tipo: 'codigo', codigo: `function fatorial(n) {
  if (n <= 1) return 1;        // caso base
  return n * fatorial(n - 1);  // passo recursivo
}

console.log(fatorial(5)); // 120
// fatorial(5) = 5 * fatorial(4)
//             = 5 * 4 * fatorial(3)
//             = 5 * 4 * 3 * fatorial(2)
//             = 5 * 4 * 3 * 2 * fatorial(1)
//             = 5 * 4 * 3 * 2 * 1 = 120`, executavel: true },
        { tipo: 'texto', html: `<p>Por baixo dos panos, cada chamada fica guardada numa <strong>pilha de chamadas</strong> (<em>call stack</em>) — exatamente a estrutura pilha da aula anterior. A chamada mais recente é resolvida primeiro e, ao terminar, devolve o resultado para a de baixo.</p>` },
        { tipo: 'atencao', html: 'Esqueceu o caso base (ou o problema não diminui)? A função se chama para sempre, a pilha de chamadas enche e o JavaScript dá o erro <code>Maximum call stack size exceeded</code> — o famoso <strong>stack overflow</strong> ("estouro de pilha"), que inclusive dá nome a um site de perguntas de programação.' },
        { tipo: 'check', pergunta: 'O que acontece com uma função recursiva SEM caso base?', opcoes: ['Ela retorna undefined na primeira chamada', 'Ela se chama indefinidamente até estourar a pilha de chamadas', 'O JavaScript adiciona um caso base automático'], correta: 1, explicacao: 'Sem caso base nada faz a recursão parar; cada chamada ocupa espaço na pilha até dar "Maximum call stack size exceeded".' },
        { tipo: 'codigo', codigo: `// Recursão em estruturas "aninhadas": somar todos os números,
// mesmo dentro de listas dentro de listas
function somaTudo(lista) {
  let total = 0;
  for (const item of lista) {
    if (Array.isArray(item)) total += somaTudo(item); // problema menor
    else total += item;
  }
  return total;
}

console.log(somaTudo([1, [2, 3], [4, [5, 6]]])); // 21`, executavel: true },
        { tipo: 'dica', html: 'Todo problema recursivo pode ser escrito com laço (e vice-versa). Use recursão quando o problema for naturalmente "em camadas": pastas dentro de pastas, comentários com respostas dentro de respostas, menus com submenus, árvores.' },
        { tipo: 'trabalho', html: 'Em empresas, recursão aparece ao percorrer a árvore de pastas de um sistema de arquivos, montar menus com submenus, processar um JSON com objetos dentro de objetos, ou exibir os comentários em cascata de uma rede social.' },
        { tipo: 'check', pergunta: 'Em <code>function f(n) { if (n === 0) return 0; return n + f(n - 1); }</code>, quanto vale <code>f(3)</code>?', opcoes: ['3', '6', '0'], correta: 1, explicacao: 'f(3) = 3 + f(2) = 3 + 2 + f(1) = 3 + 2 + 1 + f(0) = 3 + 2 + 1 + 0 = 6.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'O que a notação Big O descreve?', opcoes: ['O tempo exato em segundos que o programa leva', 'Como o número de passos (ou memória) cresce quando a entrada cresce', 'A quantidade de linhas do código', 'A velocidade do processador'], correta: 1, explicacao: 'Big O descreve o crescimento do custo em função do tamanho da entrada. Não mede segundos (que dependem da máquina), nem linhas de código ou hardware.', dificuldade: 1 },
    { pergunta: 'Acessar <code>lista[0]</code> num array tem qual complexidade?', opcoes: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], correta: 2, explicacao: 'Acessar uma posição pelo índice é um passo só, independentemente do tamanho: O(1).', dificuldade: 1 },
    { pergunta: 'Um laço que percorre uma lista uma única vez, item por item, é normalmente:', opcoes: ['O(n)', 'O(1)', 'O(n²)', 'O(log n)'], correta: 0, explicacao: 'Passar uma vez por cada um dos n itens dá n passos: O(n). O(n²) seria com laços aninhados; O(log n) seria cortando pela metade.', dificuldade: 1 },
    { pergunta: 'Dois laços aninhados (um DENTRO do outro), ambos percorrendo a mesma lista de n itens, dão:', opcoes: ['O(2n)', 'O(n²)', 'O(n)', 'O(log n)'], correta: 1, explicacao: 'Para cada um dos n itens do laço de fora, o de dentro roda n vezes: n × n = n². Se fossem em sequência seria 2n = O(n).', dificuldade: 1 },
    { pergunta: 'Qual é a condição para usar busca binária?', opcoes: ['A lista ter menos de 100 itens', 'A lista ter só números', 'A lista estar ordenada', 'A lista não ter repetidos'], correta: 2, explicacao: 'A busca binária compara com o meio e descarta uma metade; isso só é correto se a lista estiver ordenada. Pode ter textos, repetidos ou ser enorme.', dificuldade: 1 },
    { pergunta: 'Qual a complexidade da busca binária?', opcoes: ['O(n)', 'O(n²)', 'O(1)', 'O(log n)'], correta: 3, explicacao: 'Cada passo corta pela metade o trecho onde o item pode estar, então o número de passos é O(log n).', dificuldade: 1 },
    { pergunta: 'Qual estrutura segue a regra LIFO (último a entrar, primeiro a sair)?', opcoes: ['Fila', 'Pilha', 'Conjunto', 'Mapa'], correta: 1, explicacao: 'Pilha é LIFO, como pratos empilhados. Fila é FIFO. Conjunto e mapa não definem ordem de saída.', dificuldade: 1 },
    { pergunta: 'O que é um <code>Set</code> em JavaScript?', opcoes: ['Uma coleção que não aceita valores repetidos', 'Uma lista sempre ordenada', 'Um par chave e valor', 'Uma função que define variáveis'], correta: 0, explicacao: 'Set é um conjunto: guarda valores únicos. Não ordena automaticamente; pares chave → valor são o Map.', dificuldade: 1 },
    { pergunta: 'O que este código imprime?<pre><code>const f = [];\nf.push(1); f.push(2); f.push(3);\nconsole.log(f.shift());</code></pre>', opcoes: ['3', '2', '1', '[2, 3]'], correta: 2, explicacao: 'shift remove e devolve o PRIMEIRO item (comportamento de fila, FIFO). O primeiro a entrar foi 1.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>const p = [];\np.push("a"); p.push("b"); p.push("c");\np.pop();\nconsole.log(p.pop());</code></pre>', opcoes: ['"a"', '"b"', '"c"', 'undefined'], correta: 1, explicacao: 'O primeiro pop tira "c" (topo). O segundo pop tira "b", que é impresso.', dificuldade: 2 },
    { pergunta: 'Qual é a forma simplificada de O(3n² + 5n + 10)?', opcoes: ['O(n²)', 'O(3n²)', 'O(n)', 'O(18)'], correta: 0, explicacao: 'No Big O ignoramos constantes multiplicadoras e mantemos só o termo que mais cresce: n².', dificuldade: 2 },
    { pergunta: 'Para saber rapidamente se um e-mail já foi cadastrado, entre milhares, a melhor escolha é guardar os e-mails em:', opcoes: ['Um array e usar includes', 'Uma pilha', 'Um Set e usar has', 'Uma fila'], correta: 2, explicacao: 'Set.has é em média O(1). includes num array é O(n). Pilha e fila servem para ordem de entrada/saída, não para consulta.', dificuldade: 2 },
    { pergunta: 'Numa lista ORDENADA de 1.000.000 itens, no máximo quantos passos aproximadamente a busca binária precisa?', opcoes: ['1.000.000', '500.000', '1.000', '20'], correta: 3, explicacao: 'log₂(1.000.000) ≈ 20. Cada passo corta pela metade: 1 milhão → 500 mil → 250 mil → ... → 1 em cerca de 20 passos.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>console.log([10, 9, 1].sort());</code></pre>', opcoes: ['[1, 9, 10]', '[1, 10, 9]', '[10, 9, 1]', '[9, 10, 1]'], correta: 1, explicacao: 'Sem função de comparação, sort compara como texto: "1" < "10" < "9". Por isso fica [1, 10, 9]. Para números, use sort((a, b) => a - b).', dificuldade: 2 },
    { pergunta: 'Qual a ideia principal do merge sort?', opcoes: ['Trocar vizinhos fora de ordem até ninguém mais trocar', 'Dividir a lista ao meio, ordenar cada metade e intercalar as metades ordenadas', 'Escolher itens aleatórios até a lista ficar ordenada', 'Procurar o item do meio e descartar metade'], correta: 1, explicacao: 'Merge sort é "dividir e intercalar". Trocar vizinhos é o bubble sort; procurar o meio e descartar metade é a busca binária.', dificuldade: 2 },
    { pergunta: 'Em uma função recursiva, para que serve o caso base?', opcoes: ['Para deixar a função mais rápida', 'Para parar a recursão, respondendo direto sem chamar a função de novo', 'Para chamar a função duas vezes', 'Para declarar variáveis'], correta: 1, explicacao: 'O caso base é a situação simples respondida diretamente; sem ele a recursão nunca termina.', dificuldade: 1 },
    { pergunta: 'Para contar quantas vezes cada palavra aparece num texto, a estrutura mais adequada é:', opcoes: ['Um mapa (objeto ou Map) palavra → contagem', 'Uma pilha', 'Uma fila', 'Um Set'], correta: 0, explicacao: 'Mapa associa cada palavra (chave) à sua contagem (valor). Set só diz se existe, sem contar; pilha e fila não ajudam aqui.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>function f(n) {\n  if (n <= 0) return 0;\n  return 2 + f(n - 1);\n}\nconsole.log(f(4));</code></pre>', opcoes: ['4', '6', '8', '2'], correta: 2, explicacao: 'f(4) = 2 + f(3) = 2 + 2 + f(2) = ... = 2 + 2 + 2 + 2 + f(0) = 8 + 0 = 8.', dificuldade: 3 },
    { pergunta: 'Um código percorre uma lista de n clientes e, para cada um, usa <code>includes</code> numa outra lista de n bloqueados. Qual a complexidade e como melhorar?', opcoes: ['O(n); já é ótimo', 'O(n²); transformar os bloqueados em Set e usar has deixa em O(n)', 'O(log n); usar busca linear', 'O(1); não há o que melhorar'], correta: 1, explicacao: 'includes é O(n) e roda n vezes: O(n²). Com Set, cada consulta é O(1) em média, e o total fica O(n).', dificuldade: 3 },
    { pergunta: 'Sobre o quick sort, qual afirmação é correta?', opcoes: ['É sempre O(n²)', 'É O(log n) porque divide a lista', 'Em média é O(n log n), mas no pior caso (pivô ruim) pode virar O(n²)', 'Só funciona em listas já ordenadas'], correta: 2, explicacao: 'Quick sort usa um pivô para dividir; em média é O(n log n). Com pivôs sempre ruins (ex.: sempre o menor) degrada para O(n²). Ordenar nunca é O(log n), pois é preciso ao menos olhar cada item.', dificuldade: 3 }
  ],
  desafios: [
    {
      id: 'estruturas-dados-d1',
      titulo: 'Busca binária',
      enunciado: '<p>Escreva a função <code>buscaBinaria(lista, alvo)</code> que recebe uma lista de números <strong>em ordem crescente</strong> e retorna a <strong>posição (índice)</strong> do <code>alvo</code>, ou <code>-1</code> se ele não estiver na lista.</p><p>Use a busca binária: olhe o meio, descarte metade, repita. Exemplo: <code>buscaBinaria([1, 3, 5, 7], 5)</code> → <code>2</code>.</p>',
      codigoInicial: 'function buscaBinaria(lista, alvo) {\n  let inicio = 0;\n  let fim = lista.length - 1;\n  // seu código aqui\n  return -1;\n}',
      nomeFuncao: 'buscaBinaria',
      testes: [
        { entrada: [[1, 3, 5, 7, 9], 7], esperado: 3 },
        { entrada: [[1, 3, 5, 7, 9], 1], esperado: 0 },
        { entrada: [[1, 3, 5, 7, 9], 9], esperado: 4 },
        { entrada: [[1, 3, 5, 7, 9], 4], esperado: -1 },
        { entrada: [[], 3], esperado: -1 },
        { entrada: [[42], 42], esperado: 0 }
      ],
      dica: 'Use um while (inicio <= fim). Calcule meio = Math.floor((inicio + fim) / 2). Se o alvo for menor que lista[meio], faça fim = meio - 1; se for maior, inicio = meio + 1.',
      solucao: 'function buscaBinaria(lista, alvo) {\n  let inicio = 0;\n  let fim = lista.length - 1;\n  while (inicio <= fim) {\n    const meio = Math.floor((inicio + fim) / 2);\n    if (lista[meio] === alvo) return meio;\n    if (alvo < lista[meio]) fim = meio - 1;\n    else inicio = meio + 1;\n  }\n  return -1;\n}'
    },
    {
      id: 'estruturas-dados-d2',
      titulo: 'Inverter uma string',
      enunciado: '<p>Escreva a função <code>inverter(texto)</code> que retorna o texto de trás para frente. Exemplo: <code>inverter("casa")</code> → <code>"asac"</code>.</p><p>Desafio extra: tente fazer de forma <strong>recursiva</strong> (inverter o resto e colocar a primeira letra no final).</p>',
      codigoInicial: 'function inverter(texto) {\n  // seu código aqui\n  return texto;\n}',
      nomeFuncao: 'inverter',
      testes: [
        { entrada: ['casa'], esperado: 'asac' },
        { entrada: ['abc'], esperado: 'cba' },
        { entrada: [''], esperado: '' },
        { entrada: ['a'], esperado: 'a' },
        { entrada: ['ovo'], esperado: 'ovo' },
        { entrada: ['Olá mundo'], esperado: 'odnum álO' }
      ],
      dica: 'Versão com laço: comece com resultado = "" e percorra o texto do último índice até o 0, somando cada letra. Versão recursiva: se o texto for vazio, retorne ""; senão, retorne inverter(texto.slice(1)) + texto[0].',
      solucao: 'function inverter(texto) {\n  if (texto === "") return "";\n  return inverter(texto.slice(1)) + texto[0];\n}'
    },
    {
      id: 'estruturas-dados-d3',
      titulo: 'Parênteses balanceados',
      enunciado: '<p>Escreva <code>balanceado(texto)</code> que retorna <code>true</code> se todos os símbolos <code>( ) [ ] { }</code> do texto abrem e fecham na ordem certa, e <code>false</code> caso contrário. Outros caracteres devem ser ignorados.</p><p>Exemplos: <code>"([]{})"</code> → <code>true</code>; <code>"(]"</code> → <code>false</code>; <code>"(()"</code> → <code>false</code>.</p><p>Use uma <strong>pilha</strong>: ao ver um símbolo de abertura, empilhe; ao ver um de fechamento, o topo da pilha tem que ser o par correspondente.</p>',
      codigoInicial: 'function balanceado(texto) {\n  const pilha = [];\n  // seu código aqui\n  return false;\n}',
      nomeFuncao: 'balanceado',
      testes: [
        { entrada: ['([]{})'], esperado: true },
        { entrada: ['(]'], esperado: false },
        { entrada: ['(()'], esperado: false },
        { entrada: [''], esperado: true },
        { entrada: ['if (a[0] > 1) { b(); }'], esperado: true },
        { entrada: ['())('], esperado: false }
      ],
      dica: 'Crie um mapa de pares: { ")": "(", "]": "[", "}": "{" }. Ao encontrar um fechamento, faça pilha.pop() e compare com o par esperado. No fim, a pilha precisa estar vazia.',
      solucao: 'function balanceado(texto) {\n  const pilha = [];\n  const pares = { ")": "(", "]": "[", "}": "{" };\n  for (const c of texto) {\n    if (c === "(" || c === "[" || c === "{") {\n      pilha.push(c);\n    } else if (pares[c]) {\n      if (pilha.pop() !== pares[c]) return false;\n    }\n  }\n  return pilha.length === 0;\n}'
    },
    {
      id: 'estruturas-dados-d4',
      titulo: 'Contar frequência',
      enunciado: '<p>Escreva <code>frequencia(palavras)</code> que recebe uma lista de palavras e retorna um <strong>objeto</strong> dizendo quantas vezes cada uma aparece.</p><p>Exemplo: <code>frequencia(["a", "b", "a"])</code> → <code>{ "a": 2, "b": 1 }</code>. As chaves devem aparecer na ordem em que cada palavra surge pela primeira vez.</p>',
      codigoInicial: 'function frequencia(palavras) {\n  const contagem = {};\n  // seu código aqui\n  return contagem;\n}',
      nomeFuncao: 'frequencia',
      testes: [
        { entrada: [['a', 'b', 'a']], esperado: { a: 2, b: 1 } },
        { entrada: [['sol', 'lua', 'sol', 'sol', 'mar']], esperado: { sol: 3, lua: 1, mar: 1 } },
        { entrada: [[]], esperado: {} },
        { entrada: [['x']], esperado: { x: 1 } },
        { entrada: [['Oi', 'oi']], esperado: { Oi: 1, oi: 1 } }
      ],
      dica: 'Percorra a lista com for...of e faça contagem[p] = (contagem[p] || 0) + 1. O "|| 0" trata a primeira vez que a palavra aparece.',
      solucao: 'function frequencia(palavras) {\n  const contagem = {};\n  for (const p of palavras) {\n    contagem[p] = (contagem[p] || 0) + 1;\n  }\n  return contagem;\n}'
    }
  ],
  flashcards: [
    { frente: 'Notação Big O', verso: 'Forma de descrever como o tempo ou a memória de um algoritmo cresce conforme a entrada (n) cresce, olhando o pior caso.' },
    { frente: 'O(1)', verso: 'Tempo constante: o mesmo número de passos não importa o tamanho. Ex.: acessar lista[0].' },
    { frente: 'O(n)', verso: 'Tempo linear: cresce na mesma proporção da entrada. Ex.: percorrer a lista uma vez (busca linear).' },
    { frente: 'O(n²)', verso: 'Tempo quadrático: laços aninhados, todos com todos. Ex.: bubble sort.' },
    { frente: 'O(log n)', verso: 'Tempo logarítmico: corta o problema pela metade a cada passo. Ex.: busca binária.' },
    { frente: 'Busca binária', verso: 'Em lista ORDENADA, olha o meio e descarta metade a cada passo. O(log n).' },
    { frente: 'Bubble sort', verso: 'Ordena trocando vizinhos fora de ordem, várias voltas. Simples, mas O(n²).' },
    { frente: 'Merge sort e quick sort', verso: 'Ordenações rápidas, O(n log n) (quick sort em média). Merge: divide e intercala. Quick: separa por um pivô.' },
    { frente: 'Pilha (LIFO)', verso: 'Último a entrar, primeiro a sair. push e pop. Ex.: botão voltar, Ctrl+Z, pilha de chamadas.' },
    { frente: 'Fila (FIFO)', verso: 'Primeiro a entrar, primeiro a sair. push e shift. Ex.: fila de atendimento, fila de mensagens.' },
    { frente: 'Mapa / Set', verso: 'Mapa (objeto ou Map): pares chave → valor, busca rápida pela chave. Set: conjunto sem repetidos, has rápido.' },
    { frente: 'Recursão', verso: 'Função que chama a si mesma com um problema menor. Precisa de caso base, senão estoura a pilha (stack overflow).' }
  ]
});
