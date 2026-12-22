/* ============================================================
   EDITE SOMENTE ESTE ARQUIVO.

   Para cada aula, cole em "panda" o ID do vídeo no Panda Video.

   Como achar o ID: no código de incorporação que o Panda te dá,
   o ID é o que vem depois de "?v="

   ...pandavideo.com.br/embed/?v=71dcec1d-ec1d-443d-b088-8c88bbe131e8
                                  \_______ este trecho _______/

   Enquanto o campo estiver vazio (""), a página mostra
   um aviso de "vídeo em breve" no lugar do player.
   ============================================================ */

// A biblioteca é a mesma para todos os seus vídeos.
// Se algum dia mudar, está no embed: player-vz-XXXXXXX.tv.pandavideo.com.br
const PANDA_BIBLIOTECA = "vz-febd860e-c2f";

const MODULO = {
  numero: 1,
  titulo: "Día 1",
  subtitulo: "El primer encuentro con tu herida",
};

const AULAS = [
  {
    slug: "aula-1",
    titulo: "¿Por qué mi corazón aún sangra?",
    descricao: "Entender de dónde viene el dolor que todavía no se ha ido.",
    panda: "c865ee9a-8071-4ba3-87c1-9c859fc842a2",
  },
  {
    slug: "aula-2",
    titulo: "Ejercicio día 1",
    descricao: "Una práctica guiada para hacer hoy, con calma y sin prisa.",
    panda: "88771523-c910-4b28-aba1-aa277f7fde8d",
  },
  {
    slug: "aula-3",
    titulo: "Oración guiada",
    descricao: "Un momento de entrega. Busca un lugar tranquilo antes de empezar.",
    panda: "871c686d-f227-473a-985d-0bc24c14b1be",
  },
  {
    slug: "aula-4",
    titulo: "Cierre día 1",
    descricao: "Lo que te llevas de hoy y cómo preparar el día siguiente.",
    panda: "71dcec1d-ec1d-443d-b088-8c88bbe131e8",
  },
];
