// PRODUTOS
const produtos = [
  { id: 1, nome: "Bolo Brigadeiro", preco: 89.90, icon: "🍰" },
  { id: 2, nome: "Bolo Floresta Negra", preco: 95.00, icon: "🍒" },
  { id: 3, nome: "Brigadeiro Clássico", preco: 4.50, icon: "🍫" },
  { id: 4, nome: "Brigadeiro Branco", preco: 5.00, icon: "🤍" },
  { id: 5, nome: "Donut Chocolate", preco: 6.90, icon: "🍩" },
  { id: 6, nome: "Torta Limão", preco: 45.90, icon: "🍋" },
  { id: 7, nome: "Pudim de Leite", preco: 22.90, icon: "🍮" },
  { id: 8, nome: "Brownie", preco: 8.90, icon: "🍪" }
];

// ELEMENTO
const grid = document.getElementById("produtos-grid");

// RENDERIZAR PRODUTOS
function renderProdutos() {
  grid.innerHTML = "";

  produtos.forEach(p => {
    grid.innerHTML += `
      <div class="card">
        <h2>${p.icon}</h2>
        <h3>${p.nome}</h3>
        <p>R$ ${p.preco.toFixed(2)}</p>
        <button onclick="comprar('${p.nome}')">Comprar</button>
      </div>
    `;
  });
}

// FUNÇÃO COMPRA
function comprar(nome) {
  alert(nome + " adicionado 🛒");
}

// FORMULÁRIO
const form = document.getElementById("form");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Mensagem enviada com sucesso!");
    form.reset();
  });
}

// INICIAR
renderProdutos();