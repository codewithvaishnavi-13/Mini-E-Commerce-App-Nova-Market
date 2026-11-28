// Nova Market demo store: product data, dynamic cards, cart and checkout modal.
const products = [
  {id:1,name:"Cloud Ceramic Mug",category:"Home",price:499,emoji:"☕",color:"#f2e8d8",tag:"BESTSELLER",description:"A cozy everyday cup"},
  {id:2,name:"Canvas Weekend Tote",category:"Accessories",price:799,emoji:"👜",color:"#e2e9d6",tag:"POPULAR",description:"Room for all your essentials"},
  {id:3,name:"Wireless Mini Speaker",category:"Tech",price:1499,emoji:"🔊",color:"#e2e3f0",tag:"NEW",description:"Small size, big sound"},
  {id:4,name:"Soft Knit Throw",category:"Home",price:1199,emoji:"🧶",color:"#f1ded7",tag:"COZY PICK",description:"Soft comfort for slow days"},
  {id:5,name:"Everyday Bottle",category:"Accessories",price:599,emoji:"🧴",color:"#dceaf0",tag:"ECO CHOICE",description:"Hydration on the go"},
  {id:6,name:"Desk Buddy Lamp",category:"Tech",price:1899,emoji:"💡",color:"#f1edcf",tag:"DESIGN PICK",description:"A warm glow for your desk"},
  {id:7,name:"Pocket Notebook Set",category:"Accessories",price:349,emoji:"📒",color:"#e8dfe9",tag:"2-PACK",description:"Ideas deserve a place"},
  {id:8,name:"Plant Starter Kit",category:"Home",price:699,emoji:"🪴",color:"#dcebd9",tag:"GREEN LIFE",description:"Grow a little happiness"}
];
const categories=["All","Home","Accessories","Tech"];
let cart={};
let activeCategory="All";
const productGrid=document.getElementById("productGrid");
const filters=document.getElementById("filters");
const cartCount=document.getElementById("cartCount");
const cartOverlay=document.getElementById("cartOverlay");
const checkoutOverlay=document.getElementById("checkoutOverlay");

function formatPrice(value){return "₹"+value.toLocaleString("en-IN");}

function renderFilters(){
  filters.innerHTML="";
  categories.forEach(category=>{
    const button=document.createElement("button");
    button.className="filter-btn"+(category===activeCategory?" active":"");
    button.textContent=category;
    button.addEventListener("click",()=>{activeCategory=category;renderFilters();renderProducts();});
    filters.appendChild(button);
  });
}

function renderProducts(){
  productGrid.innerHTML="";
  const visible=products.filter(p=>activeCategory==="All"||p.category===activeCategory);
  visible.forEach(product=>{
    const card=document.createElement("article");card.className="product-card";
    const image=document.createElement("div");image.className="product-image";image.style.background=product.color;
    const tag=document.createElement("span");tag.className="tag";tag.textContent=product.tag;
    const emoji=document.createElement("span");emoji.className="emoji";emoji.textContent=product.emoji;
    image.append(tag,emoji);
    const info=document.createElement("div");info.className="product-info";
    const cat=document.createElement("div");cat.className="product-category";cat.textContent=product.category;
    const name=document.createElement("h3");name.textContent=product.name;
    const bottom=document.createElement("div");bottom.className="product-bottom";
    const price=document.createElement("span");price.className="price";price.textContent=formatPrice(product.price);
    const add=document.createElement("button");add.className="add-button";add.textContent="+ Add to cart";
    add.addEventListener("click",()=>addToCart(product.id));
    bottom.append(price,add);info.append(cat,name,bottom);card.append(image,info);productGrid.appendChild(card);
  });
}

function addToCart(id){cart[id]=(cart[id]||0)+1;renderCart();showCart();}

function changeQuantity(id,delta){
  cart[id]=(cart[id]||0)+delta;
  if(cart[id]<=0)delete cart[id];
  renderCart();
}

function removeFromCart(id){delete cart[id];renderCart();}

function cartItems(){return products.filter(p=>cart[p.id]).map(p=>({...p,quantity:cart[p.id]}));}
function itemCount(){return Object.values(cart).reduce((sum,n)=>sum+n,0);}
function cartTotal(){return cartItems().reduce((sum,item)=>sum+item.price*item.quantity,0);}

function renderCart(){
  cartCount.textContent=itemCount();
  const container=document.getElementById("cartItems");container.innerHTML="";
  const items=cartItems();
  if(!items.length){container.innerHTML='<div class="empty-cart">Your cart is empty.<br>Find something you love ✦</div>';}
  items.forEach(item=>{
    const row=document.createElement("div");row.className="cart-item";
    const emoji=document.createElement("div");emoji.className="cart-item-emoji";emoji.style.background=item.color;emoji.textContent=item.emoji;
    const info=document.createElement("div");info.className="cart-item-info";
    const name=document.createElement("h4");name.textContent=item.name;
    const price=document.createElement("p");price.textContent=formatPrice(item.price);
    const controls=document.createElement("div");controls.className="quantity-controls";
    const minus=document.createElement("button");minus.textContent="−";minus.setAttribute("aria-label","Decrease quantity");minus.addEventListener("click",()=>changeQuantity(item.id,-1));
    const qty=document.createElement("span");qty.textContent=item.quantity;
    const plus=document.createElement("button");plus.textContent="+";plus.setAttribute("aria-label","Increase quantity");plus.addEventListener("click",()=>changeQuantity(item.id,1));
    const remove=document.createElement("button");remove.className="remove-item";remove.textContent="Remove";remove.addEventListener("click",()=>removeFromCart(item.id));
    controls.append(minus,qty,plus,remove);info.append(name,price,controls);row.append(emoji,info);container.appendChild(row);
  });
  document.getElementById("cartTotal").textContent=formatPrice(cartTotal());
}

function showCart(){cartOverlay.classList.remove("hidden");}
function hideCart(){cartOverlay.classList.add("hidden");}
function openCheckout(){
  if(!itemCount()){return;}
  const summary=document.getElementById("checkoutSummary");summary.innerHTML="";
  cartItems().forEach(item=>{
    const line=document.createElement("div");line.className="summary-line";
    const left=document.createElement("span");left.textContent=`${item.emoji} ${item.name} × ${item.quantity}`;
    const right=document.createElement("strong");right.textContent=formatPrice(item.price*item.quantity);
    line.append(left,right);summary.appendChild(line);
  });
  document.getElementById("checkoutTotal").textContent=formatPrice(cartTotal());
  hideCart();checkoutOverlay.classList.remove("hidden");
}
function closeCheckout(){checkoutOverlay.classList.add("hidden");}

document.getElementById("openCart").addEventListener("click",showCart);
document.getElementById("closeCart").addEventListener("click",hideCart);
document.getElementById("checkoutBtn").addEventListener("click",openCheckout);
document.getElementById("closeCheckout").addEventListener("click",closeCheckout);
document.getElementById("finishCheckout").addEventListener("click",()=>{closeCheckout();cart={};renderCart();});
cartOverlay.addEventListener("click",e=>{if(e.target===cartOverlay)hideCart();});
checkoutOverlay.addEventListener("click",e=>{if(e.target===checkoutOverlay)closeCheckout();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){hideCart();closeCheckout();}});

renderFilters();renderProducts();renderCart();
