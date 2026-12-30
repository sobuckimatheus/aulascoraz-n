/* ============================================================
   CURSO SIN ATADURAS (Sem Amarras)
   EDITE SOMENTE ESTE ARQUIVO.

   Depois de editar, rode no terminal, na pasta do projeto:

       node sin-ataduras/gerar.js

   Em "panda" vai o ID do vídeo no Panda Video: é o que vem
   depois de "?v=" no código de incorporação.

   Enquanto o campo estiver vazio (""), a página mostra
   um aviso de "video en breve" no lugar do player.

   Os links seguem a posição da aula na lista. Depois de colar
   os links na Hotmart, acrescente aulas novas só no final do
   módulo, para não trocar o vídeo dos links que já existem.
   ============================================================ */

module.exports = {

  curso: "Sin Ataduras",
  biblioteca: "vz-febd860e-c2f",

  modulos: [

    {
      titulo: "Empieza aquí",
      entrada: "El primer paso del camino. Mira esta clase antes de seguir con las demás.",
      aulas: [
        {
          // Todo mundo já sofreu com um término
          titulo: "Todos hemos sufrido por una ruptura",
          descricao: "Un punto de partida para lo que vas a vivir en este curso.",
          panda: "05215dae-8ae5-477e-972c-583e4be5bfd2",
        },
      ],
    },

    {
      titulo: "Libérate",
      entrada: "Recorre las clases en orden y sin apuro. Puedes volver a cualquiera de ellas cuando lo necesites.",
      aulas: [
        {
          // Decisão
          titulo: "Decisión",
          descricao: "Decidir soltar es el primer paso.",
          panda: "dbe3bef3-36be-4563-a822-f37c9bc435e1",
        },
        {
          // Carta do desapego
          titulo: "Carta del desapego",
          descricao: "Ten papel y lápiz cerca antes de empezar.",
          panda: "ebbf3eff-a5f8-4c72-9554-ec00b7b8d6b0",
        },
        {
          // Meditações
          titulo: "Meditaciones",
          descricao: "Busca un lugar tranquilo antes de empezar.",
          panda: "935cdae5-93f6-46e2-9aa1-207b246914b9",
        },
        {
          // Limpeza de mágoas e ressentimentos
          // FALTA O VÍDEO: não estava na pasta "sem amarras" do Panda em 30/12/2026
          titulo: "Limpieza de heridas y resentimientos",
          descricao: "Soltar lo que todavía pesa en el corazón.",
          panda: "",
        },
        {
          // Perdão
          titulo: "Perdón",
          descricao: "Una clase para mirar el perdón con calma.",
          panda: "cb8e7c92-cf72-4adb-8af6-5008ccaab746",
        },
        {
          // Culpa
          titulo: "Culpa",
          descricao: "Una clase para dejar de cargar con la culpa.",
          panda: "4b51ef8d-2771-43b1-bddb-2bdd19ca4b66",
        },
        {
          // Arrependimentos
          titulo: "Arrepentimientos",
          descricao: "Mirar lo que pasó sin quedarte a vivir ahí.",
          panda: "2c19208e-c6fb-4e92-ba20-423e6e74dff4",
        },
        {
          // Raiva de se sentir usado(a)
          titulo: "La rabia de sentirse usada",
          descricao: "Darle un lugar a la rabia para poder soltarla.",
          panda: "ffa36ce4-491c-4502-87a7-a2b89bf86c7f",
        },
        {
          // Decepção
          titulo: "Decepción",
          descricao: "Cuando la historia no fue lo que esperabas.",
          panda: "00de7bf2-e1ee-4b59-b5d5-3f562e99df0f",
        },
        {
          // Quais os aprendizados dessa relação
          titulo: "¿Qué aprendizajes te dejó esta relación?",
          descricao: "Lo que te llevas de esta historia.",
          panda: "de9f5372-085e-4b5a-b598-e296a33ece43",
        },
      ],
    },

  ],
};
