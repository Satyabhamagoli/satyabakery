const PHONE="918019144741";
const ITEMS=[["Black Forest Cake", 400, "500 g"], ["Chocolate Cake", 450, "500 g"], ["Vanilla Cake", 300, "500 g"], ["Butterscotch Cake", 400, "500 g"], ["Pineapple Pastry", 50, "1 pc"], ["Milk Bread", 45, "1 pack"], ["Brown Bread", 55, "1 pack"], ["Pav Buns", 40, "6 pcs"], ["Cream Bun", 25, "1 pc"], ["Fruit Bun", 20, "1 pc"], ["Veg Puff", 20, "1 pc"], ["Egg Puff", 25, "1 pc"], ["Chicken Puff", 35, "1 pc"], ["Paneer Roll", 50, "1 pc"], ["Samosa", 15, "1 pc"], ["Osmania Biscuits", 100, "250 g"], ["Butter Cookies", 110, "250 g"], ["Coconut Cookies", 100, "250 g"], ["Rusk", 60, "1 pack"], ["Dil Pasand", 40, "1 pc"]];
const $=id=>document.getElementById(id);
let cart={};try{cart=JSON.parse(localStorage.getItem("satyaCart2"))||{}}catch(e){}
const wa=t=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
const ctl=i=>cart[i]?`<div class="qty"><button data-id="${i}" data-d="-1" aria-label="Remove one">−</button><b>${cart[i]}</b><button data-id="${i}" data-d="1" aria-label="Add one">+</button></div>`:`<button data-id="${i}" data-d="1">Add to cart</button>`;
const total=()=>Object.keys(cart).reduce((s,i)=>s+ITEMS[i][1]*cart[i],0);
function link(){
 const k=Object.keys(cart),a=$("send");
 if(!k.length){a.removeAttribute("href");a.style.opacity=.5;return}
 a.style.opacity=1;
 a.href=wa(`Satya Bakery order\n${k.map((i,n)=>`${n+1}. ${ITEMS[i][0]} (${ITEMS[i][2]}) x ${cart[i]} = ₹${ITEMS[i][1]*cart[i]}`).join("\n")}\nTotal: ₹${total()}\nName: ${$("cname").value}\nAddress: ${$("caddr").value}`);
}
function draw(){
 document.querySelectorAll(".ctl").forEach(e=>e.innerHTML=ctl(e.dataset.id));
 $("lines").innerHTML=Object.keys(cart).map(i=>`<div class="row"><span>${ITEMS[i][0]}<br>₹${ITEMS[i][1]*cart[i]}</span>${ctl(i)}</div>`).join("")+(total()?`<div class="row"><b>Total</b><b>₹${total()}</b></div>`:"<p>Your cart is empty. Add some items.</p>");
 $("cartBtn").textContent=`Cart (${Object.values(cart).reduce((a,b)=>a+b,0)}) · ₹${total()}`;
 link();
 try{localStorage.setItem("satyaCart2",JSON.stringify(cart))}catch(e){}
}
document.addEventListener("click",e=>{
 const b=e.target.closest("button[data-d]");if(!b)return;
 const i=b.dataset.id;cart[i]=(cart[i]||0)+Number(b.dataset.d);if(cart[i]<1)delete cart[i];draw();
});
$("cartBtn").onclick=()=>$("cart").showModal();
$("close").onclick=()=>$("cart").close();
$("cname").oninput=$("caddr").oninput=link;
$("menuBtn").onclick=()=>$("nav").classList.toggle("open");
const f=$("contactForm");
if(f)f.onsubmit=e=>{e.preventDefault();window.open(wa(`Hello Satya Bakery\nName: ${$("n").value}\nPhone: ${$("p").value}\n${$("m").value}`),"_blank")};
window.addEventListener("pageshow",()=>{try{cart=JSON.parse(localStorage.getItem("satyaCart2"))||{}}catch(e){}draw()});
draw();
