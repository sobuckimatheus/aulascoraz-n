/* ============================================================
   Gera as páginas HTML a partir de aulas.js.

   Para usar, no terminal e dentro desta pasta:

       node gerar.js

   Não edite as páginas .html na mão: elas são reescritas
   toda vez que este arquivo roda. Edite aulas.js.
   ============================================================ */

const fs = require("fs");
const path = require("path");

const DIR = __dirname;
const cfg = fs.readFileSync(path.join(DIR, "aulas.js"), "utf8");
const BIBLIOTECA = eval(
  cfg.replace(/^[\s\S]*?const PANDA_BIBLIOTECA/, "const PANDA_BIBLIOTECA")
     .replace(/const DIAS[\s\S]*$/, "") + "; PANDA_BIBLIOTECA"
);
const DIAS = eval(cfg.replace(/^[\s\S]*?const DIAS/, "const DIAS") + "; DIAS");

// Conteúdo escrito das aulas sem vídeo.
const CONTENIDOS = eval(
  fs.readFileSync(path.join(DIR, "contenidos.js"), "utf8")
    .replace(/^[\s\S]*?const CONTENIDOS/, "const CONTENIDOS") + "; CONTENIDOS"
);

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const slugAula = (dia, i) => `dia${dia.numero}-aula-${i + 1}`;
const slugDia  = dia => `dia-${dia.numero}`;

const HEAD = titulo => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${esc(titulo)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Karla:wght@400;500;600&display=swap">
<link rel="stylesheet" href="estilo.css">
</head>
<body>
<div class="envoltorio">
<p class="marca">Corazón Curado</p>`;

const PIE = `<p class="pie">Corazón Curado · Contenido exclusivo para alumnas. Por favor no compartas estos enlaces.</p>
</div>
</body>
</html>`;

const escribir = (nombre, html) => fs.writeFileSync(path.join(DIR, nombre), html);

/* ---------- portada: todos los días ---------- */
let portada = HEAD("Corazón Curado") + `
<header class="portada">
  <p class="modulo">Tu camino</p>
  <h1>Corazón Curado</h1>
  <p>Cada día es un encuentro. Recórrelos en orden, a tu ritmo, y vuelve
     a cualquiera de ellos cuando lo necesites.</p>
</header>
<ol class="lista">`;

DIAS.forEach(dia => {
  const n = dia.aulas.length;
  portada += `
  <li>
    <a class="clase" href="${slugDia(dia)}.html">
      <span class="numero">${String(dia.numero).padStart(2, "0")}</span>
      <span>
        <h2>${esc(dia.subtitulo)}</h2>
        <span class="nota">${esc(dia.titulo)} · ${n} ${n === 1 ? "clase" : "clases"}</span>
      </span>
      <span class="flecha" aria-hidden="true">→</span>
    </a>
  </li>`;
});

portada += `
</ol>
` + PIE;
escribir("index.html", portada);

/* ---------- una página por día ---------- */
DIAS.forEach(dia => {
  let html = HEAD(`${dia.titulo} · Corazón Curado`) + `
<a class="volver" href="index.html">← Todos los días</a>
<header class="portada">
  <p class="modulo">Módulo ${dia.numero} · ${esc(dia.titulo)}</p>
  <h1>${esc(dia.subtitulo)}</h1>
  <p>${esc(dia.entrada)}</p>
</header>
<ol class="lista">`;

  dia.aulas.forEach((a, i) => {
    html += `
  <li>
    <a class="clase" href="${slugAula(dia, i)}.html">
      <span class="numero">${String(i + 1).padStart(2, "0")}</span>
      <span>
        <h2>${esc(a.titulo)}</h2>
        <span class="nota">${esc(a.descricao)}</span>
      </span>
      <span class="flecha" aria-hidden="true">→</span>
    </a>
  </li>`;
  });

  html += `
</ol>
` + PIE;
  escribir(`${slugDia(dia)}.html`, html);
});

/* ---------- una página por clase ---------- */
DIAS.forEach(dia => {
  dia.aulas.forEach((a, i) => {
    const prev = dia.aulas[i - 1];
    const next = dia.aulas[i + 1];

    // La clase trae un video del Panda, o contenido escrito.
    let cuerpo;
    if (a.contenido) {
      const texto = CONTENIDOS[a.contenido];
      if (!texto) throw new Error(`No existe el contenido "${a.contenido}" en contenidos.js`);
      cuerpo = `<article class="lectura">${texto.trim()}</article>`;
    } else {
      const player = a.panda
        ? `<iframe src="https://player-${esc(BIBLIOTECA)}.tv.pandavideo.com.br/embed/?v=${esc(a.panda)}" title="${esc(a.titulo)}" allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture" allowfullscreen fetchpriority="high"></iframe>`
        : `<div class="pendiente">El video de esta clase estará disponible en breve.<br>Vuelve a esta página más tarde.</div>`;
      cuerpo = `<div class="marco">${player}</div>`;
    }

    let html = HEAD(`${a.titulo} · Corazón Curado`) + `
<a class="volver" href="${slugDia(dia)}.html">← ${esc(dia.titulo)}</a>
<header class="cabecera-clase">
  <p class="paso">Clase ${i + 1} de ${dia.aulas.length} · ${esc(dia.titulo)}</p>
  <h1>${esc(a.titulo)}</h1>
  <p>${esc(a.descricao)}</p>
</header>
${cuerpo}
<nav class="navegacion">`;

    if (prev) {
      html += `
  <a href="${slugAula(dia, i - 1)}.html">
    <span class="rotulo">← Anterior</span>
    <span class="destino">${esc(prev.titulo)}</span>
  </a>`;
    }
    if (next) {
      html += `
  <a class="siguiente" href="${slugAula(dia, i + 1)}.html">
    <span class="rotulo">Siguiente →</span>
    <span class="destino">${esc(next.titulo)}</span>
  </a>`;
    }

    html += `
</nav>
` + PIE;
    escribir(`${slugAula(dia, i)}.html`, html);
  });
});

/* ---------- redirecciones de los enlaces antiguos del Día 1 ----------
   aula-1.html … aula-4.html ya están en Hotmart. Se mantienen
   vivos apuntando a su nueva dirección.                              */
const dia1 = DIAS.find(d => d.numero === 1);
if (dia1) {
  dia1.aulas.forEach((a, i) => {
    const destino = `${slugAula(dia1, i)}.html`;
    escribir(`aula-${i + 1}.html`, `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex,nofollow">
<meta http-equiv="refresh" content="0; url=${destino}">
<link rel="canonical" href="${destino}">
<title>${esc(a.titulo)}</title>
</head>
<body>
<p>Esta clase se mudó. <a href="${destino}">Ábrela aquí</a>.</p>
<script>location.replace(${JSON.stringify(destino)});</script>
</body>
</html>`);
  });
}

const total = DIAS.reduce((n, d) => n + d.aulas.length, 0);
console.log(`Listo: ${DIAS.length} días, ${total} clases.`);
DIAS.forEach(d => {
  const lecturas = d.aulas.filter(a => a.contenido).length;
  const faltan = d.aulas.filter(a => !a.panda && !a.contenido).length;
  console.log(`  ${d.titulo}: ${d.aulas.length} clases` +
    (lecturas ? ` (${lecturas} de lectura)` : "") +
    (faltan ? ` — faltan ${faltan} video(s)` : " — todo puesto"));
});
