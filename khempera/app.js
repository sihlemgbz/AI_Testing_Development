const products = [
  { id: 1, name: "Alpine 2P Tent", category: "Shelter", price: 3999, supplier: "Cape Union Mart", region: "South Africa", rating: 4.8, weight: "2.1 kg", icon: "tent" },
  { id: 2, name: "Ridgeline 55L Pack", category: "Packs", price: 2799, supplier: "Outdoor Warehouse", region: "South Africa", rating: 4.7, weight: "1.4 kg", icon: "pack" },
  { id: 3, name: "Mossdown 3-season Bag", category: "Sleep", price: 1699, supplier: "Drifters", region: "South Africa", rating: 4.6, weight: "1.1 kg", icon: "bag" },
  { id: 4, name: "PocketJet Camp Stove", category: "Cooking", price: 1199, supplier: "Cape Union Mart", region: "South Africa", rating: 4.9, weight: "210 g", icon: "stove" },
  { id: 5, name: "Cloudbase 3P Tent", category: "Shelter", price: 5299, supplier: "Makro Outdoors", region: "South Africa", rating: 4.5, weight: "2.8 kg", icon: "tent" },
  { id: 6, name: "Wayfarer 35L Pack", category: "Packs", price: 2199, supplier: "Takealot Outdoors", region: "South Africa", rating: 4.4, weight: "980 g", icon: "pack" }
];

const storeSources = [
  {
    name: "Checkers",
    url: "https://www.checkers.co.za/department/camping-and-outdoor-1-67057b1c869476b546332dac"
  }
];

const formatRand = (price) => `R${price.toLocaleString("en-ZA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const grid = document.getElementById("product-grid");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resultCount = document.getElementById("result-count");
const catalogTitle = document.getElementById("catalog-title");
const compareSlots = document.getElementById("compare-slots");
const compared = [];
let activeCategory = "all";
let activeQuery = "";

const icons = {
  tent: "△",
  pack: "▰",
  bag: "∿",
  stove: "◉"
};

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function renderProducts() {
  const query = activeQuery.toLowerCase();
  const filtered = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesQuery = !query || `${product.name} ${product.category} ${product.supplier}`.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  grid.innerHTML = filtered.map((product) => `
    <article class="product-card">
      <div class="product-visual ${product.icon}">
        <span>${icons[product.icon]}</span>
        <button class="compare-button ${compared.includes(product.id) ? "selected" : ""}" type="button" data-compare="${product.id}">
          ${compared.includes(product.id) ? "Added" : "+ Compare"}
        </button>
      </div>
      <div class="product-info">
        <p class="supplier">${escapeHtml(product.supplier)}</p>
        <h3>${escapeHtml(product.name)}</h3>
        <div class="product-meta"><span>★ ${product.rating}</span><span>${product.weight}</span></div>
        <div class="price-row"><strong>${formatRand(product.price)}</strong><small>${product.category}</small></div>
      </div>
    </article>
  `).join("") || '<p class="empty">No products match that search. Try tents, packs, sleep, or stove.</p>';

  resultCount.textContent = `${filtered.length} result${filtered.length === 1 ? "" : "s"}`;
  document.querySelectorAll("[data-compare]").forEach((button) => {
    button.addEventListener("click", () => toggleCompare(Number(button.dataset.compare)));
  });
}

function toggleCompare(id) {
  const index = compared.indexOf(id);
  if (index >= 0) compared.splice(index, 1);
  else if (compared.length < 3) compared.push(id);
  else {
    compareSlots.querySelector("p")?.remove();
    compareSlots.insertAdjacentHTML("beforeend", '<p class="compare-warning">You can compare up to three products.</p>');
    setTimeout(() => document.querySelector(".compare-warning")?.remove(), 2200);
  }
  renderProducts();
  renderCompare();
}

function renderCompare() {
  if (!compared.length) {
    compareSlots.innerHTML = "<p>Select <strong>Add to compare</strong> on a product card.</p>";
    return;
  }
  compareSlots.innerHTML = compared.map((id) => {
    const product = products.find((item) => item.id === id);
    return `<article><button type="button" data-remove="${id}" aria-label="Remove ${escapeHtml(product.name)}">×</button><small>${escapeHtml(product.category)}</small><strong>${escapeHtml(product.name)}</strong><b>${formatRand(product.price)}</b><span>${product.weight} · ★ ${product.rating}</span></article>`;
  }).join("");
  document.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => toggleCompare(Number(button.dataset.remove)));
  });
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  activeQuery = searchInput.value.trim();
  catalogTitle.textContent = activeQuery ? `Results for “${activeQuery}”` : "Popular this season";
  renderProducts();
  document.querySelector(".catalog").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll("[data-search]").forEach((button) => {
  button.addEventListener("click", () => {
    searchInput.value = button.dataset.search;
    searchForm.requestSubmit();
  });
});

document.querySelectorAll("[data-category]").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    document.querySelectorAll("[data-category]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    catalogTitle.textContent = activeCategory === "all" ? "Popular this season" : `${activeCategory} gear`;
    renderProducts();
  });
});

document.getElementById("clear-compare").addEventListener("click", () => {
  compared.splice(0);
  renderProducts();
  renderCompare();
});

const storeSourceList = document.getElementById("store-source-list");
storeSourceList.innerHTML = storeSources.map((store) =>
  `<a class="store-source" href="${store.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(store.name)} <span aria-hidden="true">↗</span></a>`
).join("");

const assistant = document.getElementById("assistant");
const assistantLaunch = document.getElementById("assistant-launch");
assistantLaunch.addEventListener("click", () => assistant.classList.add("open"));
document.getElementById("close-assistant").addEventListener("click", () => assistant.classList.remove("open"));

document.getElementById("assistant-form").addEventListener("submit", (event) => {
  event.preventEventDefault();
  const input = document.getElementById("assistant-input");
  const text = input.value.trim();
  if (!text) return;
  const container = document.getElementById("assistant-messages");
  container.insertAdjacentHTML("beforeend", `<div class="user-message">${escapeHtml(text)}</div>`);
  input.value = "";
  const lower = text.toLowerCase();
  let reply = "For a useful recommendation, tell me the trip duration, season, party size, weight limit, and approximate budget.";
  if (/tent|sleep|shelter/.test(lower)) reply = `For a 2-person weekend trip in South Africa, I’d shortlist the Alpine 2P Tent (${formatRand(3999)}) or Cloudbase 3P Tent (${formatRand(5299)}). Choose based on weather exposure and how much carrying weight you can accept.`;
  if (/backpack|pack/.test(lower)) reply = "Start with trip length: 35L suits many day trips and fast overnights; 55L better fits longer trips or colder camping. Check fit and usable capacity—not just litres.";
  if (/budget|cheap|under/.test(lower)) reply = "Set a non-negotiable comfort category, then compare like-for-like gear from different suppliers. The displayed supplier price is a useful first filter, not the final all-in cost.";
  container.insertAdjacentHTML("beforeend", `<div class="assistant-message">${escapeHtml(reply)}</div>`);
  container.scrollTop = container.scrollHeight;
});

renderProducts();
