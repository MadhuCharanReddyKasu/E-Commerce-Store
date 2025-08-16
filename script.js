// ---------- USER AUTH ----------

// Signup
function signup(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.find(u => u.email === email)) {
    alert("Email already exists!");
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Signup successful! Please login.");
  window.location.href = "login.html";
}

// Login
function login(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    alert("Login successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid credentials!");
  }
}

// Logout
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}

// Show login/logout links
if (document.getElementById("authLinks")) {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (loggedInUser) {
    document.getElementById("authLinks").innerHTML = 
      `Hello, ${loggedInUser.name} | <a href="#" onclick="logout()">Logout</a>`;
  } else {
    document.getElementById("authLinks").innerHTML = 
      `<a href="login.html">Login</a> | <a href="signup.html">Signup</a>`;
  }
}

// ---------- PRODUCTS ----------
const products = [
  { id: 1, name: "Laptop", price: 50000, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Headphones", price: 2000, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Smartphone", price: 30000, image: "https://via.placeholder.com/150" },
];

if (document.getElementById("product-list")) {
  const productList = document.getElementById("product-list");
  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

// ---------- CART ----------
function addToCart(id) {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedInUser) {
    alert("Please login first!");
    window.location.href = "login.html";
    return;
  }

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
}

if (document.getElementById("cart-items")) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartItems = document.getElementById("cart-items");
  let total = 0;

  cart.forEach(p => {
    total += p.price;
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `<h3>${p.name}</h3><p>₹${p.price}</p>`;
    cartItems.appendChild(div);
  });

  document.getElementById("total-price").innerText = "Total: ₹" + total;
}

function checkout() {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedInUser) {
    alert("Please login to checkout!");
    return;
  }

  alert("Order placed successfully!");
  localStorage.removeItem("cart");
  window.location.href = "index.html";
}