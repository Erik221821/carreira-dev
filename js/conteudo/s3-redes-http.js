registrarDisciplina({
  id: 'redes-http',
  nome: 'Redes, Internet e APIs',
  semestre: 3,
  icone: '🌐',
  resumo: 'Entenda o caminho que uma informação faz pela internet — IP, DNS, portas, HTTP e JSON — e aprenda a conversar com APIs, a base de quase todo sistema moderno.',
  aulas: [
    {
      id: 'redes-http-1',
      titulo: 'Como a internet funciona: IP, DNS e portas',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>A <strong>internet</strong> é uma rede gigante de computadores conectados, que trocam mensagens entre si. Quando você abre um site, seu celular manda uma mensagem pedindo a página para outro computador, e esse computador responde com ela.</p>
<p>Esse modelo se chama <strong>cliente-servidor</strong>:</p>
<ul>
<li><strong>Cliente</strong>: quem <strong>pede</strong> (seu navegador, um aplicativo).</li>
<li><strong>Servidor</strong>: quem <strong>atende</strong> e responde (um computador ligado o tempo todo, geralmente num data center).</li>
</ul>
<p>É como um restaurante: você (cliente) faz o pedido, a cozinha (servidor) prepara e devolve o prato. A mesma máquina pode ser cliente numa conversa e servidor em outra: "cliente" e "servidor" são <em>papéis</em>.</p>` },
        { tipo: 'texto', html: `<p>Para a mensagem chegar ao destino certo, cada dispositivo na rede tem um <strong>endereço IP</strong> (de "Internet Protocol", Protocolo de Internet), como o endereço de uma casa. Exemplos:</p>
<ul>
<li><strong>IPv4</strong>: quatro números de 0 a 255 separados por ponto, como <code>142.250.79.46</code>.</li>
<li><strong>IPv6</strong>: versão mais nova e muito maior, criada porque os endereços IPv4 estavam acabando, como <code>2800:3f0:4001:80b::200e</code>.</li>
</ul>
<p>Um endereço especial: <code>127.0.0.1</code>, também chamado de <code>localhost</code>, significa "<strong>este próprio computador</strong>". Você vai usá-lo muito para testar sistemas na sua máquina.</p>` },
        { tipo: 'check', pergunta: "O que significa localhost?", opcoes: ["O próprio computador onde você está", "O servidor do Google", "O roteador do vizinho"], correta: 0, explicacao: "localhost (127.0.0.1) aponta para a sua própria máquina. É usado para rodar e testar sistemas localmente." },
        { tipo: 'texto', html: `<p>Mas ninguém decora números como <code>142.250.79.46</code>. Por isso existe o <strong>DNS</strong> (Sistema de Nomes de Domínio): a <strong>agenda de contatos da internet</strong>. Você digita um nome (<strong>domínio</strong>), como <code>google.com</code>, e o DNS responde qual é o IP dele.</p>
<p>O caminho ao abrir <code>https://www.exemplo.com.br</code>:</p>
<ol>
<li>O navegador pergunta ao DNS: "qual o IP de www.exemplo.com.br?"</li>
<li>O DNS responde: "é 203.0.113.10".</li>
<li>O navegador se conecta a esse IP e pede a página.</li>
<li>O servidor responde com o HTML, que o navegador desenha na tela.</li>
</ol>` },
        { tipo: 'texto', html: `<p>Um servidor pode rodar vários serviços ao mesmo tempo (site, e-mail, banco de dados). Como saber qual programa deve receber a mensagem? Pela <strong>porta</strong>: um número de 0 a 65535 que identifica o serviço.</p>
<p>Analogia: o IP é o endereço do <strong>prédio</strong> e a porta é o número do <strong>apartamento</strong>.</p>
<table>
<tr><th>Porta</th><th>Uso comum</th></tr>
<tr><td>80</td><td>HTTP (sites sem criptografia)</td></tr>
<tr><td>443</td><td>HTTPS (sites com criptografia)</td></tr>
<tr><td>22</td><td>SSH (acesso remoto por terminal)</td></tr>
<tr><td>5432</td><td>PostgreSQL (banco de dados)</td></tr>
<tr><td>3000, 5173, 8080</td><td>Muito usadas por servidores de desenvolvimento</td></tr>
</table>
<p>Quando você roda um projeto e vê <code>http://localhost:3000</code>, significa: "no seu próprio computador, porta 3000".</p>` },
        { tipo: 'check', pergunta: "Para que serve o DNS?", opcoes: ["Criptografar a conexão", "Escolher a porta do servidor", "Traduzir nomes de domínio (como google.com) em endereços IP"], correta: 2, explicacao: "O DNS é a \"agenda\" da internet: converte o nome que humanos lembram no IP que os computadores usam. Criptografia é papel do HTTPS." },
        { tipo: 'texto', html: `<p>As mensagens viajam em pequenos pedaços chamados <strong>pacotes</strong>. Dois protocolos (conjuntos de regras de comunicação) principais cuidam dessa entrega:</p>
<ul>
<li><strong>TCP</strong>: <strong>confiável</strong>. Confere se cada pacote chegou, reenvia os perdidos e entrega na ordem certa. Como uma carta registrada com aviso de recebimento. Usado em sites, e-mail, downloads.</li>
<li><strong>UDP</strong>: <strong>rápido</strong>, mas sem garantia. Manda e não confere. Se um pacote se perder, paciência. Usado em chamadas de vídeo, jogos online e transmissões ao vivo, onde é melhor perder um pedacinho do que travar esperando.</li>
</ul>` },
        { tipo: 'check', pergunta: "Qual protocolo faz mais sentido para um jogo online em tempo real?", opcoes: ["TCP, porque precisa reenviar tudo", "UDP, porque é mais rápido e perder um pacote antigo não importa muito", "Nenhum, jogos não usam rede"], correta: 1, explicacao: "Em tempo real, uma posição atrasada já não serve. O UDP evita a espera dos reenvios do TCP." },
        { tipo: 'atencao', html: `Erro comum: "o site não abre, então a internet caiu". Às vezes o problema é só o DNS (o nome não está sendo traduzido) ou uma porta bloqueada. E o erro <code>EADDRINUSE</code> ao rodar um projeto significa "endereço em uso": já existe outro programa usando aquela porta. Feche o outro programa ou use outra porta.` },
        { tipo: 'trabalho', html: `Quando um cliente diz "o sistema está fora do ar", o dev investiga em camadas: o domínio está resolvendo no DNS? O servidor responde naquele IP? A porta está aberta? O programa está rodando? Comandos como <code>ping exemplo.com</code> (testa se a máquina responde) e <code>nslookup exemplo.com</code> (consulta o DNS) ajudam nesse diagnóstico.` }
      ]
    },
    {
      id: 'redes-http-2',
      titulo: 'HTTP: métodos, status e cabeçalhos',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>HTTP</strong> (Protocolo de Transferência de Hipertexto) é a "língua" que navegadores e servidores usam para conversar na web. Funciona sempre em pares:</p>
<ul>
<li>o cliente manda uma <strong>requisição</strong> (request, o pedido);</li>
<li>o servidor devolve uma <strong>resposta</strong> (response).</li>
</ul>
<p>Uma requisição tem: o <strong>método</strong> (o que fazer), a <strong>URL</strong> (o endereço do recurso), os <strong>cabeçalhos</strong> (informações extras) e, às vezes, um <strong>corpo</strong> (os dados enviados).</p>` },
        { tipo: 'texto', html: `<p>Os <strong>métodos HTTP</strong> principais funcionam como verbos:</p>
<table>
<tr><th>Método</th><th>Significado</th><th>Exemplo</th></tr>
<tr><td><code>GET</code></td><td>Buscar / ler</td><td>Ver a lista de produtos</td></tr>
<tr><td><code>POST</code></td><td>Criar algo novo</td><td>Cadastrar um usuário</td></tr>
<tr><td><code>PUT</code></td><td>Atualizar (substituir)</td><td>Editar os dados de um produto</td></tr>
<tr><td><code>DELETE</code></td><td>Apagar</td><td>Remover um item do carrinho</td></tr>
</table>
<p>Existe também o <code>PATCH</code>, para atualizar só uma parte (por exemplo, só o preço).</p>` },
        { tipo: 'codigo', legenda: 'HTTP', codigo: `POST /usuarios HTTP/1.1
Host: api.loja.com
Content-Type: application/json
Authorization: Bearer abc123

{ "nome": "Ana", "email": "ana@exemplo.com" }` },
        { tipo: 'check', pergunta: "Qual método HTTP usar para cadastrar um novo pedido?", opcoes: ["GET", "DELETE", "POST"], correta: 2, explicacao: "POST cria um recurso novo. GET só lê e DELETE apaga." },
        { tipo: 'texto', html: `<p>Toda resposta vem com um <strong>código de status</strong>: um número de três dígitos que diz como foi. O primeiro dígito indica a <strong>categoria</strong>:</p>
<ul>
<li><strong>2xx: sucesso</strong>. <code>200 OK</code> (deu certo); <code>201 Created</code> (criado com sucesso, típico após um POST).</li>
<li><strong>3xx: redirecionamento</strong>. <code>301 Moved Permanently</code> (o endereço mudou de vez; o navegador vai para o novo).</li>
<li><strong>4xx: erro do cliente</strong> (o pedido veio errado). <code>400 Bad Request</code> (pedido mal formado, dados inválidos); <code>401 Unauthorized</code> (você não se identificou, falta login); <code>403 Forbidden</code> (você se identificou, mas não tem permissão); <code>404 Not Found</code> (não encontrado).</li>
<li><strong>5xx: erro do servidor</strong>. <code>500 Internal Server Error</code> (o servidor quebrou tentando atender).</li>
</ul>` },
        { tipo: 'dica', html: `Para memorizar: <strong>4xx = "a culpa é sua"</strong> (do cliente) e <strong>5xx = "a culpa é minha"</strong> (do servidor). E a diferença entre 401 e 403: 401 é "quem é você?"; 403 é "sei quem você é, mas você não pode entrar aqui".` },
        { tipo: 'check', pergunta: "Um usuário logado como cliente tenta acessar a página de administrador. Qual status é mais adequado?", opcoes: ["403", "401", "500"], correta: 0, explicacao: "Ele está identificado (logado), mas não tem permissão: 403. O 401 seria se não estivesse logado. 500 é falha do servidor." },
        { tipo: 'texto', html: `<p><strong>Cabeçalhos</strong> (headers) são pares <code>nome: valor</code> com informações sobre a mensagem. Alguns comuns:</p>
<ul>
<li><code>Content-Type</code>: o tipo do conteúdo enviado (<code>application/json</code>, <code>text/html</code>).</li>
<li><code>Authorization</code>: a credencial de acesso (como um token, uma "senha temporária" que prova quem você é).</li>
<li><code>User-Agent</code>: qual programa fez o pedido (navegador, app).</li>
<li><code>Cache-Control</code>: por quanto tempo a resposta pode ser guardada e reaproveitada.</li>
</ul>` },
        { tipo: 'texto', html: `<p><strong>HTTPS</strong> é o HTTP com o "S" de <strong>Seguro</strong>: a conversa é <strong>criptografada</strong> (embaralhada) usando TLS. Sem ele, qualquer um no caminho (por exemplo, numa rede Wi-Fi pública) poderia ler senhas e dados. Com ele, só o seu navegador e o servidor entendem a mensagem. O cadeado na barra do navegador indica HTTPS.</p>` },
        { tipo: 'atencao', html: `HTTPS garante que a conversa está <strong>protegida</strong> e que você fala com o dono daquele domínio, mas <strong>não</strong> garante que o site seja honesto: golpistas também usam HTTPS. Confira sempre o domínio (<code>banco.com.br</code> é diferente de <code>banco-com-br.seguro.xyz</code>).` },
        { tipo: 'check', pergunta: "Uma API respondeu com status 500. De quem é, provavelmente, o problema?", opcoes: ["Do cliente, que mandou dados errados", "Do servidor, que falhou ao processar", "Do DNS"], correta: 1, explicacao: "Códigos 5xx indicam erro no servidor. Dados errados do cliente costumam gerar 400." },
        { tipo: 'trabalho', html: `Num time, o front-end (a tela) e o back-end (o servidor) combinam um "contrato": que URL chamar, com qual método, e quais status e dados voltam. Quando algo dá errado, a primeira pergunta entre os devs é: "qual status voltou?". Um 400 aponta para a tela mandando dados errados; um 500, para um bug no servidor.` }
      ]
    },
    {
      id: 'redes-http-3',
      titulo: 'JSON e APIs REST',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Uma <strong>API</strong> (Interface de Programação de Aplicações) é uma forma de <strong>um programa conversar com outro</strong>. Pense no garçom de um restaurante: você não entra na cozinha; você faz o pedido ao garçom, num formato combinado (o cardápio), e ele traz o resultado.</p>
<p>Exemplos: o app de entrega usa a API de mapas para mostrar a rota; o site da loja usa a API do banco para cobrar no cartão; o app do tempo consulta uma API de meteorologia.</p>` },
        { tipo: 'texto', html: `<p>Os dados trocados por APIs costumam estar em <strong>JSON</strong> (Notação de Objetos JavaScript): um formato de texto simples, legível por humanos e por qualquer linguagem. Regras:</p>
<ul>
<li>Objetos entre chaves <code>{ }</code>, com pares <code>"chave": valor</code>.</li>
<li>Listas entre colchetes <code>[ ]</code>.</li>
<li>Valores podem ser: texto (entre <strong>aspas duplas</strong>), número, <code>true</code>/<code>false</code>, <code>null</code>, objeto ou lista.</li>
<li>As chaves <strong>sempre</strong> entre aspas duplas. Não pode ter vírgula sobrando no final nem comentários.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'JSON', codigo: `{
  "id": 42,
  "nome": "Teclado mecânico",
  "preco": 299.90,
  "emEstoque": true,
  "tags": ["periféricos", "gamer"],
  "fabricante": { "nome": "TecMax", "pais": "Brasil" }
}` },
        { tipo: 'texto', html: `<p>Em JavaScript, convertemos entre texto JSON e objeto com duas funções: <code>JSON.parse(texto)</code> transforma o texto em objeto, e <code>JSON.stringify(objeto)</code> transforma o objeto em texto. Experimente:</p>` },
        { tipo: 'codigo', codigo: `const resposta = '{"nome": "Ana", "idade": 28, "cursos": ["Git", "HTML"]}';

const usuario = JSON.parse(resposta);   // texto -> objeto
console.log(usuario.nome);              // Ana
console.log(usuario.cursos.length);     // 2

usuario.idade = 29;
const texto = JSON.stringify(usuario);  // objeto -> texto
console.log(texto);`, executavel: true },
        { tipo: 'check', pergunta: "Qual destes é JSON válido?", opcoes: ["{ nome: 'Ana' }", "{ \"nome\": \"Ana\" }", "{ \"nome\": \"Ana\", }"], correta: 1, explicacao: "Em JSON as chaves e os textos usam aspas duplas, e não pode haver vírgula sobrando no final." },
        { tipo: 'texto', html: `<p><strong>REST</strong> é um <strong>estilo</strong> de organizar APIs na web, muito usado. As ideias principais:</p>
<ul>
<li>Tudo é um <strong>recurso</strong> (usuários, produtos, pedidos), identificado por uma URL com <strong>substantivos no plural</strong>.</li>
<li>O <strong>método HTTP</strong> diz a ação. A URL não leva verbos.</li>
<li>Cada requisição traz tudo de que precisa (o servidor não "lembra" da conversa anterior; isso se chama ser <em>stateless</em>, sem estado).</li>
</ul>
<table>
<tr><th>Requisição</th><th>Ação</th></tr>
<tr><td><code>GET /produtos</code></td><td>Lista os produtos</td></tr>
<tr><td><code>GET /produtos/42</code></td><td>Busca o produto 42</td></tr>
<tr><td><code>POST /produtos</code></td><td>Cria um produto</td></tr>
<tr><td><code>PUT /produtos/42</code></td><td>Atualiza o produto 42</td></tr>
<tr><td><code>DELETE /produtos/42</code></td><td>Apaga o produto 42</td></tr>
</table>` },
        { tipo: 'texto', html: `<p>Outra peça da URL: a <strong>query string</strong> (texto de consulta), que vem depois do <code>?</code> e passa filtros e opções no formato <code>chave=valor</code>, separados por <code>&amp;</code>:</p>
<p><code>GET /produtos?categoria=teclados&amp;ordem=preco&amp;pagina=2</code></p>
<p>Lê-se: "liste os produtos da categoria teclados, ordenados por preço, página 2".</p>` },
        { tipo: 'atencao', html: `Fugir do padrão REST deixa a API confusa: <code>GET /apagarProduto?id=42</code> usa um verbo na URL e, pior, usa GET para apagar. Navegadores e robôs de busca podem fazer GETs sozinhos (por exemplo, ao pré-carregar links), apagando dados sem querer. Para apagar, use <code>DELETE /produtos/42</code>.` },
        { tipo: 'check', pergunta: "Seguindo REST, como buscar os dados do usuário de id 7?", opcoes: ["GET /usuarios/7", "POST /buscarUsuario?id=7", "DELETE /usuarios/7"], correta: 0, explicacao: "GET lê, e a URL identifica o recurso: a coleção usuarios e o item 7. DELETE apagaria o usuário." },
        { tipo: 'trabalho', html: `Grande parte do trabalho de um dev é integrar sistemas por APIs: o sistema de vendas manda o pedido para o sistema de notas fiscais, que avisa o de estoque. No back-end, você vai <strong>criar</strong> APIs REST; no front-end, vai <strong>consumir</strong> (usar) APIs para mostrar dados na tela.` }
      ]
    },
    {
      id: 'redes-http-4',
      titulo: 'Na prática: documentação de API, DevTools, Postman e curl',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Para usar uma API, você precisa ler a <strong>documentação</strong> dela. Uma boa doc de API sempre informa:</p>
<ul>
<li>a <strong>URL base</strong> (ex.: <code>https://api.clima.com/v1</code>; o <code>v1</code> indica a versão da API);</li>
<li>os <strong>endpoints</strong>: cada combinação de método e caminho disponível, como <code>GET /previsao</code>;</li>
<li>os <strong>parâmetros</strong> (obrigatórios e opcionais) e o <strong>corpo</strong> esperado;</li>
<li>a <strong>autenticação</strong>: como provar quem você é (geralmente uma <strong>chave de API</strong> num cabeçalho);</li>
<li>exemplos de <strong>resposta</strong> e os <strong>status de erro</strong> possíveis;</li>
<li>os <strong>limites de uso</strong> (rate limit), como "100 requisições por minuto". Passou disso, a API responde <code>429 Too Many Requests</code>.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Documentação', codigo: `GET /previsao
Retorna a previsão do tempo de uma cidade.

Parâmetros (query string):
  cidade   (obrigatório)  nome da cidade. Ex.: "Recife"
  dias     (opcional)     1 a 7. Padrão: 1

Cabeçalho obrigatório:
  X-Api-Key: sua chave

Resposta 200:
  { "cidade": "Recife", "dias": [ { "data": "2027-01-10", "max": 31, "min": 25 } ] }

Erros: 400 (cidade ausente), 401 (chave inválida), 404 (cidade não encontrada)` },
        { tipo: 'check', pergunta: "Pela documentação acima, o que acontece se você chamar GET /previsao sem o parâmetro cidade?", opcoes: ["Retorna a previsão de todas as cidades", "Retorna erro 500", "Retorna erro 400"], correta: 2, explicacao: "A doc diz que cidade é obrigatório e que sua ausência gera 400 (pedido mal formado, erro do cliente)." },
        { tipo: 'texto', html: `<p><strong>DevTools, aba Network (Rede).</strong> No navegador, aperte <strong>F12</strong> e abra a aba <strong>Network</strong>. Recarregue a página: aparece a lista de <strong>todas</strong> as requisições que ela fez (HTML, CSS, imagens, chamadas de API). Clicando numa delas, você vê:</p>
<ul>
<li>o método, a URL e o <strong>status</strong>;</li>
<li>os <strong>cabeçalhos</strong> da requisição e da resposta;</li>
<li>o <strong>corpo</strong> enviado (Payload) e a resposta recebida (Response/Preview);</li>
<li>quanto tempo levou (Timing).</li>
</ul>
<p>É a ferramenta número 1 para descobrir por que uma tela não está mostrando os dados.</p>` },
        { tipo: 'texto', html: `<p><strong>Postman e Insomnia</strong> são programas com interface gráfica para <strong>testar APIs</strong> sem escrever código: você escolhe o método, digita a URL, adiciona cabeçalhos e corpo, clica em "Send" (enviar) e vê a resposta formatada. Dá para salvar coleções de requisições e compartilhar com a equipe.</p>
<p><strong>curl</strong> faz o mesmo pelo terminal e já vem instalado no Linux, no Mac e no Windows 10 ou mais novo:</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `# GET simples (o padrão do curl é GET)
curl "https://api.clima.com/v1/previsao?cidade=Recife&dias=3" -H "X-Api-Key: minha-chave"

# -i mostra também o status e os cabeçalhos da resposta
curl -i https://api.loja.com/produtos/42

# POST com corpo JSON
curl -X POST https://api.loja.com/produtos \\
  -H "Content-Type: application/json" \\
  -d '{"nome": "Mouse", "preco": 89.9}'` },
        { tipo: 'dica', html: `Opções do curl para lembrar: <code>-X</code> escolhe o método, <code>-H</code> adiciona um cabeçalho (header), <code>-d</code> envia dados no corpo (data) e <code>-i</code> inclui os cabeçalhos da resposta. No Network do DevTools, clicando com o botão direito numa requisição, existe a opção "Copy as cURL" (copiar como curl).` },
        { tipo: 'atencao', html: `No Windows, o PowerShell antigo tem um apelido chamado <code>curl</code> que na verdade chama outro comando, com outras opções. Se as opções acima derem erro, digite <code>curl.exe</code> no lugar de <code>curl</code>. E lembre: não cole sua chave de API em prints, fóruns ou repositórios.` },
        { tipo: 'check', pergunta: "Na aba Network do DevTools, uma chamada aparece em vermelho com status 404. O que isso indica?", opcoes: ["O endereço (recurso) pedido não foi encontrado", "O servidor quebrou", "A internet caiu"], correta: 0, explicacao: "404 é \"não encontrado\": o servidor respondeu, mas não existe nada naquela URL. Muitas vezes é um erro de digitação no endereço." },
        { tipo: 'trabalho', html: `Um roteiro clássico de investigação de bug: abrir o DevTools na aba Network, reproduzir o problema, achar a requisição com status de erro, copiar como curl e reproduzir no terminal ou no Postman. Se a API erra até no Postman, o bug está no back-end; se lá funciona, o problema provavelmente está no front-end.` }
      ]
    }
  ],
  questoes: [
    { pergunta: "No modelo cliente-servidor, qual é o papel do cliente?", opcoes: ["Responder às requisições", "Traduzir domínios em IPs", "Fazer as requisições (pedidos)", "Criptografar a conexão"], correta: 2, explicacao: "O cliente pede e o servidor responde. Traduzir domínios é papel do DNS; criptografia é do TLS/HTTPS.", dificuldade: 1 },
    { pergunta: "O que é um endereço IP?", opcoes: ["Um número que identifica um dispositivo na rede", "A senha do Wi-Fi", "O nome de um site", "Um tipo de cabo de rede"], correta: 0, explicacao: "O IP é o \"endereço\" de cada dispositivo. O nome do site é o domínio, que o DNS converte em IP.", dificuldade: 1 },
    { pergunta: "O que faz o DNS?", opcoes: ["Define a porta do servidor", "Criptografa as senhas", "Armazena as páginas dos sites", "Converte nomes de domínio em endereços IP"], correta: 3, explicacao: "O DNS é a agenda da internet: nome para IP. Ele não guarda páginas nem cuida de criptografia ou portas.", dificuldade: 1 },
    { pergunta: "Qual porta é a padrão do HTTPS?", opcoes: ["80", "443", "22", "3000"], correta: 1, explicacao: "443 é a porta padrão do HTTPS. 80 é do HTTP, 22 do SSH e 3000 é comum em servidores de desenvolvimento.", dificuldade: 1 },
    { pergunta: "Qual método HTTP é usado para LER dados, sem alterar nada?", opcoes: ["GET", "POST", "PUT", "DELETE"], correta: 0, explicacao: "GET busca dados. POST cria, PUT atualiza e DELETE apaga.", dificuldade: 1 },
    { pergunta: "O que significa o status 404?", opcoes: ["Sucesso", "Erro interno do servidor", "Acesso proibido", "Recurso não encontrado"], correta: 3, explicacao: "404 Not Found: o servidor respondeu, mas o recurso não existe. Sucesso é 200, erro interno é 500 e proibido é 403.", dificuldade: 1 },
    { pergunta: "O que o \"S\" de HTTPS acrescenta?", opcoes: ["Velocidade", "Suporte a imagens", "Segurança: a comunicação é criptografada", "Servidor extra"], correta: 2, explicacao: "HTTPS = HTTP Seguro, com criptografia (TLS). Não tem relação com velocidade, imagens ou servidores extras.", dificuldade: 1 },
    { pergunta: "Qual destes textos é JSON válido?", opcoes: ["{'nome': 'Ana'}", "{\"nome\": \"Ana\", \"idade\": 30}", "{nome: \"Ana\"}", "{\"nome\": \"Ana\",}"], correta: 1, explicacao: "JSON exige aspas duplas em chaves e textos e não aceita vírgula no final. Só a opção com aspas duplas e sem vírgula sobrando segue as regras.", dificuldade: 1 },
    { pergunta: "Qual a principal diferença entre TCP e UDP?", opcoes: ["UDP é usado para páginas web e TCP para jogos", "UDP é mais seguro que TCP", "TCP só funciona em redes locais", "TCP garante entrega e ordem dos pacotes; UDP é mais rápido mas não garante"], correta: 3, explicacao: "TCP confere e reenvia pacotes; UDP manda sem conferir, ganhando velocidade. Por isso páginas usam TCP e jogos e chamadas de vídeo costumam usar UDP. Nenhum dos dois é, por si, \"mais seguro\".", dificuldade: 2 },
    { pergunta: "Um POST que cria um novo usuário com sucesso deve, idealmente, responder com qual status?", opcoes: ["201", "200", "301", "404"], correta: 0, explicacao: "201 Created indica que um recurso foi criado. 200 é sucesso genérico, 301 é redirecionamento permanente e 404 é não encontrado.", dificuldade: 2 },
    { pergunta: "Qual a diferença entre 401 e 403?", opcoes: ["Não há diferença", "401: não identificado (falta autenticação); 403: identificado, mas sem permissão", "401: erro do servidor; 403: erro do cliente", "401: página não existe; 403: página mudou de endereço"], correta: 1, explicacao: "Os dois são erros do cliente. 401 pede que você se identifique; 403 diz que, mesmo identificado, você não tem acesso. Página inexistente é 404 e mudança de endereço é 301.", dificuldade: 2 },
    { pergunta: "Para que serve o cabeçalho Content-Type?", opcoes: ["Escolher o método HTTP", "Informar a senha do usuário", "Informar o tipo do conteúdo enviado, como application/json", "Definir a porta da conexão"], correta: 2, explicacao: "Content-Type diz o formato do corpo. A credencial vai no Authorization; método e porta não são definidos por esse cabeçalho.", dificuldade: 2 },
    { pergunta: "Seguindo o estilo REST, qual requisição apaga o pedido 15?", opcoes: ["GET /pedidos/15/apagar", "DELETE /pedidos/15", "POST /apagarPedido?id=15", "PUT /pedidos/apagar/15"], correta: 1, explicacao: "Em REST o método diz a ação e a URL identifica o recurso, sem verbos. Usar GET para apagar é especialmente perigoso.", dificuldade: 2 },
    { pergunta: "Qual o valor impresso? <pre>const dados = JSON.parse('{\"itens\": [10, 20, 30]}');\nconsole.log(dados.itens[1]);</pre>", opcoes: ["10", "undefined", "30", "20"], correta: 3, explicacao: "JSON.parse transforma o texto num objeto. itens é uma lista e o índice 1 é o segundo elemento: 20 (a contagem começa em 0).", dificuldade: 2 },
    { pergunta: "Na URL <code>/busca?termo=mouse&amp;pagina=3</code>, o que é a parte depois do ponto de interrogação?", opcoes: ["A query string, com parâmetros chave=valor", "A porta", "O domínio", "O cabeçalho da requisição"], correta: 0, explicacao: "A query string passa parâmetros (termo e pagina) separados por &. Domínio e porta vêm antes do caminho, e cabeçalhos não fazem parte da URL.", dificuldade: 2 },
    { pergunta: "Qual ferramenta do navegador mostra todas as requisições feitas por uma página, com status e cabeçalhos?", opcoes: ["A barra de favoritos", "O histórico de navegação", "A aba Network do DevTools", "O gerenciador de downloads"], correta: 2, explicacao: "A aba Network (Rede) do DevTools (F12) lista cada requisição com método, status, cabeçalhos, corpo e tempo.", dificuldade: 2 },
    { pergunta: "Ao rodar seu projeto, aparece o erro EADDRINUSE na porta 3000. O que significa?", opcoes: ["Já existe outro programa usando a porta 3000", "O DNS não encontrou o domínio", "O servidor retornou 500", "Falta o cabeçalho Content-Type"], correta: 0, explicacao: "EADDRINUSE = endereço em uso: a porta está ocupada. Solução: encerrar o outro programa ou usar outra porta. Não tem relação com DNS, status ou cabeçalhos.", dificuldade: 3 },
    { pergunta: "O que faz este comando? <pre>curl -X PUT https://api.loja.com/produtos/8 -H \"Content-Type: application/json\" -d '{\"preco\": 50}'</pre>", opcoes: ["Busca o produto 8", "Cria um produto novo com id 8", "Envia uma atualização do produto 8 com o corpo JSON informado", "Apaga o produto 8"], correta: 2, explicacao: "-X PUT define o método de atualização, -H informa que o corpo é JSON e -d envia os dados. Buscar seria GET, criar seria POST e apagar, DELETE.", dificuldade: 3 },
    { pergunta: "Um site usa HTTPS e mostra o cadeado. O que isso garante?", opcoes: ["Que o site é honesto e não é golpe", "Que seus dados nunca serão vazados pelo dono do site", "Que o site nunca sai do ar", "Que a comunicação entre você e aquele domínio é criptografada"], correta: 3, explicacao: "O HTTPS protege a conversa no caminho e confirma o domínio, mas golpistas também usam HTTPS. Ele não garante disponibilidade nem o que o dono do site faz com seus dados.", dificuldade: 3 },
    { pergunta: "A tela de produtos não mostra nada. No DevTools, a chamada GET /api/produtos retorna 200 com a lista correta. Onde está o problema, mais provavelmente?", opcoes: ["No servidor, que está quebrado", "No front-end, que não está exibindo os dados recebidos", "No DNS", "Na porta 443"], correta: 1, explicacao: "O servidor respondeu com sucesso e com os dados certos, então rede, DNS e back-end funcionaram. O problema está em como a tela trata a resposta.", dificuldade: 3 }
  ],
  desafios: [
    {
      id: 'redes-http-d1',
      titulo: 'Classificando status HTTP',
      enunciado: `<p>Escreva a função <code>categoriaStatus(codigo)</code> que recebe um código de status HTTP (número) e retorna a categoria como texto:</p>
<ul>
<li>200 a 299: <code>"sucesso"</code></li>
<li>300 a 399: <code>"redirecionamento"</code></li>
<li>400 a 499: <code>"erro do cliente"</code></li>
<li>500 a 599: <code>"erro do servidor"</code></li>
<li>qualquer outro número: <code>"desconhecido"</code></li>
</ul>
<p>Exemplo: <code>categoriaStatus(404)</code> retorna <code>"erro do cliente"</code>.</p>`,
      codigoInicial: 'function categoriaStatus(codigo) {\n  // seu código aqui\n}',
      nomeFuncao: 'categoriaStatus',
      testes: [
        { entrada: [200], esperado: 'sucesso' },
        { entrada: [201], esperado: 'sucesso' },
        { entrada: [301], esperado: 'redirecionamento' },
        { entrada: [404], esperado: 'erro do cliente' },
        { entrada: [500], esperado: 'erro do servidor' },
        { entrada: [700], esperado: 'desconhecido' }
      ],
      dica: 'Use if / else if comparando faixas: if (codigo >= 200 && codigo <= 299). Outra ideia: Math.floor(codigo / 100) dá o primeiro dígito.',
      solucao: 'function categoriaStatus(codigo) {\n  if (codigo >= 200 && codigo <= 299) return "sucesso";\n  if (codigo >= 300 && codigo <= 399) return "redirecionamento";\n  if (codigo >= 400 && codigo <= 499) return "erro do cliente";\n  if (codigo >= 500 && codigo <= 599) return "erro do servidor";\n  return "desconhecido";\n}'
    },
    {
      id: 'redes-http-d2',
      titulo: 'Lendo a query string',
      enunciado: `<p>Escreva a função <code>lerQueryString(url)</code> que recebe uma URL e retorna um <strong>objeto</strong> com os parâmetros da query string (a parte depois do <code>?</code>).</p>
<p>Exemplo: <code>lerQueryString("/produtos?categoria=teclados&amp;pagina=2")</code> retorna <code>{ categoria: "teclados", pagina: "2" }</code>.</p>
<ul>
<li>Os valores ficam sempre como <strong>texto</strong>.</li>
<li>Se não houver <code>?</code>, ou não houver nada depois dele, retorne um objeto vazio <code>{}</code>.</li>
<li>Um parâmetro sem <code>=</code> (como <code>?promo</code>) recebe o valor <code>""</code> (texto vazio).</li>
</ul>`,
      codigoInicial: 'function lerQueryString(url) {\n  const resultado = {};\n  // seu código aqui\n  return resultado;\n}',
      nomeFuncao: 'lerQueryString',
      testes: [
        { entrada: ['/produtos?categoria=teclados&pagina=2'], esperado: { categoria: 'teclados', pagina: '2' } },
        { entrada: ['https://api.clima.com/v1/previsao?cidade=Recife&dias=3'], esperado: { cidade: 'Recife', dias: '3' } },
        { entrada: ['/inicio'], esperado: {} },
        { entrada: ['/busca?'], esperado: {} },
        { entrada: ['/busca?termo=mouse&promo'], esperado: { termo: 'mouse', promo: '' } }
      ],
      dica: 'Use url.indexOf("?") para achar onde começa a query (se der -1, não tem). Pegue o resto com slice, quebre por "&" com split e depois quebre cada pedaço por "=". Ignore pedaços vazios.',
      solucao: 'function lerQueryString(url) {\n  const resultado = {};\n  const pos = url.indexOf("?");\n  if (pos === -1) return resultado;\n  const query = url.slice(pos + 1);\n  for (const par of query.split("&")) {\n    if (par === "") continue;\n    const igual = par.indexOf("=");\n    if (igual === -1) {\n      resultado[par] = "";\n    } else {\n      resultado[par.slice(0, igual)] = par.slice(igual + 1);\n    }\n  }\n  return resultado;\n}'
    }
  ],
  flashcards: [
    { frente: 'Cliente-servidor', verso: 'Modelo em que o cliente (navegador, app) faz pedidos e o servidor responde.' },
    { frente: 'Endereço IP', verso: 'Número que identifica um dispositivo na rede. 127.0.0.1 (localhost) é o próprio computador.' },
    { frente: 'DNS', verso: 'A "agenda" da internet: traduz domínios (google.com) em endereços IP.' },
    { frente: 'Porta', verso: 'Número que identifica o serviço dentro de uma máquina. 80 = HTTP, 443 = HTTPS, 22 = SSH.' },
    { frente: 'TCP x UDP', verso: 'TCP: confiável, confere e ordena pacotes (web, e-mail). UDP: rápido, sem garantia (jogos, vídeo ao vivo).' },
    { frente: 'Métodos HTTP', verso: 'GET lê, POST cria, PUT atualiza (substitui), PATCH atualiza parte, DELETE apaga.' },
    { frente: 'Status 2xx, 3xx', verso: '200 OK, 201 Created (criado). 301 Moved Permanently (redirecionamento permanente).' },
    { frente: 'Status 4xx', verso: 'Erro do cliente. 400 pedido inválido, 401 não autenticado, 403 sem permissão, 404 não encontrado.' },
    { frente: 'Status 5xx', verso: 'Erro do servidor. 500 Internal Server Error: o servidor falhou ao processar.' },
    { frente: 'JSON', verso: 'Formato de texto para dados: objetos {}, listas [], aspas duplas em chaves e textos. JSON.parse e JSON.stringify.' },
    { frente: 'API REST', verso: 'API organizada por recursos em URLs com substantivos (/produtos/42), e a ação dada pelo método HTTP.' },
    { frente: 'Ferramentas para APIs', verso: 'DevTools aba Network (ver requisições), Postman/Insomnia (testar com interface), curl (testar no terminal).' }
  ]
});
