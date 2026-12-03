// Catálogo de Natal 2026 — fotos originais do catálogo Maisha.
const WHATSAPP_NUMBER = "5511940802134";

const products = [
  { name:"Vela em xícara pequena · 80 ml", category:"velas", price:"R$ 29,90", image:"assets/vela-xicaras-1.jpg", description:"Vela artesanal em xícara." },
  { name:"Vela em xícara média · 150 ml", category:"velas", price:"R$ 54,90", image:"assets/vela-xicaras-2.jpg", description:"Vela artesanal em xícara." },
  { name:"Vela em xícara grande · 350 ml", category:"velas", price:"R$ 79,90", image:"assets/vela-xicaras-3.jpg", description:"Vela artesanal em xícara." },
  { name:"Combo com as três xícaras", category:"velas", price:"R$ 149,90", image:"assets/vela-xicaras-1.jpg", description:"Uma vela de cada tamanho." },
  { name:"Árvore de Natal no pote", category:"velas", price:"R$ 54,90", image:"assets/vela-pinheiro-pote.jpg", description:"Dois pinheirinhos de cera em pote de vidro com tampa de madeira e laço vermelho." },
  { name:"Pinheiros avulsos", category:"velas", price:"Sob consulta", image:"assets/vela-pinheiros.jpg", description:"Velas de cera em formato de pinheiro." },
  { name:"Sabonete Floco de Neve", category:"sabonetes", price:"R$ 18,00", image:"assets/sabonete-floco-neve.jpg", description:"Avulso na caixinha · Atacado a partir de 10 unidades: R$ 16,00/un." },
  { name:"Sabonete Bonequinho", category:"sabonetes", price:"R$ 18,00", image:"assets/sabonete-bonequinho.jpg", description:"Avulso na caixinha · Atacado a partir de 10 unidades: R$ 16,00/un." },
  { name:"Sabonete Árvore de Natal", category:"sabonetes", price:"R$ 18,00", image:"assets/sabonete-arvore.jpg", description:"Avulso na caixinha · Atacado a partir de 10 unidades: R$ 16,00/un." }
];

const grid = document.querySelector("#product-grid");
function whatsappLink(message) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}
function renderProducts(filter = "todos") {
  const visible = products.filter(p => filter === "todos" || p.category === filter);
  grid.innerHTML = visible.map(p => `
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
      <div class="product-info">
        <p class="product-category">${p.category === "velas" ? "VELAS ARTESANAIS" : "SABONETES ARTESANAIS"}</p>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <strong class="product-price">${p.price}</strong>
        <a class="product-order" target="_blank" rel="noopener" href="${whatsappLink("Olá! Quero fazer um pedido da Maisha: " + p.name + " — " + p.price + ".")}">Pedir pelo WhatsApp ↗</a>
      </div>
    </article>`).join("");
}
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  button.classList.add("active");
  renderProducts(button.dataset.filter);
}));
document.querySelectorAll(".whatsapp-main").forEach(a => a.href = whatsappLink("Olá! Conheci a coleção de Natal da Maisha pelo site e gostaria de fazer um pedido."));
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
