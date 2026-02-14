// pega o formulário
const form = document.getElementById("formGame");

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // evita recarregar a página

  // pega os valores dos inputs
  const name = document.getElementById("name").value;
  const genre = document.getElementById("genre").value;
  const platform = document.getElementById("platform").value;

  try {
    // envia os dados para o backend
    const res = await fetch("http://localhost:3000/produtos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, genre, platform })
    });

    const dados = await res.json();
    alert(dados.mensagem); // mostra mensagem de sucesso
    form.reset(); // limpa o formulário

  } catch (err) {
    console.error(err);
    alert("Erro ao cadastrar o game. Tente novamente.");
  }
});
