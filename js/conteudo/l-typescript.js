registrarDisciplina({
  id: 'typescript',
  nome: 'TypeScript',
  semestre: 3,
  nivel: 2,
  icone: '🔷',
  eletiva: true,
  linguagem: 'TypeScript',
  resumo: 'JavaScript com tipos: o compilador avisa dos erros antes do programa rodar. É o padrão em muitas empresas que usam React e Node.',
  aulas: [
    {
      id: 'typescript-1',
      titulo: 'O que é TypeScript e por que as empresas usam',
      minutos: 10,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>TypeScript</strong> é JavaScript com <strong>tipos</strong>. Ele foi criado pela Microsoft em 2012 e é um "superconjunto" do JavaScript: <strong>todo código JavaScript válido também é TypeScript válido</strong>. A diferença é que você pode (e deve) dizer qual é o tipo de cada coisa: este valor é um número, aquele é um texto, aquela função recebe uma lista.</p>
<p>Pense numa tomada com formato padrão: o plugue errado nem encaixa. O TypeScript faz isso com o seu código: se você tentar passar um texto onde se espera um número, ele reclama <strong>antes</strong> de o programa rodar.</p>` },
        { tipo: 'texto', html: `<p>Lembra deste tipo de erro em JavaScript?</p>` },
        { tipo: 'codigo', executavel: true, codigo: `function somar(a, b) {
  return a + b;
}
// Alguém passou um texto sem querer (veio de um formulário, por exemplo)
console.log(somar(10, "5")); // "105" — e não 15!` },
        { tipo: 'texto', html: `<p>O JavaScript aceita tudo calado e o erro só aparece quando um cliente reclama. Em TypeScript, a mesma função fica assim:</p>` },
        { tipo: 'codigo', legenda: 'TypeScript', codigo: `function somar(a: number, b: number): number {
  return a + b;
}

somar(10, 5);    // ok
somar(10, "5");  // ERRO: o argumento do tipo 'string' não pode ser
                 // atribuído ao parâmetro do tipo 'number'.` },
        { tipo: 'check', pergunta: 'Quando o TypeScript avisa que você passou um texto onde se esperava um número?', opcoes: ['Só quando o usuário clicar no botão', 'Antes de rodar, na hora de compilar (e já no editor)', 'Nunca, ele só deixa o código mais bonito'], correta: 1, explicacao: 'A grande vantagem é pegar o erro antes de o programa rodar: no editor (sublinhado vermelho) e na compilação.' },
        { tipo: 'texto', html: `<p><strong>Compilação:</strong> o navegador e o Node não entendem TypeScript diretamente. Por isso existe o <code>tsc</code> (TypeScript Compiler, o "compilador"), que confere os tipos e gera um arquivo <code>.js</code> comum, sem os tipos. Esse processo de transformar TS em JS se chama <strong>compilar</strong> (ou "transpilar").</p>
<ul>
<li>Arquivos TypeScript terminam em <code>.ts</code> (ou <code>.tsx</code> quando têm JSX, do React).</li>
<li>As configurações do projeto ficam no arquivo <code>tsconfig.json</code>.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `npm install -D typescript   # instala o TypeScript no projeto
npx tsc --init              # cria o tsconfig.json
npx tsc app.ts              # confere os tipos e gera app.js
node app.js                 # roda o JavaScript gerado` },
        { tipo: 'atencao', html: 'Os tipos <strong>somem</strong> depois da compilação. O TypeScript protege você enquanto escreve, mas não confere dados em tempo de execução. Se uma API externa devolver um texto onde você declarou número, o TS não vai perceber sozinho.' },
        { tipo: 'trabalho', html: 'Grande parte das vagas de front-end e Node.js no Brasil pede TypeScript. Em projetos grandes, com vários devs, os tipos funcionam como uma documentação que nunca fica desatualizada: o editor mostra o que cada função espera e autocompleta os campos dos objetos.' },
        { tipo: 'dica', html: 'Quer testar sem instalar nada? Procure o "TypeScript Playground" no site oficial: você digita TS de um lado e vê o JS gerado do outro.' }
      ]
    },
    {
      id: 'typescript-2',
      titulo: 'Tipos básicos, inferência, union types e interfaces',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Uma <strong>anotação de tipo</strong> é o <code>: tipo</code> depois do nome. Os tipos básicos são os mesmos valores que você já conhece do JavaScript:</p>
<ul>
<li><code>number</code> — números (inteiros e decimais).</li>
<li><code>string</code> — textos.</li>
<li><code>boolean</code> — <code>true</code> ou <code>false</code>.</li>
<li><code>null</code> e <code>undefined</code>.</li>
<li><code>any</code> — "qualquer coisa"; desliga a verificação (evite!).</li>
</ul>` },
        { tipo: 'codigo', legenda: 'TypeScript', codigo: `let nome: string = "Ana";
let idade: number = 28;
let ativo: boolean = true;

idade = "vinte e oito"; // ERRO: 'string' não é atribuível a 'number'` },
        { tipo: 'texto', html: `<p><strong>Inferência:</strong> você não precisa anotar tudo. Se você escreve <code>let cidade = "Recife"</code>, o TypeScript <strong>deduz</strong> (infere) que <code>cidade</code> é <code>string</code> e já protege a variável. Na prática, anota-se parâmetros de funções e deixa-se o TS inferir o resto.</p>` },
        { tipo: 'codigo', legenda: 'TypeScript', codigo: `let cidade = "Recife";   // inferido: string
cidade = 42;             // ERRO, mesmo sem anotação

let notas: number[] = [7, 8.5, 10];  // array de números
let nomes = ["Ana", "Bia"];          // inferido: string[]
notas.push("nove");                  // ERRO` },
        { tipo: 'check', pergunta: 'Em <code>let total = 0;</code>, qual é o tipo de <code>total</code>?', opcoes: ['any', 'number', 'Nenhum, precisa anotar'], correta: 1, explicacao: 'O TypeScript infere o tipo pelo valor inicial: 0 é número, então total é number.' },
        { tipo: 'texto', html: `<p><strong>Union types</strong> (tipos de união) usam a barra <code>|</code> para dizer "pode ser isto OU aquilo". Também servem para limitar a valores exatos:</p>` },
        { tipo: 'codigo', legenda: 'TypeScript', codigo: `let id: number | string;
id = 10;       // ok
id = "A-10";   // ok

let status: "pendente" | "pago" | "cancelado";
status = "pago";      // ok
status = "aprovado";  // ERRO: não está na lista` },
        { tipo: 'texto', html: `<p>Para descrever o <strong>formato de um objeto</strong>, use <code>interface</code> ou <code>type</code>. Um campo com <code>?</code> é <strong>opcional</strong> (pode faltar):</p>` },
        { tipo: 'codigo', legenda: 'TypeScript', codigo: `interface Usuario {
  nome: string;
  email: string;
  telefone?: string;   // opcional
}

type Produto = {
  nome: string;
  preco: number;
};

const u: Usuario = { nome: "Ana", email: "ana@ex.com" }; // ok, sem telefone
const p: Produto = { nome: "Café" };  // ERRO: falta a propriedade 'preco'` },
        { tipo: 'texto', html: `<p><strong>type x interface:</strong> para objetos, os dois fazem quase o mesmo. Diferenças práticas:</p>
<ul>
<li><code>interface</code> só descreve objetos e pode ser <strong>estendida</strong> com <code>extends</code>.</li>
<li><code>type</code> também cria apelidos para uniões e outros tipos: <code>type Status = "pendente" | "pago"</code> — isso uma interface não faz.</li>
</ul>
<p>Regra comum nas equipes: <code>interface</code> para objetos, <code>type</code> para uniões. O importante é seguir o padrão do projeto.</p>` },
        { tipo: 'atencao', html: 'Fugir dos erros com <code>any</code> é a armadilha número um de iniciante. Um código cheio de <code>any</code> é só JavaScript com mais trabalho. Se não sabe o tipo, prefira <code>unknown</code>, que obriga você a conferir antes de usar.' },
        { tipo: 'trabalho', html: 'Quando o back-end muda o formato de uma resposta (por exemplo, troca <code>nome</code> por <code>nomeCompleto</code>), basta atualizar a interface e o compilador aponta todos os lugares do front-end que precisam mudar. Sem TS, você descobriria isso em produção.' }
      ]
    },
    {
      id: 'typescript-3',
      titulo: 'Funções tipadas, generics e erros do compilador',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Em funções, você anota os <strong>parâmetros</strong> e, se quiser, o <strong>retorno</strong> (depois dos parênteses). Funções que não retornam nada usam <code>void</code>. Parâmetros opcionais também usam <code>?</code>.</p>` },
        { tipo: 'codigo', legenda: 'TypeScript', codigo: `function saudacao(nome: string, titulo?: string): string {
  if (titulo) return "Olá, " + titulo + " " + nome;
  return "Olá, " + nome;
}

const dobro = (n: number): number => n * 2;

function registrar(msg: string): void {
  console.log("[log] " + msg);
}

console.log(saudacao("Silva", "Dra."));
console.log(dobro(21));` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá, Dra. Silva
42` },
        { tipo: 'texto', html: `<p><strong>Generics</strong> (genéricos) são "tipos como parâmetro". Imagine uma função que devolve o primeiro item de qualquer lista. Com <code>any</code> você perde a informação do tipo; com um generic <code>&lt;T&gt;</code>, o TypeScript lembra:</p>` },
        { tipo: 'codigo', legenda: 'TypeScript', codigo: `function primeiro<T>(lista: T[]): T | undefined {
  return lista[0];
}

const n = primeiro([10, 20, 30]);     // n é number | undefined
const s = primeiro(["a", "b"]);       // s é string | undefined

// Generics que você já vai ver por aí:
const ids: Array<number> = [1, 2, 3];          // igual a number[]
const promessa: Promise<string> = Promise.resolve("ok");` },
        { tipo: 'check', pergunta: 'Em <code>function primeiro&lt;T&gt;(lista: T[]): T</code>, o que é <code>T</code>?', opcoes: ['Um tipo fixo chamado T', 'Um parâmetro de tipo, trocado pelo tipo real em cada chamada', 'Uma abreviação de "texto"'], correta: 1, explicacao: 'T é um parâmetro de tipo: se a lista é de números, T vira number; se é de textos, vira string.' },
        { tipo: 'texto', html: `<p><strong>TypeScript no mundo real:</strong></p>
<ul>
<li><strong>React:</strong> os componentes ficam em <code>.tsx</code> e as <em>props</em> (dados que o componente recebe) são descritas com interface.</li>
<li><strong>Node.js:</strong> servidores com Express ou NestJS tipam requisições, respostas e dados do banco.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'TypeScript', codigo: `// React (arquivo Botao.tsx)
interface BotaoProps {
  texto: string;
  desabilitado?: boolean;
}

function Botao({ texto, desabilitado }: BotaoProps) {
  return <button disabled={desabilitado}>{texto}</button>;
}

<Botao texto="Salvar" />        // ok
<Botao />                        // ERRO: falta 'texto'` },
        { tipo: 'texto', html: `<p><strong>Erros comuns do compilador</strong> e o que significam:</p>
<ul>
<li><em>"Type 'string' is not assignable to type 'number'"</em> — você colocou um valor do tipo errado.</li>
<li><em>"Property 'x' does not exist on type 'Y'"</em> — o campo não existe (muitas vezes é erro de digitação).</li>
<li><em>"Object is possibly 'undefined'"</em> — o valor pode não existir; confira com <code>if</code> antes de usar.</li>
<li><em>"Parameter 'x' implicitly has an 'any' type"</em> — faltou anotar o tipo do parâmetro.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'TypeScript', codigo: `const achado = [3, 8, 12].find(n => n > 5); // number | undefined
console.log(achado.toFixed(2));   // ERRO: Object is possibly 'undefined'

if (achado !== undefined) {
  console.log(achado.toFixed(2)); // ok: aqui o TS sabe que é number
}` },
        { tipo: 'atencao', html: 'Não "cale" o compilador com <code>as any</code> ou <code>// @ts-ignore</code> só para o erro sumir. Na maioria das vezes ele encontrou um bug de verdade, como um valor que pode ser <code>undefined</code>.' },
        { tipo: 'trabalho', html: 'Em muitas empresas, o pipeline de CI (a esteira automática que testa cada mudança) roda <code>tsc --noEmit</code>, que só confere os tipos sem gerar arquivos. Se houver erro de tipo, o seu código não pode ser integrado ao projeto.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'O que é TypeScript?', opcoes: ['Uma linguagem totalmente diferente do JavaScript', 'JavaScript com tipos, que é compilado para JavaScript', 'Um banco de dados da Microsoft', 'Um framework de CSS'], correta: 1, explicacao: 'TypeScript é um superconjunto do JavaScript que adiciona tipos e é compilado para JS. Não é outra linguagem do zero, nem banco, nem CSS.', dificuldade: 1 },
    { pergunta: 'Qual ferramenta transforma arquivos .ts em .js?', opcoes: ['npm', 'node', 'tsc', 'git'], correta: 2, explicacao: 'tsc é o compilador do TypeScript. npm instala pacotes, node roda JS e git controla versões.', dificuldade: 1 },
    { pergunta: 'Qual é a anotação correta para uma variável de texto?', opcoes: ['let nome: string = "Ana";', 'let nome = string "Ana";', 'string nome = "Ana";', 'let nome: text = "Ana";'], correta: 0, explicacao: 'A anotação vem depois do nome, com dois-pontos: nome: string. "text" não é um tipo do TS e as outras formas são sintaxe de outras linguagens.', dificuldade: 1 },
    { pergunta: 'Como se declara um array de números?', opcoes: ['let n: number = [1, 2];', 'let n: [number] = [1, 2];', 'let n: array = [1, 2];', 'let n: number[] = [1, 2];'], correta: 3, explicacao: 'number[] (ou Array<number>) é array de números. [number] seria uma tupla de exatamente 1 item; number sozinho é um único número; "array" não é tipo válido.', dificuldade: 1 },
    { pergunta: 'O que significa o <code>?</code> em <code>telefone?: string</code>?', opcoes: ['O campo é obrigatório', 'O campo é opcional e pode faltar', 'O campo pode ser qualquer tipo', 'O campo é secreto'], correta: 1, explicacao: 'O ? marca uma propriedade opcional: o objeto é válido com ou sem ela.', dificuldade: 1 },
    { pergunta: 'Os tipos do TypeScript existem no arquivo .js gerado?', opcoes: ['Sim, o navegador confere os tipos', 'Sim, mas só em modo de produção', 'Não, eles são removidos na compilação', 'Só se usar interface'], correta: 2, explicacao: 'Os tipos servem só na hora de escrever e compilar; o JavaScript gerado não tem nenhuma anotação.', dificuldade: 1 },
    { pergunta: 'Qual a principal vantagem do TypeScript para uma empresa?', opcoes: ['O código roda mais rápido no navegador', 'Pegar erros antes de rodar e facilitar a manutenção', 'Não precisar mais testar o sistema', 'Dispensar o uso de Node.js'], correta: 1, explicacao: 'O ganho é segurança e manutenção: erros aparecem cedo e o editor ajuda. Velocidade de execução é a mesma (vira JS), testes continuam necessários e Node continua sendo usado.', dificuldade: 1 },
    { pergunta: 'Qual a extensão de um componente React escrito em TypeScript?', opcoes: ['.tsx', '.jsx', '.ts.js', '.react'], correta: 0, explicacao: '.tsx é TypeScript com JSX. .jsx é JavaScript com JSX; as outras não existem.', dificuldade: 1 },
    { pergunta: 'Em <code>let preco = 9.9;</code> (sem anotação), o que acontece em <code>preco = "barato";</code>?', opcoes: ['Funciona, pois não houve anotação', 'Erro: preco foi inferido como number', 'preco vira any automaticamente', 'O valor é convertido para 9.9'], correta: 1, explicacao: 'Pela inferência, preco é number desde a declaração. Atribuir texto dá erro de compilação.', dificuldade: 2 },
    { pergunta: 'Qual valor é aceito por <code>let s: "pendente" | "pago";</code>?', opcoes: ['"Pago"', '"aprovado"', '"pago"', 'true'], correta: 2, explicacao: 'O union de literais só aceita exatamente "pendente" ou "pago". "Pago" com P maiúsculo é outro texto; "aprovado" e true não estão na lista.', dificuldade: 2 },
    { pergunta: 'O que <code>type</code> consegue fazer que <code>interface</code> não consegue?', opcoes: ['Descrever um objeto', 'Ter campos opcionais', 'Criar um apelido para uma união, como "a" | "b"', 'Ser usado em parâmetros de função'], correta: 2, explicacao: 'Os dois descrevem objetos, aceitam campos opcionais e servem em parâmetros. Só type cria apelido para uniões e outros tipos não-objeto.', dificuldade: 2 },
    { pergunta: 'O que significa <code>void</code> no retorno de uma função?', opcoes: ['A função retorna null', 'A função não retorna valor útil', 'A função pode retornar qualquer coisa', 'A função dá erro'], correta: 1, explicacao: 'void indica que a função não devolve valor (como uma que só faz console.log). Não é o mesmo que null nem any.', dificuldade: 2 },
    { pergunta: 'Dado <code>function primeiro&lt;T&gt;(l: T[]): T | undefined</code>, qual o tipo de <code>primeiro(["x", "y"])</code>?', opcoes: ['any', 'string[]', 'T', 'string | undefined'], correta: 3, explicacao: 'Com uma lista de textos, T vira string; como a lista pode estar vazia, o retorno é string | undefined.', dificuldade: 2 },
    { pergunta: 'O que significa o erro <em>"Object is possibly \'undefined\'"</em>?', opcoes: ['O objeto foi apagado da memória', 'O valor pode não existir; é preciso conferir antes de usar', 'Falta instalar o TypeScript', 'A variável foi declarada duas vezes'], correta: 1, explicacao: 'O compilador viu que o valor pode ser undefined (ex.: resultado de find). A solução é checar com if antes de usar.', dificuldade: 2 },
    { pergunta: 'Por que usar <code>any</code> à vontade é ruim?', opcoes: ['Porque deixa o programa mais lento', 'Porque desliga a verificação de tipos daquele valor', 'Porque any só funciona no React', 'Porque o tsc não aceita any'], correta: 1, explicacao: 'any desliga a proteção do TS. Não afeta velocidade, funciona em qualquer projeto e o tsc aceita — o problema é perder a segurança.', dificuldade: 2 },
    { pergunta: 'Considere <pre>interface A { nome: string; idade: number }\nconst x: A = { nome: "Lia" };</pre> O que acontece?', opcoes: ['Compila, idade vira 0', 'Compila, idade vira undefined', 'Erro: falta a propriedade idade', 'Erro: nome deveria ser number'], correta: 2, explicacao: 'idade não tem ?, então é obrigatória. O TS não inventa valores padrão: aponta que a propriedade está faltando.', dificuldade: 3 },
    { pergunta: 'Qual comando é usado no CI só para conferir tipos, sem gerar arquivos .js?', opcoes: ['tsc --noEmit', 'tsc --init', 'node --check', 'npm start'], correta: 0, explicacao: '--noEmit faz o tsc apenas verificar. --init cria o tsconfig.json, node --check só olha sintaxe JS e npm start roda o projeto.', dificuldade: 3 },
    { pergunta: 'Uma API devolve <code>{"preco": "10"}</code> (texto), mas a interface diz <code>preco: number</code>. O que o TypeScript faz em tempo de execução?', opcoes: ['Converte "10" para 10 automaticamente', 'Lança um erro de tipo no navegador', 'Nada: os tipos não existem em execução, o bug passa', 'Bloqueia a requisição'], correta: 2, explicacao: 'Os tipos são apagados na compilação; o TS não confere dados externos em execução. Para isso existem bibliotecas de validação (como Zod).', dificuldade: 3 }
  ],
  desafios: [],
  praticas: [
    {
      id: 'typescript-p1',
      titulo: 'Anotando variáveis',
      enunciado: '<p>Complete com os tipos corretos: um texto, um número e um valor verdadeiro/falso.</p>',
      legenda: 'TypeScript',
      codigo: 'let nome: [[0]] = "Ana";\nlet idade: [[1]] = 30;\nlet ativo: [[2]] = true;',
      respostas: [['string'], ['number'], ['boolean']],
      explicacao: 'Os tipos básicos do TS são string (texto), number (números) e boolean (true/false), sempre em minúsculas.'
    },
    {
      id: 'typescript-p2',
      titulo: 'Interface com campo opcional',
      enunciado: '<p>Complete a declaração da interface <code>Cliente</code>, com <code>email</code> opcional e <code>pontos</code> numérico.</p>',
      legenda: 'TypeScript',
      codigo: '[[0]] Cliente {\n  nome: string;\n  email[[1]]: string;\n  pontos: [[2]];\n}',
      respostas: [['interface'], ['?'], ['number']],
      explicacao: 'interface descreve o formato do objeto; ? torna o campo opcional; number é o tipo numérico.'
    },
    {
      id: 'typescript-p3',
      titulo: 'Função tipada',
      enunciado: '<p>Complete a função que recebe uma lista de números e devolve a soma. Ela também aceita um parâmetro opcional de desconto.</p>',
      legenda: 'TypeScript',
      codigo: 'function total(valores: number[[0]], desconto[[1]]: number): [[2]] {\n  const soma = valores.reduce((a, b) => a + b, 0);\n  return soma - (desconto ?? 0);\n}',
      respostas: [['[]'], ['?'], ['number']],
      explicacao: 'number[] é array de números, desconto? é opcional e o retorno anotado depois dos parênteses é number.'
    },
    {
      id: 'typescript-p4',
      titulo: 'Union e generic',
      enunciado: '<p>Complete: <code>id</code> pode ser número OU texto, e a função genérica devolve o último item de qualquer lista.</p>',
      legenda: 'TypeScript',
      codigo: 'let id: number [[0]] string;\n\nfunction ultimo<[[1]]>(lista: T[]): T | [[2]] {\n  return lista[lista.length - 1];\n}',
      respostas: [['|'], ['T'], ['undefined']],
      explicacao: 'A barra | cria um union type; <T> declara o parâmetro de tipo; o retorno pode ser undefined se a lista estiver vazia.'
    }
  ],
  flashcards: [
    { frente: 'TypeScript', verso: 'JavaScript com tipos, criado pela Microsoft. É compilado para JavaScript comum.' },
    { frente: 'tsc', verso: 'O compilador do TypeScript: confere os tipos e gera arquivos .js.' },
    { frente: 'tsconfig.json', verso: 'Arquivo de configuração do TypeScript no projeto.' },
    { frente: 'Inferência de tipos', verso: 'O TS deduz o tipo pelo valor inicial: let x = 5 já é number.' },
    { frente: 'Union type ( | )', verso: 'Tipo que aceita uma opção OU outra: number | string.' },
    { frente: 'interface', verso: 'Descreve o formato de um objeto; pode ser estendida com extends.' },
    { frente: 'type', verso: 'Cria um apelido para qualquer tipo, inclusive uniões: type Status = "a" | "b".' },
    { frente: 'Campo opcional ( ? )', verso: 'nome?: string — a propriedade pode estar ausente.' },
    { frente: 'Generics <T>', verso: 'Tipo como parâmetro: a função funciona com vários tipos sem perder a informação de qual é.' },
    { frente: 'any x unknown', verso: 'any desliga a verificação (evite); unknown obriga a conferir o tipo antes de usar.' }
  ]
});
