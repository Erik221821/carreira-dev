registrarDisciplina({
  id: 'python',
  nome: 'Python',
  semestre: 1,
  nivel: 1,
  eletiva: true,
  linguagem: 'Python',
  icone: '🐍',
  resumo: 'A linguagem mais usada para dados, inteligência artificial e automação: sintaxe limpa, indentação no lugar de chaves e muita coisa pronta. A mais fácil para começar a programar.',
  aulas: [
    {
      id: 'python-1',
      titulo: 'Primeiros passos: sintaxe, print, input e tipos',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Python</strong> foi criada em 1991 pelo holandês Guido van Rossum, com uma meta: ser <strong>fácil de ler</strong>. O nome vem do grupo de humor britânico Monty Python, não da cobra (mas o símbolo virou a cobra mesmo).</p>
<p>Python é <strong>interpretada</strong> (um programa chamado interpretador lê e executa seu código) e tem <strong>tipagem dinâmica e forte</strong>: você não declara o tipo das variáveis, mas ela não mistura texto com número sozinha.</p>
<p>Para usar, instale pelo site python.org e rode um arquivo <code>.py</code> no terminal:</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `python ola.py      # no Windows
python3 ola.py     # em Linux e Mac, geralmente` },
        { tipo: 'texto', html: `<p>A primeira grande diferença para JavaScript: <strong>não há chaves <code>{ }</code> nem ponto e vírgula</strong>. Os blocos são marcados pela <strong>indentação</strong> (o recuo no começo da linha, normalmente 4 espaços) e a linha que abre um bloco termina com <strong>dois-pontos</strong> <code>:</code>.</p>` },
        { tipo: 'codigo', legenda: 'Python', codigo: `idade = 20
if idade >= 18:
    print("Pode votar")      # dentro do if (recuado)
    print("E tirar carteira") # também dentro do if
print("Fim")                 # fora do if (sem recuo)` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Pode votar
E tirar carteira
Fim` },
        { tipo: 'codigo', executavel: true, codigo: `// Em JavaScript seria assim (com chaves e ponto e vírgula):
const idade = 20;
if (idade >= 18) {
  console.log("Pode votar");
  console.log("E tirar carteira");
}
console.log("Fim");` },
        { tipo: 'atencao', html: 'Em Python, o recuo <strong>não é enfeite, é regra</strong>. Misturar 2 e 4 espaços, ou esquecer de recuar depois do <code>:</code>, gera <code>IndentationError</code> (erro de indentação). Configure o editor para usar 4 espaços.' },
        { tipo: 'texto', html: `<p><strong>Entrada e saída:</strong> <code>print()</code> mostra na tela (como o <code>console.log</code>). <code>input()</code> mostra uma pergunta e espera a pessoa digitar. Atenção: <code>input()</code> <strong>sempre devolve texto</strong> (<code>str</code>). Para fazer contas, converta com <code>int()</code> (inteiro) ou <code>float()</code> (decimal).</p>` },
        { tipo: 'codigo', legenda: 'Python', codigo: `nome = input("Qual é o seu nome? ")
ano = int(input("Ano de nascimento: "))
idade = 2026 - ano
print(f"Olá, {nome}! Você faz {idade} anos em 2026.")` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Qual é o seu nome? Ana
Ano de nascimento: 2005
Olá, Ana! Você faz 21 anos em 2026.` },
        { tipo: 'texto', html: `<p>Repare no <code>f"..."</code>: é uma <strong>f-string</strong> (string formatada). Com um <code>f</code> antes das aspas, tudo entre <code>{ }</code> é substituído pelo valor. É o equivalente às template strings do JavaScript.</p>
<p><strong>Tipos básicos</strong> (use <code>type(x)</code> para descobrir o tipo):</p>
<table>
<tr><th>Tipo</th><th>O que guarda</th><th>Exemplo</th></tr>
<tr><td><code>int</code></td><td>Número inteiro</td><td><code>42</code></td></tr>
<tr><td><code>float</code></td><td>Número com casas decimais</td><td><code>3.14</code></td></tr>
<tr><td><code>str</code></td><td>Texto (string)</td><td><code>"Olá"</code> ou <code>'Olá'</code></td></tr>
<tr><td><code>bool</code></td><td>Verdadeiro ou falso</td><td><code>True</code>, <code>False</code> (com maiúscula!)</td></tr>
<tr><td><code>NoneType</code></td><td>"Nada", ausência de valor</td><td><code>None</code> (parecido com <code>null</code>)</td></tr>
</table>` },
        { tipo: 'codigo', legenda: 'Python', codigo: `preco = 19.9
quantidade = 3
total = preco * quantidade
print(f"Total: R$ {total:.2f}")   # :.2f = 2 casas decimais
print(type(quantidade))
print(10 / 4)    # divisão comum: sempre dá float
print(10 // 4)   # divisão inteira
print(10 % 4)    # resto
print(2 ** 3)    # potência` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Total: R$ 59.70
<class 'int'>
2.5
2
2
8` },
        { tipo: 'check', pergunta: 'O que acontece com <code>idade = input("Idade: ")</code> seguido de <code>print(idade + 1)</code>, se a pessoa digitar 20?', opcoes: ['Mostra 21', 'Dá erro, porque input devolve texto e Python não soma texto com número', 'Mostra 201'], correta: 1, explicacao: 'input() sempre devolve str. Como Python tem tipagem forte, "20" + 1 gera TypeError. O certo é int(input("Idade: ")).' },
        { tipo: 'dica', html: 'Comentários em Python começam com <code>#</code> (no JavaScript é <code>//</code>). Nomes de variáveis seguem o estilo <strong>snake_case</strong>: palavras minúsculas separadas por sublinhado, como <code>nome_completo</code>.' },
        { tipo: 'trabalho', html: 'Python é a linguagem de "cola" das empresas: um analista escreve em 20 linhas um script que lê uma planilha, cruza dados e manda um e-mail com o resultado. Muita gente entra em tecnologia automatizando uma tarefa chata do próprio setor com Python.' }
      ]
    },
    {
      id: 'python-2',
      titulo: 'Decisões e repetições: if, for e while',
      minutos: 11,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Decisões</strong> usam <code>if</code>, <code>elif</code> (abreviação de "else if", "senão se") e <code>else</code>. Os operadores lógicos são palavras em inglês: <code>and</code> (e), <code>or</code> (ou), <code>not</code> (não) — no lugar de <code>&&</code>, <code>||</code> e <code>!</code> do JavaScript.</p>` },
        { tipo: 'codigo', legenda: 'Python', codigo: `nota = 7.5
frequencia = 80

if nota >= 7 and frequencia >= 75:
    print("Aprovado")
elif nota >= 4:
    print("Recuperação")
else:
    print("Reprovado")` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Aprovado` },
        { tipo: 'check', pergunta: 'Qual palavra Python usa para "senão se"?', opcoes: ['else if', 'elseif', 'elif'], correta: 2, explicacao: 'Python usa elif. "else if" é JavaScript/Java/C; "elseif" é PHP.' },
        { tipo: 'texto', html: `<p>O <strong><code>for</code></strong> do Python percorre os itens de uma sequência. Para contar números, use <code>range()</code>:</p>
<ul>
<li><code>range(5)</code> → 0, 1, 2, 3, 4 (para <strong>antes</strong> do 5)</li>
<li><code>range(1, 6)</code> → 1, 2, 3, 4, 5 (começa no 1, para antes do 6)</li>
<li><code>range(0, 10, 2)</code> → 0, 2, 4, 6, 8 (de 2 em 2)</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Python', codigo: `for i in range(1, 4):
    print(f"Volta {i}")

for letra in "oi":
    print(letra)` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Volta 1
Volta 2
Volta 3
o
i` },
        { tipo: 'codigo', executavel: true, codigo: `// Em JavaScript, o mesmo "for i in range(1, 4)" seria:
for (let i = 1; i < 4; i++) {
  console.log(\`Volta \${i}\`);
}` },
        { tipo: 'atencao', html: 'O erro mais comum: esquecer que o <code>range</code> <strong>não inclui o último número</strong>. Para ir de 1 a 10, use <code>range(1, 11)</code>, não <code>range(1, 10)</code>.' },
        { tipo: 'texto', html: `<p>O <strong><code>while</code></strong> repete <em>enquanto</em> a condição for verdadeira. Use quando você não sabe quantas voltas serão. <code>break</code> sai do laço; <code>continue</code> pula para a próxima volta.</p>` },
        { tipo: 'codigo', legenda: 'Python', codigo: `saldo = 100
meses = 0
while saldo < 150:
    saldo = saldo * 1.1   # rende 10% ao mês
    meses += 1            # Python não tem ++ ; use += 1
print(f"Levou {meses} meses")` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Levou 5 meses` },
        { tipo: 'dica', html: 'Python <strong>não tem</strong> <code>i++</code> nem <code>i--</code>. Use <code>i += 1</code> e <code>i -= 1</code>.' },
        { tipo: 'check', pergunta: 'Quantas vezes <code>print("oi")</code> roda em <code>for i in range(3):</code>?', opcoes: ['3 vezes', '2 vezes', '4 vezes'], correta: 0, explicacao: 'range(3) gera 0, 1 e 2: três valores, três voltas.' },
        { tipo: 'trabalho', html: 'Um uso clássico no trabalho: um <code>for</code> que percorre centenas de arquivos de uma pasta, renomeia ou extrai informações, e um <code>if</code> que separa os que têm problema. O que levaria uma tarde manualmente roda em segundos.' }
      ]
    },
    {
      id: 'python-3',
      titulo: 'Listas, dicionários, tuplas e list comprehension',
      minutos: 13,
      conteudo: [
        { tipo: 'texto', html: `<p>Uma <strong>lista</strong> (<code>list</code>) é uma sequência ordenada que pode mudar — igual ao array do JavaScript. Os índices começam em 0, e Python aceita <strong>índices negativos</strong>: <code>-1</code> é o último item.</p>` },
        { tipo: 'codigo', legenda: 'Python', codigo: `frutas = ["maçã", "banana", "uva"]
frutas.append("manga")        # adiciona no fim (como push)
print(frutas[0])              # primeiro
print(frutas[-1])             # último
print(len(frutas))            # tamanho (como .length)
print(frutas[1:3])            # fatia: do índice 1 até antes do 3
print("uva" in frutas)        # está na lista?` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `maçã
manga
4
['banana', 'uva']
True` },
        { tipo: 'texto', html: `<p>Um <strong>dicionário</strong> (<code>dict</code>) guarda pares <strong>chave → valor</strong>, como uma agenda: você procura pelo nome (chave) e acha o telefone (valor). Parece o objeto do JavaScript.</p>` },
        { tipo: 'codigo', legenda: 'Python', codigo: `aluno = {"nome": "Bia", "idade": 19, "curso": "ADS"}
print(aluno["nome"])
aluno["idade"] = 20                 # altera
aluno["cidade"] = "Recife"          # cria nova chave
print(aluno.get("email", "sem e-mail"))  # get evita erro se a chave não existe

for chave, valor in aluno.items():
    print(f"{chave}: {valor}")` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Bia
sem e-mail
nome: Bia
idade: 20
curso: ADS
cidade: Recife` },
        { tipo: 'atencao', html: 'Acessar uma chave que não existe com colchetes, como <code>aluno["email"]</code>, gera <code>KeyError</code>. No JavaScript daria <code>undefined</code>; em Python o programa para. Use <code>.get()</code> quando a chave pode faltar.' },
        { tipo: 'texto', html: `<p>Uma <strong>tupla</strong> (<code>tuple</code>) é como uma lista, mas <strong>imutável</strong>: depois de criada, não pode ser alterada. Usa parênteses. Serve para dados que andam juntos e não devem mudar, como coordenadas.</p>` },
        { tipo: 'codigo', legenda: 'Python', codigo: `ponto = (10, 20)
x, y = ponto          # "desempacotar": separa em duas variáveis
print(x + y)
ponto[0] = 5          # TypeError: tuplas não podem ser alteradas` },
        { tipo: 'check', pergunta: 'Qual estrutura você usaria para guardar o telefone de cada contato, buscando pelo nome?', opcoes: ['Tupla', 'Dicionário', 'Lista de números'], correta: 1, explicacao: 'Dicionário associa chave (nome) a valor (telefone) e busca direto pela chave.' },
        { tipo: 'texto', html: `<p><strong>List comprehension</strong> ("compreensão de lista") é um jeito curto de criar uma lista a partir de outra, em uma linha só. Leia como uma frase: "<em>x vezes 2, para cada x em números, se x for par</em>".</p>` },
        { tipo: 'codigo', legenda: 'Python', codigo: `numeros = [1, 2, 3, 4, 5, 6]

dobros = [x * 2 for x in numeros]
pares = [x for x in numeros if x % 2 == 0]

print(dobros)
print(pares)` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `[2, 4, 6, 8, 10, 12]
[2, 4, 6]` },
        { tipo: 'codigo', executavel: true, codigo: `// Em JavaScript, o equivalente usa map e filter:
const numeros = [1, 2, 3, 4, 5, 6];
console.log(numeros.map((x) => x * 2));
console.log(numeros.filter((x) => x % 2 === 0));` },
        { tipo: 'trabalho', html: 'Dados que chegam de APIs (serviços que conversam pela internet) em formato JSON viram, em Python, <strong>listas de dicionários</strong>. Saber percorrer e filtrar essa estrutura é o pão de cada dia de quem trabalha com back-end ou dados.' }
      ]
    },
    {
      id: 'python-4',
      titulo: 'Funções, módulos, pip e onde Python é usado',
      minutos: 12,
      conteudo: [
        { tipo: 'texto', html: `<p><strong>Funções</strong> são criadas com <code>def</code> (de "define"). <code>return</code> devolve o resultado. Parâmetros podem ter <strong>valor padrão</strong>, usado quando ninguém informa aquele argumento.</p>` },
        { tipo: 'codigo', legenda: 'Python', codigo: `def saudacao(nome, cumprimento="Olá"):
    return f"{cumprimento}, {nome}!"

print(saudacao("Caio"))
print(saudacao("Caio", "Bom dia"))
print(saudacao(cumprimento="Oi", nome="Lia"))   # argumentos nomeados` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `Olá, Caio!
Bom dia, Caio!
Oi, Lia!` },
        { tipo: 'atencao', html: 'Função sem <code>return</code> devolve <code>None</code>. Se você fizer <code>resultado = mostrar()</code> e a função só tem <code>print</code>, <code>resultado</code> vale <code>None</code>. Mostrar na tela não é o mesmo que devolver um valor.' },
        { tipo: 'check', pergunta: 'Em <code>def area(base, altura=1):</code>, quanto vale <code>area(5)</code> se a função retorna <code>base * altura</code>?', opcoes: ['Erro, faltou um argumento', '5', '0'], correta: 1, explicacao: 'altura tem valor padrão 1, então area(5) = 5 * 1 = 5.' },
        { tipo: 'texto', html: `<p><strong>Módulos</strong> são arquivos <code>.py</code> com código reaproveitável. Python vem com uma <strong>biblioteca padrão</strong> enorme ("baterias incluídas"): matemática, datas, arquivos, números aleatórios... Você traz o que precisa com <code>import</code>.</p>` },
        { tipo: 'codigo', legenda: 'Python', codigo: `import math
from random import randint
from datetime import date

print(math.sqrt(16))       # raiz quadrada
print(randint(1, 6))       # número aleatório de 1 a 6 (um dado)
print(date.today().year)` },
        { tipo: 'codigo', legenda: 'Saída', codigo: `4.0
3
2026` },
        { tipo: 'texto', html: `<p>(O número do dado muda a cada execução.)</p>
<p>Para bibliotecas feitas pela comunidade, existe o <strong>pip</strong>, o gerenciador de pacotes do Python (como o npm do JavaScript). Ele baixa bibliotecas do repositório PyPI.</p>` },
        { tipo: 'codigo', legenda: 'Terminal', codigo: `python -m venv .venv          # cria um ambiente virtual (pasta isolada de pacotes)
.venv\\Scripts\\activate        # ativa no Windows (no Linux/Mac: source .venv/bin/activate)
pip install requests pandas   # instala bibliotecas
pip freeze > requirements.txt # salva a lista de dependências do projeto` },
        { tipo: 'dica', html: 'Use um <strong>ambiente virtual</strong> (<code>venv</code>) por projeto. Assim, as bibliotecas de um projeto não brigam com as de outro. O arquivo <code>requirements.txt</code> permite que outra pessoa instale tudo com <code>pip install -r requirements.txt</code>.' },
        { tipo: 'texto', html: `<p><strong>Onde Python é usado:</strong></p>
<ul>
<li><strong>Dados</strong>: pandas (tabelas), NumPy (cálculos), Matplotlib (gráficos), Jupyter (cadernos interativos).</li>
<li><strong>Inteligência Artificial</strong>: PyTorch, TensorFlow, scikit-learn — praticamente toda IA moderna é treinada com Python.</li>
<li><strong>Automação</strong>: scripts que mexem em planilhas, arquivos, e-mails e sites.</li>
<li><strong>Back-end web</strong>: <strong>Django</strong> (completo, "tudo incluído", com painel administrativo pronto), <strong>Flask</strong> (minimalista, você monta as peças) e <strong>FastAPI</strong> (moderno e rápido, focado em APIs).</li>
</ul>` },
        { tipo: 'codigo', legenda: 'Python', codigo: `# Uma API mínima com FastAPI
from fastapi import FastAPI

app = FastAPI()

@app.get("/ola/{nome}")
def ola(nome: str):
    return {"mensagem": f"Olá, {nome}!"}` },
        { tipo: 'check', pergunta: 'Qual ferramenta instala bibliotecas da comunidade em Python?', opcoes: ['npm', 'pip', 'gcc'], correta: 1, explicacao: 'pip é o gerenciador de pacotes do Python. npm é do JavaScript e gcc é um compilador de C.' },
        { tipo: 'trabalho', html: 'Vagas de <strong>analista de dados</strong>, <strong>engenheiro de dados</strong> e <strong>engenheiro de machine learning</strong> (aprendizado de máquina) pedem Python quase sempre, junto com SQL. No back-end, Django e FastAPI aparecem bastante em startups e empresas de tecnologia.' }
      ]
    }
  ],
  questoes: [
    { pergunta: 'Em Python, o que marca quais linhas fazem parte de um bloco (por exemplo, dentro de um <code>if</code>)?', opcoes: ['Chaves { }', 'A palavra end', 'A indentação (recuo) das linhas', 'Ponto e vírgula'], correta: 2, explicacao: 'Python usa a indentação para delimitar blocos, depois dos dois-pontos. Chaves e ponto e vírgula são do JavaScript/C; "end" é usado em Ruby e Lua.', dificuldade: 1 },
    { pergunta: 'Qual função mostra informações na tela em Python?', opcoes: ['print()', 'console.log()', 'echo()', 'printf()'], correta: 0, explicacao: 'print() é a função de saída do Python. console.log é JavaScript, echo é Bash/PHP e printf é C.', dificuldade: 1 },
    { pergunta: 'Qual o tipo do valor devolvido por <code>input()</code>?', opcoes: ['int', 'float', 'bool', 'str'], correta: 3, explicacao: 'input() sempre devolve texto (str), mesmo que a pessoa digite números. Para fazer contas, converta com int() ou float().', dificuldade: 1 },
    { pergunta: 'O que este código imprime?<pre>nome = "Rui"\nidade = 30\nprint(f"{nome} tem {idade} anos")</pre>', opcoes: ['{nome} tem {idade} anos', 'Rui tem 30 anos', 'f"Rui tem 30 anos"', 'Erro de sintaxe'], correta: 1, explicacao: 'Com o f antes das aspas (f-string), cada {variável} é substituída pelo seu valor. Sem o f, sairia o texto com as chaves.', dificuldade: 1 },
    { pergunta: 'Como se escrevem os valores booleanos em Python?', opcoes: ['true e false', 'TRUE e FALSE', 'True e False', 'yes e no'], correta: 2, explicacao: 'Em Python são True e False, com a primeira letra maiúscula. Em JavaScript é que são minúsculos.', dificuldade: 1 },
    { pergunta: 'O que este código imprime?<pre>print(7 // 2)\nprint(7 % 2)</pre>', opcoes: ['3.5 e 1', '3 e 1', '3 e 0', '4 e 1'], correta: 1, explicacao: '// é a divisão inteira (7 // 2 = 3) e % é o resto (7 % 2 = 1). A divisão comum 7 / 2 daria 3.5.', dificuldade: 2 },
    { pergunta: 'Quais números <code>range(2, 6)</code> gera?', opcoes: ['2, 3, 4, 5', '2, 3, 4, 5, 6', '3, 4, 5, 6', '0, 1, 2, 3, 4, 5'], correta: 0, explicacao: 'range(início, fim) começa no início e para ANTES do fim: 2, 3, 4, 5.', dificuldade: 1 },
    { pergunta: 'O que este código imprime?<pre>x = 15\nif x > 20:\n    print("A")\nelif x > 10:\n    print("B")\nelse:\n    print("C")</pre>', opcoes: ['A', 'C', 'B e C', 'B'], correta: 3, explicacao: '15 não é maior que 20, então testa o elif: 15 > 10 é verdade, imprime B e não testa mais nada. O else só roda se tudo antes for falso.', dificuldade: 1 },
    { pergunta: 'Qual é o operador lógico "e" em Python?', opcoes: ['&&', 'and', '&', 'e'], correta: 1, explicacao: 'Python usa as palavras and, or e not. && e || são de JavaScript, Java e C.', dificuldade: 1 },
    { pergunta: 'O que este código imprime?<pre>total = 0\nfor i in range(4):\n    total += i\nprint(total)</pre>', opcoes: ['10', '4', '6', '0'], correta: 2, explicacao: 'range(4) gera 0, 1, 2 e 3. Somando: 0 + 1 + 2 + 3 = 6. O 4 não entra.', dificuldade: 2 },
    { pergunta: 'Qual linha incrementa a variável <code>contador</code> em 1 em Python?', opcoes: ['contador++', '++contador', 'contador += 1', 'inc(contador)'], correta: 2, explicacao: 'Python não tem os operadores ++ e --. Use += 1 (ou contador = contador + 1).', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre>cores = ["azul", "verde", "rosa"]\nprint(cores[-1])</pre>', opcoes: ['azul', 'rosa', 'Erro: índice negativo', 'verde'], correta: 1, explicacao: 'Índices negativos contam do fim: -1 é o último item, "rosa".', dificuldade: 2 },
    { pergunta: 'Qual a principal diferença entre uma lista e uma tupla?', opcoes: ['A tupla não pode ser alterada depois de criada; a lista pode', 'A lista só guarda números', 'A tupla é mais lenta e usa colchetes', 'Não existe diferença'], correta: 0, explicacao: 'Tuplas (com parênteses) são imutáveis. Listas (com colchetes) podem ganhar, perder e trocar itens. Ambas guardam qualquer tipo.', dificuldade: 2 },
    { pergunta: 'O que acontece em <code>aluno["email"]</code> se o dicionário <code>aluno</code> não tiver a chave "email"?', opcoes: ['Devolve None', 'Devolve uma string vazia', 'Cria a chave automaticamente', 'Gera um erro KeyError'], correta: 3, explicacao: 'Com colchetes, chave inexistente gera KeyError. Para receber None ou um valor padrão, use aluno.get("email").', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre>nums = [1, 2, 3, 4, 5]\nprint([n * n for n in nums if n > 2])</pre>', opcoes: ['[1, 4, 9, 16, 25]', '[3, 4, 5]', '[9, 16, 25]', '[6, 8, 10]'], correta: 2, explicacao: 'A list comprehension pega só os n maiores que 2 (3, 4, 5) e eleva cada um ao quadrado: 9, 16, 25.', dificuldade: 3 },
    { pergunta: 'Qual palavra-chave cria uma função em Python?', opcoes: ['function', 'func', 'def', 'fn'], correta: 2, explicacao: 'def (de "define"). function é JavaScript, func é Go e fn é Rust.', dificuldade: 1 },
    { pergunta: 'O que este código imprime?<pre>def dobro(n):\n    print(n * 2)\n\nr = dobro(4)\nprint(r)</pre>', opcoes: ['8 e depois 8', '8 e depois None', 'Só 8', 'None e depois 8'], correta: 1, explicacao: 'A função mostra 8 com print, mas não tem return, então devolve None. Por isso r vale None e o segundo print mostra None.', dificuldade: 3 },
    { pergunta: 'Para que serve o <code>pip</code>?', opcoes: ['Compilar Python para .exe', 'Instalar bibliotecas (pacotes) da comunidade', 'Criar interfaces gráficas', 'Corrigir indentação'], correta: 1, explicacao: 'pip é o gerenciador de pacotes: baixa e instala bibliotecas do PyPI, como requests e pandas.', dificuldade: 1 },
    { pergunta: 'Qual framework web de Python é conhecido por ser "completo", já trazendo painel administrativo, autenticação e acesso a banco de dados prontos?', opcoes: ['Flask', 'pandas', 'NumPy', 'Django'], correta: 3, explicacao: 'Django é o framework "baterias incluídas". Flask é minimalista; pandas e NumPy são bibliotecas de dados, não frameworks web.', dificuldade: 2 },
    { pergunta: 'O que este código imprime?<pre>def taxa(valor, pct=10):\n    return valor * pct / 100\n\nprint(taxa(200))\nprint(taxa(200, 5))</pre>', opcoes: ['20.0 e 10.0', '20 e 5', 'Erro, falta argumento', '2000 e 1000'], correta: 0, explicacao: 'Sem o segundo argumento, pct usa o padrão 10: 200 * 10 / 100 = 20.0. Com 5: 200 * 5 / 100 = 10.0. É float porque a divisão / sempre devolve float.', dificuldade: 3 }
  ],
  desafios: [],
  desafios: [
    {
      id: 'python-d1', linguagem: 'python', titulo: 'Dobro de um número',
      enunciado: '<p>Complete a função <code>dobro</code> para devolver o número recebido multiplicado por 2.</p>',
      nomeFuncao: 'dobro', codigoInicial: 'def dobro(n):\n    # devolva o dobro de n\n    return 0\n',
      testes: [{ entrada: [4], esperado: 8 }, { entrada: [0], esperado: 0 }, { entrada: [-3], esperado: -6 }],
      dica: 'Multiplicar em Python usa o asterisco: n * 2. Devolva o resultado com return.',
      solucao: 'def dobro(n):\n    return n * 2\n'
    },
    {
      id: 'python-d2', linguagem: 'python', titulo: 'Situação do aluno',
      enunciado: '<p>Crie a regra da nota: <strong>7 ou mais</strong> devolve <code>"Aprovado"</code>, <strong>de 4 até menos de 7</strong> devolve <code>"Recuperação"</code>, e <strong>abaixo de 4</strong> devolve <code>"Reprovado"</code>.</p>',
      nomeFuncao: 'situacao', codigoInicial: 'def situacao(nota):\n    if nota >= 7:\n        return "Aprovado"\n    # faltam os outros dois casos\n',
      testes: [{ entrada: [9], esperado: 'Aprovado' }, { entrada: [7], esperado: 'Aprovado' }, { entrada: [5.5], esperado: 'Recuperação' }, { entrada: [4], esperado: 'Recuperação' }, { entrada: [2], esperado: 'Reprovado' }],
      dica: 'Use elif para testar a segunda faixa e else para o que sobrar. Quem chega no elif já tem nota menor que 7.',
      solucao: 'def situacao(nota):\n    if nota >= 7:\n        return "Aprovado"\n    elif nota >= 4:\n        return "Recuperação"\n    else:\n        return "Reprovado"\n'
    },
    {
      id: 'python-d3', linguagem: 'python', titulo: 'Somar só os pares',
      enunciado: '<p>Receba uma lista de números e devolva a soma apenas dos <strong>pares</strong>. Lista vazia devolve 0.</p>',
      nomeFuncao: 'soma_pares', codigoInicial: 'def soma_pares(numeros):\n    total = 0\n    for n in numeros:\n        total += n   # está somando todos!\n    return total\n',
      testes: [{ entrada: [[1, 2, 3, 4]], esperado: 6 }, { entrada: [[10, 5, 20]], esperado: 30 }, { entrada: [[1, 3]], esperado: 0 }, { entrada: [[]], esperado: 0 }],
      dica: 'Um número é par quando o resto da divisão por 2 é zero: n % 2 == 0. Coloque esse teste num if dentro do for.',
      solucao: 'def soma_pares(numeros):\n    total = 0\n    for n in numeros:\n        if n % 2 == 0:\n            total += n\n    return total\n'
    },
    {
      id: 'python-d4', linguagem: 'python', titulo: 'Contador de vogais',
      enunciado: '<p>Devolva quantas vogais (a, e, i, o, u) existem no texto. Maiúsculas também contam. Não precisa se preocupar com acentos.</p>',
      nomeFuncao: 'contar_vogais', codigoInicial: 'def contar_vogais(texto):\n    # percorra o texto letra por letra\n    pass\n',
      testes: [{ entrada: ['python'], esperado: 1 }, { entrada: ['Banana'], esperado: 3 }, { entrada: ['AEIOU'], esperado: 5 }, { entrada: ['xyz'], esperado: 0 }],
      dica: 'Use texto.lower() para deixar tudo minúsculo e o operador in para testar: if letra in "aeiou".',
      solucao: 'def contar_vogais(texto):\n    total = 0\n    for letra in texto.lower():\n        if letra in "aeiou":\n            total += 1\n    return total\n'
    },
    {
      id: 'python-d5', linguagem: 'python', titulo: 'Contar palavras repetidas',
      enunciado: '<p>Receba uma lista de palavras e devolva um <strong>dicionário</strong> dizendo quantas vezes cada uma aparece.</p>',
      nomeFuncao: 'contar_palavras', codigoInicial: 'def contar_palavras(palavras):\n    contagem = {}\n    # para cada palavra, some 1 na contagem dela\n    return contagem\n',
      testes: [{ entrada: [['sol', 'lua', 'sol']], esperado: { sol: 2, lua: 1 } }, { entrada: [['a']], esperado: { a: 1 } }, { entrada: [[]], esperado: {} }],
      dica: 'contagem.get(palavra, 0) devolve a contagem atual, ou 0 se a palavra ainda não apareceu.',
      solucao: 'def contar_palavras(palavras):\n    contagem = {}\n    for palavra in palavras:\n        contagem[palavra] = contagem.get(palavra, 0) + 1\n    return contagem\n'
    },
    {
      id: 'python-d6', linguagem: 'python', titulo: 'FizzBuzz, o clássico das entrevistas',
      enunciado: '<p>Devolva uma lista de 1 até <code>n</code>, trocando: múltiplos de 3 por <code>"Fizz"</code>, múltiplos de 5 por <code>"Buzz"</code> e múltiplos dos dois por <code>"FizzBuzz"</code>.</p>',
      nomeFuncao: 'fizzbuzz', codigoInicial: 'def fizzbuzz(n):\n    resultado = []\n    for i in range(1, n + 1):\n        resultado.append(i)\n    return resultado\n',
      testes: [{ entrada: [3], esperado: [1, 2, 'Fizz'] }, { entrada: [5], esperado: [1, 2, 'Fizz', 4, 'Buzz'] }, { entrada: [15], esperado: [1, 2, 'Fizz', 4, 'Buzz', 'Fizz', 7, 8, 'Fizz', 'Buzz', 11, 'Fizz', 13, 14, 'FizzBuzz'] }],
      dica: 'A ordem importa: teste primeiro se é múltiplo de 15 (dos dois), depois de 3, depois de 5.',
      solucao: 'def fizzbuzz(n):\n    resultado = []\n    for i in range(1, n + 1):\n        if i % 15 == 0:\n            resultado.append("FizzBuzz")\n        elif i % 3 == 0:\n            resultado.append("Fizz")\n        elif i % 5 == 0:\n            resultado.append("Buzz")\n        else:\n            resultado.append(i)\n    return resultado\n'
    }
  ],
  praticas: [
    {
      id: 'python-p1',
      titulo: 'Lendo um número e respondendo',
      enunciado: '<p>Complete para ler a idade (convertendo para inteiro) e dizer se a pessoa é maior de idade.</p>',
      legenda: 'Python',
      codigo: 'idade = [[0]](input("Sua idade: "))\n[[1]] idade >= 18:\n    print("Maior de idade")\n[[2]]:\n    print("Menor de idade")',
      respostas: [['int'], ['if'], ['else']],
      explicacao: 'input() devolve texto, então int() converte para inteiro. if testa a condição e else cobre o caso contrário. Note os dois-pontos e o recuo.'
    },
    {
      id: 'python-p2',
      titulo: 'Tabuada com for',
      enunciado: '<p>Complete para mostrar a tabuada do 3, de 1 a 10.</p>',
      legenda: 'Python',
      codigo: '[[0]] i [[1]] [[2]](1, 11):\n    print(f"3 x {i} = {3 * i}")',
      respostas: [['for'], ['in'], ['range']],
      explicacao: 'for i in range(1, 11) percorre de 1 a 10 (o 11 não entra). A f-string monta cada linha da tabuada.'
    },
    {
      id: 'python-p3',
      titulo: 'Lista e dicionário',
      enunciado: '<p>Complete para adicionar um item na lista e ler um valor do dicionário com segurança.</p>',
      legenda: 'Python',
      codigo: 'compras = ["arroz", "feijão"]\ncompras.[[0]]("café")\nprint([[1]](compras))   # mostra 3\n\nprecos = {"arroz": 25.0}\nprint(precos.[[2]]("café", 0))',
      respostas: [['append'], ['len'], ['get']],
      explicacao: 'append adiciona no fim da lista, len devolve o tamanho e get busca a chave devolvendo um padrão (0) se ela não existir, sem dar KeyError.'
    },
    {
      id: 'python-p4',
      titulo: 'Função com valor padrão',
      enunciado: '<p>Complete a função que calcula o preço com desconto (10% se ninguém informar outro) e importe o módulo de matemática.</p>',
      legenda: 'Python',
      codigo: '[[0]] math\n\n[[1]] com_desconto(preco, pct=[[2]]):\n    [[3]] preco - preco * pct / 100\n\nprint(math.floor(com_desconto(99)))',
      respostas: [['import'], ['def'], ['10'], ['return']],
      explicacao: 'import traz o módulo math; def cria a função; pct=10 é o valor padrão; return devolve o resultado (99 - 9.9 = 89.1, e math.floor arredonda para baixo: 89).'
    }
  ],
  flashcards: [
    { frente: 'Indentação em Python', verso: 'O recuo (4 espaços) define os blocos. A linha que abre o bloco termina com dois-pontos (:).' },
    { frente: 'input()', verso: 'Lê o que a pessoa digita e SEMPRE devolve texto (str). Converta com int() ou float().' },
    { frente: 'f-string', verso: 'Texto com f antes das aspas: f"Olá, {nome}" troca {nome} pelo valor da variável.' },
    { frente: 'Tipos básicos', verso: 'int (inteiro), float (decimal), str (texto), bool (True/False), None (nada).' },
    { frente: 'elif', verso: 'Abreviação de "else if": testa outra condição se a anterior foi falsa.' },
    { frente: 'range(a, b)', verso: 'Gera de a até b-1. range(1, 4) → 1, 2, 3. O último número não entra.' },
    { frente: '/ x // x %', verso: '/ divisão comum (float), // divisão inteira, % resto. 7/2=3.5, 7//2=3, 7%2=1.' },
    { frente: 'Lista x Tupla', verso: 'Lista [ ] pode mudar. Tupla ( ) é imutável.' },
    { frente: 'Dicionário', verso: 'Pares chave → valor: {"nome": "Ana"}. Use .get() para evitar KeyError.' },
    { frente: 'List comprehension', verso: '[x * 2 for x in nums if x > 0] — cria uma lista nova em uma linha, transformando e filtrando.' },
    { frente: 'def e return', verso: 'def cria a função; return devolve o valor. Sem return, a função devolve None.' },
    { frente: 'pip e venv', verso: 'pip instala bibliotecas (como npm). venv cria um ambiente isolado por projeto.' }
  ]
});
