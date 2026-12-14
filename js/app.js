// app.js - loads products, builds cards, search and category filter

let allProducts = [];
let activeCategory = "All";

const grid = document.getElementById("product-grid");
const statusEl = document.getElementById("status");
const resultCount = document.getElementById("result-count");
const searchInput = document.getElementById("search-input");
const filterButtons = document.getElementById("filter-buttons");

function formatPrice(amount) {
  return amount.toLocaleString("en-IN", { style: "currency", currency: "INR" });
}

// AI-assisted (Claude), checked by me
async function loadProducts() {
  statusEl.textContent = "Loading products…";
  statusEl.classList.remove("error");
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    allProducts = await response.json();
    statusEl.textContent = "";
    showProducts();
  } catch (error) {
    console.error("Could not load products:", error);
    statusEl.textContent = "Sorry, products could not be loaded. Please refresh.";
    statusEl.classList.add("error");
    resultCount.textContent = "";
  }
}

// AI-assisted (Claude), checked by me
function createCard(product) {
  const article = document.createElement("article");
  article.className = "product-card";

  const img = document.createElement("img");
  img.src = "https://placehold.co/300x200?text=" + product.id;
  img.alt = product.name;
  img.width = 300;
  img.height = 200;
  img.loading = "lazy";

  const body = document.createElement("div");
  body.className = "card-body";

  const name = document.createElement("h3");
  name.textContent = product.name;

  const category = document.createElement("p");
  category.className = "category";
  category.textContent = product.category;

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = formatPrice(product.price);

  body.append(name, category, price);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn add-btn";
  button.textContent = "Add to cart";
  button.setAttribute("aria-label", "Add to cart: " + product.name);

  if (!product.inStock) {
    const label = document.createElement("p");
    label.className = "stock-label";
    label.textContent = "Out of stock";
    body.append(label);
    button.disabled = true;
  } else {
    button.addEventListener("click", () => addToCart(product));
  }

  body.append(button);
  article.append(img, body);
  return article;
}

function getFilteredProducts() {
  const query = searchInput.value.trim().toLowerCase();
  return allProducts.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
}

function showProducts() {
  const products = getFilteredProducts();
  grid.innerHTML = "";

  if (products.length === 0) {
    const message = document.createElement("p");
    message.className = "no-results";
    message.textContent = "No products match your search.";
    grid.append(message);
  } else {
    products.forEach(product => grid.append(createCard(product)));
  }

  resultCount.textContent = "Showing " + products.length + " of " + allProducts.length + " products";
}

filterButtons.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }
  activeCategory = button.dataset.category;
  filterButtons.querySelectorAll("button").forEach(btn => {
    btn.setAttribute("aria-pressed", btn === button ? "true" : "false");
  });
  showProducts();
});

searchInput.addEventListener("input", showProducts);

loadProducts();
