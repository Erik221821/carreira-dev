registrarDisciplina({
  id: 'bash',
  nome: 'Shell Script (Bash)',
  semestre: 2,
  nivel: 1,
  icone: '🐚',
  eletiva: true,
  linguagem: 'Bash',
  resumo: 'Automatize tarefas repetitivas do terminal escrevendo scripts em Bash: backups, renomear arquivos, procurar textos em logs e muito mais.',
  aulas: [
    {
      id: 'bash-1',
      titulo: 'Seu primeiro script: echo, variáveis e argumentos',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Quando você digita comandos no terminal (<code>ls</code>, <code>cd</code>, <code>mkdir</code>), quem entende esses comandos é o <strong>shell</strong> — o "intérprete" do terminal. O shell mais comum no Linux e no macOS antigo é o <strong>Bash</strong>.</p>
<p>Um <strong>script</strong> (roteiro) é simplesmente um arquivo de texto com vários comandos, um embaixo do outro. Em vez de digitar 10 comandos toda vez, você escreve uma vez no arquivo e manda o Bash executar tudo de uma vez. É como uma receita que o terminal segue sozinho.</p>` },
        { tipo: 'codigo', legenda: 'Bash', codigo: `#!/bin/bash
# Meu primeiro script (arquivo: ola.sh)
echo "Olá, mundo!"
echo "Hoje é:"
date` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá, mundo!
Hoje é:
qua 23 dez 2026 10:15:00 -03` },
        { tipo: 'texto', html: `<p>Linha por linha:</p>
<ul>
<li><code>#!/bin/bash</code> é o <strong>shebang</strong>: a primeira linha diz ao sistema "use o programa /bin/bash para rodar este arquivo".</li>
<li>Linhas que começam com <code>#</code> (fora o shebang) são <strong>comentários</strong>, como <code>//</code> no JavaScript.</li>
<li><code>echo</code> mostra um texto na tela — é o <code>console.log</code> do Bash.</li>
</ul>` },
        { tipo: 'texto', html: `<p>Para rodar o script, primeiro você dá <strong>permissão de execução</strong> ao arquivo com <code>chmod +x</code> (chmod = "change mode", mudar permissões). Depois executa com <code>./</code> na frente do nome (o <code>./</code> significa "o arquivo desta pasta").</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `chmod +x ola.sh   # dá permissão de execução (só uma vez)
./ola.sh          # roda o script
bash ola.sh       # outra forma: chamar o bash direto` },
        { tipo: 'texto', html: `<p><strong>Variáveis</strong> no Bash não têm <code>let</code> nem tipo. Você cria com <code>nome=valor</code> e lê colocando <code>$</code> na frente: <code>$nome</code>.</p>` },
        { tipo: 'codigo', legenda: 'Bash', codigo: `#!/bin/bash
nome="Bia"
curso="ADS"
echo "Olá, $nome! Bem-vinda ao curso de $curso."` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá, Bia! Bem-vinda ao curso de ADS.` },
        { tipo: 'atencao', html: 'O erro número 1 do Bash: colocar espaço em volta do <code>=</code>. <code>nome = "Bia"</code> dá erro ("comando nome não encontrado"), porque o Bash acha que <code>nome</code> é um comando. O certo é colado: <code>nome="Bia"</code>.' },
        { tipo: 'codigo', codigo: `// Em JavaScript seria assim:
let nome = "Bia";
let curso = "ADS";
console.log(\`Olá, \${nome}! Bem-vinda ao curso de \${curso}.\`);`, executavel: true },
        { tipo: 'texto', html: `<p><strong>Argumentos</strong>: o que você escreve depois do nome do script chega dentro dele como <code>$1</code> (o primeiro), <code>$2</code> (o segundo) e assim por diante. <code>$#</code> diz quantos argumentos vieram. Já o comando <code>read</code> pausa o script e <strong>lê o que a pessoa digitar</strong>, guardando numa variável.</p>` },
        { tipo: 'codigo', legenda: 'Bash', codigo: `#!/bin/bash
# arquivo: saudacao.sh   uso: ./saudacao.sh Ana
echo "Primeiro argumento: $1"
read -p "Qual sua cidade? " cidade
echo "$1 mora em $cidade."` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `$ ./saudacao.sh Ana
Primeiro argumento: Ana
Qual sua cidade? Recife
Ana mora em Recife.` },
        { tipo: 'check', pergunta: 'Qual linha cria a variável corretamente no Bash?', opcoes: ['let idade = 20', 'idade = 20', 'idade=20'], correta: 2, explicacao: 'No Bash não existe let e não pode haver espaço em volta do =. O certo é idade=20.' },
        { tipo: 'trabalho', html: 'Em empresas, scripts Bash estão por todo lado: para instalar dependências, preparar um servidor, rodar os testes antes de um <em>deploy</em> (publicar o sistema). Saber ler um <code>.sh</code> evita muita dor de cabeça quando algo quebra no servidor.' }
      ]
    },
    {
      id: 'bash-2',
      titulo: 'Decisões, laços, pipes e redirecionamento',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>O <code>if</code> do Bash usa colchetes <code>[ ]</code> para testar condições e termina com <code>fi</code> ("if" ao contrário). Atenção aos <strong>espaços obrigatórios</strong> dentro dos colchetes.</p>` },
        { tipo: 'codigo', legenda: 'Bash', codigo: `#!/bin/bash
idade=$1
if [ "$idade" -ge 18 ]; then
  echo "Maior de idade"
else
  echo "Menor de idade"
fi` },
        { tipo: 'texto', html: `<p>Para números, o Bash usa siglas em inglês no lugar de <code>&gt;</code> e <code>&lt;</code>:</p>
<table>
<tr><th>Bash</th><th>Significado</th><th>JavaScript</th></tr>
<tr><td><code>-eq</code></td><td>igual (equal)</td><td><code>===</code></td></tr>
<tr><td><code>-ne</code></td><td>diferente (not equal)</td><td><code>!==</code></td></tr>
<tr><td><code>-gt</code> / <code>-lt</code></td><td>maior / menor (greater / less than)</td><td><code>&gt;</code> / <code>&lt;</code></td></tr>
<tr><td><code>-ge</code> / <code>-le</code></td><td>maior ou igual / menor ou igual</td><td><code>&gt;=</code> / <code>&lt;=</code></td></tr>
</table>
<p>Para textos, use <code>=</code> (igual) e <code>!=</code> (diferente) dentro dos colchetes.</p>` },
        { tipo: 'texto', html: `<p>O Bash também tem <strong>testes de arquivo</strong>, muito úteis em automações:</p>
<ul>
<li><code>-f arquivo</code> — existe e é um arquivo comum?</li>
<li><code>-d pasta</code> — existe e é uma pasta (diretório)?</li>
<li><code>-e caminho</code> — existe (qualquer tipo)?</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Bash', codigo: `#!/bin/bash
if [ -d "backup" ]; then
  echo "A pasta backup já existe"
else
  mkdir backup
  echo "Pasta backup criada"
fi` },
        { tipo: 'atencao', html: 'Escrever <code>[$idade -ge 18]</code> sem espaços dá erro. O <code>[</code> é, na verdade, um comando, então precisa de espaço depois dele e antes do <code>]</code>. E coloque as variáveis entre aspas (<code>"$idade"</code>) para não quebrar quando estiverem vazias ou tiverem espaços.' },
        { tipo: 'texto', html: `<p><strong>Laços</strong>: o <code>for</code> percorre uma lista (como o <code>for...of</code> do JavaScript) e o <code>while</code> repete enquanto a condição for verdadeira. Ambos usam <code>do</code> ... <code>done</code>.</p>` },
        { tipo: 'codigo', legenda: 'Bash', codigo: `#!/bin/bash
for fruta in maçã banana uva; do
  echo "Fruta: $fruta"
done

contador=1
while [ $contador -le 3 ]; do
  echo "Volta $contador"
  contador=$((contador + 1))
done` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Fruta: maçã
Fruta: banana
Fruta: uva
Volta 1
Volta 2
Volta 3` },
        { tipo: 'dica', html: 'Contas no Bash ficam dentro de <code>$(( ))</code>: <code>$((2 + 3))</code> vale 5. Já <code>$( comando )</code>, com um parêntese só, roda um comando e usa a saída dele como valor: <code>hoje=$(date +%F)</code>.' },
        { tipo: 'check', pergunta: 'Como se fecha um bloco if no Bash?', opcoes: ['end', 'fi', '}'], correta: 1, explicacao: 'O if termina com fi (if ao contrário). Os laços terminam com done.' },
        { tipo: 'texto', html: `<p>O <strong>pipe</strong> <code>|</code> (barra vertical) liga comandos: a saída de um vira a entrada do próximo, como um cano levando água de uma máquina para outra. O <code>grep</code> filtra linhas que contêm um texto. Já o <strong>redirecionamento</strong> manda a saída para um arquivo: <code>&gt;</code> <strong>sobrescreve</strong> o arquivo e <code>&gt;&gt;</code> <strong>acrescenta</strong> no final.</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `cat servidor.log | grep "ERRO"          # só as linhas com ERRO
grep "ERRO" servidor.log | wc -l        # conta quantas linhas de erro
echo "início" > relatorio.txt           # cria/sobrescreve o arquivo
grep "ERRO" servidor.log >> relatorio.txt  # acrescenta no final` },
        { tipo: 'codigo', codigo: `// A ideia do pipe lembra encadear métodos em JavaScript:
const linhas = ["INFO ok", "ERRO falhou", "INFO ok", "ERRO timeout"];
const erros = linhas.filter(l => l.includes("ERRO"));  // como o grep
console.log(erros.length);                                // como o wc -l`, executavel: true },
        { tipo: 'trabalho', html: 'Quando o sistema cai em produção, uma das primeiras coisas que o time faz é algo como <code>grep "ERROR" app.log | tail -20</code> para ver os últimos erros. Pipes e grep são ferramentas do dia a dia de quem dá suporte e de quem cuida de servidores.' }
      ]
    },
    {
      id: 'bash-3',
      titulo: 'Automações do dia a dia e cron',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Agora vamos juntar tudo em scripts úteis de verdade. O primeiro: um <strong>backup</strong> (cópia de segurança) de uma pasta, com a data no nome do arquivo.</p>` },
        { tipo: 'codigo', legenda: 'Bash', codigo: `#!/bin/bash
# backup.sh — compacta a pasta "documentos" com a data de hoje
origem="documentos"
destino="backups"
data=$(date +%Y-%m-%d)

if [ ! -d "$origem" ]; then
  echo "Pasta $origem não encontrada!"
  exit 1
fi

mkdir -p "$destino"
tar -czf "$destino/backup-$data.tar.gz" "$origem"
echo "Backup salvo em $destino/backup-$data.tar.gz"` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Backup salvo em backups/backup-2026-12-23.tar.gz` },
        { tipo: 'texto', html: `<p>Novidades aí:</p>
<ul>
<li><code>!</code> inverte o teste: <code>[ ! -d pasta ]</code> = "se a pasta NÃO existe".</li>
<li><code>exit 1</code> encerra o script com <strong>código de erro</strong>. Por convenção, <code>0</code> significa sucesso e qualquer outro número significa falha.</li>
<li><code>mkdir -p</code> cria a pasta só se ela não existir (sem dar erro).</li>
<li><code>tar -czf</code> junta e compacta arquivos num só (como um .zip).</li>
</ul>` },
        { tipo: 'check', pergunta: 'Por convenção, qual código de saída indica que o script terminou com SUCESSO?', opcoes: ['0', '1', '-1'], correta: 0, explicacao: 'No mundo Unix, 0 = deu tudo certo. Qualquer valor diferente de zero indica algum tipo de erro.' },
        { tipo: 'texto', html: `<p>Segundo exemplo: <strong>renomear vários arquivos</strong> de uma vez. O <code>*</code> é um curinga que significa "qualquer coisa", então <code>*.jpeg</code> pega todos os arquivos terminados em .jpeg.</p>` },
        { tipo: 'codigo', legenda: 'Bash', codigo: `#!/bin/bash
# troca a extensão .jpeg por .jpg em todos os arquivos da pasta
for arquivo in *.jpeg; do
  novo="\${arquivo%.jpeg}.jpg"
  mv "$arquivo" "$novo"
  echo "$arquivo -> $novo"
done` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `praia.jpeg -> praia.jpg
festa.jpeg -> festa.jpg` },
        { tipo: 'dica', html: '<code>\${arquivo%.jpeg}</code> remove o final ".jpeg" do texto guardado em <code>arquivo</code>. Antes de rodar um script que renomeia ou apaga coisas, teste trocando o <code>mv</code> por <code>echo mv</code>: assim ele só mostra o que faria, sem fazer.' },
        { tipo: 'atencao', html: 'Cuidado com <code>rm</code> (apagar) em scripts: no terminal não existe lixeira. Um <code>rm -rf "$pasta/"*</code> com a variável vazia pode apagar o lugar errado. Sempre confira se a variável tem valor antes de apagar.' },
        { tipo: 'texto', html: `<p>Por último, o <strong>cron</strong>: um serviço do Linux que roda comandos em horários marcados, como um despertador para scripts. Você edita a agenda com <code>crontab -e</code>. Cada linha tem 5 campos de tempo e depois o comando:</p>
<p><code>minuto hora dia-do-mês mês dia-da-semana comando</code></p>
<p>Um <code>*</code> num campo significa "qualquer valor".</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `# roda o backup todo dia às 2h da manhã
0 2 * * * /home/bia/backup.sh

# roda a cada segunda-feira às 8h30 (1 = segunda)
30 8 * * 1 /home/bia/relatorio.sh` },
        { tipo: 'check', pergunta: 'Na linha de cron "0 2 * * *", quando o comando roda?', opcoes: ['A cada 2 minutos', 'Todo dia às 2h00', 'Dia 2 de cada mês'], correta: 1, explicacao: 'Os campos são minuto (0), hora (2), dia, mês, dia da semana. Com os três últimos em *, roda todo dia às 02:00.' },
        { tipo: 'trabalho', html: 'Backups noturnos, limpeza de arquivos temporários, envio de relatórios por e-mail toda segunda: muita empresa ainda roda essas tarefas com scripts Bash agendados no cron. Em ferramentas modernas de CI/CD (automação de testes e publicação, como GitHub Actions), os passos também são, em boa parte, comandos de shell.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Para que serve a linha <code>#!/bin/bash</code> no topo de um script?', opcoes: ['É um comentário sem efeito', 'Indica qual programa deve executar o arquivo (shebang)', 'Apaga o arquivo depois de executar', 'Dá permissão de execução'], correta: 1, explicacao: 'É o shebang: diz ao sistema para usar /bin/bash. Ela não dá permissão (isso é o chmod +x) e, apesar de começar com #, tem efeito especial na primeira linha.', dificuldade: 1 },
    { pergunta: 'Qual comando dá permissão de execução ao arquivo <code>deploy.sh</code>?', opcoes: ['run deploy.sh', 'exec deploy.sh', 'chmod +x deploy.sh', 'chown deploy.sh'], correta: 2, explicacao: 'chmod +x adiciona a permissão de execução. chown muda o dono do arquivo; run e exec não fazem isso.', dificuldade: 1 },
    { pergunta: 'Qual comando do Bash equivale ao <code>console.log</code> do JavaScript?', opcoes: ['print', 'echo', 'say', 'log'], correta: 1, explicacao: 'echo mostra texto na tela. print, say e log não são o comando padrão do Bash para isso.', dificuldade: 1 },
    { pergunta: 'Por que <code>nome = "Ana"</code> dá erro no Bash?', opcoes: ['Porque faltou o let', 'Porque textos não podem ter aspas', 'Porque não pode haver espaço em volta do =', 'Porque variáveis precisam começar com $'], correta: 2, explicacao: 'Com espaços, o Bash entende "nome" como um comando. O certo é nome="Ana". Não existe let, aspas são permitidas e o $ só é usado para LER a variável.', dificuldade: 1 },
    { pergunta: 'Ao rodar <code>./script.sh banana maçã</code>, o que vale <code>$2</code> dentro do script?', opcoes: ['banana', 'maçã', './script.sh', '2'], correta: 1, explicacao: '$1 é o primeiro argumento (banana) e $2 o segundo (maçã). $0 seria o nome do script.', dificuldade: 1 },
    { pergunta: 'O que faz <code>read nome</code>?', opcoes: ['Lê um arquivo chamado nome', 'Espera a pessoa digitar e guarda o texto na variável nome', 'Mostra o conteúdo da variável nome', 'Apaga a variável nome'], correta: 1, explicacao: 'read lê uma linha digitada e guarda na variável. Para ler arquivo usaríamos cat; para mostrar, echo.', dificuldade: 1 },
    { pergunta: 'Qual teste verifica se <code>dados</code> é uma PASTA existente?', opcoes: ['[ -f dados ]', '[ -d dados ]', '[ -p dados ]', '[ dados ]'], correta: 1, explicacao: '-d testa diretório (pasta). -f testa arquivo comum. -p testa um tipo especial (pipe nomeado) e [ dados ] só testa se o texto não é vazio.', dificuldade: 2 },
    { pergunta: 'Qual a diferença entre <code>&gt;</code> e <code>&gt;&gt;</code>?', opcoes: ['Nenhuma', '&gt; sobrescreve o arquivo; &gt;&gt; acrescenta no final', '&gt; acrescenta; &gt;&gt; sobrescreve', '&gt;&gt; compara se é muito maior'], correta: 1, explicacao: 'Um sinal sobrescreve o arquivo inteiro; dois sinais adicionam ao final, preservando o que já existia.', dificuldade: 1 },
    { pergunta: 'O que faz <code>cat vendas.txt | grep "pix"</code>?', opcoes: ['Apaga as linhas com "pix"', 'Mostra só as linhas de vendas.txt que contêm "pix"', 'Cria um arquivo chamado pix', 'Conta quantas palavras há no arquivo'], correta: 1, explicacao: 'O pipe leva o conteúdo do arquivo para o grep, que filtra as linhas que contêm o texto. Ele não altera nem cria arquivos.', dificuldade: 2 },
    { pergunta: 'O que este script imprime?<pre>x=5\nif [ $x -gt 3 ]; then\n  echo "grande"\nelse\n  echo "pequeno"\nfi</pre>', opcoes: ['pequeno', 'grande', 'grande pequeno', 'Dá erro'], correta: 1, explicacao: '-gt significa "maior que". Como 5 &gt; 3, entra no then e imprime grande.', dificuldade: 2 },
    { pergunta: 'Quantas linhas este laço imprime?<pre>for i in a b c d; do\n  echo $i\ndone</pre>', opcoes: ['1', '3', '4', 'Infinitas'], correta: 2, explicacao: 'O for percorre os 4 itens da lista (a, b, c, d) e imprime um por linha.', dificuldade: 2 },
    { pergunta: 'Qual o valor de <code>total</code> depois de <code>total=$((4 * 3 + 1))</code>?', opcoes: ['4 * 3 + 1', '13', '16', '431'], correta: 1, explicacao: '$(( )) faz contas com precedência normal: 4*3 = 12, +1 = 13. Sem $(( )) o texto seria guardado literalmente.', dificuldade: 2 },
    { pergunta: 'Num script, <code>exit 1</code> significa:', opcoes: ['Terminou com sucesso', 'Terminou indicando erro', 'Reinicia o script', 'Pula para a linha 1'], correta: 1, explicacao: 'Por convenção, 0 é sucesso e qualquer valor diferente de zero indica erro. exit não reinicia nem pula linhas.', dificuldade: 2 },
    { pergunta: 'Qual linha de cron roda <code>limpa.sh</code> toda sexta-feira às 18h00? (domingo = 0)', opcoes: ['18 0 * * 5 limpa.sh', '0 18 5 * * limpa.sh', '0 18 * * 5 limpa.sh', '* 18 * * 5 limpa.sh'], correta: 2, explicacao: 'Ordem: minuto hora dia-do-mês mês dia-da-semana. 0 18 * * 5 = às 18:00 de sexta. A opção com 5 no terceiro campo seria todo dia 5 do mês; com * no minuto rodaria a cada minuto entre 18:00 e 18:59.', dificuldade: 3 },
    { pergunta: 'O que este trecho imprime se a pasta <code>fotos</code> NÃO existir?<pre>if [ ! -d fotos ]; then\n  echo "faltando"\nfi\necho "fim"</pre>', opcoes: ['Só "fim"', '"faltando" e depois "fim"', 'Só "faltando"', 'Nada, dá erro'], correta: 1, explicacao: 'O ! inverte o teste: "se NÃO é pasta". Como fotos não existe, imprime faltando; depois do fi, sempre imprime fim.', dificuldade: 3 }
  ],
  desafios: [],
  praticas: [
    {
      id: 'bash-p1',
      titulo: 'Script de saudação',
      enunciado: '<p>Complete o script: a primeira linha deve indicar o Bash, depois leia o nome digitado e mostre a saudação.</p>',
      legenda: 'Bash',
      codigo: '#![[0]]\n[[1]] -p "Seu nome? " nome\n[[2]] "Olá, $nome!"',
      respostas: [['/bin/bash'], ['read'], ['echo']],
      explicacao: 'O shebang #!/bin/bash escolhe o interpretador, read lê o que foi digitado e echo mostra na tela.'
    },
    {
      id: 'bash-p2',
      titulo: 'Criar a pasta se não existir',
      enunciado: '<p>Complete para criar a pasta <code>logs</code> apenas quando ela ainda não existe.</p>',
      legenda: 'Bash',
      codigo: 'if [ ! [[0]] logs ]; [[1]]\n  mkdir logs\n[[2]]',
      respostas: [['-d'], ['then'], ['fi']],
      explicacao: '-d testa se é uma pasta (o ! inverte), o bloco do if começa com then e termina com fi.'
    },
    {
      id: 'bash-p3',
      titulo: 'Filtrar erros e salvar num relatório',
      enunciado: '<p>Complete para percorrer os arquivos <code>.log</code>, filtrar as linhas com ERRO e ACRESCENTAR no arquivo <code>erros.txt</code> sem apagar o que já existe.</p>',
      legenda: 'Bash',
      codigo: 'for arq in *.log; [[0]]\n  cat "$arq" [[1]] [[2]] "ERRO" [[3]] erros.txt\n[[4]]',
      respostas: [['do'], ['|'], ['grep'], ['>>'], ['done']],
      explicacao: 'O laço usa do ... done; o pipe | manda o conteúdo para o grep, que filtra; >> acrescenta no final do arquivo (> apagaria o conteúdo anterior).'
    }
  ],
  flashcards: [
    { frente: 'Shebang', verso: 'Primeira linha do script (#!/bin/bash) que indica qual programa vai executá-lo.' },
    { frente: 'chmod +x arquivo.sh', verso: 'Dá permissão de execução ao arquivo, para poder rodar com ./arquivo.sh.' },
    { frente: 'Criar variável no Bash', verso: 'nome="valor" — sem espaços em volta do =. Para ler: $nome.' },
    { frente: '$1, $2, $#', verso: 'Primeiro e segundo argumentos passados ao script; $# é a quantidade de argumentos.' },
    { frente: 'read', verso: 'Pausa o script e guarda numa variável o que a pessoa digitar.' },
    { frente: '-f e -d', verso: 'Testes dentro de [ ]: -f = é arquivo comum? -d = é pasta (diretório)?' },
    { frente: 'Pipe ( | )', verso: 'Liga comandos: a saída do primeiro vira a entrada do segundo.' },
    { frente: '> e >>', verso: '> grava num arquivo sobrescrevendo; >> acrescenta no final.' },
    { frente: 'grep', verso: 'Filtra e mostra só as linhas que contêm um texto.' },
    { frente: 'cron', verso: 'Agendador do Linux: roda comandos em horários marcados (minuto hora dia mês dia-da-semana).' }
  ]
});
