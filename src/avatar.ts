// avatar.ts — núcleo do ARA 817 Avatares.
//
// Avatar procedural SVG determinístico por semente: a mesma semente gera
// sempre a mesma persona (rosto, tom de pele, cabelo, olhos, acessório,
// fundo e roupa). As variações permitidas são só de expressão e de cor da
// roupa — a identidade não muda. Zero dependências, tudo local.

export type Expressao = "neutro" | "feliz" | "surpreso" | "piscando";
export const EXPRESSOES: Expressao[] = ["neutro", "feliz", "surpreso", "piscando"];

export interface Persona {
  semente: string;
  nome: string;
  tracos: string[];
  rosto: string; // redondo | oval | quadrado
  pele: string;
  cabeloEstilo: string;
  cabeloCor: string;
  olhosCor: string;
  acessorio: string;
  fundo: [string, string];
  roupa: string;
}

const NOMES = ["Luna", "Theo", "Maya", "Enzo", "Iris", "Caio", "Nina", "Ravi",
  "Sofia", "Dante", "Alice", "Bento", "Clara", "Otto", "Lia", "Igor"];
const SOBRENOMES = ["Prado", "Lume", "Serra", "Vale", "Rios", "Mata", "Solano",
  "Freitas", "Campos", "Duarte", "Peixoto", "Barros"];
const TRACOS = ["curiosa", "pontual", "engraçada", "calma", "ousada", "meticulosa",
  "sonhadora", "direta", "acolhedora", "inventiva", "observadora", "teimosa"];
const PELES = ["#FFDFC4", "#F0C8A0", "#E0AC82", "#C68642", "#8D5524", "#5C3A21"];
const CABELO_ESTILOS = ["curto", "longo", "cacheado", "coque", "franja", "moicano", "careca"];
const CABELO_CORES = ["#2B2118", "#5A3A22", "#8A5A2B", "#C98B3D", "#D9D9D9",
  "#B03A2E", "#3E6B8F", "#6C4A8F", "#2E7D6B"];
const OLHOS_CORES = ["#3B2A1A", "#5A3A22", "#2E5A3C", "#2E4A7A", "#6B6B6B", "#7A4A2E"];
const ACESSORIOS = ["nenhum", "óculos", "brincos", "chapéu", "fone", "lenço"];
const FUNDOS: [string, string][] = [
  ["#F6C6A5", "#E76F51"], ["#BFE3D0", "#2A9D8F"], ["#CFE0F4", "#3E6B8F"],
  ["#F9D5E5", "#B04A7A"], ["#F7E08B", "#D9A441"], ["#E6D7F2", "#6C4A8F"],
];
const ROUPAS = ["#173F35", "#7A2E3A", "#24425E", "#8A5A2B", "#3E6B4F", "#5A3A6B", "#A64B2A"];
const ROSTOS = ["redondo", "oval", "quadrado"];

/** Hash FNV-1a da semente — estável entre execuções e máquinas. */
export function hashSemente(semente: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < semente.length; i++) {
    h ^= semente.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

/** RNG determinístico (xorshift32) a partir do hash da semente. */
export function rngDaSemente(semente: string): () => number {
  let estado = hashSemente(semente) || 0x9e3779b9;
  return () => {
    estado ^= estado << 13; estado >>>= 0;
    estado ^= estado >> 17;
    estado ^= estado << 5; estado >>>= 0;
    return estado / 0x100000000;
  };
}

function escolher<T>(rng: () => number, lista: readonly T[]): T {
  return lista[Math.floor(rng() * lista.length)];
}

/** Gera a persona completa da semente — sempre a mesma para a mesma semente. */
export function gerarPersona(semente: string): Persona {
  const rng = rngDaSemente(semente);
  const nome = `${escolher(rng, NOMES)} ${escolher(rng, SOBRENOMES)}`;
  const tracos: string[] = [];
  while (tracos.length < 3) {
    const t = escolher(rng, TRACOS);
    if (!tracos.includes(t)) tracos.push(t);
  }
  return {
    semente,
    nome,
    tracos,
    rosto: escolher(rng, ROSTOS),
    pele: escolher(rng, PELES),
    cabeloEstilo: escolher(rng, CABELO_ESTILOS),
    cabeloCor: escolher(rng, CABELO_CORES),
    olhosCor: escolher(rng, OLHOS_CORES),
    acessorio: escolher(rng, ACESSORIOS),
    fundo: escolher(rng, FUNDOS),
    roupa: escolher(rng, ROUPAS),
  };
}

/** Ficha textual da persona (nome, traços e descrição da identidade). */
export function ficha(p: Persona): string {
  return [
    `${p.nome} (semente "${p.semente}")`,
    `traços: ${p.tracos.join(", ")}`,
    `rosto ${p.rosto} · pele ${p.pele} · cabelo ${p.cabeloEstilo} ${p.cabeloCor}`,
    `olhos ${p.olhosCor} · acessório: ${p.acessorio} · roupa ${p.roupa}`,
  ].join("\n");
}

function escapar(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function rostoSVG(p: Persona): string {
  if (p.rosto === "oval") return `<ellipse cx="120" cy="118" rx="54" ry="68" fill="${p.pele}"/>`;
  if (p.rosto === "quadrado") return `<rect x="60" y="52" width="120" height="128" rx="26" fill="${p.pele}"/>`;
  return `<ellipse cx="120" cy="118" rx="62" ry="58" fill="${p.pele}"/>`;
}

function cabeloAtrasSVG(p: Persona): string {
  if (p.cabeloEstilo !== "longo") return "";
  return `<path d="M46 214 L46 96 C46 38 194 38 194 96 L194 214 L158 214 L158 104 L82 104 L82 214 Z" fill="${p.cabeloCor}"/>`;
}

function cabeloTopoSVG(p: Persona): string {
  const c = p.cabeloCor;
  switch (p.cabeloEstilo) {
    case "curto":
    case "longo":
      return `<path d="M56 118 C50 52 82 34 120 34 C158 34 190 52 184 118 C178 78 156 62 120 62 C84 62 62 78 56 118 Z" fill="${c}"/>`;
    case "franja":
      return `<path d="M54 102 C50 42 190 42 186 102 L186 96 C160 86 80 86 54 96 Z" fill="${c}"/>`;
    case "cacheado": {
      let circulos = "";
      const pontos: [number, number, number][] = [
        [64, 84, 20], [82, 58, 22], [106, 46, 23], [132, 46, 23],
        [156, 58, 22], [176, 84, 20], [70, 108, 16], [170, 108, 16],
      ];
      for (const [cx, cy, r] of pontos) circulos += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>`;
      return circulos;
    }
    case "coque":
      return `<circle cx="120" cy="30" r="20" fill="${c}"/>` +
        `<path d="M58 104 C56 54 84 40 120 40 C156 40 184 54 182 104 C172 70 150 60 120 60 C90 60 68 70 58 104 Z" fill="${c}"/>`;
    case "moicano":
      return `<path d="M102 78 C96 16 144 16 138 78 C130 62 110 62 102 78 Z" fill="${c}"/>`;
    case "careca":
      return `<ellipse cx="96" cy="66" rx="20" ry="10" fill="#FFFFFF" opacity="0.35" transform="rotate(-18 96 66)"/>`;
    default:
      return "";
  }
}

function olhosSVG(p: Persona, expressao: Expressao): string {
  const cor = p.olhosCor;
  const aberto = (cx: number, grande = false) =>
    `<ellipse cx="${cx}" cy="118" rx="${grande ? 11 : 9}" ry="${grande ? 13 : 10}" fill="#FFFFFF"/>` +
    `<circle cx="${cx}" cy="119" r="${grande ? 5 : 5.5}" fill="${cor}"/>` +
    `<circle cx="${cx + 2}" cy="116" r="1.8" fill="#FFFFFF"/>`;
  const arco = (cx: number) =>
    `<path d="M${cx - 10} 120 Q${cx} 108 ${cx + 10} 120" fill="none" stroke="#3A2C1C" stroke-width="4" stroke-linecap="round"/>`;
  const sobrancelha = (cx: number, y: number) =>
    `<path d="M${cx - 12} ${y} Q${cx} ${y - 6} ${cx + 12} ${y}" fill="none" stroke="${p.cabeloCor}" stroke-width="4.5" stroke-linecap="round"/>`;
  switch (expressao) {
    case "feliz":
      return sobrancelha(92, 100) + sobrancelha(148, 100) + arco(92) + arco(148);
    case "surpreso":
      return sobrancelha(92, 92) + sobrancelha(148, 92) + aberto(92, true) + aberto(148, true);
    case "piscando":
      return sobrancelha(92, 100) + sobrancelha(148, 98) + arco(92) + aberto(148);
    default:
      return sobrancelha(92, 100) + sobrancelha(148, 100) + aberto(92) + aberto(148);
  }
}

function bocaSVG(expressao: Expressao): string {
  switch (expressao) {
    case "feliz":
      return `<path d="M96 146 Q120 176 144 146 Q120 158 96 146 Z" fill="#7A3B2E"/>` +
        `<path d="M108 160 Q120 168 132 160 Q120 164 108 160 Z" fill="#D97A6B"/>`;
    case "surpreso":
      return `<ellipse cx="120" cy="156" rx="10" ry="13" fill="#7A3B2E"/>`;
    case "piscando":
      return `<path d="M98 150 Q124 166 146 146" fill="none" stroke="#7A3B2E" stroke-width="4.5" stroke-linecap="round"/>`;
    default:
      return `<path d="M102 150 Q120 162 138 150" fill="none" stroke="#7A3B2E" stroke-width="4.5" stroke-linecap="round"/>`;
  }
}

function acessorioSVG(p: Persona): string {
  switch (p.acessorio) {
    case "óculos":
      return `<g fill="none" stroke="#2B2118" stroke-width="4">` +
        `<circle cx="92" cy="118" r="19"/><circle cx="148" cy="118" r="19"/>` +
        `<path d="M111 114 Q120 108 129 114"/><path d="M73 114 L58 108"/><path d="M167 114 L182 108"/></g>`;
    case "brincos":
      return `<circle cx="57" cy="140" r="5" fill="#F2C14E"/><circle cx="183" cy="140" r="5" fill="#F2C14E"/>`;
    case "chapéu":
      return `<ellipse cx="120" cy="58" rx="84" ry="15" fill="#8A5A2B"/>` +
        `<path d="M82 58 C82 26 158 26 158 58 Z" fill="#A66A33"/>` +
        `<rect x="82" y="48" width="76" height="9" fill="#5A3A22"/>`;
    case "fone":
      return `<path d="M56 124 C52 48 188 48 184 124" fill="none" stroke="#2B2118" stroke-width="9"/>` +
        `<rect x="44" y="112" width="20" height="38" rx="9" fill="#2B2118"/>` +
        `<rect x="176" y="112" width="20" height="38" rx="9" fill="#2B2118"/>`;
    case "lenço":
      return `<path d="M56 92 C70 52 170 52 184 92 L184 78 C160 58 80 58 56 78 Z" fill="#B03A2E"/>` +
        `<circle cx="176" cy="86" r="9" fill="#8E2B21"/>`;
    default:
      return "";
  }
}

export interface OpcoesAvatar {
  expressao?: Expressao;
  tamanho?: number; // lado do SVG exportado (viewBox continua 240)
  roupa?: string;   // variação permitida: só a cor da roupa
}

/** Desenha o avatar SVG da persona (identidade fixa; expressão/roupa variam). */
export function avatarSVG(p: Persona, opcoes: OpcoesAvatar = {}): string {
  const expressao = opcoes.expressao ?? "neutro";
  const tamanho = opcoes.tamanho ?? 240;
  const roupa = opcoes.roupa ?? p.roupa;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${tamanho}" height="${tamanho}" viewBox="0 0 240 240" role="img" aria-label="avatar de ${escapar(p.nome)}">`,
    `<defs><linearGradient id="fundo" x1="0" y1="0" x2="0" y2="1">` +
      `<stop offset="0" stop-color="${p.fundo[0]}"/><stop offset="1" stop-color="${p.fundo[1]}"/></linearGradient></defs>`,
    `<rect width="240" height="240" fill="url(#fundo)"/>`,
    cabeloAtrasSVG(p),
    `<rect x="106" y="164" width="28" height="36" rx="8" fill="${p.pele}"/>`,
    `<path d="M18 240 C28 198 70 182 120 182 C170 182 212 198 222 240 Z" fill="${roupa}"/>`,
    `<path d="M102 184 L120 206 L138 184 L128 182 L120 192 L112 182 Z" fill="#FFFDF6"/>`,
    `<circle cx="58" cy="122" r="12" fill="${p.pele}"/><circle cx="182" cy="122" r="12" fill="${p.pele}"/>`,
    rostoSVG(p),
    cabeloTopoSVG(p),
    `<ellipse cx="78" cy="140" rx="11" ry="7" fill="#E88B7A" opacity="0.55"/>` +
      `<ellipse cx="162" cy="140" rx="11" ry="7" fill="#E88B7A" opacity="0.55"/>`,
    olhosSVG(p, expressao),
    `<path d="M120 126 Q126 140 118 144" fill="none" stroke="#00000033" stroke-width="3.5" stroke-linecap="round"/>`,
    bocaSVG(expressao),
    acessorioSVG(p),
    `</svg>`,
  ].join("\n") + "\n";
}

/** Folha de expressões: os 4 painéis da mesma persona, lado a lado. */
export function folhaExpressoes(p: Persona): string {
  const rotulos: Record<Expressao, string> = {
    neutro: "neutro", feliz: "feliz", surpreso: "surpreso", piscando: "piscando",
  };
  let paineis = "";
  EXPRESSOES.forEach((expressao, i) => {
    const interno = avatarSVG(p, { expressao })
      .replace(/^<svg[^>]*>/, "").replace(/<\/svg>\n?$/, "")
      .replaceAll('id="fundo"', `id="fundo${i}"`).replaceAll("url(#fundo)", `url(#fundo${i})`);
    paineis += `<g transform="translate(${i * 240} 64)">${interno}</g>` +
      `<text x="${i * 240 + 120}" y="332" text-anchor="middle" font-family="Georgia, serif" font-size="19" fill="#3A2C1C">${rotulos[expressao]}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="356" viewBox="0 0 960 356">\n` +
    `<rect width="960" height="356" fill="#FFF7EA"/>\n` +
    `<text x="24" y="40" font-family="Georgia, serif" font-size="26" font-weight="bold" fill="#4A2340">` +
    `${escapar(p.nome)} — folha de expressões</text>\n` +
    `<text x="936" y="40" text-anchor="end" font-family="Georgia, serif" font-size="15" fill="#7A5A6B">semente "${escapar(p.semente)}" · mesma identidade, 4 expressões</text>\n` +
    paineis + `\n</svg>\n`;
}

/** Exporta o avatar nos tamanhos pedidos (SVG escala sem perder qualidade). */
export function exportarTamanhos(p: Persona, tamanhos: number[] = [64, 128, 256, 512]):
  { tamanho: number; svg: string }[] {
  return tamanhos.map((tamanho) => ({ tamanho, svg: avatarSVG(p, { tamanho }) }));
}
