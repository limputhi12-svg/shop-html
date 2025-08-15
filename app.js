// ===== DỮ LIỆU MẪU =====
const products = [
  { id: 1, name: "Áo thun basic", category: "áo", price: 120000, img: "https://picsum.photos/300/200?1" },
  { id: 2, name: "Áo hoodie nỉ", category: "áo", price: 250000, img: "https://picsum.photos/300/200?2" },
  { id: 3, name: "Quần jeans nam", category: "quần", price: 320000, img: "https://picsum.photos/300/200?3" },
  { id: 4, name: "Quần short kaki", category: "quần", price: 180000, img: "https://picsum.photos/300/200?4" },
  { id: 5, name: "Giày sneaker trắng", category: "giày", price: 450000, img: "https://picsum.photos/300/200?5" },
  { id: 6, name: "Mũ lưỡi trai", category: "phụ kiện", price: 90000, img: "https://picsum.photos/300/200?6" }
];

// ===== BIẾN DOM =====
const grid = document.getElementById("grid");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("drawer");
const closeDrawerBtn = document.getElementById("closeDrawer");
const cartList = document.getElementById("cartList");
const cartCount = document.getElementById("cartCount");
const subtotalEl = document.getElementById("subtotal");
const countEl = document.getElementById("count");
const demoAddBtn = document.getElementById("demoAdd");
const resetBtn = document.getElementById("reset");

// ===== TRẠNG THÁI =====
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let filteredProducts = [...products];

// ===== HÀM HIỂN THỊ SẢN PHẨM =====
function renderProducts(list) {
  grid.innerHTML = "";
  countEl.textContent = `${list.length} sản phẩm`;
  list.forEach(p => {
    const tpl = document.getElementById("cardTpl").content.cloneNode(true);
    tpl.querySelector("img").src = p.img;
    tpl.querySelector("img").alt = p.name;
    tpl.querySelector(".name").textContent = p.name;
    tpl.querySelector(".category").textContent = p.category;
    tpl.querySelector(".price").textContent = p.price.toLocaleString() + "₫";
    
    const qtyInput = tpl.querySelector(".num");
    tpl.querySelector(".inc").onclick = () => qtyInput.value = +qtyInput.value + 1;
    tpl.querySelector(".dec").onclick = () => qtyInput.value = Math.max(1, +qtyInput.value - 1);
    tpl.querySelector(".add").onclick = () => addToCart(p.id, +qtyInput.value);

    grid.appendChild(tpl);
  });
}

// ===== HÀM TÌM KIẾM + LỌC =====
function applyFilters() {
  const keyword = searchInput.value.toLowerCase();
  const category = categorySelect.value;
  filteredProducts = products.filter(p => {
    const matchName = p.name.toLowerCase().includes(keyword);
    const matchCategory = category === "all" || p.category === category;
    return matchName && matchCategory;
  });
  renderProducts(filteredProducts);
}

// ===== GIỎ HÀNG =====
function addToCart(id, qty) {
  const item = cart.find(c => c.id === id);
  if (item) {
    item.qty += qty;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty });
  }
  saveCart();
}

function updateCartQty(id, qty) {
  const item = cart.find(c => c.id === id);
  if (item) {
    item.qty = qty;
    if (item.qty <= 0) removeFromCart(id);
    saveCart();
  }
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
}

function renderCart() {
  cartList.innerHTML = "";
  let subtotal = 0;
  cart.forEach(item => {
    subtotal += item.price * item.qty;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div>
        <h4>${item.name}</h4>
        <div>${item.price.toLocaleString()}₫</div>
        <div class="qty-control">
          <button class="dec">−</button>
          <input class="num" type="number" min="1" value="${item.qty}" />
          <button class="inc">＋</button>
        </div>
      </div>
      <button class="remove">✖</button>
    `;

    div.querySelector(".dec").onclick = () => updateCartQty(item.id, item.qty - 1);
    div.querySelector(".inc").onclick = () => updateCartQty(item.id, item.qty + 1);
    div.querySelector(".num").onchange = e => updateCartQty(item.id, +e.target.value);
    div.querySelector(".remove").onclick = () => removeFromCart(item.id);

    cartList.appendChild(div);
  });
  subtotalEl.textContent = subtotal.toLocaleString() + "₫";
  cartCount.textContent = cart.length;
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// ===== SỰ KIỆN =====
searchInput.addEventListener("input", applyFilters);
categorySelect.addEventListener("change", applyFilters);
cartBtn.addEventListener("click", () => cartDrawer.classList.add("open"));
closeDrawerBtn.addEventListener("click", () => cartDrawer.classList.remove("open"));

demoAddBtn.addEventListener("click", () => {
  const random = products[Math.floor(Math.random() * products.length)];
  addToCart(random.id, 1);
});
resetBtn.addEventListener("click", () => {
  cart = [];
  saveCart();
});

// ===== KHỞI TẠO =====
applyFilters();
renderCart();
