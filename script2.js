
document.getElementById("loginBtn").onclick = () => {
    window.location.href = "login.html";
};



const products = [
    // 🪵 ===================== RODS (15) =====================
    { name: "Shimano Catana Rod", price: 120, category: "rods", img: "fishing rod 1 pic.webp" },
    { name: "Daiwa Crossfire Rod", price: 140, category: "rods", img: "rod 2.png" },
    { name: "Ugly Stik GX2", price: 150, category: "rods", img: "rod 3.jpg" },
    { name: "Abu Garcia Vengeance", price: 110, category: "rods", img: "rod4.webp" },
    { name: "Okuma Celilo", price: 110, category: "rods", img: "rod5.jpg" },
    { name: "Penn Battalion", price: 180, category: "rods", img: "rod6.jpg" },
    { name: "Fenwick Eagle", price: 130, category: "rods", img: "rod 7.jpg" },


    // 🐟 ===================== LURES (20) =====================
    { name: "Mepps Aglia Spinner", price: 5.22, category: "lures", img: "spiner1.webp" },
    { name: "Rooster Tail Spinner", price: 4, category: "lures", img: "spiner2.jpg" },
    { name: "Rapala Crankbait", price: 9.99, category: "lures", img: "spiner3.jpg" },
    { name: "Strike King KVD", price: 8.79, category: "lures", img: "spiner4.jpg" },
    { name: "Yo-Zuri 3DB", price: 8.32, category: "lures", img: "spiner5.webp" },
    { name: "Berkley Power Worm", price: 9.99, category: "lures", img: "spiner6.jpg" },
    { name: "Gary Yamamoto Senko", price: 22.56, category: "lures", img: "spiner7.jpg" },
    { name: "Zoom Super Fluke", price: 3.78, category: "lures", img: "spiner8.jpg" },
    { name: "Whopper Plopper", price: 4.39, category: "lures", img: "spiner9.jpg" },

    { name: "Starter Fishing Kit", price: 37.12, category: "combos", img: "combo1.webp" },
    { name: "100 Lure Mega Pack", price: 24.95, category: "combos", img: "combo2.webp" },
    { name: "Rod + Reel Combo", price: 75.69, category: "combos", img: "combo3.webp" },
    { name: "Bass Fishing Kit", price: 99.99, category: "combos", img: "combo4..webp" },
    { name: "Saltwater Bundle", price: 56.66, category: "combos", img: "combo5.webp" },
    { name: "Travel Fishing Pack", price: 59.44, category: "combos", img: "combo6.webp" },
    { name: "Pro Fishing Set", price: 179.99, category: "combos", img: "combo7.webp" },
    { name: "Mini Starter Pack", price: 89.99, category: "combos", img: "combo8.webp" },
    { name: "Ultimate Lure Box", price: 130.59, category: "combos", img: "shopping.webp" },
];


let cart = JSON.parse(localStorage.getItem("cart")) || [];
let currentFilter = "all";
let searchText = "";
let sortType = "default";


function filterProducts(cat) {
    currentFilter = cat;
    render();
}


document.getElementById("search").addEventListener("input", (e) => {
    searchText = e.target.value.toLowerCase();
    render();
});


document.getElementById("sort").addEventListener("change", (e) => {
    sortType = e.target.value;
    render();
});


function renderProducts() {
    let list = products
        .filter(p => currentFilter === "all" || p.category === currentFilter)
        .filter(p => p.name.toLowerCase().includes(searchText));

    if (sortType === "low") list.sort((a, b) => a.price - b.price);
    if (sortType === "high") list.sort((a, b) => b.price - a.price);

    return `
    <div class="container">
      ${list.map((p) => `
        <div class="card">
          <img src="${p.img}">
          <h3>${p.name}</h3>
          <p>$${p.price}</p>
          <button onclick="addToCart('${p.name}')">Add</button>
        </div>
      `).join("")}
    </div>
  `;
}


function addToCart(name) {
    const item = products.find(p => p.name === name);
    const found = cart.find(i => i.name === name);

    if (found) found.qty++;
    else cart.push({ ...item, qty: 1 });

    saveCart();
    renderCart();
}

function removeItem(name) {
    cart = cart.filter(i => i.name !== name);
    saveCart();
    renderCart();
}


function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}


function renderCart() {
    const items = cart.map(i => `
    <div>
      ${i.name} (${i.qty})
      <button onclick="removeItem('${i.name}')">X</button>
    </div>
  `).join("");

    const total = cart.reduce((t, i) => t + i.price * i.qty, 0);

    document.getElementById("cart").innerHTML = `
    <h3>Cart</h3>
    ${items || "Empty"}
    <hr>
    Total: $${total}
  `;
}


function render() {
    document.getElementById("app").innerHTML = renderProducts();
}







function renderCart() {
  const items = cart.map(i => `
    <div>
      ${i.name} (${i.qty})
      <button onclick="removeItem('${i.name}')">X</button>
    </div>
  `).join("");

  const total = cart.reduce((t, i) => t + i.price * i.qty, 0);

  document.getElementById("cart").innerHTML = `
    <h3>Cart</h3>
    ${items || "Empty"}
    <hr>
    Total: $${total.toFixed(2)}

    <!-- FAKE CHECKOUT BUTTON -->
    <button class="checkout-btn" onclick="fakeCheckout()">
      Checkout
    </button>

    <p id="checkoutMessage"></p>
  `;
}
function fakeCheckout() {
  const msg = document.getElementById("checkoutMessage");

  if (cart.length === 0) {
    msg.textContent = "Your cart is empty!";
    msg.style.color = "red";
    return;
  }

  msg.textContent = "Processing order...";

  setTimeout(() => {
    msg.textContent = "🎉 Order placed successfully (FAKE)!";
    msg.style.color = "green";

    // optional: clear cart
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  }, 1500);
}









// OPEN LOGIN
document.getElementById("loginBtn").onclick = () => {
  document.getElementById("loginPopup").classList.add("active");
};

// CLOSE LOGIN
document.getElementById("closeLogin").onclick = () => {
  document.getElementById("loginPopup").classList.remove("active");
};

// LOGIN ACTION
document.getElementById("submitLogin").onclick = () => {
  const name = document.getElementById("name").value;
  const pass = document.getElementById("password").value;

  const message = document.getElementById("loginMessage");

  if (name === "" || pass === "") {
    message.textContent = "Please fill in all fields";
    message.style.color = "red";
  } else {
    message.textContent = "Login successful!";
    message.style.color = "green";

    setTimeout(() => {
      document.getElementById("loginPopup").classList.remove("active");
    }, 1000);
  }
};


render();
renderCart();