import assert from "node:assert/strict";
import test from "node:test";
import {
  EXPRESSOES, avatarSVG, exportarTamanhos, ficha, folhaExpressoes,
  gerarPersona, hashSemente,
} from "../src/avatar.ts";

test("mesma semente gera a mesma persona, sempre", () => {
  assert.deepEqual(gerarPersona("aurora"), gerarPersona("aurora"));
  assert.equal(avatarSVG(gerarPersona("aurora")), avatarSVG(gerarPersona("aurora")));
});

test("sementes diferentes geram personas diferentes", () => {
  const a = gerarPersona("aurora");
  const b = gerarPersona("brisa");
  assert.notDeepEqual(a, b);
  assert.notEqual(hashSemente("aurora"), hashSemente("brisa"));
});

test("persona tem nome, 3 traços distintos e identidade completa", () => {
  const p = gerarPersona("aurora");
  assert.match(p.nome, /^\S+ \S+$/);
  assert.equal(p.tracos.length, 3);
  assert.equal(new Set(p.tracos).size, 3);
  for (const campo of [p.rosto, p.pele, p.cabeloEstilo, p.cabeloCor, p.olhosCor, p.acessorio, p.roupa]) {
    assert.ok(campo.length > 0);
  }
  assert.match(ficha(p), /traços:/);
});

test("expressões mudam o rosto sem mudar a identidade", () => {
  const p = gerarPersona("aurora");
  const svgs = EXPRESSOES.map((e) => avatarSVG(p, { expressao: e }));
  assert.equal(new Set(svgs).size, 4);
  for (const svg of svgs) {
    assert.ok(svg.includes(p.pele), "pele da identidade presente");
    assert.ok(svg.includes(p.cabeloCor) || p.cabeloEstilo === "careca");
    assert.ok(svg.startsWith("<svg"));
  }
});

test("variação de roupa não toca o resto da persona", () => {
  const p = gerarPersona("aurora");
  const a = avatarSVG(p);
  const b = avatarSVG(p, { roupa: "#000000" });
  assert.notEqual(a, b);
  assert.ok(b.includes("#000000"));
  assert.equal(a.replace(p.roupa, "X"), b.replace("#000000", "X"));
});

test("folha de expressões tem os 4 painéis rotulados", () => {
  const folha = folhaExpressoes(gerarPersona("aurora"));
  for (const e of EXPRESSOES) assert.ok(folha.includes(`>${e}<`), e);
  assert.ok(folha.includes('width="960"'));
  assert.equal(folha, folhaExpressoes(gerarPersona("aurora")));
});

test("exportação em tamanhos mantém o viewBox e muda o lado", () => {
  const tamanhos = exportarTamanhos(gerarPersona("aurora"));
  assert.deepEqual(tamanhos.map((t) => t.tamanho), [64, 128, 256, 512]);
  for (const { tamanho, svg } of tamanhos) {
    assert.ok(svg.includes(`width="${tamanho}"`));
    assert.ok(svg.includes('viewBox="0 0 240 240"'));
  }
});
