registrarDisciplina({
  id: 'backend',
  nome: 'Back-end com Node.js',
  semestre: 5,
  icone: '🖥️',
  resumo: 'Construir o "lado do servidor": APIs que recebem pedidos, validam dados, conversam com o banco e respondem com segurança.',
  aulas: [
    {
      id: 'backend-1',
      titulo: 'O que é back-end, Node.js e npm',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Pense num restaurante. O salão, o cardápio e o garçom são o <strong>front-end</strong>: a parte que o cliente vê e toca. A cozinha é o <strong>back-end</strong>: ninguém vê, mas é lá que o pedido é preparado, os ingredientes são guardados e as regras são seguidas.</p><p>No software, o back-end é o programa que roda num <strong>servidor</strong> (um computador ligado 24 horas na internet). Ele recebe pedidos HTTP, aplica as regras de negócio, consulta o banco de dados e devolve uma resposta.</p>` },
        { tipo: 'texto', html: `<p>Por que não fazer tudo no navegador? Porque o navegador está nas mãos do usuário — ele pode ver e alterar qualquer código ali. Então ficam no back-end:</p><ul><li>Acesso ao <strong>banco de dados</strong>;</li><li><strong>Regras de negócio</strong> importantes (preço, desconto, estoque);</li><li><strong>Segredos</strong> (senhas do banco, chaves de APIs pagas);</li><li><strong>Validação final</strong> dos dados.</li></ul>` },
        { tipo: 'texto', html: `<p><strong>Node.js</strong> é um programa que permite rodar JavaScript <em>fora do navegador</em>, por exemplo num servidor. Ou seja: a mesma linguagem que você já conhece serve para o back-end também.</p><p>Para rodar um arquivo, basta usar o terminal:</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: '# mostra a versão instalada\nnode --version\n\n# executa o arquivo ola.js\nnode ola.js' },
        { tipo: 'texto', html: `<p><strong>npm</strong> (<em>Node Package Manager</em>, gerenciador de pacotes do Node) é a "loja de peças prontas". Um <strong>pacote</strong> (ou <strong>dependência</strong>) é código que outra pessoa escreveu e publicou para você reutilizar — como o Express, que facilita criar servidores.</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: '# cria o package.json do projeto\nnpm init -y\n\n# instala o Express e anota no package.json\nnpm install express\n\n# instala as dependências listadas (ao baixar um projeto)\nnpm install' },
        { tipo: 'texto', html: `<p>O arquivo <code>package.json</code> é a "ficha" do projeto: nome, versão, comandos e a lista de dependências. As dependências baixadas vão para a pasta <code>node_modules</code>.</p>` },
        { tipo: 'codigo', legenda: 'package.json', codigo: '{\n  "name": "api-loja",\n  "version": "1.0.0",\n  "scripts": {\n    "start": "node servidor.js",\n    "dev": "node --watch servidor.js"\n  },\n  "dependencies": {\n    "express": "^5.1.0"\n  },\n  "devDependencies": {\n    "jest": "^30.0.0"\n  }\n}' },
        { tipo: 'dica', html: `<code>dependencies</code> são necessárias para o sistema rodar; <code>devDependencies</code> só são usadas durante o desenvolvimento (testes, ferramentas). Os comandos em <code>scripts</code> rodam com <code>npm run dev</code> (ou <code>npm start</code>).` },
        { tipo: 'atencao', html: `Nunca envie a pasta <code>node_modules</code> para o Git: ela é enorme e pode ser recriada a qualquer momento com <code>npm install</code>. Coloque <code>node_modules</code> no arquivo <code>.gitignore</code>.` },
        { tipo: 'check', pergunta: 'Você baixou um projeto Node do GitHub. O que fazer antes de rodá-lo?', opcoes: ['Copiar a pasta node_modules de um colega', 'Rodar npm install para baixar as dependências do package.json', 'Apagar o package.json'], correta: 1, explicacao: 'O npm install lê o package.json e baixa tudo para a node_modules. A pasta não vem no Git, e o package.json é essencial.' },
        { tipo: 'trabalho', html: `Node.js é muito usado em startups e empresas de todo porte justamente porque o time pode usar JavaScript (ou TypeScript, o JavaScript com tipos) no front e no back. Na primeira semana num emprego, uma das primeiras tarefas costuma ser: clonar o repositório, rodar <code>npm install</code> e <code>npm run dev</code> e ver o sistema funcionando na sua máquina.` }
      ]
    },
    {
      id: 'backend-2',
      titulo: 'Servidor com Express, rotas e API REST',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Express</strong> é o pacote mais popular para criar servidores HTTP com Node. Com poucas linhas você tem um servidor respondendo:</p>` },
        { tipo: 'codigo', legenda: 'Node.js', codigo: `const express = require("express");\nconst app = express();\napp.use(express.json()); // entende corpo em JSON\n\napp.get("/ola", (req, res) => {\n  res.json({ mensagem: "Olá, mundo!" });\n});\n\napp.listen(3000, () => {\n  console.log("Servidor rodando em http://localhost:3000");\n});` },
        { tipo: 'texto', html: `<p>Entendendo as peças:</p><ul><li><code>app.get("/ola", ...)</code> cria uma <strong>rota</strong>: "quando chegar um GET no caminho /ola, execute esta função".</li><li>A função recebe <code>req</code> (<em>request</em>, o pedido que chegou) e <code>res</code> (<em>response</em>, a resposta que vamos enviar).</li><li><code>res.json(...)</code> envia um objeto como JSON.</li><li><code>app.listen(3000)</code> liga o servidor na <strong>porta</strong> 3000 (como o número de um apartamento dentro do prédio que é o computador).</li></ul>` },
        { tipo: 'texto', html: `<p>Lembra dos <strong>métodos HTTP</strong>? Uma <strong>API REST</strong> usa o método para dizer a ação e o caminho para dizer sobre qual <strong>recurso</strong> (coisa) estamos falando. É o famoso <strong>CRUD</strong> (Criar, Ler, Atualizar, Apagar — em inglês <em>Create, Read, Update, Delete</em>):</p><table><tr><th>Ação</th><th>Método + caminho</th><th>Status de sucesso</th></tr><tr><td>Listar produtos</td><td>GET /produtos</td><td>200 OK</td></tr><tr><td>Ver um produto</td><td>GET /produtos/7</td><td>200 OK</td></tr><tr><td>Criar produto</td><td>POST /produtos</td><td>201 Created</td></tr><tr><td>Atualizar produto</td><td>PUT /produtos/7</td><td>200 OK</td></tr><tr><td>Apagar produto</td><td>DELETE /produtos/7</td><td>204 No Content</td></tr></table>` },
        { tipo: 'codigo', legenda: 'Node.js', codigo: `let produtos = [{ id: 1, nome: "Caderno", preco: 20 }];\nlet proximoId = 2;\n\napp.get("/produtos", (req, res) => res.json(produtos));\n\napp.get("/produtos/:id", (req, res) => {\n  const id = Number(req.params.id); // :id vira req.params.id\n  const produto = produtos.find((p) => p.id === id);\n  if (!produto) return res.status(404).json({ erro: "Produto não encontrado" });\n  res.json(produto);\n});\n\napp.post("/produtos", (req, res) => {\n  const novo = { id: proximoId++, nome: req.body.nome, preco: req.body.preco };\n  produtos.push(novo);\n  res.status(201).json(novo);\n});\n\napp.delete("/produtos/:id", (req, res) => {\n  produtos = produtos.filter((p) => p.id !== Number(req.params.id));\n  res.status(204).end();\n});` },
        { tipo: 'dica', html: `Onde vem cada informação no <code>req</code>: <code>req.params</code> = partes do caminho (<code>/produtos/<strong>7</strong></code>); <code>req.query</code> = depois do <code>?</code> (<code>/produtos?<strong>pagina=2</strong></code>); <code>req.body</code> = o corpo JSON enviado no POST/PUT.` },
        { tipo: 'texto', html: `<p>Por baixo dos panos, um roteador nada mais é que um "mapa" de método + caminho para uma função. Veja uma versão bem simplificada que roda aqui mesmo:</p>` },
        { tipo: 'codigo', executavel: true, codigo: `const rotas = {\n  "GET /produtos": () => ({ status: 200, corpo: ["Caderno", "Caneta"] }),\n  "POST /produtos": () => ({ status: 201, corpo: { criado: true } })\n};\n\nfunction atender(metodo, caminho) {\n  const handler = rotas[metodo + " " + caminho];\n  if (!handler) return { status: 404, corpo: { erro: "Rota não existe" } };\n  return handler();\n}\n\nconsole.log(JSON.stringify(atender("GET", "/produtos")));\nconsole.log(JSON.stringify(atender("POST", "/produtos")));\nconsole.log(JSON.stringify(atender("GET", "/clientes")));` },
        { tipo: 'check', pergunta: 'Qual combinação segue o padrão REST para APAGAR o cliente de id 5?', opcoes: ['GET /apagarCliente?id=5', 'POST /clientes/5/apagar', 'DELETE /clientes/5'], correta: 2, explicacao: 'Em REST o método diz a ação (DELETE) e o caminho diz o recurso (/clientes/5). Verbos no caminho, como "apagar", fogem do padrão.' },
        { tipo: 'atencao', html: `Erro comum: usar GET para ações que mudam dados ("GET /produtos/7/apagar"). Navegadores, buscadores e caches podem repetir um GET sozinhos — e apagar coisas sem querer. GET é só para <strong>ler</strong>.` },
        { tipo: 'trabalho', html: `Ao entrar num time de back-end, grande parte do trabalho é criar e manter rotas como essas. Ferramentas como Postman, Insomnia ou a extensão REST Client do VS Code são usadas para testar a API enviando pedidos manualmente, sem precisar de front-end pronto.` }
      ]
    },
    {
      id: 'backend-3',
      titulo: 'Validação, status corretos e tratamento de erros',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Regra de ouro do back-end: <strong>nunca confie no que chega</strong>. Mesmo que o front-end valide o formulário, qualquer pessoa pode enviar um pedido direto para a API com dados errados ou maliciosos. Por isso o servidor sempre <strong>valida</strong> os dados antes de usá-los.</p>` },
        { tipo: 'codigo', executavel: true, codigo: `function validarCliente(corpo) {\n  const erros = [];\n  if (typeof corpo.nome !== "string" || corpo.nome.trim() === "") {\n    erros.push("nome é obrigatório");\n  }\n  if (typeof corpo.email !== "string" || !corpo.email.includes("@")) {\n    erros.push("email inválido");\n  }\n  if (corpo.idade !== undefined && (!Number.isInteger(corpo.idade) || corpo.idade < 0)) {\n    erros.push("idade deve ser um inteiro positivo");\n  }\n  return erros;\n}\n\nconsole.log(validarCliente({ nome: "Ana", email: "ana@ex.com" }));\nconsole.log(validarCliente({ nome: "  ", email: "ana", idade: -3 }));` },
        { tipo: 'texto', html: `<p>Devolver uma <strong>lista</strong> de erros (em vez de parar no primeiro) é mais gentil: quem usa a API corrige tudo de uma vez. Na rota fica assim:</p>` },
        { tipo: 'codigo', legenda: 'Node.js', codigo: `app.post("/clientes", (req, res) => {\n  const erros = validarCliente(req.body);\n  if (erros.length > 0) {\n    return res.status(400).json({ erros }); // 400 = o pedido veio errado\n  }\n  // ... salvar no banco ...\n  res.status(201).json({ mensagem: "Cliente criado" });\n});` },
        { tipo: 'texto', html: `<p>Usar o <strong>status HTTP certo</strong> ajuda quem consome a API a saber o que aconteceu sem ler a mensagem:</p><table><tr><th>Status</th><th>Quando usar</th></tr><tr><td>200 OK</td><td>Deu certo (leitura ou atualização)</td></tr><tr><td>201 Created</td><td>Algo foi criado</td></tr><tr><td>204 No Content</td><td>Deu certo e não há corpo para devolver (ex.: apagou)</td></tr><tr><td>400 Bad Request</td><td>Dados inválidos enviados pelo cliente</td></tr><tr><td>401 Unauthorized</td><td>Não está autenticado (não fez login / token inválido)</td></tr><tr><td>403 Forbidden</td><td>Está logado, mas não tem permissão</td></tr><tr><td>404 Not Found</td><td>O recurso não existe</td></tr><tr><td>409 Conflict</td><td>Conflito, ex.: e-mail já cadastrado</td></tr><tr><td>500 Internal Server Error</td><td>Erro inesperado no servidor</td></tr></table>` },
        { tipo: 'dica', html: `Macete: <strong>4xx</strong> = "a culpa é de quem pediu" (dados errados, sem permissão, não existe). <strong>5xx</strong> = "a culpa é do servidor" (um bug, o banco caiu).` },
        { tipo: 'check', pergunta: 'Um usuário tenta se cadastrar com um e-mail que já existe. Qual status é mais adequado?', opcoes: ['200 OK', '409 Conflict', '500 Internal Server Error'], correta: 1, explicacao: 'O pedido é bem formado, mas conflita com algo existente: 409. Não é sucesso (200) nem bug do servidor (500).' },
        { tipo: 'texto', html: `<p><strong>Tratamento de erros</strong>: coisas dão errado (banco fora do ar, bug no código). Se o erro não for tratado, o servidor pode cair ou devolver detalhes internos. No Express, criamos um <strong>middleware de erro</strong> — uma função que fica "no meio do caminho" e captura erros de todas as rotas:</p>` },
        { tipo: 'codigo', legenda: 'Node.js', codigo: `// middleware de erro: tem 4 parâmetros e fica depois das rotas\napp.use((err, req, res, next) => {\n  console.error(err); // registra o detalhe no log do servidor\n  res.status(500).json({ erro: "Algo deu errado. Tente novamente." });\n});` },
        { tipo: 'codigo', executavel: true, codigo: `function buscarNoBanco(id) {\n  if (id === 99) throw new Error("Conexão com o banco perdida");\n  return { id, nome: "Caderno" };\n}\n\nfunction rotaProduto(id) {\n  try {\n    return { status: 200, corpo: buscarNoBanco(id) };\n  } catch (erro) {\n    console.log("[log interno] " + erro.message);\n    return { status: 500, corpo: { erro: "Algo deu errado" } };\n  }\n}\n\nconsole.log(JSON.stringify(rotaProduto(1)));\nconsole.log(JSON.stringify(rotaProduto(99)));` },
        { tipo: 'atencao', html: `Nunca devolva ao usuário a mensagem técnica do erro (como "senha do banco incorreta em 10.0.0.5"). Isso entrega pistas para atacantes. O detalhe vai para o <strong>log</strong> (registro interno); o usuário recebe uma mensagem genérica.` },
        { tipo: 'trabalho', html: `Em empresas, é comum usar bibliotecas de validação como <strong>Zod</strong> ou <strong>Joi</strong>, que descrevem o formato esperado e geram a lista de erros automaticamente. E os erros 500 costumam ser enviados para ferramentas de monitoramento (como Sentry), que avisam o time quando algo quebra em produção.` }
      ]
    },
    {
      id: 'backend-4',
      titulo: 'Banco de dados, .env, paginação e JWT',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Até aqui guardamos os produtos numa variável — se o servidor reiniciar, tudo some. Em sistemas reais, os dados ficam num <strong>banco de dados</strong> (como PostgreSQL ou MySQL). O back-end se conecta ao banco e envia comandos SQL:</p>` },
        { tipo: 'codigo', legenda: 'Node.js', codigo: `const { Pool } = require("pg"); // pacote para PostgreSQL\nconst banco = new Pool({ connectionString: process.env.DATABASE_URL });\n\napp.get("/produtos/:id", async (req, res) => {\n  // $1 é um "espaço reservado": o valor vai separado, com segurança\n  const resultado = await banco.query(\n    "SELECT id, nome, preco FROM produtos WHERE id = $1",\n    [req.params.id]\n  );\n  if (resultado.rows.length === 0) return res.status(404).json({ erro: "Não encontrado" });\n  res.json(resultado.rows[0]);\n});` },
        { tipo: 'texto', html: `<p>Escrever SQL à mão para tudo dá trabalho. Por isso existe o <strong>ORM</strong> (<em>Object-Relational Mapping</em>, mapeamento objeto-relacional): uma biblioteca que deixa você trabalhar com objetos JavaScript, e ela gera o SQL por você. Exemplos: Prisma, Sequelize, TypeORM.</p>` },
        { tipo: 'codigo', legenda: 'Node.js', codigo: `// Com um ORM (estilo Prisma), sem escrever SQL:\nconst produto = await prisma.produto.findUnique({ where: { id: 7 } });\nconst baratos = await prisma.produto.findMany({ where: { preco: { lt: 50 } } });\n// Por baixo, o ORM gera algo como: SELECT * FROM produto WHERE preco < 50` },
        { tipo: 'texto', html: `<p><strong>Variáveis de ambiente</strong>: dados como a senha do banco <strong>não podem</strong> ficar escritos no código (o código vai para o Git, e muita gente tem acesso). Eles ficam em variáveis de ambiente, que o programa lê com <code>process.env</code>. No computador do dev, elas costumam ficar num arquivo <code>.env</code>:</p>` },
        { tipo: 'codigo', legenda: '.env', codigo: 'PORT=3000\nDATABASE_URL=postgres://usuario:senha@localhost:5432/loja\nJWT_SECRET=troque-por-um-texto-longo-e-aleatorio' },
        { tipo: 'atencao', html: `O arquivo <code>.env</code> vai no <code>.gitignore</code> e <strong>nunca</strong> é enviado ao Git. Para os colegas saberem quais variáveis existem, crie um <code>.env.example</code> com os nomes e valores de mentira.` },
        { tipo: 'texto', html: `<p><strong>Paginação</strong>: se a tabela tem 100 mil produtos, devolver tudo de uma vez deixaria a API lenta. Em vez disso, devolvemos uma "página" por vez: <code>GET /produtos?pagina=2&amp;porPagina=10</code>.</p>` },
        { tipo: 'codigo', executavel: true, codigo: `const todos = [];\nfor (let i = 1; i <= 23; i++) todos.push("Produto " + i);\n\nfunction paginar(lista, pagina, porPagina) {\n  const inicio = (pagina - 1) * porPagina; // página 1 começa no índice 0\n  return {\n    itens: lista.slice(inicio, inicio + porPagina),\n    pagina,\n    totalPaginas: Math.ceil(lista.length / porPagina)\n  };\n}\n\nconsole.log(JSON.stringify(paginar(todos, 1, 10)));\nconsole.log(JSON.stringify(paginar(todos, 3, 10)));` },
        { tipo: 'texto', html: `<p><strong>Autenticação com JWT</strong>: como a API sabe quem está fazendo o pedido? Um jeito comum:</p><ol><li>O usuário envia e-mail e senha para <code>POST /login</code>.</li><li>Se estiverem certos, o servidor gera um <strong>JWT</strong> (<em>JSON Web Token</em>): um "crachá" digital com dados como o id do usuário, <strong>assinado</strong> com o segredo <code>JWT_SECRET</code> e com prazo de validade.</li><li>O front guarda o token e o envia em cada pedido, no cabeçalho <code>Authorization: Bearer &lt;token&gt;</code>.</li><li>O servidor confere a assinatura. Se alguém alterar o conteúdo, a assinatura não bate e o pedido é recusado com 401.</li></ol>` },
        { tipo: 'atencao', html: `O conteúdo de um JWT é apenas <strong>codificado</strong>, não criptografado: qualquer um consegue ler. A assinatura impede alteração, não leitura. Então nunca coloque senha ou dados sensíveis dentro do token.` },
        { tipo: 'check', pergunta: 'Para que serve a assinatura de um JWT?', opcoes: ['Esconder os dados para ninguém conseguir ler', 'Garantir que o conteúdo não foi alterado por quem não conhece o segredo', 'Deixar o token mais curto'], correta: 1, explicacao: 'A assinatura prova que o token foi gerado pelo servidor e não foi modificado. Ela não esconde os dados — qualquer um pode decodificar e ler.' },
        { tipo: 'trabalho', html: `Num projeto real você vai encontrar exatamente esta estrutura: rotas Express (ou similares), um ORM falando com o banco, configurações no <code>.env</code>, listas paginadas e um middleware que confere o token em cada rota protegida. Em produção, as variáveis de ambiente são configuradas no painel do servidor ou da nuvem, não em arquivo enviado ao Git.` }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Qual destas responsabilidades pertence ao <strong>back-end</strong>?', opcoes: ['Definir a cor dos botões', 'Animar a abertura de um menu', 'Mudar o tamanho da fonte no celular', 'Consultar o banco de dados e aplicar regras de negócio'], correta: 3, explicacao: 'Acesso ao banco e regras importantes ficam no servidor. Cores, animações e fontes são do front-end.', dificuldade: 1 },
    { pergunta: 'O que é o Node.js?', opcoes: ['Um banco de dados', 'Um navegador', 'Um programa que permite rodar JavaScript fora do navegador', 'Uma biblioteca de CSS'], correta: 2, explicacao: 'Node.js executa JavaScript em servidores e no terminal. Não é banco, navegador nem CSS.', dificuldade: 1 },
    { pergunta: 'Para que serve o arquivo <code>package.json</code>?', opcoes: ['Descrever o projeto, seus scripts e suas dependências', 'Guardar as senhas do banco', 'Armazenar os dados dos usuários', 'Substituir a pasta node_modules no Git'], correta: 0, explicacao: 'O package.json é a ficha do projeto (nome, scripts, dependências). Senhas vão em variáveis de ambiente, dados no banco. Ele permite recriar a node_modules, mas não a substitui.', dificuldade: 1 },
    { pergunta: 'Por que a pasta <code>node_modules</code> vai no <code>.gitignore</code>?', opcoes: ['Porque contém senhas', 'Porque o Git não aceita pastas', 'Porque é grande e pode ser recriada com npm install', 'Porque é apagada sempre que o servidor reinicia'], correta: 2, explicacao: 'Ela pode ter milhares de arquivos e é recriada a partir do package.json com npm install. Não contém senhas e o Git aceita pastas normalmente.', dificuldade: 1 },
    { pergunta: 'Qual é a diferença entre <code>dependencies</code> e <code>devDependencies</code>?', opcoes: ['Não há diferença', 'dependencies são pagas e devDependencies são gratuitas', 'devDependencies rodam no navegador e dependencies no servidor', 'devDependencies são pacotes usados só no desenvolvimento, como ferramentas de teste'], correta: 3, explicacao: 'dependencies são necessárias para rodar o sistema; devDependencies servem só durante o desenvolvimento (testes, linters). Não tem a ver com preço nem com onde rodam.', dificuldade: 2 },
    { pergunta: `No Express, o que faz este código?<pre><code>app.get("/ola", (req, res) => res.json({ oi: 1 }));</code></pre>`, opcoes: ['Cria uma rota que responde GET /ola com o JSON {"oi":1}', 'Busca dados da URL /ola na internet', 'Liga o servidor na porta 1', 'Apaga a rota /ola'], correta: 0, explicacao: 'app.get registra uma rota para o método GET no caminho /ola; res.json envia o objeto como JSON. Não faz requisição para fora nem liga servidor (isso é app.listen).', dificuldade: 1 },
    { pergunta: 'Na rota <code>app.get("/produtos/:id", ...)</code>, ao receber <code>GET /produtos/42</code>, onde está o valor 42?', opcoes: ['req.body.id', 'req.query.id', 'req.params.id', 'res.id'], correta: 2, explicacao: 'Partes do caminho declaradas com ":" ficam em req.params. req.query é para o que vem depois do "?" e req.body é o corpo do POST/PUT.', dificuldade: 2 },
    { pergunta: 'Num pedido <code>GET /produtos?pagina=3</code>, onde o Express coloca o valor da página?', opcoes: ['req.params.pagina', 'req.query.pagina', 'req.body.pagina', 'req.headers.pagina'], correta: 1, explicacao: 'O que vem depois do "?" é a query string, acessada em req.query. params é para partes do caminho e body é o corpo da requisição.', dificuldade: 2 },
    { pergunta: 'Em uma API REST, qual combinação é a correta para CRIAR um novo pedido?', opcoes: ['POST /pedidos', 'GET /pedidos/criar', 'DELETE /pedidos', 'PUT /criarPedido'], correta: 0, explicacao: 'POST no caminho da coleção (/pedidos) cria um item novo. GET não deve alterar dados, DELETE apaga, e verbos no caminho fogem do padrão REST.', dificuldade: 1 },
    { pergunta: 'Qual status HTTP é o mais adequado como resposta a um POST que criou um recurso com sucesso?', opcoes: ['200 OK', '204 No Content', '201 Created', '302 Found'], correta: 2, explicacao: '201 indica que algo foi criado. 200 é sucesso genérico, 204 é sucesso sem corpo (comum no DELETE) e 302 é redirecionamento.', dificuldade: 2 },
    { pergunta: 'O cliente enviou um JSON sem o campo obrigatório "nome". Qual status a API deve devolver?', opcoes: ['400 Bad Request', '404 Not Found', '500 Internal Server Error', '201 Created'], correta: 0, explicacao: 'Dados inválidos enviados pelo cliente = 400. 404 é recurso inexistente, 500 é falha do servidor e 201 seria sucesso.', dificuldade: 1 },
    { pergunta: 'Qual a diferença entre 401 e 403?', opcoes: ['São iguais', '401: servidor caiu; 403: página não existe', '401: sucesso; 403: erro', '401: não autenticado (sem login ou token inválido); 403: autenticado mas sem permissão'], correta: 3, explicacao: '401 diz "não sei quem você é"; 403 diz "sei quem você é, mas você não pode fazer isso". Servidor caído seria 5xx, inexistente é 404.', dificuldade: 2 },
    { pergunta: 'Por que o back-end precisa validar dados mesmo que o front-end já valide o formulário?', opcoes: ['Porque o front-end nunca funciona', 'Porque o navegador apaga as validações', 'Porque qualquer pessoa pode enviar pedidos direto para a API, sem passar pelo formulário', 'Não precisa; validar duas vezes é desperdício'], correta: 2, explicacao: 'O formulário é só um dos caminhos. Com ferramentas como Postman ou um script, alguém envia qualquer dado diretamente para a API. A validação do servidor é a que realmente protege.', dificuldade: 2 },
    { pergunta: `O que este código imprime?<pre><code>function validar(c) {
  const erros = [];
  if (!c.nome) erros.push("nome");
  if (!(c.preco > 0)) erros.push("preco");
  return erros;
}
console.log(validar({ nome: "Bola", preco: 0 }).length);</code></pre>`, opcoes: ['0', '1', '2', 'undefined'], correta: 1, explicacao: 'O nome existe, então não entra erro de nome. preco 0 não é maior que 0, então entra "preco". A lista tem 1 erro.', dificuldade: 2 },
    { pergunta: 'O que faz um middleware de erro no Express?', opcoes: ['Captura erros das rotas, registra no log e devolve uma resposta adequada (como 500)', 'Acelera o banco de dados', 'Valida o formato do package.json', 'Cria rotas automaticamente'], correta: 0, explicacao: 'O middleware de erro (função com 4 parâmetros: err, req, res, next) centraliza o tratamento: registra o detalhe e responde de forma segura.', dificuldade: 2 },
    { pergunta: 'O que é um ORM?', opcoes: ['Um tipo de servidor web', 'Um formato de token de login', 'Um comando do npm', 'Uma biblioteca que permite manipular o banco usando objetos do código, gerando o SQL por você'], correta: 3, explicacao: 'ORM (mapeamento objeto-relacional), como Prisma ou Sequelize, traduz operações em objetos para SQL. Não é servidor, token ou comando.', dificuldade: 1 },
    { pergunta: 'Onde deve ficar a senha de conexão com o banco de dados?', opcoes: ['Escrita direto no código, para facilitar', 'Num comentário no README', 'Numa variável de ambiente (ex.: arquivo .env fora do Git)', 'No package.json'], correta: 2, explicacao: 'Segredos ficam em variáveis de ambiente, lidas com process.env. Código, README e package.json vão para o Git, onde muita gente (ou o mundo todo) pode ver.', dificuldade: 1 },
    { pergunta: 'Usando a fórmula <code>inicio = (pagina - 1) * porPagina</code>, quais índices da lista aparecem na página 3 com 10 itens por página?', opcoes: ['Do 20 ao 29', 'Do 30 ao 39', 'Do 21 ao 30', 'Do 3 ao 13'], correta: 0, explicacao: 'inicio = (3 - 1) * 10 = 20. A página vai do índice 20 até 29 (10 itens). A página 1 é 0-9 e a 2 é 10-19.', dificuldade: 3 },
    { pergunta: 'Sobre o JWT, qual afirmação está correta?', opcoes: ['O conteúdo é criptografado, então pode guardar a senha nele', 'O JWT é guardado no banco a cada pedido', 'A assinatura impede que o conteúdo seja alterado sem o segredo, mas qualquer um pode ler o conteúdo', 'O JWT substitui o HTTPS'], correta: 2, explicacao: 'O JWT é codificado (legível) e assinado (à prova de alteração). Por isso não leva senha. Ele não precisa ser salvo no banco a cada pedido e não substitui o HTTPS.', dificuldade: 3 },
    { pergunta: 'Uma rota faz <code>res.json(dados)</code> sem <code>res.status(...)</code>, e o handler de erro devolve o <code>err.message</code> original ao usuário. O que há de errado?', opcoes: ['Nada, está tudo certo', 'res.json sem status dá erro de sintaxe', 'Expor a mensagem técnica do erro pode vazar detalhes internos; o correto é registrar no log e responder uma mensagem genérica', 'O Express não permite enviar JSON'], correta: 2, explicacao: 'Sem status explícito o Express usa 200, o que é válido. O problema é a mensagem técnica: ela pode revelar caminhos, nomes de tabelas ou credenciais. O detalhe vai para o log.', dificuldade: 3 }
  ],
  desafios: [
    {
      id: 'backend-d1',
      titulo: 'Roteador simples',
      enunciado: `<p>Escreva a função <code>rotear(metodo, caminho)</code> que devolve o <strong>nome do handler</strong> (a função que vai atender) de acordo com esta tabela:</p><table><tr><th>Método</th><th>Caminho</th><th>Retorno</th></tr><tr><td>GET</td><td>/produtos</td><td>"listarProdutos"</td></tr><tr><td>POST</td><td>/produtos</td><td>"criarProduto"</td></tr><tr><td>GET</td><td>/produtos/&lt;número&gt;</td><td>"buscarProduto"</td></tr><tr><td>PUT</td><td>/produtos/&lt;número&gt;</td><td>"atualizarProduto"</td></tr><tr><td>DELETE</td><td>/produtos/&lt;número&gt;</td><td>"removerProduto"</td></tr></table><p>O método pode vir em minúsculas ou maiúsculas (<code>"get"</code> ou <code>"GET"</code>). &lt;número&gt; é um id formado só por dígitos (ex.: <code>/produtos/42</code>). Qualquer outra combinação retorna <code>"naoEncontrado"</code>.</p>`,
      codigoInicial: 'function rotear(metodo, caminho) {\n  // seu código aqui\n}',
      nomeFuncao: 'rotear',
      testes: [
        { entrada: ['GET', '/produtos'], esperado: 'listarProdutos' },
        { entrada: ['post', '/produtos'], esperado: 'criarProduto' },
        { entrada: ['GET', '/produtos/42'], esperado: 'buscarProduto' },
        { entrada: ['PUT', '/produtos/7'], esperado: 'atualizarProduto' },
        { entrada: ['delete', '/produtos/7'], esperado: 'removerProduto' },
        { entrada: ['GET', '/produtos/abc'], esperado: 'naoEncontrado' },
        { entrada: ['DELETE', '/produtos'], esperado: 'naoEncontrado' },
        { entrada: ['GET', '/clientes'], esperado: 'naoEncontrado' }
      ],
      dica: 'Converta o método com toUpperCase(). Para o caminho com id, use caminho.split("/"): "/produtos/42" vira ["", "produtos", "42"]. Confira se tem 3 partes, se a do meio é "produtos" e se a última só tem dígitos (ex.: /^[0-9]+$/.test(parte)).',
      solucao: `function rotear(metodo, caminho) {
  const m = metodo.toUpperCase();
  if (caminho === "/produtos") {
    if (m === "GET") return "listarProdutos";
    if (m === "POST") return "criarProduto";
    return "naoEncontrado";
  }
  const partes = caminho.split("/");
  const temId = partes.length === 3 && partes[0] === "" && partes[1] === "produtos" && /^[0-9]+$/.test(partes[2]);
  if (temId) {
    if (m === "GET") return "buscarProduto";
    if (m === "PUT") return "atualizarProduto";
    if (m === "DELETE") return "removerProduto";
  }
  return "naoEncontrado";
}`
    },
    {
      id: 'backend-d2',
      titulo: 'Validar corpo da requisição',
      enunciado: `<p>Escreva <code>validarProduto(corpo)</code>, que recebe o objeto enviado num <code>POST /produtos</code> e retorna uma <strong>lista de mensagens de erro</strong>, nesta ordem:</p><ol><li>Se <code>nome</code> não for texto ou estiver vazio (mesmo só com espaços): <code>"nome é obrigatório"</code></li><li>Se <code>preco</code> não for número ou não for maior que zero: <code>"preco deve ser maior que zero"</code></li><li>Se <code>estoque</code> for informado (diferente de <code>undefined</code>) e não for um inteiro maior ou igual a zero: <code>"estoque deve ser inteiro e não negativo"</code></li></ol><p>Se estiver tudo certo, retorne uma lista vazia <code>[]</code>.</p>`,
      codigoInicial: 'function validarProduto(corpo) {\n  const erros = [];\n  // seu código aqui\n  return erros;\n}',
      nomeFuncao: 'validarProduto',
      testes: [
        { entrada: [{ nome: 'Caderno', preco: 20 }], esperado: [] },
        { entrada: [{ nome: 'Caneta', preco: 3, estoque: 10 }], esperado: [] },
        { entrada: [{ nome: '   ', preco: 5 }], esperado: ['nome é obrigatório'] },
        { entrada: [{ preco: 0 }], esperado: ['nome é obrigatório', 'preco deve ser maior que zero'] },
        { entrada: [{ nome: 'Lápis', preco: '2' }], esperado: ['preco deve ser maior que zero'] },
        { entrada: [{ nome: 'Borracha', preco: 1, estoque: 2.5 }], esperado: ['estoque deve ser inteiro e não negativo'] },
        { entrada: [{ nome: 'Régua', preco: -1, estoque: -3 }], esperado: ['preco deve ser maior que zero', 'estoque deve ser inteiro e não negativo'] }
      ],
      dica: 'Use typeof para conferir o tipo ("string", "number"), .trim() para tirar espaços e Number.isInteger() para o estoque.',
      solucao: `function validarProduto(corpo) {
  const erros = [];
  if (typeof corpo.nome !== "string" || corpo.nome.trim() === "") {
    erros.push("nome é obrigatório");
  }
  if (typeof corpo.preco !== "number" || !(corpo.preco > 0)) {
    erros.push("preco deve ser maior que zero");
  }
  if (corpo.estoque !== undefined && (!Number.isInteger(corpo.estoque) || corpo.estoque < 0)) {
    erros.push("estoque deve ser inteiro e não negativo");
  }
  return erros;
}`
    },
    {
      id: 'backend-d3',
      titulo: 'Paginar uma lista',
      enunciado: `<p>Escreva <code>paginar(lista, pagina, porPagina)</code> que retorna um objeto <code>{ itens, pagina, totalPaginas }</code>:</p><ul><li><code>pagina</code> começa em <strong>1</strong>;</li><li><code>itens</code> são os elementos daquela página (a última página pode ter menos itens; uma página que não existe devolve <code>[]</code>);</li><li><code>totalPaginas</code> é o número total de páginas (lista vazia = <code>0</code>).</li></ul><p>Exemplo: lista com 5 itens, <code>porPagina = 2</code>, <code>pagina = 3</code> → <code>{ itens: [5º item], pagina: 3, totalPaginas: 3 }</code>.</p>`,
      codigoInicial: 'function paginar(lista, pagina, porPagina) {\n  // seu código aqui\n}',
      nomeFuncao: 'paginar',
      testes: [
        { entrada: [['a', 'b', 'c', 'd', 'e'], 1, 2], esperado: { itens: ['a', 'b'], pagina: 1, totalPaginas: 3 } },
        { entrada: [['a', 'b', 'c', 'd', 'e'], 3, 2], esperado: { itens: ['e'], pagina: 3, totalPaginas: 3 } },
        { entrada: [['a', 'b', 'c', 'd', 'e'], 4, 2], esperado: { itens: [], pagina: 4, totalPaginas: 3 } },
        { entrada: [[1, 2, 3, 4, 5, 6], 2, 3], esperado: { itens: [4, 5, 6], pagina: 2, totalPaginas: 2 } },
        { entrada: [[], 1, 10], esperado: { itens: [], pagina: 1, totalPaginas: 0 } }
      ],
      dica: 'O índice inicial é (pagina - 1) * porPagina. Use lista.slice(inicio, inicio + porPagina) e Math.ceil(lista.length / porPagina). Monte o objeto com as chaves nesta ordem: itens, pagina, totalPaginas.',
      solucao: `function paginar(lista, pagina, porPagina) {
  const inicio = (pagina - 1) * porPagina;
  return {
    itens: lista.slice(inicio, inicio + porPagina),
    pagina: pagina,
    totalPaginas: Math.ceil(lista.length / porPagina)
  };
}`
    }
  ],
  flashcards: [
    { frente: 'Back-end', verso: 'Parte do sistema que roda no servidor: regras de negócio, banco de dados, segredos e validação final.' },
    { frente: 'Node.js', verso: 'Programa que executa JavaScript fora do navegador, por exemplo em servidores.' },
    { frente: 'npm e package.json', verso: 'npm instala pacotes (dependências); o package.json lista nome, scripts e dependências do projeto.' },
    { frente: 'Express', verso: 'Pacote para criar servidores HTTP em Node: app.get/post/put/delete definem rotas; app.listen liga o servidor.' },
    { frente: 'req.params x req.query x req.body', verso: 'params: partes do caminho (/produtos/7). query: depois do ? (?pagina=2). body: corpo JSON do POST/PUT.' },
    { frente: 'CRUD em REST', verso: 'POST cria, GET lê, PUT atualiza, DELETE apaga. O caminho indica o recurso: /produtos/7.' },
    { frente: 'Status 2xx', verso: '200 OK, 201 Created (criou), 204 No Content (sucesso sem corpo).' },
    { frente: 'Status 4xx', verso: 'Erro de quem pediu: 400 dados inválidos, 401 não autenticado, 403 sem permissão, 404 não existe, 409 conflito.' },
    { frente: 'Status 500', verso: 'Erro inesperado no servidor. Registre o detalhe no log e responda mensagem genérica.' },
    { frente: 'ORM', verso: 'Biblioteca (Prisma, Sequelize) que manipula o banco com objetos e gera o SQL.' },
    { frente: '.env', verso: 'Arquivo com variáveis de ambiente (senhas, chaves), lido via process.env. Fica fora do Git.' },
    { frente: 'JWT', verso: 'Token assinado com dados do usuário, enviado em Authorization: Bearer. A assinatura impede alteração, mas o conteúdo é legível.' }
  ]
});
