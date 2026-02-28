const products = [
  { id: 1, name: "iPhone 14", price: 70000, image: "https://images.unsplash.com/photo-1664478546389-3e9c6d3e0d7c" },
  { id: 2, name: "Samsung TV", price: 40000, image: "https://images.unsplash.com/photo-1593784991095-a205069470b6" },
  { id: 3, name: "Running Shoes", price: 2000, image: "https://images.unsplash.com/photo-1528701800489-20be3c5b39b8" },
  { id: 4, name: "Laptop", price: 55000, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts() {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";
  products.forEach(product => {
    productList.innerHTML += `
      <div class="product">
        <img src="${product.image}">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

function updateCart() {
  document.getElementById("cart-count").innerText = cart.length;
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    cartItems.innerHTML += `
      <p>${item.name} - ₹${item.price} 
      <button onclick="removeItem(${index})">X</button></p>
    `;
  });
  document.getElementById("total").innerText = total;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

function toggleCart() {
  document.getElementById("cart-sidebar").classList.toggle("active");
}

function checkout() {
  alert("Order placed successfully!");
  cart = [];
  localStorage.removeItem("cart");
  updateCart();
}

function searchProduct() {
  const value = document.getElementById("search").value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(value));
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";
  filtered.forEach(product => {
    productList.innerHTML += `
      <div class="product">
        <img src="${product.image}">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
  });
}

displayProducts();
updateCart();
