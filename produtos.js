const renderProducts = async () => {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  try {
    const resposta = await fetch("http://localhost:3000/produtos");
    const produtos = await resposta.json();

    if (produtos.length === 0) {
      grid.innerHTML =
        "<div class='product-card'>Nenhum game cadastrado ainda.</div>";
      return;
    }

    let html = "";

    produtos.forEach((product) => {
      html += `
        <article class="product-card">
          <h3>${product.name}</h3>
          <p>Gênero: ${product.genre}</p>
          <p>Plataforma: ${product.platform}</p>

          <!-- Aqui adicionamos a classe delete-btn -->
          <button class="delete-btn" onclick="deletar(${product.id})">
            Deletar
          </button>
        </article>
      `;
    });

    grid.innerHTML = html;

  } catch (erro) {
    console.log("ERRO REAL:", erro);
    grid.innerHTML = "Erro ao carregar produtos";
  }
};

document.addEventListener("DOMContentLoaded", renderProducts);

async function deletar(id) {
  await fetch(`http://localhost:3000/produtos/${id}`, {
    method: "DELETE"
  });

  renderProducts();
}
