registrarDisciplina({
  id: 'terminal',
  nome: 'Terminal e Ferramentas do Dev',
  semestre: 2,
  icone: '💻',
  resumo: 'Perca o medo da tela preta: navegue por pastas, manipule arquivos, instale ferramentas, configure seu editor e aprenda a pesquisar erros como um profissional.',
  aulas: [
    {
      id: 'terminal-1',
      titulo: 'O que é o terminal e como navegar',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>No dia a dia você usa o computador clicando em ícones e janelas: isso é a <strong>interface gráfica</strong>. Mas existe outra forma de mandar no computador: <strong>digitando comandos</strong>. É o que se chama de <strong>linha de comando</strong>.</p>
<p>Por que um dev usaria isso? Porque é <strong>mais rápido</strong>, dá para <strong>automatizar</strong> (repetir comandos sem clicar mil vezes) e muitas ferramentas de programação (Git, Node, servidores) <strong>só existem</strong> assim. Servidores na nuvem, inclusive, quase nunca têm tela gráfica.</p>` },
        { tipo: 'texto', html: `<p>Três palavras que se confundem:</p>
<ul>
<li><strong>Terminal</strong>: a <em>janela</em> onde você digita e vê as respostas.</li>
<li><strong>Shell</strong> ("concha"): o <em>programa</em> que lê o que você digitou e executa. Exemplos: <strong>Bash</strong> e <strong>Zsh</strong> (Linux e Mac), <strong>PowerShell</strong> e <strong>CMD</strong> (Windows).</li>
<li><strong>Prompt</strong>: o texto que aparece antes do cursor, indicando que o shell está esperando um comando. Algo como <code>ana@notebook:~/projetos$</code>. Geralmente mostra a pasta em que você está.</li>
</ul>
<p>Analogia: o terminal é o telefone, o shell é o atendente do outro lado e o prompt é o "Pois não?" dele.</p>` },
        { tipo: 'texto', html: `<p>No terminal você está sempre "dentro" de uma pasta, chamada <strong>diretório de trabalho atual</strong>. Os comandos de navegação:</p>
<ul>
<li><code>pwd</code> ("print working directory", mostrar diretório atual): diz em que pasta você está.</li>
<li><code>ls</code> ("list", listar): mostra o que tem na pasta. No CMD do Windows o equivalente é <code>dir</code> (no PowerShell, <code>ls</code> também funciona).</li>
<li><code>cd nome</code> ("change directory", mudar de diretório): entra numa pasta.</li>
<li><code>cd ..</code>: volta uma pasta (vai para a pasta "mãe").</li>
<li><code>cd ~</code>: vai para a sua pasta de usuário (o <code>~</code> é um atalho para ela).</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `$ pwd
/home/ana

$ ls
Documentos  Downloads  projetos

$ cd projetos
$ pwd
/home/ana/projetos

$ cd ..
$ pwd
/home/ana` },
        { tipo: 'dica', html: `O <code>$</code> no começo da linha representa o prompt: <strong>não digite ele</strong>. E use a tecla <strong>Tab</strong>: digite o começo do nome de uma pasta e aperte Tab que o terminal completa sozinho. A <strong>seta para cima</strong> traz de volta os comandos anteriores.` },
        { tipo: 'check', pergunta: "Qual comando mostra em qual pasta você está agora?", opcoes: ["pwd", "ls", "cd .."], correta: 0, explicacao: "pwd mostra o diretório atual. ls lista o conteúdo da pasta, e cd .. sobe uma pasta." },
        { tipo: 'texto', html: `<p><strong>Caminhos</strong> são o "endereço" de um arquivo ou pasta. Há dois tipos:</p>
<ul>
<li><strong>Absoluto</strong>: começa da raiz do sistema, o endereço completo. No Linux/Mac começa com <code>/</code> (ex.: <code>/home/ana/projetos/site</code>); no Windows, com a letra do disco (ex.: <code>C:\\Users\\Ana\\projetos</code>). Funciona de qualquer lugar.</li>
<li><strong>Relativo</strong>: parte de onde você está agora. <code>projetos/site</code> significa "a pasta site dentro da pasta projetos que está aqui".</li>
</ul>
<p>Dois atalhos especiais em caminhos relativos: <code>.</code> é a <strong>pasta atual</strong> e <code>..</code> é a <strong>pasta mãe</strong> (um nível acima).</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `# Estou em /home/ana/projetos/site
cd ../blog          # sobe para /home/ana/projetos e entra em blog
                    # resultado: /home/ana/projetos/blog
cd /home/ana        # caminho absoluto: vai direto, de onde estiver
cd ./fotos          # o mesmo que "cd fotos"` },
        { tipo: 'check', pergunta: "Você está em /home/ana/projetos/site e digita cd ../../Downloads. Onde vai parar?", opcoes: ["/home/ana/projetos/Downloads", "/home/Downloads", "/home/ana/Downloads"], correta: 2, explicacao: "O primeiro .. sobe para /home/ana/projetos, o segundo sobe para /home/ana, e então entra em Downloads." },
        { tipo: 'atencao', html: `Nomes de pasta com <strong>espaço</strong> confundem o terminal: <code>cd Área de Trabalho</code> é lido como três coisas separadas. Coloque entre aspas: <code>cd "Área de Trabalho"</code>. Por isso devs preferem nomes sem espaço e sem acento, como <code>meu-projeto</code>. E atenção: no Linux e no Mac, <code>Projetos</code> e <code>projetos</code> são pastas <strong>diferentes</strong> (maiúsculas importam).` },
        { tipo: 'trabalho', html: `Quando você entrar numa empresa, vai acessar servidores remotos pelo comando <code>ssh</code> ("shell seguro"), que abre um terminal num computador a quilômetros de distância. Lá não existe mouse: saber navegar com <code>cd</code>, <code>ls</code> e <code>pwd</code> é o mínimo para investigar um problema em produção (o sistema real, usado pelos clientes).` }
      ]
    },
    {
      id: 'terminal-2',
      titulo: 'Criar, copiar, mover e apagar arquivos',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Agora vamos <strong>mexer</strong> nos arquivos. Os comandos abaixo são do Bash (Linux, Mac e o "Git Bash" do Windows); muitos também funcionam no PowerShell.</p>
<ul>
<li><code>mkdir nome</code> ("make directory"): cria uma pasta.</li>
<li><code>touch arquivo.txt</code>: cria um arquivo vazio (se ele já existir, só atualiza a data de modificação).</li>
<li><code>cp origem destino</code> ("copy"): copia um arquivo. Para copiar uma pasta inteira: <code>cp -r</code> (o <code>-r</code> é de "recursivo": inclui tudo o que estiver dentro).</li>
<li><code>mv origem destino</code> ("move"): move <strong>ou renomeia</strong> um arquivo.</li>
<li><code>rm arquivo</code> ("remove"): apaga um arquivo. <code>rm -r pasta</code> apaga a pasta com tudo dentro.</li>
<li><code>cat arquivo</code>: mostra o conteúdo de um arquivo de texto na tela.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `mkdir meu-site                 # cria a pasta
cd meu-site
touch index.html estilo.css    # cria dois arquivos vazios
mkdir imagens
cp index.html sobre.html       # copia: agora existem os dois
mv sobre.html contato.html     # renomeia sobre.html para contato.html
mv contato.html imagens/       # move para dentro da pasta imagens (só para testar)
rm imagens/contato.html        # apaga
ls` },
        { tipo: 'texto', html: `<p>Repare que os comandos seguem um padrão: <strong>comando</strong>, depois <strong>opções</strong> (começam com <code>-</code>, como <code>-r</code>) e depois <strong>argumentos</strong> (os arquivos ou pastas sobre os quais o comando age).</p>` },
        { tipo: 'check', pergunta: "Qual comando renomeia relatorio.txt para relatorio-final.txt?", opcoes: ["cp relatorio.txt relatorio-final.txt", "mv relatorio.txt relatorio-final.txt", "rename-file relatorio.txt"], correta: 1, explicacao: "mv move ou renomeia. O cp faria uma cópia, deixando os dois arquivos existindo." },
        { tipo: 'atencao', html: `<strong>O terminal não tem lixeira!</strong> O <code>rm</code> apaga de verdade, sem perguntar. E o famoso <code>rm -rf</code> (<code>-r</code> recursivo + <code>-f</code> "force", forçar sem confirmar) apaga uma pasta inteira sem nenhum aviso. Um <code>rm -rf</code> com o caminho errado (por exemplo, com um espaço sobrando ou na pasta errada) já destruiu projetos e até servidores inteiros. Antes de apertar Enter: rode <code>pwd</code> e leia o comando duas vezes.` },
        { tipo: 'dica', html: `Quer ver se o caminho está certo antes de apagar? Rode <code>ls</code> com o mesmo caminho primeiro. Se listar exatamente o que você quer apagar, aí sim troque <code>ls</code> por <code>rm</code>. Outra opção é <code>rm -i</code>, que pergunta antes de apagar cada arquivo.` },
        { tipo: 'texto', html: `<p>Uma tabelinha para comparar Bash e o CMD antigo do Windows:</p>
<table>
<tr><th>Ação</th><th>Bash / PowerShell</th><th>CMD</th></tr>
<tr><td>Listar</td><td><code>ls</code></td><td><code>dir</code></td></tr>
<tr><td>Copiar</td><td><code>cp</code></td><td><code>copy</code></td></tr>
<tr><td>Mover</td><td><code>mv</code></td><td><code>move</code></td></tr>
<tr><td>Apagar arquivo</td><td><code>rm</code></td><td><code>del</code></td></tr>
<tr><td>Limpar a tela</td><td><code>clear</code></td><td><code>cls</code></td></tr>
</table>` },
        { tipo: 'texto', html: `<p>Por fim, todo comando tem um manual. No Linux/Mac, <code>man ls</code> mostra o manual do <code>ls</code> (aperte <code>q</code> para sair). Muitos comandos também aceitam <code>--help</code>: <code>git --help</code>, <code>node --help</code>.</p>` },
        { tipo: 'check', pergunta: "Por que o rm -rf exige tanto cuidado?", opcoes: ["Porque deixa o computador lento", "Porque só funciona no Windows", "Porque apaga pastas inteiras sem confirmação e sem lixeira"], correta: 2, explicacao: "-r apaga tudo dentro da pasta e -f força sem perguntar. Não há lixeira para recuperar." },
        { tipo: 'trabalho', html: `Devs criam <strong>scripts</strong>: arquivos com uma sequência de comandos de terminal que rodam de uma vez. Por exemplo, um script que cria as pastas de um projeto novo, instala dependências e roda os testes. Tudo o que você aprendeu nesta aula vira peça de automação no trabalho.` }
      ]
    },
    {
      id: 'terminal-3',
      titulo: 'Editor de código, Node, npm e variáveis de ambiente',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Código é texto puro, mas ninguém programa no Bloco de Notas. Usamos um <strong>editor de código</strong>, que colore o código, aponta erros, completa palavras e integra com terminal e Git. O mais usado hoje é o <strong>VS Code</strong> (Visual Studio Code), gratuito.</p>
<p>Uma <strong>IDE</strong> (Ambiente de Desenvolvimento Integrado) é um editor "turbinado", com ainda mais ferramentas prontas, como o IntelliJ para Java. O VS Code fica no meio do caminho: é leve, mas vira quase uma IDE com <strong>extensões</strong> (complementos que você instala).</p>` },
        { tipo: 'texto', html: `<p>Extensões úteis para começar:</p>
<ul>
<li><strong>Prettier</strong>: formata o código automaticamente (espaços, aspas, quebras de linha).</li>
<li><strong>ESLint</strong>: aponta erros e más práticas em JavaScript.</li>
<li><strong>Live Server</strong>: abre sua página HTML e recarrega sozinha a cada vez que você salva.</li>
<li>Pacote de idioma <strong>Português</strong>, se preferir os menus traduzidos.</li>
</ul>
<p>Atalhos que valem ouro (no Mac, troque Ctrl por Cmd):</p>
<table>
<tr><th>Atalho</th><th>O que faz</th></tr>
<tr><td><code>Ctrl + P</code></td><td>Abrir arquivo pelo nome</td></tr>
<tr><td><code>Ctrl + Shift + P</code></td><td>Paleta de comandos (acha qualquer função do editor)</td></tr>
<tr><td><code>Ctrl + &#96;</code></td><td>Abrir o terminal integrado</td></tr>
<tr><td><code>Ctrl + /</code></td><td>Comentar ou descomentar a linha</td></tr>
<tr><td><code>Ctrl + D</code></td><td>Selecionar a próxima ocorrência da palavra (edita várias de uma vez)</td></tr>
<tr><td><code>Alt + ↑ / ↓</code></td><td>Mover a linha para cima ou para baixo</td></tr>
</table>` },
        { tipo: 'dica', html: `No terminal, dentro da pasta do projeto, digite <code>code .</code> para abrir a pasta inteira no VS Code. Lembra? O <code>.</code> é a pasta atual.` },
        { tipo: 'texto', html: `<p><strong>Node.js</strong> é um programa que permite rodar JavaScript <strong>fora do navegador</strong>, direto no computador ou num servidor. Com ele, JavaScript serve para criar back-end (a parte do sistema que roda no servidor), ferramentas e scripts.</p>
<p>Junto com o Node vem o <strong>npm</strong> (Node Package Manager, "gerenciador de pacotes do Node"). Um <strong>pacote</strong> (ou biblioteca) é código pronto, escrito por outras pessoas, que você reaproveita. O npm é como uma "loja de aplicativos" de código.</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `node --version          # confere se o Node está instalado (ex.: v22.11.0)
npm --version

node app.js             # executa o arquivo JavaScript app.js

npm init -y             # cria o package.json, a "ficha" do projeto
npm install express     # baixa a biblioteca express para a pasta node_modules
npm install             # baixa TODAS as dependências listadas no package.json
npm run dev             # roda um script definido no package.json` },
        { tipo: 'texto', html: `<p>O <code>package.json</code> lista as <strong>dependências</strong> (pacotes de que o projeto precisa). Por isso a pasta <code>node_modules</code> não vai para o Git: qualquer pessoa recria ela rodando <code>npm install</code>.</p>` },
        { tipo: 'check', pergunta: "Você clonou um projeto Node e ele não roda: \"Cannot find module express\". O que provavelmente falta?", opcoes: ["Rodar npm install para baixar as dependências", "Reinstalar o sistema operacional", "Apagar o package.json"], correta: 0, explicacao: "A pasta node_modules não vem no repositório. O npm install lê o package.json e baixa tudo o que falta." },
        { tipo: 'texto', html: `<p><strong>Variáveis de ambiente</strong> são valores configurados <em>fora</em> do código, no "ambiente" onde o programa roda. Servem para duas coisas principais:</p>
<ul>
<li>Guardar <strong>segredos</strong> (senhas, chaves de API) sem escrevê-los no código.</li>
<li>Mudar a configuração entre <strong>ambientes</strong>: no seu computador o programa usa um banco de testes; no servidor de produção, o banco real. O código é o mesmo, só a variável muda.</li>
</ul>
<p>Uma variável de ambiente famosa é a <code>PATH</code>: a lista de pastas onde o shell procura os programas quando você digita um comando. Se aparecer "comando não encontrado" logo depois de instalar algo, geralmente o programa não está no PATH (fechar e abrir o terminal costuma resolver).</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `# Arquivo .env (na raiz do projeto, listado no .gitignore!)
PORTA=3000
CHAVE_API=sk_teste_abc123

# No Bash, ver o valor de uma variável:
echo $PATH

# No PowerShell:
echo $env:PATH` },
        { tipo: 'atencao', html: `O arquivo <code>.env</code> guarda segredos e <strong>nunca</strong> deve ir para o Git. Coloque <code>.env</code> no <code>.gitignore</code> antes do primeiro commit. Para ajudar os colegas, é comum ter um <code>.env.example</code> com os nomes das variáveis, mas sem os valores reais.` },
        { tipo: 'check', pergunta: "Por que usar variáveis de ambiente para guardar a senha do banco de dados?", opcoes: ["Para o programa rodar mais rápido", "Para não deixar a senha escrita no código e poder usar valores diferentes em cada ambiente", "Porque o JavaScript não aceita senhas no código"], correta: 1, explicacao: "Segredos no código acabam no Git e ficam expostos. Com variáveis de ambiente, cada ambiente (seu computador, produção) tem seu valor, sem mudar o código." },
        { tipo: 'trabalho', html: `No primeiro dia num emprego, o <code>README</code> do projeto geralmente diz: "instale o Node versão X, clone o repositório, copie o .env.example para .env, rode npm install e npm run dev". Saber executar esses passos sozinho, sem travar, já te coloca à frente de muita gente.` }
      ]
    },
    {
      id: 'terminal-4',
      titulo: 'Pesquisar erros, ler documentação e usar IA com senso crítico',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Um segredo: devs experientes <strong>não sabem tudo de cabeça</strong>. O que eles têm é uma habilidade enorme de <strong>encontrar respostas</strong>. Isso se treina.</p>
<p>O primeiro passo é <strong>ler a mensagem de erro</strong> com calma. Ela parece assustadora, mas quase sempre diz <em>o que</em> deu errado e <em>onde</em> (arquivo e número da linha).</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `$ node app.js
/home/ana/projeto/app.js:7
  console.log(usuario.nome);
                      ^
TypeError: Cannot read properties of undefined (reading 'nome')
    at Object.<anonymous> (/home/ana/projeto/app.js:7:23)` },
        { tipo: 'texto', html: `<p>Lendo esse erro:</p>
<ul>
<li><strong>Onde</strong>: arquivo <code>app.js</code>, linha 7, coluna 23.</li>
<li><strong>Tipo</strong>: <code>TypeError</code> (erro de tipo).</li>
<li><strong>Mensagem</strong>: "não foi possível ler a propriedade 'nome' de undefined". Ou seja, a variável <code>usuario</code> está vazia (<code>undefined</code>, "indefinido") naquele momento.</li>
</ul>
<p>Ler a mensagem resolveu metade do problema antes mesmo de pesquisar.</p>` },
        { tipo: 'texto', html: `<p><strong>Como pesquisar bem:</strong></p>
<ol>
<li>Copie a <strong>parte genérica</strong> da mensagem de erro, sem os nomes que são só seus (caminhos, nomes de variáveis): <code>TypeError: Cannot read properties of undefined</code>.</li>
<li>Acrescente a tecnologia: <code>node</code>, <code>react</code>, <code>git</code>...</li>
<li>Pesquise em <strong>inglês</strong>: há muito mais respostas (as mensagens de erro já costumam estar em inglês).</li>
<li>Prefira fontes confiáveis: a <strong>documentação oficial</strong>, o <strong>Stack Overflow</strong> (site de perguntas e respostas de programação; veja a data e os votos da resposta) e as <em>issues</em> (relatos de problemas) do projeto no GitHub.</li>
</ol>` },
        { tipo: 'check', pergunta: "Qual a melhor busca para o erro \"Cannot find module 'express'\" ao rodar node /home/ana/loja/app.js?", opcoes: ["\"erro no meu projeto loja da ana\"", "\"node Cannot find module express\"", "\"/home/ana/loja/app.js não funciona\""], correta: 1, explicacao: "Combine a tecnologia com a parte genérica da mensagem. Caminhos e nomes do seu computador só atrapalham a busca." },
        { tipo: 'texto', html: `<p><strong>Documentação</strong> ("docs") é o manual oficial de uma ferramenta. Exemplos: o <strong>MDN</strong> (developer.mozilla.org), a referência de HTML, CSS e JavaScript, com versão em português; e o site oficial de cada biblioteca. Dicas para ler docs:</p>
<ul>
<li>Comece pelo "Getting Started" ("Primeiros passos") ou "Quick Start" ("Início rápido").</li>
<li>Procure os <strong>exemplos de código</strong> e rode-os antes de adaptar.</li>
<li>Confira a <strong>versão</strong>: a doc da versão 5 pode não valer para a versão 4 que seu projeto usa.</li>
</ul>` },
        { tipo: 'texto', html: `<p><strong>IA como assistente.</strong> Ferramentas de IA (assistentes de chat, IA dentro do editor) são ótimas para explicar um erro, sugerir um caminho ou mostrar um exemplo. Mas elas <strong>podem errar com total confiança</strong>: inventar uma função que não existe, usar uma versão antiga de uma biblioteca ou gerar código com falha de segurança.</p>
<p>Regras de senso crítico:</p>
<ul>
<li><strong>Entenda antes de colar.</strong> Se não consegue explicar o que o código faz, não use ainda: peça para a IA explicar linha por linha.</li>
<li><strong>Teste</strong> o que ela sugerir e confira na documentação oficial.</li>
<li><strong>Nunca</strong> cole senhas, chaves ou dados de clientes numa ferramenta de IA externa.</li>
<li>Na faculdade, use para <strong>aprender</strong> (pedir explicações, dicas), e não para pular o aprendizado: a prova e a entrevista de emprego não terão IA para você.</li>
</ul>` },
        { tipo: 'atencao', html: `Nunca rode um comando que você não entende só porque um site ou uma IA mandou, principalmente com <code>sudo</code> (executar como administrador) ou <code>rm -rf</code>. Leia o que cada parte faz antes. Golpistas espalham "soluções" que na verdade instalam programas maliciosos.` },
        { tipo: 'check', pergunta: "Uma IA sugeriu um código que usa uma função que você nunca viu. Qual a atitude correta?", opcoes: ["Conferir na documentação se a função existe, entender o código e testar", "Colar direto, IA não erra", "Desistir de usar a biblioteca"], correta: 0, explicacao: "IAs podem inventar funções ou usar versões antigas. Conferir na documentação e testar é o que separa o uso profissional do uso ingênuo." },
        { tipo: 'dica', html: `<strong>Técnica do pato de borracha</strong>: explique seu problema em voz alta, linha por linha, para um objeto qualquer (tradicionalmente, um patinho de borracha). Muitas vezes você mesmo percebe o erro no meio da explicação. Funciona de verdade!` },
        { tipo: 'trabalho', html: `Quando for pedir ajuda a um colega sênior, leve: <strong>o que você tentou fazer, o que esperava, o que aconteceu (a mensagem de erro completa) e o que já tentou</strong>. Perguntas assim são respondidas rápido e mostram profissionalismo. "Não funciona, me ajuda?" sem contexto custa o tempo dos dois.` }
      ]
    }
  ],
  questoes: [
    { pergunta: "O que é o shell?", opcoes: ["A janela onde se digita", "O texto que aparece antes do cursor", "O programa que interpreta e executa os comandos digitados", "Um tipo de editor de código"], correta: 2, explicacao: "O shell (Bash, Zsh, PowerShell) é o interpretador de comandos. A janela é o terminal e o texto antes do cursor é o prompt.", dificuldade: 1 },
    { pergunta: "Qual comando lista os arquivos e pastas do diretório atual no Bash?", opcoes: ["ls", "cd", "pwd", "mkdir"], correta: 0, explicacao: "ls lista o conteúdo. pwd mostra onde você está, cd muda de pasta e mkdir cria pastas.", dificuldade: 1 },
    { pergunta: "O que faz <code>cd ..</code>?", opcoes: ["Apaga a pasta atual", "Lista as pastas ocultas", "Vai para a raiz do disco", "Volta para a pasta mãe (um nível acima)"], correta: 3, explicacao: ".. representa a pasta mãe. Ir para a raiz seria cd /; nada é apagado.", dificuldade: 1 },
    { pergunta: "Qual comando cria uma pasta chamada projetos?", opcoes: ["touch projetos", "mkdir projetos", "cd projetos", "new projetos"], correta: 1, explicacao: "mkdir (make directory) cria pastas. touch cria arquivos, cd entra em pastas existentes, e new não é comando do shell.", dificuldade: 1 },
    { pergunta: "Para que serve o npm?", opcoes: ["Instalar e gerenciar pacotes (bibliotecas) de projetos JavaScript", "Editar código com cores", "Controlar versões do código", "Criar pastas no terminal"], correta: 0, explicacao: "npm é o gerenciador de pacotes do Node. Editor é o VS Code, controle de versão é o Git e pastas se criam com mkdir.", dificuldade: 1 },
    { pergunta: "O que o Node.js permite?", opcoes: ["Substituir o Git", "Criar páginas sem HTML", "Desenhar interfaces gráficas sem código", "Rodar JavaScript fora do navegador"], correta: 3, explicacao: "Node.js executa JavaScript no computador ou servidor, sem precisar de navegador. Não substitui HTML nem Git.", dificuldade: 1 },
    { pergunta: "Qual a forma correta de entrar numa pasta chamada Área de Trabalho?", opcoes: ["cd Área de Trabalho", "cd Área-de-Trabalho", "cd \"Área de Trabalho\"", "cd (Área de Trabalho)"], correta: 2, explicacao: "Sem aspas, os espaços separam o nome em três argumentos. As aspas mantêm o nome inteiro. Trocar por hífens procuraria outra pasta.", dificuldade: 1 },
    { pergunta: "Ao encontrar uma mensagem de erro, qual o PRIMEIRO passo recomendado?", opcoes: ["Apagar o projeto e começar de novo", "Ler a mensagem com calma: tipo do erro, arquivo e linha", "Reiniciar o computador", "Pedir para alguém resolver sem olhar"], correta: 1, explicacao: "A mensagem de erro geralmente diz o que aconteceu e onde. Ler com atenção resolve boa parte dos problemas.", dificuldade: 1 },
    { pergunta: "Qual a diferença entre caminho absoluto e relativo?", opcoes: ["Absoluto é mais rápido", "Não há diferença", "Relativo só funciona no Windows", "Absoluto começa da raiz do sistema; relativo parte da pasta atual"], correta: 3, explicacao: "O absoluto é o endereço completo (ex.: /home/ana/site) e funciona de qualquer lugar. O relativo depende de onde você está. Ambos existem em todos os sistemas e a velocidade é a mesma.", dificuldade: 2 },
    { pergunta: "Você está em /home/ana/projetos. Qual o caminho absoluto de <code>../Documentos/cv.pdf</code>?", opcoes: ["/home/ana/Documentos/cv.pdf", "/home/ana/projetos/Documentos/cv.pdf", "/home/Documentos/cv.pdf", "/Documentos/cv.pdf"], correta: 0, explicacao: "O .. sobe de /home/ana/projetos para /home/ana; depois entra em Documentos.", dificuldade: 2 },
    { pergunta: "O que faz <code>mv foto.png imagens/</code>?", opcoes: ["Copia foto.png para imagens", "Move foto.png para dentro da pasta imagens", "Apaga a pasta imagens", "Renomeia a pasta imagens para foto.png"], correta: 1, explicacao: "mv com uma pasta como destino move o arquivo para dentro dela. Copiar seria cp, e o arquivo original deixa de existir no lugar antigo.", dificuldade: 2 },
    { pergunta: "Por que a pasta node_modules não vai para o repositório Git?", opcoes: ["Porque o Git não aceita pastas", "Porque contém as senhas do projeto", "Porque é grande e pode ser recriada com npm install a partir do package.json", "Porque o npm apaga ela sozinho"], correta: 2, explicacao: "O package.json lista as dependências e npm install baixa tudo de novo. Senhas ficam no .env, não no node_modules.", dificuldade: 2 },
    { pergunta: "Para que servem as variáveis de ambiente?", opcoes: ["Deixar o código mais curto", "Guardar configurações e segredos fora do código, podendo variar por ambiente", "Substituir o banco de dados", "Acelerar o terminal"], correta: 1, explicacao: "Elas separam configuração (como senhas e endereços) do código, permitindo valores diferentes no seu computador e em produção.", dificuldade: 2 },
    { pergunta: "Você instalou uma ferramenta, mas o terminal diz \"comando não encontrado\". Qual a causa mais provável?", opcoes: ["O computador está sem internet", "O VS Code está fechado", "O nome do comando tem letra maiúscula errada no Windows", "A pasta do programa não está no PATH (ou o terminal foi aberto antes da instalação)"], correta: 3, explicacao: "O shell procura programas nas pastas listadas na variável PATH. Fechar e reabrir o terminal recarrega o PATH; se não resolver, é preciso adicioná-lo.", dificuldade: 2 },
    { pergunta: "No VS Code, qual atalho abre a paleta de comandos?", opcoes: ["Ctrl + Shift + P", "Ctrl + P", "Ctrl + D", "Ctrl + /"], correta: 0, explicacao: "Ctrl + Shift + P abre a paleta de comandos. Ctrl + P abre arquivos pelo nome, Ctrl + D seleciona a próxima ocorrência e Ctrl + / comenta a linha.", dificuldade: 2 },
    { pergunta: "Qual a melhor fonte para confirmar como uma função de JavaScript funciona?", opcoes: ["Um comentário aleatório numa rede social", "A primeira resposta de uma IA, sem conferir", "A documentação oficial, como o MDN", "Adivinhar pelo nome da função"], correta: 2, explicacao: "A documentação oficial é a referência mais confiável. IA e redes sociais podem ajudar, mas precisam ser conferidas.", dificuldade: 2 },
    { pergunta: "Você está em /home/ana e roda <code>rm -rf projetos</code>. O que acontece?", opcoes: ["A pasta projetos e tudo dentro dela são apagados permanentemente, sem confirmação", "O terminal pede confirmação antes de apagar", "A pasta vai para a lixeira", "Nada, porque rm só apaga arquivos"], correta: 0, explicacao: "-r apaga recursivamente (pastas e conteúdo) e -f força sem perguntar. O terminal não usa lixeira. Por isso o cuidado extremo com esse comando.", dificuldade: 3 },
    { pergunta: "A mensagem <code>TypeError: Cannot read properties of undefined (reading 'nome')</code> indica o quê?", opcoes: ["O arquivo nome.js não existe", "O nome da variável tem acento", "Tentou-se ler a propriedade nome de algo que estava undefined (vazio)", "Falta instalar o Node"], correta: 2, explicacao: "O erro diz que o objeto antes de .nome era undefined naquele momento. Não tem relação com arquivos, acentos ou instalação.", dificuldade: 3 },
    { pergunta: "Qual uso de IA é o mais adequado para um estudante?", opcoes: ["Pedir o trabalho inteiro pronto e entregar sem ler", "Rodar qualquer comando sugerido sem ler", "Colar a senha do banco de dados para a IA configurar o projeto", "Pedir explicações de um erro, entender a resposta, conferir na documentação e testar"], correta: 3, explicacao: "IA é um ótimo assistente quando você entende, confere e testa. Entregar sem entender prejudica o aprendizado, segredos nunca devem ser compartilhados e comandos precisam ser lidos antes.", dificuldade: 3 },
    { pergunta: "Você está em /var/www/site/css. Qual comando leva você para /var/www/site/js usando caminho relativo?", opcoes: ["cd js", "cd ../js", "cd /js", "cd ./js"], correta: 1, explicacao: "É preciso subir para /var/www/site (..) e entrar em js. cd js e cd ./js procurariam js dentro de css; cd /js é um caminho absoluto na raiz.", dificuldade: 3 }
  ],
  desafios: [
    {
      id: 'terminal-d1',
      titulo: 'Resolvendo caminhos relativos',
      enunciado: `<p>Simule o comando <code>cd</code>! Escreva a função <code>resolverCaminho(atual, relativo)</code> que recebe o caminho absoluto atual e um caminho relativo, e retorna o novo caminho absoluto.</p>
<ul>
<li>Os caminhos usam <code>/</code>. O caminho atual sempre começa com <code>/</code> e nunca termina com <code>/</code> (exceto a raiz, que é só <code>"/"</code>).</li>
<li><code>.</code> significa "fica onde está"; <code>..</code> significa "sobe um nível". Subir da raiz continua na raiz.</li>
<li>Qualquer outro nome entra na pasta com esse nome.</li>
</ul>
<p>Exemplos: <code>resolverCaminho("/home/ana", "projetos/site")</code> retorna <code>"/home/ana/projetos/site"</code>; <code>resolverCaminho("/home/ana/projetos", "../Downloads")</code> retorna <code>"/home/ana/Downloads"</code>.</p>`,
      codigoInicial: 'function resolverCaminho(atual, relativo) {\n  // seu código aqui\n}',
      nomeFuncao: 'resolverCaminho',
      testes: [
        { entrada: ['/home/ana', 'projetos/site'], esperado: '/home/ana/projetos/site' },
        { entrada: ['/home/ana/projetos', '../Downloads'], esperado: '/home/ana/Downloads' },
        { entrada: ['/home/ana', './docs'], esperado: '/home/ana/docs' },
        { entrada: ['/home/ana', '../..'], esperado: '/' },
        { entrada: ['/', '..'], esperado: '/' },
        { entrada: ['/var/www/site/css', '../js/./app'], esperado: '/var/www/site/js/app' }
      ],
      dica: 'Quebre os dois caminhos em partes com split("/") e ignore partes vazias (filter). Use uma lista como pilha: para cada parte do relativo, ".." faz pop(), "." não faz nada, e um nome faz push(). No fim, monte com "/" + partes.join("/").',
      solucao: 'function resolverCaminho(atual, relativo) {\n  const partes = atual.split("/").filter(p => p !== "");\n  for (const p of relativo.split("/")) {\n    if (p === "" || p === ".") continue;\n    if (p === "..") {\n      partes.pop();\n    } else {\n      partes.push(p);\n    }\n  }\n  return "/" + partes.join("/");\n}'
    }
  ],
  flashcards: [
    { frente: 'Terminal x Shell x Prompt', verso: 'Terminal: a janela. Shell: o programa que executa os comandos (Bash, PowerShell). Prompt: o texto que espera seu comando.' },
    { frente: 'pwd', verso: 'Mostra o diretório (pasta) atual.' },
    { frente: 'ls / dir', verso: 'Lista arquivos e pastas. ls no Bash e PowerShell; dir no CMD do Windows.' },
    { frente: 'cd', verso: 'Muda de pasta. cd .. sobe um nível; cd ~ vai para a pasta do usuário.' },
    { frente: 'Caminho absoluto x relativo', verso: 'Absoluto: endereço completo desde a raiz (/home/ana). Relativo: parte da pasta atual (../docs).' },
    { frente: '. e ..', verso: '. é a pasta atual; .. é a pasta mãe (um nível acima).' },
    { frente: 'mkdir, touch, cp, mv', verso: 'mkdir cria pasta; touch cria arquivo vazio; cp copia; mv move ou renomeia.' },
    { frente: 'rm -rf', verso: 'Apaga pasta e conteúdo à força, sem confirmação e sem lixeira. Confira com pwd e ls antes!' },
    { frente: 'Node.js e npm', verso: 'Node roda JavaScript fora do navegador. npm instala pacotes (bibliotecas) listados no package.json.' },
    { frente: 'Variável de ambiente', verso: 'Configuração fora do código (ex.: senhas no .env, PATH). Muda por ambiente sem mudar o código.' },
    { frente: 'PATH', verso: 'Variável com a lista de pastas onde o shell procura programas. "Comando não encontrado" costuma ser PATH.' },
    { frente: 'IA com senso crítico', verso: 'Entenda antes de usar, confira na documentação, teste e nunca compartilhe segredos.' }
  ]
});
