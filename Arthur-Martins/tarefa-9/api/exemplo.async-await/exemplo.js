function simularConsultaBanco() {
  return new Promise((resolve, reject) => {
    console.log("Iniciando consulta ao banco...");

    setTimeout(() => {
      const usuario = {
        id: 1,
        nome: "Arthur",
        email: "arthur@email.com",
      };

      resolve(usuario);
    }, 2000);
  });
}

async function executarConsulta() {
  console.log("Antes da consulta");

  const resultado = await simularConsultaBanco();

  console.log("Resultado recebido:", resultado);
  console.log("Depois da consulta");
}

executarConsulta();