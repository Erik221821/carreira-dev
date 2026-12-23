// Missões "no trabalho" na empresa fictícia Nuvem Azul Software.
registrarMissoes([
  {
    id: "m01", titulo: "Primeiro dia de estágio", semestreMinimo: 1, xp: 80,
    cena: `<p>Bem-vindo(a) à <strong>Nuvem Azul Software</strong>! Hoje é seu primeiro dia como estagiário(a) no time de sistemas para clínicas. A tech lead, <strong>Fernanda Lima</strong>, te entrega um notebook, um link para o repositório do projeto e diz:</p>
<p>"Seu objetivo da semana é conseguir rodar o sistema na sua máquina e corrigir um texto errado na tela de login. O <strong>Rodrigo</strong> vai ser seu padrinho aqui. Qualquer coisa, fala com ele."</p>`,
    etapas: [
      {
        pergunta: "Você abre o repositório e vê dezenas de pastas. O que faz primeiro?",
        opcoes: [
          "Começa a abrir arquivos aleatórios até achar a tela de login",
          "Lê o README do projeto, que explica como instalar e rodar",
          "Pede para o Rodrigo fazer a instalação para você",
          "Apaga as pastas que parecem não ser usadas"
        ],
        correta: 1,
        explicacao: "O README é o \"manual de boas-vindas\" do projeto. Ler antes economiza tempo e mostra autonomia. Abrir arquivos ao acaso é lento, pedir que façam por você tira seu aprendizado e apagar pastas pode quebrar tudo."
      },
      {
        pergunta: "Seguindo o README, a instalação dá um erro que você não entende. Você já tentou por 40 minutos. E agora?",
        opcoes: [
          "Continua tentando sozinho(a) até o fim do dia para não incomodar",
          "Desiste e diz à Fernanda que o projeto está quebrado",
          "Escreve ao Rodrigo explicando o passo em que parou, a mensagem de erro copiada e o que já tentou",
          "Manda só \"não funciona\" no chat do time"
        ],
        correta: 2,
        explicacao: "Depois de um tempo razoável tentando, pedir ajuda com contexto é o comportamento esperado. Ficar o dia inteiro travado desperdiça tempo, culpar o projeto é precipitado e \"não funciona\" obriga o colega a perguntar tudo."
      },
      {
        pergunta: "O Rodrigo resolve com você e comenta que aquele passo não estava no README. O que você faz?",
        opcoes: [
          "Atualiza o README com o passo que faltava, para o próximo estagiário",
          "Nada, já funcionou para você",
          "Anota num papel só para você",
          "Reclama com a Fernanda que a documentação é ruim"
        ],
        correta: 0,
        explicacao: "Melhorar a documentação é uma ótima primeira contribuição: ajuda o próximo a entrar e mostra iniciativa. Guardar só para você ou apenas reclamar não melhora nada para o time."
      },
      {
        pergunta: "Agora você vai corrigir o texto \"Entar\" para \"Entrar\" no botão de login. Como encontra o arquivo certo?",
        opcoes: [
          "Procura pasta por pasta com o mouse",
          "Reescreve a tela de login do zero",
          "Pergunta para cada pessoa do time onde fica",
          "Usa a busca do editor em todo o projeto pelo texto \"Entar\""
        ],
        correta: 3,
        explicacao: "A busca global do editor (Ctrl+Shift+F no VS Code) encontra o texto em segundos. É uma das ferramentas mais usadas no dia a dia para se localizar num projeto desconhecido."
      }
    ]
  },
  {
    id: "m02", titulo: "A tela que congelou", semestreMinimo: 1, xp: 90,
    cena: `<p><strong>Juliana Souza</strong>, do suporte, chega preocupada: "Quando o usuário pede o relatório de 5 dias, a página trava e o navegador fica pedindo para fechar a aba!". Você encontra este trecho, escrito por outra pessoa:</p>
<pre><code>let dia = 1;
while (dia &lt;= totalDeDias) {
  relatorio.push("Dia " + dia);
}</code></pre>`,
    etapas: [
      {
        pergunta: "Qual é o problema neste código?",
        opcoes: [
          "Falta ponto e vírgula no final do while",
          "A variável dia nunca aumenta, então o laço nunca termina (laço infinito)",
          "O push não funciona com textos",
          "O nome da variável deveria ser em inglês"
        ],
        correta: 1,
        explicacao: "Sem dia++, a condição dia <= totalDeDias é sempre verdadeira, e o laço roda para sempre, travando a página. Ponto e vírgula e nomes não causam esse problema."
      },
      {
        pergunta: "Qual é a correção mais adequada?",
        opcoes: [
          "Adicionar dia++ dentro do laço",
          "Trocar while por if",
          "Colocar um limite de 1 milhão de voltas",
          "Apagar o laço"
        ],
        correta: 0,
        explicacao: "Incrementar o contador faz o laço avançar até a condição ficar falsa. Trocar por if geraria apenas um dia; limite artificial esconde o erro; apagar remove a funcionalidade."
      },
      {
        pergunta: "Como você confirma que a correção funcionou antes de avisar a Juliana?",
        opcoes: [
          "Confia que está certo, o código é simples",
          "Pede para a Juliana testar em produção",
          "Testa só com 5 dias",
          "Testa com 5 dias e também com casos de borda como 0 e 1 dia"
        ],
        correta: 3,
        explicacao: "Testar o caso relatado e os casos de borda (0 dias deve gerar lista vazia, 1 dia deve gerar um item) evita surpresas. Testar direto em produção com o suporte não é o caminho."
      }
    ]
  },
  {
    id: "m03", titulo: "A média estranha", semestreMinimo: 1, xp: 100,
    cena: `<p>O professor de uma escola cliente reclamou: a média de um aluno com notas 7 e 8 apareceu como <strong>39</strong>! <strong>Marcos Pereira</strong>, dev júnior, te mostra o código:</p>
<pre><code>// nota1 e nota2 vêm dos campos do formulário
const media = (nota1 + nota2) / 2;</code></pre>
<p>"Já olhei mil vezes e a conta parece certa", diz ele.</p>`,
    etapas: [
      {
        pergunta: "Qual é a causa mais provável do 39?",
        opcoes: [
          "A divisão por 2 está errada",
          "O JavaScript não sabe somar decimais",
          "Os valores do formulário chegam como texto: \"7\" + \"8\" vira \"78\", e \"78\" / 2 dá 39",
          "O aluno digitou a nota errada"
        ],
        correta: 2,
        explicacao: "Campos de formulário retornam texto. O + entre textos junta (concatena) em vez de somar: \"78\". Depois, a divisão converte para número: 78 / 2 = 39."
      },
      {
        pergunta: "Qual correção resolve?",
        opcoes: [
          "const media = (Number(nota1) + Number(nota2)) / 2;",
          "const media = nota1 + nota2 / 2;",
          "const media = (nota1 + nota2) * 0.5;",
          "const media = \"(\" + nota1 + nota2 + \") / 2\";"
        ],
        correta: 0,
        explicacao: "Converter cada valor com Number() antes de somar garante soma numérica. As outras opções continuam concatenando textos ou mudam a conta."
      },
      {
        pergunta: "Marcos pergunta como poderiam ter descoberto isso mais rápido. Qual a melhor sugestão?",
        opcoes: [
          "Reescrever o sistema em outra linguagem",
          "Usar console.log(typeof nota1, nota1) para ver o tipo e o valor que chegam",
          "Pedir para o cliente digitar com mais cuidado",
          "Desligar o computador e tentar amanhã"
        ],
        correta: 1,
        explicacao: "Inspecionar valores e tipos com console.log é a técnica de depuração (encontrar a causa de um bug) mais básica e poderosa. Ver \"string\" teria revelado o problema na hora."
      }
    ]
  },
  {
    id: "m04", titulo: "O commit no lugar errado", semestreMinimo: 2, xp: 100,
    cena: `<p>Você terminou a correção do formulário de agendamento e fez o commit. Só depois percebeu: você estava na branch <code>main</code> (a principal, que vai para produção), e não na sua branch de trabalho. Ainda <strong>não</strong> fez <code>git push</code>.</p>
<pre><code>$ git status
On branch main
Your branch is ahead of 'origin/main' by 1 commit.</code></pre>
<p>A regra do time, definida por <strong>Fernanda Lima</strong>, é: tudo entra na main só por pull request revisado.</p>`,
    etapas: [
      {
        pergunta: "O que a mensagem \"ahead of origin/main by 1 commit\" quer dizer?",
        opcoes: [
          "Seu commit já está no servidor",
          "Você tem 1 commit local que ainda não foi enviado ao servidor",
          "Alguém fez um commit depois de você",
          "O Git apagou seu commit"
        ],
        correta: 1,
        explicacao: "\"Ahead by 1\" significa \"à frente por 1\": existe um commit na sua máquina que o repositório remoto (origin) ainda não tem. Ótima notícia: dá para arrumar sem afetar ninguém."
      },
      {
        pergunta: "Qual a forma mais segura de levar esse commit para uma branch própria?",
        opcoes: [
          "Dar git push na main e explicar depois",
          "Apagar a pasta do projeto e clonar de novo, perdendo o trabalho",
          "Criar a branch a partir daqui (git switch -c correcao-agendamento) e depois fazer a main local voltar a ficar igual à origin/main",
          "Copiar os arquivos para a área de trabalho e desistir do Git"
        ],
        correta: 2,
        explicacao: "Criar a branch no ponto atual \"leva\" o commit junto. Depois, a main local pode voltar a apontar para origin/main (ex.: git switch main e git reset --hard origin/main). Dar push quebraria a regra do time; as outras opções perdem trabalho ou histórico."
      },
      {
        pergunta: "Na sua branch, você quer enviar e pedir revisão. Qual a sequência certa?",
        opcoes: [
          "git push -u origin correcao-agendamento e abrir um pull request para a main",
          "git merge main e git push na main",
          "git push --force na main",
          "Mandar os arquivos por e-mail para a Fernanda"
        ],
        correta: 0,
        explicacao: "Enviar a branch e abrir um pull request (pedido de incorporação com revisão) segue o fluxo do time. Push --force na main pode apagar o trabalho dos outros."
      },
      {
        pergunta: "Como evitar que isso aconteça de novo?",
        opcoes: [
          "Nunca mais fazer commits",
          "Trabalhar sempre direto na main",
          "Fazer um commit por mês",
          "Conferir a branch com git status antes de começar e antes de commitar"
        ],
        correta: 3,
        explicacao: "O hábito de olhar git status (ou o nome da branch no terminal/editor) evita a maioria desses acidentes. Muitos times também bloqueiam push direto na main nas configurações do repositório."
      }
    ]
  },
  {
    id: "m05", titulo: "Conflito na hora do merge", semestreMinimo: 2, xp: 110,
    cena: `<p>Você e <strong>Camila Rocha</strong> mexeram no mesmo arquivo de mensagens do sistema. Ela fez o merge primeiro. Agora, ao trazer a main para a sua branch, o Git mostra:</p>
<pre><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD
const BOAS_VINDAS = "Olá! Que bom ter você aqui.";
=======
const BOAS_VINDAS = "Bem-vindo(a) à Nuvem Azul!";
&gt;&gt;&gt;&gt;&gt;&gt;&gt; main</code></pre>`,
    etapas: [
      {
        pergunta: "O que esse bloco significa?",
        opcoes: [
          "O arquivo foi corrompido",
          "É um conflito: a parte de cima (HEAD) é a sua versão, a de baixo é a que veio da main",
          "É um comentário que a Camila deixou",
          "O Git escolheu sozinho a versão da main"
        ],
        correta: 1,
        explicacao: "O Git não sabe qual das duas mudanças manter e marca o conflito: entre <<<<<<< HEAD e ======= está a sua versão; entre ======= e >>>>>>> main, a outra."
      },
      {
        pergunta: "As duas frases parecem válidas. O que fazer?",
        opcoes: [
          "Manter a sua, afinal é sua branch",
          "Apagar as duas",
          "Conversar com a Camila para entender o motivo da mudança dela e decidirem juntos",
          "Deixar os marcadores no arquivo e commitar"
        ],
        correta: 2,
        explicacao: "Conflito é uma decisão de conteúdo, não técnica. Falar com quem fez a outra mudança evita desfazer o trabalho dela sem querer. Deixar os marcadores quebra o código."
      },
      {
        pergunta: "Decidiram usar a frase da Camila. Quais são os passos seguintes?",
        opcoes: [
          "Editar o arquivo deixando só a linha escolhida (sem os marcadores), testar, git add no arquivo e concluir com git commit",
          "git push --force",
          "Apenas salvar o arquivo, o Git entende sozinho",
          "Clonar o repositório de novo"
        ],
        correta: 0,
        explicacao: "Resolver = editar até ficar o código final, sem <<<<<<<, ======= e >>>>>>>, marcar como resolvido com git add e concluir o merge com commit. Testar antes garante que nada quebrou."
      }
    ]
  },
  {
    id: "m06", titulo: "A página da campanha", semestreMinimo: 2, xp: 110,
    cena: `<p><strong>Patrícia Alves</strong>, do marketing, precisa da página da campanha de fim de ano no ar hoje. No seu computador (Windows) está tudo certo, mas no servidor (Linux) a imagem principal não aparece. O HTML é:</p>
<pre><code>&lt;img src="imagens/Banner.png"&gt;</code></pre>
<p>Você acessa o servidor pelo terminal para investigar.</p>`,
    etapas: [
      {
        pergunta: "Qual comando do terminal mostra os arquivos da pasta imagens?",
        opcoes: [
          "cd imagens",
          "ls imagens",
          "rm imagens",
          "mkdir imagens"
        ],
        correta: 1,
        explicacao: "ls lista o conteúdo de uma pasta. cd entra na pasta, rm apaga (perigoso!) e mkdir cria uma pasta."
      },
      {
        pergunta: "O ls mostra o arquivo banner.png (tudo minúsculo). Por que funciona no Windows e não no servidor?",
        opcoes: [
          "O Linux diferencia letras maiúsculas e minúsculas em nomes de arquivo; o Windows normalmente não",
          "Imagens PNG não funcionam em Linux",
          "O servidor está sem internet",
          "O HTML só funciona no Windows"
        ],
        correta: 0,
        explicacao: "No Linux, Banner.png e banner.png são arquivos diferentes. Por isso, um padrão como \"nomes de arquivo sempre minúsculos\" evita esse tipo de problema."
      },
      {
        pergunta: "Ao corrigir o src, o que mais você melhora nessa tag?",
        opcoes: [
          "Nada, imagem não precisa de mais nada",
          "Trocar a tag img por div",
          "Adicionar alt com uma descrição da imagem, para acessibilidade e caso ela não carregue",
          "Colocar a imagem dentro de um título h1 para ficar maior"
        ],
        correta: 2,
        explicacao: "O atributo alt descreve a imagem para leitores de tela (usados por pessoas com deficiência visual) e aparece se a imagem falhar. É uma boa prática básica de HTML."
      }
    ]
  },
  {
    id: "m07", titulo: "O UPDATE perigoso", semestreMinimo: 3, xp: 130,
    cena: `<p>O cliente <em>Clínica Bem-Estar</em> pediu para corrigir o telefone do paciente de id 42. <strong>Lucas Martins</strong>, colega novo, preparou este comando para rodar no banco de produção:</p>
<pre><code>UPDATE pacientes SET telefone = '(11) 98888-7777';</code></pre>
<p>Ele pede: "Dá uma olhada rápida antes de eu rodar?"</p>`,
    etapas: [
      {
        pergunta: "O que esse comando faria?",
        opcoes: [
          "Atualizaria só o paciente 42",
          "Daria erro de sintaxe",
          "Mudaria o telefone de TODOS os pacientes, porque não tem WHERE",
          "Criaria um paciente novo"
        ],
        correta: 2,
        explicacao: "Sem WHERE, o UPDATE vale para todas as linhas da tabela. Esse é um dos acidentes mais clássicos (e destrutivos) com banco de dados."
      },
      {
        pergunta: "Qual a versão correta?",
        opcoes: [
          "UPDATE pacientes SET telefone = '(11) 98888-7777' WHERE id = 42;",
          "UPDATE pacientes WHERE id = 42;",
          "SELECT telefone FROM pacientes WHERE id = 42;",
          "DELETE FROM pacientes WHERE id = 42;"
        ],
        correta: 0,
        explicacao: "O WHERE id = 42 limita a alteração ao paciente certo. As outras opções estão incompletas, apenas leem ou apagam o paciente."
      },
      {
        pergunta: "Que cuidado extra é recomendado antes de rodar um UPDATE em produção?",
        opcoes: [
          "Rodar duas vezes para garantir",
          "Rodar antes um SELECT com o mesmo WHERE para conferir quais linhas serão afetadas, e usar transação quando possível",
          "Desligar o backup para ficar mais rápido",
          "Rodar à noite sem avisar ninguém"
        ],
        correta: 1,
        explicacao: "O SELECT com o mesmo WHERE mostra exatamente o que será alterado (deve vir 1 linha). Uma transação (BEGIN ... COMMIT) permite desfazer com ROLLBACK se algo estiver errado."
      }
    ]
  },
  {
    id: "m08", titulo: "A API do erro 500", semestreMinimo: 3, xp: 140,
    cena: `<p>O app de celular da Nuvem Azul parou de cadastrar pacientes. <strong>Thiago Ribeiro</strong>, do time mobile, envia: "A chamada <code>POST /pacientes</code> está voltando <strong>500</strong>." Nos logs do servidor você encontra:</p>
<pre><code>ERRO  POST /pacientes
TypeError: Cannot read properties of undefined (reading 'trim')
    at validarPaciente (pacientes.js:18)</code></pre>
<p>A linha 18 é: <code>const nome = dados.nome.trim();</code></p>`,
    etapas: [
      {
        pergunta: "O que o status HTTP 500 indica?",
        opcoes: [
          "Que o recurso não foi encontrado",
          "Que o usuário não tem permissão",
          "Que deu certo e algo foi criado",
          "Um erro interno do servidor"
        ],
        correta: 3,
        explicacao: "500 = erro interno no servidor (o código do back-end quebrou). 404 é não encontrado, 403 é sem permissão e 201 é criado com sucesso."
      },
      {
        pergunta: "Pelo log, qual a causa provável?",
        opcoes: [
          "O banco de dados está fora do ar",
          "A requisição chegou sem o campo nome, então dados.nome é undefined e não existe .trim()",
          "O servidor está sem memória",
          "O celular do Thiago está sem internet"
        ],
        correta: 1,
        explicacao: "A mensagem diz que tentou ler trim de undefined: dados.nome não veio. Thiago confirma que a nova versão do app passou a enviar o campo como nomeCompleto."
      },
      {
        pergunta: "Qual a melhor correção no back-end?",
        opcoes: [
          "Envolver tudo num try/catch que ignora o erro e responde 200",
          "Apagar a linha 18",
          "Validar a entrada: se o nome faltar, responder 400 (requisição inválida) com uma mensagem clara",
          "Pedir que o app pare de cadastrar pacientes"
        ],
        correta: 2,
        explicacao: "Dados inválidos do cliente devem gerar 400 com mensagem clara (ex.: \"campo nome é obrigatório\"), e não 500. Esconder o erro com 200 faria o app achar que deu certo sem salvar nada."
      },
      {
        pergunta: "E quanto ao desencontro nomeCompleto x nome?",
        opcoes: [
          "Combinar o contrato da API entre os times e documentá-lo, ajustando o app ou aceitando o novo campo de forma planejada",
          "Cada time faz do seu jeito",
          "Mudar o nome do campo em produção sem avisar",
          "Ignorar, já que o 400 resolve"
        ],
        correta: 0,
        explicacao: "A API é um contrato entre front e back. Mudanças nele precisam ser combinadas e documentadas; senão, o problema volta de outra forma."
      }
    ]
  },
  {
    id: "m09", titulo: "O relatório que demora 10 minutos", semestreMinimo: 3, xp: 140,
    cena: `<p><strong>Beatriz Carvalho</strong>, do financeiro, reclama: o relatório "pacientes que também são clientes do plano" demora 10 minutos. Cada lista tem uns 50 mil itens. O código:</p>
<pre><code>const resultado = [];
for (const cpf of pacientes) {
  if (clientesDoPlano.includes(cpf)) {
    resultado.push(cpf);
  }
}</code></pre>`,
    etapas: [
      {
        pergunta: "Qual é a complexidade deste código (n = tamanho das listas)?",
        opcoes: [
          "O(1)",
          "O(n)",
          "O(log n)",
          "O(n²), porque includes percorre a outra lista inteira a cada volta do for"
        ],
        correta: 3,
        explicacao: "O includes faz uma busca linear. Dentro de um for de n itens, isso dá n × n = n² comparações: 50 mil × 50 mil = 2,5 bilhões no pior caso."
      },
      {
        pergunta: "Qual mudança deixa o código muito mais rápido?",
        opcoes: [
          "Transformar clientesDoPlano num Set e usar .has(cpf), que busca em tempo praticamente constante",
          "Trocar for...of por um for comum",
          "Comprar um servidor mais caro",
          "Rodar o relatório duas vezes"
        ],
        correta: 0,
        explicacao: "Com Set, cada busca é O(1) em média; o total cai para O(n). Trocar o tipo de for não muda a complexidade, e hardware melhor só ameniza um pouco."
      },
      {
        pergunta: "Como você comprova a melhoria para a Beatriz e para o time?",
        opcoes: [
          "Dizer que \"agora está bem mais rápido\"",
          "Medir o tempo antes e depois com os mesmos dados e confirmar que o resultado é idêntico",
          "Testar com uma lista de 3 itens",
          "Pedir para a Beatriz cronometrar no celular"
        ],
        correta: 1,
        explicacao: "Medir antes e depois com dados realistas mostra o ganho com números, e comparar os resultados garante que a otimização não mudou o comportamento."
      }
    ]
  },
  {
    id: "m10", titulo: "Revisando o código do colega", semestreMinimo: 4, xp: 150,
    cena: `<p><strong>Gustavo Nunes</strong> abriu um pull request e te marcou como revisor(a). Um trecho:</p>
<pre><code>function f(l) {
  let t = 0;
  for (let i = 0; i &lt; l.length; i++) {
    if (l[i].s == "pago") t = t + l[i].v;
  }
  return t;
}</code></pre>
<p>A função funciona e os testes passam.</p>`,
    etapas: [
      {
        pergunta: "Qual comentário de revisão é mais útil e respeitoso?",
        opcoes: [
          "\"Sugestão: nomes mais claros ajudariam quem for ler depois, por exemplo somarPedidosPagos(pedidos), total, pedido.status e pedido.valor. O que acha?\"",
          "\"Código horrível, refaz.\"",
          "Aprovar sem comentar nada, para não criar atrito",
          "\"Eu faria diferente.\""
        ],
        correta: 0,
        explicacao: "Bons comentários são específicos, explicam o porquê, sugerem uma solução e tratam o código, não a pessoa. \"Eu faria diferente\" não ajuda; aprovar calado perde a chance de melhorar o código."
      },
      {
        pergunta: "Você também nota o == em vez de ===. Como trata?",
        opcoes: [
          "Exige que ele reescreva a função inteira",
          "Ignora, é detalhe",
          "Explica que === compara também o tipo e evita conversões inesperadas, e sugere a troca",
          "Muda você mesmo(a) direto na main"
        ],
        correta: 2,
        explicacao: "Explicar o motivo transforma a revisão em aprendizado. Mexer direto na main fura o fluxo do time."
      },
      {
        pergunta: "Gustavo responde que prefere manter os nomes curtos \"porque é mais rápido de digitar\". O que fazer?",
        opcoes: [
          "Bloquear o PR para sempre",
          "Desistir e aprovar sem conversar",
          "Reclamar dele no canal geral",
          "Lembrar com calma que código é lido muitas vezes mais do que escrito e, se a discordância continuar, seguir o guia de estilo do time ou chamar a tech lead para decidir"
        ],
        correta: 3,
        explicacao: "Discordâncias técnicas se resolvem com argumentos e com as regras combinadas pelo time. Expor o colega publicamente ou travar o trabalho dele não é profissional."
      }
    ]
  },
  {
    id: "m11", titulo: "A história de usuário confusa", semestreMinimo: 4, xp: 150,
    cena: `<p>No planejamento da sprint (ciclo de trabalho de 2 semanas), aparece este cartão, escrito às pressas:</p>
<blockquote><strong>"Melhorar a agenda."</strong></blockquote>
<p><strong>Renata Gomes</strong>, a product owner (pessoa que representa o cliente e prioriza o que será feito), pede: "Consegue começar hoje?"</p>`,
    etapas: [
      {
        pergunta: "Qual é o problema desse cartão?",
        opcoes: [
          "Está curto demais para caber na tela",
          "Deveria estar em inglês",
          "Não tem problema nenhum",
          "Não diz para quem, o que exatamente nem por quê, e não tem critérios de aceitação"
        ],
        correta: 3,
        explicacao: "\"Melhorar\" pode significar mil coisas. Sem saber quem precisa, o quê e por quê, e sem critérios para saber quando está pronto, o risco de entregar a coisa errada é enorme."
      },
      {
        pergunta: "Qual reescrita segue o formato de história de usuário?",
        opcoes: [
          "\"Como recepcionista, quero ver os horários livres do dia em uma única tela, para marcar consultas por telefone mais rápido.\"",
          "\"Agenda: refazer tudo em React.\"",
          "\"A agenda está ruim, arrumar.\"",
          "\"Criar tabela horarios_livres no banco.\""
        ],
        correta: 0,
        explicacao: "O formato é \"Como [quem], quero [o quê], para [por quê]\". Ele foca na necessidade do usuário, não na solução técnica."
      },
      {
        pergunta: "Qual é um bom critério de aceitação para essa história?",
        opcoes: [
          "\"Ficar bonito\"",
          "\"Ser rápido\"",
          "\"Dado que existem consultas marcadas, quando a recepcionista abre a agenda do dia, então vê os horários livres destacados em verde e pode clicar para agendar\"",
          "\"O cliente gostar\""
        ],
        correta: 2,
        explicacao: "Critérios de aceitação devem ser verificáveis. O formato Dado/Quando/Então descreve uma situação testável; \"bonito\" e \"rápido\" são subjetivos."
      },
      {
        pergunta: "O que responder para a Renata?",
        opcoes: [
          "\"Começo agora e vejo o que dá\"",
          "\"Não faço.\"",
          "\"Antes de começar, podemos conversar 15 minutos para detalhar a história e os critérios? Assim eu estimo melhor e evito retrabalho.\"",
          "Ficar em silêncio e não começar"
        ],
        correta: 2,
        explicacao: "Propor refinar junto é colaborativo e evita trabalho jogado fora. Começar no escuro ou recusar sem alternativa são piores."
      }
    ]
  },
  {
    id: "m12", titulo: "O teste vermelho na pipeline", semestreMinimo: 4, xp: 160,
    cena: `<p>Você mudou a função de cálculo de desconto e abriu o PR. A pipeline de CI ficou vermelha:</p>
<pre><code>FAIL  desconto.test.js
  ✕ cliente fiel recebe 10% de desconto
    expected: 90
    received: 100</code></pre>
<p><strong>Diego Santos</strong> comenta no PR, brincando: "É só apagar o teste que passa, hehe."</p>`,
    etapas: [
      {
        pergunta: "O que a mensagem do teste diz?",
        opcoes: [
          "O teste esperava 100 e recebeu 90",
          "O teste está com erro de sintaxe",
          "A pipeline está fora do ar",
          "O teste esperava 90 (com desconto), mas a função retornou 100 (sem desconto)"
        ],
        correta: 3,
        explicacao: "expected = esperado; received = recebido. O cliente fiel deveria pagar 90, mas sua mudança fez a função ignorar o desconto."
      },
      {
        pergunta: "Qual a atitude certa?",
        opcoes: [
          "Apagar o teste, como o Diego sugeriu",
          "Mudar o expected para 100 para o teste passar",
          "Investigar: rodar o teste localmente e descobrir por que sua mudança quebrou a regra do cliente fiel",
          "Desativar a pipeline"
        ],
        correta: 2,
        explicacao: "O teste está fazendo exatamente o trabalho dele: avisando que uma regra de negócio quebrou. Apagar ou \"ajustar\" o teste esconderia o bug, que iria para produção."
      },
      {
        pergunta: "Você descobre que trocou um >= por > e clientes com exatamente 12 meses deixaram de ser fiéis. Depois de corrigir, o que mais vale fazer?",
        opcoes: [
          "Nada, já passou",
          "Adicionar um teste específico para o caso de borda de 12 meses, para ninguém quebrar isso de novo",
          "Remover todos os testes de borda",
          "Fazer o merge sem esperar a pipeline"
        ],
        correta: 1,
        explicacao: "Bugs em casos de borda são comuns; um teste dedicado documenta a regra e protege contra regressões (quando algo que funcionava volta a quebrar)."
      }
    ]
  },
  {
    id: "m13", titulo: "A senha que foi para o GitHub", semestreMinimo: 5, xp: 170,
    cena: `<p>Sexta, 17h. Você percebe que no seu último push, já na branch principal do repositório, foi junto o arquivo <code>.env</code> com isto:</p>
<pre><code>DB_SENHA=Azul@2026prod
CHAVE_PAGAMENTO=sk_live_8f3a...</code></pre>
<p>O repositório é privado, mas mais de 40 pessoas têm acesso, incluindo terceirizados.</p>`,
    etapas: [
      {
        pergunta: "Qual a PRIMEIRA providência?",
        opcoes: [
          "Apagar o arquivo num novo commit e pronto",
          "Avisar imediatamente a liderança/segurança e trocar (revogar) a senha do banco e a chave de pagamento",
          "Esperar segunda-feira para ver se alguém percebeu",
          "Tornar o repositório público para ninguém achar estranho"
        ],
        correta: 1,
        explicacao: "Uma credencial exposta deve ser considerada comprometida: a única solução segura é trocá-la. Apagar num novo commit não resolve, porque o histórico do Git continua guardando o valor."
      },
      {
        pergunta: "Por que só remover o .env num novo commit não basta?",
        opcoes: [
          "Porque o Git guarda o histórico, e qualquer pessoa com acesso pode ver o commit antigo com a senha",
          "Porque o Git não deixa remover arquivos",
          "Porque o .env volta sozinho",
          "Basta, sim"
        ],
        correta: 0,
        explicacao: "O histórico mantém todas as versões. Por isso a rotação (troca) da credencial é obrigatória; limpar o histórico é um passo extra, mas não substitui a troca."
      },
      {
        pergunta: "Como evitar que aconteça de novo?",
        opcoes: [
          "Escrever as senhas direto no código",
          "Proibir o time de usar Git",
          "Mandar as senhas por e-mail para cada dev",
          "Colocar .env no .gitignore, versionar só um .env.exemplo sem valores reais e ativar verificação automática de segredos no repositório"
        ],
        correta: 3,
        explicacao: ".gitignore impede o envio do arquivo; o .env.exemplo documenta quais variáveis existem; ferramentas de varredura de segredos bloqueiam pushes com chaves. Senha em código ou e-mail espalha ainda mais o risco."
      },
      {
        pergunta: "Na reunião de análise do incidente, qual atitude é a mais profissional?",
        opcoes: [
          "Esconder que foi você",
          "Culpar a ferramenta",
          "Relatar com transparência o que aconteceu, o que foi feito e as melhorias de processo propostas",
          "Pedir demissão"
        ],
        correta: 2,
        explicacao: "Times maduros fazem análises \"sem culpados\" (blameless): o foco é corrigir o processo. Transparência rápida reduz o dano e gera confiança."
      }
    ]
  },
  {
    id: "m14", titulo: "O comentário que virou script", semestreMinimo: 5, xp: 170,
    cena: `<p>O portal de avaliações das clínicas mostra comentários de pacientes. <strong>Larissa Mendes</strong>, do suporte, avisa que, ao abrir a página de uma clínica, aparece um alerta estranho e alguns usuários foram deslogados. Um comentário salvo no banco contém:</p>
<pre><code>Ótimo atendimento! &lt;img src=x onerror="enviarCookies()"&gt;</code></pre>
<p>O código que exibe os comentários é:</p>
<pre><code>div.innerHTML = comentario.texto;</code></pre>`,
    etapas: [
      {
        pergunta: "Que tipo de ataque é esse?",
        opcoes: [
          "SQL Injection",
          "XSS (Cross-Site Scripting): código malicioso injetado na página e executado no navegador de quem a visita",
          "Ataque de força bruta",
          "Phishing por e-mail"
        ],
        correta: 1,
        explicacao: "O atacante salvou HTML com JavaScript num campo de texto; como a página insere o texto como HTML, o navegador das vítimas executa o código. Isso é XSS armazenado."
      },
      {
        pergunta: "Qual a correção mais direta nesse trecho?",
        opcoes: [
          "Usar div.textContent = comentario.texto, que exibe o texto como texto puro, sem interpretar HTML",
          "Esconder a div com CSS",
          "Limitar o comentário a 100 caracteres",
          "Trocar a cor do alerta"
        ],
        correta: 0,
        explicacao: "textContent trata tudo como texto, então <img ...> aparece literalmente na tela em vez de ser executado. Limitar tamanho não impede o ataque."
      },
      {
        pergunta: "Além da correção na tela, o que mais é recomendado?",
        opcoes: [
          "Nada mais",
          "Desligar os comentários para sempre",
          "Validar/sanitizar entradas no servidor, proteger cookies de sessão (HttpOnly) e limpar os comentários maliciosos já salvos",
          "Confiar que o navegador bloqueia sozinho"
        ],
        correta: 2,
        explicacao: "Segurança se faz em camadas: tratar entradas no servidor, cookies HttpOnly (inacessíveis ao JavaScript) e limpar os dados contaminados reduzem o impacto mesmo se outra falha aparecer."
      }
    ]
  },
  {
    id: "m15", titulo: "A tela branca e os dados pessoais", semestreMinimo: 5, xp: 180,
    cena: `<p>Segunda de manhã: a tela "Meus agendamentos" do portal do paciente aparece <strong>totalmente branca</strong>. <strong>Felipe Araújo</strong>, do time de front-end, está de férias. Você abre as ferramentas do desenvolvedor do navegador (F12) e vê no Console:</p>
<pre><code>Uncaught TypeError: Cannot read properties of undefined (reading 'map')
    at MeusAgendamentos (agendamentos.js:27)</code></pre>
<p>Linha 27: <code>resposta.agendamentos.map(...)</code></p>`,
    etapas: [
      {
        pergunta: "Onde investigar a seguir para entender o que a API devolveu?",
        opcoes: [
          "Na aba Rede (Network) das ferramentas do desenvolvedor, olhando a resposta da chamada à API",
          "No código CSS",
          "Reinstalando o navegador",
          "No arquivo README"
        ],
        correta: 0,
        explicacao: "A aba Rede mostra cada requisição, o status e o corpo da resposta. Ali você vê que a API passou a responder { dados: { agendamentos: [...] } } — o campo mudou de lugar."
      },
      {
        pergunta: "Como deixar o front mais resistente a esse tipo de falha?",
        opcoes: [
          "Envolver a página toda num try/catch vazio",
          "Recarregar a página a cada segundo",
          "Remover a tela",
          "Ler o campo correto e tratar o caso de dados ausentes, mostrando uma mensagem amigável (\"Não foi possível carregar seus agendamentos\") em vez de quebrar a tela"
        ],
        correta: 3,
        explicacao: "Tratar dados ausentes evita a tela branca e informa o usuário. Um catch vazio esconderia o erro sem avisar ninguém."
      },
      {
        pergunta: "No mesmo arquivo você nota: console.log(usuario) imprimindo nome, CPF, telefone e histórico de consultas no navegador, e o mesmo objeto sendo enviado a uma ferramenta externa de análise de cliques. O que fazer?",
        opcoes: [
          "Nada, é só para depuração",
          "Remover o log e enviar à ferramenta externa só o mínimo necessário (sem CPF e dados de saúde), avisando a liderança e o encarregado de dados",
          "Mandar mais dados para melhorar a análise",
          "Copiar os dados para uma planilha pessoal"
        ],
        correta: 1,
        explicacao: "A LGPD (Lei Geral de Proteção de Dados) exige tratar só o necessário para a finalidade. Dados de saúde são sensíveis. Compartilhar com terceiros sem necessidade e base legal é um risco jurídico e de reputação."
      }
    ]
  },
  {
    id: "m16", titulo: "O deploy que derrubou a produção", semestreMinimo: 6, xp: 200,
    cena: `<p>Quinta, 15h10. Dez minutos depois do deploy da versão <code>3.8.0</code>, os alertas disparam: a taxa de erros do sistema de agendamento passou de 0,5% para 38%. Clínicas começam a ligar. <strong>Ana Paula Ferreira</strong>, gerente de engenharia, entra na chamada: "O que fazemos?"</p>`,
    etapas: [
      {
        pergunta: "Qual a primeira ação?",
        opcoes: [
          "Investigar o código linha por linha até achar o bug, com produção fora",
          "Fazer rollback para a versão 3.7.2, que estava estável, para restaurar o serviço",
          "Esperar para ver se o problema passa sozinho",
          "Fazer um novo deploy com uma correção \"rápida\" sem testar"
        ],
        correta: 1,
        explicacao: "Em incidente, a prioridade é restaurar o serviço. O rollback para a última versão boa é rápido e seguro; a causa se investiga depois, com calma. Correção sem teste pode piorar tudo."
      },
      {
        pergunta: "Enquanto o rollback roda, o que fazer com a comunicação?",
        opcoes: [
          "Não falar nada para ninguém",
          "Prometer que nunca mais vai acontecer",
          "Culpar a pessoa que fez o deploy",
          "Atualizar o canal do incidente e o suporte com o que se sabe, o que está sendo feito e a previsão da próxima atualização"
        ],
        correta: 3,
        explicacao: "Comunicação clara e frequente permite que o suporte informe as clínicas. Promessas absolutas e culpar alguém não ajudam."
      },
      {
        pergunta: "Com o sistema estável, os logs mostram que a 3.8.0 exigia uma coluna nova no banco, mas a migração (script que altera o banco) não rodou em produção. Como evitar a repetição?",
        opcoes: [
          "Proibir deploys",
          "Fazer deploys só uma vez por ano",
          "Automatizar a migração na pipeline de CD, testá-la em homologação igual à produção e liberar novas versões de forma gradual (canary)",
          "Rodar migrações manualmente de memória"
        ],
        correta: 2,
        explicacao: "Automatizar passos manuais, ensaiar em homologação parecida com produção e liberar aos poucos reduz o risco e o impacto. Deploys raros acumulam mudanças e aumentam o risco."
      },
      {
        pergunta: "Que documento finaliza bem o incidente?",
        opcoes: [
          "Uma análise pós-incidente (post-mortem) sem culpados: linha do tempo, causa raiz, impacto e ações com responsáveis e prazos",
          "Nenhum",
          "Uma advertência por escrito para quem fez o deploy",
          "Um e-mail dizendo \"resolvido\""
        ],
        correta: 0,
        explicacao: "O post-mortem transforma o incidente em aprendizado: registra o que houve e as ações concretas para não repetir. Foco no processo, não em punir pessoas."
      }
    ]
  },
  {
    id: "m17", titulo: "Entrevista para pleno", semestreMinimo: 6, xp: 200,
    cena: `<p>Você se candidatou a uma vaga de desenvolvedor(a) pleno no time de pagamentos da Nuvem Azul. Na entrevista técnica, <strong>Carlos Eduardo Silva</strong>, engenheiro sênior, propõe:</p>
<p>"Temos uma lista de pagamentos com <code>{ id, clienteId, valor }</code>. Escreva uma função que retorne o total pago por cliente."</p>`,
    etapas: [
      {
        pergunta: "Qual a melhor forma de começar?",
        opcoes: [
          "Começar a programar em silêncio",
          "Confirmar o entendimento e fazer perguntas: a lista pode vir vazia? Valores podem ser negativos (estornos)? Qual o formato de retorno esperado?",
          "Dizer que pagamentos não é sua área",
          "Pedir uma questão mais fácil"
        ],
        correta: 1,
        explicacao: "Esclarecer requisitos e casos de borda antes de codar é o que se espera de um pleno. Carlos responde: estornos vêm negativos e o retorno pode ser um objeto { clienteId: total }."
      },
      {
        pergunta: "Qual abordagem você propõe, pensando em voz alta?",
        opcoes: [
          "Percorrer a lista uma vez, acumulando o valor num objeto indexado por clienteId (O(n))",
          "Para cada cliente, percorrer a lista inteira somando os pagamentos dele (O(n²))",
          "Ordenar a lista três vezes",
          "Usar um Singleton"
        ],
        correta: 0,
        explicacao: "Um único laço acumulando em um objeto (ou Map) resolve em O(n). A abordagem com laços aninhados funciona, mas é lenta para listas grandes; Singleton não tem relação com o problema."
      },
      {
        pergunta: "Carlos pergunta: \"Esse código vai rodar com valores em dinheiro. Algum cuidado?\" Qual resposta mostra mais maturidade?",
        opcoes: [
          "\"Não, JavaScript calcula certinho\"",
          "\"Basta usar toFixed em tudo\"",
          "\"Dinheiro não é problema de dev\"",
          "\"Sim: números com casas decimais podem ter erros de arredondamento (0.1 + 0.2 dá 0.30000000000000004). Em sistemas financeiros, costuma-se trabalhar em centavos (inteiros).\""
        ],
        correta: 3,
        explicacao: "Ponto flutuante não representa exatamente certos decimais. Guardar valores em centavos como inteiros (ou usar bibliotecas de decimais) é prática comum em pagamentos. toFixed só formata a exibição."
      },
      {
        pergunta: "Na parte comportamental: \"Conte sobre uma decisão técnica sua que deu errado.\" Qual resposta é melhor?",
        opcoes: [
          "\"Nunca errei.\"",
          "Culpar o antigo chefe",
          "Usar o STAR: contexto, sua responsabilidade, o que você fez para corrigir e o que aprendeu e mudou depois",
          "Mudar de assunto"
        ],
        correta: 2,
        explicacao: "Assumir erros e mostrar aprendizado é sinal de maturidade, essencial para um pleno. \"Nunca errei\" soa pouco honesto, e culpar outros é um sinal de alerta."
      }
    ]
  },
  {
    id: "m18", titulo: "Mentorando a estagiária", semestreMinimo: 6, xp: 220,
    cena: `<p>Agora você é pleno(a)! A Fernanda pede que você seja a madrinha/padrinho da nova estagiária, <strong>Bruna Costa</strong>, no primeiro semestre da faculdade. Lembra do seu primeiro dia? Agora é a sua vez de ajudar.</p>
<p>No terceiro dia, Bruna te chama: "Desculpa incomodar... meu código não funciona e eu não sei por quê."</p>`,
    etapas: [
      {
        pergunta: "Qual a melhor primeira reação?",
        opcoes: [
          "Pegar o teclado e resolver você mesmo(a) em 2 minutos",
          "Dizer que está ocupado(a) e que ela pesquise no Google",
          "Agradecer por ela ter perguntado e pedir que explique o que tentou fazer, o que esperava e o que aconteceu",
          "Mandar ela reler a apostila da faculdade"
        ],
        correta: 2,
        explicacao: "Acolher a pergunta incentiva que ela peça ajuda cedo. Pedir que explique o problema ensina o roteiro de uma boa pergunta e muitas vezes ela mesma acha o erro ao explicar."
      },
      {
        pergunta: "Vocês descobrem que o erro é um laço que nunca termina. Como ajudar de forma que ela aprenda?",
        opcoes: [
          "Corrigir e mandar ela seguir em frente",
          "Dizer que isso é erro bobo",
          "Reescrever toda a tarefa dela",
          "Fazer perguntas que a guiem: \"o que acontece com a variável do laço a cada volta?\" e deixar que ela mesma corrija"
        ],
        correta: 3,
        explicacao: "Perguntas que guiam (em vez de dar a resposta pronta) desenvolvem a autonomia. Chamar o erro de \"bobo\" desencoraja — todo mundo já fez laço infinito."
      },
      {
        pergunta: "Ela comenta que está usando IA para fazer os exercícios da faculdade inteiros. Que conselho dar?",
        opcoes: [
          "\"Ótimo, continue assim, ninguém vai saber\"",
          "\"Nunca use IA\"",
          "\"Use a IA como tutora: para explicar conceitos e revisar seu raciocínio, mas tente resolver sozinha primeiro. É praticando que você aprende, e você vai responder pelo código que entregar.\"",
          "\"Pergunte para o professor se ele usa\""
        ],
        correta: 2,
        explicacao: "IA é uma ferramenta valiosa, mas usá-la para pular a prática tira o aprendizado e pode violar regras da faculdade. Proibir completamente também não ajuda a desenvolver um uso responsável."
      },
      {
        pergunta: "Para acompanhar o desenvolvimento dela ao longo do semestre, o que é mais eficaz?",
        opcoes: [
          "Conversas regulares (por exemplo, 30 minutos por semana) com metas pequenas, feedback específico e tarefas que aumentam de dificuldade aos poucos",
          "Só falar com ela quando der problema",
          "Passar logo a tarefa mais difícil do time para ver se ela aguenta",
          "Avaliar só no fim do estágio"
        ],
        correta: 0,
        explicacao: "Acompanhamento frequente, feedback específico e desafios progressivos são a base de uma boa mentoria. Ensinar também consolida o seu próprio conhecimento — é uma das habilidades que levam ao nível sênior."
      }
    ]
  }
]);
