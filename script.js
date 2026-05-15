const products = [

{
id:1,
name:"VisionX 4K Pro Webcam",
price:129,
category:"electronics",
image:"images/webcam.png"
},

{
id:2,
name:"AeroBot X9 Vacuum Cleaner",
price:349,
category:"home",
image:"images/vacuum.png"
},

{
id:3,
name:"BrewMaster Elite Coffee Maker",
price:89,
category:"home",
image:"images/coffee.png"
},

{
id:4,
name:"NovaFit Smart Ring Pro",
price:199,
category:"wearables",
image:"images/ring.png"
},

{
id:5,
name:"SonicAir Wireless Earbuds",
price:149,
category:"wearables",
image:"images/earbuds.png"
},

{
id:6,
name:"PulseFit Active Band",
price:99,
category:"sports",
image:"images/band.png"
},

{
id:7,
name:"PureFlow Smart Air Purifier",
price:229,
category:"home",
image:"images/air-purifier.webp"
},

{
id:8,
name:"Auralux Wireless Headphones",
price:179,
category:"electronics",
image:"images/headphones.png"
},

{
id:9,
name:"KeyNova Mechanical Keyboard",
price:119,
category:"electronics",
image:"images/keyboard.png"
},

{
id:10,
name:"UltraView Curved Monitor",
price:499,
category:"electronics",
image:"images/monitor.png"
},

{
id:11,
name:"HubSync USB-C Dock",
price:59,
category:"electronics",
image:"images/usb.png"
},

{
id:12,
name:"ChronoX Smart Watch",
price:279,
category:"wearables",
image:"images/watch.png"
},

{
id:13,
name:"LumaGlow Desk Lamp",
price:69,
category:"home",
image:"images/desk.png"
}

];

let cart = [];

const grid = document.getElementById("productsGrid");



// DISPLAY PRODUCTS

function displayProducts(productArray){

grid.innerHTML = "";

if(productArray.length === 0){

grid.innerHTML = `

<h2 style="grid-column:1/-1; text-align:center;">
No Products Found
</h2>

`;

return;

}

productArray.forEach(product => {

grid.innerHTML += `

<div class="product-card">

<div class="product-image">
<img loading="lazy" src="${product.image}" alt="${product.name}">
</div>

<h3>${product.name}</h3>

<p class="price">$${product.price}</p>

<button onclick="addToCart(${product.id}, this)">
+ Cart
</button>

</div>

`;

});

}

displayProducts(products);



// HERO BUTTONS

document.querySelector(".primary-btn").addEventListener("click", () => {

document.querySelector(".products-section").scrollIntoView({
behavior:"smooth"
});

});

document.querySelector(".secondary-btn").addEventListener("click", () => {

document.querySelector(".features").scrollIntoView({
behavior:"smooth"
});

});



// NAVBAR LINKS

const navLinks = document.querySelectorAll("nav a");

navLinks[0].addEventListener("click", e => {

e.preventDefault();

window.scrollTo({
top:0,
behavior:"smooth"
});

});

navLinks[1].addEventListener("click", e => {

e.preventDefault();

document.querySelector(".products-section").scrollIntoView({
behavior:"smooth"
});

});

navLinks[2].addEventListener("click", e => {

e.preventDefault();

document.querySelector(".features").scrollIntoView({
behavior:"smooth"
});

});

navLinks[3].addEventListener("click", e => {

e.preventDefault();

document.querySelector(".newsletter").scrollIntoView({
behavior:"smooth"
});

});



// CATEGORY FILTERS

const categories = document.querySelectorAll(".category");

categories.forEach(category => {

category.addEventListener("click", () => {

categories.forEach(c => c.classList.remove("active"));

category.classList.add("active");

const text = category.innerText.toLowerCase();

if(text.includes("all")){

displayProducts(products);

}

else if(text.includes("electronics")){

displayProducts(products.filter(product =>
product.category === "electronics"));

}

else if(text.includes("wearables")){

displayProducts(products.filter(product =>
product.category === "wearables"));

}

else if(text.includes("home")){

displayProducts(products.filter(product =>
product.category === "home"));

}

else if(text.includes("sports")){

displayProducts(products.filter(product =>
product.category === "sports"));

}

else{

displayProducts([]);

}

});

});



// SORTING

const sortSelect = document.getElementById("sortSelect");

sortSelect.addEventListener("change", () => {

let sortedProducts = [...products];

if(sortSelect.value === "Price: Low to High"){

sortedProducts.sort((a,b) => a.price - b.price);

}

else if(sortSelect.value === "Price: High to Low"){

sortedProducts.sort((a,b) => b.price - a.price);

}

displayProducts(sortedProducts);

});



// CART SIDEBAR

const cartBtn = document.getElementById("cartBtn");
const cartSidebar = document.getElementById("cartSidebar");
const overlay = document.getElementById("overlay");
const closeCart = document.getElementById("closeCart");

cartBtn.onclick = () => {

cartSidebar.classList.add("active");
overlay.classList.add("active");

};

closeCart.onclick = closeSidebar;
overlay.onclick = closeSidebar;

function closeSidebar(){

cartSidebar.classList.remove("active");
overlay.classList.remove("active");

}



// ADD TO CART

function addToCart(id, button){

const product = products.find(item => item.id === id);

const existing = cart.find(item => item.id === id);

if(existing){

existing.quantity += 1;

}

else{

cart.push({
...product,
quantity:1
});

}

updateCart();



// BUTTON FEEDBACK

const originalText = button.innerText;

button.innerText = "Added ✓";

button.style.background = "#22c55e";

button.disabled = true;

setTimeout(() => {

button.innerText = originalText;

button.style.background = "#5b3df5";

button.disabled = false;

}, 1500);

}



// UPDATE CART

function updateCart(){

const cartItems = document.getElementById("cartItems");

cartItems.innerHTML = "";

let total = 0;
let count = 0;

if(cart.length === 0){

cartItems.innerHTML = `

<div class="empty-cart">

<h2>🛒</h2>

<p>Your cart is empty</p>

</div>

`;

}

cart.forEach(item => {

total += item.price * item.quantity;

count += item.quantity;

cartItems.innerHTML += `

<div class="cart-item">

<img src="${item.image}" alt="${item.name}">

<div class="cart-info">

<h4>${item.name}</h4>

<p>$${item.price}</p>

<div class="quantity">

<button onclick="decreaseQuantity(${item.id})">
-
</button>

<span>${item.quantity}</span>

<button onclick="increaseQuantity(${item.id})">
+
</button>

</div>

</div>

</div>

`;

});

document.getElementById("cartTotal").innerText = total;

document.getElementById("cartCount").innerText = count;

saveCart();

}



// INCREASE QUANTITY

function increaseQuantity(id){

const item = cart.find(product => product.id === id);

item.quantity++;

updateCart();

}



// DECREASE QUANTITY

function decreaseQuantity(id){

const item = cart.find(product => product.id === id);

item.quantity--;

if(item.quantity <= 0){

cart = cart.filter(product => product.id !== id);

}

updateCart();

}



// CLEAR CART

const clearBtn = document.createElement("button");

clearBtn.innerText = "Clear Cart";

clearBtn.classList.add("clear-cart");

document.querySelector(".cart-footer").appendChild(clearBtn);

clearBtn.addEventListener("click", () => {

cart = [];

updateCart();

});



// CHECKOUT

document.querySelector(".checkout-btn").addEventListener("click", () => {

if(cart.length === 0){

alert("Your cart is empty!");

}

else{

alert("Checkout Successful!");

cart = [];

updateCart();

closeSidebar();

}

});



// SAVE CART

function saveCart(){

localStorage.setItem("shopverse-cart", JSON.stringify(cart));

}



// LOAD CART

function loadCart(){

const savedCart = localStorage.getItem("shopverse-cart");

if(savedCart){

cart = JSON.parse(savedCart);

updateCart();

}

}

loadCart();