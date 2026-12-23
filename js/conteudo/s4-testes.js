registrarDisciplina({
  id: 'testes',
  nome: 'Testes e Qualidade de Software',
  semestre: 4,
  icone: '🧪',
  resumo: 'Aprenda a provar que seu código funciona — e continua funcionando — com testes automatizados, depuração e revisão de código, habilidades que separam o dev júnior do profissional confiável.',
  aulas: [
    {
      id: 'testes-1',
      titulo: 'Por que testar e tipos de teste',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Todo programa tem <strong>bugs</strong> (defeitos, erros no comportamento). A pergunta não é "se", mas <strong>quem vai achar primeiro</strong>: você, antes de entregar, ou o cliente, em produção (o sistema real, em uso).</p>
<p><strong>Testar</strong> é verificar se o software faz o que deveria. Dá para testar <strong>manualmente</strong> (abrir o sistema e clicar) ou com <strong>testes automatizados</strong>: código que testa código, rodando em segundos sempre que quiser.</p>` },
        { tipo: 'texto', html: `<p>Por que automatizar vale a pena:</p>
<ul><li><strong>Confiança para mudar:</strong> você altera uma parte e os testes avisam se quebrou outra (isso se chama evitar <strong>regressão</strong> — algo que funcionava e parou).</li>
<li><strong>Custo:</strong> um bug achado no seu computador custa minutos; em produção pode custar clientes, dinheiro e madrugadas.</li>
<li><strong>Documentação viva:</strong> os testes mostram, com exemplos, como o código deve se comportar.</li></ul>` },
        { tipo: 'texto', html: `<p>Os três tipos principais:</p>
<ul>
<li><strong>Teste unitário:</strong> testa uma <strong>pequena unidade isolada</strong>, normalmente uma função ou classe. Rápido e barato. Ex.: "<code>calcularFrete(100)</code> retorna 15?"</li>
<li><strong>Teste de integração:</strong> testa <strong>partes trabalhando juntas</strong>. Ex.: "a função salva mesmo o pedido no banco de dados?"</li>
<li><strong>Teste ponta a ponta (E2E, <em>end-to-end</em>):</strong> simula um <strong>usuário real</strong> usando o sistema inteiro, do clique na tela até o banco. Ex.: "abrir o site, colocar produto no carrinho, pagar e ver a confirmação". Mais lento e frágil.</li>
</ul>` },
        { tipo: 'dica', html: 'Analogia do carro: o teste <strong>unitário</strong> verifica cada peça (o farol acende?); o de <strong>integração</strong> verifica peças juntas (o botão liga o farol?); o <strong>ponta a ponta</strong> é sair dirigindo à noite.' },
        { tipo: 'check', pergunta: 'Um teste que abre o navegador, faz login, compra um produto e confere a tela de confirmação é:', opcoes: ['Unitário', 'De integração', 'Ponta a ponta (E2E)'], correta: 2, explicacao: 'Ele percorre o sistema inteiro como um usuário real: é um teste ponta a ponta.' },
        { tipo: 'texto', html: `<p>A <strong>pirâmide de testes</strong> diz quantos de cada tipo ter:</p>
<pre>        /\\
       /E2E\\        poucos: lentos e caros
      /------\\
     /integra-\\     alguns
    /   ção    \\
   /------------\\
  /  unitários   \\   muitos: rápidos e baratos
 /----------------\\</pre>
<p>A base larga são os unitários: rodam em milissegundos, então dá para ter centenas. No topo, poucos E2E cobrindo só os caminhos mais importantes (login, compra).</p>` },
        { tipo: 'atencao', html: 'Erro comum: achar que "funcionou quando eu testei na mão uma vez" é suficiente. Teste manual não se repete sozinho; daqui a um mês, depois de 30 mudanças, ninguém vai clicar em tudo de novo. O teste automatizado vai.' },
        { tipo: 'trabalho', html: 'Em muitas empresas, o código só pode entrar no projeto principal se todos os testes passarem, rodados automaticamente por uma ferramenta de <strong>CI</strong> (<em>Integração Contínua</em>, como GitHub Actions). Escrever testes junto com a funcionalidade é parte esperada do trabalho, não um "extra".' },
        { tipo: 'check', pergunta: 'Na pirâmide de testes, qual tipo deve existir em MAIOR quantidade?', opcoes: ['Unitários', 'Ponta a ponta', 'Testes manuais'], correta: 0, explicacao: 'Os unitários formam a base: são rápidos, baratos e apontam exatamente onde está o problema.' }
      ]
    },
    {
      id: 'testes-2',
      titulo: 'Escrevendo testes: AAA e Jest',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Um bom teste segue a estrutura <strong>AAA</strong> — <em>Arrange, Act, Assert</em>:</p>
<ol><li><strong>Arrange (Preparar):</strong> monte o cenário — crie os dados de entrada.</li>
<li><strong>Act (Agir):</strong> execute a coisa sendo testada.</li>
<li><strong>Assert (Verificar):</strong> confira se o resultado é o esperado.</li></ol>
<p>É como uma receita: separar os ingredientes, cozinhar, provar.</p>` },
        { tipo: 'texto', html: `<p>Para entender o que uma ferramenta de testes faz por dentro, vamos criar uma mini versão dela em JavaScript puro:</p>` },
        { tipo: 'codigo', codigo: `// Mini "framework" de testes feito à mão
function teste(descricao, fn) {
  try {
    fn();
    console.log("✅ " + descricao);
  } catch (e) {
    console.log("❌ " + descricao + " → " + e.message);
  }
}
function esperar(obtido) {
  return {
    toBe(esperado) {
      if (obtido !== esperado) {
        throw new Error("esperava " + esperado + ", veio " + obtido);
      }
    }
  };
}

// Código que queremos testar (com um bug de propósito!)
function aplicarDesconto(preco, porcentagem) {
  return preco - porcentagem; // deveria ser preco * porcentagem / 100
}

teste("10% de 200 dá 180", () => {
  const preco = 200, pct = 10;                 // Arrange
  const resultado = aplicarDesconto(preco, pct); // Act
  esperar(resultado).toBe(180);                // Assert
});
teste("0% não muda o preço", () => {
  esperar(aplicarDesconto(50, 0)).toBe(50);
});`, executavel: true },
        { tipo: 'texto', html: `<p>Repare: o segundo teste passou por sorte, mas o primeiro pegou o bug. Por isso testamos vários casos. Na vida real ninguém escreve o framework à mão: usamos ferramentas prontas. No mundo JavaScript, a mais popular é o <strong>Jest</strong> (outras: Vitest, Mocha). O formato é quase igual ao nosso:</p>` },
        { tipo: 'codigo', legenda: 'Jest', codigo: `// arquivo: desconto.test.js
const { aplicarDesconto } = require("./desconto");

describe("aplicarDesconto", () => {        // agrupa testes relacionados
  test("10% de 200 dá 180", () => {
    // Arrange
    const preco = 200;
    const porcentagem = 10;
    // Act
    const resultado = aplicarDesconto(preco, porcentagem);
    // Assert
    expect(resultado).toBe(180);
  });

  test("0% mantém o preço", () => {
    expect(aplicarDesconto(50, 0)).toBe(50);
  });
});` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `$ npx jest

 FAIL  ./desconto.test.js
  aplicarDesconto
    ✕ 10% de 200 dá 180
    ✓ 0% mantém o preço

  Expected: 180
  Received: 190` },
        { tipo: 'texto', html: `<p>Alguns <strong>matchers</strong> (verificadores) muito usados no Jest:</p>
<ul><li><code>toBe(x)</code> — igualdade exata (números, textos, true/false).</li>
<li><code>toEqual(obj)</code> — compara o <em>conteúdo</em> de objetos e arrays.</li>
<li><code>toBeTruthy()</code> / <code>toBeFalsy()</code> — valor "verdadeiro"/"falso".</li>
<li><code>toThrow()</code> — espera que a função lance um erro.</li>
<li><code>toContain(item)</code> — o array/texto contém o item.</li></ul>` },
        { tipo: 'atencao', html: 'Erro comum: usar <code>toBe</code> para comparar objetos ou arrays. <code>expect([1, 2]).toBe([1, 2])</code> <strong>falha</strong>, porque são dois arrays diferentes na memória, mesmo com o mesmo conteúdo. Use <code>toEqual</code>.' },
        { tipo: 'check', pergunta: 'Na estrutura AAA, em qual etapa fica o <code>expect(...)</code>?', opcoes: ['Arrange', 'Act', 'Assert'], correta: 2, explicacao: 'Assert é a verificação do resultado — exatamente o papel do expect.' },
        { tipo: 'dica', html: 'Dê nomes de teste que contem uma história: <em>"retorna erro quando o e-mail não tem @"</em> é muito melhor que <em>"teste 3"</em>. Quando falhar, o nome já diz o que quebrou.' },
        { tipo: 'trabalho', html: 'No dia a dia você roda <code>npm test</code> várias vezes por hora. Muitas equipes acompanham a <strong>cobertura de testes</strong> (quanto do código é executado pelos testes), mas o que importa mesmo é testar os comportamentos importantes — 100% de cobertura com asserts fracos não garante nada.' }
      ]
    },
    {
      id: 'testes-3',
      titulo: 'Casos de borda e TDD',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Testar só o "caminho feliz" (o uso normal, com dados bonitinhos) não basta. Os bugs moram nos <strong>casos de borda</strong> (<em>edge cases</em>): situações nos limites ou incomuns.</p>
<p>Perguntas que revelam casos de borda:</p>
<ul><li>E se a lista estiver <strong>vazia</strong>? E se tiver <strong>um só</strong> item?</li>
<li>E se o número for <strong>0</strong>, <strong>negativo</strong> ou <strong>muito grande</strong>?</li>
<li>E se o texto for <strong>vazio</strong>, tiver <strong>espaços</strong> ou <strong>acentos</strong>?</li>
<li>E nos <strong>limites</strong> de uma regra? Se "maior de idade" é 18+, teste 17, 18 e 19.</li>
<li>E se vier <code>null</code> ou <code>undefined</code>?</li></ul>` },
        { tipo: 'codigo', codigo: `function media(numeros) {
  let soma = 0;
  for (const n of numeros) soma += n;
  return soma / numeros.length;
}

console.log("Caminho feliz:", media([8, 6, 10])); // 8
console.log("Um item:", media([7]));              // 7
console.log("Lista vazia:", media([]));           // NaN ← bug escondido!

// Versão corrigida, tratando o caso de borda
function mediaSegura(numeros) {
  if (numeros.length === 0) return 0;
  let soma = 0;
  for (const n of numeros) soma += n;
  return soma / numeros.length;
}
console.log("Corrigida, vazia:", mediaSegura([])); // 0`, executavel: true },
        { tipo: 'check', pergunta: 'Uma regra diz: "frete grátis para compras a partir de R$ 100". Quais valores testam melhor o limite?', opcoes: ['10, 50 e 500', '99.99, 100 e 100.01', 'Só 100'], correta: 1, explicacao: 'Bugs de limite (usar > em vez de >=) aparecem logo abaixo, exatamente no limite e logo acima. Isso se chama análise de valor limite.' },
        { tipo: 'texto', html: `<p><strong>TDD</strong> (<em>Test-Driven Development</em>, "desenvolvimento guiado por testes") inverte a ordem: você escreve o <strong>teste antes</strong> do código. O ciclo tem três cores:</p>
<ol><li>🔴 <strong>Vermelho:</strong> escreva um teste para algo que ainda não existe. Ele falha.</li>
<li>🟢 <strong>Verde:</strong> escreva o <em>mínimo</em> de código para o teste passar.</li>
<li>🔵 <strong>Refatorar:</strong> melhore o código (nomes, organização) sem mudar o comportamento, com os testes garantindo que nada quebrou.</li></ol>
<p>E repete, um pequeno passo por vez.</p>` },
        { tipo: 'codigo', legenda: 'Jest', codigo: `// 🔴 1. Primeiro o teste (a função ainda não existe → falha)
test("maiorDeIdade(18) é true", () => {
  expect(maiorDeIdade(18)).toBe(true);
});
test("maiorDeIdade(17) é false", () => {
  expect(maiorDeIdade(17)).toBe(false);
});

// 🟢 2. Depois o código mínimo para passar
function maiorDeIdade(idade) {
  return idade >= 18;
}

// 🔵 3. Refatorar, se precisar, rodando os testes de novo` },
        { tipo: 'texto', html: `<p><strong>Refatorar</strong> significa reorganizar o código por dentro para ficar mais claro ou simples, <strong>sem mudar o que ele faz</strong> por fora. Sem testes, refatorar é arriscado; com testes, é seguro.</p>` },
        { tipo: 'dica', html: 'Ganho escondido do TDD: escrever o teste primeiro obriga você a pensar <em>"como quero usar essa função?"</em> antes de pensar <em>"como vou implementar?"</em>. O resultado costuma ser um código mais simples de usar.' },
        { tipo: 'atencao', html: 'Cuidado com o teste que <strong>nunca falha</strong>. Se você escreveu o teste depois e ele passou de primeira, quebre o código de propósito por um instante e veja se o teste acusa. Um teste que passa sempre não protege nada.' },
        { tipo: 'trabalho', html: 'Uma prática muito valorizada: quando aparece um bug, <strong>primeiro escreva um teste que reproduz o bug</strong> (ele falha), depois corrija (ele passa). Assim aquele bug nunca mais volta sem alguém perceber.' },
        { tipo: 'check', pergunta: 'Qual é a ordem do ciclo do TDD?', opcoes: ['Código, teste, deploy', 'Vermelho (teste falhando), verde (código mínimo), refatorar', 'Refatorar, vermelho, verde'], correta: 1, explicacao: 'No TDD o teste vem primeiro e falha (vermelho), depois o código mínimo o faz passar (verde) e só então se melhora o código (refatorar).' }
      ]
    },
    {
      id: 'testes-4',
      titulo: 'Depuração, code review e QA',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Depurar</strong> (<em>debugar</em>, de <em>debug</em>) é investigar e corrigir um bug. O jeito mais simples você já conhece: espalhar <code>console.log</code> para ver valores. Funciona, mas há uma ferramenta mais poderosa: o <strong>depurador</strong> (<em>debugger</em>), presente no navegador (DevTools, aberto com F12) e em editores como o VS Code.</p>` },
        { tipo: 'texto', html: `<p>Conceitos do depurador:</p>
<ul><li><strong>Breakpoint</strong> ("ponto de parada"): uma marca numa linha. Quando o programa chega ali, ele <strong>pausa</strong>, e você vê o valor de todas as variáveis naquele momento.</li>
<li><strong>Step over</strong> ("passar por cima"): executa a próxima linha e pausa de novo.</li>
<li><strong>Step into</strong> ("entrar"): se a linha chama uma função, entra nela para acompanhar por dentro.</li>
<li><strong>Continue</strong>: segue até o próximo breakpoint.</li>
<li><strong>Watch</strong> ("observar"): acompanha uma expressão enquanto o código anda.</li></ul>
<p>Em JavaScript, escrever a palavra <code>debugger;</code> no código funciona como um breakpoint quando as ferramentas do navegador estão abertas.</p>` },
        { tipo: 'codigo', codigo: `// Bug: a soma deveria ser 15, mas dá 10. Vamos investigar.
function somarAte(n) {
  let total = 0;
  for (let i = 1; i < n; i++) {
    // Num depurador você poria um breakpoint aqui.
    // Aqui, imitamos com console.log:
    console.log("i =", i, "| total antes =", total);
    total += i;
  }
  return total;
}
console.log("Resultado:", somarAte(5));
// Olhando o "rastro", percebemos que i nunca chega a 5:
// a condição deveria ser i <= n.`, executavel: true },
        { tipo: 'dica', html: 'Método para depurar: <strong>1)</strong> reproduza o bug de forma confiável; <strong>2)</strong> forme uma hipótese ("acho que é o laço"); <strong>3)</strong> verifique com breakpoint ou log; <strong>4)</strong> corrija; <strong>5)</strong> escreva um teste para ele não voltar. E <strong>leia a mensagem de erro inteira</strong> — ela geralmente diz o arquivo e a linha.' },
        { tipo: 'check', pergunta: 'O que acontece quando a execução chega a um breakpoint?', opcoes: ['O programa é encerrado', 'O programa pausa e você pode ver os valores das variáveis naquele ponto', 'A linha é apagada'], correta: 1, explicacao: 'Breakpoint é um ponto de pausa para inspeção. Depois você pode avançar linha a linha ou continuar.' },
        { tipo: 'texto', html: `<p><strong>Code review</strong> (revisão de código) é quando outra pessoa do time lê seu código antes de ele entrar no projeto principal. Normalmente acontece num <strong>Pull Request</strong> (PR, "pedido para juntar" suas mudanças), no GitHub ou GitLab. O revisor procura bugs, trechos confusos, falta de testes e problemas de segurança, e deixa comentários.</p>` },
        { tipo: 'texto', html: `<p>Boas práticas de code review:</p>
<ul><li>Como autor: mande PRs <strong>pequenos</strong>, com descrição clara do que mudou e por quê.</li>
<li>Como revisor: comente o <strong>código</strong>, não a pessoa. Prefira perguntas ("o que acontece se a lista vier vazia?") a ordens.</li>
<li>Diferencie o que é <strong>obrigatório</strong> (um bug) do que é <strong>sugestão</strong> (gosto pessoal).</li></ul>` },
        { tipo: 'atencao', html: 'Não leve comentário de code review para o lado pessoal. Até devs seniores recebem dezenas de comentários. É um dos melhores jeitos de aprender rápido no primeiro emprego.' },
        { tipo: 'texto', html: `<p><strong>QA</strong> (<em>Quality Assurance</em>, "garantia de qualidade") é também uma <strong>carreira</strong>. Profissionais de QA planejam e executam testes, escrevem <strong>casos de teste</strong>, relatam bugs de forma clara (passos para reproduzir, resultado esperado, resultado obtido) e automatizam testes E2E com ferramentas como <strong>Cypress</strong>, <strong>Playwright</strong> e <strong>Selenium</strong>. É uma porta de entrada comum na área de tecnologia, com caminho para QA automatizador, SDET (engenheiro de software focado em testes) ou desenvolvimento.</p>` },
        { tipo: 'trabalho', html: 'Um bom relatório de bug tem: título objetivo, passos numerados para reproduzir, o que era esperado, o que aconteceu, e prints ou logs (registros do sistema). Devs adoram receber bugs assim — e você vai escrever muitos, seja como QA ou como dev.' },
        { tipo: 'check', pergunta: 'Qual comentário de code review é mais adequado?', opcoes: ['"Esse código está horrível."', '"O que acontece aqui se a lista de itens vier vazia? Acho que dá divisão por zero."', '"Eu faria tudo diferente."'], correta: 1, explicacao: 'Bom review aponta algo concreto no código, explica o risco e convida à conversa. Os outros são vagos ou pessoais.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Qual a principal vantagem de testes automatizados sobre testes manuais?', opcoes: ['Nunca precisam ser escritos', 'Podem ser repetidos rapidamente a cada mudança, sem esforço humano', 'Eliminam todos os bugs', 'Só servem para sites'], correta: 1, explicacao: 'Testes automatizados rodam em segundos sempre que quiser. Eles precisam ser escritos, não eliminam todos os bugs e servem para qualquer software.', dificuldade: 1 },
    { pergunta: 'Um teste que verifica se a função <code>calcularFrete(100)</code> retorna 15, isoladamente, é um teste:', opcoes: ['Ponta a ponta', 'De integração', 'Unitário', 'De carga'], correta: 2, explicacao: 'Testa uma única função isolada: teste unitário.', dificuldade: 1 },
    { pergunta: 'O que significa AAA na escrita de testes?', opcoes: ['Arrange, Act, Assert (preparar, agir, verificar)', 'Analisar, Aprovar, Arquivar', 'Automático, Aleatório, Assíncrono', 'Ação, Atenção, Acerto'], correta: 0, explicacao: 'AAA = Arrange (prepara dados), Act (executa) e Assert (verifica o resultado).', dificuldade: 1 },
    { pergunta: 'Na pirâmide de testes, o topo (menor quantidade) é formado por testes:', opcoes: ['Unitários', 'Ponta a ponta (E2E)', 'De integração', 'De variáveis'], correta: 1, explicacao: 'E2E são lentos e caros, então ficam em menor quantidade no topo. Unitários formam a base.', dificuldade: 1 },
    { pergunta: 'O que é um breakpoint?', opcoes: ['Um erro fatal', 'Um tipo de teste', 'Uma quebra de linha no código', 'Um ponto onde a execução pausa para você inspecionar as variáveis'], correta: 3, explicacao: 'Breakpoint pausa a execução numa linha escolhida, para inspeção no depurador.', dificuldade: 1 },
    { pergunta: 'O que é uma regressão?', opcoes: ['Algo que funcionava e parou de funcionar depois de uma mudança', 'Voltar para uma versão antiga do código de propósito', 'Um tipo de gráfico', 'Um teste que roda de trás para frente'], correta: 0, explicacao: 'Regressão é um bug novo em algo que já funcionava. Testes automatizados existem muito para pegar regressões.', dificuldade: 1 },
    { pergunta: 'Qual é a ferramenta de testes mais popular no ecossistema JavaScript?', opcoes: ['Jest', 'MySQL', 'Git', 'Photoshop'], correta: 0, explicacao: 'Jest é um framework de testes JS. MySQL é banco de dados, Git é controle de versão e Photoshop é edição de imagem.', dificuldade: 1 },
    { pergunta: 'O que é code review?', opcoes: ['Reescrever o código do zero', 'Rodar os testes automatizados', 'Outra pessoa ler e comentar seu código antes de ele entrar no projeto', 'Apagar código antigo'], correta: 2, explicacao: 'Code review é a revisão feita por colegas, normalmente num Pull Request.', dificuldade: 1 },
    { pergunta: 'No Jest, qual verificador usar para comparar o conteúdo de dois arrays?', opcoes: ['toBe', 'toEqual', 'toThrow', 'toBeFalsy'], correta: 1, explicacao: 'toEqual compara o conteúdo. toBe compara se é exatamente o mesmo valor/objeto na memória, e falha para arrays diferentes com o mesmo conteúdo.', dificuldade: 2 },
    { pergunta: 'Um teste que verifica se a função <code>salvarPedido</code> realmente grava os dados no banco de dados é, tipicamente, um teste:', opcoes: ['Unitário', 'De integração', 'Ponta a ponta', 'Manual'], correta: 1, explicacao: 'Envolve duas partes trabalhando juntas (código e banco): integração. Não é E2E porque não passa pela tela como um usuário.', dificuldade: 2 },
    { pergunta: 'A regra é "desconto para idade a partir de 60 anos". Quais casos de teste exploram melhor o limite?', opcoes: ['20, 40 e 80', '59, 60 e 61', 'Só 60', '0 e 100'], correta: 1, explicacao: 'Testar logo abaixo, no limite e logo acima pega erros como usar > em vez de >=.', dificuldade: 2 },
    { pergunta: 'Qual a ordem correta do ciclo de TDD?', opcoes: ['Escrever código, escrever teste, refatorar', 'Refatorar, escrever teste, escrever código', 'Escrever teste que falha, escrever código mínimo para passar, refatorar', 'Escrever código, publicar, testar em produção'], correta: 2, explicacao: 'TDD é vermelho (teste falhando) → verde (código mínimo) → refatorar.', dificuldade: 2 },
    { pergunta: 'O que significa refatorar?', opcoes: ['Adicionar novas funcionalidades', 'Apagar todos os testes', 'Traduzir o código para outra linguagem', 'Mudar a estrutura interna do código sem mudar seu comportamento externo'], correta: 3, explicacao: 'Refatorar melhora a organização mantendo o mesmo comportamento. Adicionar funcionalidade é outra coisa.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>function media(l) {\n  let s = 0;\n  for (const n of l) s += n;\n  return s / l.length;\n}\nconsole.log(media([]));</code></pre>', opcoes: ['0', 'undefined', 'NaN', 'Erro'], correta: 2, explicacao: 'Com lista vazia, s = 0 e l.length = 0; 0 / 0 em JavaScript é NaN (não é um número). Um caso de borda clássico.', dificuldade: 2 },
    { pergunta: 'O que faz a linha <code>debugger;</code> num código JavaScript?', opcoes: ['Corrige os bugs automaticamente', 'Pausa a execução ali, como um breakpoint, se as ferramentas de desenvolvedor estiverem abertas', 'Apaga as variáveis', 'Imprime todas as variáveis no console'], correta: 1, explicacao: 'debugger; funciona como um breakpoint no código. Não corrige nada sozinho.', dificuldade: 2 },
    { pergunta: 'Qual destes é o melhor relatório de bug?', opcoes: ['"O sistema não funciona."', '"Botão Salvar quebrado, arrumem."', '"Ao clicar em Salvar com o campo e-mail vazio (passos: 1, 2, 3), esperava uma mensagem de erro, mas a tela fica branca."', '"Deu erro ontem, não lembro onde."'], correta: 2, explicacao: 'Um bom relatório tem passos para reproduzir, resultado esperado e resultado obtido. Os outros não permitem reproduzir o problema.', dificuldade: 2 },
    { pergunta: 'O que este teste Jest verifica?<pre><code>test("x", () => {\n  expect(() => dividir(1, 0)).toThrow();\n});</code></pre>', opcoes: ['Que dividir(1, 0) retorna 0', 'Que dividir(1, 0) lança um erro', 'Que dividir(1, 0) retorna Infinity', 'Que a função dividir não existe'], correta: 1, explicacao: 'toThrow espera que a função lance um erro. Por isso a chamada é embrulhada numa arrow function: o Jest a executa e observa se ela lança.', dificuldade: 3 },
    { pergunta: 'Por que <code>expect([1, 2]).toBe([1, 2])</code> falha no Jest?', opcoes: ['Porque toBe compara se é o mesmo objeto na memória, e são dois arrays diferentes', 'Porque arrays não podem ser testados', 'Porque a ordem dos itens está errada', 'Porque faltou o Arrange'], correta: 0, explicacao: 'toBe usa igualdade estrita (como ===); dois arrays criados separadamente são objetos distintos. Para comparar conteúdo, use toEqual.', dificuldade: 3 },
    { pergunta: 'Você encontrou e corrigiu um bug. Qual a melhor prática para garantir que ele não volte?', opcoes: ['Anotar num papel', 'Não mexer mais naquela parte do código', 'Pedir para o QA testar manualmente toda semana', 'Escrever um teste automatizado que reproduz o bug e passa com a correção'], correta: 3, explicacao: 'Um teste de regressão roda sempre, automaticamente, e acusa se o bug voltar. As outras opções dependem de memória ou esforço manual.', dificuldade: 3 },
    { pergunta: 'Um time tem 100% de cobertura de testes, mas vários bugs chegam à produção. Qual é a explicação mais provável?', opcoes: ['Cobertura de 100% garante zero bugs, então é impossível', 'O Jest está com defeito', 'Os testes executam o código, mas verificam pouco (asserts fracos) ou não testam casos de borda', 'Testes unitários não servem para nada'], correta: 2, explicacao: 'Cobertura mede quanto código foi executado, não se o comportamento foi bem verificado. Testes sem bons asserts ou sem casos de borda deixam bugs passarem.', dificuldade: 3 }
  ],
  desafios: [
    {
      id: 'testes-d1',
      titulo: 'Validar e-mail',
      enunciado: '<p>Escreva <code>validarEmail(email)</code> que retorna <code>true</code> se o texto for um e-mail <strong>válido segundo estas regras simples</strong>, e <code>false</code> caso contrário:</p><ol><li>Não pode ter espaços.</li><li>Deve ter <strong>exatamente um</strong> <code>@</code>.</li><li>Deve haver pelo menos um caractere <strong>antes</strong> do <code>@</code>.</li><li>A parte <strong>depois</strong> do <code>@</code> (o domínio) deve conter um ponto <code>.</code>, que não pode ser o primeiro nem o último caractere do domínio.</li></ol><p>Pense nos casos de borda! Exemplos: <code>"ana@site.com"</code> → <code>true</code>; <code>"ana@site"</code> → <code>false</code>; <code>"@site.com"</code> → <code>false</code>.</p>',
      codigoInicial: 'function validarEmail(email) {\n  // seu código aqui\n  return email.includes("@");\n}',
      nomeFuncao: 'validarEmail',
      testes: [
        { entrada: ['ana@site.com'], esperado: true },
        { entrada: ['ana@site'], esperado: false },
        { entrada: ['@site.com'], esperado: false },
        { entrada: ['ana@@site.com'], esperado: false },
        { entrada: ['ana silva@site.com'], esperado: false },
        { entrada: ['ana@site.'], esperado: false },
        { entrada: ['joao.p@empresa.com.br'], esperado: true }
      ],
      dica: 'Use email.split("@"): se não der exatamente 2 partes, é inválido. Depois confira usuario.length > 0, dominio.includes("."), !dominio.startsWith(".") e !dominio.endsWith("."). Para espaços, email.includes(" ").',
      solucao: 'function validarEmail(email) {\n  if (email.includes(" ")) return false;\n  const partes = email.split("@");\n  if (partes.length !== 2) return false;\n  const [usuario, dominio] = partes;\n  if (usuario.length === 0) return false;\n  if (!dominio.includes(".")) return false;\n  if (dominio.startsWith(".") || dominio.endsWith(".")) return false;\n  return true;\n}'
    },
    {
      id: 'testes-d2',
      titulo: 'Rodador de testes',
      enunciado: '<p>Você vai construir um mini executor de testes. Já existe a função <code>calcularDesconto(valor)</code>, que deveria dar 10% de desconto para compras <strong>a partir de</strong> R$ 100 — mas ela pode ter bugs.</p><p>Escreva <code>rodarTestes(casos)</code>, que recebe uma lista de casos de teste como <code>{ entrada: 100, esperado: 90 }</code>, executa <code>calcularDesconto(caso.entrada)</code> para cada um e retorna um objeto <code>{ passaram: X, falharam: Y }</code>.</p><p>Não corrija <code>calcularDesconto</code>: o objetivo é que seu executor <strong>descubra</strong> quantos casos falham.</p>',
      codigoInicial: 'function calcularDesconto(valor) {\n  if (valor > 100) return valor * 0.9; // bug proposital: deveria ser >=\n  return valor;\n}\n\nfunction rodarTestes(casos) {\n  let passaram = 0;\n  let falharam = 0;\n  // seu código aqui\n  return { passaram, falharam };\n}',
      nomeFuncao: 'rodarTestes',
      testes: [
        { entrada: [[{ entrada: 200, esperado: 180 }, { entrada: 50, esperado: 50 }]], esperado: { passaram: 2, falharam: 0 } },
        { entrada: [[{ entrada: 100, esperado: 90 }]], esperado: { passaram: 0, falharam: 1 } },
        { entrada: [[{ entrada: 99, esperado: 99 }, { entrada: 100, esperado: 90 }, { entrada: 101, esperado: 90.9 }]], esperado: { passaram: 2, falharam: 1 } },
        { entrada: [[]], esperado: { passaram: 0, falharam: 0 } },
        { entrada: [[{ entrada: 0, esperado: 0 }, { entrada: 300, esperado: 1 }]], esperado: { passaram: 1, falharam: 1 } }
      ],
      dica: 'Percorra os casos com for...of. Para cada um, calcule const obtido = calcularDesconto(caso.entrada) e compare com caso.esperado usando ===. Some 1 em passaram ou em falharam.',
      solucao: 'function calcularDesconto(valor) {\n  if (valor > 100) return valor * 0.9; // bug proposital: deveria ser >=\n  return valor;\n}\n\nfunction rodarTestes(casos) {\n  let passaram = 0;\n  let falharam = 0;\n  for (const caso of casos) {\n    const obtido = calcularDesconto(caso.entrada);\n    if (obtido === caso.esperado) passaram++;\n    else falharam++;\n  }\n  return { passaram, falharam };\n}'
    }
  ],
  flashcards: [
    { frente: 'Bug', verso: 'Defeito no software: o programa se comporta diferente do esperado.' },
    { frente: 'Teste unitário', verso: 'Testa uma pequena unidade isolada (função, classe). Rápido e barato; base da pirâmide.' },
    { frente: 'Teste de integração', verso: 'Testa partes trabalhando juntas, como código + banco de dados.' },
    { frente: 'Teste ponta a ponta (E2E)', verso: 'Simula um usuário real usando o sistema inteiro. Lento; poucos, no topo da pirâmide.' },
    { frente: 'Pirâmide de testes', verso: 'Muitos unitários na base, alguns de integração no meio, poucos E2E no topo.' },
    { frente: 'AAA', verso: 'Arrange (preparar), Act (agir), Assert (verificar): estrutura de um bom teste.' },
    { frente: 'Jest: toBe x toEqual', verso: 'toBe: igualdade exata (===), para valores simples. toEqual: compara o conteúdo de objetos e arrays.' },
    { frente: 'Caso de borda', verso: 'Situação nos limites ou incomum: lista vazia, zero, negativo, texto vazio, valor exatamente no limite.' },
    { frente: 'TDD', verso: 'Teste antes do código: vermelho (teste falha) → verde (código mínimo) → refatorar.' },
    { frente: 'Breakpoint', verso: 'Ponto de pausa no depurador para inspecionar variáveis e avançar linha a linha.' },
    { frente: 'Code review', verso: 'Revisão do código por colegas antes de entrar no projeto, geralmente num Pull Request.' },
    { frente: 'QA', verso: 'Quality Assurance (garantia de qualidade): área e carreira que planeja, executa e automatiza testes.' }
  ]
});
