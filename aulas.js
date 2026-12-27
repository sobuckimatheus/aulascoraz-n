/* ============================================================
   EDITE SOMENTE ESTE ARQUIVO.

   Depois de editar, rode no terminal, dentro desta pasta:

       node gerar.js

   Isso recria todas as páginas HTML com o que estiver aqui.

   ------------------------------------------------------------
   Para cada aula, cole em "panda" o ID do vídeo no Panda Video.

   Como achar o ID: no código de incorporação que o Panda te dá,
   o ID é o que vem depois de "?v="

   ...pandavideo.com.br/embed/?v=71dcec1d-ec1d-443d-b088-8c88bbe131e8
                                  \_______ este trecho _______/

   Enquanto o campo estiver vazio (""), a página mostra
   um aviso de "video en breve" no lugar do player.
   ============================================================ */

// A biblioteca é a mesma para todos os seus vídeos.
// Se algum dia mudar, está no embed: player-vz-XXXXXXX.tv.pandavideo.com.br
const PANDA_BIBLIOTECA = "vz-febd860e-c2f";

const DIAS = [

  {
    numero: 1,
    titulo: "Día 1",
    subtitulo: "El primer encuentro con tu herida",
    entrada: "Cuatro encuentros para recorrer hoy, en orden y sin apuro. " +
             "Puedes volver a cualquiera de ellos cuando lo necesites.",
    aulas: [
      {
        titulo: "¿Por qué mi corazón aún sangra?",
        descricao: "Entender de dónde viene el dolor que todavía no se ha ido.",
        panda: "c865ee9a-8071-4ba3-87c1-9c859fc842a2",
      },
      {
        titulo: "Ejercicio día 1",
        descricao: "Una práctica guiada para hacer hoy, con calma y sin prisa.",
        panda: "88771523-c910-4b28-aba1-aa277f7fde8d",
      },
      {
        titulo: "Oración guiada",
        descricao: "Un momento de entrega. Busca un lugar tranquilo antes de empezar.",
        panda: "871c686d-f227-473a-985d-0bc24c14b1be",
      },
      {
        titulo: "Cierre día 1",
        descricao: "Lo que te llevas de hoy y cómo preparar el día siguiente.",
        panda: "71dcec1d-ec1d-443d-b088-8c88bbe131e8",
      },
    ],
  },

  {
    numero: 2,
    titulo: "Día 2",
    subtitulo: "El ciclo necesita ser roto",
    entrada: "Hoy miramos lo que se repite. Tres encuentros para recorrer " +
             "con calma, en el orden en que están.",
    aulas: [
      {
        titulo: "Ábrete a lo nuevo",
        descricao: "Dejar espacio para lo que todavía no ha llegado.",
        panda: "8e663dc1-d6a7-4331-aafa-1e9dc0ff720e",
      },
      {
        titulo: "Limpieza emocional de arrepentimientos",
        descricao: "Soltar el peso de lo que hiciste y de lo que no pudiste hacer.",
        panda: "1b958d3a-5dd0-4136-8e75-14ddbbd27e14",
      },
      {
        titulo: "Oración guiada",
        descricao: "Un momento de entrega. Busca un lugar tranquilo antes de empezar.",
        panda: "e817859f-c1e5-49ed-ab8e-1af8617d4451",
      },
    ],
  },

  {
    numero: 3,
    titulo: "Día 3",
    subtitulo: "Un corazón listo para amar de nuevo",
    entrada: "El último día del camino. Cuatro encuentros para cerrar " +
             "lo que quedó atrás y abrir lo que viene.",
    aulas: [
      {
        titulo: "Preparando el corazón para vivir el amor que Dios soñó",
        descricao: "Mirar hacia adelante con el corazón más liviano.",
        panda: "ca791a9e-ddd2-4527-ac3f-15644a6acc79",
      },
      {
        titulo: "Actividad de rupturas",
        descricao: "Una lectura y un ejercicio para hacer con papel y lápiz. No hay video en esta clase.",
        // Esta clase no tiene video: tiene contenido escrito.
        // El texto está en el archivo contenidos.js
        contenido: "rupturas",
      },
      {
        titulo: "Oración guiada",
        descricao: "Un momento de entrega. Busca un lugar tranquilo antes de empezar.",
        panda: "32a1c851-c7e7-4117-a456-67486a2d46f4",
      },
      {
        titulo: "Cierre",
        descricao: "Lo que te llevas de estos tres días y cómo seguir desde aquí.",
        panda: "400a75fc-ccec-4749-86c8-b82083d50b13",
      },
    ],
  },

];
