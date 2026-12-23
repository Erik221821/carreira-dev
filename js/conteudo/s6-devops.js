registrarDisciplina({
  id: 'devops',
  nome: 'Deploy, Nuvem e DevOps',
  semestre: 6,
  icone: '🚀',
  resumo: 'Entenda como o código sai do seu computador e chega aos usuários com segurança: ambientes, nuvem, Docker, CI/CD, monitoramento, versões e backups.',
  aulas: [
    {
      id: 'devops-1',
      titulo: 'Ambientes e o que é deploy',
      minutos: 11,
      conteudo: [
        { tipo: 'texto', html: `<p>Seu código funciona no seu computador. Ótimo! Mas os clientes não usam o seu computador. Para que o sistema chegue a eles, ele precisa ser instalado num <strong>servidor</strong> (um computador ligado 24 horas, acessível pela internet). Esse ato de publicar uma versão do sistema chama-se <strong>deploy</strong> (em português, "implantação").</p>` },
        { tipo: 'texto', html: `<p>Empresas não publicam direto para os clientes. O código passa por <strong>ambientes</strong>, que são cópias do sistema com propósitos diferentes:</p>
<table>
<tr><th>Ambiente</th><th>Para quê</th><th>Quem usa</th></tr>
<tr><td><strong>Desenvolvimento</strong> (dev)</td><td>Programar e testar rapidamente</td><td>Devs, na própria máquina</td></tr>
<tr><td><strong>Homologação</strong> (staging/QA)</td><td>Ensaio geral: testar algo parecido com o real antes de liberar</td><td>Testadores, analistas, cliente aprovando</td></tr>
<tr><td><strong>Produção</strong> (prod)</td><td>O sistema de verdade</td><td>Clientes reais, com dados reais</td></tr>
</table>` },
        { tipo: 'dica', html: 'Analogia do teatro: desenvolvimento é o ensaio em casa, homologação é o ensaio geral no palco com figurino, produção é a estreia com plateia. Errar no ensaio é barato; errar na estreia é caro.' },
        { tipo: 'texto', html: `<p>Cada ambiente tem suas próprias <strong>configurações</strong>: endereço do banco de dados, chaves de serviços, nível de log. Elas costumam ficar em <strong>variáveis de ambiente</strong> — valores que o sistema lê do servidor onde está rodando, e não escritos no código.</p>` },
        { tipo: 'codigo', codigo: `// Simulando variáveis de ambiente (no Node.js seria process.env)
const ambientes = {
  desenvolvimento: { BANCO: 'localhost:5432', LOG: 'detalhado' },
  homologacao:     { BANCO: 'banco-hml.interno:5432', LOG: 'normal' },
  producao:        { BANCO: 'banco-prod.interno:5432', LOG: 'apenas erros' }
};

function iniciarSistema(nomeAmbiente) {
  const config = ambientes[nomeAmbiente];
  console.log('Ambiente: ' + nomeAmbiente + ' | banco: ' + config.BANCO + ' | log: ' + config.LOG);
}

iniciarSistema('desenvolvimento');
iniciarSistema('producao');`, executavel: true },
        { tipo: 'atencao', html: 'Nunca teste em produção com dados de clientes "só para ver se funciona", e nunca use o banco de produção no seu computador. Um comando errado pode apagar dados reais. Senhas de produção ficam fora do código e longe do Git.' },
        { tipo: 'texto', html: `<p>Um deploy bem feito tem um <strong>plano de volta</strong>: o <strong>rollback</strong> (reverter para a versão anterior) caso algo dê errado. Estratégias comuns:</p>
<ul>
<li><strong>Blue-green</strong>: duas cópias da produção; você liga a nova e, se der problema, volta para a antiga num clique.</li>
<li><strong>Canary</strong> ("canário"): libera a versão nova para 5% dos usuários primeiro e observa.</li>
</ul>` },
        { tipo: 'check', pergunta: 'Em qual ambiente o cliente aprova uma funcionalidade antes de ela ir para todos?', opcoes: ['Desenvolvimento', 'Homologação', 'Produção'], correta: 1, explicacao: 'Homologação é o "ensaio geral": parecido com produção, mas sem afetar clientes reais.' },
        { tipo: 'check', pergunta: 'O que é rollback?', opcoes: ['Voltar para a versão anterior quando um deploy dá problema', 'Apagar o banco de dados', 'Escrever testes'], correta: 0, explicacao: 'Rollback é reverter para a última versão boa. Todo deploy deveria ter um plano de rollback.' },
        { tipo: 'trabalho', html: 'Muitas empresas evitam deploy na sexta à tarde: se algo quebrar, ninguém quer passar o fim de semana consertando. Em times maduros, porém, o deploy é tão automatizado e seguro que acontece várias vezes por dia, em qualquer dia.' }
      ]
    },
    {
      id: 'devops-2',
      titulo: 'Servidores e nuvem',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Antigamente, cada empresa comprava servidores físicos e os guardava numa sala refrigerada (o "CPD"). Hoje, a maioria aluga capacidade de computação de grandes empresas pela internet: isso é a <strong>nuvem</strong> (<em>cloud</em>). Você paga pelo que usa, como na conta de luz.</p>` },
        { tipo: 'texto', html: `<p>Os três maiores provedores de nuvem:</p>
<ul>
<li><strong>AWS</strong> (Amazon Web Services) — o maior e mais antigo.</li>
<li><strong>Microsoft Azure</strong> — forte em empresas que já usam produtos Microsoft.</li>
<li><strong>GCP</strong> (Google Cloud Platform) — conhecido por dados e inteligência artificial.</li>
</ul>
<p>Todos oferecem serviços parecidos com nomes diferentes: máquinas virtuais, bancos de dados gerenciados, armazenamento de arquivos, filas etc.</p>` },
        { tipo: 'texto', html: `<p>Os serviços de nuvem são divididos pelo <strong>quanto você gerencia</strong>:</p>
<table>
<tr><th>Modelo</th><th>O que você recebe</th><th>Você cuida de</th><th>Exemplo</th></tr>
<tr><td><strong>IaaS</strong> — Infraestrutura como serviço</td><td>Uma máquina virtual "crua"</td><td>Sistema operacional, atualizações, instalação, app</td><td>AWS EC2, Azure VMs</td></tr>
<tr><td><strong>PaaS</strong> — Plataforma como serviço</td><td>Um lugar pronto para rodar seu código</td><td>Só o seu código e configurações</td><td>Heroku, Google App Engine, Azure App Service</td></tr>
<tr><td><strong>SaaS</strong> — Software como serviço</td><td>Um programa pronto para usar</td><td>Só usar</td><td>Gmail, Google Docs, Netflix</td></tr>
</table>` },
        { tipo: 'dica', html: 'Analogia da pizza: <strong>IaaS</strong> é alugar uma cozinha (você compra ingredientes e cozinha). <strong>PaaS</strong> é a pizzaria que te dá a massa e o forno: você só escolhe a cobertura. <strong>SaaS</strong> é pedir a pizza pronta em casa.' },
        { tipo: 'texto', html: `<p>Duas vantagens importantes da nuvem:</p>
<ul>
<li><strong>Escalabilidade</strong>: aumentar a capacidade quando o acesso cresce (Black Friday!) e diminuir depois. Escalar <em>verticalmente</em> é usar uma máquina maior; <em>horizontalmente</em> é usar mais máquinas.</li>
<li><strong>Alta disponibilidade</strong>: espalhar o sistema em várias <em>regiões</em> e <em>zonas</em> (centros de dados diferentes) para que, se um cair, os outros continuem.</li>
</ul>` },
        { tipo: 'codigo', codigo: `// Escalabilidade horizontal: quantos servidores precisamos?
function servidoresNecessarios(acessosPorSegundo, capacidadePorServidor) {
  return Math.max(1, Math.ceil(acessosPorSegundo / capacidadePorServidor));
}

console.log('Dia normal:', servidoresNecessarios(300, 500));
console.log('Black Friday:', servidoresNecessarios(4200, 500));`, executavel: true },
        { tipo: 'atencao', html: 'Nuvem não é de graça nem "infinita": uma máquina esquecida ligada ou um serviço mal configurado pode gerar contas enormes. Sempre configure alertas de custo e desligue o que não usa — inclusive em contas de estudo.' },
        { tipo: 'check', pergunta: 'Você só quer enviar seu código e deixar o provedor cuidar do servidor, sistema operacional e atualizações. Qual modelo?', opcoes: ['IaaS', 'PaaS', 'SaaS'], correta: 1, explicacao: 'PaaS: você entrega o código; a plataforma cuida do resto. Em IaaS você gerenciaria o sistema operacional; SaaS é um software pronto, você nem programa.' },
        { tipo: 'check', pergunta: 'Colocar mais servidores iguais para dividir o tráfego é escalar:', opcoes: ['Verticalmente', 'Horizontalmente', 'Diagonalmente'], correta: 1, explicacao: 'Horizontal = mais máquinas lado a lado. Vertical = trocar por uma máquina mais potente.' },
        { tipo: 'trabalho', html: 'Na prática, você não precisa dominar os três provedores. Empresas costumam usar um principal, e o conhecimento se transfere. Certificações iniciais (como AWS Cloud Practitioner ou Azure Fundamentals) são bem vistas em currículos de quem está começando.' }
      ]
    },
    {
      id: 'devops-3',
      titulo: 'Docker e contêineres',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Frase clássica de dev: "<em>na minha máquina funciona!</em>". O problema é que cada computador tem versões diferentes de programas e bibliotecas. O <strong>Docker</strong> resolve isso empacotando o sistema <em>junto com tudo de que ele precisa</em> para rodar.</p>` },
        { tipo: 'texto', html: `<p>Três conceitos-chave:</p>
<ul>
<li><strong>Dockerfile</strong>: um arquivo de texto com a "receita" para montar o pacote.</li>
<li><strong>Imagem</strong>: o pacote pronto, resultado da receita. É como um bolo congelado: sempre igual, pode ser copiado.</li>
<li><strong>Contêiner</strong>: uma imagem <em>em execução</em>. Da mesma imagem você pode rodar vários contêineres.</li>
</ul>
<p>Analogia de programação: a imagem é como uma <em>classe</em>, e o contêiner é como um <em>objeto</em> criado a partir dela.</p>` },
        { tipo: 'codigo', legenda: 'Dockerfile', codigo: `# Parte de uma imagem oficial que já tem o Node.js instalado
FROM node:20

# Pasta de trabalho dentro do contêiner
WORKDIR /app

# Copia a lista de dependências e instala
COPY package.json .
RUN npm install

# Copia o restante do código
COPY . .

# Porta em que o app escuta
EXPOSE 3000

# Comando que roda quando o contêiner inicia
CMD ["node", "servidor.js"]` },
        { tipo: 'texto', html: `<p>Cada linha do Dockerfile é uma instrução: <code>FROM</code> (de qual imagem partir), <code>WORKDIR</code> (pasta), <code>COPY</code> (copiar arquivos), <code>RUN</code> (executar comando ao <em>montar</em> a imagem), <code>EXPOSE</code> (porta) e <code>CMD</code> (comando ao <em>iniciar</em> o contêiner).</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `# Monta a imagem a partir do Dockerfile e dá um nome a ela
docker build -t minha-loja .

# Roda um contêiner, ligando a porta 3000 do PC à do contêiner
docker run -p 3000:3000 minha-loja

# Lista os contêineres em execução
docker ps

# Para um contêiner
docker stop <id-do-conteiner>` },
        { tipo: 'dica', html: 'Contêiner não é máquina virtual. Uma máquina virtual simula um computador inteiro, com sistema operacional próprio (pesada, minutos para iniciar). O contêiner compartilha o núcleo do sistema da máquina (leve, inicia em segundos).' },
        { tipo: 'texto', html: `<p>Sistemas reais têm várias peças (app, banco, cache). O <strong>Docker Compose</strong> sobe todas de uma vez com um arquivo <code>docker-compose.yml</code>. Em produção com muitos contêineres, usa-se um <strong>orquestrador</strong> como o <strong>Kubernetes</strong>, que reinicia contêineres que caem e distribui a carga.</p>` },
        { tipo: 'codigo', codigo: `// Analogia: imagem = classe, contêiner = objeto
class ImagemLoja {
  constructor(porta) { this.porta = porta; this.rodando = true; }
  status() { return 'Contêiner na porta ' + this.porta + (this.rodando ? ' rodando' : ' parado'); }
}

const c1 = new ImagemLoja(3000);
const c2 = new ImagemLoja(3001);
c2.rodando = false;
console.log(c1.status());
console.log(c2.status());`, executavel: true },
        { tipo: 'atencao', html: 'Não coloque senhas dentro do Dockerfile nem copie o arquivo <code>.env</code> para a imagem: quem tiver a imagem consegue lê-las. Use variáveis de ambiente na hora de rodar e um arquivo <code>.dockerignore</code> para deixar de fora o que não deve ir.' },
        { tipo: 'check', pergunta: 'Qual é a relação entre imagem e contêiner?', opcoes: ['São a mesma coisa', 'O contêiner é uma imagem em execução', 'A imagem é um contêiner parado para sempre'], correta: 1, explicacao: 'A imagem é o pacote (a receita pronta); o contêiner é uma instância rodando dessa imagem. Uma imagem pode gerar vários contêineres.' },
        { tipo: 'check', pergunta: 'Qual instrução do Dockerfile define a imagem de partida?', opcoes: ['CMD', 'RUN', 'FROM'], correta: 2, explicacao: 'FROM indica de qual imagem base começar (ex.: node:20). RUN executa comandos na montagem; CMD é o comando de início.' },
        { tipo: 'trabalho', html: 'Em muitas empresas, o primeiro dia de um dev novo é "rodar o projeto local". Com Docker Compose isso vira um único comando (<code>docker compose up</code>) em vez de um dia inteiro instalando coisas. Saber ler um Dockerfile já é exigido em vagas júnior.' }
      ]
    },
    {
      id: 'devops-4',
      titulo: 'CI/CD, monitoramento, versões e backups',
      minutos: 15,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>DevOps</strong> é uma cultura que une <em>Dev</em> (desenvolvimento) e <em>Ops</em> (operações, quem mantém os servidores) para entregar software com frequência e segurança. Sua peça central é a automação com <strong>CI/CD</strong>:</p>
<ul>
<li><strong>CI — Integração Contínua</strong>: a cada envio de código, um robô baixa o projeto, instala, roda os testes e avisa se algo quebrou.</li>
<li><strong>CD — Entrega/Implantação Contínua</strong>: se tudo passou, o robô prepara (entrega) ou já publica (implantação) a nova versão automaticamente.</li>
</ul>` },
        { tipo: 'texto', html: `<p>Uma das ferramentas mais populares é o <strong>GitHub Actions</strong>: você descreve em um arquivo YAML (formato de configuração baseado em indentação) os passos que devem rodar quando algo acontece no repositório. O conjunto de passos é chamado de <strong>pipeline</strong> ("esteira").</p>` },
        { tipo: 'codigo', legenda: 'YAML (.github/workflows/ci.yml)', codigo: `name: CI
on: [push, pull_request]      # quando rodar

jobs:
  testes:
    runs-on: ubuntu-latest      # máquina do GitHub
    steps:
      - uses: actions/checkout@v4   # baixa o código
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install
      - run: npm test              # se falhar, a pipeline fica vermelha` },
        { tipo: 'texto', html: `<p><strong>Logs e monitoramento.</strong> Em produção você não pode colocar um <code>console.log</code> e olhar a tela. O sistema grava <strong>logs</strong> (registros do que aconteceu, com data e nível: INFO, AVISO, ERRO) e ferramentas de <strong>monitoramento</strong> acompanham métricas (uso de CPU, tempo de resposta, taxa de erros) e disparam <strong>alertas</strong> quando algo foge do normal.</p>` },
        { tipo: 'codigo', codigo: `const logs = [
  '2026-03-01 10:00:01 INFO  Pedido 101 criado',
  '2026-03-01 10:00:05 ERRO  Falha ao cobrar pedido 102',
  '2026-03-01 10:00:09 INFO  Pedido 103 criado',
  '2026-03-01 10:01:12 ERRO  Tempo esgotado no banco'
];

const erros = logs.filter((linha) => linha.includes(' ERRO '));
const taxa = (erros.length / logs.length) * 100;
console.log('Erros encontrados:', erros.length);
console.log('Taxa de erro: ' + taxa + '%');
if (taxa > 10) console.log('ALERTA: chamar a pessoa de plantão!');`, executavel: true },
        { tipo: 'texto', html: `<p><strong>Versionamento semântico</strong> (<em>SemVer</em>) dá significado ao número da versão: <code>MAJOR.MINOR.PATCH</code>, por exemplo <code>2.4.1</code>.</p>
<ul>
<li><strong>MAJOR</strong> (maior): mudança que <em>quebra compatibilidade</em> (quem usava precisa adaptar). <code>2.4.1 → 3.0.0</code></li>
<li><strong>MINOR</strong> (menor): funcionalidade nova compatível. <code>2.4.1 → 2.5.0</code></li>
<li><strong>PATCH</strong> (correção): conserto de bug compatível. <code>2.4.1 → 2.4.2</code></li>
</ul>
<p>Repare: ao subir um número, os da direita voltam a zero.</p>` },
        { tipo: 'atencao', html: 'Versões não se comparam como texto! Como texto, "1.10.0" vem antes de "1.9.0" (porque o caractere "1" é menor que "9"). É preciso separar as partes e comparar como números: 10 &gt; 9.' },
        { tipo: 'texto', html: `<p><strong>Backups</strong> (cópias de segurança) protegem contra exclusões acidentais, ataques e falhas. A regra clássica é a <strong>3-2-1</strong>: <strong>3</strong> cópias dos dados, em <strong>2</strong> tipos de mídia diferentes, sendo <strong>1</strong> fora do local (outra região ou outro provedor). E o mais esquecido: <strong>teste a restauração</strong>. Backup que nunca foi restaurado é só uma esperança.</p>` },
        { tipo: 'check', pergunta: 'Uma biblioteca na versão 4.2.7 recebeu apenas a correção de um bug. Qual será a nova versão?', opcoes: ['5.0.0', '4.3.0', '4.2.8'], correta: 2, explicacao: 'Correção de bug compatível incrementa o PATCH: 4.2.7 → 4.2.8.' },
        { tipo: 'check', pergunta: 'O que a Integração Contínua (CI) faz a cada envio de código?', opcoes: ['Monta e roda os testes automaticamente', 'Apaga o código antigo', 'Escreve o código sozinha'], correta: 0, explicacao: 'CI integra o código com frequência e verifica automaticamente (build e testes), avisando cedo quando algo quebra.' },
        { tipo: 'trabalho', html: 'Em muitas empresas existe o <strong>plantão</strong> (<em>on-call</em>): uma pessoa do time fica responsável por responder alertas fora do horário. Por isso logs claros ("Falha ao cobrar pedido 102: cartão recusado") valem ouro — quem acorda às 3h precisa entender rápido o que aconteceu.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'O que é deploy?', opcoes: ['Escrever testes automatizados', 'Publicar uma versão do sistema num ambiente, como produção', 'Apagar arquivos temporários', 'Criar um repositório no GitHub'], correta: 1, explicacao: 'Deploy (implantação) é colocar uma versão do sistema para rodar num ambiente. As outras são atividades diferentes.', dificuldade: 1 },
    { pergunta: 'Qual ambiente é usado por clientes reais, com dados reais?', opcoes: ['Desenvolvimento', 'Homologação', 'Produção', 'Local'], correta: 2, explicacao: 'Produção é o sistema "de verdade". Desenvolvimento e homologação servem para programar e testar antes.', dificuldade: 1 },
    { pergunta: 'Gmail e Google Docs, usados diretamente pelo navegador, são exemplos de:', opcoes: ['SaaS', 'IaaS', 'PaaS', 'Docker'], correta: 0, explicacao: 'SaaS (software como serviço): programa pronto para usar. IaaS e PaaS são para quem vai rodar o próprio sistema.', dificuldade: 1 },
    { pergunta: 'Qual destes NÃO é um grande provedor de nuvem?', opcoes: ['AWS', 'Azure', 'GCP', 'Git'], correta: 3, explicacao: 'Git é um sistema de controle de versões. AWS (Amazon), Azure (Microsoft) e GCP (Google) são provedores de nuvem.', dificuldade: 1 },
    { pergunta: 'Em versionamento semântico, o que indica o primeiro número (MAJOR)?', opcoes: ['Correção de bug', 'Mudança que quebra compatibilidade', 'Nova funcionalidade compatível', 'Número de commits'], correta: 1, explicacao: 'MAJOR sobe quando há mudança incompatível. MINOR = funcionalidade nova compatível; PATCH = correção.', dificuldade: 1 },
    { pergunta: 'Qual arquivo contém a "receita" para montar uma imagem Docker?', opcoes: ['package.json', 'index.html', 'README.md', 'Dockerfile'], correta: 3, explicacao: 'O Dockerfile descreve passo a passo como montar a imagem.', dificuldade: 1 },
    { pergunta: 'Para que servem os logs?', opcoes: ['Registrar o que aconteceu no sistema para investigar problemas', 'Deixar o sistema mais rápido', 'Guardar a senha dos usuários', 'Substituir os testes'], correta: 0, explicacao: 'Logs são o "diário" do sistema e ajudam a investigar erros. Nunca devem conter senhas.', dificuldade: 1 },
    { pergunta: 'Na regra de backup 3-2-1, o que significa o "1"?', opcoes: ['Um backup por ano', 'Uma pessoa responsável', 'Uma cópia fora do local principal', 'Um único arquivo compactado'], correta: 2, explicacao: '3 cópias, 2 mídias diferentes, 1 fora do local (outra região/provedor), para sobreviver a desastres no local principal.', dificuldade: 1 },
    { pergunta: 'A versão 1.4.9 de uma API ganhou um novo endpoint, sem quebrar nada. Qual a nova versão?', opcoes: ['1.4.10', '1.5.0', '2.0.0', '1.5.9'], correta: 1, explicacao: 'Funcionalidade nova compatível sobe o MINOR e zera o PATCH: 1.5.0.', dificuldade: 2 },
    { pergunta: 'Qual a diferença principal entre contêiner e máquina virtual?', opcoes: ['Contêiner compartilha o núcleo do sistema da máquina e é mais leve; VM simula um computador inteiro', 'Não há diferença', 'VM é sempre mais rápida para iniciar', 'Contêiner só roda no Windows'], correta: 0, explicacao: 'Contêineres são leves e iniciam em segundos por compartilharem o núcleo (kernel). VMs incluem um sistema operacional completo.', dificuldade: 2 },
    { pergunta: 'Em um Dockerfile, qual a diferença entre RUN e CMD?', opcoes: ['São sinônimos', 'CMD roda na montagem; RUN ao iniciar', 'RUN roda ao montar a imagem; CMD define o comando ao iniciar o contêiner', 'RUN só aceita comandos do Windows'], correta: 2, explicacao: 'RUN executa durante o build (ex.: npm install). CMD é o comando padrão quando o contêiner é iniciado.', dificuldade: 2 },
    { pergunta: 'O que acontece numa pipeline de CI quando um teste falha?', opcoes: ['O código é publicado mesmo assim', 'A pipeline fica com status de falha e o time é avisado', 'O GitHub apaga o repositório', 'O teste é ignorado automaticamente'], correta: 1, explicacao: 'O objetivo da CI é detectar problemas cedo: a pipeline falha (fica "vermelha") e bloqueia a integração/publicação até correção.', dificuldade: 2 },
    { pergunta: 'Sua empresa quer liberar uma versão nova primeiro para 5% dos usuários e observar antes de liberar para todos. Que estratégia é essa?', opcoes: ['Backup', 'Rollback', 'Canary', 'IaaS'], correta: 2, explicacao: 'Canary release: um grupo pequeno recebe primeiro, como o canário que os mineiros levavam para detectar perigo.', dificuldade: 2 },
    { pergunta: 'Por que senhas e chaves de API devem ficar em variáveis de ambiente, e não no código?', opcoes: ['Porque variáveis de ambiente são mais rápidas', 'Para não ficarem expostas no repositório e poderem mudar por ambiente', 'Porque o JavaScript não aceita textos longos', 'Não há motivo, é só costume'], correta: 1, explicacao: 'Código vai para o Git e pode ser visto por muita gente; além disso, cada ambiente tem suas próprias credenciais.', dificuldade: 2 },
    { pergunta: 'Durante a Black Friday, o sistema passou de 2 para 10 servidores iguais. Isso é:', opcoes: ['Escala vertical', 'Rollback', 'Escala horizontal', 'Versionamento'], correta: 2, explicacao: 'Adicionar mais máquinas é escalar horizontalmente. Trocar por uma máquina maior seria vertical.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>const v = "3.9.2".split(".").map(Number);\nv[1]++;\nv[2] = 0;\nconsole.log(v.join("."));</code></pre>', opcoes: ['3.10.0', '3.9.3', '4.0.0', '3.10.2'], correta: 0, explicacao: 'Separa em [3, 9, 2], soma 1 no MINOR (10) e zera o PATCH: "3.10.0". É exatamente o incremento de MINOR.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre><code>console.log("1.10.0" &gt; "1.9.0");</code></pre>', opcoes: ['true', 'Um erro', 'undefined', 'false'], correta: 3, explicacao: 'Comparando como texto, caractere a caractere, "1" (de 10) é menor que "9", então dá false — mesmo 1.10.0 sendo a versão mais nova. Por isso versões devem ser comparadas parte a parte como números.', dificuldade: 3 },
    { pergunta: 'Uma empresa faz backup diário automático há 2 anos, mas nunca testou restaurar. Qual o maior risco?', opcoes: ['Gastar muito espaço', 'Descobrir só na emergência que os backups estão corrompidos ou incompletos', 'O backup deixar o sistema lento', 'Nenhum, backup automático é garantido'], correta: 1, explicacao: 'Backup não testado pode falhar justamente quando mais se precisa. Testes periódicos de restauração são parte do processo.', dificuldade: 3 },
    { pergunta: 'Qual a diferença entre Entrega Contínua e Implantação Contínua?', opcoes: ['Nenhuma', 'Na Entrega, a versão fica pronta e alguém aprova a publicação; na Implantação, ela vai para produção automaticamente', 'Entrega é só para apps de celular', 'Implantação Contínua não usa testes'], correta: 1, explicacao: 'Ambas automatizam até a versão estar pronta; a Implantação Contínua dá o passo final para produção sem aprovação manual, o que exige testes muito confiáveis.', dificuldade: 3 },
    { pergunta: 'Uma biblioteca mudou o nome de uma função pública, e quem a usava precisa alterar o próprio código. Partindo de 2.7.3, a versão correta é:', opcoes: ['2.7.4', '2.8.0', '3.0.0', '2.8.3'], correta: 2, explicacao: 'Renomear função pública quebra compatibilidade, então é MAJOR: 3.0.0 (MINOR e PATCH zeram).', dificuldade: 3 }
  ],
  desafios: [
    {
      id: 'devops-d1',
      titulo: 'Qual versão é mais nova?',
      enunciado: `<p>Escreva <code>compararVersoes(a, b)</code> que recebe duas versões semânticas no formato <code>"MAJOR.MINOR.PATCH"</code> e retorna:</p>
<ul><li><code>-1</code> se <code>a</code> for mais antiga que <code>b</code></li><li><code>0</code> se forem iguais</li><li><code>1</code> se <code>a</code> for mais nova</li></ul>
<p>Atenção: <code>"1.10.0"</code> é mais nova que <code>"1.9.0"</code>.</p>`,
      codigoInicial: `function compararVersoes(a, b) {
  // dica: "1.2.3".split(".") => ["1", "2", "3"]
  return 0;
}`,
      nomeFuncao: 'compararVersoes',
      testes: [
        { entrada: ['1.0.0', '2.0.0'], esperado: -1 },
        { entrada: ['1.10.0', '1.9.0'], esperado: 1 },
        { entrada: ['3.4.5', '3.4.5'], esperado: 0 },
        { entrada: ['2.0.1', '2.0.0'], esperado: 1 },
        { entrada: ['0.9.9', '1.0.0'], esperado: -1 }
      ],
      dica: 'Transforme cada versão em lista de números com <code>split(".").map(Number)</code> e compare posição por posição: MAJOR, depois MINOR, depois PATCH. Na primeira diferença, já dá para responder.',
      solucao: `function compararVersoes(a, b) {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    if (pa[i] > pb[i]) return 1;
    if (pa[i] < pb[i]) return -1;
  }
  return 0;
}`
    },
    {
      id: 'devops-d2',
      titulo: 'Próxima versão',
      enunciado: `<p>Escreva <code>proximaVersao(versao, tipo)</code>, onde <code>tipo</code> é <code>"major"</code>, <code>"minor"</code> ou <code>"patch"</code>. Retorne a nova versão como texto, lembrando de <strong>zerar</strong> as partes à direita da que subiu.</p>
<p>Exemplo: <code>proximaVersao("1.4.2", "minor")</code> → <code>"1.5.0"</code>.</p>`,
      codigoInicial: `function proximaVersao(versao, tipo) {
  let [major, minor, patch] = versao.split('.').map(Number);
  // seu código aqui
  return versao;
}`,
      nomeFuncao: 'proximaVersao',
      testes: [
        { entrada: ['1.4.2', 'patch'], esperado: '1.4.3' },
        { entrada: ['1.4.2', 'minor'], esperado: '1.5.0' },
        { entrada: ['1.4.2', 'major'], esperado: '2.0.0' },
        { entrada: ['0.9.9', 'patch'], esperado: '0.9.10' },
        { entrada: ['2.9.0', 'minor'], esperado: '2.10.0' }
      ],
      dica: 'Use if para cada tipo. No "major": soma 1 em major e zera minor e patch. No "minor": soma 1 em minor e zera patch. Junte com <code>[major, minor, patch].join(".")</code>.',
      solucao: `function proximaVersao(versao, tipo) {
  let [major, minor, patch] = versao.split('.').map(Number);
  if (tipo === 'major') { major++; minor = 0; patch = 0; }
  else if (tipo === 'minor') { minor++; patch = 0; }
  else if (tipo === 'patch') { patch++; }
  return [major, minor, patch].join('.');
}`
    }
  ],
  flashcards: [
    { frente: 'Deploy', verso: 'Implantação: publicar uma versão do sistema em um ambiente (por exemplo, produção).' },
    { frente: 'Ambientes', verso: 'Desenvolvimento (programar), homologação (ensaio/aprovação) e produção (clientes reais).' },
    { frente: 'Rollback', verso: 'Voltar para a versão anterior quando um deploy dá problema.' },
    { frente: 'IaaS / PaaS / SaaS', verso: 'Infraestrutura (máquina crua), Plataforma (só envia o código) e Software (programa pronto) como serviço.' },
    { frente: 'Escala horizontal x vertical', verso: 'Horizontal: mais máquinas. Vertical: máquina mais potente.' },
    { frente: 'Imagem Docker', verso: 'Pacote pronto e imutável com o app e tudo que ele precisa, gerado a partir do Dockerfile.' },
    { frente: 'Contêiner', verso: 'Uma imagem em execução. Leve, isolado e inicia em segundos.' },
    { frente: 'CI (Integração Contínua)', verso: 'A cada envio de código, um robô monta o projeto e roda os testes automaticamente.' },
    { frente: 'CD (Entrega/Implantação Contínua)', verso: 'Automatiza a preparação e/ou publicação da versão quando a CI passa.' },
    { frente: 'MAJOR.MINOR.PATCH', verso: 'Quebra compatibilidade . funcionalidade nova compatível . correção de bug.' },
    { frente: 'Monitoramento', verso: 'Acompanhar métricas (CPU, erros, tempo de resposta) e disparar alertas quando algo foge do normal.' },
    { frente: 'Regra 3-2-1 de backup', verso: '3 cópias, em 2 mídias diferentes, 1 fora do local. E testar a restauração!' }
  ]
});
