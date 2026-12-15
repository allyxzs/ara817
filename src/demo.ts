// demo.ts — demonstração determinística e offline do ARA 817.
import { EXPRESSOES, avatarSVG, exportarTamanhos, ficha, gerarPersona } from "./avatar.ts";

export const SEMENTE_DEMO = "aurora";

/** Relatório fixo da demo (valores conferidos no README). */
export function relatorioDemo(): string {
  const persona = gerarPersona(SEMENTE_DEMO);
  const outra = gerarPersona("brisa");
  const linhas: string[] = [];
  linhas.push("ARA 817 — Avatares · demo determinística (offline)");
  linhas.push("");
  linhas.push("persona da semente \"aurora\":");
  for (const l of ficha(persona).split("\n")) linhas.push("  " + l);
  linhas.push("");
  linhas.push(`folha de expressões: ${EXPRESSOES.join(" · ")} (mesma identidade, só muda o rosto)`);
  for (const e of EXPRESSOES) {
    const svg = avatarSVG(persona, { expressao: e });
    linhas.push(`  ${e.padEnd(9)} avatar SVG de ${Buffer.byteLength(svg)} bytes`);
  }
  linhas.push("");
  linhas.push("exportação em tamanhos (SVG escala sem perder qualidade):");
  for (const { tamanho, svg } of exportarTamanhos(persona)) {
    linhas.push(`  ${tamanho}x${tamanho}  ${Buffer.byteLength(svg)} bytes`);
  }
  linhas.push("");
  linhas.push(`outra semente, outra pessoa: "brisa" → ${outra.nome} (${outra.tracos.join(", ")})`);
  linhas.push("mesma semente = mesma persona, sempre. Nada saiu desta máquina.");
  return linhas.join("\n") + "\n";
}
