registrarDisciplina({
  id: 'rust',
  nome: 'Rust',
  semestre: 6,
  nivel: 3,
  icone: '🦀',
  eletiva: true,
  linguagem: 'Rust',
  resumo: 'Entenda Rust, a linguagem que garante segurança de memória sem coletor de lixo: ownership, borrowing, Option, Result, match, structs e enums — e por que ela é tão querida.',
  aulas: [
    {
      id: 'rust-1',
      titulo: 'Por que Rust? cargo, println!, let e let mut',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Todo programa usa a <strong>memória</strong> do computador para guardar dados. Alguém precisa liberar essa memória quando ela não é mais usada. Existem dois caminhos tradicionais:</p>
<ul>
<li><strong>Coletor de lixo</strong> (<em>garbage collector</em>): um "faxineiro" automático passa de tempos em tempos limpando o que ninguém usa. É o que JavaScript, Java, Go e Python fazem. É confortável, mas o faxineiro gasta tempo e às vezes pausa o programa.</li>
<li><strong>Gerenciamento manual</strong>: o próprio programador libera a memória (C e C++). É rápido, mas um esquecimento causa travamentos e falhas de segurança graves.</li>
</ul>
<p><strong>Rust</strong> criou um terceiro caminho: regras verificadas pelo <strong>compilador</strong> garantem que a memória é liberada na hora certa, <strong>sem coletor de lixo</strong> e sem os erros do modo manual. Resultado: velocidade de C com muito mais segurança.</p>` },
        { tipo: 'texto', html: `<p>Rust vem com o <strong>cargo</strong>, a ferramenta oficial que cria projetos, baixa bibliotecas (chamadas de <em>crates</em>, "caixotes") e compila. Ele faz em Rust o papel que o <code>npm</code> faz no JavaScript.</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `cargo new ola      # cria o projeto "ola"
cd ola
cargo run          # compila e executa
cargo build --release   # compila a versão otimizada` },
        { tipo: 'codigo', legenda: 'Rust', codigo: `fn main() {
    println!("Olá, mundo!");
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá, mundo!` },
        { tipo: 'texto', html: `<p><code>fn</code> declara uma função e <code>main</code> é onde o programa começa. O <code>println!</code> tem uma <strong>exclamação</strong> porque não é uma função comum, e sim uma <strong>macro</strong> (um atalho que gera código na hora de compilar). Na prática, use como o <code>console.log</code>, com <code>{}</code> marcando onde entram os valores. As linhas terminam com <code>;</code>.</p>` },
        { tipo: 'texto', html: `<p>Variáveis são criadas com <code>let</code> e, por padrão, são <strong>imutáveis</strong> (não mudam). Para poder alterar, é preciso pedir explicitamente com <code>let mut</code> (de <em>mutable</em>, mutável).</p>
<p>Tipos básicos: <code>i32</code> (inteiro de 32 bits, o padrão), <code>u32</code> (inteiro sem sinal, só positivos), <code>f64</code> (decimal), <code>bool</code>, <code>char</code> (um caractere) e <code>String</code> (texto). O tipo é inferido, mas pode ser escrito com <code>: tipo</code>.</p>` },
        { tipo: 'codigo', legenda: 'Rust', codigo: `fn main() {
    let nome = "Bia";
    let mut idade: i32 = 19;
    let altura = 1.68;      // f64 inferido

    idade += 1;             // permitido por causa do mut
    println!("{} tem {} anos e {} m", nome, idade, altura);
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Bia tem 20 anos e 1.68 m` },
        { tipo: 'atencao', html: 'Esquecer o <code>mut</code> é o erro mais comum de quem começa: <code>let x = 1; x = 2;</code> não compila ("cannot assign twice to immutable variable" — não é possível atribuir duas vezes a uma variável imutável). A boa notícia: as mensagens de erro do Rust são famosas por serem claras e já sugerem a correção.' },
        { tipo: 'codigo', codigo: `// Em JavaScript, const é o "let" do Rust e let é o "let mut":
const nome = "Bia";   // não muda
let idade = 19;       // muda
idade += 1;
console.log(\`\${nome} tem \${idade} anos\`);`, executavel: true },
        { tipo: 'check', pergunta: 'Como criar em Rust uma variável que pode mudar de valor?', opcoes: ['let x = 5', 'let mut x = 5', 'var x = 5'], correta: 1, explicacao: 'Sem mut, a variável é imutável. var não existe em Rust.' },
        { tipo: 'trabalho', html: 'Rust é eleita há anos a linguagem "mais admirada" na pesquisa do Stack Overflow. Empresas a usam quando precisam de desempenho e segurança juntos: a Microsoft e o Google adotaram Rust em partes do Windows, do Android e do Chrome, e o kernel (núcleo) do Linux aceita código em Rust.' }
      ]
    },
    {
      id: 'rust-2',
      titulo: 'Ownership, borrowing e lifetimes',
      minutos: 16,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Ownership</strong> (posse) é a ideia central do Rust. São três regras:</p>
<ol>
<li>Cada valor tem <strong>um dono</strong> (a variável que o guarda).</li>
<li>Só pode haver <strong>um dono por vez</strong>.</li>
<li>Quando o dono sai de escopo (o bloco <code>{ }</code> termina), o valor é <strong>liberado</strong> automaticamente.</li>
</ol>
<p>Analogia: pense num <strong>livro físico</strong>. Se você dá o livro para um amigo, ele passa a ser o dono — você não tem mais o livro. Em Rust isso se chama <strong>mover</strong> (<em>move</em>).</p>` },
        { tipo: 'codigo', legenda: 'Rust', codigo: `fn main() {
    let a = String::from("livro");
    let b = a;              // o valor MUDOU de dono: agora é de b
    // println!("{}", a);   // ERRO: a não é mais dona do valor
    println!("{}", b);
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `livro` },
        { tipo: 'texto', html: `<p>Isso também vale para funções: passar uma <code>String</code> para uma função <strong>entrega a posse</strong> a ela. Depois da chamada, a variável original não pode mais ser usada. Tipos simples como números (<code>i32</code>, <code>f64</code>, <code>bool</code>) são exceção: eles são <strong>copiados</strong>, porque copiar é barato.</p>` },
        { tipo: 'check', pergunta: 'Depois de let b = a; (com a sendo uma String), o que acontece se você usar a?', opcoes: ['Funciona, a e b são cópias', 'Erro de compilação: o valor foi movido para b', 'a vira uma String vazia'], correta: 1, explicacao: 'A posse foi movida para b. O compilador proíbe usar a depois disso.' },
        { tipo: 'texto', html: `<p>E se eu só quiser <strong>emprestar</strong> o livro? Isso é o <strong>borrowing</strong> (empréstimo), feito com <code>&amp;</code>. Uma <strong>referência</strong> deixa usar o valor sem virar dono:</p>
<ul>
<li><code>&amp;valor</code> — empréstimo <strong>só para leitura</strong>. Pode haver <strong>vários ao mesmo tempo</strong> (várias pessoas lendo o mesmo livro numa biblioteca).</li>
<li><code>&amp;mut valor</code> — empréstimo <strong>com permissão de alterar</strong>. Só pode haver <strong>um por vez</strong> e, enquanto ele existe, ninguém mais pode nem ler (só uma pessoa escreve no caderno de cada vez).</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Rust', codigo: `fn tamanho(texto: &String) -> usize {
    texto.len()                 // só lê
}

fn exclamar(texto: &mut String) {
    texto.push_str("!");        // altera o original
}

fn main() {
    let mut frase = String::from("Olá");
    let n = tamanho(&frase);     // empresta para leitura
    exclamar(&mut frase);        // empresta para alteração
    println!("{} ({} letras antes)", frase, n);
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá! (4 letras antes)` },
        { tipo: 'dica', html: '<code>len()</code> conta <strong>bytes</strong>, não letras: o "á" ocupa 2 bytes em UTF-8, por isso "Olá" dá 4. Sobre empréstimos, decore a regra: <strong>muitos leitores OU um único escritor</strong>, nunca os dois ao mesmo tempo. É isso que impede dois pedaços do programa de bagunçarem o mesmo dado.' },
        { tipo: 'texto', html: `<p><strong>Lifetimes</strong> (tempos de vida) garantem que um empréstimo <strong>nunca dure mais que o dono</strong>. Você não pode emprestar um livro que já foi jogado fora! O compilador confere isso sozinho na maioria das vezes. Quando ele não consegue deduzir, você anota com um apóstrofo, como <code>'a</code>:</p>` },
        { tipo: 'codigo', legenda: 'Rust', codigo: `// "o resultado vive tanto quanto x e y"
fn maior<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}

fn main() {
    println!("{}", maior("banana", "uva"));
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `banana` },
        { tipo: 'atencao', html: 'É normal "brigar com o <strong>borrow checker</strong>" (o verificador de empréstimos do compilador) no começo. Ele recusa código que, em outras linguagens, compilaria e quebraria depois. Leia a mensagem de erro com calma: ela aponta onde o valor foi movido ou emprestado. Usar <code>.clone()</code> (fazer uma cópia) resolve muitos casos enquanto você aprende.' },
        { tipo: 'codigo', codigo: `// Em JavaScript, nada impede duas variáveis de mexerem no mesmo objeto:
const carrinho = { itens: ["pão"] };
const outro = carrinho;      // mesma referência, sem "dono"
outro.itens.push("leite");
console.log(carrinho.itens); // mudou sem você perceber
// Em Rust, o compilador exigiria um &mut explícito e exclusivo.`, executavel: true },
        { tipo: 'check', pergunta: 'Quantas referências &mut para o mesmo valor podem existir ao mesmo tempo?', opcoes: ['Nenhuma', 'Apenas uma', 'Quantas quiser'], correta: 1, explicacao: 'Só um empréstimo mutável por vez (e sem empréstimos de leitura junto). Referências & de leitura podem ser várias.' },
        { tipo: 'trabalho', html: 'Os erros que ownership e borrowing evitam — usar memória já liberada, dois trechos alterando o mesmo dado ao mesmo tempo — estão por trás de cerca de 70% das falhas de segurança graves em softwares como Windows e Chrome, segundo a Microsoft e o Google. Por isso empresas trocam C/C++ por Rust em partes críticas.' }
      ]
    },
    {
      id: 'rust-3',
      titulo: 'Option, Result, match, structs e enums',
      minutos: 15,
      conteudo: [
        { tipo: 'texto', html: `<p>Rust <strong>não tem null</strong>. Quando um valor pode faltar, usa-se o <strong>enum</strong> <code>Option</code>, que tem duas variantes: <code>Some(valor)</code> (tem algo) ou <code>None</code> (não tem). O compilador obriga você a tratar os dois casos — adeus ao erro "undefined is not a function".</p>
<p>Para operações que podem falhar, usa-se <code>Result</code>: <code>Ok(valor)</code> em caso de sucesso ou <code>Err(erro)</code> em caso de falha.</p>` },
        { tipo: 'texto', html: `<p>O <code>match</code> é como um <code>switch</code> turbinado: compara um valor com padrões e <strong>precisa cobrir todos os casos</strong> (o compilador reclama se faltar algum). O <code>_</code> significa "qualquer outro".</p>` },
        { tipo: 'codigo', legenda: 'Rust', codigo: `fn dividir(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        Err(String::from("divisão por zero"))
    } else {
        Ok(a / b)
    }
}

fn main() {
    match dividir(10.0, 2.0) {
        Ok(r) => println!("Resultado: {}", r),
        Err(e) => println!("Erro: {}", e),
    }

    let numeros = vec![10, 20, 30];
    match numeros.get(5) {      // get devolve Option
        Some(n) => println!("Achei {}", n),
        None => println!("Posição não existe"),
    }
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Resultado: 5
Posição não existe` },
        { tipo: 'dica', html: 'Repare que a função <code>dividir</code> não tem <code>return</code>: em Rust, a <strong>última expressão sem ponto e vírgula</strong> é o valor retornado. E o operador <code>?</code> no fim de uma chamada (<code>let x = ler()?;</code>) devolve o erro automaticamente para quem chamou, encurtando muito o código.' },
        { tipo: 'atencao', html: 'Existe um atalho perigoso: <code>.unwrap()</code> abre um Option/Result e, se for <code>None</code> ou <code>Err</code>, o programa <strong>entra em pânico</strong> (<em>panic</em>: para com erro). Use em testes e protótipos, mas no código de verdade prefira <code>match</code>, <code>if let</code> ou <code>?</code>.' },
        { tipo: 'check', pergunta: 'Qual variante de Option representa a ausência de valor?', opcoes: ['null', 'None', 'Err'], correta: 1, explicacao: 'Option é Some(valor) ou None. null não existe em Rust e Err pertence ao Result.' },
        { tipo: 'texto', html: `<p><strong>Structs</strong> agrupam dados (como um objeto) e os métodos ficam num bloco <code>impl</code> (implementação). O <code>&amp;self</code> é o "this" emprestado. <strong>Enums</strong> definem um tipo que é <strong>uma entre várias opções</strong> — e cada opção pode carregar dados diferentes.</p>` },
        { tipo: 'codigo', legenda: 'Rust', codigo: `struct Retangulo {
    largura: f64,
    altura: f64,
}

impl Retangulo {
    fn area(&self) -> f64 {
        self.largura * self.altura
    }
}

enum Pagamento {
    Pix,
    Cartao(u32),          // número de parcelas
    Dinheiro { troco: f64 },
}

fn descrever(p: Pagamento) -> String {
    match p {
        Pagamento::Pix => String::from("Pix"),
        Pagamento::Cartao(n) => format!("Cartão em {}x", n),
        Pagamento::Dinheiro { troco } => format!("Dinheiro, troco {}", troco),
    }
}

fn main() {
    let r = Retangulo { largura: 3.0, altura: 2.0 };
    println!("Área: {}", r.area());
    println!("{}", descrever(Pagamento::Cartao(3)));
}` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Área: 6
Cartão em 3x` },
        { tipo: 'codigo', codigo: `// Em JavaScript imitaríamos o enum com objetos e um campo "tipo",
// mas nada garante que todos os casos foram tratados:
function descrever(p) {
  switch (p.tipo) {
    case "pix": return "Pix";
    case "cartao": return \`Cartão em \${p.parcelas}x\`;
    // esqueceu "dinheiro"? O JS não avisa. O match do Rust avisaria.
  }
}
console.log(descrever({ tipo: "cartao", parcelas: 3 }));
console.log(descrever({ tipo: "dinheiro", troco: 5 }));`, executavel: true },
        { tipo: 'texto', html: `<p><strong>Onde Rust é usado:</strong></p>
<ul>
<li><strong>Programação de sistemas</strong>: partes de sistemas operacionais, navegadores (Firefox, Chrome) e drivers.</li>
<li><strong>WebAssembly</strong> (formato que roda código rápido dentro do navegador): Rust é uma das linguagens mais usadas para isso.</li>
<li><strong>Ferramentas de alta performance</strong>: muitas ferramentas modernas do próprio ecossistema JavaScript e Python (empacotadores, formatadores, gerenciadores de pacotes) foram reescritas em Rust para ficarem muito mais rápidas.</li>
<li>Serviços de back-end e infraestrutura que precisam de velocidade (Discord, Cloudflare, AWS).</li>
</ul>` },
        { tipo: 'check', pergunta: 'O que acontece se um match não cobrir todas as variantes de um enum?', opcoes: ['Ignora as que faltam', 'Erro de compilação', 'Usa a primeira variante'], correta: 1, explicacao: 'O match do Rust precisa ser exaustivo. Se faltar caso, o código não compila (a não ser que você use _ para "o resto").' },
        { tipo: 'trabalho', html: 'Vagas de Rust ainda são menos numerosas que as de JavaScript ou Java, mas crescem em áreas como infraestrutura, blockchain, segurança e ferramentas de desenvolvimento. Mesmo sem trabalhar com Rust, aprender ownership e borrowing muda sua forma de pensar sobre memória em qualquer linguagem.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Qual é a principal promessa do Rust?', opcoes: ['Ser a linguagem mais fácil de aprender', 'Segurança de memória sem coletor de lixo', 'Rodar só no navegador', 'Não precisar de compilador'], correta: 1, explicacao: 'Rust garante segurança de memória em tempo de compilação, sem garbage collector. Não é a mais fácil, roda fora do navegador e é compilada.', dificuldade: 1 },
    { pergunta: 'Qual ferramenta cria projetos, baixa bibliotecas e compila código Rust?', opcoes: ['npm', 'pip', 'cargo', 'maven'], correta: 2, explicacao: 'cargo é o gerenciador oficial do Rust. npm é do JavaScript, pip do Python e maven do Java.', dificuldade: 1 },
    { pergunta: 'Por que <code>println!</code> tem uma exclamação?', opcoes: ['Para gritar o texto', 'Porque é uma macro, não uma função comum', 'Porque o texto é obrigatório', 'Para negar o resultado'], correta: 1, explicacao: 'Em Rust, o ! indica uma macro: código gerado em tempo de compilação. Não tem relação com negação nem ênfase.', dificuldade: 1 },
    { pergunta: 'O que acontece com este código?<pre>let x = 5;\nx = 6;</pre>', opcoes: ['x passa a valer 6', 'Erro: x é imutável', 'x vira 11', 'Cria um segundo x'], correta: 1, explicacao: 'Variáveis são imutáveis por padrão em Rust. Seria preciso let mut x = 5 para poder alterar.', dificuldade: 1 },
    { pergunta: 'Qual palavra-chave declara uma função em Rust?', opcoes: ['function', 'func', 'def', 'fn'], correta: 3, explicacao: 'Rust usa fn. function é do JavaScript, func do Go e Swift, def do Python.', dificuldade: 1 },
    { pergunta: 'O que este código imprime?<pre>let mut total = 1;\ntotal += 2;\ntotal *= 3;\nprintln!("{}", total);</pre>', opcoes: ['6', '7', '9', '1'], correta: 2, explicacao: 'total começa em 1, vira 3 (1 + 2) e depois 9 (3 × 3). As {} são substituídas pelo valor.', dificuldade: 2 },
    { pergunta: 'Sobre ownership, qual afirmação está correta?', opcoes: ['Um valor pode ter vários donos ao mesmo tempo', 'Cada valor tem um único dono e é liberado quando o dono sai de escopo', 'O coletor de lixo decide quem é o dono', 'Só funciona com números'], correta: 1, explicacao: 'Regras do ownership: um dono por vez e liberação automática ao sair de escopo. Rust não tem coletor de lixo.', dificuldade: 2 },
    { pergunta: 'Após <code>let a = String::from("oi"); let b = a;</code>, o que é verdade?', opcoes: ['a e b são cópias independentes', 'O valor foi movido para b e a não pode mais ser usada', 'b é uma referência para a', 'O código não compila'], correta: 1, explicacao: 'Strings são movidas na atribuição: a posse passa para b. Usar a depois disso dá erro de compilação (mas a linha em si compila).', dificuldade: 2 },
    { pergunta: 'O que significa <code>&amp;texto</code> numa chamada de função?', opcoes: ['Concatena textos', 'Empresta o valor para leitura, sem entregar a posse', 'Apaga o texto', 'Move a posse para a função'], correta: 1, explicacao: '& cria uma referência (empréstimo imutável). A posse continua com o dono original.', dificuldade: 2 },
    { pergunta: 'Qual combinação de empréstimos é PERMITIDA ao mesmo tempo para o mesmo valor?', opcoes: ['Duas referências &amp;mut', 'Uma &amp;mut e uma &amp;', 'Várias referências &amp; (só leitura)', 'Uma &amp;mut e várias &amp;'], correta: 2, explicacao: 'A regra é: muitos leitores (&) OU um único escritor (&mut), nunca misturados. Por isso só várias & ao mesmo tempo são permitidas.', dificuldade: 3 },
    { pergunta: 'Para que servem os lifetimes (como <code>\'a</code>)?', opcoes: ['Para medir o tempo de execução', 'Para garantir que uma referência não viva mais que o valor emprestado', 'Para agendar tarefas', 'Para criar variáveis globais'], correta: 1, explicacao: 'Lifetimes descrevem por quanto tempo referências são válidas, impedindo referências para valores já liberados.', dificuldade: 3 },
    { pergunta: 'Como Rust representa um valor que pode estar ausente?', opcoes: ['null', 'undefined', 'Option, com Some(valor) ou None', 'Result, com Ok ou Err'], correta: 2, explicacao: 'Rust não tem null/undefined; usa Option. Result é para operações que podem falhar com erro.', dificuldade: 1 },
    { pergunta: 'Uma função que lê um arquivo e pode falhar normalmente retorna:', opcoes: ['Option', 'Result', 'bool', 'String sempre'], correta: 1, explicacao: 'Result traz Ok(valor) no sucesso ou Err(erro) explicando a falha. Option só diz se há ou não valor, sem o motivo.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre>let n = 3;\nlet texto = match n {\n    1 => "um",\n    2 | 3 => "dois ou três",\n    _ => "outro",\n};\nprintln!("{}", texto);</pre>', opcoes: ['um', 'dois ou três', 'outro', 'Erro: match sem default'], correta: 1, explicacao: 'O padrão 2 | 3 casa com 2 ou 3. O _ cobre os demais casos, então o match é exaustivo e compila.', dificuldade: 2 },
    { pergunta: 'Em qual destas áreas Rust é especialmente usado?', opcoes: ['Planilhas de escritório', 'WebAssembly e ferramentas de alta performance', 'Somente sites estáticos em HTML', 'Somente scripts de automação no Excel'], correta: 1, explicacao: 'Rust brilha em sistemas, WebAssembly e ferramentas que precisam de velocidade. As outras opções não são seu foco.', dificuldade: 1 }
  ],
  desafios: [],
  praticas: [
    {
      id: 'rust-p1',
      titulo: 'Contador mutável',
      enunciado: '<p>Complete o programa: declare a função principal, crie um contador que pode mudar e imprima o valor.</p>',
      legenda: 'Rust',
      codigo: '[[0]] main() {\n    let [[1]] contador = 0;\n    contador += 1;\n    [[2]]("Contador: {}", contador);\n}',
      respostas: [['fn'], ['mut'], ['println!']],
      explicacao: 'fn declara a função, mut permite alterar a variável e println! (macro, com exclamação) imprime.'
    },
    {
      id: 'rust-p2',
      titulo: 'Emprestando em vez de mover',
      enunciado: '<p>Complete para que a função apenas LEIA o texto e a outra o ALTERE, sem tirar a posse de <code>nome</code>.</p>',
      legenda: 'Rust',
      codigo: 'fn mostrar(t: [[0]]String) {\n    println!("{}", t);\n}\n\nfn gritar(t: [[1]] String) {\n    t.push_str("!!!");\n}\n\nfn main() {\n    let mut nome = String::from("Rust");\n    mostrar(&nome);\n    gritar(&mut nome);\n}',
      respostas: [['&'], ['&mut']],
      explicacao: '&String é um empréstimo só de leitura; &mut String permite alterar o original. Em nenhum dos casos a posse sai de main.'
    },
    {
      id: 'rust-p3',
      titulo: 'Tratando um Option com match',
      enunciado: '<p>Complete o <code>match</code> que trata o resultado de buscar um item na lista.</p>',
      legenda: 'Rust',
      codigo: 'let frutas = vec!["maçã", "uva"];\n[[0]] frutas.get(1) {\n    [[1]](f) => println!("Achei {}", f),\n    [[2]] => println!("Não existe"),\n}',
      respostas: [['match'], ['Some'], ['None']],
      explicacao: 'get devolve um Option: Some(valor) quando a posição existe e None quando não existe. O match trata os dois casos.'
    }
  ],
  flashcards: [
    { frente: 'Rust', verso: 'Linguagem compilada focada em desempenho e segurança de memória, sem coletor de lixo.' },
    { frente: 'cargo', verso: 'Ferramenta oficial do Rust: cria projetos (cargo new), roda (cargo run) e baixa crates (bibliotecas).' },
    { frente: 'let x let mut', verso: 'let cria variável imutável (padrão); let mut cria variável que pode mudar.' },
    { frente: 'println!', verso: 'Macro (por isso o !) que imprime uma linha; {} marca onde entram os valores.' },
    { frente: 'Ownership', verso: 'Cada valor tem um único dono; ao sair de escopo, o valor é liberado. Atribuir uma String move a posse.' },
    { frente: 'Borrowing (& e &mut)', verso: 'Empréstimo sem tirar a posse: várias & (leitura) OU uma única &mut (alteração).' },
    { frente: 'Lifetime', verso: 'Garante que uma referência não viva mais que o valor emprestado. Anotado como \'a.' },
    { frente: 'Option', verso: 'Valor que pode faltar: Some(valor) ou None. Rust não tem null.' },
    { frente: 'Result', verso: 'Resultado que pode falhar: Ok(valor) ou Err(erro). O operador ? repassa o erro.' },
    { frente: 'match', verso: 'Compara um valor com padrões; precisa cobrir todos os casos (_ = qualquer outro).' }
  ]
});
