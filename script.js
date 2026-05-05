const products = [
{id:1,name:"iPhone 15",price:80000,category:"mobiles",img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"},
{id:2,name:"Samsung S23",price:70000,category:"mobiles",img:"https://images.unsplash.com/photo-1580910051074-3eb694886505"},
{id:3,name:"MacBook",price:120000,category:"laptops",img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8"},
{id:4,name:"HP Laptop",price:60000,category:"laptops",img:"https://images.unsplash.com/photo-1518770660439-4636190af475"},
{id:5,name:"Shoes",price:3000,category:"fashion",img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"},
{id:6,name:"T-Shirt",price:1000,category:"fashion",img:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b"}
];

/* PRODUCT LIST */
if(document.getElementById("product-list")){
let params=new URLSearchParams(window.location.search);
let category=params.get("category");

let filtered=category ? products.filter(p=>p.category===category) : products;

document.getElementById("product-list").innerHTML=filtered.map(p=>`
<div class="col-md-4 mb-4">
<div class="product-card">
<div class="product-img-container">
<img src="${p.img}" class="product-img">
</div>
<h5>${p.name}</h5>
<p class="price">₹${p.price}</p>
<a href="product.html?id=${p.id}">
<button class="btn btn-primary">View</button>
</a>
</div>
</div>
`).join("");
}

/* PRODUCT DETAIL */
if(document.getElementById("product-details")){
let id=new URLSearchParams(window.location.search).get("id");
let p=products.find(x=>x.id==id);

document.getElementById("product-details").innerHTML=`
<img src="${p.img}" width="300"><br>
<h2>${p.name}</h2>
<h3>₹${p.price}</h3>
<button onclick="addToCart(${p.id})" class="btn btn-primary">Add to Cart</button>
`;
}

/* CART */
function addToCart(id){
let cart=JSON.parse(localStorage.getItem("cart"))||[];
cart.push(id);
localStorage.setItem("cart",JSON.stringify(cart));
alert("Added to cart");
}

/* SHOW CART */
if(document.getElementById("cart-items")){
let cart=JSON.parse(localStorage.getItem("cart"))||[];
let total=0;

document.getElementById("cart-items").innerHTML=cart.map(id=>{
let item=products.find(p=>p.id===id);
total+=item.price;
return `<li>${item.name} - ₹${item.price}</li>`;
}).join("");

document.getElementById("total").innerText="Total: ₹"+total;
}