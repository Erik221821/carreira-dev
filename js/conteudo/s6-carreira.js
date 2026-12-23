registrarDisciplina({
  id: 'carreira',
  nome: 'Carreira, Soft Skills e o Mercado',
  semestre: 6,
  icone: '💼',
  resumo: 'Tudo o que vai além do código: como o mercado funciona, como conseguir a vaga, trabalhar bem em time, usar IA com responsabilidade e continuar aprendendo a vida toda.',
  aulas: [
    {
      id: 'carreira-1',
      titulo: 'Níveis de carreira, portfólio e currículo',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Na área de tecnologia, a carreira costuma ter <strong>níveis</strong>. Os nomes variam entre empresas, mas a ideia é parecida: quanto mais alto o nível, maior a <strong>autonomia</strong> (trabalhar sem precisar de orientação) e o <strong>impacto</strong> (o tamanho dos problemas que você resolve).</p>` },
        { tipo: 'texto', html: `<table>
<tr><th>Nível</th><th>O que se espera</th></tr>
<tr><td><strong>Estagiário(a)</strong></td><td>Aprender. Faz tarefas pequenas com bastante acompanhamento. Ainda está na faculdade.</td></tr>
<tr><td><strong>Júnior</strong></td><td>Entrega tarefas bem definidas, pede ajuda quando trava, aprende o sistema e as práticas do time.</td></tr>
<tr><td><strong>Pleno</strong></td><td>Trabalha com autonomia em funcionalidades inteiras, estima prazos, revisa código de colegas.</td></tr>
<tr><td><strong>Sênior</strong></td><td>Resolve problemas complexos e ambíguos, toma decisões técnicas, antecipa riscos, ensina os outros.</td></tr>
<tr><td><strong>Tech Lead</strong></td><td>Lidera tecnicamente um time: organiza o trabalho, define direção técnica e ainda programa.</td></tr>
<tr><td><strong>Especialista / Staff</strong></td><td>Caminho técnico sem gestão de pessoas: referência em um assunto, influencia vários times.</td></tr>
</table>` },
        { tipo: 'dica', html: 'Muitas empresas têm a "carreira em Y": a partir do sênior, você escolhe entre o ramo de <strong>gestão</strong> (gerenciar pessoas) ou o ramo <strong>técnico</strong> (especialista), ambos com crescimento de salário. Você não é obrigado(a) a virar chefe para crescer.' },
        { tipo: 'texto', html: `<p><strong>Portfólio e GitHub.</strong> Para quem ainda não tem experiência, o portfólio é a prova de que você sabe fazer. O <strong>GitHub</strong> (site que hospeda projetos que usam Git) funciona como sua vitrine. Dicas:</p>
<ul>
<li>Poucos projetos <strong>completos e bem apresentados</strong> valem mais que 30 projetos de tutorial pela metade.</li>
<li>Cada projeto com um <strong>README</strong> (arquivo de apresentação): o que é, imagem da tela, tecnologias, como rodar e o que você aprendeu.</li>
<li>Coloque o projeto <strong>no ar</strong> (com link para testar) sempre que possível.</li>
<li>Prefira projetos que resolvem problemas reais: o controle de estoque da loja da sua tia vale mais que o décimo clone de lista de tarefas.</li>
<li>Commits frequentes e com mensagens claras mostram como você trabalha.</li>
</ul>` },
        { tipo: 'texto', html: `<p><strong>Currículo.</strong> Recrutadores gastam poucos segundos no primeiro olhar. Então:</p>
<ul>
<li>Uma página, objetivo e organizado: contato, links (GitHub, LinkedIn, portfólio), formação, experiências/projetos, tecnologias.</li>
<li>Descreva <strong>resultados</strong>, não só tarefas: "Criei um sistema de agendamento usado por 3 salões, reduzindo faltas em 20%" é melhor que "Fiz um sistema".</li>
<li>Só liste tecnologias que você consegue explicar numa entrevista.</li>
<li>Ajuste as palavras-chave para cada vaga — muitas empresas usam sistemas que filtram currículos automaticamente.</li>
</ul>` },
        { tipo: 'texto', html: `<p><strong>LinkedIn</strong> (rede social profissional): foto simples e clara, título objetivo ("Estudante de ADS | Desenvolvedor Front-end em formação"), resumo contando o que você estuda e busca, projetos em destaque. Compartilhar o que aprende (um post curto sobre um projeto) ajuda recrutadores a te encontrarem.</p>` },
        { tipo: 'atencao', html: 'Erro comum: mentir ou exagerar no currículo ("avançado em 15 linguagens"). Na entrevista técnica isso aparece em minutos e destrói a confiança. Seja honesto(a): "estudei o básico de Python e estou aprofundando" é uma resposta respeitada.' },
        { tipo: 'check', pergunta: 'Qual projeto de portfólio impressiona mais um recrutador?', opcoes: ['20 projetos de tutorial, sem README', 'Um sistema completo, no ar, com README explicando o problema que resolve', 'Um repositório vazio com nome bonito'], correta: 1, explicacao: 'Qualidade e apresentação vencem quantidade. Um projeto completo, publicado e bem documentado mostra que você termina o que começa.' },
        { tipo: 'check', pergunta: 'Qual a principal diferença esperada entre um júnior e um pleno?', opcoes: ['O pleno digita mais rápido', 'O pleno trabalha com mais autonomia em funcionalidades inteiras', 'O júnior não pode pedir ajuda'], correta: 1, explicacao: 'O que muda entre níveis é autonomia e impacto. Pedir ajuda é esperado em todos os níveis.' },
        { tipo: 'trabalho', html: 'Comece o portfólio <strong>já no primeiro semestre</strong> da faculdade. Trabalhos das disciplinas, bem documentados, viram projetos. Quando aparecer a primeira vaga de estágio, você já terá o que mostrar — e muitos colegas não terão.' }
      ]
    },
    {
      id: 'carreira-2',
      titulo: 'Processo seletivo e entrevista técnica',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Um processo seletivo para dev costuma ter estas etapas (nem todas sempre):</p>
<ol>
<li><strong>Triagem</strong> do currículo.</li>
<li><strong>Conversa com RH</strong> (recursos humanos): motivação, expectativas, valores.</li>
<li><strong>Teste técnico</strong>: um desafio para fazer em casa ou exercícios online.</li>
<li><strong>Entrevista técnica</strong>: conversa com devs do time, muitas vezes resolvendo um problema ao vivo.</li>
<li><strong>Entrevista comportamental / com a liderança</strong>.</li>
<li><strong>Proposta</strong>.</li>
</ol>` },
        { tipo: 'texto', html: `<p>Na <strong>entrevista comportamental</strong>, as perguntas são do tipo "conte uma vez em que...". Use o método <strong>STAR</strong> (do inglês):</p>
<ul>
<li><strong>S</strong>ituação: o contexto.</li>
<li><strong>T</strong>arefa: qual era o seu desafio.</li>
<li><strong>A</strong>ção: o que <em>você</em> fez.</li>
<li><strong>R</strong>esultado: o que aconteceu, de preferência com números, e o que aprendeu.</li>
</ul>` },
        { tipo: 'texto', html: `<p><strong>Pensar em voz alta</strong> é a habilidade mais importante na entrevista técnica ao vivo. O entrevistador quer ver <em>como você pensa</em>, não só se acerta. Um roteiro:</p>
<ol>
<li><strong>Entenda o problema</strong>: repita com suas palavras e faça perguntas ("a lista pode vir vazia?", "pode ter números negativos?").</li>
<li><strong>Dê exemplos</strong>: escreva uma entrada e a saída esperada.</li>
<li><strong>Proponha uma solução simples</strong> primeiro, mesmo que não seja a mais eficiente, e explique.</li>
<li><strong>Programe narrando</strong>: "agora vou percorrer a lista guardando o maior valor...".</li>
<li><strong>Teste</strong> com os exemplos e casos de borda.</li>
<li><strong>Melhore</strong>: "isso é O(n²); dá para fazer em O(n) usando um objeto".</li>
</ol>` },
        { tipo: 'codigo', codigo: `// Problema de entrevista: "a lista tem algum número repetido?"
// Passo 3 — solução simples (dois laços, O(n²)):
function temRepetidoSimples(lista) {
  for (let i = 0; i < lista.length; i++) {
    for (let j = i + 1; j < lista.length; j++) {
      if (lista[i] === lista[j]) return true;
    }
  }
  return false;
}

// Passo 6 — melhoria (um laço com Set, O(n)):
function temRepetido(lista) {
  const vistos = new Set();
  for (const n of lista) {
    if (vistos.has(n)) return true;
    vistos.add(n);
  }
  return false;
}

// Passo 5 — testar, inclusive casos de borda
console.log(temRepetido([3, 1, 4, 1]));  // true
console.log(temRepetido([1, 2, 3]));     // false
console.log(temRepetido([]));            // false (lista vazia)`, executavel: true },
        { tipo: 'dica', html: 'Travou? Diga o que está pensando: "estou em dúvida entre usar um laço ou um objeto, porque...". Silêncio total é o pior cenário; muitas vezes o entrevistador dá uma dica quando entende onde você parou.' },
        { tipo: 'atencao', html: 'Não comece a programar no segundo em que ouve o problema. O erro mais comum é resolver o problema errado por não ter feito perguntas. Os primeiros minutos entendendo valem ouro.' },
        { tipo: 'texto', html: `<p>No fim da entrevista, costuma vir "você tem alguma pergunta?". Tenha sempre! Exemplos: "como é o processo de code review aqui?", "como é o acompanhamento de quem entra como júnior?", "como é um dia típico do time?". Isso mostra interesse e te ajuda a avaliar a empresa.</p>` },
        { tipo: 'check', pergunta: 'O entrevistador passou um problema e você não sabe a solução ótima. Qual a melhor atitude?', opcoes: ['Ficar em silêncio até ter certeza', 'Explicar o raciocínio e propor uma solução simples, depois tentar melhorar', 'Dizer que não sabe e encerrar'], correta: 1, explicacao: 'Uma solução simples bem explicada, seguida de melhorias, mostra exatamente o que a entrevista quer avaliar: seu raciocínio.' },
        { tipo: 'check', pergunta: 'No método STAR, o "A" significa:', opcoes: ['Ação: o que você fez', 'Avaliação do chefe', 'Atraso do projeto'], correta: 0, explicacao: 'Situação, Tarefa, Ação, Resultado. A Ação deve focar no que você fez, não no time de forma genérica.' },
        { tipo: 'trabalho', html: 'Recusas fazem parte. Quase todo dev experiente já foi reprovado em vários processos. Depois de cada entrevista, anote as perguntas que te pegaram e estude-as: cada processo é um treino para o próximo.' }
      ]
    },
    {
      id: 'carreira-3',
      titulo: 'Inglês técnico, comunicação e prazos',
      minutos: 14,
      conteudo: [
        { tipo: 'texto', html: `<p>A documentação das ferramentas, as mensagens de erro e as melhores respostas na internet estão em <strong>inglês</strong>. Você não precisa ser fluente para começar, mas precisa <strong>ler</strong> inglês técnico. Vocabulário essencial:</p>
<table>
<tr><th>Inglês</th><th>Tradução / sentido</th></tr>
<tr><td>bug / fix</td><td>defeito / correção</td></tr>
<tr><td>deploy / release</td><td>publicar / versão lançada</td></tr>
<tr><td>branch / merge</td><td>ramo de desenvolvimento / juntar ramos</td></tr>
<tr><td>pull request (PR)</td><td>pedido para incorporar suas mudanças, com revisão</td></tr>
<tr><td>issue / ticket</td><td>registro de tarefa ou problema</td></tr>
<tr><td>feature</td><td>funcionalidade</td></tr>
<tr><td>deadline</td><td>prazo final</td></tr>
<tr><td>stack trace</td><td>lista de chamadas que leva até o erro</td></tr>
<tr><td>undefined / not found</td><td>indefinido / não encontrado</td></tr>
<tr><td>expected / actual</td><td>esperado / obtido</td></tr>
<tr><td>deprecated</td><td>obsoleto (vai deixar de existir)</td></tr>
<tr><td>blocker</td><td>impedimento que trava o trabalho</td></tr>
</table>` },
        { tipo: 'dica', html: 'Treino barato: coloque o celular e o editor de código em inglês, e leia as mensagens de erro inteiras antes de pesquisá-las. Em poucos meses o vocabulário técnico vira natural.' },
        { tipo: 'texto', html: `<p><strong>Daily</strong> (reunião diária) é um encontro rápido de 15 minutos do time, comum em métodos ágeis. Cada pessoa fala, de forma curta:</p>
<ul><li>O que fez ontem.</li><li>O que vai fazer hoje.</li><li>Se tem algum <strong>impedimento</strong> (algo que te trava).</li></ul>
<p>Não é hora de resolver problemas longos — combine de conversar com a pessoa certa depois.</p>` },
        { tipo: 'texto', html: `<p><strong>Pedir ajuda bem</strong> é uma habilidade. Uma boa pergunta traz:</p>
<ol>
<li>O que você está tentando fazer (o objetivo).</li>
<li>O que você esperava que acontecesse e o que aconteceu (com a mensagem de erro copiada).</li>
<li>O que você já tentou.</li>
</ol>
<p>Ruim: "não funciona, me ajuda?". Bom: "Estou tentando salvar o cadastro do cliente. Esperava status 201, mas recebo 500 com o erro <em>column 'cpf' does not exist</em>. Já confirmei que a migração rodou localmente. Você teria 10 minutos?"</p>` },
        { tipo: 'texto', html: `<p><strong>Escrever uma boa issue</strong> (registro de problema) segue a mesma lógica:</p>
<ul>
<li><strong>Título claro</strong>: "Botão Salvar não responde no cadastro de clientes (Firefox)".</li>
<li><strong>Passos para reproduzir</strong>: 1, 2, 3...</li>
<li><strong>Resultado esperado</strong> x <strong>resultado obtido</strong>.</li>
<li><strong>Ambiente</strong>: navegador, versão, produção ou homologação.</li>
<li><strong>Evidências</strong>: print, log, mensagem de erro.</li>
</ul>` },
        { tipo: 'texto', html: `<p><strong>Estimar e lidar com prazos.</strong> Estimativas sempre têm incerteza. Boas práticas:</p>
<ul>
<li>Quebre a tarefa em partes menores: é mais fácil estimar pedaços.</li>
<li>Considere testes, revisão e imprevistos — não só o tempo de digitar código.</li>
<li>Dê intervalos quando houver incerteza: "entre 2 e 4 dias, depende da API do parceiro".</li>
<li><strong>Avise cedo</strong> quando perceber que vai atrasar. Avisar na segunda-feira que algo vai atrasar é profissional; avisar na sexta, no prazo final, é um problema.</li>
</ul>` },
        { tipo: 'atencao', html: 'Ficar dias travado(a) sem falar com ninguém "para não incomodar" é um dos erros mais comuns de iniciantes. Uma regra prática: tente sozinho(a) por um tempo combinado (por exemplo, 30 a 60 minutos) e, se não avançar, peça ajuda com uma boa pergunta.' },
        { tipo: 'check', pergunta: 'Na daily, você está travado(a) porque não tem acesso ao banco de homologação. O que dizer?', opcoes: ['Nada, para não parecer incapaz', 'Informar o impedimento de forma curta e quem poderia liberar o acesso', 'Explicar por 20 minutos toda a investigação'], correta: 1, explicacao: 'A daily existe justamente para tornar impedimentos visíveis. Seja breve e direto; detalhes ficam para depois da reunião.' },
        { tipo: 'check', pergunta: 'O que significa "deprecated" numa documentação?', opcoes: ['Que o recurso é novo', 'Que o recurso está obsoleto e deve deixar de existir', 'Que o recurso é pago'], correta: 1, explicacao: 'Deprecated = obsoleto. Ainda funciona, mas será removido no futuro; evite usar em código novo.' },
        { tipo: 'trabalho', html: 'Times remotos dependem muito de comunicação escrita (Slack, Teams, issues, PRs). Quem escreve com clareza recebe ajuda mais rápido, tem PRs revisados mais rápido e é lembrado na hora de promoções. Comunicação é uma habilidade técnica também.' }
      ]
    },
    {
      id: 'carreira-4',
      titulo: 'IA com responsabilidade e aprendizado contínuo',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Ferramentas de <strong>inteligência artificial</strong> (assistentes de código e chats) são parte do dia a dia de devs. Elas sugerem código, explicam erros e ajudam a escrever testes. Usadas bem, aceleram muito. Usadas mal, criam problemas sérios.</p>` },
        { tipo: 'texto', html: `<p><strong>Regras para usar IA no trabalho com responsabilidade:</strong></p>
<ul>
<li><strong>Você é o responsável</strong> pelo código que entrega, mesmo que a IA tenha escrito. Leia, entenda e teste tudo.</li>
<li><strong>A IA erra com confiança</strong>: pode inventar funções que não existem, usar versões antigas ou criar falhas de segurança.</li>
<li><strong>Não cole dados sigilosos</strong> (senhas, dados de clientes, código proprietário) em ferramentas não autorizadas pela empresa. Pergunte qual é a política.</li>
<li><strong>Use para aprender</strong>, não só para copiar: peça explicações, peça para revisar seu raciocínio.</li>
</ul>` },
        { tipo: 'codigo', codigo: `// Exemplo: a IA sugeriu esta função para calcular média.
// Ela parece certa... mas você testou?
function mediaSugerida(notas) {
  let soma = 0;
  for (const n of notas) soma += n;
  return soma / notas.length;
}

console.log(mediaSugerida([8, 6, 10]));  // 8 — ok
console.log(mediaSugerida([]));          // NaN — e agora?

// Versão revisada por você, tratando o caso de borda:
function media(notas) {
  if (notas.length === 0) return 0;
  return notas.reduce((s, n) => s + n, 0) / notas.length;
}
console.log(media([]));`, executavel: true },
        { tipo: 'atencao', html: 'Na faculdade, usar IA para fazer o trabalho inteiro por você tira justamente o que você foi buscar: aprender. Além disso, muitas instituições consideram isso plágio. Use a IA como um tutor que explica, não como alguém que faz a prova no seu lugar.' },
        { tipo: 'texto', html: `<p><strong>Aprendizado contínuo.</strong> Tecnologia muda rápido: o que você aprende hoje será parcialmente diferente em 5 anos. Por isso, o que mais importa é <strong>aprender a aprender</strong>. Fundamentos (lógica, estruturas de dados, banco de dados, redes, boas práticas) mudam pouco e servem para qualquer ferramenta nova.</p>` },
        { tipo: 'texto', html: `<p><strong>Como estudar na faculdade (e depois dela):</strong></p>
<ul>
<li><strong>Rotina</strong>: 1 hora todo dia vale mais que 7 horas no domingo. Defina horário fixo.</li>
<li><strong>Revisão espaçada</strong>: revise o conteúdo em intervalos crescentes (1 dia, 3 dias, 1 semana, 1 mês). É isso que os flashcards deste jogo fazem!</li>
<li><strong>Prática ativa</strong>: programar, resolver exercícios e explicar para alguém fixa muito mais que reler o material.</li>
<li><strong>Projetos</strong>: aplique cada disciplina num projeto seu. É onde o conhecimento vira habilidade (e portfólio).</li>
<li><strong>Comunidade</strong>: grupos de estudo, eventos, meetups e projetos de código aberto ensinam e geram contatos.</li>
</ul>` },
        { tipo: 'codigo', codigo: `// Revisão espaçada: datas das próximas revisões a partir do dia em que estudou
function agendaDeRevisao(diaDoEstudo) {
  const intervalos = [1, 3, 7, 30];
  return intervalos.map((dias) => 'Dia ' + (diaDoEstudo + dias));
}

console.log('Estudei SOLID no dia 10. Revisar em:');
console.log(agendaDeRevisao(10).join(', '));`, executavel: true },
        { tipo: 'dica', html: 'Técnica de Feynman: tente explicar o conteúdo com palavras simples, como se fosse para uma criança. Onde você travar é exatamente o que ainda não entendeu.' },
        { tipo: 'check', pergunta: 'A IA gerou uma função que passou no primeiro teste. O que fazer antes de enviar para revisão?', opcoes: ['Enviar logo, a IA não erra', 'Ler, entender e testar casos de borda, porque a responsabilidade é sua', 'Apagar os testes para não atrapalhar'], correta: 1, explicacao: 'A responsabilidade pelo código é de quem entrega. IA pode errar em casos de borda e segurança.' },
        { tipo: 'check', pergunta: 'Qual estratégia de estudo fixa melhor o conteúdo a longo prazo?', opcoes: ['Reler tudo na véspera da prova', 'Revisão espaçada com prática ativa', 'Assistir aulas em velocidade 2x sem anotar'], correta: 1, explicacao: 'Revisar em intervalos crescentes e praticar (exercícios, projetos, explicar) é o que a ciência do aprendizado mostra ser mais eficaz.' },
        { tipo: 'trabalho', html: 'Empresas valorizam quem aprende sozinho(a). Em entrevistas é comum a pergunta "o que você estudou recentemente?" ou "como você aprende uma tecnologia nova?". Ter uma resposta concreta (um projeto, um curso, um livro) faz diferença.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Qual nível de carreira normalmente trabalha com autonomia em funcionalidades inteiras e revisa código de colegas?', opcoes: ['Estagiário', 'Pleno', 'Júnior recém-contratado', 'Nenhum nível revisa código'], correta: 1, explicacao: 'O pleno já tem autonomia e participa ativamente de revisões. Estagiários e juniores ainda recebem bastante acompanhamento.', dificuldade: 1 },
    { pergunta: 'O que é a "carreira em Y"?', opcoes: ['A possibilidade de crescer pelo caminho de gestão ou pelo caminho técnico', 'Uma carreira só para quem sabe a linguagem Y', 'Trabalhar em duas empresas ao mesmo tempo', 'Um tipo de contrato temporário'], correta: 0, explicacao: 'Em Y: a partir de certo nível, a carreira se divide entre gestão de pessoas e especialização técnica, ambas com crescimento.', dificuldade: 1 },
    { pergunta: 'O que deve ter um bom README de projeto de portfólio?', opcoes: ['Apenas o nome do projeto', 'Sua senha de acesso', 'Uma lista de 50 tecnologias', 'O que é o projeto, imagens, tecnologias, como rodar e o que você aprendeu'], correta: 3, explicacao: 'O README é a vitrine do projeto. Nunca coloque senhas, e listar tecnologias sem contexto não ajuda.', dificuldade: 1 },
    { pergunta: 'Qual frase de currículo é mais forte?', opcoes: ['Responsável por coisas de sistema', 'Fiz um site', 'Desenvolvi um sistema de agendamento usado por 3 salões, reduzindo faltas em 20%', 'Sei tudo de programação'], correta: 2, explicacao: 'Frases com ação e resultado concreto (números) mostram impacto. As outras são vagas ou exageradas.', dificuldade: 1 },
    { pergunta: 'Na daily, o que normalmente cada pessoa compartilha?', opcoes: ['O que fez, o que vai fazer e se tem impedimentos', 'Sua avaliação de desempenho', 'O código completo da tarefa', 'Críticas aos colegas'], correta: 0, explicacao: 'A daily é curta e focada em alinhamento e impedimentos.', dificuldade: 1 },
    { pergunta: 'O que significa "deadline"?', opcoes: ['Linha de código morta', 'Erro fatal', 'Tarefa cancelada', 'Prazo final'], correta: 3, explicacao: 'Deadline = prazo final para uma entrega.', dificuldade: 1 },
    { pergunta: 'Numa mensagem de erro de teste aparece "expected 10, actual 8". O que isso quer dizer?', opcoes: ['O teste esperava 10 e o código retornou 8', 'O teste esperava 8 e recebeu 10', 'O teste passou', 'O valor 10 está obsoleto'], correta: 0, explicacao: 'Expected = esperado; actual = obtido (o que o código realmente retornou). Atenção: "actual" não é "atual".', dificuldade: 1 },
    { pergunta: 'Qual atitude é a mais adequada ao usar IA no trabalho?', opcoes: ['Colar dados de clientes para a IA analisar, sem consultar ninguém', 'Enviar o código gerado sem ler, para ganhar tempo', 'Revisar e testar o código gerado e seguir a política da empresa sobre dados', 'Nunca usar nenhuma ferramenta'], correta: 2, explicacao: 'Você é responsável pelo que entrega: revise, teste e proteja dados sigilosos conforme as regras da empresa.', dificuldade: 1 },
    { pergunta: 'Você está há 3 horas travado num erro e tem vergonha de perguntar. Qual a melhor decisão?', opcoes: ['Continuar sozinho até o fim do dia', 'Apagar o código e começar de novo sem contar a ninguém', 'Mandar só "não funciona" para o tech lead', 'Pedir ajuda explicando objetivo, erro e o que já tentou'], correta: 3, explicacao: 'Pedir ajuda com contexto é profissional e economiza o tempo de todos. "Não funciona" sem detalhes obriga a outra pessoa a perguntar tudo de novo.', dificuldade: 2 },
    { pergunta: 'Qual título de issue é o melhor?', opcoes: ['Bug', 'Não funciona!!!', 'Urgente, resolver', 'Erro 500 ao salvar cliente com CPF contendo pontos (homologação)'], correta: 3, explicacao: 'Um bom título diz o que acontece, onde e em que condição. Os outros não ajudam ninguém a entender ou priorizar.', dificuldade: 2 },
    { pergunta: 'Na entrevista técnica, recebeu o problema "encontre o maior número de uma lista". O que fazer PRIMEIRO?', opcoes: ['Começar a digitar imediatamente', 'Perguntar sobre casos como lista vazia e números negativos, e confirmar o entendimento', 'Dizer que já viu esse problema e pular', 'Pedir para trocar de problema'], correta: 1, explicacao: 'Entender o problema e os casos de borda antes de programar evita resolver a coisa errada e mostra maturidade.', dificuldade: 2 },
    { pergunta: 'Na pergunta "conte sobre um conflito no seu time", qual estrutura de resposta é recomendada?', opcoes: ['STAR: Situação, Tarefa, Ação, Resultado', 'Responder só "nunca tive conflitos"', 'Culpar o colega envolvido', 'Falar apenas de tecnologia'], correta: 0, explicacao: 'O método STAR organiza a história e destaca sua ação e o resultado. Negar conflitos ou culpar outros passa má impressão.', dificuldade: 2 },
    { pergunta: 'Na terça você percebe que a tarefa prevista para sexta vai atrasar por causa de uma API instável. O que fazer?', opcoes: ['Avisar já, explicando o motivo e propondo alternativas', 'Esperar sexta e ver no que dá', 'Fazer hora extra escondido', 'Entregar incompleto sem avisar'], correta: 0, explicacao: 'Avisar cedo dá tempo ao time de replanejar. Esconder o risco transforma um atraso num problema maior.', dificuldade: 2 },
    { pergunta: 'Pediram uma estimativa para uma tarefa com muitas incertezas. Qual a resposta mais profissional?', opcoes: ['"Uma hora", para agradar', '"Não sei", e nada mais', '"Entre 3 e 5 dias; o maior risco é a integração com o sistema do parceiro, consigo refinar depois de investigar amanhã"', '"Duas semanas, por garantia", sem explicar'], correta: 2, explicacao: 'Um intervalo com o principal risco explicado e um plano para reduzir a incerteza é honesto e útil para o planejamento.', dificuldade: 2 },
    { pergunta: 'O que é revisão espaçada?', opcoes: ['Estudar tudo de uma vez na véspera', 'Estudar com espaços grandes entre as linhas', 'Revisar o conteúdo em intervalos crescentes de tempo', 'Pular conteúdos difíceis'], correta: 2, explicacao: 'Revisar em intervalos crescentes (1 dia, 3 dias, 1 semana...) combate o esquecimento e é a base dos flashcards.', dificuldade: 2 },
    { pergunta: 'Um colega pergunta qual destes deve ser o foco principal de quem está começando a faculdade. O que você recomenda?', opcoes: ['Decorar a sintaxe de 10 frameworks', 'Fundamentos (lógica, estruturas de dados, banco de dados) aplicados em projetos', 'Apenas certificações', 'Esperar o último semestre para começar a programar'], correta: 1, explicacao: 'Fundamentos duram e se aplicam a qualquer tecnologia nova; projetos transformam teoria em habilidade e portfólio.', dificuldade: 2 },
    { pergunta: 'A IA sugeriu usar a função <code>arr.sortBy()</code> em JavaScript, mas o código dá erro "sortBy is not a function". O que provavelmente aconteceu?', opcoes: ['O navegador está desatualizado', 'Faltou ponto e vírgula', 'O JavaScript não permite ordenar listas', 'A IA inventou uma função que não existe em arrays do JavaScript'], correta: 3, explicacao: 'Arrays em JavaScript têm sort(), não sortBy(). IAs às vezes "alucinam" funções plausíveis. Sempre confira na documentação oficial.', dificuldade: 3 },
    { pergunta: 'Você é júnior e, num code review, um sênior sugere mudar sua solução. Você acredita que a sua é melhor. Qual a melhor atitude?', opcoes: ['Aceitar calado, mesmo discordando', 'Ignorar o comentário', 'Explicar educadamente seu raciocínio, ouvir os argumentos e decidir juntos com base em critérios técnicos', 'Reclamar com o gestor'], correta: 2, explicacao: 'Revisão é diálogo técnico. Expor argumentos com respeito, ouvir e decidir por critérios objetivos é o que se espera em qualquer nível.', dificuldade: 3 },
    { pergunta: 'Durante a entrevista, você implementou uma solução O(n²) que funciona e ainda restam 10 minutos. O que mais agrega?', opcoes: ['Encerrar dizendo que está pronto', 'Comentar a complexidade, testar casos de borda e sugerir como chegar a O(n)', 'Reescrever tudo em outra linguagem', 'Perguntar o salário'], correta: 1, explicacao: 'Analisar a complexidade, testar e propor melhorias mostra profundidade. É o passo "melhore" do roteiro de pensar em voz alta.', dificuldade: 3 },
    { pergunta: 'Um projeto de portfólio foi feito seguindo um tutorial passo a passo. Como torná-lo mais valioso?', opcoes: ['Escondê-lo no GitHub', 'Mudar só o nome e a cor', 'Acrescentar funcionalidades próprias, publicar online e documentar no README as decisões e o que aprendeu', 'Copiar mais 10 tutoriais parecidos'], correta: 2, explicacao: 'O que diferencia é a sua contribuição: funcionalidades novas, decisões explicadas e o projeto no ar mostram autonomia, não só capacidade de seguir instruções.', dificuldade: 3 }
  ],
  desafios: [],
  flashcards: [
    { frente: 'Júnior x Pleno x Sênior', verso: 'Crescem a autonomia e o impacto: júnior entrega tarefas definidas; pleno, funcionalidades com autonomia; sênior, problemas complexos e decisões técnicas.' },
    { frente: 'Tech Lead', verso: 'Líder técnico do time: organiza o trabalho, define direção técnica e continua programando.' },
    { frente: 'Carreira em Y', verso: 'A partir de certo nível, escolher entre gestão de pessoas ou especialização técnica.' },
    { frente: 'README', verso: 'Arquivo de apresentação do projeto: o que é, como rodar, tecnologias, imagens e aprendizados.' },
    { frente: 'Método STAR', verso: 'Situação, Tarefa, Ação, Resultado — estrutura para respostas comportamentais.' },
    { frente: 'Pensar em voz alta', verso: 'Entender, dar exemplos, solução simples, programar narrando, testar e melhorar.' },
    { frente: 'Daily', verso: 'Reunião diária curta: o que fiz, o que vou fazer, quais impedimentos tenho.' },
    { frente: 'Boa pergunta de ajuda', verso: 'Objetivo + esperado x obtido (com o erro) + o que já tentei.' },
    { frente: 'Boa issue', verso: 'Título claro, passos para reproduzir, esperado x obtido, ambiente e evidências.' },
    { frente: 'Expected / actual / deprecated', verso: 'Esperado / obtido / obsoleto.' },
    { frente: 'IA com responsabilidade', verso: 'Você responde pelo código: leia, entenda, teste e não exponha dados sigilosos.' },
    { frente: 'Revisão espaçada', verso: 'Revisar em intervalos crescentes (1 dia, 3 dias, 1 semana, 1 mês) para não esquecer.' }
  ]
});
