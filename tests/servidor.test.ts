import assert from "node:assert/strict";
import test from "node:test";
import { criarServidor } from "../src/servidor.ts";

test("servidor responde health, página, persona, avatar e expressões", async () => {
  const servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  assert.ok(endereco && typeof endereco === "object");
  const base = `http://127.0.0.1:${endereco.port}`;
  try {
    const health = await (await fetch(`${base}/api/health`)).json() as any;
    assert.equal(health.ok, true);
    assert.equal(health.agente, "ara817");

    const pagina = await (await fetch(`${base}/`)).text();
    assert.ok(pagina.includes("camarim"));
    assert.ok(pagina.includes("espelho"));

    const persona = await (await fetch(`${base}/api/persona?semente=aurora`)).json() as any;
    assert.equal(persona.semente, "aurora");
    assert.equal(persona.tracos.length, 3);

    const avatar = await fetch(`${base}/api/avatar?semente=aurora&expressao=feliz&tamanho=128`);
    assert.equal(avatar.status, 200);
    assert.match(avatar.headers.get("content-type") ?? "", /image\/svg\+xml/);
    assert.ok((await avatar.text()).includes('width="128"'));

    const invalida = await fetch(`${base}/api/avatar?expressao=bravo`);
    assert.equal(invalida.status, 400);

    const folha = await (await fetch(`${base}/api/expressoes?semente=aurora`)).text();
    assert.ok(folha.includes("folha de expressões"));

    const demo = await (await fetch(`${base}/api/demo`)).json() as any;
    assert.equal(demo.persona.semente, "aurora");
  } finally {
    servidor.close();
  }
});
