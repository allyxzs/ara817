import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const RAIZ = new URL("..", import.meta.url).pathname;

test("demo é determinística e cita a persona da semente aurora", () => {
  assert.equal(relatorioDemo(), relatorioDemo());
  const demo = relatorioDemo();
  assert.ok(demo.includes('semente "aurora"'));
  assert.ok(demo.includes("folha de expressões"));
  assert.ok(demo.includes("512x512"));
});

test("gráfico é a folha de expressões da demo, byte a byte estável", () => {
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.ok(gerarGrafico().includes("folha de expressões"));
});

test("CLI gerar grava o SVG e imprime a ficha", () => {
  const dir = mkdtempSync(join(tmpdir(), "ara817-"));
  const saida = join(dir, "avatar.svg");
  const texto = execFileSync(join(RAIZ, "bin/ara817"),
    ["gerar", "--semente", "aurora", "--expressao", "feliz", "--saida", saida],
    { encoding: "utf8" });
  assert.ok(texto.includes("traços:"));
  assert.ok(readFileSync(saida, "utf8").startsWith("<svg"));
});

test("CLI expressoes e --version funcionam", () => {
  const dir = mkdtempSync(join(tmpdir(), "ara817-"));
  const saida = join(dir, "folha.svg");
  execFileSync(join(RAIZ, "bin/ara817"), ["expressoes", "--saida", saida]);
  assert.ok(readFileSync(saida, "utf8").includes("piscando"));
  const versao = execFileSync(join(RAIZ, "bin/ara817"), ["--version"], { encoding: "utf8" });
  assert.ok(versao.includes("ARA 817"));
});
