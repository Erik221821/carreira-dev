// Python de verdade (Pyodide = Python compilado para o navegador), sem internet.
import { loadPyodide } from '../../vendor/python/pyodide.mjs';

const base = new URL('../../vendor/python/', import.meta.url).href;
const log = (nivel) => (texto) => postMessage({ tipo: 'log', nivel, texto });
const carga = loadPyodide({ indexURL: base, stdout: log('log'), stderr: log('erro') }).then((py) => {
  py.runPython(`
import sys, json, traceback, builtins, ast
def _rodar(codigo, entradas, nome, testes):
    fila = list(entradas)
    def _input(pergunta=""):
        if not fila:
            print(pergunta)
            raise EOFError("faltou uma resposta para o input()")
        r = fila.pop(0)
        print(str(pergunta) + r)
        return r
    builtins.input = _input
    amb = {"__name__": "__main__"}
    def erro(e):
        if isinstance(e, SyntaxError):
            return f"{type(e).__name__} na linha {e.lineno}: {e.msg}"
        linhas = [q.lineno for q in traceback.extract_tb(e.__traceback__) if q.filename == "<seu codigo>"]
        onde = f" na linha {linhas[-1]}" if linhas else ""
        return f"{type(e).__name__}{onde}: {e}"
    # guarda a última letra mostrada, para fechar a linha no fim (print com end="")
    ultimo = ["\\n"]
    saida = sys.stdout
    class Tela:
        def write(self, t):
            if t: ultimo[0] = t[-1]
            return saida.write(t)
        def flush(self): saida.flush()
        def isatty(self): return False
    sys.stdout = Tela()
    try:
        exec(compile(codigo, "<seu codigo>", "exec"), amb)
        if not nome:
            return json.dumps({})
        f = amb.get(nome)
        if not callable(f):
            return json.dumps({"erroGeral": f'Não encontrei a função "{nome}". Não mude o nome dela.'})
        res = []
        for t in json.loads(testes):
            try:
                r = f(*t["entrada"])
                ok = r == t["esperado"] and isinstance(r, bool) == isinstance(t["esperado"], bool)
                res.append({"ok": ok, "obtido": repr(r)})
            except Exception as e:
                res.append({"ok": False, "erro": erro(e)})
        return json.dumps({"resultados": res})
    except SystemExit:
        return json.dumps({})
    except BaseException as e:
        return json.dumps({"erroGeral": erro(e)})
    finally:
        sys.stdout = saida
        if ultimo[0] != "\\n": saida.write("\\n")
        saida.flush()
`);
  return py;
});

self.onmessage = async ({ data }) => {
  try {
    const py = await carga;
    postMessage({ tipo: 'comecou' });
    const f = py.globals.get('_rodar');
    const r = f(data.codigo, data.entradas || [], data.nomeFuncao || '', JSON.stringify(data.testes || []));
    f.destroy();
    postMessage({ tipo: 'fim', r: JSON.parse(r) });
  } catch (e) {
    postMessage({ tipo: 'fim', r: { erroGeral: String((e && e.message) || e) } });
  }
};
