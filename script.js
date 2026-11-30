// PERSONALIZE A MAISHA AQUI:
// Digite o WhatsApp com código do país + DDD + número, somente números.
// Exemplo: "5511999999999". Não coloque +, espaços ou traços.
const WHATSAPP_NUMBER = "5511940802134";

const products = [
  { name: "Vela artesanal", category: "velas", description: "Um convite para desacelerar.", shape: "candle", tone: 1 },
  { name: "Sabonete artesanal", category: "sabonetes", description: "Cuidado delicado para a rotina.", shape: "soap", tone: 2 },
  { name: "Aromatizador", category: "aromatizadores", description: "Aconchego em cada ambiente.", shape: "diffuser", tone: 3 },
  { name: "Vela especial", category: "velas", description: "Luz suave para seus momentos.", shape: "candle", tone: 4 },
  { name: "Sabonete botânico", category: "sabonetes", description: "Um pequeno ritual de cuidado.", shape: "soap", tone: 5 },
  { name: "Aroma para casa", category: "aromatizadores", description: "Uma assinatura para o seu espaço.", shape: "diffuser", tone: 6 }
];

const grid = document.querySelector("#product-grid");
function whatsappLink(message) {
  if (!WHATSAPP_NUMBER) return "https://wa.me/?text=" + encodeURIComponent(message + " — configure o número no arquivo script.js");
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}
function renderProducts(filter = "todos") {
  const visible = products.filter(p => filter === "todos" || p.category === filter);
  grid.innerHTML = visible.map(p => `
    <article class="product-card">
      <div class="product-image tone-${p.tone}">
        <div class="product-shape shape-${p.shape}">${p.shape === "candle" ? "maisha" : ""}</div>
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <a class="product-order" target="_blank" rel="noopener" href="${whatsappLink("Olá! Gostaria de saber mais sobre " + p.name + ".")}">Consultar pelo WhatsApp ↗</a>
      </div>
    </article>`).join("");
}
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  button.classList.add("active");
  renderProducts(button.dataset.filter);
}));
document.querySelectorAll(".whatsapp-main").forEach(a => a.href = whatsappLink("Olá! Conheci a Maisha pelo site e gostaria de saber mais sobre os produtos."));
document.querySelector("#year").textContent = new Date().getFullYear();
const menu = document.querySelector(".menu-toggle");
menu.addEventListener("click", () => {
  const header = document.querySelector(".site-header");
  const open = header.classList.toggle("menu-open");
  menu.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".site-header nav a").forEach(a => a.addEventListener("click", () => {
  document.querySelector(".site-header").classList.remove("menu-open");
  menu.setAttribute("aria-expanded", "false");
}));
renderProducts();
