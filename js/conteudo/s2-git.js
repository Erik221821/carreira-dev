registrarDisciplina({
  id: 'git',
  nome: 'Git e GitHub',
  semestre: 2,
  icone: '🌿',
  resumo: 'Aprenda a guardar o histórico do seu código, voltar no tempo, trabalhar em paralelo com branches e colaborar em equipe pelo GitHub — ferramenta que todo dev usa todo dia.',
  aulas: [
    {
      id: 'git-1',
      titulo: 'Controle de versão: por que o Git existe',
      minutos: 11,
      conteudo: [
        { tipo: 'texto', html: `<p>Você já salvou arquivos assim? <code>trabalho.docx</code>, <code>trabalho_final.docx</code>, <code>trabalho_final_AGORA_VAI.docx</code>, <code>trabalho_final_v2_revisado.docx</code>... Isso é uma tentativa "na raça" de fazer <strong>controle de versão</strong>: guardar as diferentes versões de um arquivo ao longo do tempo.</p>
<p>Com código, isso vira caos rápido: são centenas de arquivos, várias pessoas mexendo ao mesmo tempo, e um erro pode derrubar um sistema inteiro. Precisamos saber <strong>o que mudou, quando, quem mudou e por quê</strong>, e poder <strong>voltar atrás</strong> se algo der errado.</p>` },
        { tipo: 'texto', html: `<p>O <strong>Git</strong> é a ferramenta de controle de versão mais usada do mundo. Ele funciona como um <strong>"salvar jogo" do videogame</strong>: em cada ponto importante, você tira uma "foto" do projeto. Se depois algo quebrar, dá para voltar para qualquer foto anterior.</p>
<p>Cada uma dessas fotos se chama <strong>commit</strong> (em inglês, "confirmar" ou "registrar"). Um commit guarda: o estado dos arquivos, o autor, a data e uma <strong>mensagem</strong> explicando o que foi feito.</p>` },
        { tipo: 'texto', html: `<p>Alguns termos que você vai ouvir:</p>
<ul>
<li><strong>Repositório</strong> (ou "repo"): a pasta do projeto acompanhada pelo Git. O Git guarda todo o histórico numa pasta escondida chamada <code>.git</code> dentro dela.</li>
<li><strong>Git</strong>: o programa que roda no seu computador.</li>
<li><strong>GitHub</strong>: um <em>site</em> que hospeda repositórios Git na internet, para compartilhar e colaborar. Existem alternativas como GitLab e Bitbucket.</li>
</ul>` },
        { tipo: 'check', pergunta: "Qual a diferença entre Git e GitHub?", opcoes: ["Git é o programa de controle de versão; GitHub é um site que hospeda repositórios Git", "São a mesma coisa", "GitHub é o programa e Git é o site"], correta: 0, explicacao: "O Git roda no seu computador e funciona até sem internet. O GitHub é um serviço online para guardar e compartilhar repositórios." },
        { tipo: 'texto', html: `<p>O Git é usado pelo <strong>terminal</strong> (a tela de comandos de texto). Para começar a acompanhar uma pasta, entre nela e rode <code>git init</code> ("iniciar"):</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `# Antes de tudo (só uma vez por computador): diga ao Git quem você é
git config --global user.name "Ana Souza"
git config --global user.email "ana@exemplo.com"

# Criar uma pasta e transformá-la em repositório
mkdir meu-projeto
cd meu-projeto
git init` },
        { tipo: 'dica', html: `Linhas que começam com <code>#</code> nos exemplos de terminal são <strong>comentários</strong>: explicações para você, que não são executadas. Digite só os comandos.` },
        { tipo: 'atencao', html: `Rode <code>git init</code> <strong>uma vez só</strong>, na pasta do projeto, e nunca na sua pasta de usuário inteira ou na Área de Trabalho: senão o Git passa a vigiar todos os seus arquivos pessoais. E não apague a pasta <code>.git</code>: ela <em>é</em> o histórico.` },
        { tipo: 'check', pergunta: "Onde o Git guarda o histórico de um repositório?", opcoes: ["Na memória do computador, até desligar", "Sempre no site do GitHub", "Numa pasta escondida chamada .git dentro do projeto"], correta: 2, explicacao: "O histórico fica na pasta .git dentro do projeto. O GitHub é opcional, para ter uma cópia online." },
        { tipo: 'trabalho', html: `Em praticamente <strong>toda</strong> empresa de software o código vive num repositório Git. No primeiro dia de trabalho, uma das primeiras tarefas costuma ser "clonar o repositório" (baixar o projeto) e configurar seu nome e e-mail no Git. Saber Git é tão básico quanto saber usar e-mail.` }
      ]
    },
    {
      id: 'git-2',
      titulo: 'O ciclo básico: status, add, commit e log',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>No Git, um arquivo passa por três "lugares":</p>
<ol>
<li><strong>Diretório de trabalho</strong>: a sua pasta, onde você edita os arquivos.</li>
<li><strong>Área de preparação</strong> (em inglês, <em>staging area</em>): uma "caixa" onde você coloca as mudanças que vão entrar na próxima foto.</li>
<li><strong>Repositório</strong>: o histórico de commits já registrados.</li>
</ol>
<p>Pense numa mudança de casa: você mexe nas coisas da casa (trabalho), coloca na caixa o que vai levar (preparação) e fecha e etiqueta a caixa (commit).</p>` },
        { tipo: 'texto', html: `<p>Os comandos do dia a dia:</p>
<ul>
<li><code>git status</code>: mostra a situação atual: o que mudou, o que está na caixa, o que é novo. <strong>Use sem moderação.</strong></li>
<li><code>git add arquivo</code>: coloca a mudança na área de preparação. <code>git add .</code> coloca tudo da pasta atual.</li>
<li><code>git commit -m "mensagem"</code>: registra a foto com uma mensagem (<code>-m</code> de "message").</li>
<li><code>git log</code>: mostra o histórico de commits. <code>git log --oneline</code> mostra um por linha, resumido.</li>
<li><code>git diff</code>: mostra exatamente quais linhas mudaram e ainda não foram para a caixa.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `# Criei o arquivo index.html. O que o Git acha?
git status
#   Untracked files:  index.html      (arquivo novo, não acompanhado)

git add index.html
git status
#   Changes to be committed:  new file: index.html

git commit -m "Cria página inicial"
git log --oneline
#   a1b2c3d Cria página inicial` },
        { tipo: 'texto', html: `<p>Aquele <code>a1b2c3d</code> é o <strong>hash</strong> do commit: um código único que identifica aquela foto, como um RG. Com ele dá para ver um commit antigo ou voltar a ele.</p>` },
        { tipo: 'check', pergunta: "Você editou dois arquivos e quer que só um deles entre no próximo commit. O que faz?", opcoes: ["git commit direto, o Git escolhe sozinho", "git add só no arquivo desejado e depois git commit", "Apaga o outro arquivo"], correta: 1, explicacao: "A área de preparação existe justamente para escolher o que entra em cada commit. Só o que passou pelo git add vai para a foto." },
        { tipo: 'texto', html: `<p><strong>Boas mensagens de commit.</strong> A mensagem é para o seu "eu do futuro" e para os colegas entenderem o histórico. Regras de ouro:</p>
<ul>
<li>Diga <strong>o que</strong> mudou (e, se não for óbvio, <strong>por quê</strong>).</li>
<li>Seja curta na primeira linha (até uns 50 caracteres).</li>
<li>Use o verbo no imperativo ou presente: "Adiciona", "Corrige", "Remove".</li>
<li>Um commit = <strong>uma ideia</strong>. Não misture "corrige login" com "muda cor do botão".</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `# Ruins (não dizem nada):
git commit -m "ajustes"
git commit -m "agora vai"
git commit -m "asdf"

# Boas:
git commit -m "Corrige cálculo do frete para o Norte"
git commit -m "Adiciona validação de e-mail no cadastro"
git commit -m "feat: adiciona botão de logout"` },
        { tipo: 'dica', html: `O último exemplo segue o padrão <strong>Conventional Commits</strong> (commits convencionais), usado em muitas empresas: um prefixo diz o tipo da mudança, como <code>feat:</code> (nova funcionalidade), <code>fix:</code> (correção de bug) e <code>docs:</code> (documentação).` },
        { tipo: 'atencao', html: `Esquecer o <code>-m</code> faz o Git abrir um editor de texto no terminal (muitas vezes o <strong>Vim</strong>, que assusta iniciantes). Se ficar preso nele, aperte <code>Esc</code>, digite <code>:q!</code> e Enter para sair sem salvar. Depois rode o commit de novo com <code>-m</code>.` },
        { tipo: 'check', pergunta: "Qual é a melhor mensagem de commit?", opcoes: ["\"mudanças\"", "\"commit 23\"", "\"Corrige erro ao salvar pedido sem endereço\""], correta: 2, explicacao: "Ela diz exatamente o que foi corrigido. As outras não ajudam ninguém a entender o histórico." },
        { tipo: 'trabalho', html: `Em code reviews (revisões de código), colegas leem seus commits. Mensagens claras economizam horas quando, meses depois, alguém precisa descobrir <em>por que</em> uma linha mudou. O comando <code>git blame arquivo</code> mostra quem alterou cada linha por último e em qual commit, e é aí que uma boa mensagem salva o dia.` }
      ]
    },
    {
      id: 'git-3',
      titulo: 'Branches, merge e conflitos',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Imagine que você vai testar uma ideia arriscada no projeto. E se der errado? Para isso existem as <strong>branches</strong> (ramos, galhos): linhas paralelas de desenvolvimento.</p>
<p>Pense numa estrada principal (a branch <code>main</code>, a "principal"). Criar uma branch é pegar um desvio: você trabalha à vontade sem atrapalhar quem está na estrada principal. Quando terminar e estiver tudo certo, o desvio volta a se juntar à estrada: isso é o <strong>merge</strong> (mesclar).</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `git branch                    # lista as branches (* marca a atual)
git switch -c tela-login      # cria a branch "tela-login" e vai para ela
# ... edita arquivos, git add, git commit ...

git switch main               # volta para a main
git merge tela-login          # traz as mudanças da tela-login para a main
git branch -d tela-login      # apaga a branch, que já foi mesclada` },
        { tipo: 'dica', html: `Você também vai ver <code>git checkout -b nome</code>, que faz o mesmo que <code>git switch -c nome</code>. O <code>checkout</code> é o comando antigo, que faz muitas coisas; o <code>switch</code> foi criado para ser mais claro.` },
        { tipo: 'check', pergunta: "Para que serve uma branch?", opcoes: ["Para desenvolver algo em paralelo sem afetar a linha principal", "Para apagar o histórico", "Para enviar o código para o GitHub"], correta: 0, explicacao: "Branches isolam o trabalho. Só quando você faz o merge é que as mudanças chegam à main." },
        { tipo: 'texto', html: `<p><strong>Conflitos.</strong> Se duas branches alteraram <strong>a mesma linha</strong> do mesmo arquivo de formas diferentes, o Git não sabe qual escolher. Ele para o merge e marca o trecho no arquivo:</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `<<<<<<< HEAD
<h1>Bem-vindo à Loja</h1>
=======
<h1>Bem-vindo à Loja do João</h1>
>>>>>>> tela-login` },
        { tipo: 'texto', html: `<p>Como ler: entre <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> e <code>=======</code> está a versão da branch onde você está (HEAD significa "onde estou agora"). Entre <code>=======</code> e <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code> está a versão que está chegando.</p>
<p>Para resolver:</p>
<ol>
<li>Abra o arquivo e escolha o texto final (uma das versões, ou uma mistura das duas).</li>
<li><strong>Apague as três linhas de marcação</strong>.</li>
<li>Rode <code>git add arquivo</code> e depois <code>git commit</code> para concluir o merge.</li>
</ol>` },
        { tipo: 'atencao', html: `Conflito <strong>não é erro</strong> nem sinal de que você quebrou algo: é o Git pedindo ajuda para decidir. O erro clássico é esquecer as marcações <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code> no arquivo e fazer commit assim, quebrando o código. Na dúvida sobre qual versão manter, pergunte ao colega que fez a outra mudança.` },
        { tipo: 'check', pergunta: "Quando acontece um conflito de merge?", opcoes: ["Sempre que se faz merge", "Quando duas branches alteraram a mesma linha de forma diferente", "Quando o arquivo é muito grande"], correta: 1, explicacao: "Se as mudanças foram em linhas ou arquivos diferentes, o Git junta sozinho. O conflito só aparece quando ele não consegue decidir." },
        { tipo: 'dica', html: `O VS Code mostra conflitos com botões coloridos: "Accept Current Change" (aceitar a mudança atual, a sua), "Accept Incoming Change" (aceitar a que está chegando) e "Accept Both" (aceitar as duas). Facilita muito.` },
        { tipo: 'trabalho', html: `Nas empresas, ninguém faz commit direto na <code>main</code>: cada tarefa ganha sua própria branch, com nome descritivo como <code>feature/tela-login</code> ou <code>fix/calculo-frete</code>. Quanto menor e mais curta a vida da branch, menos conflitos aparecem.` }
      ]
    },
    {
      id: 'git-4',
      titulo: 'GitHub e trabalho em equipe',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>Até aqui tudo ficou no seu computador. Para colaborar, usamos um <strong>repositório remoto</strong>: uma cópia do repositório num servidor, como o GitHub. Por padrão o remoto principal se chama <code>origin</code> ("origem").</p>
<ul>
<li><code>git clone URL</code>: baixa um repositório remoto inteiro, com todo o histórico.</li>
<li><code>git push</code>: <strong>empurra</strong> (envia) seus commits para o remoto.</li>
<li><code>git pull</code>: <strong>puxa</strong> (baixa) os commits novos do remoto e junta com os seus.</li>
<li><code>git remote -v</code>: mostra os remotos configurados.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `# Ligar um repositório local a um repositório criado no GitHub
git remote add origin https://github.com/ana/meu-projeto.git
git push -u origin main     # -u: lembra que a main local "anda junto" com a do origin

# No dia a dia:
git pull                    # antes de começar: pega o que os colegas fizeram
git push                    # depois de commitar: envia o seu trabalho

# Começar a trabalhar num projeto que já existe:
git clone https://github.com/empresa/sistema.git` },
        { tipo: 'check', pergunta: "Você fez 3 commits no seu computador. Eles já aparecem no GitHub?", opcoes: ["Sim, automaticamente", "Não, só depois de git push", "Só depois de git pull"], correta: 1, explicacao: "Commits são locais. O git push envia para o remoto; o git pull faz o caminho contrário." },
        { tipo: 'texto', html: `<p><strong>Pull request (PR)</strong>: em vez de fazer merge direto, você <strong>pede</strong> ("request") para sua branch ser incorporada à main. No GitHub, o PR é uma página que mostra todas as mudanças, onde os colegas comentam linha por linha. No GitLab o nome é <em>merge request</em>, mas é a mesma ideia.</p>
<p>Esse processo de colegas lerem seu código antes de ele entrar se chama <strong>code review</strong> (revisão de código). Ele pega bugs, espalha conhecimento pela equipe e mantém o padrão do código.</p>` },
        { tipo: 'texto', html: `<p><strong>O fluxo de trabalho típico em equipe:</strong></p>
<ol>
<li><code>git switch main</code> e <code>git pull</code> (fica em dia com a equipe).</li>
<li><code>git switch -c feature/minha-tarefa</code> (cria sua branch).</li>
<li>Trabalha e faz commits pequenos e bem descritos.</li>
<li><code>git push -u origin feature/minha-tarefa</code> (envia a branch).</li>
<li>Abre um pull request no GitHub, descrevendo o que fez e como testar.</li>
<li>Colegas revisam; você corrige o que pedirem com novos commits.</li>
<li>Aprovado, o PR é mesclado na main. Muitas vezes testes automáticos rodam antes (isso se chama <strong>CI</strong>, integração contínua).</li>
</ol>` },
        { tipo: 'texto', html: `<p><strong>.gitignore</strong>: arquivo de texto na raiz do projeto que lista o que o Git deve <strong>ignorar</strong> (não acompanhar). Exemplos: dependências baixadas, arquivos gerados automaticamente e, principalmente, <strong>senhas e chaves secretas</strong>.</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `# Conteúdo de um arquivo .gitignore
node_modules/     # bibliotecas baixadas (dá para baixar de novo com npm install)
.env              # variáveis com senhas e chaves secretas
*.log             # qualquer arquivo terminado em .log
dist/             # pasta gerada pelo processo de build` },
        { tipo: 'atencao', html: `<strong>Nunca</strong> faça commit de senhas, tokens ou chaves de API. Mesmo que você apague depois, elas continuam no histórico, e repositórios públicos são vasculhados por robôs que roubam chaves em minutos. Se aconteceu, a senha tem que ser <strong>trocada</strong>, não só apagada.` },
        { tipo: 'check', pergunta: "Para que serve o arquivo .gitignore?", opcoes: ["Listar arquivos que o Git não deve acompanhar", "Esconder o repositório do GitHub", "Ignorar erros de conflito"], correta: 0, explicacao: "O .gitignore diz quais arquivos e pastas ficam fora do controle de versão, como node_modules e o .env." },
        { tipo: 'dica', html: `Antes de dar <code>git push</code>, crie o hábito: <code>git status</code> e <code>git diff --staged</code> (mostra o que está na caixa). Assim você confere se não vai junto nenhum arquivo que não deveria.` },
        { tipo: 'trabalho', html: `Seu perfil do GitHub é seu <strong>portfólio</strong>: recrutadores olham seus repositórios, se os commits são claros e se há um <code>README.md</code> (arquivo de apresentação do projeto). Começar desde a faculdade a colocar seus trabalhos lá, bem organizados, ajuda muito a conseguir o primeiro estágio.` }
      ]
    }
  ],
  questoes: [
    { pergunta: "O que é controle de versão?", opcoes: ["Um antivírus para código", "Um programa que corrige erros de código sozinho", "Guardar o histórico de mudanças dos arquivos, sabendo o que mudou, quem mudou e quando, e podendo voltar atrás", "Uma forma de deixar o site mais rápido"], correta: 2, explicacao: "Controle de versão registra o histórico do projeto. Ele não corrige erros nem acelera sites; apenas permite rastrear e desfazer mudanças.", dificuldade: 1 },
    { pergunta: "Qual comando transforma uma pasta em repositório Git?", opcoes: ["git init", "git new", "git start", "git create"], correta: 0, explicacao: "git init (\"iniciar\") cria a pasta .git. Os outros comandos não existem no Git.", dificuldade: 1 },
    { pergunta: "Qual comando mostra quais arquivos foram modificados e o que está pronto para o commit?", opcoes: ["git clone", "git log", "git push", "git status"], correta: 3, explicacao: "git status mostra a situação atual. git log mostra o histórico, git push envia ao remoto e git clone baixa um repositório.", dificuldade: 1 },
    { pergunta: "O que é um commit?", opcoes: ["Um arquivo de configuração", "Um registro (foto) do estado do projeto, com autor, data e mensagem", "Um site para guardar código", "Um erro do Git"], correta: 1, explicacao: "Commit é como um \"salvar jogo\": registra o estado dos arquivos naquele momento, com uma mensagem explicando a mudança.", dificuldade: 1 },
    { pergunta: "O que faz git push?", opcoes: ["Envia os commits locais para o repositório remoto", "Baixa as mudanças do remoto", "Cria uma branch", "Apaga o último commit"], correta: 0, explicacao: "push = empurrar, enviar. Baixar é git pull; criar branch é git switch -c; push não apaga nada.", dificuldade: 1 },
    { pergunta: "Qual comando baixa um repositório do GitHub pela primeira vez, com todo o histórico?", opcoes: ["git pull", "git download", "git init", "git clone"], correta: 3, explicacao: "git clone copia o repositório inteiro. git pull só atualiza um repositório que você já tem; git init cria um vazio; git download não existe.", dificuldade: 1 },
    { pergunta: "Qual é a relação entre Git e GitHub?", opcoes: ["São concorrentes que fazem coisas diferentes", "Git é a versão paga do GitHub", "GitHub é um site que hospeda repositórios Git", "Git só funciona dentro do GitHub"], correta: 2, explicacao: "Git é a ferramenta local; GitHub é um dos serviços que hospedam repositórios Git online. O Git funciona sem GitHub, inclusive offline.", dificuldade: 1 },
    { pergunta: "Qual destas mensagens de commit é a mais adequada?", opcoes: ["\"alterações\"", "\"Corrige cálculo de desconto em pedidos acima de R$ 100\"", "\"teste 2\"", "\"arrumei umas coisas e mudei outras\""], correta: 1, explicacao: "Uma boa mensagem diz o que mudou de forma específica e curta. As outras são vagas ou misturam várias mudanças.", dificuldade: 1 },
    { pergunta: "Você rodou <code>git add app.js</code>. Em que lugar a mudança está agora?", opcoes: ["No GitHub", "Foi descartada", "Já registrada no histórico", "Na área de preparação (staging), pronta para o próximo commit"], correta: 3, explicacao: "git add coloca na área de preparação. Só o git commit registra no histórico, e só o git push leva ao GitHub.", dificuldade: 2 },
    { pergunta: "Qual a sequência certa para registrar e enviar uma mudança ao GitHub?", opcoes: ["git add, git commit, git push", "git commit, git add, git push", "git push, git add, git commit", "git pull, git push, git add"], correta: 0, explicacao: "Primeiro prepara (add), depois registra (commit), por fim envia (push). Sem commit não há nada para enviar.", dificuldade: 2 },
    { pergunta: "O que faz <code>git switch -c nova-tela</code>?", opcoes: ["Apaga a branch nova-tela", "Cria a branch nova-tela e passa a trabalhar nela", "Faz merge da nova-tela na main", "Envia a branch para o GitHub"], correta: 1, explicacao: "switch troca de branch e -c (\"create\") cria antes. Apagar é git branch -d; mesclar é git merge; enviar é git push.", dificuldade: 2 },
    { pergunta: "Em que situação o Git gera um conflito de merge?", opcoes: ["Quando as duas branches mudaram arquivos diferentes", "Sempre que a branch tem mais de 10 commits", "Quando as duas branches mudaram a mesma linha do mesmo arquivo de formas diferentes", "Quando falta internet"], correta: 2, explicacao: "Mudanças em arquivos ou linhas diferentes o Git junta sozinho. Conflito é quando ele não sabe qual versão da mesma linha escolher. Merge não depende de internet.", dificuldade: 2 },
    { pergunta: "Para que serve um pull request?", opcoes: ["Baixar código do GitHub", "Pedir que as mudanças de uma branch sejam revisadas e incorporadas a outra", "Apagar commits antigos", "Criar um repositório novo"], correta: 1, explicacao: "O PR é o pedido de merge, com espaço para code review. Apesar do nome, não é o mesmo que git pull.", dificuldade: 2 },
    { pergunta: "O que deve ir no .gitignore de um projeto Node?", opcoes: ["O código-fonte principal", "O próprio .gitignore", "O README.md", "A pasta node_modules e o arquivo .env"], correta: 3, explicacao: "node_modules pode ser baixado de novo com npm install, e o .env guarda segredos. Código, README e o próprio .gitignore devem ser versionados.", dificuldade: 2 },
    { pergunta: "Antes de começar uma tarefa nova num projeto em equipe, qual o primeiro passo recomendado?", opcoes: ["Ir para a main e rodar git pull para ficar em dia", "Apagar a pasta e clonar de novo", "Fazer git push da main", "Fazer commit de tudo direto na main"], correta: 0, explicacao: "Atualizar a main com git pull evita trabalhar em cima de código velho e reduz conflitos. Commitar direto na main costuma ser proibido em equipes.", dificuldade: 2 },
    { pergunta: "O que significa o código <code>a1b2c3d</code> que aparece no <code>git log --oneline</code>?", opcoes: ["A senha do repositório", "O nome da branch", "O hash, identificador único do commit", "O número de linhas alteradas"], correta: 2, explicacao: "Cada commit tem um hash único (a versão curta aparece no --oneline). Ele serve para referenciar o commit em outros comandos.", dificuldade: 2 },
    { pergunta: "Após um conflito, o arquivo contém: <pre>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD\npreco = 10\n=======\npreco = 12\n&gt;&gt;&gt;&gt;&gt;&gt;&gt; promo</pre> Você decidiu que o certo é 12. O que fazer?", opcoes: ["Deixar só a linha preco = 12, apagar as marcações, depois git add e git commit", "Commitar o arquivo do jeito que está", "Apagar o arquivo inteiro", "Rodar git push para o GitHub decidir"], correta: 0, explicacao: "Resolver conflito é editar o arquivo para a versão final, remover as linhas de marcação e registrar com add e commit. Commitar com as marcações quebra o código, e o GitHub não decide por você.", dificuldade: 3 },
    { pergunta: "Um colega fez commit de uma senha do banco de dados e, no commit seguinte, apagou o arquivo. O repositório é público. O que deve ser feito?", opcoes: ["Nada, a senha já foi apagada", "Renomear o repositório", "Trocar a senha imediatamente, pois ela continua no histórico do Git", "Só adicionar o arquivo ao .gitignore"], correta: 2, explicacao: "Commits antigos continuam acessíveis no histórico. Robôs procuram segredos em repositórios públicos, então a senha deve ser considerada vazada e trocada. O .gitignore só evita commits futuros.", dificuldade: 3 },
    { pergunta: "Qual a diferença entre <code>git pull</code> e <code>git clone</code>?", opcoes: ["Não há diferença", "clone envia e pull recebe", "pull baixa o repositório inteiro e clone só um arquivo", "clone baixa um repositório que você ainda não tem; pull atualiza um repositório que você já tem com os commits novos do remoto"], correta: 3, explicacao: "clone é usado uma vez, para obter o projeto. pull é usado no dia a dia, para trazer as novidades e mesclar com o seu trabalho. Nenhum dos dois envia nada.", dificuldade: 3 },
    { pergunta: "Por que equipes preferem branches pequenas e de vida curta?", opcoes: ["Porque o Git limita o número de commits por branch", "Porque quanto mais tempo a branch fica separada da main, mais ela se distancia e maior a chance de conflitos difíceis", "Porque branches longas apagam o histórico", "Porque o GitHub cobra por branch"], correta: 1, explicacao: "Enquanto a branch vive separada, a main continua mudando. Mesclar cedo e com frequência mantém as diferenças pequenas. Não há limite de commits, nem cobrança por branch.", dificuldade: 3 }
  ],
  desafios: [
    {
      id: 'git-d1',
      titulo: 'Validador de mensagem de commit',
      enunciado: `<p>A sua equipe tem regras para mensagens de commit. Escreva a função <code>mensagemValida(msg)</code> que retorna <code>true</code> se a mensagem segue <strong>todas</strong> as regras, e <code>false</code> caso contrário:</p>
<ul>
<li>ter entre 10 e 50 caracteres (inclusive);</li>
<li>começar com letra maiúscula;</li>
<li>não terminar com ponto final.</li>
</ul>
<p>Exemplo: <code>mensagemValida("Corrige cálculo do frete")</code> retorna <code>true</code>; <code>mensagemValida("ajustes")</code> retorna <code>false</code>.</p>`,
      codigoInicial: 'function mensagemValida(msg) {\n  // seu código aqui\n}',
      nomeFuncao: 'mensagemValida',
      testes: [
        { entrada: ['Corrige cálculo do frete'], esperado: true },
        { entrada: ['ajustes'], esperado: false },
        { entrada: ['corrige cálculo do frete'], esperado: false },
        { entrada: ['Adiciona tela de login.'], esperado: false },
        { entrada: ['Adiciona validação de e-mail e senha no formulário de cadastro'], esperado: false },
        { entrada: ['Remove log'], esperado: true }
      ],
      dica: 'Use msg.length para o tamanho. Para conferir maiúscula: msg[0] === msg[0].toUpperCase() e msg[0] !== msg[0].toLowerCase() (assim números e símbolos não passam). Para o final, msg.endsWith(".").',
      solucao: 'function mensagemValida(msg) {\n  if (msg.length < 10 || msg.length > 50) return false;\n  const primeira = msg[0];\n  if (primeira !== primeira.toUpperCase() || primeira === primeira.toLowerCase()) return false;\n  if (msg.endsWith(".")) return false;\n  return true;\n}'
    }
  ],
  flashcards: [
    { frente: 'Controle de versão', verso: 'Guardar o histórico de mudanças do projeto: o que mudou, quem, quando e por quê, podendo voltar atrás.' },
    { frente: 'Repositório', verso: 'Pasta do projeto acompanhada pelo Git. O histórico fica na pasta escondida .git.' },
    { frente: 'Commit', verso: 'Uma "foto" registrada do projeto, com autor, data, mensagem e um hash (identificador único).' },
    { frente: 'git status', verso: 'Mostra a situação atual: arquivos modificados, novos e o que está preparado para o commit.' },
    { frente: 'git add', verso: 'Coloca mudanças na área de preparação (staging), escolhendo o que entra no próximo commit.' },
    { frente: 'git log', verso: 'Mostra o histórico de commits. Com --oneline, um commit por linha.' },
    { frente: 'Branch', verso: 'Linha paralela de desenvolvimento. Permite trabalhar sem afetar a main. Criar e entrar: git switch -c nome.' },
    { frente: 'Merge', verso: 'Juntar as mudanças de uma branch em outra (git merge nome).' },
    { frente: 'Conflito', verso: 'Quando duas branches mudam a mesma linha de forma diferente. Edite o arquivo, apague as marcações, git add e git commit.' },
    { frente: 'push x pull', verso: 'push envia seus commits ao remoto; pull baixa os commits novos do remoto e mescla com os seus.' },
    { frente: 'Pull request', verso: 'Pedido para incorporar uma branch a outra, com espaço para code review (revisão pelos colegas).' },
    { frente: '.gitignore', verso: 'Arquivo que lista o que o Git deve ignorar: node_modules, .env com senhas, arquivos gerados.' }
  ]
});
