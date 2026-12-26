# Carreira Dev — Do Zero ao Tech Lead

Jogo de estudo em "modo carreira" para quem está começando em programação e vai cursar faculdade de desenvolvimento de software.

## Como abrir
No Windows, use o ícone **Carreira Dev** da Área de Trabalho (ou o **JOGAR.bat**). Sem o aplicativo, o `index.html` abre no Chrome ou no Edge. Nada disso precisa de internet.

Python e SQL rodam no aplicativo e no site. Abrindo o `index.html` direto do disco, o navegador não deixa carregar os dois; o resto funciona.

## No celular
- **iPhone:** abra https://erik221821.github.io/carreira-dev/ no Safari, toque em Compartilhar e em **Adicionar à Tela de Início**. Comece a jogar pelo ícone novo.
- **Android:** instale o APK da página [Releases](https://github.com/Erik221821/carreira-dev/releases/latest), ou abra o site no Chrome e escolha **Adicionar à tela inicial**.

Depois de instalado, funciona sem internet. No iPhone, abra uma vez com internet para ele guardar o Python e o SQL.

## Como funciona
- **6 semestres**, 19 disciplinas, como uma faculdade de Análise e Desenvolvimento de Sistemas.
- Cada disciplina tem **aulas** (com exemplos de código que você roda), **exercícios** com correção explicada, **desafios de código** testados automaticamente, **cartões de memória** e uma **prova** (nota de 0 a 10, precisa de 7 para passar; vale a maior nota).
- Passou em todas as disciplinas do semestre: **promoção** na carreira — Calouro(a) → Estagiário(a) → Trainee → Júnior → Pleno → Sênior → Tech Lead.
- **Trilha de Linguagens** (eletivas), da mais fácil para a mais difícil: Panorama das Linguagens (com fichas de 30 linguagens), Python, Ruby, Bash, PHP, TypeScript, Go, Dart/Flutter, Java, C#, Kotlin, Swift, C, C++ e Rust. Cada uma tem aulas, exercícios, práticas de completar código, cartões e prova. Não travam a promoção, mas contam na média.
- **Missões no Trabalho**: situações reais de empresa para decidir o que fazer.
- **Revisão** com repetição espaçada e "revisar meus erros".
- **Laboratório** para escrever e rodar JavaScript, Python, SQL e páginas HTML/CSS.
- **Sua sala** muda com o cargo e a hora do dia, e cada matéria aprovada vira um livro na estante.
- **Busca** (Ctrl+K), **bloco de foco** de 25 minutos, aula em voz alta, tema claro ou escuro e tamanho da letra.
- **Simulado de entrevista**, **TCC** (prova final), **boletim** com média geral, **conquistas** e meta diária.

## Progresso
No aplicativo, fica salvo no computador, com uma cópia por dia dos últimos 14 dias (Ajustes → Abrir a pasta das cópias). No navegador, fica salvo no próprio navegador. O aplicativo e o navegador guardam separado: para levar de um para o outro, use Ajustes → Exportar progresso e Importar progresso.

## Para quem for mexer no conteúdo
As disciplinas ficam em `js/conteudo/`, uma por arquivo. O formato está em `ferramentas/FORMATO.md`. Depois de editar, rode `node ferramentas/validar.js` para conferir tudo (inclusive se as soluções dos desafios passam nos testes).

A ordem das linguagens vem da ordem dos arquivos no `index.html`, do `semestre` e do `nivel` (1 fácil, 2 média, 3 difícil) de cada uma.

Desafios em Python usam `linguagem: 'python'`; o validador confere a solução com o Python do computador.

## Peças de outras pessoas
- Python no navegador: Pyodide (licença MPL-2.0), https://pyodide.org
- SQL: sql.js (MIT) com SQLite (domínio público), https://github.com/sql-js/sql.js
- Fontes: Bricolage Grotesque, Atkinson Hyperlegible Next e JetBrains Mono (licença SIL OFL 1.1)
