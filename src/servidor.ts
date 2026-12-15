// servidor.ts — servidor local do ARA 817 (só 127.0.0.1, sem rede externa).
import { createServer, type Server } from "node:http";
import { EXPRESSOES, avatarSVG, folhaExpressoes, gerarPersona, type Expressao } from "./avatar.ts";
import { SEMENTE_DEMO, relatorioDemo } from "./demo.ts";
import { paginaHTML } from "./pagina.ts";

export const PORTA_PADRAO = 8170;
export const VERSAO = "1.0.0";

function json(res: import("node:http").ServerResponse, valor: unknown): void {
  res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(valor) + "\n");
}

function svg(res: import("node:http").ServerResponse, conteudo: string): void {
  res.writeHead(200, { "Content-Type": "image/svg+xml; charset=utf-8" });
  res.end(conteudo);
}

export function criarServidor(): Server {
  return createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    const semente = url.searchParams.get("semente") || SEMENTE_DEMO;
    switch (url.pathname) {
      case "/":
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(paginaHTML());
        return;
      case "/api/health":
        json(res, { ok: true, agente: "ara817", versao: VERSAO });
        return;
      case "/api/demo": {
        const persona = gerarPersona(SEMENTE_DEMO);
        json(res, { persona, expressoes: EXPRESSOES, relatorio: relatorioDemo() });
        return;
      }
      case "/api/persona":
        json(res, gerarPersona(semente));
        return;
      case "/api/avatar": {
        const expressao = (url.searchParams.get("expressao") || "neutro") as Expressao;
        if (!EXPRESSOES.includes(expressao)) {
          res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
          res.end(`expressão desconhecida (use ${EXPRESSOES.join(", ")})\n`);
          return;
        }
        const tamanho = Number(url.searchParams.get("tamanho") || 480);
        svg(res, avatarSVG(gerarPersona(semente), {
          expressao,
          tamanho: Number.isFinite(tamanho) && tamanho > 0 ? tamanho : 480,
        }));
        return;
      }
      case "/api/expressoes":
        svg(res, folhaExpressoes(gerarPersona(semente)));
        return;
      default:
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("não encontrado\n");
    }
  });
}

export function servir(porta: number = PORTA_PADRAO): Server {
  const servidor = criarServidor();
  servidor.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 817 Avatares — camarim em http://127.0.0.1:${porta} (Ctrl+C para sair)`);
  });
  return servidor;
}
