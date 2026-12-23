registrarDisciplina({
  id: 'html-css',
  nome: 'HTML e CSS: Construindo Páginas',
  semestre: 2,
  icone: '🎨',
  resumo: 'Aprenda a montar a estrutura de uma página com HTML e a deixá-la bonita e adaptável a qualquer tela com CSS — a base de tudo que aparece num site.',
  aulas: [
    {
      id: 'html-css-1',
      titulo: 'O esqueleto de uma página: HTML',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Toda página da internet que você já abriu é, no fundo, um <strong>arquivo de texto</strong>. Esse texto é escrito numa linguagem chamada <strong>HTML</strong> (sigla em inglês para "Linguagem de Marcação de Hipertexto").</p>
<p>HTML <strong>não é uma linguagem de programação</strong>: ela não faz contas nem toma decisões. Ela é uma linguagem de <strong>marcação</strong>, ou seja, serve para <em>marcar</em> o que cada pedaço do texto é: "isto é um título", "isto é um parágrafo", "isto é uma imagem".</p>
<p>Pense numa casa: o HTML é a <strong>estrutura</strong> (paredes, portas, janelas). O CSS, que veremos depois, é a <strong>decoração</strong> (cor da parede, tamanho dos móveis). E o JavaScript é a <strong>parte elétrica</strong>, que faz as coisas funcionarem quando você aperta um botão.</p>` },
        { tipo: 'texto', html: `<p>As marcações do HTML se chamam <strong>tags</strong> (etiquetas). Uma tag é escrita entre os sinais de menor e maior: <code>&lt;p&gt;</code>. A maioria das tags tem uma <strong>abertura</strong> e um <strong>fechamento</strong> (com barra): <code>&lt;p&gt;Olá!&lt;/p&gt;</code>. Tudo o que fica entre as duas é o <strong>conteúdo</strong>, e o conjunto inteiro é chamado de <strong>elemento</strong>.</p>` },
        { tipo: 'codigo', legenda: 'HTML', codigo: `<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Minha primeira página</title>
  </head>
  <body>
    <h1>Olá, mundo!</h1>
    <p>Esta é a minha primeira página.</p>
  </body>
</html>` },
        { tipo: 'texto', html: `<p>Vamos destrinchar esse esqueleto, que aparece em <strong>toda</strong> página:</p>
<ul>
<li><code>&lt;!DOCTYPE html&gt;</code>: avisa ao navegador que é um documento HTML moderno.</li>
<li><code>&lt;html lang="pt-BR"&gt;</code>: a caixa que envolve tudo. O <code>lang</code> diz o idioma (ajuda leitores de tela e o Google).</li>
<li><code>&lt;head&gt;</code> (cabeça): informações <em>sobre</em> a página que não aparecem no corpo, como o título da aba e a codificação de letras (<code>UTF-8</code>, que permite acentos).</li>
<li><code>&lt;body&gt;</code> (corpo): tudo o que o usuário <strong>vê</strong>.</li>
</ul>` },
        { tipo: 'texto', html: `<p>Tags podem ter <strong>atributos</strong>: informações extras escritas dentro da tag de abertura, no formato <code>nome="valor"</code>. Exemplo: <code>&lt;html lang="pt-BR"&gt;</code> tem o atributo <code>lang</code> com o valor <code>pt-BR</code>.</p>
<p>Elementos também podem ficar <strong>dentro</strong> de outros, como caixinhas dentro de caixas. Chamamos isso de <strong>aninhamento</strong>. Por isso usamos recuo (espaços no começo da linha): para enxergar quem está dentro de quem.</p>` },
        { tipo: 'check', pergunta: "Em qual parte do documento HTML fica o conteúdo que o usuário vê na tela?", opcoes: ["Dentro do body", "Dentro do head", "Antes do DOCTYPE"], correta: 0, explicacao: "O body é o corpo da página: tudo o que aparece na tela fica nele. O head guarda informações sobre a página, como o título da aba." },
        { tipo: 'atencao', html: `Esquecer de fechar uma tag é o erro mais comum de iniciante. O navegador é "bonzinho" e tenta adivinhar, mas o resultado pode sair estranho (um texto inteiro em negrito, por exemplo). Sempre que abrir <code>&lt;p&gt;</code>, já escreva o <code>&lt;/p&gt;</code>.` },
        { tipo: 'dica', html: `Para testar, crie um arquivo chamado <code>index.html</code> num editor de texto, cole o esqueleto acima e abra o arquivo com dois cliques: ele abre no navegador. Não precisa instalar nada!` },
        { tipo: 'texto', html: `<p><strong>Como o navegador mostra a página?</strong> Em resumo:</p>
<ol>
<li>Ele <strong>baixa</strong> o arquivo HTML.</li>
<li>Lê o texto e monta uma "árvore" de elementos na memória, chamada <strong>DOM</strong> (Modelo de Objeto do Documento). É como uma árvore genealógica: <code>html</code> é o avô, <code>body</code> é o pai, <code>h1</code> e <code>p</code> são os filhos.</li>
<li>Baixa e aplica o <strong>CSS</strong>, calculando cor, tamanho e posição de cada elemento (etapa chamada de <em>layout</em>).</li>
<li><strong>Pinta</strong> os pixels na tela (etapa chamada de <em>renderização</em>).</li>
</ol>` },
        { tipo: 'check', pergunta: "O que é o DOM?", opcoes: ["Um programa para editar HTML", "Um tipo de imagem usada em sites", "A árvore de elementos que o navegador monta a partir do HTML"], correta: 2, explicacao: "O DOM é a representação em árvore que o navegador cria ao ler o HTML. É com ele que o JavaScript conversa para mudar a página." },
        { tipo: 'trabalho', html: `No trabalho, quase ninguém escreve o esqueleto à mão: o editor de código cria com um atalho (no VS Code, digite <code>!</code> e aperte Tab). Mas entender cada linha é essencial: quando um acento aparece "quebrado" (tipo <code>Ã§</code>), a primeira coisa que um dev confere é se o <code>&lt;meta charset="UTF-8"&gt;</code> está lá.` }
      ]
    },
    {
      id: 'html-css-2',
      titulo: 'Tags essenciais, semântica e acessibilidade',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Agora vamos conhecer as tags que você vai usar todo dia:</p>
<ul>
<li><code>&lt;h1&gt;</code> a <code>&lt;h6&gt;</code>: <strong>títulos</strong> (headings), do mais importante (h1) ao menos importante (h6).</li>
<li><code>&lt;p&gt;</code>: <strong>parágrafo</strong>.</li>
<li><code>&lt;a href="..."&gt;</code>: <strong>link</strong> (a de "âncora"). O atributo <code>href</code> diz para onde o link leva.</li>
<li><code>&lt;img src="..." alt="..."&gt;</code>: <strong>imagem</strong>. <code>src</code> é o endereço do arquivo e <code>alt</code> é um texto que descreve a imagem.</li>
<li><code>&lt;ul&gt;</code> (lista com marcadores) e <code>&lt;ol&gt;</code> (lista numerada), sempre com itens <code>&lt;li&gt;</code> dentro.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'HTML', codigo: `<h1>Receita de bolo</h1>
<img src="bolo.jpg" alt="Bolo de chocolate com cobertura brilhante">
<p>Uma receita fácil, pronta em <strong>40 minutos</strong>.</p>

<h2>Ingredientes</h2>
<ul>
  <li>2 ovos</li>
  <li>1 xícara de açúcar</li>
</ul>

<h2>Modo de preparo</h2>
<ol>
  <li>Misture tudo.</li>
  <li>Asse por 30 minutos.</li>
</ol>

<a href="https://exemplo.com/receitas">Ver mais receitas</a>` },
        { tipo: 'texto', html: `<p>Repare que <code>&lt;img&gt;</code> <strong>não tem fechamento</strong>. Algumas tags são <strong>vazias</strong>: não têm conteúdo dentro, só atributos. Outras assim são <code>&lt;br&gt;</code> (quebra de linha), <code>&lt;input&gt;</code> e <code>&lt;meta&gt;</code>.</p>` },
        { tipo: 'texto', html: `<p><strong>Formulários</strong> são como o site recebe dados do usuário (login, cadastro, busca). Eles usam:</p>
<ul>
<li><code>&lt;form&gt;</code>: envolve o formulário inteiro.</li>
<li><code>&lt;label&gt;</code>: o <strong>rótulo</strong> (texto que diz o que preencher).</li>
<li><code>&lt;input&gt;</code>: o campo. O atributo <code>type</code> muda o tipo: <code>text</code>, <code>email</code>, <code>password</code> (esconde o que é digitado), <code>checkbox</code>...</li>
<li><code>&lt;button&gt;</code>: o botão.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'HTML', codigo: `<form>
  <label for="email">Seu e-mail</label>
  <input type="email" id="email" name="email" required>

  <label for="senha">Senha</label>
  <input type="password" id="senha" name="senha">

  <button type="submit">Entrar</button>
</form>` },
        { tipo: 'texto', html: `<p>O <code>for="email"</code> do label aponta para o <code>id="email"</code> do input. Isso <strong>liga</strong> os dois: clicar no texto coloca o cursor no campo, e leitores de tela leem "Seu e-mail" quando o campo recebe foco. O <code>required</code> torna o campo obrigatório.</p>` },
        { tipo: 'check', pergunta: "Para que serve o atributo <code>for</code> na tag <code>&lt;label&gt;</code>?", opcoes: ["Para repetir o campo várias vezes", "Para ligar o rótulo ao campo que tem o mesmo id", "Para deixar o texto em negrito"], correta: 1, explicacao: "O for aponta para o id do campo. Assim o rótulo fica associado ao input, o que ajuda na usabilidade e na acessibilidade." },
        { tipo: 'texto', html: `<p><strong>HTML semântico</strong> significa usar a tag que <strong>descreve o significado</strong> do conteúdo, e não só a aparência. Em vez de colocar tudo dentro de <code>&lt;div&gt;</code> (uma caixa genérica, sem significado), use:</p>
<ul>
<li><code>&lt;header&gt;</code>: cabeçalho (logo, menu).</li>
<li><code>&lt;nav&gt;</code>: área de navegação (links do menu).</li>
<li><code>&lt;main&gt;</code>: conteúdo principal (só um por página).</li>
<li><code>&lt;article&gt;</code>: conteúdo independente, como um post.</li>
<li><code>&lt;section&gt;</code>: uma seção temática.</li>
<li><code>&lt;footer&gt;</code>: rodapé.</li>
</ul>
<p>Para o usuário que enxerga, o visual pode ficar igual. Mas o Google entende melhor a página, e quem usa <strong>leitor de tela</strong> (programa que lê a página em voz alta para pessoas cegas) consegue pular direto para o menu ou para o conteúdo.</p>` },
        { tipo: 'texto', html: `<p><strong>Acessibilidade</strong> é fazer o site funcionar para <strong>todas</strong> as pessoas, incluindo quem tem deficiência visual, motora ou auditiva. O básico que todo iniciante deve fazer:</p>
<ul>
<li>Toda imagem com <code>alt</code> descritivo (se for só decoração, use <code>alt=""</code> vazio para o leitor de tela pular).</li>
<li>Todo campo de formulário com <code>&lt;label&gt;</code>.</li>
<li>Títulos em ordem (h1, depois h2, depois h3), sem pular só porque "o h4 é menorzinho".</li>
<li>Texto de link que faça sentido sozinho: "Ver receitas" em vez de "clique aqui".</li>
</ul>` },
        { tipo: 'atencao', html: `Não escolha a tag pela aparência! Usar <code>&lt;h3&gt;</code> só porque o tamanho da letra ficou bonito quebra a hierarquia da página. Tamanho e cor são trabalho do CSS; o HTML diz <em>o que</em> o conteúdo é.` },
        { tipo: 'check', pergunta: "Qual é o melhor valor para o alt de uma foto de produto numa loja?", opcoes: ["alt=\"imagem\"", "Não colocar alt", "alt=\"Tênis de corrida azul, vista lateral\""], correta: 2, explicacao: "O alt deve descrever a imagem para quem não pode vê-la. \"imagem\" não diz nada, e sem alt o leitor de tela pode ler o nome do arquivo." },
        { tipo: 'trabalho', html: `Em muitas empresas, acessibilidade é exigida por lei ou contrato (no Brasil existe a Lei Brasileira de Inclusão). Ferramentas como o <strong>Lighthouse</strong>, que já vem no Chrome, dão uma nota de acessibilidade para a página, e é comum o code review (revisão do código por um colega) barrar uma imagem sem <code>alt</code>.` }
      ]
    },
    {
      id: 'html-css-3',
      titulo: 'CSS: cores, seletores, classes e o box model',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>CSS</strong> (Folhas de Estilo em Cascata) é a linguagem que diz <strong>como</strong> os elementos aparecem: cor, tamanho, espaçamento, posição. Uma <strong>regra</strong> CSS tem duas partes:</p>
<ul>
<li>o <strong>seletor</strong>: <em>quem</em> vai receber o estilo;</li>
<li>as <strong>declarações</strong>: pares <code>propriedade: valor;</code> entre chaves.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'CSS', codigo: `h1 {
  color: navy;          /* cor do texto */
  font-size: 32px;      /* tamanho da letra */
}

p {
  color: #333333;
  line-height: 1.5;     /* espaço entre linhas */
}` },
        { tipo: 'texto', html: `<p>Normalmente o CSS fica num arquivo separado (por exemplo <code>estilo.css</code>), ligado ao HTML dentro do <code>&lt;head&gt;</code> com <code>&lt;link rel="stylesheet" href="estilo.css"&gt;</code>. Assim, um único arquivo estiliza o site inteiro.</p>
<p><strong>Seletores mais usados:</strong></p>
<ul>
<li><code>p</code>: seletor de <strong>tag</strong>, pega todos os parágrafos.</li>
<li><code>.destaque</code>: seletor de <strong>classe</strong> (com ponto), pega todo elemento com <code>class="destaque"</code>.</li>
<li><code>#topo</code>: seletor de <strong>id</strong> (com cerquilha), pega o elemento único com <code>id="topo"</code>.</li>
<li><code>nav a</code>: seletor de <strong>descendente</strong>, pega links que estão dentro de <code>nav</code>.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'HTML', codigo: `<p class="aviso">Promoção acaba hoje!</p>
<p>Texto comum.</p>
<button class="botao botao-principal">Comprar</button>` },
        { tipo: 'codigo', legenda: 'CSS', codigo: `.aviso {
  background-color: #fff3cd;
  font-weight: bold;
}

.botao {
  padding: 8px 16px;
  border-radius: 6px;
}

.botao-principal {
  background-color: #0d6efd;
  color: white;
}` },
        { tipo: 'dica', html: `Prefira <strong>classes</strong> para estilizar. Um elemento pode ter várias classes separadas por espaço (<code>class="botao botao-principal"</code>) e a mesma classe pode ser usada em muitos elementos. O <code>id</code> deve ser único na página, então é ruim para estilos que se repetem.` },
        { tipo: 'texto', html: `<p><strong>Cores</strong> podem ser escritas de vários jeitos:</p>
<ul>
<li>Por nome: <code>red</code>, <code>navy</code>, <code>white</code>.</li>
<li><strong>RGB</strong>: <code>rgb(255, 0, 0)</code>. Toda cor da tela é uma mistura de <strong>vermelho, verde e azul</strong> (Red, Green, Blue), cada um de 0 a 255.</li>
<li><strong>Hexadecimal</strong>: <code>#ff0000</code>. É o mesmo RGB escrito em base 16: dois dígitos para vermelho, dois para verde, dois para azul. Os dígitos vão de 0 a 9 e depois de a até f (a=10 ... f=15). Então <code>ff</code> = 255 e <code>00</code> = 0.</li>
</ul>
<p>Exemplos: <code>#000000</code> é preto (tudo zero), <code>#ffffff</code> é branco (tudo no máximo), <code>#00ff00</code> é verde puro.</p>` },
        { tipo: 'check', pergunta: "Que cor é #0000ff?", opcoes: ["Azul puro", "Verde puro", "Vermelho puro"], correta: 0, explicacao: "Os pares são vermelho (00), verde (00) e azul (ff = 255). Só o azul está no máximo." },
        { tipo: 'texto', html: `<p><strong>Box model (modelo de caixa):</strong> para o CSS, <strong>todo elemento é uma caixa</strong> com quatro camadas, de dentro para fora:</p>
<ol>
<li><strong>content</strong> (conteúdo): o texto ou imagem;</li>
<li><strong>padding</strong> (preenchimento): espaço <em>interno</em>, entre o conteúdo e a borda;</li>
<li><strong>border</strong> (borda): a linha em volta;</li>
<li><strong>margin</strong> (margem): espaço <em>externo</em>, que afasta a caixa das vizinhas.</li>
</ol>
<p>Pense num quadro na parede: a foto é o conteúdo, o paspatur branco é o padding, a moldura é a borda e o espaço até o próximo quadro é a margem.</p>` },
        { tipo: 'codigo', legenda: 'CSS', codigo: `.cartao {
  width: 300px;
  padding: 16px;            /* espaço interno */
  border: 2px solid #ccc;   /* espessura, estilo, cor */
  margin: 20px;             /* espaço externo */
  box-sizing: border-box;   /* width passa a incluir padding e borda */
}` },
        { tipo: 'atencao', html: `Por padrão, o <code>width</code> vale só para o conteúdo: um cartão com <code>width: 300px</code>, <code>padding: 16px</code> e borda de 2px ocupa na verdade 300 + 32 + 4 = <strong>336px</strong>. Isso confunde todo iniciante. Por isso quase todo projeto usa <code>box-sizing: border-box</code>, que faz o width incluir padding e borda.` },
        { tipo: 'texto', html: `<p>E o "cascata" do nome? Quando duas regras brigam pelo mesmo elemento, o navegador decide por <strong>especificidade</strong> (id vence classe, que vence tag) e, em caso de empate, vence a regra que aparece <strong>por último</strong> no arquivo.</p>` },
        { tipo: 'check', pergunta: "Qual camada do box model cria espaço ENTRE duas caixas vizinhas?", opcoes: ["padding", "margin", "content"], correta: 1, explicacao: "A margin é o espaço externo, que afasta a caixa das outras. O padding é espaço interno, dentro da borda." },
        { tipo: 'trabalho', html: `Empresas costumam ter um <strong>design system</strong>: um conjunto padronizado de cores, tamanhos e componentes (botões, cartões). No dia a dia você vai receber um layout feito por um designer no <strong>Figma</strong> (programa de design) com as cores em hexadecimal, e seu trabalho é traduzir aquilo em classes CSS.` }
      ]
    },
    {
      id: 'html-css-4',
      titulo: 'Layout com flexbox e páginas responsivas',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Por padrão, alguns elementos (como <code>&lt;div&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;h1&gt;</code>) são <strong>blocos</strong>: ocupam a linha inteira e empilham um embaixo do outro. Outros (como <code>&lt;a&gt;</code>, <code>&lt;strong&gt;</code>) são <strong>em linha</strong> (inline): ficam no meio do texto.</p>
<p>Mas e quando queremos itens <strong>lado a lado</strong>, como um menu ou uma fileira de cartões? Para isso existe o <strong>flexbox</strong> ("caixa flexível").</p>` },
        { tipo: 'texto', html: `<p>No flexbox há dois papéis:</p>
<ul>
<li>o <strong>contêiner</strong> (o pai), que recebe <code>display: flex</code>;</li>
<li>os <strong>itens</strong> (os filhos diretos), que passam a se organizar numa linha.</li>
</ul>
<p>Propriedades principais do contêiner:</p>
<ul>
<li><code>flex-direction</code>: <code>row</code> (em linha, padrão) ou <code>column</code> (em coluna).</li>
<li><code>justify-content</code>: alinha no <strong>eixo principal</strong> (na horizontal, se for row): <code>flex-start</code>, <code>center</code>, <code>space-between</code>...</li>
<li><code>align-items</code>: alinha no <strong>eixo cruzado</strong> (na vertical, se for row).</li>
<li><code>gap</code>: espaço entre os itens.</li>
<li><code>flex-wrap: wrap</code>: deixa os itens "quebrarem" para a linha de baixo se não couberem.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'HTML', codigo: `<nav class="menu">
  <a href="/">Início</a>
  <a href="/produtos">Produtos</a>
  <a href="/contato">Contato</a>
</nav>` },
        { tipo: 'codigo', legenda: 'CSS', codigo: `.menu {
  display: flex;
  justify-content: space-between; /* espalha os links */
  align-items: center;            /* centraliza na vertical */
  gap: 16px;
}` },
        { tipo: 'dica', html: `O truque clássico para <strong>centralizar algo no meio da tela</strong>: no pai, use <code>display: flex; justify-content: center; align-items: center;</code>. Antes do flexbox isso era um pesadelo!` },
        { tipo: 'check', pergunta: "Em qual elemento você coloca display: flex para alinhar três cartões lado a lado?", opcoes: ["Em cada cartão", "No elemento pai que contém os cartões", "No body, sempre"], correta: 1, explicacao: "O display: flex vai no contêiner (pai). Os filhos diretos dele viram itens flex e se organizam em linha." },
        { tipo: 'texto', html: `<p><strong>Responsividade</strong> é a página se adaptar ao tamanho da tela: celular, tablet, computador. Mais da metade dos acessos à internet vem do celular, então isso não é opcional.</p>
<p>Três ingredientes:</p>
<ol>
<li>A meta tag <code>viewport</code> no <code>&lt;head&gt;</code> (aquela do esqueleto), que diz ao celular para não "fingir" que é uma tela de computador.</li>
<li>Medidas flexíveis: porcentagens (<code>width: 100%</code>), <code>max-width</code>, e unidades como <code>rem</code> (relativa ao tamanho da letra padrão).</li>
<li><strong>Media queries</strong>: regras CSS que só valem a partir de (ou até) certo tamanho de tela.</li>
</ol>` },
        { tipo: 'codigo', legenda: 'CSS', codigo: `/* Celular primeiro: cartões empilhados */
.cartoes {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* A partir de 768px de largura (tablet e computador): lado a lado */
@media (min-width: 768px) {
  .cartoes {
    flex-direction: row;
  }
}` },
        { tipo: 'texto', html: `<p>A ideia acima se chama <strong>mobile first</strong> ("celular primeiro"): você escreve o estilo para a tela pequena e usa <code>min-width</code> para ir acrescentando ajustes nas telas maiores. É a abordagem mais usada hoje.</p>` },
        { tipo: 'atencao', html: `Esquecer a meta tag <code>viewport</code> faz o site aparecer "miniaturizado" no celular, mesmo com media queries perfeitas. Se o layout responsivo não funcionar no celular, confira ela primeiro.` },
        { tipo: 'check', pergunta: "A regra dentro de @media (min-width: 768px) vale para qual tela?", opcoes: ["Telas com 768px de largura ou mais", "Telas com menos de 768px", "Só telas de exatamente 768px"], correta: 0, explicacao: "min-width significa \"largura mínima\": a regra passa a valer quando a tela tem pelo menos 768px." },
        { tipo: 'dica', html: `No navegador, aperte <strong>F12</strong> para abrir o DevTools (ferramentas do desenvolvedor) e clique no ícone de celular: você vê a página como se fosse num aparelho de qualquer tamanho. Dá até para editar o CSS ali e ver o resultado na hora.` },
        { tipo: 'trabalho', html: `Antes de dizer "terminei" numa tarefa de front-end (a parte do sistema que o usuário vê), um dev testa a tela em pelo menos três larguras: celular (uns 375px), tablet e computador. Bug de layout quebrado no celular é um dos mais reportados por clientes.` }
      ]
    }
  ],
  questoes: [
    { pergunta: "O que o HTML faz numa página?", opcoes: ["Faz contas e toma decisões", "Define as cores e o tamanho das letras", "Define a estrutura e o significado do conteúdo", "Guarda dados num banco de dados"], correta: 2, explicacao: "HTML é linguagem de marcação: diz o que cada parte é (título, parágrafo, imagem). Cores e tamanhos são do CSS; lógica é do JavaScript; banco de dados é outra tecnologia.", dificuldade: 1 },
    { pergunta: "Qual tag cria um link?", opcoes: ["A tag a", "A tag href", "A tag link", "A tag url"], correta: 0, explicacao: "A tag a (âncora) cria links, com o destino no atributo href. A tag link existe, mas serve para ligar arquivos (como o CSS) dentro do head. href é atributo, não tag, e url não existe.", dificuldade: 1 },
    { pergunta: "Para que serve o atributo alt de uma imagem?", opcoes: ["Definir a altura da imagem", "Deixar a imagem alternada com outra", "Indicar o endereço do arquivo", "Descrever a imagem para quem não pode vê-la"], correta: 3, explicacao: "alt é o texto alternativo, lido por leitores de tela e mostrado se a imagem não carregar. O endereço é o src; altura é height.", dificuldade: 1 },
    { pergunta: "Qual a diferença entre <code>&lt;ul&gt;</code> e <code>&lt;ol&gt;</code>?", opcoes: ["ul é para links e ol para imagens", "ul é lista com marcadores e ol é lista numerada", "ul é obsoleta e ol é a nova", "Não há diferença"], correta: 1, explicacao: "ul = unordered list (lista não ordenada, com bolinhas); ol = ordered list (lista ordenada, numerada). Os itens das duas usam a tag li.", dificuldade: 1 },
    { pergunta: "O que fica dentro do <code>&lt;head&gt;</code>?", opcoes: ["Informações sobre a página, como o título da aba e o charset", "O rodapé", "O menu do site", "Todo o conteúdo visível"], correta: 0, explicacao: "O head guarda metadados (título da aba, codificação, links para CSS). O conteúdo visível, incluindo menu e rodapé, fica no body.", dificuldade: 1 },
    { pergunta: "Qual seletor CSS pega todos os elementos com class=\"card\"?", opcoes: ["#card", "card", "*card", ".card"], correta: 3, explicacao: "Classe usa ponto (.card). # é para id, e \"card\" sem nada procuraria uma tag chamada card.", dificuldade: 1 },
    { pergunta: "Qual cor é #ffffff?", opcoes: ["Preto", "Vermelho", "Branco", "Cinza médio"], correta: 2, explicacao: "ff é 255, o máximo. Vermelho, verde e azul no máximo formam branco. #000000 seria preto.", dificuldade: 1 },
    { pergunta: "Qual camada do box model é o espaço interno entre o conteúdo e a borda?", opcoes: ["margin", "padding", "border", "outline"], correta: 1, explicacao: "padding é o espaço interno. margin é o espaço externo, border é a linha em volta, e outline é um contorno à parte, fora do box model.", dificuldade: 1 },
    { pergunta: "Por que ligar um <code>&lt;label&gt;</code> a um <code>&lt;input&gt;</code> com <code>for</code> e <code>id</code>?", opcoes: ["Para o campo ficar obrigatório", "Para enviar o formulário mais rápido", "Para criptografar a senha", "Para o leitor de tela anunciar o rótulo e o clique no texto focar o campo"], correta: 3, explicacao: "A ligação label/input é de acessibilidade e usabilidade. Obrigatoriedade é o atributo required; o HTML não criptografa nada.", dificuldade: 2 },
    { pergunta: "Qual opção é um exemplo de HTML semântico?", opcoes: ["A tag footer", "Uma div com class=\"rodape\"", "Um span com id=\"rodape\"", "O texto rodapé dentro da tag b (negrito)"], correta: 0, explicacao: "A tag footer diz o significado (rodapé) para navegadores, buscadores e leitores de tela. Uma div ou span com classe parece igual na tela, mas não carrega significado.", dificuldade: 2 },
    { pergunta: "Um elemento tem width: 200px, padding: 10px, border: 5px e o box-sizing padrão (content-box). Qual a largura total ocupada, sem contar a margem?", opcoes: ["200px", "230px", "215px", "210px"], correta: 1, explicacao: "No content-box o width vale só para o conteúdo: 200 + 10 + 10 (padding dos dois lados) + 5 + 5 (borda dos dois lados) = 230px. Com border-box, seriam 200px.", dificuldade: 2 },
    { pergunta: "Para alinhar itens lado a lado com flexbox, onde se coloca display: flex?", opcoes: ["Em cada item filho", "No head", "No elemento pai (contêiner)", "Na tag html, obrigatoriamente"], correta: 2, explicacao: "display: flex vai no contêiner; os filhos diretos se organizam automaticamente.", dificuldade: 2 },
    { pergunta: "Com flex-direction: row, qual propriedade alinha os itens na HORIZONTAL?", opcoes: ["align-items", "justify-content", "text-align", "vertical-align"], correta: 1, explicacao: "justify-content alinha no eixo principal, que em row é horizontal. align-items cuida do eixo cruzado (vertical, em row). text-align e vertical-align não controlam o flexbox.", dificuldade: 2 },
    { pergunta: "O que faz a media query @media (max-width: 600px) { ... }?", opcoes: ["Só funciona em impressoras", "Aplica as regras em telas com mais de 600px", "Limita a página a 600px em todas as telas", "Aplica as regras em telas de até 600px de largura"], correta: 3, explicacao: "max-width = largura máxima: as regras valem enquanto a tela tiver 600px ou menos. Para telas maiores, usaríamos min-width.", dificuldade: 2 },
    { pergunta: "Um site com media queries corretas aparece minúsculo no celular. Qual a causa mais provável?", opcoes: ["Falta a meta tag viewport no head", "O CSS está num arquivo separado", "Faltou o atributo alt nas imagens", "O site usa flexbox"], correta: 0, explicacao: "Sem a meta tag viewport, o celular simula uma tela larga de computador e encolhe tudo. As outras opções não causam isso.", dificuldade: 2 },
    { pergunta: "Qual a ordem correta das etapas quando o navegador mostra uma página?", opcoes: ["Pinta a tela, baixa o HTML, monta o DOM", "Monta o DOM, baixa o HTML, pinta a tela", "Baixa o HTML, monta o DOM, calcula o layout com o CSS, pinta a tela", "Calcula o layout, baixa o CSS, baixa o HTML"], correta: 2, explicacao: "O navegador precisa primeiro baixar e ler o HTML para montar a árvore (DOM); depois aplica o CSS para calcular posições e tamanhos; por fim pinta os pixels.", dificuldade: 2 },
    { pergunta: "Dado o CSS <pre>p { color: blue; }\n.aviso { color: red; }</pre> de que cor fica <code>&lt;p class=\"aviso\"&gt;Oi&lt;/p&gt;</code>?", opcoes: ["Vermelho, porque seletor de classe é mais específico que seletor de tag", "Azul, porque a regra de p vem primeiro", "Roxo, mistura das duas", "Preto, porque as regras se anulam"], correta: 0, explicacao: "Na cascata, a especificidade decide: classe vence tag. A ordem só desempata quando as especificidades são iguais. Cores não se misturam.", dificuldade: 3 },
    { pergunta: "Qual é o código hexadecimal de rgb(255, 165, 0)?", opcoes: ["#ff16500", "#a5ff00", "#ffa500", "#ff0a50"], correta: 2, explicacao: "255 = ff, 165 = a5 (10×16 + 5) e 0 = 00, na ordem vermelho, verde, azul: #ffa500 (laranja). As outras trocam a ordem ou não convertem para base 16.", dificuldade: 3 },
    { pergunta: "Num site, os títulos estão assim: h1 \"Loja\", depois h4 \"Promoções\" (escolhido porque a letra é menor). Qual o problema?", opcoes: ["Nenhum, o tamanho da letra é o que importa", "h1 só pode ser usado no head", "h4 não existe em HTML", "Pula a hierarquia de títulos, atrapalhando leitores de tela e buscadores; o tamanho deve ser ajustado no CSS"], correta: 3, explicacao: "Títulos devem seguir a hierarquia (h1, h2, h3...). A tag diz a importância; a aparência se ajusta com CSS. h4 existe, e h1 fica no body.", dificuldade: 3 },
    { pergunta: "Na abordagem mobile first, como as media queries costumam ser escritas?", opcoes: ["Com max-width, removendo estilos para telas pequenas", "Com min-width, acrescentando ajustes para telas maiores", "Sem media queries", "Com uma media query para cada modelo de celular"], correta: 1, explicacao: "No mobile first o estilo base é o do celular, e min-width adiciona ajustes conforme a tela cresce. Fazer uma regra por modelo de aparelho é inviável.", dificuldade: 3 }
  ],
  desafios: [
    {
      id: 'html-css-d1',
      titulo: 'Montando um link',
      enunciado: `<p>Escreva a função <code>criarLink(texto, url)</code> que retorna o texto HTML de um link.</p>
<p>Exemplo: <code>criarLink("Google", "https://google.com")</code> deve retornar <code>&lt;a href="https://google.com"&gt;Google&lt;/a&gt;</code>.</p>
<p>Se o <code>texto</code> vier vazio (<code>""</code>), use a própria url como texto do link.</p>`,
      codigoInicial: 'function criarLink(texto, url) {\n  // seu código aqui\n}',
      nomeFuncao: 'criarLink',
      testes: [
        { entrada: ['Google', 'https://google.com'], esperado: '<a href="https://google.com">Google</a>' },
        { entrada: ['Contato', '/contato'], esperado: '<a href="/contato">Contato</a>' },
        { entrada: ['', 'https://exemplo.com'], esperado: '<a href="https://exemplo.com">https://exemplo.com</a>' },
        { entrada: ['Ver mais receitas', 'receitas.html'], esperado: '<a href="receitas.html">Ver mais receitas</a>' }
      ],
      dica: 'Junte pedaços de texto com +. Cuidado com as aspas: use aspas simples por fora para poder escrever aspas duplas dentro, como \'<a href="\'. Para o caso vazio, teste if (texto === "").',
      solucao: 'function criarLink(texto, url) {\n  if (texto === "") {\n    texto = url;\n  }\n  return \'<a href="\' + url + \'">\' + texto + \'</a>\';\n}'
    },
    {
      id: 'html-css-d2',
      titulo: 'De RGB para hexadecimal',
      enunciado: `<p>Escreva a função <code>rgbParaHex(r, g, b)</code> que recebe três números de 0 a 255 e retorna a cor em hexadecimal, em letras minúsculas, começando com <code>#</code>.</p>
<p>Exemplos: <code>rgbParaHex(255, 0, 0)</code> retorna <code>"#ff0000"</code> e <code>rgbParaHex(255, 165, 0)</code> retorna <code>"#ffa500"</code>.</p>
<p>Atenção: cada cor precisa ter <strong>sempre dois dígitos</strong>. O número 5 vira <code>"05"</code>, e não <code>"5"</code>.</p>`,
      codigoInicial: 'function rgbParaHex(r, g, b) {\n  // seu código aqui\n}',
      nomeFuncao: 'rgbParaHex',
      testes: [
        { entrada: [255, 0, 0], esperado: '#ff0000' },
        { entrada: [255, 165, 0], esperado: '#ffa500' },
        { entrada: [0, 0, 0], esperado: '#000000' },
        { entrada: [255, 255, 255], esperado: '#ffffff' },
        { entrada: [5, 10, 200], esperado: '#050ac8' }
      ],
      dica: 'Em JavaScript, numero.toString(16) converte para base 16 (ex.: (165).toString(16) dá "a5"). Para garantir dois dígitos, use .padStart(2, "0"). Crie uma função auxiliar e use-a nas três cores.',
      solucao: 'function rgbParaHex(r, g, b) {\n  function doisDigitos(n) {\n    return n.toString(16).padStart(2, "0");\n  }\n  return "#" + doisDigitos(r) + doisDigitos(g) + doisDigitos(b);\n}'
    }
  ],
  flashcards: [
    { frente: 'HTML', verso: 'Linguagem de marcação que define a estrutura e o significado do conteúdo de uma página.' },
    { frente: 'CSS', verso: 'Linguagem de estilo que define a aparência: cores, tamanhos, espaçamentos e layout.' },
    { frente: 'Tag', verso: 'Marcação entre os sinais de menor e maior, como a tag p de parágrafo. Normalmente tem abertura e fechamento (com barra).' },
    { frente: 'Atributo', verso: 'Informação extra dentro da tag de abertura, no formato nome="valor". Ex.: href, src, alt, class.' },
    { frente: 'head x body', verso: 'head: informações sobre a página (título da aba, charset). body: tudo o que aparece na tela.' },
    { frente: 'HTML semântico', verso: 'Usar tags que descrevem o significado (header, nav, main, footer) em vez de só divs genéricas.' },
    { frente: 'Atributo alt', verso: 'Texto que descreve uma imagem para leitores de tela e para quando ela não carrega.' },
    { frente: 'Seletores . e #', verso: '.nome seleciona por classe (vários elementos); #nome seleciona por id (elemento único).' },
    { frente: 'Box model', verso: 'Todo elemento é uma caixa: conteúdo, padding (espaço interno), border (borda) e margin (espaço externo).' },
    { frente: 'Cor hexadecimal', verso: '#rrggbb: dois dígitos em base 16 para vermelho, verde e azul. #ff0000 = vermelho.' },
    { frente: 'Flexbox', verso: 'Layout ativado com display: flex no pai. justify-content alinha no eixo principal; align-items no cruzado.' },
    { frente: 'Media query', verso: 'Regra CSS que só vale em certos tamanhos de tela, ex.: @media (min-width: 768px) { ... }. Base da responsividade.' }
  ]
});
