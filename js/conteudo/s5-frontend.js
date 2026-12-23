registrarDisciplina({
  id: 'frontend',
  nome: 'Front-end Interativo',
  semestre: 5,
  icone: '🎨',
  resumo: 'Dar vida às páginas com JavaScript: mexer na tela, reagir a cliques, buscar dados de APIs e construir interfaces rápidas e acessíveis.',
  aulas: [
    {
      id: 'frontend-1',
      titulo: 'DOM: mexendo na página com JavaScript',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Quando o navegador lê um arquivo HTML, ele monta na memória uma "árvore" com todos os elementos da página: o <strong>DOM</strong> (<em>Document Object Model</em>, Modelo de Objetos do Documento). Cada tag vira um objeto que o JavaScript pode ler e alterar.</p><p>É como a planta de uma casa que você pode editar com a casa pronta: trocar o texto de uma placa, pintar uma parede, colocar um móvel novo — e o resultado aparece na hora na tela.</p>` },
        { tipo: 'codigo', legenda: 'HTML', codigo: '<h1 id="titulo">Minha loja</h1>\n<p class="aviso">Frete grátis hoje!</p>\n<ul id="lista"></ul>\n<button id="botao">Adicionar</button>' },
        { tipo: 'texto', html: `<p>Para pegar um elemento, use <code>document.querySelector</code> com um <strong>seletor CSS</strong> (o mesmo que você usa no CSS: <code>#id</code>, <code>.classe</code>, <code>tag</code>):</p>` },
        { tipo: 'codigo', legenda: 'JavaScript (navegador)', codigo: `const titulo = document.querySelector("#titulo");   // pelo id\nconst aviso = document.querySelector(".aviso");     // pela classe (o primeiro)\nconst todos = document.querySelectorAll("p");       // todos os <p>\n\n// ler e trocar o texto\nconsole.log(titulo.textContent); // "Minha loja"\ntitulo.textContent = "Loja do Bairro";\n\n// adicionar, remover e alternar classes CSS\naviso.classList.add("destaque");\naviso.classList.remove("aviso");\naviso.classList.toggle("escondido"); // põe se não tem, tira se tem` },
        { tipo: 'dica', html: `Prefira mudar a <strong>classe</strong> (<code>classList</code>) a mudar o estilo direto no JavaScript (<code>elemento.style.color = ...</code>). Assim o visual fica no CSS e o comportamento no JS — cada coisa no seu lugar.` },
        { tipo: 'texto', html: `<p>Também dá para <strong>criar</strong> elementos novos e colocá-los na página:</p>` },
        { tipo: 'codigo', legenda: 'JavaScript (navegador)', codigo: `const lista = document.querySelector("#lista");\nconst frutas = ["Maçã", "Banana", "Uva"];\n\nfor (const fruta of frutas) {\n  const item = document.createElement("li"); // cria <li></li>\n  item.textContent = fruta;                  // <li>Maçã</li>\n  lista.appendChild(item);                   // coloca dentro da <ul>\n}\n\n// remover um elemento\nlista.firstElementChild.remove();` },
        { tipo: 'atencao', html: `Cuidado com <code>innerHTML</code>: ele interpreta o texto como HTML. Se o texto vier do usuário (um comentário, um nome), alguém pode injetar código malicioso — o ataque chamado <strong>XSS</strong>. Para colocar texto, use <code>textContent</code>, que é seguro.` },
        { tipo: 'atencao', html: `Se <code>querySelector</code> não encontrar nada, ele retorna <code>null</code>, e <code>null.textContent</code> dá erro. Confira o seletor (faltou o <code>#</code> ou o <code>.</code>?) e se o script roda depois do HTML existir (use <code>&lt;script defer&gt;</code>).` },
        { tipo: 'check', pergunta: 'Qual linha troca o texto do elemento com id "saldo" de forma segura?', opcoes: ['document.querySelector(".saldo").textContent = valor', 'document.querySelector("#saldo").textContent = valor', 'document.querySelector("saldo").innerHTML = valor'], correta: 1, explicacao: 'Id usa "#" no seletor, e textContent coloca texto puro com segurança. ".saldo" busca classe e "saldo" busca uma tag &lt;saldo&gt;.' },
        { tipo: 'trabalho', html: `Mesmo usando frameworks como React (que mexem no DOM por você), entender o DOM é essencial para depurar. A aba <strong>Elements</strong> das Ferramentas do Desenvolvedor (tecla F12) mostra o DOM ao vivo, e é lá que você vai investigar "por que esse botão não aparece?" muitas vezes por semana.` }
      ]
    },
    {
      id: 'frontend-2',
      titulo: 'Eventos e formulários',
      minutos: 11,
      conteudo: [
        { tipo: 'texto', html: `<p>Um <strong>evento</strong> é algo que acontece na página: um clique, uma tecla, o envio de um formulário, a página terminar de carregar. Com <code>addEventListener</code> você diz: "quando acontecer tal evento neste elemento, execute esta função".</p>` },
        { tipo: 'codigo', legenda: 'JavaScript (navegador)', codigo: `const botao = document.querySelector("#botao");\nlet cliques = 0;\n\nbotao.addEventListener("click", () => {\n  cliques++;\n  botao.textContent = "Clicado " + cliques + " vezes";\n});` },
        { tipo: 'texto', html: `<p>Eventos mais comuns:</p><table><tr><th>Evento</th><th>Quando acontece</th></tr><tr><td><code>click</code></td><td>Clique (ou toque) no elemento</td></tr><tr><td><code>input</code></td><td>A cada letra digitada num campo</td></tr><tr><td><code>change</code></td><td>Campo alterado e confirmado (ex.: select)</td></tr><tr><td><code>submit</code></td><td>Formulário enviado (botão ou Enter)</td></tr><tr><td><code>keydown</code></td><td>Tecla pressionada</td></tr></table>` },
        { tipo: 'texto', html: `<p>Por padrão, ao enviar um <code>&lt;form&gt;</code> o navegador <strong>recarrega a página</strong>. Para tratar o envio com JavaScript, chamamos <code>evento.preventDefault()</code>, que cancela esse comportamento padrão:</p>` },
        { tipo: 'codigo', legenda: 'JavaScript (navegador)', codigo: `const form = document.querySelector("#form-contato");\nconst erro = document.querySelector("#erro");\n\nform.addEventListener("submit", (evento) => {\n  evento.preventDefault(); // não recarrega a página\n\n  const email = form.querySelector("[name=email]").value.trim();\n  if (!email.includes("@")) {\n    erro.textContent = "Digite um e-mail válido.";\n    return;\n  }\n  erro.textContent = "";\n  console.log("Enviando contato de", email);\n});` },
        { tipo: 'dica', html: `O parâmetro <code>evento</code> traz informações úteis: <code>evento.target</code> é o elemento que disparou o evento; <code>evento.key</code> é a tecla pressionada (no keydown).` },
        { tipo: 'check', pergunta: 'Seu formulário recarrega a página e você perde o que o usuário digitou. O que está faltando no listener de "submit"?', opcoes: ['evento.preventDefault()', 'evento.stop()', 'return true'], correta: 0, explicacao: 'preventDefault() cancela o comportamento padrão do navegador (recarregar ao enviar). evento.stop() não existe e return true não impede nada.' },
        { tipo: 'texto', html: `<p>A lógica por trás de um evento costuma ser JavaScript puro. Por exemplo, filtrar uma lista enquanto o usuário digita numa busca (evento <code>input</code>). A parte que filtra pode ser testada separadamente:</p>` },
        { tipo: 'codigo', executavel: true, codigo: `const produtos = ["Camiseta", "Calça", "Boné", "Casaco"];\n\nfunction filtrar(lista, busca) {\n  const termo = busca.toLowerCase();\n  return lista.filter((p) => p.toLowerCase().includes(termo));\n}\n\n// simulando o que o usuário digitaria\nconsole.log(filtrar(produtos, "ca"));\nconsole.log(filtrar(produtos, "BON"));\nconsole.log(filtrar(produtos, ""));` },
        { tipo: 'atencao', html: `Erro comum: passar a função <strong>executada</strong> em vez da função. <code>botao.addEventListener("click", salvar())</code> roda <code>salvar</code> na hora e passa o resultado. O certo é <code>addEventListener("click", salvar)</code>, sem parênteses.` },
        { tipo: 'trabalho', html: `Validar formulário no front-end melhora a experiência (o usuário vê o erro na hora), mas <strong>não substitui</strong> a validação no back-end. Em empresas, você vai ver as duas: mensagens amigáveis na tela e a API recusando dados inválidos com status 400.` }
      ]
    },
    {
      id: 'frontend-3',
      titulo: 'JavaScript assíncrono, fetch e localStorage',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Algumas tarefas demoram: buscar dados de uma API, esperar um tempo, ler um arquivo. Se o JavaScript ficasse parado esperando, a página inteira congelaria. Por isso essas tarefas são <strong>assíncronas</strong>: o JavaScript "faz o pedido", continua o resto e volta quando a resposta chega.</p><p>É como pedir uma pizza: você não fica parado na porta; faz outras coisas e atende quando a campainha toca.</p>` },
        { tipo: 'texto', html: `<p>A forma mais antiga é o <strong>callback</strong>: uma função que você entrega para ser chamada depois. Repare na ordem em que as mensagens aparecem:</p>` },
        { tipo: 'codigo', executavel: true, codigo: `console.log("1. Pedi a pizza");\n\nsetTimeout(() => {\n  console.log("3. Pizza chegou! (depois de 1 segundo)");\n}, 1000);\n\nconsole.log("2. Enquanto isso, arrumo a mesa");` },
        { tipo: 'texto', html: `<p>Callbacks dentro de callbacks viram uma bagunça difícil de ler. A solução moderna é a <strong>Promise</strong> (promessa): um objeto que representa um resultado que <em>vai chegar</em>. Ela pode ser <strong>resolvida</strong> (deu certo) ou <strong>rejeitada</strong> (deu erro). E com <code>async</code>/<code>await</code> escrevemos código assíncrono que parece código normal, de cima para baixo:</p>` },
        { tipo: 'codigo', executavel: true, codigo: `function esperar(ms) {\n  return new Promise((resolve) => setTimeout(resolve, ms));\n}\n\nfunction buscarUsuario(id) {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      if (id === 1) resolve({ id: 1, nome: "Ana" });\n      else reject(new Error("Usuário não encontrado"));\n    }, 500);\n  });\n}\n\nasync function principal() {\n  console.log("Buscando...");\n  await esperar(300);\n  try {\n    const u = await buscarUsuario(1);\n    console.log("Achei: " + u.nome);\n    await buscarUsuario(2);\n  } catch (erro) {\n    console.log("Erro: " + erro.message);\n  }\n}\n\nprincipal();` },
        { tipo: 'dica', html: `<code>await</code> só pode ser usado dentro de uma função <code>async</code>. E <strong>sempre</strong> envolva o <code>await</code> em <code>try/catch</code> quando a operação puder falhar.` },
        { tipo: 'texto', html: `<p><code>fetch</code> é a função do navegador para fazer requisições HTTP. Ela retorna uma Promise com a resposta:</p>` },
        { tipo: 'codigo', legenda: 'JavaScript (navegador)', codigo: `async function carregarProdutos() {\n  const area = document.querySelector("#produtos");\n  area.textContent = "Carregando...";\n  try {\n    const resposta = await fetch("https://api.exemplo.com/produtos");\n    if (!resposta.ok) {\n      // fetch NÃO dá erro sozinho em 404 ou 500!\n      throw new Error("Status " + resposta.status);\n    }\n    const produtos = await resposta.json(); // converte o JSON\n    area.textContent = produtos.length + " produtos carregados";\n  } catch (erro) {\n    area.textContent = "Não foi possível carregar. Tente de novo.";\n    console.error(erro);\n  }\n}\n\n// enviando dados (POST)\nawait fetch("/api/contatos", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ nome: "Ana", email: "ana@ex.com" })\n});` },
        { tipo: 'atencao', html: `Pegadinha clássica: <code>fetch</code> só rejeita a Promise quando a rede falha (sem internet, servidor inacessível). Se a API responder 404 ou 500, o <code>fetch</code> "dá certo"! Por isso confira <code>resposta.ok</code> (verdadeiro para status 200 a 299).` },
        { tipo: 'check', pergunta: 'A API respondeu com status 500. O que acontece com um await fetch(url) sem verificar resposta.ok?', opcoes: ['O fetch lança um erro automaticamente', 'O fetch resolve normalmente, e o código segue como se tivesse dado certo', 'A página recarrega'], correta: 1, explicacao: 'fetch só rejeita em falha de rede. Respostas 4xx/5xx chegam como resposta normal, com resposta.ok === false. Por isso a verificação é obrigatória.' },
        { tipo: 'texto', html: `<p><strong>localStorage</strong> guarda pequenos dados no navegador do usuário, que continuam lá mesmo depois de fechar a aba (ex.: tema escuro, itens do carrinho). Ele só guarda <strong>texto</strong>, então objetos são convertidos com JSON:</p>` },
        { tipo: 'codigo', legenda: 'JavaScript (navegador)', codigo: `const carrinho = [{ produto: "Boné", qtd: 1 }];\nlocalStorage.setItem("carrinho", JSON.stringify(carrinho)); // salvar\n\nconst salvo = JSON.parse(localStorage.getItem("carrinho") || "[]"); // ler\nlocalStorage.removeItem("carrinho"); // apagar` },
        { tipo: 'atencao', html: `Nunca guarde senhas ou dados sensíveis no localStorage: qualquer script rodando na página (inclusive um malicioso, via XSS) consegue ler.` },
        { tipo: 'trabalho', html: `Quase toda tela de um sistema moderno faz <code>fetch</code> para uma API. Um bom dev front-end sempre trata os três estados: <strong>carregando</strong> (mostra um aviso ou esqueleto), <strong>sucesso</strong> (mostra os dados) e <strong>erro</strong> (mensagem amigável e opção de tentar de novo). Esquecer o estado de erro é um dos bugs mais comuns em revisões de código.` }
      ]
    },
    {
      id: 'frontend-4',
      titulo: 'Componentes, React, acessibilidade e performance',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Em sistemas grandes, mexer no DOM "na mão" vira bagunça: cada mudança de dado exige lembrar de atualizar vários pedaços da tela. A solução foi pensar em <strong>componentes</strong>: peças reutilizáveis de interface, como peças de LEGO. Um <em>CartaoProduto</em>, um <em>Botao</em>, um <em>Cabecalho</em>... e a página é montada encaixando essas peças.</p>` },
        { tipo: 'texto', html: `<p>Frameworks (estruturas prontas) como <strong>React</strong>, Vue e Angular organizam isso. A ideia central do React:</p><ul><li>A tela é uma <strong>função do estado</strong>: você descreve <em>como a tela deve ficar</em> para certos dados.</li><li><strong>Estado</strong> (<em>state</em>) são os dados que mudam (o contador, a lista do carrinho).</li><li>Quando o estado muda, o React atualiza o DOM sozinho, só onde mudou.</li><li><strong>Props</strong> são os dados que um componente pai passa para o filho, como argumentos de função.</li></ul>` },
        { tipo: 'codigo', legenda: 'JavaScript (React)', codigo: `function CartaoProduto({ nome, preco }) {   // props\n  const [qtd, setQtd] = useState(0);          // estado\n  return (\n    <div className="cartao">\n      <h2>{nome}</h2>\n      <p>R$ {preco}</p>\n      <button onClick={() => setQtd(qtd + 1)}>Adicionar ({qtd})</button>\n    </div>\n  );\n}\n\n// usando o componente várias vezes\n<CartaoProduto nome="Boné" preco={50} />\n<CartaoProduto nome="Camiseta" preco={80} />` },
        { tipo: 'dica', html: `Esse "HTML dentro do JavaScript" se chama <strong>JSX</strong>. Repare: <code>className</code> em vez de <code>class</code> e <code>onClick</code> em vez de <code>addEventListener</code>. Não precisa decorar agora — o importante é entender a ideia de <strong>estado → tela</strong>.` },
        { tipo: 'texto', html: `<p>Pensar em estado ajuda mesmo sem framework. Uma técnica muito usada é calcular o novo estado a partir de <strong>ações</strong>, sem mexer na tela. Depois, a tela só "desenha" o estado:</p>` },
        { tipo: 'codigo', executavel: true, codigo: `function reduzir(estado, acao) {\n  if (acao.tipo === "incrementar") return { contador: estado.contador + 1 };\n  if (acao.tipo === "zerar") return { contador: 0 };\n  return estado; // ação desconhecida: nada muda\n}\n\nlet estado = { contador: 0 };\nconst acoes = [{ tipo: "incrementar" }, { tipo: "incrementar" }, { tipo: "zerar" }, { tipo: "incrementar" }];\nfor (const a of acoes) {\n  estado = reduzir(estado, a);\n  console.log(a.tipo + " -> " + JSON.stringify(estado));\n}` },
        { tipo: 'check', pergunta: 'No React, o que faz a tela se atualizar quando o usuário clica em "Adicionar"?', opcoes: ['Chamar document.querySelector e trocar o texto', 'Mudar o estado (ex.: setQtd), e o React redesenha o necessário', 'Recarregar a página'], correta: 1, explicacao: 'No React você muda o estado; ele calcula o que mudou e atualiza o DOM sozinho. Mexer no DOM direto vai contra a ideia do framework.' },
        { tipo: 'texto', html: `<p><strong>Acessibilidade</strong> (abreviada <em>a11y</em>) é garantir que todos consigam usar o site, inclusive pessoas cegas (que usam <strong>leitores de tela</strong>), com baixa visão ou que só usam o teclado. Boas práticas básicas:</p><ul><li>Use a tag certa: <code>&lt;button&gt;</code> para botão (não uma <code>&lt;div&gt;</code> clicável), <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, títulos em ordem.</li><li>Toda imagem informativa precisa de <code>alt</code> descrevendo o conteúdo.</li><li>Todo campo de formulário precisa de <code>&lt;label&gt;</code>.</li><li>Contraste suficiente entre texto e fundo.</li><li>Tudo deve funcionar com o teclado (Tab, Enter) e o foco deve ser visível.</li></ul>` },
        { tipo: 'codigo', legenda: 'HTML', codigo: '<!-- ruim -->\n<div onclick="comprar()">Comprar</div>\n<img src="tenis.jpg">\n<input placeholder="E-mail">\n\n<!-- bom -->\n<button type="button" onclick="comprar()">Comprar</button>\n<img src="tenis.jpg" alt="Tênis de corrida azul, vista lateral">\n<label for="email">E-mail</label>\n<input id="email" type="email">' },
        { tipo: 'texto', html: `<p><strong>Performance</strong> (desempenho): páginas lentas perdem clientes. Cuidados básicos:</p><ul><li>Imagens no tamanho certo e em formatos leves (WebP, AVIF); <code>loading="lazy"</code> para carregar só quando aparecem na tela.</li><li>Carregar scripts com <code>defer</code> para não travar a exibição.</li><li>Evitar baixar bibliotecas enormes para usar uma função.</li><li>No campo de busca, esperar o usuário parar de digitar antes de chamar a API (técnica chamada <em>debounce</em>).</li></ul>` },
        { tipo: 'atencao', html: `Um <code>placeholder</code> (texto cinza dentro do campo) <strong>não</strong> substitui o <code>&lt;label&gt;</code>: ele some ao digitar e muitos leitores de tela não o anunciam corretamente.` },
        { tipo: 'trabalho', html: `Vagas de front-end pedem quase sempre React (ou outro framework), mas as entrevistas cobram muito JavaScript puro: DOM, eventos, Promises e fetch. Acessibilidade também virou requisito: no Brasil a Lei Brasileira de Inclusão (Lei 13.146/2015) exige sites acessíveis, e ferramentas como o Lighthouse (no F12 do Chrome) medem acessibilidade e performance.` }
      ]
    }
  ],
  questoes: [
    { pergunta: 'O que é o DOM?', opcoes: ['Um banco de dados do navegador', 'Um framework de JavaScript', 'Um tipo de servidor', 'A representação da página em forma de árvore de objetos, que o JavaScript pode ler e alterar'], correta: 3, explicacao: 'DOM (Document Object Model) é a árvore de objetos que o navegador monta a partir do HTML. Não é banco, framework nem servidor.', dificuldade: 1 },
    { pergunta: 'Qual seletor encontra o elemento <code>&lt;p class="preco"&gt;</code>?', opcoes: ['document.querySelector("#preco")', 'document.querySelector("preco")', 'document.querySelector(".preco")', 'document.querySelector("p#preco")'], correta: 2, explicacao: 'Classe usa ponto: ".preco". "#" busca por id e "preco" sem símbolo busca uma tag chamada &lt;preco&gt;.', dificuldade: 1 },
    { pergunta: 'Para mostrar o nome digitado por um usuário dentro de um parágrafo, qual é a forma mais segura?', opcoes: ['paragrafo.textContent = nome', 'paragrafo.innerHTML = nome', 'document.write(nome)', 'paragrafo.outerHTML = nome'], correta: 0, explicacao: 'textContent trata o valor como texto puro, então tags maliciosas não são executadas. innerHTML, outerHTML e document.write interpretam HTML e abrem espaço para XSS.', dificuldade: 2 },
    { pergunta: 'O que faz <code>elemento.classList.toggle("ativo")</code>?', opcoes: ['Sempre adiciona a classe "ativo"', 'Sempre remove a classe "ativo"', 'Adiciona a classe se ela não existir e remove se existir', 'Apaga o elemento'], correta: 2, explicacao: 'toggle alterna: se não tem, coloca; se tem, tira. add sempre adiciona e remove sempre remove.', dificuldade: 1 },
    { pergunta: 'Quais passos criam um novo item numa lista <code>&lt;ul id="lista"&gt;</code>?', opcoes: ['document.createElement("li"), definir textContent e lista.appendChild(item)', 'lista.textContent = "li"', 'document.querySelector("li").create()', 'lista.classList.add("li")'], correta: 0, explicacao: 'createElement cria o elemento, textContent coloca o texto e appendChild o insere na lista. As outras opções trocam texto, chamam método inexistente ou adicionam classe.', dificuldade: 1 },
    { pergunta: 'Para que serve <code>evento.preventDefault()</code> no evento submit de um formulário?', opcoes: ['Para apagar os campos', 'Para impedir que o navegador recarregue a página ao enviar', 'Para enviar o formulário duas vezes', 'Para desativar o botão'], correta: 1, explicacao: 'O comportamento padrão do submit é enviar e recarregar a página. preventDefault cancela isso para tratarmos o envio com JavaScript.', dificuldade: 1 },
    { pergunta: `Qual é o erro neste código?<pre><code>botao.addEventListener("click", salvar());</code></pre>`, opcoes: ['"click" deveria ser "onclick"', 'addEventListener não existe', 'Falta ponto e vírgula', 'salvar() é executada na hora; o certo é passar salvar, sem parênteses'], correta: 3, explicacao: 'Com parênteses a função roda imediatamente e o retorno dela (provavelmente undefined) é que vira o "ouvinte". O nome do evento é "click" mesmo, e o ponto e vírgula está lá.', dificuldade: 2 },
    { pergunta: 'Qual evento dispara a cada letra digitada num campo de texto?', opcoes: ['submit', 'click', 'input', 'load'], correta: 2, explicacao: '"input" dispara a cada alteração do valor. submit é envio de formulário, click é clique e load é fim do carregamento.', dificuldade: 1 },
    { pergunta: `Em que ordem as mensagens aparecem?<pre><code>console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");</code></pre>`, opcoes: ['A, B, C', 'A, C, B', 'B, A, C', 'C, B, A'], correta: 1, explicacao: 'Mesmo com 0 ms, o setTimeout agenda a função para depois que o código atual terminar. Então A e C saem primeiro, e B por último.', dificuldade: 2 },
    { pergunta: 'O que é uma Promise?', opcoes: ['Um objeto que representa um resultado futuro, que pode ser resolvido (sucesso) ou rejeitado (erro)', 'Uma variável que nunca muda', 'Um tipo de laço de repetição', 'Uma função que roda imediatamente'], correta: 0, explicacao: 'A Promise representa algo que ainda vai terminar. Ela é resolvida com um valor ou rejeitada com um erro. Não é constante, laço nem execução imediata.', dificuldade: 1 },
    { pergunta: 'Onde a palavra <code>await</code> pode ser usada (fora de módulos)?', opcoes: ['Em qualquer lugar do código', 'Somente dentro de laços for', 'Somente dentro de try/catch', 'Somente dentro de funções marcadas com async'], correta: 3, explicacao: 'await precisa estar dentro de uma função async (a exceção é o topo de módulos ES). try/catch é recomendado para tratar erros, mas não é obrigatório para usar await.', dificuldade: 2 },
    { pergunta: 'Uma API respondeu 404 a um <code>fetch</code>. O que acontece por padrão?', opcoes: ['A Promise do fetch é rejeitada e cai no catch', 'O navegador mostra uma página de erro', 'A Promise resolve normalmente, com resposta.ok igual a false', 'O fetch tenta de novo automaticamente'], correta: 2, explicacao: 'fetch só rejeita em falha de rede. Status 4xx/5xx chegam como resposta comum, com ok === false. Por isso devemos conferir resposta.ok.', dificuldade: 3 },
    { pergunta: 'Para que serve <code>await resposta.json()</code> depois de um fetch?', opcoes: ['Para enviar JSON ao servidor', 'Para ler o corpo da resposta e convertê-lo de texto JSON para objeto JavaScript', 'Para validar o status HTTP', 'Para salvar a resposta no localStorage'], correta: 1, explicacao: 'json() lê o corpo e faz a conversão para objeto. Para enviar JSON usamos body: JSON.stringify(...); o status é conferido em resposta.ok/status.', dificuldade: 2 },
    { pergunta: 'Como guardar o objeto <code>{ tema: "escuro" }</code> no localStorage?', opcoes: ['localStorage.setItem("config", JSON.stringify({ tema: "escuro" }))', 'localStorage.setItem("config", { tema: "escuro" })', 'localStorage.config = new Object()', 'localStorage.save({ tema: "escuro" })'], correta: 0, explicacao: 'localStorage guarda só texto, então convertemos com JSON.stringify (e lemos com JSON.parse). Passar o objeto direto grava "[object Object]"; save não existe.', dificuldade: 2 },
    { pergunta: 'Qual destes dados NÃO deve ser guardado no localStorage?', opcoes: ['Preferência de tema claro/escuro', 'Idioma escolhido', 'A senha do usuário', 'Itens de um carrinho de compras'], correta: 2, explicacao: 'Qualquer script da página consegue ler o localStorage, então senhas e dados sensíveis nunca vão para lá. Preferências e carrinho são usos comuns.', dificuldade: 1 },
    { pergunta: 'No React, qual é a diferença entre props e estado?', opcoes: ['Não há diferença', 'Props só aceitam números; estado só aceita texto', 'Estado vem do servidor; props vêm do CSS', 'Props são dados recebidos do componente pai; estado são dados internos que o próprio componente muda'], correta: 3, explicacao: 'Props funcionam como argumentos passados de fora; estado é a memória interna do componente, que ao mudar faz a tela atualizar. Tipos e origem não definem a diferença.', dificuldade: 2 },
    { pergunta: 'Qual é a melhor prática de acessibilidade para um botão de "Comprar"?', opcoes: ['&lt;div onclick="comprar()"&gt;Comprar&lt;/div&gt;', '&lt;span class="botao"&gt;Comprar&lt;/span&gt;', '&lt;button type="button" onclick="comprar()"&gt;Comprar&lt;/button&gt;', '&lt;img src="comprar.png"&gt;'], correta: 2, explicacao: 'A tag &lt;button&gt; já é anunciada como botão por leitores de tela e funciona com Tab e Enter. Div e span clicáveis não, e uma imagem sem alt nem texto é inacessível.', dificuldade: 2 },
    { pergunta: 'Para que serve o atributo <code>alt</code> de uma imagem?', opcoes: ['Definir a altura da imagem', 'Descrever a imagem para leitores de tela e quando ela não carrega', 'Deixar a imagem em preto e branco', 'Carregar a imagem mais rápido'], correta: 1, explicacao: 'alt é o texto alternativo, lido por leitores de tela e mostrado se a imagem falhar. Altura é height; não tem relação com cor nem velocidade.', dificuldade: 1 },
    { pergunta: `O que este código imprime?<pre><code>function reduzir(estado, acao) {
  if (acao === "mais") return estado + 1;
  if (acao === "dobrar") return estado * 2;
  return estado;
}
let e = 1;
for (const a of ["mais", "dobrar", "pular", "mais"]) e = reduzir(e, a);
console.log(e);</code></pre>`, opcoes: ['4', '6', '5', '3'], correta: 2, explicacao: 'Começa em 1. "mais" → 2. "dobrar" → 4. "pular" é desconhecida e mantém 4. "mais" → 5.', dificuldade: 3 },
    { pergunta: 'Num campo de busca que chama a API a cada letra digitada, qual técnica reduz chamadas desnecessárias?', opcoes: ['Debounce: esperar o usuário parar de digitar por alguns milissegundos antes de chamar a API', 'Usar innerHTML em vez de textContent', 'Trocar fetch por localStorage', 'Remover o preventDefault'], correta: 0, explicacao: 'O debounce adia a chamada até o usuário dar uma pausa, evitando dezenas de requisições. As outras opções não têm relação com a quantidade de chamadas (e innerHTML ainda traz risco de XSS).', dificuldade: 3 }
  ],
  desafios: [
    {
      id: 'frontend-d1',
      titulo: 'Formatar preço em reais',
      enunciado: `<p>Escreva <code>formatarPreco(valor)</code> que recebe um número (zero ou positivo) e retorna o texto no formato brasileiro:</p><ul><li>Começa com <code>"R$ "</code> (R, cifrão e <strong>um espaço comum</strong>);</li><li>Sempre com 2 casas decimais, separadas por <strong>vírgula</strong>;</li><li>Milhares separados por <strong>ponto</strong>.</li></ul><p>Exemplos: <code>1234.5</code> → <code>"R$ 1.234,50"</code>; <code>9.9</code> → <code>"R$ 9,90"</code>.</p><p><em>Faça com lógica própria (sem toLocaleString/Intl), para treinar manipulação de texto.</em></p>`,
      codigoInicial: 'function formatarPreco(valor) {\n  // seu código aqui\n}',
      nomeFuncao: 'formatarPreco',
      testes: [
        { entrada: [1234.5], esperado: 'R$ 1.234,50' },
        { entrada: [9.9], esperado: 'R$ 9,90' },
        { entrada: [0], esperado: 'R$ 0,00' },
        { entrada: [15], esperado: 'R$ 15,00' },
        { entrada: [999.99], esperado: 'R$ 999,99' },
        { entrada: [1000000], esperado: 'R$ 1.000.000,00' }
      ],
      dica: 'valor.toFixed(2) dá "1234.50". Separe com split(".") em parte inteira e centavos. Depois percorra a parte inteira colocando um ponto antes de cada grupo de 3 dígitos contados da direita.',
      solucao: `function formatarPreco(valor) {
  const partes = valor.toFixed(2).split(".");
  const inteiro = partes[0];
  let comPontos = "";
  for (let i = 0; i < inteiro.length; i++) {
    if (i > 0 && (inteiro.length - i) % 3 === 0) comPontos += ".";
    comPontos += inteiro[i];
  }
  return "R$ " + comPontos + "," + partes[1];
}`
    },
    {
      id: 'frontend-d2',
      titulo: 'Busca sem maiúsculas e sem acentos',
      enunciado: `<p>Escreva <code>filtrarPorBusca(lista, busca)</code> que recebe uma lista de textos e retorna só os que <strong>contêm</strong> o texto buscado, ignorando:</p><ul><li>maiúsculas e minúsculas (<code>"CAFÉ"</code> encontra <code>"café"</code>);</li><li>acentos (<code>"cafe"</code> encontra <code>"Café"</code> e <code>"acucar"</code> encontra <code>"Açúcar"</code>);</li><li>espaços no começo e no fim da busca.</li></ul><p>Se a busca estiver vazia, retorne a lista inteira. Mantenha a ordem e o texto original dos itens.</p>`,
      codigoInicial: 'function filtrarPorBusca(lista, busca) {\n  // seu código aqui\n}',
      nomeFuncao: 'filtrarPorBusca',
      testes: [
        { entrada: [['Café', 'Chá', 'Açúcar', 'Leite'], 'cafe'], esperado: ['Café'] },
        { entrada: [['Café', 'Chá', 'Açúcar', 'Leite'], 'ACUCAR'], esperado: ['Açúcar'] },
        { entrada: [['Pão francês', 'Pão de queijo', 'Bolo'], ' pao '], esperado: ['Pão francês', 'Pão de queijo'] },
        { entrada: [['Maçã', 'Banana'], ''], esperado: ['Maçã', 'Banana'] },
        { entrada: [['Maçã', 'Banana'], 'uva'], esperado: [] },
        { entrada: [['São Paulo', 'Salvador', 'Santos'], 'SA'], esperado: ['São Paulo', 'Salvador', 'Santos'] }
      ],
      dica: 'Crie uma função normalizar(texto) que faz texto.normalize("NFD") (separa a letra do acento), remove os acentos com .replace(/[\\u0300-\\u036f]/g, "") e depois .toLowerCase(). Normalize a busca e cada item antes de usar includes.',
      solucao: `function filtrarPorBusca(lista, busca) {
  function normalizar(texto) {
    return texto.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase();
  }
  const termo = normalizar(busca.trim());
  return lista.filter((item) => normalizar(item).includes(termo));
}`
    },
    {
      id: 'frontend-d3',
      titulo: 'Estado do carrinho a partir de ações',
      enunciado: `<p>Escreva <code>montarCarrinho(acoes)</code> que começa com um carrinho vazio e aplica cada ação da lista, em ordem. Tipos de ação:</p><ul><li><code>{ tipo: "adicionar", produto: "Boné", preco: 50 }</code>: se o produto já está no carrinho, soma 1 na quantidade; senão, entra com quantidade 1.</li><li><code>{ tipo: "remover", produto: "Boné" }</code>: tira 1 da quantidade; se chegar a 0, o item sai do carrinho. Remover produto que não está no carrinho não faz nada.</li><li><code>{ tipo: "limpar" }</code>: esvazia o carrinho.</li></ul><p>Retorne <code>{ itens, total }</code>, em que <code>itens</code> é uma lista de <code>{ produto, preco, quantidade }</code> na ordem em que cada produto entrou e <code>total</code> é a soma de preco × quantidade.</p>`,
      codigoInicial: 'function montarCarrinho(acoes) {\n  let itens = [];\n  // seu código aqui\n}',
      nomeFuncao: 'montarCarrinho',
      testes: [
        { entrada: [[]], esperado: { itens: [], total: 0 } },
        { entrada: [[{ tipo: 'adicionar', produto: 'Boné', preco: 50 }, { tipo: 'adicionar', produto: 'Boné', preco: 50 }]], esperado: { itens: [{ produto: 'Boné', preco: 50, quantidade: 2 }], total: 100 } },
        { entrada: [[{ tipo: 'adicionar', produto: 'Boné', preco: 50 }, { tipo: 'adicionar', produto: 'Meia', preco: 15 }, { tipo: 'remover', produto: 'Boné' }]], esperado: { itens: [{ produto: 'Meia', preco: 15, quantidade: 1 }], total: 15 } },
        { entrada: [[{ tipo: 'adicionar', produto: 'Meia', preco: 15 }, { tipo: 'adicionar', produto: 'Meia', preco: 15 }, { tipo: 'adicionar', produto: 'Meia', preco: 15 }, { tipo: 'remover', produto: 'Meia' }, { tipo: 'remover', produto: 'Tênis' }]], esperado: { itens: [{ produto: 'Meia', preco: 15, quantidade: 2 }], total: 30 } },
        { entrada: [[{ tipo: 'adicionar', produto: 'Boné', preco: 50 }, { tipo: 'limpar' }, { tipo: 'adicionar', produto: 'Camiseta', preco: 80 }]], esperado: { itens: [{ produto: 'Camiseta', preco: 80, quantidade: 1 }], total: 80 } }
      ],
      dica: 'Guarde os itens numa lista e use find para achar o produto. Na remoção, se a quantidade chegar a 0, use filter para tirar o item. No final, calcule o total com reduce. Monte cada item com as chaves nesta ordem: produto, preco, quantidade.',
      solucao: `function montarCarrinho(acoes) {
  let itens = [];
  for (const acao of acoes) {
    if (acao.tipo === "adicionar") {
      const existente = itens.find((i) => i.produto === acao.produto);
      if (existente) existente.quantidade++;
      else itens.push({ produto: acao.produto, preco: acao.preco, quantidade: 1 });
    } else if (acao.tipo === "remover") {
      const existente = itens.find((i) => i.produto === acao.produto);
      if (existente) {
        existente.quantidade--;
        if (existente.quantidade === 0) itens = itens.filter((i) => i !== existente);
      }
    } else if (acao.tipo === "limpar") {
      itens = [];
    }
  }
  const total = itens.reduce((soma, i) => soma + i.preco * i.quantidade, 0);
  return { itens: itens, total: total };
}`
    }
  ],
  flashcards: [
    { frente: 'DOM', verso: 'Árvore de objetos que o navegador monta a partir do HTML; o JavaScript lê e altera a página por ela.' },
    { frente: 'querySelector x querySelectorAll', verso: 'querySelector devolve o primeiro elemento que casa com o seletor CSS (ou null); querySelectorAll devolve todos.' },
    { frente: 'textContent x innerHTML', verso: 'textContent coloca texto puro (seguro). innerHTML interpreta HTML (risco de XSS com dados do usuário).' },
    { frente: 'classList', verso: 'add, remove e toggle de classes CSS. Mantém o visual no CSS e o comportamento no JS.' },
    { frente: 'addEventListener', verso: 'Registra uma função para um evento: el.addEventListener("click", funcao) — passe a função sem parênteses.' },
    { frente: 'preventDefault()', verso: 'Cancela o comportamento padrão do navegador, como recarregar a página ao enviar um formulário.' },
    { frente: 'Assíncrono', verso: 'Tarefa demorada (rede, tempo) que não trava a página; o resultado chega depois via callback, Promise ou await.' },
    { frente: 'Promise e async/await', verso: 'Promise = resultado futuro (resolvido ou rejeitado). await espera a Promise dentro de função async; use try/catch.' },
    { frente: 'fetch e resposta.ok', verso: 'fetch faz requisições HTTP. Só rejeita em falha de rede; 404/500 chegam com resposta.ok === false.' },
    { frente: 'localStorage', verso: 'Guarda texto no navegador entre visitas. Use JSON.stringify/parse. Nunca guarde senhas.' },
    { frente: 'Componente, props e estado', verso: 'Componente = peça reutilizável de interface. Props vêm do pai; estado é interno e, ao mudar, atualiza a tela.' },
    { frente: 'Acessibilidade básica', verso: 'Tags semânticas (button, nav), alt em imagens, label em campos, bom contraste e tudo funcionando pelo teclado.' }
  ]
});
