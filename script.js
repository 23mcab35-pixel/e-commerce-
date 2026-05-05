const products = [
{id:1,name:"iPhone 15",price:80000,category:"mobiles",img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"},
{id:2,name:"Samsung S23",price:70000,category:"mobiles",img:"https://images.unsplash.com/photo-1580910051074-3eb694886505"},
{id:3,name:"MacBook",price:120000,category:"laptops",img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8"},
{id:4,name:"HP Laptop",price:60000,category:"laptops",img:"https://images.unsplash.com/photo-1518770660439-4636190af475"},
{id:5,name:"Shoes",price:3000,category:"fashion",img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"},
{id:6,name:"T-Shirt",price:1000,category:"fashion",img:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b"}
];

if(document.getElementById("product-list")){
let params=new URLSearchParams(window.location.search);
let category=params.get("category");

let filtered=products.filter(p=>p.category===category);

document.getElementById("product-list").innerHTML=filtered.map(p=>`
<div class="col-md-4 mb-4">
<div class="product-card p-2 text-center">
<div class="product-img-container">
<img src="${p.img}" class="product-img">
</div>
<h5>${p.name}</h5>
<p class="price">₹${p.price}</p>
<button onclick="addToCart(${p.id})" class="btn btn-primary">Add</button>
</div>
</div>
`).join("");
}

function addToCart(id){
let cart=JSON.parse(localStorage.getItem("cart"))||[];
cart.push(id);
localStorage.setItem("cart",JSON.stringify(cart));
alert("Added to cart");
}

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