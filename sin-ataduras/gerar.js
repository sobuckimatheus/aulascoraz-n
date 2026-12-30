/* ============================================================
   Gera as páginas do curso Sin Ataduras a partir de aulas.js.

       node sin-ataduras/gerar.js

   Não edite as páginas .html na mão: elas são reescritas
   toda vez que este arquivo roda. O visual vem do estilo.css
   da raiz, o mesmo do Corazón Curado.
   ============================================================ */

const fs = require("fs");
const path = require("path");
const { curso, biblioteca, modulos } = require("./aulas.js");

// Caminhos absolutos: funcionam com ou sem a barra final em /sin-ataduras
const BASE = "/sin-ataduras";

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const dos = n => String(n).padStart(2, "0");
const urlModulo = m => `modulo-${m + 1}.html`;
const urlAula = (m, i) => `modulo${m + 1}-aula-${i + 1}.html`;

const pagina = (titulo, cuerpo) => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${esc(titulo)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Karla:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/estilo.css">
</head>
<body>
<div class="envoltorio">
<p class="marca">${esc(curso)}</p>
${cuerpo}
<p class="pie">${esc(curso)} · Contenido exclusivo para alumnas. Por favor no compartas estos enlaces.</p>
</div>
</body>
</html>
`;

const item = (href, n, titulo, nota) => `  <li>
    <a class="clase" href="${BASE}/${href}">
      <span class="numero">${dos(n)}</span>
      <span>
        <h2>${esc(titulo)}</h2>
        <span class="nota">${esc(nota)}</span>
      </span>
      <span class="flecha" aria-hidden="true">→</span>
    </a>
  </li>`;

const escribir = (nombre, html) => fs.writeFileSync(path.join(__dirname, nombre), html);

/* ---------- portada ---------- */
escribir("index.html", pagina(curso, `<header class="portada">
  <p class="modulo">Tu camino</p>
  <h1>${esc(curso)}</h1>
  <p>Recorre los módulos en orden, a tu ritmo, y vuelve a cualquiera de ellos cuando lo necesites.</p>
</header>
<ol class="lista">
${modulos.map((mod, m) => item(urlModulo(m), m + 1, mod.titulo,
    `Módulo ${m + 1} · ${mod.aulas.length} ${mod.aulas.length === 1 ? "clase" : "clases"}`)).join("\n")}
</ol>`));

/* ---------- una página por módulo ---------- */
modulos.forEach((mod, m) => {
  escribir(urlModulo(m), pagina(`${mod.titulo} · ${curso}`, `<a class="volver" href="${BASE}/index.html">← Todos los módulos</a>
<header class="portada">
  <p class="modulo">Módulo ${m + 1}</p>
  <h1>${esc(mod.titulo)}</h1>
  <p>${esc(mod.entrada)}</p>
</header>
<ol class="lista">
${mod.aulas.map((a, i) => item(urlAula(m, i), i + 1, a.titulo, a.descricao)).join("\n")}
</ol>`));
});

/* ---------- una página por clase ---------- */
const todas = modulos.flatMap((mod, m) => mod.aulas.map((a, i) => ({ ...a, mod, m, i })));

todas.forEach((a, k) => {
  const prev = todas[k - 1];
  const next = todas[k + 1];
  const player = a.panda
    ? `<iframe src="https://player-${esc(biblioteca)}.tv.pandavideo.com.br/embed/?v=${esc(a.panda)}" title="${esc(a.titulo)}" allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture" allowfullscreen fetchpriority="high"></iframe>`
    : `<div class="pendiente">El video de esta clase estará disponible en breve.<br>Vuelve a esta página más tarde.</div>`;
  const nav = [
    prev && `  <a href="${BASE}/${urlAula(prev.m, prev.i)}">
    <span class="rotulo">← Anterior</span>
    <span class="destino">${esc(prev.titulo)}</span>
  </a>`,
    next && `  <a class="siguiente" href="${BASE}/${urlAula(next.m, next.i)}">
    <span class="rotulo">Siguiente →</span>
    <span class="destino">${esc(next.titulo)}</span>
  </a>`,
  ].filter(Boolean).join("\n");

  escribir(urlAula(a.m, a.i), pagina(`${a.titulo} · ${curso}`, `<a class="volver" href="${BASE}/${urlModulo(a.m)}">← ${esc(a.mod.titulo)}</a>
<header class="cabecera-clase">
  <p class="paso">Clase ${a.i + 1} de ${a.mod.aulas.length} · Módulo ${a.m + 1}</p>
  <h1>${esc(a.titulo)}</h1>
  <p>${esc(a.descricao)}</p>
</header>
<div class="marco">${player}</div>
<nav class="navegacion">
${nav}
</nav>`));
});

console.log(`Listo: ${modulos.length} módulos, ${todas.length} clases.`);
todas.filter(a => !a.panda).forEach(a =>
  console.log(`  Falta el video: módulo ${a.m + 1}, clase ${a.i + 1} (${a.titulo})`));
