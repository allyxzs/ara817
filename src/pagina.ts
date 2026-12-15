// pagina.ts — o CAMARIM do ARA 817: espelho cercado de lâmpadas, mesa de
// maquiagem com potinhos, perucas em suportes e a ficha da persona presa
// com alfinete. HTML/CSS/JS inline, sem CDN e sem fonte externa.

export function paginaHTML(): string {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 817 — Avatares · camarim</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; font-family: Georgia, 'Times New Roman', serif; color:#f7e8dd;
    background:
      radial-gradient(ellipse at 50% -10%, rgba(255,214,150,.28), transparent 55%),
      repeating-linear-gradient(90deg, rgba(0,0,0,.14) 0 3px, transparent 3px 92px),
      #3d1e33; }
  .camarim { max-width:1120px; margin:0 auto; padding:30px 22px 56px; }
  h1 { margin:0; text-align:center; font-size:40px; letter-spacing:1px; color:#ffd9a0;
    text-shadow:0 0 18px rgba(255,190,90,.45); }
  h1 .n { color:#f2a7c3; }
  .slogan { text-align:center; font-style:italic; margin:6px 0 26px; color:#e8c9d8; }
  .palco { display:grid; grid-template-columns: 460px 1fr; gap:40px; align-items:start; }
  @media (max-width:900px){ .palco{ grid-template-columns:1fr; } }
  /* O espelho com lâmpadas */
  .espelho-moldura { position:relative; background:linear-gradient(160deg,#6b4226,#4a2c17);
    border-radius:26px; padding:34px; box-shadow:0 24px 48px rgba(0,0,0,.55),
    inset 0 0 0 3px rgba(255,217,160,.35); }
  .espelho { background:linear-gradient(165deg,#fdf3e3,#f3dcc4 60%,#e9cdb2);
    border-radius:16px; overflow:hidden; box-shadow:inset 0 0 40px rgba(120,70,30,.35); }
  .espelho img { width:100%; display:block; }
  .lampada { position:absolute; width:22px; height:22px; border-radius:50%;
    background:radial-gradient(circle at 38% 35%, #fffbe8, #ffd98a 55%, #d99a3d);
    box-shadow:0 0 16px 5px rgba(255,205,110,.75); transition:all .3s; }
  body.apagado .lampada { background:#7a6a55; box-shadow:none; }
  body.apagado .espelho { filter:brightness(.72) saturate(.8); }
  .interruptor { display:block; margin:16px auto 0; font:inherit; cursor:pointer;
    background:#5a2e4a; color:#ffd9a0; border:1px solid #a86a8a; border-radius:999px;
    padding:8px 20px; }
  /* Mesa de maquiagem */
  .mesa { background:linear-gradient(180deg,#7a4a2a,#5a3419); border-radius:12px;
    padding:22px 24px 26px; box-shadow:0 18px 36px rgba(0,0,0,.5),
    inset 0 2px 0 rgba(255,217,160,.4); position:relative; }
  .mesa::after { content:""; position:absolute; left:26px; right:26px; bottom:-16px;
    height:16px; background:#3d2410; border-radius:0 0 8px 8px; }
  label { font-variant:small-caps; letter-spacing:1.5px; font-size:14px; color:#ffd9a0; }
  .linha { display:flex; gap:10px; margin:8px 0 18px; }
  input[type=text] { flex:1; font:inherit; font-size:19px; padding:10px 14px;
    border-radius:8px; border:1px solid #a86a8a; background:#fff7ea; color:#3a2c1c; }
  .sentar { font:inherit; font-size:17px; cursor:pointer; border:none; border-radius:8px;
    background:#c94f7c; color:#fff7ea; padding:10px 22px; box-shadow:0 4px 0 #8e2b50; }
  .sentar:active { transform:translateY(3px); box-shadow:0 1px 0 #8e2b50; }
  .potes { display:flex; gap:14px; margin:10px 0 18px; flex-wrap:wrap; }
  .pote { cursor:pointer; font:inherit; font-size:15px; color:#3a2c1c; border:none;
    width:92px; height:92px; border-radius:50%; position:relative;
    background:radial-gradient(circle at 35% 30%, #fffdf6, #e8d5c0 70%);
    box-shadow:0 6px 14px rgba(0,0,0,.45), inset 0 0 0 6px rgba(160,110,70,.35); }
  .pote.sel { box-shadow:0 6px 14px rgba(0,0,0,.45), inset 0 0 0 6px #c94f7c,
    0 0 0 3px #ffd9a0; }
  .tamanhos a { color:#ffd9a0; margin-right:14px; font-family:ui-monospace, monospace; }
  /* Ficha presa com alfinete */
  .ficha { margin-top:26px; background:#fff7ea; color:#3a2c1c; border-radius:4px;
    padding:22px 24px 18px; transform:rotate(-1.2deg); position:relative;
    box-shadow:0 14px 28px rgba(0,0,0,.5); }
  .ficha::before { content:""; position:absolute; top:-10px; left:50%; width:20px; height:20px;
    margin-left:-10px; border-radius:50%;
    background:radial-gradient(circle at 35% 30%, #ffb3c8, #c94f7c 65%, #8e2b50);
    box-shadow:0 3px 6px rgba(0,0,0,.4); }
  .ficha h2 { margin:0 0 4px; font-size:28px; color:#4a2340; }
  .ficha .tracos { font-style:italic; color:#7a4a5e; margin:0 0 10px; }
  .ficha dl { display:grid; grid-template-columns:auto 1fr; gap:3px 16px; margin:0; font-size:15px; }
  .ficha dt { font-variant:small-caps; color:#8a6a55; }
  .ficha dd { margin:0; font-family:ui-monospace, monospace; font-size:14px; }
  /* Perucas em suportes */
  .perucas { display:flex; gap:30px; margin-top:44px; justify-content:center; }
  .suporte { text-align:center; font-size:13px; color:#e8c9d8; font-style:italic; }
  .cabeca { width:74px; height:88px; margin:0 auto; border-radius:46% 46% 48% 48%;
    background:#e8cdb2; position:relative; box-shadow:inset -8px -6px 14px rgba(120,70,30,.35); }
  .peruca { position:absolute; left:-7px; right:-7px; top:-8px; height:62px;
    border-radius:50% 50% 42% 42%; }
  .haste { width:8px; height:34px; background:#2b1a12; margin:0 auto; }
  .base { width:56px; height:9px; background:#2b1a12; border-radius:50%; margin:0 auto; }
  .folha { margin-top:40px; background:#fff7ea; border-radius:8px; padding:10px;
    box-shadow:0 16px 32px rgba(0,0,0,.5); }
  .folha img { width:100%; display:block; }
  footer { text-align:center; margin-top:38px; font-style:italic; color:#c9a3b8; }
</style>
</head>
<body>
<div class="camarim">
  <h1><span class="n">ARA 817</span> · Avatares</h1>
  <p class="slogan">personagens e personas visuais consistentes — a mesma semente, a mesma pessoa, sempre.</p>

  <div class="palco">
    <div>
      <div class="espelho-moldura" id="moldura">
        <div class="espelho"><img id="avatar" alt="avatar no espelho do camarim"></div>
      </div>
      <button class="interruptor" id="luzes">apagar as luzes do camarim</button>
    </div>

    <div>
      <section class="mesa">
        <label for="semente">semente da persona</label>
        <div class="linha">
          <input type="text" id="semente" value="aurora">
          <button class="sentar" id="sentar">sentar no camarim</button>
        </div>
        <label>expressão (potinhos de maquiagem)</label>
        <div class="potes" id="potes"></div>
        <label>exportar SVG</label>
        <div class="tamanhos" id="tamanhos"></div>
      </section>

      <section class="ficha" id="ficha"></section>
    </div>
  </div>

  <div class="perucas" id="perucas"></div>
  <div class="folha"><img id="folha" alt="folha de expressões da persona"></div>

  <footer>camarim local · 127.0.0.1:8170 · nenhuma persona sai desta máquina</footer>
</div>
<script>
var expressaoAtual = "neutro";
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function semente(){ return document.getElementById("semente").value || "aurora"; }
function desenharLampadas(){
  var moldura = document.getElementById("moldura");
  var largura = moldura.clientWidth, altura = moldura.clientHeight;
  var html = moldura.innerHTML;
  var pontos = [];
  for (var i=0;i<7;i++) pontos.push([18 + i*(largura-58)/6, 7]);
  for (var i=0;i<7;i++) pontos.push([18 + i*(largura-58)/6, altura-29]);
  for (var i=1;i<6;i++){ pontos.push([7, 18 + i*(altura-58)/6]); pontos.push([largura-29, 18 + i*(altura-58)/6]); }
  pontos.forEach(function(p){
    html += '<div class="lampada" style="left:' + p[0] + 'px;top:' + p[1] + 'px"></div>';
  });
  moldura.innerHTML = html;
}
function desenharPotes(){
  var html = "";
  ["neutro","feliz","surpreso","piscando"].forEach(function(e){
    html += '<button class="pote' + (e===expressaoAtual?" sel":"") + '" data-e="' + e + '">' + e + '</button>';
  });
  document.getElementById("potes").innerHTML = html;
  var potes = document.querySelectorAll(".pote");
  for (var i=0;i<potes.length;i++) potes[i].onclick = function(){
    expressaoAtual = this.getAttribute("data-e"); desenharPotes(); gerar();
  };
}
function gerar(){
  var s = encodeURIComponent(semente());
  document.getElementById("avatar").src = "/api/avatar?semente=" + s + "&expressao=" + expressaoAtual;
  document.getElementById("folha").src = "/api/expressoes?semente=" + s;
  var tam = "";
  [64,128,256,512].forEach(function(t){
    tam += '<a href="/api/avatar?semente=' + s + '&expressao=' + expressaoAtual +
      '&tamanho=' + t + '" download="avatar-' + t + '.svg">' + t + '×' + t + '</a>';
  });
  document.getElementById("tamanhos").innerHTML = tam;
  fetch("/api/persona?semente=" + s).then(function(r){ return r.json(); }).then(function(p){
    document.getElementById("ficha").innerHTML =
      "<h2>" + esc(p.nome) + "</h2>" +
      '<p class="tracos">' + p.tracos.join(" · ") + "</p>" +
      "<dl>" +
      "<dt>semente</dt><dd>" + esc(p.semente) + "</dd>" +
      "<dt>rosto</dt><dd>" + esc(p.rosto) + " · pele " + p.pele + "</dd>" +
      "<dt>cabelo</dt><dd>" + esc(p.cabeloEstilo) + " " + p.cabeloCor + "</dd>" +
      "<dt>olhos</dt><dd>" + p.olhosCor + "</dd>" +
      "<dt>acessório</dt><dd>" + esc(p.acessorio) + "</dd>" +
      "<dt>roupa</dt><dd>" + p.roupa + "</dd></dl>";
  });
}
document.getElementById("sentar").onclick = gerar;
document.getElementById("semente").addEventListener("keydown", function(ev){
  if (ev.key === "Enter") gerar();
});
document.getElementById("luzes").onclick = function(){
  var apagado = document.body.classList.toggle("apagado");
  this.textContent = apagado ? "acender as luzes do camarim" : "apagar as luzes do camarim";
};
var coresPeruca = [["#B03A2E","vermelha"],["#3E6B8F","azul"],["#D9D9D9","prata"],["#2E7D6B","verde"]];
document.getElementById("perucas").innerHTML = coresPeruca.map(function(c){
  return '<div class="suporte"><div class="cabeca"><div class="peruca" style="background:' +
    c[0] + '"></div></div><div class="haste"></div><div class="base"></div>peruca ' + c[1] + '</div>';
}).join("");
desenharPotes(); gerar();
window.addEventListener("load", desenharLampadas);
window.addEventListener("resize", function(){
  var antigas = document.querySelectorAll(".lampada");
  antigas.forEach(function(l){ l.remove(); });
  desenharLampadas();
});
</script>
</body>
</html>
`;
}
