"use strict";

(() => {

 const APPS = {
  battle: {
   name: "⚔️ Sales Battle",
   url: "https://akaruiz18.github.io/sales-battle/"
  },
  board: {
   name: "📊 Sales Board",
   url: "https://akaruiz18.github.io/sales-board/"
  },
  taches: {
   name: "✅ Sales Tâches",
   url: "https://akaruiz18.github.io/sales-taches/"
  },
  organisation: {
   name: "🏪 Shop Organisation",
   url: "https://akaruiz18.github.io/shop-organisation/"
  }
 };

 const SHOPS = [
  {id:1,name:"Charleroi Rive Gauche"},
  {id:2,name:"Namur"},
  {id:3,name:"Châtelineau"},
  {id:4,name:"Louvain-la-Neuve"},
  {id:5,name:"Marche-en-Famenne"},
  {id:6,name:"Bastogne"},
  {id:7,name:"Flying"},
  {id:8,name:"Corbais"},
  {id:9,name:"Arlon"},
  {id:10,name:"BelleFleur"},
  {id:11,name:"Wavre"},
  {id:12,name:"Dinant"}
 ];

 function normalize(value) {
  return String(value || "")
   .normalize("NFD")
   .replace(/[\u0300-\u036f]/g,"")
   .toLowerCase()
   .replace(/[^a-z0-9]/g,"");
 }

 function currentApp() {
  const path=location.pathname.toLowerCase();

  if(path.includes("/sales-battle/")) return "battle";
  if(path.includes("/sales-board/")) return "board";
  if(path.includes("/sales-taches/")) return "taches";
  if(path.includes("/shop-organisation/")) return "organisation";

  return null;
 }

 function currentShop(app) {

  const params=new URLSearchParams(location.search);

  if(app==="battle") {
   const name=params.get("shop");

   return SHOPS.find(s=>
    normalize(s.name)===normalize(name)
   );
  }

  if(app==="board" || app==="taches") {
   const id=app==="taches" &&
    location.pathname.includes("taches-charleroi")
    ?1:Number(params.get("shop"));

   return SHOPS.find(s=>s.id===id);
  }

  if(app==="organisation") {
   const name=sessionStorage.getItem("so_shop_name");

   return SHOPS.find(s=>
    normalize(s.name)===normalize(name)
   );
  }

  return null;
 }

 function destination(app,shop) {

  if(app==="battle") {
   return APPS.battle.url+
    "battle-w2.html?shop="+
    encodeURIComponent(
     shop.name==="Châtelineau"
      ?"Chatelineau"
      :shop.name
    );
  }

  if(app==="board") {
   return APPS.board.url+
    "board-w2.html?shop="+shop.id;
  }

  if(app==="taches") {
   return APPS.taches.url+
    (shop.id===1
     ?"taches-charleroi.html"
     :"taches-w2.html?shop="+shop.id);
  }

  if(app==="organisation") {
   return APPS.organisation.url+
    "index.html?district=Wallonie%202&shop="+
    encodeURIComponent(shop.name);
  }

  return "#";
 }

 function init() {

  const app=currentApp();
  if(!app)return;

  const shop=currentShop(app);
  if(!shop)return;

  const navigation=document.createElement("nav");
  navigation.className="salesbox-quick-nav";
  navigation.setAttribute(
   "aria-label",
   "Navigation entre les applications Sales Box"
  );

  const style=document.createElement("style");

  style.textContent=`
   .salesbox-quick-nav {
    display:flex;
    justify-content:center;
    align-items:center;
    gap:9px;
    flex-wrap:wrap;
    margin:12px auto;
   }

   .salesbox-quick-nav a {
    display:inline-flex;
    align-items:center;
    justify-content:center;
    padding:11px 14px;
    border-radius:11px;
    background:#e4f0ff;
    border:1px solid #bfd7f5;
    color:#234e89;
    text-decoration:none;
    font:700 13px Arial,sans-serif;
    transition:background .2s,transform .2s;
   }

   .salesbox-quick-nav a:hover {
    background:#d1e5ff;
    transform:translateY(-2px);
   }

   .salesbox-quick-nav a:focus-visible {
    outline:3px solid #8155d8;
    outline-offset:3px;
   }

   @media(max-width:600px) {
    .salesbox-quick-nav a {
     flex:1 1 135px;
     font-size:12px;
     padding:10px;
    }
   }
  `;

  document.head.appendChild(style);

  Object.entries(APPS).forEach(([key,value])=>{

   if(key===app)return;

   const link=document.createElement("a");

   link.textContent=value.name;
   link.href=destination(key,shop);

   navigation.appendChild(link);

  });

  const target=
   document.querySelector(".bottom-actions") ||
   document.querySelector(".navigation") ||
   document.querySelector(".shop-navigation") ||
   document.querySelector(".actions");

  if(target) {
   target.insertAdjacentElement("afterend",navigation);
  }

 }

 if(document.readyState==="loading") {
  document.addEventListener("DOMContentLoaded",init);
 }else{
  init();
 }

})();
