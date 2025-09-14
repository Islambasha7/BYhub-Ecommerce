// ======= LOGIN SYSTEM =======
const loginBtn = document.getElementById("loginBtn");
if(loginBtn) {
  loginBtn.addEventListener("click", () => {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const error = document.getElementById("error");

    if(username === "" || password === "") {
      error.textContent = "Please fill all fields!";
      return;
    }

    // For demo, accept any password
    localStorage.setItem("username", username);
    localStorage.setItem("isLoggedIn", true);
    window.location.href = "index.html";
  });

  const togglePassword = document.getElementById("togglePassword");
  const password = document.getElementById("password");
  togglePassword.addEventListener("click", () => {
    const type = password.getAttribute("type") === "password" ? "text" : "password";
    password.setAttribute("type", type);
    togglePassword.textContent = type === "password" ? "Show" : "Hide";
  });
}

// ======= INDEX PAGE =======
const username = localStorage.getItem("username");
const welcomeUser = document.getElementById("welcomeUser");
if(username) welcomeUser.textContent = `Hello, ${username}!`;

// Logout
const logoutBtn = document.getElementById("logoutBtn");
if(logoutBtn) logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("username");
  localStorage.removeItem("isLoggedIn");
  window.location.href = "login.html";
});

// Products
const products = [
  { name: "Allen Solly Polo T-Shirt", price: 10, img: "allen.webp", colors: ["red","navy","black"] },
  { name: "Lymio Cargo Pants", price: 749, img: "lymio.webp", colors: ["khaki","green","black"] },
  { name: "GoSriKi Kurta Set", price: 499, img: "gosrik.webp", colors: ["grey","navy","black"] },
  { name: "BULLMER Co-ords", price: 919, img: "bullmer.webp", colors: ["black","grey","khaki"] },
  { name: "DEELMO Men Kurta", price: 494, img: "deelmon.webp", colors: ["red","black","navy"] },
  { name: "Lymio Casual Shirt", price: 449, img: "lymon casual.webp", colors: ["navy","grey","black"] },
  { name: "CB-COLEBROOK Shirt", price: 499, img: "cb-colberook.webp", colors: ["khaki","white","navy"] },
  { name: "GRECIILOOKS Co-Ord Set", price: 599, img: "greciilook.webp", colors: ["red","green","black"] },
  { name: "Lymio Hoodie", price: 599, img: "hoodi.webp", colors: ["black","grey","khaki"] },
  { name: "Lymio Men Shorts", price: 549, img: "lymon short.webp", colors: ["navy","khaki","green"] },
  { name: "Savlon Fabric Conditioner", price: 549, img: "savlon.webp", colors: ["navy","khaki","green"] },
  { name: "IDELLA Microfiber Cloth", price: 549, img: "idella.webp", colors: ["navy","khaki","green"] },
];

const productGrid = document.getElementById("productGrid");
if(productGrid) {
  products.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <div class="color-options">
        ${p.colors.map(c => `<span class="color-${c}"></span>`).join("")}
      </div>
      <button class="add-to-cart">Add to Cart</button>
    `;
    productGrid.appendChild(div);
  });
}

// ======= CART SYSTEM =======
const cartSidebar = document.getElementById("cartSidebar");
const cartBtn = document.getElementById("cartBtn");
const closeCart = document.getElementById("closeCart");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
let cart = [];

if(cartBtn) cartBtn.addEventListener("click", ()=> cartSidebar.classList.add("active"));
if(closeCart) closeCart.addEventListener("click", ()=> cartSidebar.classList.remove("active"));

if(productGrid) {
  productGrid.addEventListener("click", e => {
    if(!e.target.classList.contains("add-to-cart")) return;
    const prodCard = e.target.closest(".product");
    const prodName = prodCard.querySelector("h3").textContent;
    const prodPrice = Number(prodCard.querySelector("p").textContent.replace("₹",""));
    cart.push({name:prodName, price:prodPrice});
    updateCart();
  });
}

function updateCart() {
  cartList.innerHTML = "";
  if(!cart.length) {
    cartList.innerHTML = "<li>Your cart is empty</li>";
  } else {
    cart.forEach(item => {
      const li = document.createElement("li");
      li.textContent = `${item.name} - ₹${item.price}`;
      cartList.appendChild(li);
    });
  }
  const total = cart.reduce((sum,i)=>sum+i.price,0);
  cartTotal.textContent = `Total: ₹${total}`;
}

// Dark mode
const darkModeToggle = document.getElementById("darkModeToggle");
if(darkModeToggle) {
  darkModeToggle.addEventListener("click", ()=>{
    document.body.classList.toggle("dark-mode");
  });
}
