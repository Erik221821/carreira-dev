registrarDisciplina({
  id: 'arquitetura',
  nome: 'Código Limpo e Arquitetura',
  semestre: 6,
  icone: '🏛️',
  resumo: 'Aprenda a escrever código que outras pessoas entendem e conseguem mudar sem medo: boas práticas, SOLID, padrões de projeto e como organizar sistemas grandes.',
  aulas: [
    {
      id: 'arquitetura-1',
      titulo: 'Código limpo: escrever para pessoas',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Um programa é lido muito mais vezes do que é escrito. Você escreve uma função uma vez, mas ela será lida dezenas de vezes: por você daqui a seis meses, por colegas, por quem for corrigir um <strong>bug</strong> (defeito no programa). <strong>Código limpo</strong> é código fácil de ler, entender e mudar.</p>
<p>Pense numa cozinha: dá para cozinhar numa bagunça, mas quando cada coisa tem nome e lugar, qualquer pessoa consegue ajudar. Código é igual.</p>` },
        { tipo: 'texto', html: `<p><strong>1. Nomes que contam a história.</strong> Uma variável deve dizer <em>o que guarda</em>; uma função deve dizer <em>o que faz</em> (de preferência com um verbo).</p>
<ul><li>Ruim: <code>x</code>, <code>d</code>, <code>calc()</code>, <code>dados2</code></li>
<li>Bom: <code>precoTotal</code>, <code>diasDeAtraso</code>, <code>calcularMulta()</code>, <code>listaDeAlunos</code></li></ul>` },
        { tipo: 'codigo', codigo: `// Difícil de entender
function c(a, b) {
  return a * b * 0.02;
}

// Fácil de entender
function calcularMultaPorAtraso(valorDaConta, diasDeAtraso) {
  const TAXA_DIARIA = 0.02;
  return valorDaConta * diasDeAtraso * TAXA_DIARIA;
}

console.log(c(100, 3));
console.log(calcularMultaPorAtraso(100, 3));`, executavel: true },
        { tipo: 'dica', html: 'Números soltos no meio do código (como <code>0.02</code>) são chamados de <strong>números mágicos</strong>: ninguém sabe o que significam. Guarde-os numa constante com nome, como <code>TAXA_DIARIA</code>.' },
        { tipo: 'texto', html: `<p><strong>2. Funções pequenas que fazem uma coisa só.</strong> Se para descrever o que a função faz você precisa usar a palavra "e" ("valida o pedido <em>e</em> calcula o frete <em>e</em> manda e-mail"), ela provavelmente deveria virar três funções.</p>` },
        { tipo: 'codigo', codigo: `function validarPedido(pedido) {
  return pedido.itens.length > 0;
}

function calcularTotal(pedido) {
  let total = 0;
  for (const item of pedido.itens) {
    total += item.preco * item.quantidade;
  }
  return total;
}

function finalizarPedido(pedido) {
  if (!validarPedido(pedido)) return 'Pedido vazio';
  return 'Total: R$ ' + calcularTotal(pedido);
}

console.log(finalizarPedido({ itens: [{ preco: 10, quantidade: 3 }, { preco: 5, quantidade: 2 }] }));
console.log(finalizarPedido({ itens: [] }));`, executavel: true },
        { tipo: 'texto', html: `<p><strong>3. Três siglas famosas</strong> (vêm do inglês):</p>
<ul>
<li><strong>DRY</strong> — <em>Don't Repeat Yourself</em> ("não se repita"). Se a mesma lógica aparece copiada em vários lugares, crie uma função. Senão, quando a regra mudar, você vai esquecer de mudar uma das cópias.</li>
<li><strong>KISS</strong> — <em>Keep It Simple, Stupid</em> ("mantenha simples"). A solução mais simples que resolve o problema geralmente é a melhor.</li>
<li><strong>YAGNI</strong> — <em>You Aren't Gonna Need It</em> ("você não vai precisar disso"). Não programe hoje funcionalidades "para o futuro" que ninguém pediu.</li>
</ul>` },
        { tipo: 'texto', html: `<p><strong>4. Comentários úteis.</strong> Um bom comentário explica o <em>porquê</em>, não o <em>o quê</em>. O código já diz o que faz; o comentário conta a intenção ou um motivo que não é óbvio.</p>
<ul><li>Inútil: <code>// soma 1 no contador</code> em cima de <code>contador++</code></li>
<li>Útil: <code>// A Receita exige arredondar para baixo neste cálculo (Instrução Normativa X)</code></li></ul>` },
        { tipo: 'atencao', html: 'Comentário desatualizado é pior que nenhum: ele mente. Se mudar o código, mude o comentário. E nunca deixe código antigo "comentado para guardar" — o Git (sistema de controle de versões) já guarda o histórico.' },
        { tipo: 'check', pergunta: 'Qual destes nomes de função é o melhor?', opcoes: ['fazTudo()', 'enviarEmailDeBoasVindas()', 'f2()', 'processa()'], correta: 1, explicacao: 'enviarEmailDeBoasVindas() começa com verbo e diz exatamente o que faz. Os outros são vagos: não dá para saber o que fazem sem ler o código inteiro.' },
        { tipo: 'check', pergunta: 'Você copiou a mesma regra de cálculo de imposto em 5 arquivos. Que princípio foi quebrado?', opcoes: ['KISS', 'YAGNI', 'DRY'], correta: 2, explicacao: 'DRY (não se repita): a regra deveria estar em um único lugar. Se o imposto mudar, você precisaria lembrar de alterar os 5 arquivos.' },
        { tipo: 'trabalho', html: 'Nas empresas, o código passa por <strong>code review</strong> (revisão de código por um colega) antes de entrar no sistema. Os comentários mais comuns de revisores são justamente sobre nomes ruins, funções grandes demais e código repetido. Aprender isso cedo faz suas revisões passarem muito mais rápido.' }
      ]
    },
    {
      id: 'arquitetura-2',
      titulo: 'Refatoração e princípios SOLID',
      minutos: 15,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Refatorar</strong> é melhorar a estrutura interna do código <em>sem mudar o que ele faz</em>. É como arrumar o guarda-roupa: as roupas continuam as mesmas, só ficam mais fáceis de achar.</p>
<p>Regra de ouro: refatore em passos pequenos e tenha <strong>testes</strong> (código que verifica automaticamente se o comportamento continua certo) para garantir que nada quebrou.</p>` },
        { tipo: 'texto', html: `<p>Sinais de que um código precisa de refatoração (os famosos <em>code smells</em>, "cheiros de código"):</p>
<ul><li>Função muito longa.</li><li>Código duplicado.</li><li>Muitos <code>if</code>/<code>else</code> encadeados testando o mesmo valor.</li><li>Nomes que não explicam nada.</li><li>Uma mudança simples obriga a mexer em vários arquivos.</li></ul>` },
        { tipo: 'codigo', codigo: `// ANTES: if encadeado
function precoIngresso(tipo) {
  if (tipo === 'inteira') {
    return 40;
  } else if (tipo === 'meia') {
    return 20;
  } else if (tipo === 'crianca') {
    return 10;
  } else {
    return 40;
  }
}

// DEPOIS: uma tabela (objeto) faz o mesmo trabalho
const PRECOS = { inteira: 40, meia: 20, crianca: 10 };
function precoIngressoRefatorado(tipo) {
  return PRECOS[tipo] ?? PRECOS.inteira;
}

console.log(precoIngresso('meia'), precoIngressoRefatorado('meia'));
console.log(precoIngresso('vip'), precoIngressoRefatorado('vip'));`, executavel: true },
        { tipo: 'dica', html: 'O operador <code>??</code> devolve o valor da direita quando o da esquerda é <code>undefined</code> ou <code>null</code>. Ótimo para "valor padrão".' },
        { tipo: 'texto', html: `<p><strong>SOLID</strong> é um conjunto de 5 princípios de design de código orientado a objetos, popularizados por Robert C. Martin. Cada letra é um princípio:</p>
<table>
<tr><th>Letra</th><th>Nome</th><th>Em português simples</th></tr>
<tr><td>S</td><td>Single Responsibility</td><td><strong>Responsabilidade única</strong>: cada classe/módulo tem um só motivo para mudar.</td></tr>
<tr><td>O</td><td>Open/Closed</td><td><strong>Aberto/fechado</strong>: aberto para extensão, fechado para modificação. Acrescente comportamento sem mexer no que já funciona.</td></tr>
<tr><td>L</td><td>Liskov Substitution</td><td><strong>Substituição de Liskov</strong>: um "filho" deve poder substituir o "pai" sem quebrar o programa.</td></tr>
<tr><td>I</td><td>Interface Segregation</td><td><strong>Segregação de interfaces</strong>: melhor várias interfaces pequenas e específicas do que uma gigante que obriga a implementar coisas inúteis.</td></tr>
<tr><td>D</td><td>Dependency Inversion</td><td><strong>Inversão de dependência</strong>: dependa de abstrações (um "contrato"), não de detalhes concretos.</td></tr>
</table>` },
        { tipo: 'codigo', codigo: `// S — Responsabilidade única
// Ruim: uma classe que calcula, formata E salva.
// Bom: cada classe com uma tarefa.
class CalculadoraDeSalario {
  calcular(bruto) { return bruto * 0.85; }
}
class FormatadorDeMoeda {
  formatar(valor) { return 'R$ ' + valor.toFixed(2); }
}

const liquido = new CalculadoraDeSalario().calcular(3000);
console.log(new FormatadorDeMoeda().formatar(liquido));`, executavel: true },
        { tipo: 'codigo', codigo: `// O — Aberto/fechado e L — Liskov
// Para adicionar uma forma nova, criamos uma classe nova
// sem alterar a função somarAreas.
class Forma { area() { return 0; } }
class Retangulo extends Forma {
  constructor(l, a) { super(); this.l = l; this.a = a; }
  area() { return this.l * this.a; }
}
class Circulo extends Forma {
  constructor(r) { super(); this.r = r; }
  area() { return 3.14 * this.r * this.r; }
}

function somarAreas(formas) {
  // qualquer Forma serve aqui (Liskov)
  return formas.reduce((soma, f) => soma + f.area(), 0);
}

console.log(somarAreas([new Retangulo(2, 3), new Circulo(1)]));`, executavel: true },
        { tipo: 'codigo', codigo: `// D — Inversão de dependência
// O serviço não sabe SE envia por e-mail ou SMS:
// ele recebe "algo que tem o método enviar".
class AvisoPorEmail { enviar(msg) { return 'E-mail: ' + msg; } }
class AvisoPorSms { enviar(msg) { return 'SMS: ' + msg; } }

class ServicoDeCobranca {
  constructor(notificador) { this.notificador = notificador; }
  cobrar(cliente) { return this.notificador.enviar('Olá ' + cliente + ', sua fatura venceu.'); }
}

console.log(new ServicoDeCobranca(new AvisoPorEmail()).cobrar('Ana'));
console.log(new ServicoDeCobranca(new AvisoPorSms()).cobrar('Bruno'));`, executavel: true },
        { tipo: 'atencao', html: 'Não transforme SOLID em religião. Aplicar todos os princípios num script de 20 linhas cria complexidade à toa (lembre do KISS e do YAGNI). Eles brilham em sistemas que crescem e mudam muito.' },
        { tipo: 'check', pergunta: 'Uma classe "Relatorio" busca dados no banco, calcula totais, gera PDF e envia por e-mail. Qual princípio ela fere mais claramente?', opcoes: ['Responsabilidade única (S)', 'Substituição de Liskov (L)', 'Segregação de interfaces (I)'], correta: 0, explicacao: 'Ela tem quatro motivos diferentes para mudar (banco, regra de cálculo, layout do PDF, e-mail). O ideal é separar em classes com uma responsabilidade cada.' },
        { tipo: 'check', pergunta: 'O que é refatorar?', opcoes: ['Adicionar novas funcionalidades', 'Melhorar a estrutura do código sem mudar o comportamento', 'Reescrever o sistema do zero em outra linguagem'], correta: 1, explicacao: 'Refatorar é mudar a forma, não o resultado. Novas funcionalidades e reescritas completas são outra coisa.' },
        { tipo: 'trabalho', html: 'Em empresas é comum a regra do escoteiro: "deixe o acampamento mais limpo do que encontrou". Ao mexer num arquivo para corrigir algo, você melhora um nome ou extrai uma função. Mas faça refatorações grandes em <strong>commits</strong> (registros de alteração no Git) separados da correção, para facilitar a revisão.' }
      ]
    },
    {
      id: 'arquitetura-3',
      titulo: 'Padrões de projeto: Strategy, Factory, Observer e Singleton',
      minutos: 15,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Padrões de projeto</strong> (<em>design patterns</em>) são soluções testadas para problemas que aparecem toda hora. Ficaram famosos pelo livro do "Gang of Four" (a "gangue dos quatro" autores), de 1994. Eles dão um <strong>vocabulário comum</strong>: quando alguém diz "usa um Observer aqui", o time inteiro entende a ideia.</p>
<p>Vamos ver quatro dos mais usados.</p>` },
        { tipo: 'texto', html: `<p><strong>Strategy (estratégia):</strong> você tem várias formas de fazer a mesma coisa (calcular frete, aplicar desconto, ordenar) e quer escolher qual usar sem um monte de <code>if</code>. Cada forma vira uma "estratégia" separada e intercambiável.</p>` },
        { tipo: 'codigo', codigo: `const estrategiasDePagamento = {
  pix:    (valor) => valor * 0.95,  // 5% de desconto
  boleto: (valor) => valor,
  cartao: (valor) => valor * 1.03   // 3% de taxa
};

function totalAPagar(valor, forma) {
  const estrategia = estrategiasDePagamento[forma];
  if (!estrategia) return null;
  return estrategia(valor);
}

console.log(totalAPagar(100, 'pix'));
console.log(totalAPagar(100, 'cartao'));
console.log(totalAPagar(100, 'cheque'));`, executavel: true },
        { tipo: 'texto', html: `<p><strong>Factory (fábrica):</strong> uma função ou classe cuja tarefa é <em>criar objetos</em>. Quem usa só pede "me dá um usuário do tipo admin" e não precisa saber os detalhes de como ele é montado.</p>` },
        { tipo: 'codigo', codigo: `function criarUsuario(tipo, nome) {
  if (tipo === 'admin') {
    return { nome, tipo, permissoes: ['ler', 'escrever', 'apagar'] };
  }
  if (tipo === 'editor') {
    return { nome, tipo, permissoes: ['ler', 'escrever'] };
  }
  return { nome, tipo: 'leitor', permissoes: ['ler'] };
}

console.log(criarUsuario('admin', 'Carla'));
console.log(criarUsuario('qualquer', 'Diego'));`, executavel: true },
        { tipo: 'texto', html: `<p><strong>Observer (observador):</strong> um objeto avisa automaticamente vários "inscritos" quando algo acontece. É como seguir um canal: quando sai vídeo novo, todos os inscritos são notificados. Botões de tela, eventos de "pedido pago" e notificações usam essa ideia.</p>` },
        { tipo: 'codigo', codigo: `class Loja {
  constructor() { this.inscritos = []; }
  inscrever(funcao) { this.inscritos.push(funcao); }
  avisar(evento) { this.inscritos.forEach((f) => f(evento)); }
}

const loja = new Loja();
loja.inscrever((e) => console.log('Estoque: baixar item ' + e.produto));
loja.inscrever((e) => console.log('E-mail: confirmar compra de ' + e.cliente));
loja.inscrever((e) => console.log('Financeiro: registrar R$ ' + e.valor));

loja.avisar({ produto: 'Teclado', cliente: 'Júlia', valor: 150 });`, executavel: true },
        { tipo: 'texto', html: `<p><strong>Singleton (instância única):</strong> garante que exista <em>só um</em> objeto de certo tipo no programa inteiro, como a configuração do sistema ou a conexão com o banco.</p>` },
        { tipo: 'codigo', codigo: `class Configuracao {
  static instancia = null;
  static obter() {
    if (!Configuracao.instancia) {
      Configuracao.instancia = new Configuracao();
      Configuracao.instancia.idioma = 'pt-BR';
    }
    return Configuracao.instancia;
  }
}

const a = Configuracao.obter();
const b = Configuracao.obter();
b.idioma = 'en';
console.log(a === b);     // mesmo objeto
console.log(a.idioma);    // mudou nos dois`, executavel: true },
        { tipo: 'atencao', html: 'O Singleton é o padrão mais criticado: ele funciona como uma variável global, o que dificulta testes e esconde dependências. Use com moderação. E não force padrões onde não há problema para resolver — padrão sem necessidade vira complexidade.' },
        { tipo: 'check', pergunta: 'Você quer que, ao confirmar um pedido, o sistema avise o estoque, o financeiro e o cliente, e que seja fácil incluir novos avisos no futuro. Qual padrão combina mais?', opcoes: ['Singleton', 'Observer', 'Factory'], correta: 1, explicacao: 'Observer: o pedido "publica" o evento e cada interessado se inscreve. Para acrescentar um aviso novo basta inscrever mais uma função.' },
        { tipo: 'check', pergunta: 'Qual padrão substitui uma cadeia de if/else que escolhe entre várias formas de calcular algo?', opcoes: ['Strategy', 'Singleton', 'Observer'], correta: 0, explicacao: 'Strategy: cada forma de cálculo vira uma estratégia separada, escolhida por chave ou passada como parâmetro.' },
        { tipo: 'trabalho', html: 'Você vai encontrar esses padrões dentro de frameworks (bibliotecas grandes que dão a estrutura do sistema): o <code>addEventListener</code> do navegador é Observer; métodos como <code>Date.now()</code> e funções <code>criarX()</code> lembram Factory. Reconhecer o padrão ajuda a entender código dos outros muito mais rápido.' }
      ]
    },
    {
      id: 'arquitetura-4',
      titulo: 'Arquitetura: camadas, MVC e microsserviços',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Se padrões de projeto organizam pedaços de código, a <strong>arquitetura de software</strong> organiza o sistema inteiro: quais são as grandes partes, o que cada uma faz e como conversam. É a planta da casa, antes de escolher a cor dos azulejos.</p>` },
        { tipo: 'texto', html: `<p><strong>Arquitetura em camadas:</strong> o sistema é dividido em "andares", e cada um só conversa com o andar vizinho.</p>
<ul>
<li><strong>Apresentação</strong>: telas ou a API (interface pela qual outros programas conversam com o sistema). Recebe pedidos e mostra respostas.</li>
<li><strong>Negócio (ou serviço)</strong>: as regras da empresa. "Aluno com mais de 3 faltas não pode fazer prova."</li>
<li><strong>Dados (ou persistência)</strong>: salvar e buscar no banco de dados.</li>
</ul>` },
        { tipo: 'codigo', codigo: `// Camada de dados (aqui, uma lista fingindo ser o banco)
const bancoDeAlunos = [{ id: 1, nome: 'Rafael', faltas: 2 }, { id: 2, nome: 'Bianca', faltas: 5 }];
const repositorio = { buscarPorId: (id) => bancoDeAlunos.find((a) => a.id === id) };

// Camada de negócio
const servico = {
  podeFazerProva(id) {
    const aluno = repositorio.buscarPorId(id);
    return aluno.faltas <= 3;
  }
};

// Camada de apresentação
function telaDeProva(id) {
  return servico.podeFazerProva(id) ? 'Prova liberada' : 'Bloqueado por faltas';
}

console.log(telaDeProva(1));
console.log(telaDeProva(2));`, executavel: true },
        { tipo: 'texto', html: `<p><strong>MVC (Model-View-Controller)</strong> é um padrão de arquitetura muito usado na web:</p>
<ul>
<li><strong>Model (modelo)</strong>: os dados e as regras.</li>
<li><strong>View (visão)</strong>: o que o usuário vê (HTML, tela).</li>
<li><strong>Controller (controlador)</strong>: recebe a ação do usuário, pede ao Model e escolhe qual View mostrar.</li>
</ul>
<p>Analogia do restaurante: o <em>garçom</em> (Controller) anota o pedido, a <em>cozinha</em> (Model) prepara, e o <em>prato montado</em> (View) é o que chega à mesa.</p>` },
        { tipo: 'codigo', codigo: `// Model
const modelo = { tarefas: ['Estudar SOLID'], adicionar(t) { this.tarefas.push(t); } };
// View
const visao = { mostrar: (lista) => lista.map((t, i) => (i + 1) + '. ' + t).join('\\n') };
// Controller
const controlador = {
  novaTarefa(texto) {
    if (texto.trim() === '') return 'Tarefa vazia!';
    modelo.adicionar(texto);
    return visao.mostrar(modelo.tarefas);
  }
};

console.log(controlador.novaTarefa('Revisar MVC'));
console.log(controlador.novaTarefa('   '));`, executavel: true },
        { tipo: 'texto', html: `<p><strong>Monolito x microsserviços</strong></p>
<table>
<tr><th></th><th>Monolito</th><th>Microsserviços</th></tr>
<tr><td>O que é</td><td>Um único sistema, publicado de uma vez só</td><td>Vários sistemas pequenos e independentes que conversam pela rede</td></tr>
<tr><td>Vantagens</td><td>Simples de desenvolver, testar e publicar; ótimo para começar</td><td>Times independentes; cada parte escala (aguenta mais acessos) separadamente</td></tr>
<tr><td>Desvantagens</td><td>Pode virar uma "bola de lama" difícil de mexer quando cresce muito</td><td>Muito mais complexo: rede, monitoramento, dados espalhados</td></tr>
</table>` },
        { tipo: 'dica', html: 'Muitos especialistas recomendam: <strong>comece com um monolito bem organizado</strong> (em camadas, módulos separados). Só divida em microsserviços quando houver um problema real que justifique, como times grandes pisando uns nos outros.' },
        { tipo: 'atencao', html: 'Erro comum: colocar regra de negócio na tela (View) ou dentro da consulta ao banco. Quando a regra está espalhada, ninguém sabe onde mudá-la. Cada camada no seu papel!' },
        { tipo: 'check', pergunta: 'No MVC, quem recebe a ação do usuário e decide o que fazer?', opcoes: ['Model', 'View', 'Controller'], correta: 2, explicacao: 'O Controller é o "garçom": recebe a ação, aciona o Model e escolhe a View de resposta.' },
        { tipo: 'check', pergunta: 'Uma startup com 3 devs vai lançar o primeiro produto. Qual arquitetura é mais sensata para começar?', opcoes: ['Monolito bem organizado', '30 microsserviços', 'Um arquivo único sem organização'], correta: 0, explicacao: 'Com time pequeno, o monolito organizado é mais simples e rápido. Microsserviços trazem custo alto de operação; arquivo bagunçado vira problema logo.' },
        { tipo: 'trabalho', html: 'Em entrevistas para níveis pleno e sênior é comum a pergunta "como você organizaria este sistema?". Saber explicar camadas, MVC e os prós e contras de microsserviços mostra maturidade. No dia a dia, você vai seguir a arquitetura que o time já escolheu — entenda-a antes de escrever código.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Qual é o principal objetivo do código limpo?', opcoes: ['Deixar o programa mais rápido', 'Usar o menor número de linhas possível', 'Facilitar a leitura e a mudança do código por pessoas', 'Impedir que outras pessoas copiem o código'], correta: 2, explicacao: 'Código limpo é sobre legibilidade e facilidade de manutenção. Menos linhas ou mais velocidade não são o foco, e não tem nada a ver com proteção contra cópia.', dificuldade: 1 },
    { pergunta: 'O que significa a sigla DRY?', opcoes: ['Não se repita', 'Mantenha simples', 'Você não vai precisar disso', 'Depure antes de publicar'], correta: 0, explicacao: 'DRY = Don\'t Repeat Yourself. "Mantenha simples" é KISS e "você não vai precisar disso" é YAGNI.', dificuldade: 1 },
    { pergunta: 'Um colega programou um sistema de "plugins" para um app que ninguém pediu, "caso um dia precise". Qual princípio ele ignorou?', opcoes: ['DRY', 'YAGNI', 'Liskov', 'MVC'], correta: 1, explicacao: 'YAGNI: não construa o que ainda não é necessário. Isso gasta tempo e aumenta a complexidade sem benefício garantido.', dificuldade: 1 },
    { pergunta: 'Qual comentário é mais útil?', opcoes: ['// incrementa i', '// variável total', '// função que soma', '// Arredonda para cima porque o banco parceiro rejeita centavos quebrados'], correta: 3, explicacao: 'Bons comentários explicam o porquê, algo que o código não mostra sozinho. Os outros apenas repetem o que o código já diz.', dificuldade: 1 },
    { pergunta: 'O que é um "número mágico"?', opcoes: ['Um número aleatório gerado por Math.random', 'Um valor literal sem nome no meio do código, cujo significado não é claro', 'Um número muito grande', 'Uma constante declarada com const'], correta: 1, explicacao: 'Número mágico é um valor solto (ex.: 0.02, 86400) sem explicação. A solução é guardá-lo numa constante com nome claro.', dificuldade: 1 },
    { pergunta: 'Refatorar um código significa:', opcoes: ['Melhorar sua estrutura interna sem mudar o comportamento', 'Corrigir todos os bugs', 'Traduzir para outra linguagem', 'Adicionar novas telas'], correta: 0, explicacao: 'Refatoração muda a forma, não o resultado. Por isso testes automatizados são tão importantes ao refatorar.', dificuldade: 1 },
    { pergunta: 'No padrão MVC, qual parte representa o que o usuário vê?', opcoes: ['Model', 'Controller', 'View', 'Router'], correta: 2, explicacao: 'View é a apresentação (a tela). Model cuida dos dados e regras; Controller coordena.', dificuldade: 1 },
    { pergunta: 'Qual padrão garante que exista apenas uma instância de uma classe?', opcoes: ['Factory', 'Observer', 'Strategy', 'Singleton'], correta: 3, explicacao: 'Singleton = instância única. Factory cria objetos, Observer notifica inscritos e Strategy troca algoritmos.', dificuldade: 1 },
    { pergunta: 'A letra "S" do SOLID diz que uma classe deve:', opcoes: ['Ser sempre pequena, com no máximo 10 linhas', 'Ter um único motivo para mudar', 'Ser estática', 'Ser substituível pela classe filha'], correta: 1, explicacao: 'Single Responsibility: uma responsabilidade, um motivo para mudar. Não há limite fixo de linhas; "substituível pela filha" é o L (Liskov).', dificuldade: 2 },
    { pergunta: 'O princípio aberto/fechado (O do SOLID) recomenda que, para acrescentar um novo tipo de desconto, você:', opcoes: ['Edite a função principal adicionando mais um else if', 'Crie uma nova estratégia/classe sem alterar o código que já funciona', 'Copie a função inteira e altere a cópia', 'Apague a lógica antiga'], correta: 1, explicacao: 'Aberto para extensão, fechado para modificação: você estende criando algo novo. Ficar editando a função principal a cada novidade aumenta o risco de quebrar o que já funcionava; copiar fere o DRY.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>const frete = { sedex: (p) => p * 3, pac: (p) => p * 2 };\nconsole.log(frete["pac"](5));</code></pre>', opcoes: ['15', '5', 'undefined', '10'], correta: 3, explicacao: 'frete["pac"] é a função (p) => p * 2. Chamando com 5, retorna 10. É o padrão Strategy usando um objeto de funções.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>let total = 0;\nconst inscritos = [() => total += 1, () => total += 10];\ninscritos.forEach((f) => f());\nconsole.log(total);</code></pre>', opcoes: ['0', '1', '11', '10'], correta: 2, explicacao: 'Cada função inscrita é chamada uma vez (ideia do Observer): soma 1 e depois 10, total 11.', dificuldade: 2 },
    { pergunta: 'Qual é a função do padrão Factory?', opcoes: ['Centralizar a criação de objetos, escondendo detalhes de montagem', 'Notificar vários objetos sobre eventos', 'Garantir uma única instância', 'Ordenar listas'], correta: 0, explicacao: 'Factory é uma "fábrica de objetos": quem usa pede o tipo e recebe o objeto pronto.', dificuldade: 2 },
    { pergunta: 'Na arquitetura em camadas, onde deve ficar a regra "pedido acima de R$ 200 tem frete grátis"?', opcoes: ['Na camada de apresentação (tela)', 'Na camada de negócio (serviço)', 'Na camada de dados (banco)', 'No arquivo de estilo CSS'], correta: 1, explicacao: 'Regras da empresa ficam na camada de negócio. Assim a tela e o app de celular usam a mesma regra, e o banco só guarda dados.', dificuldade: 2 },
    { pergunta: 'Qual é uma desvantagem real dos microsserviços?', opcoes: ['Não permitem times independentes', 'Não podem usar banco de dados', 'Aumentam a complexidade de operação, rede e monitoramento', 'Só funcionam em Java'], correta: 2, explicacao: 'Microsserviços permitem times independentes, mas exigem lidar com falhas de rede, vários deploys e monitoramento distribuído. Podem usar qualquer linguagem e banco.', dificuldade: 2 },
    { pergunta: 'Qual é o "code smell" mais evidente numa função de 300 linhas que valida, calcula, formata e envia e-mail?', opcoes: ['Nome de variável curto', 'Falta de ponto e vírgula', 'Uso de const', 'Função longa com responsabilidades demais'], correta: 3, explicacao: 'Função longa fazendo várias coisas é o sinal clássico: deve ser quebrada em funções menores com uma tarefa cada.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>class Contador {\n  static unico = null;\n  static obter() {\n    if (!Contador.unico) Contador.unico = { n: 0 };\n    return Contador.unico;\n  }\n}\nContador.obter().n++;\nContador.obter().n++;\nconsole.log(Contador.obter().n);</code></pre>', opcoes: ['0', '2', '1', 'undefined'], correta: 1, explicacao: 'É um Singleton: as três chamadas retornam o mesmo objeto. Ele foi incrementado duas vezes, então n vale 2.', dificuldade: 3 },
    { pergunta: 'A classe Pinguim herda de Ave, mas o método voar() de Pinguim lança um erro. Qual princípio SOLID foi violado?', opcoes: ['Substituição de Liskov', 'Responsabilidade única', 'Inversão de dependência', 'Segregação de interfaces apenas'], correta: 0, explicacao: 'Liskov diz que a filha deve poder substituir a mãe. Se qualquer código que espera uma Ave chamar voar() e quebrar com Pinguim, a substituição falhou. (Uma solução é separar "AveQueVoa" de "Ave".)', dificuldade: 3 },
    { pergunta: 'Um ServicoDePedido faz "new MySqlBanco()" dentro do próprio código, e agora ficou impossível testá-lo sem um banco real. Qual princípio ajudaria?', opcoes: ['YAGNI', 'Inversão de dependência: receber o banco por parâmetro (uma abstração)', 'Singleton em todas as classes', 'Juntar tudo numa classe só'], correta: 1, explicacao: 'Dependendo de uma abstração recebida de fora (injeção de dependência), dá para passar um banco falso nos testes e trocar de banco sem mexer no serviço.', dificuldade: 3 },
    { pergunta: 'Uma interface "Impressora" exige os métodos imprimir(), escanear(), enviarFax() e grampear(). Uma impressora simples precisa implementar todos com erro "não suportado". Qual princípio sugere dividir essa interface?', opcoes: ['Aberto/fechado', 'DRY', 'KISS', 'Segregação de interfaces'], correta: 3, explicacao: 'Segregação de interfaces (I): ninguém deve ser obrigado a depender de métodos que não usa. Melhor interfaces menores: Imprime, Escaneia, EnviaFax.', dificuldade: 3 }
  ],
  desafios: [
    {
      id: 'arquitetura-d1',
      titulo: 'Adeus, if encadeado',
      enunciado: `<p>O código antigo calculava o preço final com vários <code>if</code>:</p>
<pre><code>if (tipo === "comum") desconto = 0;
else if (tipo === "estudante") desconto = 10;
else if (tipo === "vip") desconto = 20;
else desconto = 0;</code></pre>
<p>Reescreva como <code>precoComDesconto(tipoCliente, valor)</code> usando um <strong>objeto de estratégias</strong> (tabela de descontos em porcentagem). Retorne o valor final: <code>valor - valor * desconto / 100</code>. Tipo desconhecido não tem desconto.</p>`,
      codigoInicial: `function precoComDesconto(tipoCliente, valor) {
  const descontos = {
    // complete: comum, estudante, vip
  };
  // use a tabela para calcular o preço final
}`,
      nomeFuncao: 'precoComDesconto',
      testes: [
        { entrada: ['comum', 100], esperado: 100 },
        { entrada: ['estudante', 80], esperado: 72 },
        { entrada: ['vip', 250], esperado: 200 },
        { entrada: ['desconhecido', 50], esperado: 50 },
        { entrada: ['vip', 0], esperado: 0 }
      ],
      dica: 'Monte <code>{ comum: 0, estudante: 10, vip: 20 }</code> e use <code>descontos[tipoCliente] ?? 0</code> para o caso desconhecido.',
      solucao: `function precoComDesconto(tipoCliente, valor) {
  const descontos = { comum: 0, estudante: 10, vip: 20 };
  const desconto = descontos[tipoCliente] ?? 0;
  return valor - valor * desconto / 100;
}`
    },
    {
      id: 'arquitetura-d2',
      titulo: 'Frete por estratégia',
      enunciado: `<p>Crie <code>calcularFrete(modalidade, pesoKg)</code> usando o padrão Strategy:</p>
<ul>
<li><code>"economico"</code>: R$ 10 + R$ 2 por kg</li>
<li><code>"expresso"</code>: R$ 20 + R$ 5 por kg</li>
<li><code>"retirada"</code>: R$ 0 (cliente busca na loja)</li>
</ul>
<p>Se a modalidade não existir, retorne <code>null</code>.</p>`,
      codigoInicial: `function calcularFrete(modalidade, pesoKg) {
  const estrategias = {
    // cada chave é uma função que recebe o peso
  };
  return 0;
}`,
      nomeFuncao: 'calcularFrete',
      testes: [
        { entrada: ['economico', 3], esperado: 16 },
        { entrada: ['expresso', 2], esperado: 30 },
        { entrada: ['retirada', 50], esperado: 0 },
        { entrada: ['drone', 1], esperado: null },
        { entrada: ['economico', 0], esperado: 10 }
      ],
      dica: 'Cada estratégia é uma função: <code>economico: (p) => 10 + 2 * p</code>. Busque a função pela chave e, se ela não existir, retorne null.',
      solucao: `function calcularFrete(modalidade, pesoKg) {
  const estrategias = {
    economico: (p) => 10 + 2 * p,
    expresso: (p) => 20 + 5 * p,
    retirada: () => 0
  };
  const estrategia = estrategias[modalidade];
  if (!estrategia) return null;
  return estrategia(pesoKg);
}`
    }
  ],
  flashcards: [
    { frente: 'Código limpo', verso: 'Código fácil de ler, entender e modificar por outras pessoas (e por você no futuro).' },
    { frente: 'DRY', verso: 'Don\'t Repeat Yourself — não se repita. Cada regra deve existir em um só lugar.' },
    { frente: 'KISS', verso: 'Keep It Simple — mantenha simples. Prefira a solução mais simples que resolve o problema.' },
    { frente: 'YAGNI', verso: 'You Aren\'t Gonna Need It — não construa hoje o que ninguém pediu "para o futuro".' },
    { frente: 'Refatoração', verso: 'Melhorar a estrutura do código sem mudar seu comportamento, em passos pequenos e com testes.' },
    { frente: 'SOLID', verso: 'Responsabilidade única, Aberto/fechado, Substituição de Liskov, Segregação de interfaces, Inversão de dependência.' },
    { frente: 'Strategy', verso: 'Padrão que separa várias formas de fazer algo em "estratégias" intercambiáveis, evitando if encadeados.' },
    { frente: 'Factory', verso: 'Padrão que centraliza a criação de objetos, escondendo os detalhes de montagem.' },
    { frente: 'Observer', verso: 'Padrão em que um objeto avisa automaticamente seus inscritos quando um evento acontece.' },
    { frente: 'Singleton', verso: 'Padrão que garante uma única instância de uma classe. Usar com moderação: age como variável global.' },
    { frente: 'MVC', verso: 'Model (dados e regras), View (o que o usuário vê) e Controller (recebe ações e coordena).' },
    { frente: 'Monolito x microsserviços', verso: 'Monolito: um sistema único, simples de começar. Microsserviços: vários serviços independentes, mais flexíveis e mais complexos.' }
  ]
});
