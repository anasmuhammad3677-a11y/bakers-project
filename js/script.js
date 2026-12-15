
// Bakerz Bite — edit WHATSAPP_NUMBER to your real number in international format, without + or spaces.
const WHATSAPP_NUMBER = "920000000000"; // Replace with your WhatsApp number, e.g. 923001234567
const products = [
 {id:1,name:"Classic Chocolate Cake",category:"Cakes",price:2800,desc:"Rich chocolate layers & silky ganache.",img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80",tag:"BESTSELLER"},
 {id:2,name:"Strawberry Dream Cake",category:"Cakes",price:3200,desc:"Soft vanilla sponge with strawberry cream.",img:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=80",tag:"LOVED"},
 {id:3,name:"Red Velvet Slice",category:"Desserts",price:650,desc:"Velvety crumb with cream cheese frosting.",img:"https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=700&q=80",tag:""},
 {id:4,name:"Chocolate Brownie",category:"Desserts",price:450,desc:"Fudgy, rich and perfectly chocolatey.",img:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80",tag:"POPULAR"},
 {id:5,name:"Vanilla Cupcakes (4 pcs)",category:"Desserts",price:900,desc:"Fluffy little cakes with buttercream swirls.",img:"https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=700&q=80",tag:""},
 {id:6,name:"Butter Cookies (box)",category:"Cookies",price:750,desc:"Golden, buttery and lovely with tea.",img:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=80",tag:""},
 {id:7,name:"Mini Cheesecake",category:"Desserts",price:800,desc:"Creamy cheesecake with a biscuit base.",img:"https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=700&q=80",tag:""},
 {id:8,name:"Celebration Bento Cake",category:"Cakes",price:1800,desc:"A little cake for a big little moment.",img:"https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=700&q=80",tag:"CUSTOM"}
];
const money=n=>"Rs. "+Number(n).toLocaleString("en-PK");
const getCart=()=>JSON.parse(localStorage.getItem("bakerzCart")||"[]");
const saveCart=c=>{localStorage.setItem("bakerzCart",JSON.stringify(c));updateCount()};
function updateCount(){const el=document.getElementById("cart-count");if(el)el.textContent=getCart().reduce((s,x)=>s+x.qty,0)}
function addToCart(id){let c=getCart(),item=c.find(x=>x.id===id);if(item)item.qty++;else c.push({id,qty:1});saveCart(c);const b=event?.currentTarget;if(b){let old=b.textContent;b.textContent="Added ✓";setTimeout(()=>b.textContent=old,900)}}
function renderProducts(){
 document.querySelectorAll("[data-products]").forEach(container=>{
  const mode=container.dataset.products;let list=products.filter(p=>mode==="all"||p.category===mode||(mode==="featured"&&[1,2,4,5].includes(p.id)));
  const search=(document.getElementById("product-search")?.value||"").toLowerCase();
  const cat=document.getElementById("category-filter")?.value||"all";
  list=list.filter(p=>(p.name+" "+p.desc).toLowerCase().includes(search)&&(cat==="all"||p.category===cat));
  container.innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.img}" alt="${p.name}" loading="lazy">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}</div><div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button></div></div></article>`).join(""):'<p class="no-results">No treats found. Try another search.</p>';
 });
}
function cartTotal(c){return c.reduce((s,x)=>s+(products.find(p=>p.id===x.id)?.price||0)*x.qty,0)}
function renderCart(){
 const target=document.getElementById("cart-items");if(!target)return;let c=getCart();
 if(!c.length){target.innerHTML='<div class="empty-cart"><h2>Your basket is waiting.</h2><p>There are no treats here just yet.</p><a class="btn" href="shop.html">Explore the menu</a></div>'}
 else target.innerHTML=c.map(x=>{let p=products.find(y=>y.id===x.id);return `<div class="cart-row"><img src="${p.img}" alt="${p.name}"><div><h3>${p.name}</h3><span class="price">${money(p.price)}</span><div class="qty-controls"><button onclick="changeQty(${p.id},-1)">−</button><span>${x.qty}</span><button onclick="changeQty(${p.id},1)">+</button></div></div><button class="remove-btn" onclick="removeItem(${p.id})">Remove</button></div>`}).join("");
 document.getElementById("cart-total").textContent=money(cartTotal(c));
}
function changeQty(id,d){let c=getCart(),x=c.find(y=>y.id===id);if(x)x.qty+=d;c=c.filter(y=>y.qty>0);saveCart(c);renderCart()}
function removeItem(id){saveCart(getCart().filter(x=>x.id!==id));renderCart()}
function renderCheckout(){let box=document.getElementById("checkout-items");if(!box)return;let c=getCart();box.innerHTML=c.length?c.map(x=>{let p=products.find(y=>y.id===x.id);return `<p>${p.name} × ${x.qty} <b style="float:right">${money(p.price*x.qty)}</b></p>`}).join(""):"<p>Your cart is empty.</p>";document.getElementById("checkout-total").textContent=money(cartTotal(c))}
function wa(text){window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,"_blank")}
const locationSection=document.querySelector("[data-map-location]");
if(locationSection){
 const location=locationSection.dataset.mapLocation;
 const address=document.querySelector("[data-map-address]");
 const map=document.querySelector("[data-map-embed]");
 const directions=document.querySelector("[data-map-directions]");
 if(location!=="ADD_EXACT_BAKERY_ADDRESS_HERE"){
  const encodedLocation=encodeURIComponent(location);
  if(map)map.src=`https://www.google.com/maps?q=${encodedLocation}&output=embed`;
  if(directions)directions.href=`https://www.google.com/maps/dir/?api=1&destination=${encodedLocation}`;
  if(address)address.textContent=location;
 }
}
document.getElementById("checkout-form")?.addEventListener("submit",e=>{e.preventDefault();let c=getCart();if(!c.length){alert("Your cart is empty. Please add products first.");return}let f=new FormData(e.target);let lines=c.map(x=>{let p=products.find(y=>y.id===x.id);return `• ${p.name} x ${x.qty} — ${money(p.price*x.qty)}`}).join("\n");let msg=`Hello Bakerz Bite! I'd like to place an order:\n\n${lines}\n\nTotal: ${money(cartTotal(c))}\n\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\nAddress: ${f.get("address")}\nPreferred date: ${f.get("date")}\nNotes: ${f.get("notes")||"None"}\n\nPlease confirm availability and delivery charges.`;
 wa(msg);
});
document.getElementById("contact-form")?.addEventListener("submit",e=>{e.preventDefault();let vals=[...e.target.querySelectorAll("input,textarea")].map(x=>x.value);wa(`Hello Bakerz Bite!\nName: ${vals[0]}\nContact: ${vals[1]}\nMessage: ${vals[2]}`)});
document.getElementById("newsletter-form")?.addEventListener("submit",e=>{e.preventDefault();const email=new FormData(e.target).get("email");wa(`Hello Bakerz Bite! I'd like to hear about new treats and seasonal updates. My email address is: ${email}`)});
document.getElementById("product-search")?.addEventListener("input",renderProducts);
document.getElementById("category-filter")?.addEventListener("change",renderProducts);
document.querySelector(".menu-toggle")?.addEventListener("click",()=>document.querySelector(".main-nav")?.classList.toggle("open"));
updateCount();renderProducts();renderCart();renderCheckout();
