/* ===== STORE CONFIG: placeholders. Replace with real G-LAB details. ===== */
const CONFIG={
  whatsapp:"995000000000",            /* PLACEHOLDER number, digits only with country code */
  instagram:"https://www.instagram.com/glab.ge/",
  delivery:10,                        /* PLACEHOLDER delivery fee in GEL */
  contact:{phone:"",email:"",address:"",map:"https://maps.app.goo.gl/6qR3aRBa4JJWPdkg9"}  /* leave empty until real details exist */
};
/* ===== SAMPLE PRODUCT DATA: replace with the real catalog. ===== */
const SZ=["S","M","L","XL","XXL"],KD=["6Y","8Y","10Y","12Y"],BT=["39","40","41","42","43","44"],GK=["7","8","9","10"],BX=["10oz","12oz","14oz"];
const D=(id,name,cat,kind,price,old,tag,sizes,cols,pop,desc)=>({id,name,cat,kind,price,old,tag,sizes,cols,pop,desc});
const P=[
D(1,"Club Home Jersey 25/26","jerseys","j",129,0,"n",SZ,["Red","White"],80,"Lightweight match-style jersey with a breathable, moisture-wicking fabric."),
D(2,"Club Away Jersey 25/26","jerseys","j",119,0,"b",SZ,["White","Navy"],95,"Away colors with a clean fit and an embroidered-style crest."),
D(3,"National Team Home Shirt","jerseys","j",139,0,"b",SZ,["Red","White"],99,"Supporter shirt for match days, soft and light on the skin."),
D(4,"Kids Match Kit","jerseys","j",99,129,"",KD,["Blue","Red"],60,"Shirt and shorts set sized for young players."),
D(5,"Retro Classic Shirt","jerseys","j",149,0,"n",SZ,["Yellow","Green"],70,"Throwback design for collectors and fans."),
D(6,"Training Top","jerseys","j",79,0,"",SZ,["Black","Grey"],55,"Everyday training top with a relaxed, athletic cut."),
D(7,"Match Football Pro","gear","b",89,0,"b",[],["White","Orange"],90,"Size 5 match ball with a durable, water-resistant cover."),
D(8,"Turf Football Boots","gear","s",189,0,"n",BT,["Black","Blue"],65,"Grippy outsole built for artificial turf."),
D(9,"Goalkeeper Gloves","gear","g",59,79,"",GK,["Lime","Black"],50,"Padded palms with a secure wrist closure."),
D(10,"Shin Guards","gear","k",29,0,"",SZ.slice(0,3),["Black","Blue"],40,"Lightweight guards with a comfortable strap fit."),
D(11,"Adjustable Dumbbell Pair","fitness","d",169,0,"b",[],["Black"],88,"Space-saving pair with quick weight changes."),
D(12,"Resistance Bands Set","fitness","o",45,0,"n",[],["Black","Orange","Pink"],72,"Five levels of resistance for strength and mobility work."),
D(13,"Pro Yoga Mat","fitness","k",59,0,"",[],["Blue","Grey"],58,"Non-slip, cushioned mat for floor and stretching work."),
D(14,"Kettlebell 16 kg","fitness","d",89,0,"",[],["Black"],62,"Cast-iron style kettlebell with a wide, smooth handle."),
D(15,"Gym Duffel Bag","accessories","k",99,0,"b",[],["Black","Navy"],85,"Roomy bag with a separate compartment for shoes."),
D(16,"Sports Bottle 1 L","accessories","o",25,0,"",[],["Black","Blue","Red"],66,"Leak-proof bottle with a flip cap."),
D(17,"Training Cap","accessories","o",39,0,"n",[],["Black","White"],52,"Lightweight cap with an adjustable strap."),
D(18,"Boxing Gloves","boxing","g",119,0,"b",BX,["Red","Black"],87,"Multi-layer padding for bag work and sparring."),
D(19,"Hand Wraps","boxing","o",19,0,"",[],["Black","Red"],45,"Stretch wraps for wrist and knuckle support."),
D(20,"Pro Tennis Racket","tennis","r",249,0,"n",[],["Black","Blue"],68,"Balanced frame with a comfortable grip."),
D(21,"Tennis Balls, 3 pack","tennis","b",15,0,"",[],["Yellow"],54,"Pressurized balls for club and casual play."),
D(22,"Display Trophy","collectibles","t",159,0,"",[],["Gold"],48,"Collector-style trophy for your shelf or desk."),
D(23,"Mini Ball Display","collectibles","b",89,109,"",[],["White","Gold"],42,"Mini ball on a stand, made for display.")
];
const CN={jerseys:"Football jerseys",gear:"Football equipment",fitness:"Fitness & gym",accessories:"Accessories",tennis:"Tennis",boxing:"Boxing",collectibles:"Collectibles"};
const CK={jerseys:"j",gear:"b",fitness:"d",accessories:"k",tennis:"r",boxing:"g",collectibles:"t"};
const HUE={jerseys:355,gear:150,fitness:215,accessories:35,tennis:75,boxing:350,collectibles:45};
const C={Red:"#e4262f",White:"#f1f1ee",Black:"#1c1c1f",Blue:"#2f6df0",Green:"#1fa35b",Lime:"#b8f23c",Yellow:"#f6cf30",Navy:"#1f3a8a",Grey:"#7a7a82",Orange:"#f97316",Gold:"#d4af37",Pink:"#ec4899"};
const RV=[["Nika G.",5,"Great quality, exactly as pictured."],["Mariam K.",5,"Fits perfectly and arrived quickly."],["Luka T.",4,"Good value for the price."]];

/* ===== helpers ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const F=n=>n.toLocaleString("en-US",{maximumFractionDigits:2})+" ₾";
const ls={g(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const IC={search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',ig:'<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.4a4 4 0 1 1-7.9 1.2 4 4 0 0 1 7.9-1.2z"/><path d="M17.5 6.5h.01"/>',wa:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>'};
const I=(n,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
const SH={
j:'<path d="M30 22l12-6q8 8 16 0l12 6 16 16-10 10-6-4v40H30V44l-6 4-10-10z"/>',
b:'<circle cx="50" cy="50" r="29"/><path fill="#0008" d="M50 35l13 9-5 15H42l-5-15z"/>',
g:'<path d="M32 38Q32 20 52 20Q72 20 72 40V58Q72 72 58 76H42Q32 70 32 58z"/><rect x="36" y="78" width="34" height="12" rx="3"/>',
d:'<rect x="12" y="40" width="10" height="20" rx="2"/><rect x="22" y="32" width="10" height="36" rx="2"/><rect x="32" y="47" width="36" height="6"/><rect x="68" y="32" width="10" height="36" rx="2"/><rect x="78" y="40" width="10" height="20" rx="2"/>',
k:'<rect x="18" y="40" width="64" height="38" rx="10"/><path d="M36 40v-6a14 14 0 0 1 28 0v6" fill="none" stroke="currentColor" stroke-width="5"/>',
r:'<ellipse cx="50" cy="36" rx="20" ry="26" fill="none" stroke="currentColor" stroke-width="5"/><rect x="46" y="62" width="8" height="26" rx="3"/>',
t:'<path d="M34 20h32v14q0 18-16 22-16-4-16-22z"/><rect x="46" y="56" width="8" height="14"/><rect x="34" y="70" width="32" height="9" rx="2"/>',
o:'<rect x="36" y="30" width="28" height="52" rx="9"/><rect x="42" y="18" width="16" height="12" rx="3"/>',
s:'<path d="M14 62l24-6 10-14 12 12 24 4q6 3 4 10H14z"/>'};
const ico=(k,c,tf="",ex="")=>`<svg viewBox="0 0 100 100"><g fill="${c}" style="color:${c}" transform="${tf}">${SH[k]}</g>${ex}</svg>`;
const TF=["","rotate(-10 50 50) scale(.92)","translate(-9 -9) scale(1.18)"];
/* Placeholder illustrations: swap art() for real <img> product photos later */
const art=(p,i=0,col)=>`<div class="ph" style="background:radial-gradient(circle at 50% 35%,hsl(${HUE[p.cat]} 24% ${i==2?14:26}%),#101012)">${ico(p.kind,C[col||p.cols[0]]||"#ddd",TF[i],'<text x="50" y="95" text-anchor="middle" font-size="5" fill="#ffffff55" font-family="Barlow Condensed,Impact,sans-serif" letter-spacing="1.5">G-LAB</text>')}</div>`;

/* ===== state ===== */
let cart=ls.g("glab_cart",[]).filter(i=>P.some(p=>p.id==i.id)),W=ls.g("glab_wish",[]),R=ls.g("glab_recent",[]),cur=null;
const MAXP=Math.ceil(Math.max(...P.map(p=>p.price))/10)*10;
const S={f:"all",q:"",max:MAXP,sort:"pop"};
const tot=()=>cart.reduce((s,i)=>{const p=P.find(x=>x.id==i.id);return s+(p?p.price*i.q:0)},0);
const sv=()=>{ls.s("glab_cart",cart);upd()};

/* ===== render ===== */
const badges=p=>`<div class="bgs">${p.tag=="n"?'<span class="tg">New</span>':""}${p.tag=="b"?'<span class="tg b">Best seller</span>':""}${p.old>p.price?'<span class="tg s">Sale</span>':""}</div>`;
const card=p=>`<article class="card"><div class="iw"><a class="img" href="#p-${p.id}" aria-label="${p.name}">${art(p)}</a>${badges(p)}<button class="hb ${W.includes(p.id)?"on":""}" data-w="${p.id}" aria-label="Add to wishlist">${I("heart",18)}</button><button class="qv" data-q="${p.id}">Quick view</button></div><div class="inf"><small>${CN[p.cat]}</small><h3>${p.name}</h3><div class="pr">${F(p.price)}${p.old>p.price?`<s>${F(p.old)}</s>`:""}</div></div></article>`;
const grid=l=>l.length?`<div class="grid">${l.map(card).join("")}</div>`:'<p class="mu" style="padding:30px 0">No products found. Try another filter.</p>';
const NAV=[["Home","top"],["Shop","shop:all"],["Football","shop:fb"],["Fitness","shop:fitness"],["Accessories","shop:accessories"],["About us","about"],["Contact","contact"]];
const CH=[["all","All"],["sale","Sale"],["fb","Football"],...Object.keys(CN).map(k=>[k,CN[k]])];
const mt=(p,f)=>f=="all"||(f=="sale"?p.old>p.price:f=="fb"?["jerseys","gear"].includes(p.cat):p.cat==f);
function rs(){
  $("#chips").innerHTML=CH.map(c=>`<button class="chip ${S.f==c[0]?"on":""}" data-chip="${c[0]}">${c[1]}</button>`).join("");
  let l=P.filter(p=>mt(p,S.f)&&p.price<=S.max&&(p.name+" "+CN[p.cat]).toLowerCase().includes(S.q.toLowerCase()));
  const o={pop:(a,b)=>b.pop-a.pop,new:(a,b)=>(b.tag=="n")-(a.tag=="n")||b.id-a.id,lo:(a,b)=>a.price-b.price,hi:(a,b)=>b.price-a.price}[S.sort];
  l.sort(o);$("#all").innerHTML=grid(l);$("#cnt").textContent=l.length+" products";
  $("#sq").value=S.q;$("#pr").value=S.max;$("#pv").textContent=F(S.max);$("#so").value=S.sort;
}
function rv(){const l=R.map(id=>P.find(p=>p.id==id)).filter(Boolean).slice(0,5);$("#rvs").hidden=!l.length;$("#rvg").innerHTML=grid(l)}
function upd(){
  const n=cart.reduce((s,i)=>s+i.q,0);$("#cc").textContent=n;
  $("#bc").innerHTML=I("bag")+`<span class="bd" data-n="${n}">${n}</span>`;
  $("#bw").innerHTML=I("heart")+`<span class="bd" data-n="${W.length}">${W.length}</span>`;
  const l=cart.map(i=>({...i,p:P.find(x=>x.id==i.id)}));
  $("#dl").innerHTML=l.length?l.map(i=>`<div class="ci"><div class="ph">${art(i.p,0,i.color)}</div><div><b>${i.p.name}</b><div class="mu" style="font-size:13px">${[i.size,i.color].filter(Boolean).join(", ")}</div><div class="qt" style="margin-top:6px"><button data-cq="${i.k}" data-d="-1" aria-label="Decrease">−</button><span>${i.q}</span><button data-cq="${i.k}" data-d="1" aria-label="Increase">+</button></div></div><div style="text-align:right"><b>${F(i.p.price*i.q)}</b><br><button class="mu" style="font-size:13px" data-rm="${i.k}">Remove</button></div></div>`).join(""):'<p class="mu" style="padding:40px 0;text-align:center">Your cart is empty. Add something from the shop.</p>';
  $("#sub").textContent=F(tot());$("#co").disabled=!l.length;$("#co").style.opacity=l.length?1:.5;
}
function add(id,size,color,q){const k=[id,size,color].join("|"),i=cart.find(x=>x.k==k);i?i.q+=q:cart.push({k,id,size,color,q});sv();openCart()}
function tw(id){W=W.includes(id)?W.filter(x=>x!=id):[...W,id];ls.s("glab_wish",W);$$(`[data-w="${id}"]`).forEach(b=>b.classList.toggle("on",W.includes(id)));upd()}

/* ===== overlays ===== */
const lock=()=>{document.body.style.overflow=["#mo","#dr","#mm"].some(s=>$(s).classList.contains("open"))?"hidden":""};
function md(h){$("#mb").innerHTML=`<button class="ib x" data-x aria-label="Close">${I("x")}</button>`+h;$("#mo").classList.add("open");$("#mo").scrollTop=0;lock()}
function closeM(){cur=null;$("#mo").classList.remove("open");if(/^#p-/.test(location.hash))location.hash="";lock();rv()}
function closeAll(){["#dr","#mm","#sc"].forEach(s=>$(s).classList.remove("open"));lock()}
function openCart(){closeAll();$("#dr").classList.add("open");$("#sc").classList.add("open");lock()}
function openMenu(){$("#mm").classList.add("open");$("#sc").classList.add("open");lock()}
function go(s){closeAll();closeM();const[a,b]=s.split(":");if(a=="shop"){S.f=b||"all";S.q="";rs()}const el=$("#"+a);el&&el.scrollIntoView({behavior:"smooth"})}

function pm(id,full){
  const p=P.find(x=>x.id==id);if(!p)return;
  cur={p,i:0,col:p.cols[0],sz:"",q:1,full};
  R=[id,...R.filter(x=>x!=id)].slice(0,8);ls.s("glab_recent",R);
  const rel=P.filter(x=>x.cat==p.cat&&x.id!=id).slice(0,4);
  md(`<div class="pg"><div><div class="main" id="mn">${art(p,0,cur.col)}</div>${full?`<div class="th">${[0,1,2].map(i=>`<button data-th="${i}" class="${i?"":"on"}" aria-label="Image ${i+1}">${art(p,i,cur.col)}</button>`).join("")}</div>`:""}</div>
<div><small class="mu">${CN[p.cat]}</small><h2 class="f" style="font-size:36px;line-height:1;margin-top:2px">${p.name}</h2>
<div class="pr" style="font-size:22px;margin:10px 0">${F(p.price)}${p.old>p.price?`<s>${F(p.old)}</s>`:""}</div>
<p class="mu" style="margin-bottom:16px">${p.desc}</p>
${p.sizes.length?`<b>Size</b><div class="opt">${p.sizes.map(s=>`<button class="sz" data-sz="${s}">${s}</button>`).join("")}</div>`:""}
<b>Color: <span id="cn" class="mu" style="font-weight:400">${cur.col}</span></b><div class="opt">${p.cols.map((c,i)=>`<button class="cl ${i?"":"on"}" data-cl="${c}" style="background:${C[c]}" aria-label="${c}"></button>`).join("")}</div>
<div style="display:flex;gap:12px;align-items:center"><div class="qt"><button data-qm aria-label="Decrease">−</button><span id="qn">1</span><button data-qp aria-label="Increase">+</button></div><button class="btn" data-ad style="flex:1">Add to cart</button></div>
<p id="msg" style="color:#ff6b78;margin-top:8px;min-height:22px;font-size:14px"></p>
${full?"":`<a class="btn o" href="#p-${id}" style="display:block">Full details</a>`}</div></div>
${full?`<h3 class="f" style="font-size:28px;margin:28px 0 4px">Customer reviews</h3><p class="mu" style="font-size:13px">Sample reviews. Replace with real customer feedback.</p>${RV.map(r=>`<div class="rv"><b>${r[0]}</b> <span style="color:#ffd23f">${"★".repeat(r[1])}${"☆".repeat(5-r[1])}</span><div class="mu">${r[2]}</div></div>`).join("")}${rel.length?`<h3 class="f" style="font-size:28px;margin:28px 0 12px">You may also like</h3>${grid(rel)}`:""}`:""}`);
}
function im(){$("#mn").innerHTML=art(cur.p,cur.i,cur.col);$$("[data-th]").forEach(b=>b.innerHTML=art(cur.p,+b.dataset.th,cur.col))}
function route(){const m=/^#p-(\d+)$/.exec(location.hash);if(m)pm(+m[1],true);else if(cur&&cur.full)closeM()}

/* Checkout: payment architecture hook. Connect a real gateway here later. */
const PaymentProvider={async createPayment(order){throw new Error("No payment gateway connected yet")}};
const fld=(n,l,t="text",r=1)=>`<label class="fl">${l}${r?" *":""}<input class="fi" name="${n}" type="${t}"></label>`;
function co(){
  closeAll();if(!cart.length)return;const sub=tot(),d=CONFIG.delivery;
  md(`<h2 class="f" style="font-size:36px;margin-bottom:14px">Checkout</h2><div class="pg"><form id="cf" class="fm" novalidate>${fld("name","Full name")}${fld("phone","Phone number","tel")}${fld("email","Email","email")}${fld("city","City")}${fld("address","Delivery address")}<label class="fl">Additional instructions<textarea class="fi" name="notes" rows="3"></textarea></label>
<button class="btn" type="submit">Send order via WhatsApp</button><button class="btn o" type="button" disabled style="opacity:.5;cursor:not-allowed">Pay online: coming soon</button><p id="fmsg" class="mu" style="font-size:13px"></p></form>
<div><h3 class="f" style="font-size:26px;margin-bottom:8px">Order summary</h3>${cart.map(i=>{const p=P.find(x=>x.id==i.id);return`<div class="row"><span>${p.name} <span class="mu">${[i.size,i.color].filter(Boolean).join(", ")} × ${i.q}</span></span><span>${F(p.price*i.q)}</span></div>`}).join("")}<hr style="border:0;border-top:1px solid var(--b);margin:12px 0"><div class="row"><span class="mu">Subtotal</span><span>${F(sub)}</span></div><div class="row"><span class="mu">Delivery</span><span>${F(d)}</span></div><div class="row" style="font-size:20px"><b>Total</b><b>${F(sub+d)}</b></div></div></div>`);
}
function order(f){return{customer:Object.fromEntries(new FormData(f)),items:cart.map(i=>{const p=P.find(x=>x.id==i.id);return{id:i.id,name:p.name,size:i.size,color:i.color,qty:i.q,price:p.price}}),subtotal:tot(),delivery:CONFIG.delivery,total:tot()+CONFIG.delivery,currency:"GEL"}}

/* ===== events ===== */
document.addEventListener("click",e=>{
  const t=e.target,c=s=>t.closest(s);let el;
  if(el=c("[data-w]")){e.preventDefault();tw(+el.dataset.w)}
  else if(el=c("[data-q]"))pm(+el.dataset.q,false);
  else if(el=c("[data-go]")){e.preventDefault();go(el.dataset.go)}
  else if(el=c("[data-chip]")){S.f=el.dataset.chip;rs()}
  else if(el=c("[data-cq]")){const i=cart.find(x=>x.k==el.dataset.cq);i.q=Math.max(1,i.q+ +el.dataset.d);sv()}
  else if(el=c("[data-rm]")){cart=cart.filter(x=>x.k!=el.dataset.rm);sv()}
  else if(c("[data-cart]"))openCart();
  else if(c("[data-menu]"))openMenu();
  else if(c("[data-x2]")||c("#sc"))closeAll();
  else if(c("[data-x]")||t.id=="mo")closeM();
  else if(c("[data-co]"))co();
  else if(c("[data-search]"))md('<input class="fi" id="si" placeholder="Search products" aria-label="Search products" style="font-size:18px;margin:6px 40px 16px 0;width:calc(100% - 44px)"><div id="sres"></div>'),$("#si").focus();
  else if(c("[data-wl]"))md('<h2 class="f" style="font-size:36px;margin-bottom:14px">Wishlist</h2>'+(W.length?grid(W.map(id=>P.find(p=>p.id==id)).filter(Boolean)):'<p class="mu">Your wishlist is empty. Tap the heart on any product to save it.</p>'));
  else if(el=c("[data-pol]")){e.preventDefault();md(`<h2 class="f" style="font-size:36px;margin-bottom:10px">${el.dataset.pol}</h2><p class="mu">This policy has not been published yet. G-LAB will add the official text here.</p>`)}
  else if(cur&&(el=c(".sz"))){cur.sz=el.dataset.sz;$$(".sz").forEach(b=>b.classList.toggle("on",b==el));$("#msg").textContent=""}
  else if(cur&&(el=c(".cl"))){cur.col=el.dataset.cl;$$(".cl").forEach(b=>b.classList.toggle("on",b==el));$("#cn").textContent=cur.col;im()}
  else if(cur&&(el=c("[data-th]"))){cur.i=+el.dataset.th;$$("[data-th]").forEach(b=>b.classList.toggle("on",b==el));im()}
  else if(cur&&c("[data-qm]")){cur.q=Math.max(1,cur.q-1);$("#qn").textContent=cur.q}
  else if(cur&&c("[data-qp]")){cur.q=Math.min(20,cur.q+1);$("#qn").textContent=cur.q}
  else if(cur&&c("[data-ad]")){if(cur.p.sizes.length&&!cur.sz){$("#msg").textContent="Select a size to continue.";return}const p=cur;closeM();add(p.p.id,p.sz,p.col,p.q)}
});
document.addEventListener("input",e=>{
  const t=e.target;
  if(t.id=="si"){const q=t.value.trim().toLowerCase();$("#sres").innerHTML=q?grid(P.filter(p=>(p.name+" "+CN[p.cat]).toLowerCase().includes(q)).slice(0,10)):""}
  if(t.id=="sq"){S.q=t.value;rs();$("#sq").focus()}
  if(t.id=="pr"){S.max=+t.value;rs()}
  if(t.id=="so"){S.sort=t.value;rs()}
});
document.addEventListener("submit",e=>{
  e.preventDefault();const f=e.target;
  if(f.id=="nf"){const ok=/^\S+@\S+\.\S+$/.test(f.e.value);$("#nm").textContent=ok?"Thanks for subscribing. (Demo: not yet connected to a mailing service.)":"Enter a valid email address.";if(ok)f.reset()}
  if(f.id=="cf"){
    let ok=true;["name","phone","email","city","address"].forEach(n=>{const i=f[n],v=i.value.trim(),g=n=="email"?/^\S+@\S+\.\S+$/.test(v):n=="phone"?v.replace(/\D/g,"").length>=7:v.length>1;i.classList.toggle("bad",!g);if(!g)ok=false});
    if(!ok){$("#fmsg").textContent="Please complete the highlighted fields.";return}
    const o=order(f),L=["New G-LAB order","",...o.items.map(i=>`${i.qty} × ${i.name} ${[i.size,i.color].filter(Boolean).join(" ")} (${i.price * i.qty} GEL)`),"",`Subtotal: ${o.subtotal} GEL`,`Delivery: ${o.delivery} GEL`,`Total: ${o.total} GEL`,"",`${o.customer.name}, ${o.customer.phone}, ${o.customer.email}`,`${o.customer.city}, ${o.customer.address}`,o.customer.notes?`Notes: ${o.customer.notes}`:""];
    window.open("https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(L.join("\n")),"_blank","noopener");
    $("#fmsg").textContent="WhatsApp opened with your order details. No payment has been taken.";
  }
});
document.addEventListener("keydown",e=>{if(e.key=="Escape"){closeM();closeAll()}});
addEventListener("hashchange",route);

/* ===== init ===== */
$("#bm").innerHTML=I("menu");$("#bs").innerHTML=I("search");$("#dx").innerHTML=I("x");$("#mx").innerHTML=I("x");
$("#lk").innerHTML=NAV.map(n=>`<a href="#" data-go="${n[1]}">${n[0]}</a>`).join("");
$("#ml").innerHTML=NAV.map(n=>`<a href="#" data-go="${n[1]}">${n[0]}</a>`).join("");
$("#ha").innerHTML=ico("j","#0b0b0c")+ico("b","#0b0b0c");
$("#cats").innerHTML=Object.keys(CN).map(k=>`<a class="ct" href="#shop" data-go="shop:${k}"><div class="ph">${art({cat:k,kind:CK[k],cols:["White"]})}</div><span>${CN[k]}</span></a>`).join("");
$("#new").innerHTML=grid(P.filter(p=>p.tag=="n").slice(0,5));
$("#best").innerHTML=grid(P.filter(p=>p.tag=="b").slice(0,5));
$("#pr").max=MAXP;
$("#ig").innerHTML=[1,8,18,11,3,20].map((id,k)=>{const p=P.find(x=>x.id==id);return`<a href="${CONFIG.instagram}" target="_blank" rel="noopener" aria-label="G-LAB on Instagram">${art(p,k%3)}<span>${I("ig",28)}</span></a>`}).join("");
["#igl","#igb"].forEach(s=>$(s).href=CONFIG.instagram);
$("#fig").href=CONFIG.instagram;$("#fig").innerHTML=I("ig",18)+" @glab.ge";
$("#wa").href="https://wa.me/"+CONFIG.whatsapp;$("#wa").innerHTML=I("wa",26);
$("#fs").innerHTML=[["All products","shop:all"],["Football jerseys","shop:jerseys"],["Fitness & gym","shop:fitness"],["Accessories","shop:accessories"]].map(n=>`<li><a href="#" data-go="${n[1]}">${n[0]}</a></li>`).join("");
const ct=CONFIG.contact;$("#fc").innerHTML=[ct.phone,ct.email,ct.address].filter(Boolean).map(x=>`<li>${x}</li>`).join("")+(ct.phone||ct.email?"":"<li>Phone and email coming soon.</li>")+`<li><a href="${ct.map}" target="_blank" rel="noopener">Find us on Google Maps</a></li>`;
const AN=["New season arrivals are in","Follow @glab.ge on Instagram","Order by WhatsApp"];let ai=0;
const an=()=>$("#an").textContent=AN[ai++%AN.length];an();setInterval(an,4000);
rs();rv();upd();route();
