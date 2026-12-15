// main.ts — CLI do ARA 817 Avatares (TypeScript no Node 22+, zero deps).
import { writeFileSync } from "node:fs";
import { EXPRESSOES, avatarSVG, exportarTamanhos, ficha, folhaExpressoes, gerarPersona, type Expressao } from "./avatar.ts";
import { SEMENTE_DEMO, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { PORTA_PADRAO, VERSAO, servir } from "./servidor.ts";

const AJUDA = `ARA 817 · Avatares ${VERSAO}
Personagens e personas visuais consistentes: a mesma semente, a mesma pessoa.

Uso:
  ./bin/ara817 demo                          demonstração determinística (offline)
  ./bin/ara817 gerar --semente nome          ficha + avatar SVG da persona
                                             [--expressao feliz] [--tamanho 256]
                                             [--saida avatar.svg]
  ./bin/ara817 expressoes [--semente nome]   folha de expressões em SVG
                                             [--saida expressoes.svg]
  ./bin/ara817 serve [--porta ${PORTA_PADRAO}]        camarim em http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara817 grafico [arquivo]             folha da demo (padrão: assets/grafico.svg)
  ./bin/ara817 --version                     mostra a versão
  ./bin/ara817 --help                        esta ajuda

Sem conta, sem nuvem: a persona nasce da semente, nesta máquina.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function main(args: string[]): number {
  const comando = args[0] ?? "help";
  switch (comando) {
    case "help":
    case "-h":
    case "--help":
    case "ajuda":
      process.stdout.write(AJUDA);
      return 0;
    case "--version":
    case "-v":
    case "versao":
      console.log(`ARA 817 Avatares ${VERSAO}`);
      return 0;
    case "demo":
      process.stdout.write(relatorioDemo());
      return 0;
    case "gerar": {
      const semente = opcao(args, "--semente") ?? SEMENTE_DEMO;
      const expressao = (opcao(args, "--expressao") ?? "neutro") as Expressao;
      if (!EXPRESSOES.includes(expressao)) {
        console.error(`erro: expressão desconhecida (use ${EXPRESSOES.join(", ")})`);
        return 2;
      }
      const tamanho = Number(opcao(args, "--tamanho") ?? 256);
      const persona = gerarPersona(semente);
      const svg = avatarSVG(persona, { expressao, tamanho });
      const saida = opcao(args, "--saida") ?? `avatar-${semente}.svg`;
      writeFileSync(saida, svg);
      console.log(ficha(persona));
      console.log(`expressão ${expressao} · ${tamanho}x${tamanho} · ${Buffer.byteLength(svg)} bytes → ${saida}`);
      const tamanhos = exportarTamanhos(persona).map((t) => t.tamanho).join(", ");
      console.log(`tamanhos de exportação disponíveis: ${tamanhos}`);
      return 0;
    }
    case "expressoes": {
      const semente = opcao(args, "--semente") ?? SEMENTE_DEMO;
      const persona = gerarPersona(semente);
      const saida = opcao(args, "--saida") ?? `expressoes-${semente}.svg`;
      writeFileSync(saida, folhaExpressoes(persona));
      console.log(`folha de expressões de ${persona.nome} (${EXPRESSOES.join(", ")}) → ${saida}`);
      return 0;
    }
    case "grafico": {
      const destino = args[1] ?? "assets/grafico.svg";
      writeFileSync(destino, gerarGrafico());
      console.log(`gráfico gravado em ${destino}`);
      return 0;
    }
    case "serve":
    case "servir": {
      const porta = Number(opcao(args, "--porta") ?? args[1] ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535) {
        console.error("erro: porta inválida");
        return 2;
      }
      servir(porta);
      return 0;
    }
    default:
      console.error(`erro: comando desconhecido: ${comando}`);
      process.stderr.write(AJUDA);
      return 2;
  }
}

process.exitCode = main(process.argv.slice(2));
