// Banco de dados SQL de verdade (SQLite), sem internet.
// Cada execução começa do zero, com quatro tabelas de exemplo.
importScripts('../../vendor/sql/sql-wasm.js');
const carga = initSqlJs({ locateFile: (f) => '../../vendor/sql/' + f });

const EXEMPLOS = {
  clientes: ['CREATE TABLE clientes (id INTEGER PRIMARY KEY, nome VARCHAR(100) NOT NULL, cidade VARCHAR(50));',
    "INSERT INTO clientes VALUES (1,'Ana','Recife'),(2,'Bruno','Curitiba'),(3,'Carla','Recife'),(4,'Diego','Belém'),(5,'Elisa','Curitiba');"],
  pedidos: ['CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER REFERENCES clientes(id), valor DECIMAL(10,2));',
    'INSERT INTO pedidos VALUES (10,1,150),(11,1,80),(12,3,200),(13,2,45.5),(14,5,320);'],
  alunos: ['CREATE TABLE alunos (id INTEGER PRIMARY KEY, nome VARCHAR(100), nota DECIMAL(4,1));', "INSERT INTO alunos VALUES (1,'Bia',9),(2,'Caio',6.5),(3,'Lia',7.5);"],
  contas: ['CREATE TABLE contas (id TEXT PRIMARY KEY, saldo DECIMAL(10,2));', "INSERT INTO contas VALUES ('A',500),('B',120);"]
};
function banco(SQL, codigo, comLinhas) {
  const db = new SQL.Database();
  for (const [nome, [criar, inserir]] of Object.entries(EXEMPLOS)) {
    // se a pessoa vai criar a tabela, não crio a de exemplo
    if (new RegExp('create\\s+table\\s+(if\\s+not\\s+exists\\s+)?["`]?' + nome + '\\b', 'i').test(codigo)) continue;
    db.run(criar); if (comLinhas) db.run(inserir);
  }
  return db;
}
function rodar(SQL, codigo, comLinhas) {
  const db = banco(SQL, codigo, comLinhas); const tabelas = [];
  try {
    let mudou = 0;
    for (const st of db.iterateStatements(codigo)) {
      const colunas = st.getColumnNames(); const linhas = [];
      while (st.step()) { if (colunas.length && linhas.length < 200) linhas.push(st.get()); }
      if (colunas.length) tabelas.push({ colunas, linhas });
      else if (/^\s*(--[^\n]*\n\s*)*(insert|update|delete)/i.test(st.getSQL())) mudou += db.getRowsModified();
    }
    return { tabelas, mudou };
  } catch (e) { return { tabelas, erroGeral: e.message }; } finally { db.close(); }
}
self.onmessage = async ({ data }) => {
  try {
    const SQL = await carga;
    postMessage({ tipo: 'comecou' });
    let r = rodar(SQL, data.codigo, true);
    // inserindo os mesmos números de exemplo da aula: repete com as tabelas vazias
    if (r.erroGeral && /UNIQUE constraint failed: (clientes|pedidos|contas|alunos)\./.test(r.erroGeral)) {
      const r2 = rodar(SQL, data.codigo, false);
      if (!r2.erroGeral) { r = r2; r.vazias = true; }
    }
    postMessage({ tipo: 'fim', r });
  } catch (e) { postMessage({ tipo: 'fim', r: { erroGeral: String((e && e.message) || e) } }); }
};
