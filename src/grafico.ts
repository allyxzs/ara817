// grafico.ts — assets/grafico.svg gerado pelo próprio código:
// a folha de expressões da persona demo (semente "aurora").
import { folhaExpressoes, gerarPersona } from "./avatar.ts";
import { SEMENTE_DEMO } from "./demo.ts";

export function gerarGrafico(): string {
  return folhaExpressoes(gerarPersona(SEMENTE_DEMO));
}
