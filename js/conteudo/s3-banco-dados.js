registrarDisciplina({
  id: 'banco-dados',
  nome: 'Banco de Dados e SQL',
  semestre: 3,
  icone: '🗄️',
  resumo: 'Aprenda a guardar, organizar e consultar dados com SQL — praticamente todo sistema de empresa tem um banco de dados por trás.',
  aulas: [
    {
      id: 'banco-dados-1',
      titulo: 'O que é um banco de dados',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p>Quando você fecha um programa, as variáveis dele somem da memória. Para que os dados <strong>continuem existindo</strong> — os clientes de uma loja, os pedidos, as senhas — eles precisam ficar guardados num lugar permanente e organizado: o <strong>banco de dados</strong>.</p>
<p>Quem cuida do banco é um programa chamado <strong>SGBD</strong> (Sistema Gerenciador de Banco de Dados). Exemplos famosos: <strong>PostgreSQL</strong>, <strong>MySQL</strong>, <strong>SQL Server</strong>, <strong>SQLite</strong> e <strong>MongoDB</strong>. Ele guarda os dados com segurança, deixa várias pessoas usarem ao mesmo tempo e responde às perguntas que fazemos.</p>` },
        { tipo: 'texto', html: `<p>Existem dois grandes tipos:</p>
<ul>
<li><strong>Relacional (SQL):</strong> os dados ficam em <strong>tabelas</strong>, como planilhas, que se relacionam entre si. Consultamos com a linguagem <strong>SQL</strong> (<em>Structured Query Language</em>, "linguagem de consulta estruturada"). Ex.: PostgreSQL, MySQL.</li>
<li><strong>NoSQL</strong> ("não só SQL"): guarda dados de outros jeitos — documentos parecidos com JSON (MongoDB), pares chave-valor (Redis), grafos (Neo4j). Mais flexível na estrutura, comum em casos com muito volume ou formato variável.</li>
</ul>` },
        { tipo: 'texto', html: `<p>Num banco relacional, cada <strong>tabela</strong> guarda um tipo de coisa. Olhe a tabela <code>clientes</code>:</p>
<table><tr><th>id</th><th>nome</th><th>cidade</th></tr>
<tr><td>1</td><td>Ana</td><td>Recife</td></tr>
<tr><td>2</td><td>Bruno</td><td>Curitiba</td></tr>
<tr><td>3</td><td>Carla</td><td>Recife</td></tr></table>
<ul><li><strong>Colunas</strong> (ou campos/atributos): as características — id, nome, cidade. Cada coluna tem um <strong>tipo</strong> (número, texto, data...).</li>
<li><strong>Linhas</strong> (ou registros): cada cliente é uma linha.</li></ul>` },
        { tipo: 'dica', html: 'Se você já usou Excel ou Planilhas Google, pense assim: o banco é o arquivo, cada tabela é uma aba, cada coluna é um cabeçalho e cada linha é um registro. A diferença é que o banco aguenta milhões de linhas e regras rígidas.' },
        { tipo: 'texto', html: `<p>A <strong>chave primária</strong> (<em>primary key</em>, PK) é a coluna que <strong>identifica cada linha de forma única</strong> — como o CPF de uma pessoa. Na tabela acima é o <code>id</code>. Não pode repetir nem ficar vazia.</p>
<p>A <strong>chave estrangeira</strong> (<em>foreign key</em>, FK) é uma coluna que <strong>aponta para a chave primária de outra tabela</strong>, criando a ligação entre elas:</p>
<table><tr><th>id</th><th>cliente_id (FK)</th><th>valor</th></tr>
<tr><td>10</td><td>1</td><td>150.00</td></tr>
<tr><td>11</td><td>1</td><td>80.00</td></tr>
<tr><td>12</td><td>3</td><td>200.00</td></tr></table>
<p>Na tabela <code>pedidos</code>, o <code>cliente_id = 1</code> diz que os pedidos 10 e 11 são da Ana.</p>` },
        { tipo: 'check', pergunta: 'Qual coluna identifica de forma única cada linha de uma tabela?', opcoes: ['Chave estrangeira', 'Chave primária', 'Qualquer coluna de texto'], correta: 1, explicacao: 'A chave primária é única e não pode ser vazia. A estrangeira aponta para a primária de outra tabela, e pode repetir.' },
        { tipo: 'atencao', html: 'Erro comum: usar o <strong>nome</strong> como chave primária. Duas pessoas podem se chamar "Ana Souza", e nomes mudam. Prefira um <code>id</code> numérico gerado pelo banco.' },
        { tipo: 'texto', html: `<p>Criar uma tabela em SQL usa o comando <code>CREATE TABLE</code>, dizendo o nome e o tipo de cada coluna:</p>` },
        { tipo: 'codigo', legenda: 'SQL', codigo: `CREATE TABLE clientes (
  id     INTEGER PRIMARY KEY,
  nome   VARCHAR(100) NOT NULL,   -- texto de até 100 letras, obrigatório
  cidade VARCHAR(50)
);

CREATE TABLE pedidos (
  id         INTEGER PRIMARY KEY,
  cliente_id INTEGER REFERENCES clientes(id),  -- chave estrangeira
  valor      DECIMAL(10, 2)                    -- número com 2 casas decimais
);` },
        { tipo: 'trabalho', html: 'Quase todo sistema de empresa — e-commerce, banco, app de delivery, sistema de clínica — tem um banco relacional no centro. Mesmo devs que não são "do banco" escrevem SQL toda semana para investigar um problema ("esse pedido foi gravado?") ou gerar um relatório.' },
        { tipo: 'check', pergunta: 'Um app guarda perfis em documentos no formato JSON, cada um com campos diferentes. Esse banco é provavelmente:', opcoes: ['NoSQL de documentos, como MongoDB', 'Relacional, como PostgreSQL', 'Uma planilha'], correta: 0, explicacao: 'Bancos de documentos (NoSQL) como o MongoDB guardam registros parecidos com JSON e aceitam estrutura flexível.' }
      ]
    },
    {
      id: 'banco-dados-2',
      titulo: 'Modelagem: relacionamentos e normalização',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Modelar</strong> um banco é decidir, antes de programar, <em>quais tabelas existem, quais colunas cada uma tem e como elas se ligam</em>. É a planta da casa antes de levantar as paredes.</p>
<p>As ligações entre tabelas se chamam <strong>relacionamentos</strong> e têm três tipos (a "cardinalidade"):</p>` },
        { tipo: 'texto', html: `<ul>
<li><strong>1:1 (um para um):</strong> cada pessoa tem um CPF, e cada CPF é de uma pessoa. Ex.: <code>usuarios</code> e <code>perfis</code>.</li>
<li><strong>1:N (um para muitos):</strong> um cliente faz <em>muitos</em> pedidos, mas cada pedido é de <em>um</em> cliente. É o mais comum. Resolve-se colocando a chave estrangeira no lado "muitos" (<code>pedidos.cliente_id</code>).</li>
<li><strong>N:N (muitos para muitos):</strong> um aluno cursa várias disciplinas, e cada disciplina tem vários alunos. Resolve-se com uma <strong>tabela intermediária</strong> (também chamada de tabela associativa) que guarda os pares.</li>
</ul>` },
        { tipo: 'codigo', legenda: 'SQL', codigo: `-- N:N entre alunos e disciplinas: tabela intermediária
CREATE TABLE matriculas (
  aluno_id      INTEGER REFERENCES alunos(id),
  disciplina_id INTEGER REFERENCES disciplinas(id),
  PRIMARY KEY (aluno_id, disciplina_id)  -- o par não pode repetir
);` },
        { tipo: 'check', pergunta: 'Como se representa um relacionamento N:N (muitos para muitos) num banco relacional?', opcoes: ['Com uma chave estrangeira em cada tabela', 'Com uma tabela intermediária que guarda os pares', 'Não é possível representar'], correta: 1, explicacao: 'N:N precisa de uma terceira tabela (ex.: matriculas) com uma chave estrangeira para cada lado.' },
        { tipo: 'texto', html: `<p>Para desenhar o modelo usamos o <strong>diagrama ER</strong> (Entidade-Relacionamento): cada <strong>entidade</strong> (tabela) é uma caixa com seus atributos, e linhas ligam as caixas indicando a cardinalidade (1, N). Ferramentas como dbdiagram.io, draw.io ou MySQL Workbench ajudam a desenhar.</p>` },
        { tipo: 'codigo', legenda: 'Pseudocódigo', codigo: `[ CLIENTES ]  1 ────────< N  [ PEDIDOS ]  N >────────< N  [ PRODUTOS ]
  id (PK)                     id (PK)                       id (PK)
  nome                        cliente_id (FK)               nome
  cidade                      data                          preco

(PEDIDOS x PRODUTOS é N:N → vira a tabela itens_pedido)` },
        { tipo: 'texto', html: `<p><strong>Normalização</strong> é o processo de organizar as tabelas para <strong>evitar dados repetidos</strong> e inconsistências. A ideia central: <em>cada informação guardada em um único lugar</em>.</p>
<p>Ruim: uma tabela de pedidos que repete o nome e a cidade do cliente em todo pedido. Se a Ana mudar de cidade, você teria que atualizar dezenas de linhas — e, se esquecer uma, os dados se contradizem. Bom: guardar a cidade só na tabela <code>clientes</code> e, nos pedidos, apenas o <code>cliente_id</code>.</p>` },
        { tipo: 'dica', html: 'As "formas normais" (1FN, 2FN, 3FN) são regras formais de normalização. Resumo de iniciante: <strong>1FN</strong> — uma informação por célula, sem listas dentro de uma coluna; <strong>2FN e 3FN</strong> — cada coluna deve depender da chave da própria tabela, e não de outra coluna.' },
        { tipo: 'atencao', html: 'Erro comum: colocar vários valores numa coluna, como <code>telefones = "9999-1111, 9888-2222"</code>. Fica difícil buscar e atualizar. Crie uma tabela <code>telefones</code> com <code>cliente_id</code> (relacionamento 1:N).' },
        { tipo: 'trabalho', html: 'Antes de uma funcionalidade nova, é comum a equipe discutir o modelo num diagrama ER. Um erro de modelagem custa caro depois, porque mudar tabelas com milhões de linhas em produção (o sistema real, usado pelos clientes) exige planejamento e "migrações" cuidadosas.' },
        { tipo: 'check', pergunta: 'Um cliente tem muitos pedidos e cada pedido é de um cliente. Onde fica a chave estrangeira?', opcoes: ['Na tabela clientes (pedido_id)', 'Na tabela pedidos (cliente_id)', 'Numa tabela intermediária obrigatoriamente'], correta: 1, explicacao: 'No 1:N, a chave estrangeira vai no lado "muitos": cada pedido guarda o id do seu cliente. Tabela intermediária é para N:N.' }
      ]
    },
    {
      id: 'banco-dados-3',
      titulo: 'SQL na prática: CRUD',
      minutos: 15,
      conteudo: [
        { tipo: 'texto', html: `<p>As quatro operações básicas com dados formam a sigla <strong>CRUD</strong>: <strong>C</strong>reate (criar), <strong>R</strong>ead (ler), <strong>U</strong>pdate (atualizar), <strong>D</strong>elete (apagar). Em SQL: <code>INSERT</code>, <code>SELECT</code>, <code>UPDATE</code> e <code>DELETE</code>.</p>` },
        { tipo: 'codigo', legenda: 'SQL', codigo: `-- C: inserir linhas
INSERT INTO clientes (id, nome, cidade) VALUES (1, 'Ana', 'Recife');
INSERT INTO clientes (id, nome, cidade) VALUES (2, 'Bruno', 'Curitiba');
INSERT INTO clientes (id, nome, cidade) VALUES (3, 'Carla', 'Recife');` },
        { tipo: 'texto', html: `<p>O <code>SELECT</code> busca dados. Partes principais, sempre nesta ordem:</p>
<ul><li><code>SELECT colunas</code> — quais colunas trazer (<code>*</code> = todas)</li>
<li><code>FROM tabela</code> — de onde</li>
<li><code>WHERE condição</code> — filtra as linhas</li>
<li><code>ORDER BY coluna</code> — ordena (<code>ASC</code> crescente, padrão; <code>DESC</code> decrescente)</li>
<li><code>LIMIT n</code> — traz no máximo n linhas</li></ul>` },
        { tipo: 'codigo', legenda: 'SQL', codigo: `-- Todos os clientes
SELECT * FROM clientes;

-- Só nome dos clientes de Recife, em ordem alfabética
SELECT nome FROM clientes
WHERE cidade = 'Recife'
ORDER BY nome;

-- Os 3 pedidos de maior valor
SELECT id, valor FROM pedidos
ORDER BY valor DESC
LIMIT 3;

-- Combinando condições
SELECT * FROM pedidos WHERE valor >= 100 AND cliente_id = 1;` },
        { tipo: 'texto', html: `<p>Para entender o que um <code>SELECT ... WHERE</code> faz, veja o equivalente em JavaScript sobre uma lista de objetos (cada objeto é uma linha):</p>` },
        { tipo: 'codigo', codigo: `const clientes = [
  { id: 1, nome: "Ana", cidade: "Recife" },
  { id: 2, nome: "Bruno", cidade: "Curitiba" },
  { id: 3, nome: "Carla", cidade: "Recife" }
];

// SELECT nome FROM clientes WHERE cidade = 'Recife' ORDER BY nome
const resultado = clientes
  .filter(c => c.cidade === "Recife")          // WHERE
  .sort((a, b) => a.nome.localeCompare(b.nome)) // ORDER BY
  .map(c => c.nome);                             // SELECT nome
console.log(resultado); // ["Ana", "Carla"]`, executavel: true },
        { tipo: 'check', pergunta: 'Qual consulta retorna os 5 produtos mais caros?', opcoes: ['SELECT * FROM produtos ORDER BY preco LIMIT 5', 'SELECT * FROM produtos ORDER BY preco DESC LIMIT 5', 'SELECT * FROM produtos WHERE preco = 5'], correta: 1, explicacao: 'DESC ordena do maior para o menor e LIMIT 5 pega os 5 primeiros. Sem DESC viriam os 5 mais baratos.' },
        { tipo: 'codigo', legenda: 'SQL', codigo: `-- U: atualizar
UPDATE clientes SET cidade = 'Olinda' WHERE id = 1;

-- D: apagar
DELETE FROM pedidos WHERE id = 12;` },
        { tipo: 'atencao', html: '<strong>Nunca esqueça o WHERE</strong> num <code>UPDATE</code> ou <code>DELETE</code>! <code>DELETE FROM clientes;</code> apaga <strong>todos</strong> os clientes. <code>UPDATE clientes SET cidade = \'Olinda\';</code> muda a cidade de <strong>todo mundo</strong>. Macete: escreva primeiro o <code>SELECT</code> com o mesmo WHERE, confira quais linhas vêm, e só então troque por UPDATE/DELETE.' },
        { tipo: 'dica', html: 'Textos em SQL vão entre <strong>aspas simples</strong>: <code>\'Recife\'</code>. Para comparar "parecido com", use <code>LIKE</code>: <code>WHERE nome LIKE \'A%\'</code> traz nomes que começam com A (<code>%</code> = qualquer coisa).' },
        { tipo: 'trabalho', html: 'Histórias de "alguém rodou um DELETE sem WHERE em produção" existem em muitas empresas. Por isso, times sérios fazem backup (cópia de segurança), dão acesso de escrita a poucas pessoas e usam transações (próxima aula) para poder desfazer.' },
        { tipo: 'check', pergunta: 'O que faz <code>DELETE FROM pedidos;</code> (sem WHERE)?', opcoes: ['Dá erro de sintaxe', 'Apaga só o último pedido', 'Apaga todos os pedidos da tabela'], correta: 2, explicacao: 'Sem WHERE, o DELETE vale para todas as linhas. Não dá erro — por isso é tão perigoso.' }
      ]
    },
    {
      id: 'banco-dados-4',
      titulo: 'JOIN, agrupamentos, índices e transações',
      minutos: 15,
      conteudo: [
        { tipo: 'texto', html: `<p>Os dados ficam espalhados em tabelas (graças à normalização). Para juntá-los numa consulta usamos o <strong>JOIN</strong> ("junção"): ele combina linhas de duas tabelas usando a coluna que as liga.</p>` },
        { tipo: 'codigo', legenda: 'SQL', codigo: `-- Nome do cliente ao lado de cada pedido
SELECT clientes.nome, pedidos.valor
FROM pedidos
JOIN clientes ON clientes.id = pedidos.cliente_id;

-- Resultado:
-- Ana   | 150.00
-- Ana   |  80.00
-- Carla | 200.00` },
        { tipo: 'texto', html: `<p>O <code>JOIN</code> simples (chamado <strong>INNER JOIN</strong>) só traz linhas que têm par nas duas tabelas — o Bruno, sem pedidos, não aparece. O <strong>LEFT JOIN</strong> traz <em>todas</em> as linhas da tabela da esquerda, mesmo sem par (as colunas da outra vêm como <code>NULL</code>, que significa "vazio/sem valor").</p>` },
        { tipo: 'texto', html: `<p><strong>Funções de agregação</strong> resumem várias linhas num só valor: <code>COUNT</code> (contar), <code>SUM</code> (somar), <code>AVG</code> (média), <code>MIN</code> e <code>MAX</code>. Com <code>GROUP BY</code>, o resumo é feito <strong>por grupo</strong>.</p>` },
        { tipo: 'codigo', legenda: 'SQL', codigo: `-- Quantos clientes há em cada cidade
SELECT cidade, COUNT(*) AS total
FROM clientes
GROUP BY cidade;
-- Recife   | 2
-- Curitiba | 1

-- Total gasto e ticket médio por cliente
SELECT cliente_id, SUM(valor) AS gasto, AVG(valor) AS media
FROM pedidos
GROUP BY cliente_id;

-- Só clientes que gastaram mais de 100 (HAVING filtra grupos)
SELECT cliente_id, SUM(valor) AS gasto
FROM pedidos
GROUP BY cliente_id
HAVING SUM(valor) > 100;` },
        { tipo: 'codigo', codigo: `// GROUP BY cidade + COUNT(*) em JavaScript
const clientes = [
  { nome: "Ana", cidade: "Recife" },
  { nome: "Bruno", cidade: "Curitiba" },
  { nome: "Carla", cidade: "Recife" }
];
const porCidade = {};
for (const c of clientes) {
  porCidade[c.cidade] = (porCidade[c.cidade] || 0) + 1;
}
console.log(porCidade); // { Recife: 2, Curitiba: 1 }`, executavel: true },
        { tipo: 'check', pergunta: 'Qual consulta retorna quantos pedidos cada cliente fez?', opcoes: ['SELECT cliente_id, COUNT(*) FROM pedidos GROUP BY cliente_id', 'SELECT COUNT(*) FROM pedidos', 'SELECT cliente_id, SUM(id) FROM pedidos'], correta: 0, explicacao: 'GROUP BY cliente_id separa os pedidos por cliente e COUNT(*) conta quantos há em cada grupo. Sem GROUP BY, COUNT conta o total geral.' },
        { tipo: 'texto', html: `<p>Um <strong>índice</strong> é como o índice remissivo no fim de um livro: em vez de folhear página por página, você vai direto à página certa. Sem índice, o banco lê a tabela inteira (O(n)); com índice numa coluna, as buscas por ela ficam muito mais rápidas (perto de O(log n)). A chave primária já ganha índice automaticamente.</p>` },
        { tipo: 'codigo', legenda: 'SQL', codigo: `CREATE INDEX idx_clientes_cidade ON clientes(cidade);
-- Agora WHERE cidade = 'Recife' fica rápido mesmo com milhões de linhas` },
        { tipo: 'atencao', html: 'Índice não é de graça: ocupa espaço e deixa <code>INSERT</code>/<code>UPDATE</code> um pouco mais lentos, porque o índice também precisa ser atualizado. Crie índices nas colunas que você realmente usa para filtrar e juntar.' },
        { tipo: 'texto', html: `<p>Uma <strong>transação</strong> agrupa vários comandos que devem acontecer <strong>todos ou nenhum</strong>. Exemplo clássico: transferir R$ 100 da conta A para a B são dois UPDATEs; se a luz cair entre eles, o dinheiro não pode sumir. Com transação, ou os dois são confirmados (<code>COMMIT</code>) ou tudo é desfeito (<code>ROLLBACK</code>).</p>` },
        { tipo: 'codigo', legenda: 'SQL', codigo: `BEGIN;  -- início da transação
UPDATE contas SET saldo = saldo - 100 WHERE id = 'A';
UPDATE contas SET saldo = saldo + 100 WHERE id = 'B';
COMMIT; -- confirma tudo (ou ROLLBACK; para desfazer tudo)` },
        { tipo: 'dica', html: 'As garantias de uma transação têm a sigla <strong>ACID</strong>: <strong>A</strong>tomicidade (tudo ou nada), <strong>C</strong>onsistência (regras do banco respeitadas), <strong>I</strong>solamento (transações ao mesmo tempo não se atrapalham) e <strong>D</strong>urabilidade (o que foi confirmado não se perde).' },
        { tipo: 'trabalho', html: 'Relatórios ("vendas por mês", "clientes por estado") são GROUP BY puro. Quando uma tela fica lenta, uma das primeiras investigações é ver se a consulta está usando índice. E qualquer operação com dinheiro ou estoque usa transação.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'O que é um SGBD?', opcoes: ['Uma linguagem de programação para sites', 'O programa que gerencia o banco de dados, como PostgreSQL ou MySQL', 'Uma tabela especial', 'Um tipo de chave estrangeira'], correta: 1, explicacao: 'SGBD = Sistema Gerenciador de Banco de Dados: o software que guarda e consulta os dados. Não é linguagem, tabela nem chave.', dificuldade: 1 },
    { pergunta: 'Numa tabela, cada registro (um cliente, um pedido) é representado por:', opcoes: ['Uma coluna', 'Uma linha', 'Um índice', 'Um banco'], correta: 1, explicacao: 'Cada registro é uma linha. As colunas são as características (nome, cidade...).', dificuldade: 1 },
    { pergunta: 'Qual a principal característica de uma chave primária?', opcoes: ['Identifica cada linha de forma única e não pode ser vazia', 'Aponta para outra tabela', 'Sempre é um texto', 'Pode se repetir'], correta: 0, explicacao: 'Chave primária é única e obrigatória. Quem aponta para outra tabela é a chave estrangeira; ela pode ser número ou texto.', dificuldade: 1 },
    { pergunta: 'MongoDB é um exemplo de banco:', opcoes: ['Relacional', 'De planilhas', 'NoSQL de documentos', 'Que só funciona offline'], correta: 2, explicacao: 'MongoDB guarda documentos parecidos com JSON — é NoSQL. PostgreSQL e MySQL é que são relacionais.', dificuldade: 1 },
    { pergunta: 'Qual comando SQL insere uma nova linha?', opcoes: ['SELECT', 'UPDATE', 'CREATE TABLE', 'INSERT INTO'], correta: 3, explicacao: 'INSERT INTO adiciona linhas. SELECT lê, UPDATE altera linhas existentes e CREATE TABLE cria a tabela em si.', dificuldade: 1 },
    { pergunta: 'Qual consulta retorna o nome de todos os clientes de Recife?', opcoes: ["SELECT nome FROM clientes WHERE cidade = 'Recife'", "SELECT clientes FROM nome WHERE 'Recife'", "SELECT * WHERE cidade = 'Recife'", "GET nome FROM clientes IF cidade = 'Recife'"], correta: 0, explicacao: 'A ordem é SELECT colunas FROM tabela WHERE condição. As outras trocam tabela e coluna, esquecem o FROM ou usam comandos que não existem em SQL.', dificuldade: 1 },
    { pergunta: 'Para que serve o ORDER BY?', opcoes: ['Filtrar linhas', 'Ordenar o resultado', 'Limitar a quantidade de linhas', 'Agrupar linhas'], correta: 1, explicacao: 'ORDER BY ordena. Filtrar é WHERE, limitar é LIMIT e agrupar é GROUP BY.', dificuldade: 1 },
    { pergunta: 'Qual o risco de rodar <code>UPDATE produtos SET preco = 0;</code>?', opcoes: ['Nenhum, só atualiza o primeiro produto', 'Dá erro porque falta WHERE', 'Zera o preço de TODOS os produtos', 'Apaga a tabela'], correta: 2, explicacao: 'Sem WHERE, o UPDATE vale para todas as linhas. Não dá erro e não apaga a tabela — só zera tudo, o que já é um desastre.', dificuldade: 1 },
    { pergunta: 'Um aluno cursa várias disciplinas e uma disciplina tem vários alunos. Que relacionamento é esse e como se modela?', opcoes: ['1:1, com a mesma chave primária', '1:N, com chave estrangeira em alunos', 'N:N, com uma tabela intermediária (ex.: matriculas)', 'Não dá para modelar em banco relacional'], correta: 2, explicacao: 'É muitos-para-muitos (N:N), que exige uma tabela intermediária com uma FK para cada lado.', dificuldade: 2 },
    { pergunta: 'Qual consulta retorna os 3 pedidos mais recentes (coluna data)?', opcoes: ['SELECT * FROM pedidos ORDER BY data LIMIT 3', 'SELECT * FROM pedidos ORDER BY data DESC LIMIT 3', 'SELECT * FROM pedidos WHERE data = 3', 'SELECT TOP data FROM pedidos'], correta: 1, explicacao: 'Mais recentes = datas maiores primeiro (DESC), e LIMIT 3 pega só três. Sem DESC viriam os 3 mais antigos.', dificuldade: 2 },
    { pergunta: 'Qual consulta retorna quantos clientes existem em cada cidade?', opcoes: ['SELECT cidade, COUNT(*) FROM clientes GROUP BY cidade', 'SELECT COUNT(cidade) FROM clientes', 'SELECT cidade FROM clientes ORDER BY cidade', 'SELECT SUM(cidade) FROM clientes GROUP BY nome'], correta: 0, explicacao: 'GROUP BY cidade cria um grupo por cidade e COUNT(*) conta as linhas de cada um. Sem GROUP BY, conta o total; SUM em texto não faz sentido.', dificuldade: 2 },
    { pergunta: 'O que o INNER JOIN entre clientes e pedidos retorna?', opcoes: ['Todos os clientes, mesmo sem pedidos', 'Só a tabela da direita', 'Todas as combinações possíveis sem filtro', 'Apenas as linhas que têm correspondência nas duas tabelas'], correta: 3, explicacao: 'INNER JOIN traz só os pares que casam pela condição ON. Todos os clientes, mesmo sem pedido, seria LEFT JOIN.', dificuldade: 2 },
    { pergunta: 'Qual o objetivo principal da normalização?', opcoes: ['Deixar o banco mais bonito', 'Evitar dados repetidos e inconsistências, guardando cada informação em um só lugar', 'Criar índices automaticamente', 'Transformar o banco em NoSQL'], correta: 1, explicacao: 'Normalizar é organizar as tabelas para não duplicar informação, o que evita contradições quando algo muda.', dificuldade: 2 },
    { pergunta: 'Para que serve um índice num banco de dados?', opcoes: ['Acelerar buscas por uma coluna, como o índice remissivo de um livro', 'Numerar as linhas automaticamente', 'Garantir que a transação seja atômica', 'Fazer backup'], correta: 0, explicacao: 'O índice evita ler a tabela inteira ao filtrar por aquela coluna. Numerar é papel de uma coluna id; atomicidade é de transações.', dificuldade: 2 },
    { pergunta: 'Numa transação, o que faz o ROLLBACK?', opcoes: ['Desfaz todas as alterações feitas desde o BEGIN', 'Confirma todas as alterações', 'Apaga a tabela', 'Repete a transação'], correta: 0, explicacao: 'ROLLBACK desfaz tudo da transação; COMMIT é que confirma.', dificuldade: 2 },
    { pergunta: 'Qual consulta retorna o valor médio dos pedidos?', opcoes: ['SELECT SUM(valor) FROM pedidos', 'SELECT COUNT(valor) FROM pedidos', 'SELECT AVG(valor) FROM pedidos', 'SELECT MAX(valor) FROM pedidos'], correta: 2, explicacao: 'AVG calcula a média. SUM soma, COUNT conta e MAX pega o maior.', dificuldade: 2 },
    { pergunta: 'Dadas as tabelas <code>clientes(id, nome)</code> e <code>pedidos(id, cliente_id, valor)</code>, qual consulta mostra o nome do cliente e o total gasto por ele?', opcoes: ['SELECT nome, SUM(valor) FROM clientes, pedidos', 'SELECT c.nome, SUM(p.valor) FROM clientes c JOIN pedidos p ON p.cliente_id = c.id GROUP BY c.nome', 'SELECT nome, valor FROM pedidos GROUP BY valor', 'SELECT c.nome, COUNT(p.valor) FROM clientes c'], correta: 1, explicacao: 'É preciso juntar as tabelas pela FK (JOIN ... ON p.cliente_id = c.id), agrupar por cliente e somar o valor. As outras não ligam as tabelas corretamente, não agrupam por cliente ou contam em vez de somar.', dificuldade: 3 },
    { pergunta: 'Qual é a diferença entre WHERE e HAVING?', opcoes: ['São a mesma coisa', 'HAVING filtra linhas e WHERE filtra colunas', 'WHERE só funciona com números', 'WHERE filtra linhas antes de agrupar; HAVING filtra os grupos depois do GROUP BY'], correta: 3, explicacao: 'WHERE age em cada linha antes do agrupamento; HAVING age sobre o resultado agrupado, permitindo condições como HAVING COUNT(*) > 5.', dificuldade: 3 },
    { pergunta: 'Uma transferência bancária faz dois UPDATEs (tirar de A e pôr em B). Por que usar transação?', opcoes: ['Para que a consulta fique mais rápida', 'Porque UPDATE não funciona fora de transação', 'Para garantir que ou os dois aconteçam ou nenhum, sem dinheiro sumir no meio', 'Para criar um índice'], correta: 2, explicacao: 'É a atomicidade (o A de ACID): se algo falhar entre os dois comandos, o ROLLBACK evita estado inconsistente. Não tem a ver com velocidade nem índice.', dificuldade: 3 },
    { pergunta: 'Uma tabela <code>pedidos</code> guarda <code>nome_cliente</code> e <code>cidade_cliente</code> em toda linha. Qual problema isso causa?', opcoes: ['Se o cliente mudar de cidade, é preciso atualizar várias linhas e os dados podem ficar contraditórios', 'Nenhum, é a forma recomendada', 'O banco não aceita colunas de texto em pedidos', 'Impede o uso de ORDER BY'], correta: 0, explicacao: 'É falta de normalização: a mesma informação repetida em muitos lugares. O certo é guardar só cliente_id e manter nome e cidade na tabela clientes.', dificuldade: 3 }
  ],
  desafios: [
    {
      id: 'banco-dados-d1',
      titulo: 'Um WHERE em JavaScript',
      enunciado: '<p>Imite o SQL <code>SELECT * FROM tabela WHERE coluna = valor</code>.</p><p>Escreva <code>selecionar(linhas, coluna, valor)</code> que recebe uma lista de objetos (as linhas), o nome de uma coluna e um valor, e retorna <strong>uma nova lista</strong> só com as linhas em que <code>linha[coluna] === valor</code>, mantendo a ordem original.</p><p>Exemplo: <code>selecionar([{nome:"Ana", cidade:"Recife"}, {nome:"Bia", cidade:"Natal"}], "cidade", "Recife")</code> → <code>[{nome:"Ana", cidade:"Recife"}]</code>.</p>',
      codigoInicial: 'function selecionar(linhas, coluna, valor) {\n  // seu código aqui\n  return linhas;\n}',
      nomeFuncao: 'selecionar',
      testes: [
        { entrada: [[{ nome: 'Ana', cidade: 'Recife' }, { nome: 'Bia', cidade: 'Natal' }, { nome: 'Caio', cidade: 'Recife' }], 'cidade', 'Recife'], esperado: [{ nome: 'Ana', cidade: 'Recife' }, { nome: 'Caio', cidade: 'Recife' }] },
        { entrada: [[{ id: 1, ativo: true }, { id: 2, ativo: false }], 'ativo', false], esperado: [{ id: 2, ativo: false }] },
        { entrada: [[{ id: 1, nota: 10 }, { id: 2, nota: 7 }], 'nota', 10], esperado: [{ id: 1, nota: 10 }] },
        { entrada: [[{ id: 1, cidade: 'Recife' }], 'cidade', 'Natal'], esperado: [] },
        { entrada: [[], 'cidade', 'Recife'], esperado: [] }
      ],
      dica: 'O método filter faz exatamente o papel do WHERE: linhas.filter(l => l[coluna] === valor). Use colchetes porque o nome da coluna está numa variável.',
      solucao: 'function selecionar(linhas, coluna, valor) {\n  return linhas.filter(l => l[coluna] === valor);\n}'
    },
    {
      id: 'banco-dados-d2',
      titulo: 'GROUP BY com COUNT',
      enunciado: '<p>Imite o SQL <code>SELECT coluna, COUNT(*) FROM tabela GROUP BY coluna</code>.</p><p>Escreva <code>contarPor(linhas, coluna)</code> que retorna um <strong>objeto</strong> onde cada chave é um valor encontrado na coluna e o valor é quantas linhas têm aquele valor. As chaves devem aparecer na ordem em que cada valor surge pela primeira vez.</p><p>Exemplo: <code>contarPor([{cidade:"Recife"}, {cidade:"Natal"}, {cidade:"Recife"}], "cidade")</code> → <code>{ "Recife": 2, "Natal": 1 }</code>.</p>',
      codigoInicial: 'function contarPor(linhas, coluna) {\n  const grupos = {};\n  // seu código aqui\n  return grupos;\n}',
      nomeFuncao: 'contarPor',
      testes: [
        { entrada: [[{ cidade: 'Recife' }, { cidade: 'Natal' }, { cidade: 'Recife' }], 'cidade'], esperado: { Recife: 2, Natal: 1 } },
        { entrada: [[{ status: 'pago', v: 10 }, { status: 'pendente', v: 5 }, { status: 'pago', v: 7 }, { status: 'pago', v: 1 }], 'status'], esperado: { pago: 3, pendente: 1 } },
        { entrada: [[], 'cidade'], esperado: {} },
        { entrada: [[{ uf: 'SP' }], 'uf'], esperado: { SP: 1 } },
        { entrada: [[{ tipo: 'A' }, { tipo: 'B' }, { tipo: 'C' }], 'tipo'], esperado: { A: 1, B: 1, C: 1 } }
      ],
      dica: 'Percorra as linhas; para cada uma, pegue const chave = linha[coluna] e faça grupos[chave] = (grupos[chave] || 0) + 1.',
      solucao: 'function contarPor(linhas, coluna) {\n  const grupos = {};\n  for (const linha of linhas) {\n    const chave = linha[coluna];\n    grupos[chave] = (grupos[chave] || 0) + 1;\n  }\n  return grupos;\n}'
    }
  ],
  flashcards: [
    { frente: 'Banco de dados', verso: 'Lugar permanente e organizado para guardar dados, gerenciado por um SGBD (PostgreSQL, MySQL, MongoDB...).' },
    { frente: 'Relacional x NoSQL', verso: 'Relacional: tabelas ligadas entre si, consultadas com SQL. NoSQL: documentos, chave-valor, grafos; estrutura mais flexível.' },
    { frente: 'Chave primária (PK)', verso: 'Coluna que identifica cada linha de forma única. Não repete nem fica vazia. Ex.: id.' },
    { frente: 'Chave estrangeira (FK)', verso: 'Coluna que aponta para a chave primária de outra tabela, criando o relacionamento. Ex.: pedidos.cliente_id.' },
    { frente: 'Relacionamento 1:N', verso: 'Um para muitos (um cliente, muitos pedidos). A FK fica no lado "muitos".' },
    { frente: 'Relacionamento N:N', verso: 'Muitos para muitos (alunos e disciplinas). Precisa de uma tabela intermediária.' },
    { frente: 'Normalização', verso: 'Organizar tabelas para que cada informação fique num só lugar, evitando repetição e contradições.' },
    { frente: 'CRUD em SQL', verso: 'Create = INSERT, Read = SELECT, Update = UPDATE, Delete = DELETE.' },
    { frente: 'Ordem do SELECT', verso: 'SELECT colunas FROM tabela WHERE filtro GROUP BY grupo HAVING filtro-de-grupo ORDER BY coluna LIMIT n.' },
    { frente: 'JOIN', verso: 'Junta linhas de duas tabelas pela coluna que as liga: JOIN clientes ON clientes.id = pedidos.cliente_id.' },
    { frente: 'Índice', verso: 'Estrutura que acelera buscas por uma coluna, como o índice de um livro. Custa espaço e deixa escritas um pouco mais lentas.' },
    { frente: 'Transação (ACID)', verso: 'Grupo de comandos que acontece todo ou nada. BEGIN ... COMMIT (confirma) ou ROLLBACK (desfaz).' }
  ]
});
