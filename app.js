"use strict";
const translations={
de:{searchNav:"Produktsuche",headline:"Entdecke Produkte.\nÜberall.",intro:"Suche nach einem Produkt und finde passende Händler in Japan, Deutschland oder den USA.",searchLabel:"Produkt suchen",placeholder:"Produktname, Marke …",search:"Suchen",chooseMarket:"Suchmarkt",japan:"Japan",germany:"Deutschland",usa:"USA",try:"Was möchtest du finden?",trySub:"Probiere eine Beispielsuche aus.",drink:"Grüner Tee",electronics:"Kopfhörer",fashion:"Geldbörse",beauty:"Handcreme",resultsLabel:"PRODUKTSUCHE",newSearch:"Neue Suche",resultDesc:"Händler und Suchdienste für den Markt",open:"Suchen",retailer:"Online-Händler",compare:"Preisvergleich",searchEngine:"Shopping-Suche",marketplace:"Marktplatz",noteTitle:"Direkt beim Händler prüfen",note:"Die Links öffnen eine Produktsuche beim jeweiligen Händler. Preise, Verfügbarkeit und exakte Übereinstimmung werden dort geprüft."},
en:{searchNav:"Product search",headline:"Discover products.\nAnywhere.",intro:"Search for a product and find relevant retailers in Japan, Germany or the United States.",searchLabel:"Search products",placeholder:"Product name, brand …",search:"Search",chooseMarket:"Search market",japan:"Japan",germany:"Germany",usa:"USA",try:"What are you looking for?",trySub:"Try an example search.",drink:"Green tea",electronics:"Headphones",fashion:"Wallet",beauty:"Hand cream",resultsLabel:"PRODUCT SEARCH",newSearch:"New search",resultDesc:"Retailers and search services for",open:"Search",retailer:"Online retailer",compare:"Price comparison",searchEngine:"Shopping search",marketplace:"Marketplace",noteTitle:"Check directly with the retailer",note:"Links open a product search at each retailer. Check prices, availability and exact product matches there."},
ja:{searchNav:"商品検索",headline:"気になる商品を、\n世界中から。",intro:"商品名を入力して、日本・ドイツ・アメリカのショップで検索できます。",searchLabel:"商品を検索",placeholder:"商品名・ブランド名など",search:"検索",chooseMarket:"検索対象国",japan:"日本",germany:"ドイツ",usa:"アメリカ",try:"何をお探しですか？",trySub:"検索例を試してみましょう。",drink:"緑茶",electronics:"ヘッドホン",fashion:"財布",beauty:"ハンドクリーム",resultsLabel:"商品検索",newSearch:"新しく検索",resultDesc:"検索対象",open:"検索する",retailer:"オンラインショップ",compare:"価格比較",searchEngine:"ショッピング検索",marketplace:"マーケットプレイス",noteTitle:"詳細は販売サイトでご確認ください",note:"各リンクは販売サイトの商品検索を開きます。価格・在庫および商品が一致するかは、販売サイトでご確認ください。"}
};
const shopText={
de:{catalogNav:"Entdecken",catalogTitle:"Entdecke Produkte",catalogSub:"Inspiration für deine nächste Produktsuche. Beispielbilder.",all:"Alle",tech:"Technik",food:"Lebensmittel & Getränke",fashionCat:"Mode",beautyCat:"Beauty",discover:"Händler finden"},
en:{catalogNav:"Discover",catalogTitle:"Discover products",catalogSub:"Inspiration for your next product search. Illustrative images.",all:"All",tech:"Tech",food:"Food & drinks",fashionCat:"Fashion",beautyCat:"Beauty",discover:"Find retailers"},
ja:{catalogNav:"商品を探す",catalogTitle:"商品を見つける",catalogSub:"気になる商品を探してみましょう。画像はイメージです。",all:"すべて",tech:"電子機器",food:"食品・飲料",fashionCat:"ファッション",beautyCat:"美容",discover:"ショップを探す"}
};
for(const l of Object.keys(shopText))Object.assign(translations[l],shopText[l]);
const catalog=[
{category:"tech",image:"headphones",name:{de:"Kabellose Kopfhörer",en:"Wireless headphones",ja:"ワイヤレスヘッドホン"},query:"Sony WH-1000XM5 wireless headphones"},
{category:"food",image:"tea",name:{de:"Japanischer grüner Tee",en:"Japanese green tea",ja:"お〜いお茶 緑茶"},query:"伊藤園 おーいお茶 緑茶"},
{category:"fashion",image:"wallet",name:{de:"Leder-Geldbörse",en:"Leather wallet",ja:"レザー財布"},query:"black leather wallet"},
{category:"beauty",image:"cream",name:{de:"Feuchtigkeitspflegende Handcreme",en:"Moisturizing hand cream",ja:"保湿ハンドクリーム"},query:"hand cream moisturizing"},
{category:"tech",image:"powerbank",name:{de:"USB-C Powerbank",en:"USB-C power bank",ja:"USB-C モバイルバッテリー"},query:"USB-C power bank"},
{category:"food",image:"bottle",name:{de:"Japanischer Schwarztee",en:"Japanese black tea",ja:"紅茶"},query:"Japanese black tea bottle"},
{category:"fashion",image:"sneakers",name:{de:"Alltags-Sneaker",en:"Everyday sneakers",ja:"スニーカー"},query:"everyday sneakers gray"},
{category:"beauty",image:"skincare",name:{de:"Feuchtigkeitspflege",en:"Face moisturizer",ja:"保湿クリーム"},query:"facial moisturizer skincare"}
];
let selectedCategory="all";
function renderCatalog(){
 const grid=$("product-grid");
 if(!grid)return;
 grid.replaceChildren();
 for(const product of catalog.filter(v=>selectedCategory==="all"||v.category===selectedCategory)){
  const card=document.createElement("article");card.className="product-card";
  const photo=document.createElement("button");photo.type="button";photo.className="product-photo";photo.setAttribute("aria-label",product.name[lang]+": "+t("discover"));
  const img=document.createElement("img");img.src="assets/"+product.image+".jpg";img.alt="";img.loading="lazy";img.width=400;img.height=400;photo.append(img);photo.addEventListener("click",()=>search(product.query,true,{name:product.name[lang],example:product.image,offers:[],ref:{}}));
  const category=document.createElement("p");category.className="product-category";category.textContent=t(({tech:"tech",food:"food",fashion:"fashionCat",beauty:"beautyCat"})[product.category]);
  const title=document.createElement("h3");title.className="product-title";title.textContent=product.name[lang];
  const btn=document.createElement("button");btn.type="button";btn.className="product-cta";btn.textContent=t("discover");btn.addEventListener("click",()=>search(product.query,true,{name:product.name[lang],example:product.image,offers:[],ref:{}}));card.append(photo,category,title,btn);grid.append(card);
 }
}
// Never insert fake affiliate tracking IDs. Add approved program IDs when available.
const affiliate={JP:{},DE:{},US:{}};
const markets={
JP:[{name:"Amazon Japan",mark:"a",brand:"amazon",type:"retailer",url:q=>"https://www.amazon.co.jp/s?k="+q},{name:"楽天市場",mark:"R",brand:"rakuten",type:"marketplace",url:q=>"https://search.rakuten.co.jp/search/mall/"+q+"/"},{name:"Yahoo! ショッピング",mark:"Y!",brand:"yahoo",type:"marketplace",url:q=>"https://shopping.yahoo.co.jp/search?p="+q},{name:"Google Shopping",mark:"G",brand:"google",type:"searchEngine",url:q=>"https://www.google.com/search?tbm=shop&gl=jp&hl=ja&q="+q}],
DE:[{name:"Amazon Deutschland",mark:"a",brand:"amazon",type:"retailer",url:q=>"https://www.amazon.de/s?k="+q},{name:"idealo",mark:"i",brand:"idealo",type:"compare",url:q=>"https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q="+q},{name:"eBay Deutschland",mark:"e",brand:"ebay",type:"marketplace",url:q=>"https://www.ebay.de/sch/i.html?_nkw="+q},{name:"Google Shopping",mark:"G",brand:"google",type:"searchEngine",url:q=>"https://www.google.com/search?tbm=shop&gl=de&hl=de&q="+q}],
US:[{name:"Amazon US",mark:"a",brand:"amazon",type:"retailer",url:q=>"https://www.amazon.com/s?k="+q},{name:"Walmart",mark:"W",brand:"walmart",type:"retailer",url:q=>"https://www.walmart.com/search?q="+q},{name:"eBay US",mark:"e",brand:"ebay",type:"marketplace",url:q=>"https://www.ebay.com/sch/i.html?_nkw="+q},{name:"Google Shopping",mark:"G",brand:"google",type:"searchEngine",url:q=>"https://www.google.com/search?tbm=shop&gl=us&hl=en&q="+q}]
};
const $=id=>document.getElementById(id);
const p=new URLSearchParams(location.search);
const clean=v=>String(v||"").trim().replace(/\s+/g," ").slice(0,180);
const pref=(key,fallback)=>{try{return localStorage.getItem(key)||fallback}catch(e){return fallback}};
function persist(key,value){try{localStorage.setItem(key,value)}catch(e){}}
let lang=Object.hasOwn(translations,p.get("lang"))?p.get("lang"):pref("nexora.shopping.lang","de");
if(!Object.hasOwn(translations,lang))lang="de";
const country=(p.get("market")||p.get("country")||pref("nexora.shopping.market","JP")).toUpperCase();
let market=Object.hasOwn(markets,country)?country:"JP";
let activeQuery="";
// Product details, supplied by the scanner. Treat all URL content as untrusted.
const detailWords={
 de:{noPhoto:"Kein Produktbild verfügbar",imageSearch:"Produktbilder suchen",viewOffers:"Kaufmöglichkeiten ansehen",notSeller:"Der Kauf erfolgt beim jeweiligen Händler.",offersTitle:"Kaufmöglichkeiten",candidateTitle:"Gefundene Händlerkandidaten",candidateNote:"Angaben aus dem Scan, nicht live geprüft. Bitte exakte Variante, Preis und Versand beim Händler prüfen.",retailerSearch:"Bei Händlern suchen",brandLabel:"Marke",quantityLabel:"Inhalt / Modell",categoryLabel:"Kategorie",barcodeLabel:"Barcode",scanStatus:"Aus der NEXORA-Bilderkennung · bitte Produkt prüfen",barcodeStatus:"Barcode im Katalog gefunden · bitte Produkt prüfen",searchStatus:"Produktsuche",imageLabel:"Referenzbild · möglicher Treffer",catalogImage:"Katalogbild · Barcode-Treffer",exampleImage:"Beispielbild",referenceLabel:"Referenzprodukt",goShop:"Zum Anbieter",unknownPrice:"Preis beim Händler",open:"Zum Händler"},
 en:{noPhoto:"Product image unavailable",imageSearch:"Search product images",viewOffers:"View shopping options",notSeller:"Purchases are made on the retailer's website.",offersTitle:"Shopping options",candidateTitle:"Retailer matches from scan",candidateNote:"Scan results, not verified live. Confirm the exact variant, price and shipping with the retailer.",retailerSearch:"Search retailers",brandLabel:"Brand",quantityLabel:"Size / model",categoryLabel:"Category",barcodeLabel:"Barcode",scanStatus:"From NEXORA image recognition · check the product",barcodeStatus:"Barcode found in catalog · check the product",searchStatus:"Product search",imageLabel:"Reference image · possible match",catalogImage:"Catalog image · barcode match",exampleImage:"Illustrative image",referenceLabel:"Reference product",goShop:"View listing",unknownPrice:"Check retailer price",open:"Go to retailer"},
 ja:{noPhoto:"商品画像がありません",imageSearch:"商品画像を検索",viewOffers:"購入先を見る",notSeller:"購入は各販売サイトで行います。",offersTitle:"購入先を探す",candidateTitle:"スキャン時の販売候補",candidateNote:"スキャン時の情報であり、最新の確認はしていません。商品・価格・送料は販売サイトでご確認ください。",retailerSearch:"販売サイトで検索",brandLabel:"ブランド",quantityLabel:"容量・型番",categoryLabel:"カテゴリー",barcodeLabel:"バーコード",scanStatus:"NEXORAの画像認識結果・商品をご確認ください",barcodeStatus:"バーコードのカタログ一致・商品をご確認ください",searchStatus:"商品検索",imageLabel:"参考画像・候補",catalogImage:"カタログ画像・バーコード一致",exampleImage:"イメージ画像",referenceLabel:"参考商品",goShop:"販売ページへ",unknownPrice:"販売サイトで価格を確認",open:"ショップへ"}
};
for(const l of Object.keys(detailWords))Object.assign(translations[l],detailWords[l]);
let detail=null;
const bounded=(v,n=180)=>typeof v==="string"?v.trim().replace(/\s+/g," ").slice(0,n):"";
function publicLink(v,kind){
 if(typeof v!=="string"||v.length>1500)return null;
 try{
  let u=new URL(v);if(u.protocol!=="https:"||u.username||u.password||u.port||/api[_-]?key|access[_-]?token|signature=/i.test(u.search))return null;
  const h=u.hostname.toLowerCase(),domain=(root)=>h===root||h.endsWith("."+root);
  if(kind==="image"){if(!["openfoodfacts.org","openbeautyfacts.org","openproductsfacts.org","rakuten.co.jp","r10s.jp","gstatic.com","googleusercontent.com"].some(domain))return null}
  else if(!["amazon.co.jp","amazon.de","amazon.com","rakuten.co.jp","yahoo.co.jp","walmart.com","ebay.de","ebay.com","idealo.de","google.com","google.co.jp","google.de","yodobashi.com","biccamera.com","lohaco.yahoo.co.jp","aupaymarket.com","qoo10.jp"].some(domain))return null;
  return u.href;
 }catch(e){return null}
}
function readScan(){
 let raw={};try{if(location.hash.startsWith("#scan=")&&location.hash.length<20000)raw=JSON.parse(decodeURIComponent(location.hash.slice(6)))}catch(e){}
 const ref=raw&&typeof raw.ref==="object"&&raw.ref?raw.ref:{};
 const items=Array.isArray(raw?.offers)?raw.offers.slice(0,5):[];
 const offers=items.map(x=>x&&typeof x==="object"?{name:bounded(x.name,150),shop:bounded(x.shop,90),price:bounded(x.price,50),url:publicLink(x.url,"listing")}:null).filter(x=>x?.url&&x?.name);
 return {name:bounded(p.get("name")||p.get("product")||p.get("q")),brand:bounded(p.get("brand"),70),quantity:bounded(p.get("quantity"),45),category:bounded(p.get("category"),70),description:bounded(raw?.description,220),code:/^\d{8,14}$/.test(p.get("code")||"")?p.get("code"):"",scan:p.get("from")==="scanner",ref:{name:bounded(ref.name,150),image:publicLink(ref.image,"image"),source:bounded(ref.source,90),match:ref.match==="barcode"?"barcode":"candidate"},offers,offerMarket:["JP","DE","US"].includes(raw?.market)?raw.market:null};
}
function showDetail(){
 const d=detail||{name:activeQuery,offers:[],ref:{},scan:false};
 document.body.classList.add("detail-mode");
 $("result-title").textContent=d.name||activeQuery;
 $("detail-status").textContent=t(d.scan?(d.ref?.match==="barcode"?"barcodeStatus":"scanStatus"):"searchStatus");
 const img=$("detail-img"),empty=$("no-photo"),caption=$("photo-caption");
 img.hidden=true;empty.hidden=false;caption.hidden=true;img.removeAttribute("src");$("detail-photo").classList.add("no-image");$("image-search").href="https://www.google.com/search?tbm=isch&q="+encodeURIComponent(activeQuery);
 const image=d.ref?.image||(d.example?"assets/"+d.example+".jpg":null);
 if(image){
  img.alt=d.ref?.name||d.name;img.referrerPolicy="no-referrer";
  img.onload=()=>{img.hidden=false;empty.hidden=true;caption.hidden=false;$("detail-photo").classList.remove("no-image")};
  img.onerror=()=>{img.hidden=true;empty.hidden=false;caption.hidden=true;$("detail-photo").classList.add("no-image")};
  caption.textContent=t(d.example?"exampleImage":d.ref.match==="barcode"?"catalogImage":"imageLabel")+(d.ref?.source?" · "+d.ref.source:"");
  img.src=image;
 }
 const desc=$("detail-description");desc.textContent=d.description||"";desc.hidden=!d.description;
 const specs=$("detail-specs");specs.replaceChildren();
 for(const [key,val] of [["brandLabel",d.brand],["quantityLabel",d.quantity],["categoryLabel",d.category],["barcodeLabel",d.code]])if(val){let dt=document.createElement("dt"),dd=document.createElement("dd");dt.textContent=t(key);dd.textContent=val;specs.append(dt,dd)}
 specs.hidden=!specs.children.length;
 const ref=$("detail-reference");ref.textContent=d.ref?.name?t("referenceLabel")+": "+d.ref.name:"";ref.hidden=!d.ref?.name||d.ref.name===d.name;
 const listing=$("candidate-list");listing.replaceChildren();
 if(d.offerMarket===market)for(const entry of d.offers||[]){
  const article=document.createElement("article");article.className="candidate-card";
  const info=document.createElement("div"),h=document.createElement("h4"),line=document.createElement("p"),price=document.createElement("span"),btn=document.createElement("a");
  h.textContent=entry.name;line.textContent=(entry.shop?entry.shop+" · ":"")+new URL(entry.url).hostname;info.append(h,line);
  price.className="candidate-price";price.textContent=entry.price||t("unknownPrice");
  btn.className="merchant-button";btn.href=affiliateListing(entry.url,market);btn.target="_blank";btn.rel="noopener noreferrer sponsored";btn.textContent=t("goShop");
  article.append(info,price,btn);listing.append(article);
 }
 $("candidate-section").hidden=!listing.children.length;
}
function affiliateListing(href,country){
 const u=new URL(href),hosts={JP:"amazon.co.jp",DE:"amazon.de",US:"amazon.com"},tag=affiliate[country]?.amazon;
 if(tag&&(u.hostname===hosts[country]||u.hostname==="www."+hosts[country]))u.searchParams.set("tag",tag);
 return u.href;
}

const t=key=>translations[lang][key]||key;
const countryName=()=>t({JP:"japan",DE:"germany",US:"usa"}[market]);
function syncURL(){
 const params=new URLSearchParams();
 if(activeQuery){params.set("q",activeQuery);if(detail){for(const key of ["name","brand","quantity","category","code"])if(detail[key])params.set(key,detail[key]);if(detail.scan)params.set("from","scanner")}}
 params.set("market",market);params.set("lang",lang);
 history.replaceState(null,"",location.pathname+"?"+params.toString()+(detail?.scan&&location.hash.startsWith("#scan=")?location.hash:""));
}
function translate(){
 document.documentElement.lang=lang;
 document.querySelectorAll("[data-t]").forEach(el=>{el.textContent=t(el.dataset.t)});
 $("query").placeholder=t("placeholder");$("language").value=lang;
 renderCatalog();
 if(activeQuery)render(false);
}
function buildMerchantUrl(shop,query,country){
 let href=shop.url(encodeURIComponent(query));
 const approved=affiliate[country]?.[shop.brand];
 if(approved&&shop.brand==="amazon"){let url=new URL(href);url.searchParams.set("tag",approved);href=url.href}
 return href;
}
function render(scroll=true){
 showDetail();
 $("result-description").textContent=t("resultDesc")+" · "+countryName();
 const list=$("merchant-list");list.replaceChildren();
 for(const shop of markets[market]){
   const card=document.createElement("article");card.className="merchant";
   const icon=document.createElement("div");icon.className="merchant-mark";icon.dataset.brand=shop.brand;icon.textContent=shop.mark;icon.setAttribute("aria-hidden","true");
   const content=document.createElement("div");content.className="merchant-info";
   const h=document.createElement("h3");h.textContent=shop.name;
   const desc=document.createElement("p");desc.textContent=t(shop.type);content.append(h,desc);
   const a=document.createElement("a"); a.className="merchant-button"; a.href=buildMerchantUrl(shop,activeQuery,market);a.target="_blank";a.rel="noopener noreferrer";a.textContent=t("open");a.setAttribute("aria-label",shop.name+": "+t("open"));
   card.append(icon,content,a);list.append(card);
 }
 $("results").hidden=false; $("catalog").hidden=true;
 if(scroll)requestAnimationFrame(()=>$("results").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"}));
}
function search(value,scroll=true,d=null){const q=clean(value);if(!q)return;detail=d; $("query").value=q;activeQuery=q;syncURL();render(scroll)}
$("search-form").addEventListener("submit",e=>{e.preventDefault();search($("query").value)});
$("language").addEventListener("change",e=>{lang=e.target.value;persist("nexora.shopping.lang",lang);translate();syncURL()});
document.querySelectorAll('input[name="market"]').forEach(el=>{el.checked=el.value===market;el.addEventListener("change",()=>{market=el.value;persist("nexora.shopping.market",market);syncURL();if(activeQuery)render(false)})});
document.querySelectorAll("[data-category]").forEach(el=>el.addEventListener("click",()=>{selectedCategory=el.dataset.category;document.querySelectorAll("[data-category]").forEach(b=>{b.classList.toggle("active",b===el);b.setAttribute("aria-pressed",String(b===el))});renderCatalog()}));
function clearSearch(focus=true){activeQuery="";detail=null;document.body.classList.remove("detail-mode");$("query").value="";$("results").hidden=true;$("catalog").hidden=false;syncURL();if(focus)$("query").focus()}
$("clear").addEventListener("click",()=>clearSearch());
document.querySelector('a[href="#catalog"]').addEventListener("click",()=>clearSearch(false));
translate();
const initial=readScan();
if(initial.name){let q=clean(p.get("q"))||initial.name;if(initial.brand&&!q.toLowerCase().includes(initial.brand.toLowerCase()))q=initial.brand+" "+q;if(initial.quantity&&!q.toLowerCase().replace(/\s/g,"").includes(initial.quantity.toLowerCase().replace(/\s/g,"")))q+=" "+initial.quantity;search(q,false,initial)}
document.querySelector(".detail-cta").addEventListener("click",e=>{e.preventDefault();$("offers").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});


document.querySelector('a[href="#search"]').addEventListener("click",e=>{if(detail?.scan){e.preventDefault();$("query").focus();$("search").scrollIntoView({block:"start"})}});
