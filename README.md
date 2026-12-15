# ARA 817 — Avatares

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo do ARA 817: espelho de camarim com lâmpadas">

**Personagens e personas visuais consistentes — a mesma semente, a mesma pessoa, sempre.**

O Avatares é o agente da família ARA que cria personas visuais a partir
de uma **semente** (um nome, uma palavra, o que você quiser): o hash da
semente decide formato do rosto, tom de pele, estilo e cor do cabelo,
cor dos olhos, acessório, fundo e roupa — e decide **sempre do mesmo
jeito**, em qualquer máquina, sem conta e sem nuvem. A identidade é
consistente: as únicas variações são a **expressão** (neutro, feliz,
surpreso, piscando) e a cor da roupa. A interface web é um **camarim**:
espelho cercado de lâmpadas, mesa de maquiagem com potinhos de
expressão, perucas em suportes e a ficha da persona presa com alfinete.

![print do camarim](assets/print.png)

## O que ele faz

- **Avatar procedural SVG determinístico** — FNV-1a + xorshift32 sobre a
  semente escolhem, em ordem fixa, nome, 3 traços de personalidade,
  rosto (redondo/oval/quadrado), 1 de 6 tons de pele, 1 de 7 estilos de
  cabelo (curto, longo, cacheado, coque, franja, moicano, careca) em
  9 cores, olhos, acessório (óculos, brincos, chapéu, fone, lenço ou
  nenhum), fundo em degradê e roupa.
- **Persona consistente** — mesma semente = mesma identidade, byte a
  byte; trocar a expressão ou a cor da roupa não toca no resto.
- **Folha de expressões** — os 4 painéis da persona lado a lado, num
  único SVG de 960×356.
- **Exportação em tamanhos** — 64, 128, 256 e 512px (SVG escala sem
  perder qualidade; o `viewBox` continua 240×240).
- **Ficha da persona** — nome gerado, traços e a descrição completa da
  identidade, no terminal, na API e no camarim.

## Demo determinística

```console
$ ./bin/ara817 demo
ARA 817 — Avatares · demo determinística (offline)

persona da semente "aurora":
  Sofia Mata (semente "aurora")
  traços: engraçada, direta, acolhedora
  rosto quadrado · pele #F0C8A0 · cabelo coque #6C4A8F
  olhos #2E4A7A · acessório: chapéu · roupa #3E6B4F

folha de expressões: neutro · feliz · surpreso · piscando (mesma identidade, só muda o rosto)
  neutro    avatar SVG de 1997 bytes
  feliz     avatar SVG de 1926 bytes
  surpreso  avatar SVG de 1942 bytes
  piscando  avatar SVG de 1943 bytes

exportação em tamanhos (SVG escala sem perder qualidade):
  64x64  1995 bytes
  128x128  1997 bytes
  256x256  1997 bytes
  512x512  1997 bytes

outra semente, outra pessoa: "brisa" → Enzo Rios (pontual, curiosa, meticulosa)
```

A folha de expressões da Sofia, gerada pelo próprio código
(`./bin/ara817 grafico`):

![folha de expressões da persona demo](assets/grafico.svg)

## Como rodar

Pré-requisito: Node 22.18+ (TypeScript com type stripping nativo, zero
dependências, sem build).

```bash
./bin/ara817 demo                                   # demo offline
./bin/ara817 gerar --semente aurora                 # ficha + avatar-aurora.svg
./bin/ara817 gerar --semente meu-nome --expressao feliz --tamanho 512
./bin/ara817 expressoes --semente aurora            # folha de expressões
./bin/ara817 serve                                  # camarim web
./bin/ara817 grafico                                # assets/grafico.svg
./bin/ara817 --help
```

## Interface web — o camarim

```bash
./bin/ara817 serve        # http://127.0.0.1:8170 (só localhost)
```

A persona senta diante do **espelho cercado de lâmpadas** (dá para
apagar e acender as luzes), a semente é digitada na **mesa de
maquiagem**, as expressões são **potinhos** redondos, os tamanhos de
exportação ficam à mão, a **ficha** da persona fica presa com alfinete
ao lado e as **perucas** esperam nos suportes. A folha de expressões
fecha a cena. Sem CDN, sem fonte externa: HTML/CSS/JS inline.

## API JSON (local)

| Rota | O que devolve |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara817","versao":"1.0.0"}` |
| `GET /api/demo` | persona demo, expressões e relatório da demo |
| `GET /api/persona?semente=aurora` | ficha completa da persona em JSON |
| `GET /api/avatar?semente=aurora&expressao=feliz&tamanho=256` | o SVG do avatar |
| `GET /api/expressoes?semente=aurora` | folha de expressões em SVG |

## Testes

```bash
make test    # node --test tests/*.test.ts (12 testes)
make check   # testes + grafico byte a byte + demo
```

Os testes cobrem determinismo da persona e do SVG, sementes distintas,
identidade preservada entre expressões e troca de roupa, folha de
expressões, exportação em tamanhos, CLI (`gerar`, `expressoes`,
`--version`) e as rotas do servidor (health, página, persona, avatar,
expressões, erro 400).

## Privacidade

Local e privado, como toda a família 8xx: o servidor escuta só em
`127.0.0.1:8170`, nenhuma persona sai da máquina e não há dependência
externa — só a biblioteca padrão do Node.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
