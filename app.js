(function(){
var C=window.SOKONI_CONFIG||{};
var LIVE=!!(C.SUPABASE_URL&&C.SUPABASE_ANON_KEY&&String(C.SUPABASE_URL).indexOf("PASTE")<0&&String(C.SUPABASE_ANON_KEY).indexOf("PASTE")<0);
var BASE=LIVE?String(C.SUPABASE_URL).replace(/\/+$/,""):"";

var I18N={
 sw:{post:"Weka tangazo",search:"Tafuta kitu… mf. iPhone, kitanda",all:"Zote",allr:"Mikoa yote",newest:"Mpya kwanza",lo:"Bei ya chini",hi:"Bei ya juu",
  demo:"Hii ni toleo la majaribio. Tangazo lenye alama ya \"mfano\" ni la kuonyesha tu.",local:"Toleo la majaribio: matangazo yako yanabaki kwenye simu hii tu.",
  count:"matangazo",none:"Hakuna tangazo linalolingana. Jaribu neno au mkoa mwingine.",first:"Hakuna matangazo bado. Kuwa wa kwanza kuweka tangazo!",
  loadErr:"Imeshindikana kupakia matangazo. Angalia mtandao wako kisha fungua tena.",
  sample:"mfano",wa:"Wasiliana WhatsApp",copy:"Nakili namba",copied:"Namba imenakiliwa",close:"Funga",seller:"Muuzaji",desc:"Maelezo",report:"Ripoti tangazo",
  title:"Kichwa cha tangazo",cat:"Aina",price:"Bei (TSh)",reg:"Mkoa",phone:"Namba ya simu",d:"Maelezo (hiari)",photo:"Picha (hiari)",publish:"Chapisha",sending:"Inatuma…",
  eTitle:"Andika kichwa (angalau herufi 4).",ePrice:"Weka bei kwa namba.",ePhone:"Weka namba sahihi, mf. 0712 345 678.",eCat:"Chagua aina.",eReg:"Chagua mkoa.",ePhoto:"Picha haikufunguka. Jaribu picha nyingine au ndogo zaidi.",
  done:"Tangazo limechapishwa",fail:"Imeshindikana kuchapisha. Jaribu tena.",del:"Futa tangazo",deleted:"Tangazo limefutwa",delFail:"Imeshindikana kufuta. Jaribu tena.",
  limit:"Umefikia kikomo cha matangazo 10 kwa siku. Jaribu kesho.",
  msg:"Habari, naomba kuuliza kuhusu tangazo lako kwenye Sokoni: ",rmsg:"Naripoti tangazo hili kwenye Sokoni: ",
  login:"Ingia",signup:"Jisajili",logout:"Toka",email:"Barua pepe",pass:"Nenosiri (angalau herufi 6)",
  needLogin:"Ingia au jisajili ili uweke tangazo.",haveAcc:"Una akaunti? Ingia",noAcc:"Huna akaunti? Jisajili",
  eEmail:"Weka barua pepe sahihi.",ePass:"Nenosiri liwe na angalau herufi 6.",
  eCred:"Barua pepe au nenosiri si sahihi.",eExists:"Barua pepe hii ina akaunti tayari. Jaribu kuingia.",eConfirm:"Thibitisha barua pepe yako kwanza. Angalia ujumbe uliotumwa kwako.",
  eRate:"Maombi ni mengi sana. Subiri dakika chache kisha jaribu tena.",eGen:"Imeshindikana. Angalia mtandao kisha jaribu tena.",eSession:"Muda wako wa kuingia umeisha. Ingia tena.",
  checkMail:"Akaunti imetengenezwa. Tumekutumia ujumbe wa kuthibitisha barua pepe. Ukifungua, kisha ingia.",
  welcome:"Karibu!",bye:"Umetoka",mine:"Matangazo yangu",myAds:"Unaona matangazo yako tu.",showAll:"Onyesha yote",account:"Akaunti yako",noMine:"Hujaweka tangazo bado."},
 en:{post:"Post an ad",search:"Search… e.g. iPhone, bed",all:"All",allr:"All regions",newest:"Newest first",lo:"Price: low to high",hi:"Price: high to low",
  demo:"This is a test version. Ads marked \"sample\" are for demonstration only.",local:"Test version: your ads stay on this phone only.",
  count:"ads",none:"No ads match. Try another word or region.",first:"No ads yet. Be the first to post one!",
  loadErr:"Could not load the ads. Check your internet and open the page again.",
  sample:"sample",wa:"Chat on WhatsApp",copy:"Copy number",copied:"Number copied",close:"Close",seller:"Seller",desc:"Description",report:"Report ad",
  title:"Ad title",cat:"Category",price:"Price (TSh)",reg:"Region",phone:"Phone number",d:"Description (optional)",photo:"Photo (optional)",publish:"Publish",sending:"Sending…",
  eTitle:"Enter a title (at least 4 characters).",ePrice:"Enter the price as a number.",ePhone:"Enter a valid number, e.g. 0712 345 678.",eCat:"Pick a category.",eReg:"Pick a region.",ePhoto:"The photo could not be opened. Try another or a smaller one.",
  done:"Ad published",fail:"Could not publish. Try again.",del:"Delete ad",deleted:"Ad deleted",delFail:"Could not delete. Try again.",
  limit:"You have reached the limit of 10 ads per day. Try again tomorrow.",
  msg:"Hello, I would like to ask about your ad on Sokoni: ",rmsg:"I am reporting this ad on Sokoni: ",
  login:"Log in",signup:"Sign up",logout:"Log out",email:"Email",pass:"Password (at least 6 characters)",
  needLogin:"Log in or sign up to post an ad.",haveAcc:"Have an account? Log in",noAcc:"No account? Sign up",
  eEmail:"Enter a valid email.",ePass:"The password needs at least 6 characters.",
  eCred:"The email or password is not correct.",eExists:"This email already has an account. Try logging in.",eConfirm:"Confirm your email first. Check the message we sent you.",
  eRate:"Too many requests. Wait a few minutes and try again.",eGen:"Something went wrong. Check your internet and try again.",eSession:"Your login has expired. Log in again.",
  checkMail:"Account created. We sent you an email to confirm your address. Open it, then log in.",
  welcome:"Welcome!",bye:"You are logged out",mine:"My ads",myAds:"You are seeing only your ads.",showAll:"Show all",account:"Your account",noMine:"You have not posted an ad yet."}
};
var CATS=[
 {id:"phones",sw:"Simu",en:"Phones",c:1,p:"M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm4 17a1 1 0 1 0 0 .01"},
 {id:"vehicles",sw:"Magari",en:"Vehicles",c:2,p:"M3 15l2-6a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 6v4h-3v-2H6v2H3zm4-1h.01M17 14h.01"},
 {id:"property",sw:"Nyumba na ardhi",en:"Property",c:3,p:"M3 11l9-8 9 8v10h-6v-6H9v6H3z"},
 {id:"electronics",sw:"Vifaa vya umeme",en:"Electronics",c:6,p:"M3 5h18v11H3zM8 20h8M12 16v4"},
 {id:"furniture",sw:"Samani",en:"Furniture",c:4,p:"M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v6h-2v-2H5v2H3z"},
 {id:"fashion",sw:"Mavazi",en:"Fashion",c:5,p:"M8 3l-5 4 3 3 2-1v12h8V9l2 1 3-3-5-4a4 4 0 0 1-8 0z"},
 {id:"jobs",sw:"Kazi na huduma",en:"Jobs & services",c:2,p:"M3 8h18v12H3zM9 8V5h6v3"},
 {id:"farm",sw:"Kilimo na mifugo",en:"Farming",c:1,p:"M12 21V10M12 10c-4 0-6-3-6-6 4 0 6 2 6 6zm0 3c4 0 6-3 6-6-4 0-6 2-6 6z"}
];
var REGIONS=["Dar es Salaam","Arusha","Dodoma","Mwanza","Mbeya","Zanzibar","Morogoro","Tanga","Moshi","Iringa"];
var SAMPLE=[
 {id:"s1",title:"iPhone 12 128GB, ina cheti",cat:"phones",price:1150000,region:"Dar es Salaam",phone:"0712000111",desc:"Simu safi, betri 86%, imekuja na chaja na cover. Inapatikana Kariakoo.",t:9},
 {id:"s2",title:"Toyota IST 2009, kijani",cat:"vehicles",price:11500000,region:"Arusha",phone:"0754000222",desc:"Ina kadi, kodi imelipwa. Injini nzuri, matumizi ya mafuta ni madogo.",t:8},
 {id:"s3",title:"Chumba kimoja cha kupanga, Sinza",cat:"property",price:150000,region:"Dar es Salaam",phone:"0765000333",desc:"Kodi ni kwa mwezi, maji na umeme vipo. Kodi ya miezi mitatu mbele.",t:7},
 {id:"s4",title:"Samsung Smart TV 43 inchi",cat:"electronics",price:780000,region:"Mwanza",phone:"0622000444",desc:"Imetumika miezi 6, ina rimoti na stendi.",t:6},
 {id:"s5",title:"Kitanda 5x6 na godoro",cat:"furniture",price:420000,region:"Dodoma",phone:"0713000555",desc:"Mbao ngumu, godoro la inchi 8. Inapelekwa mjini bila gharama.",t:5},
 {id:"s6",title:"Viatu vya ngozi size 42",cat:"fashion",price:65000,region:"Mbeya",phone:"0786000666",desc:"Vipya kabisa, havijavaliwa.",t:4},
 {id:"s7",title:"Mafundi ujenzi na upakaji rangi",cat:"jobs",price:0,region:"Morogoro",phone:"0655000777",desc:"Tunafanya kazi za nyumba na ofisi. Bei kulingana na ukubwa wa kazi.",t:3},
 {id:"s8",title:"Mbuzi 5 wa maziwa",cat:"farm",price:900000,region:"Tanga",phone:"0744000888",desc:"Wana miezi 8 hadi 12, wamechanjwa.",t:2}
];

var lang="sw",cat="all",ads=[],local=[],loaded=false,loadErr=false,sess=null,mineOnly=false;
try{lang=localStorage.getItem("sk_lang")||"sw"}catch(e){}
if(!LIVE){try{local=JSON.parse(localStorage.getItem("sk_ads")||"[]")}catch(e){local=[]}}
if(LIVE){try{sess=JSON.parse(localStorage.getItem("sk_sess")||"null")}catch(e){sess=null}if(sess&&!(sess.access_token&&sess.user&&sess.user.id))sess=null}
var $=function(i){return document.getElementById(i)};
var T=function(k){return I18N[lang][k]};
function esc(s){var d=document.createElement("div");d.textContent=s==null?"":String(s);return d.innerHTML}
function money(n){return n>0?"TSh "+Number(n).toLocaleString("en-US"):(lang==="sw"?"Bei ya makubaliano":"Price on request")}
function catOf(id){return CATS.filter(function(c){return c.id===id})[0]||CATS[0]}
function icon(c){return '<svg viewBox="0 0 24 24" fill="none" stroke="var(--ti'+c.c+')" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+c.p+'"/></svg>'}
function waNum(p){var d=String(p).replace(/\D/g,"");if(d.indexOf("0")===0)d="255"+d.slice(1);return d}
function fmtPhone(p){var d=String(p).replace(/\D/g,"");return d.length===10?d.replace(/(\d{4})(\d{3})(\d{3})/,"$1 $2 $3"):p}
function toast(m){var t=document.createElement("div");t.className="toast";t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2600)}
function safePhoto(u){return u&&LIVE&&String(u).indexOf(BASE+"/storage/")===0?u:""}
function tileHtml(a,c){var p=safePhoto(a.photo);
  if(!p)return icon(c);
  var t=p.replace(/\.jpg$/,"-t.jpg");
  return '<img src="'+esc(t)+'" data-full="'+esc(p)+'" onerror="this.onerror=null;this.src=this.getAttribute(\'data-full\')" alt="" loading="lazy">'}

/* ---------- login session ---------- */
function H(extra){var h={apikey:C.SUPABASE_ANON_KEY};if(sess)h.Authorization="Bearer "+sess.access_token;return Object.assign(h,extra||{})}
function saveSess(j){
  var exp=Number(j.expires_at)||(Math.floor(Date.now()/1000)+(Number(j.expires_in)||3600));
  sess={access_token:j.access_token,refresh_token:j.refresh_token,expires_at:exp,user:{id:j.user&&j.user.id,email:j.user&&j.user.email}};
  try{localStorage.setItem("sk_sess",JSON.stringify(sess))}catch(e){}
}
function clearSess(){sess=null;try{localStorage.removeItem("sk_sess")}catch(e){}}
function authCall(path,body,bearer){
  var h={apikey:C.SUPABASE_ANON_KEY,"Content-Type":"application/json"};
  if(bearer)h.Authorization="Bearer "+bearer;
  return fetch(BASE+"/auth/v1/"+path,{method:"POST",headers:h,body:JSON.stringify(body||{})})
    .then(function(r){return r.text().then(function(t){var j={};try{j=t?JSON.parse(t):{}}catch(e){}return {ok:r.ok,status:r.status,j:j}})});
}
function authErr(r){
  var j=r.j||{},c=String(j.error_code||""),m=String(j.msg||j.error_description||j.message||"").toLowerCase();
  if(c==="invalid_credentials"||m.indexOf("invalid login")>-1)return T("eCred");
  if(c==="user_already_exists"||m.indexOf("already registered")>-1||m.indexOf("already been registered")>-1)return T("eExists");
  if(c==="email_not_confirmed"||m.indexOf("not confirmed")>-1)return T("eConfirm");
  if(c==="weak_password"||(m.indexOf("password")>-1&&m.indexOf("least")>-1))return T("ePass");
  if(c.indexOf("rate_limit")>-1||r.status===429)return T("eRate");
  return T("eGen");
}
function fresh(){
  if(!sess)return Promise.resolve();
  if(sess.expires_at-60>Date.now()/1000)return Promise.resolve();
  return authCall("token?grant_type=refresh_token",{refresh_token:sess.refresh_token}).then(function(r){
    if(r.ok&&r.j.access_token)saveSess(r.j);else clearSess();
  }).catch(function(){});
}

/* ---------- data ---------- */
function norm(r){return {id:String(r.id),title:r.title,cat:r.category,region:r.region,price:Number(r.price)||0,phone:r.phone,desc:r.description,photo:r.photo_url,t:Date.parse(r.created_at)||0,uid:r.user_id,live:true}}
function loadAds(){
  if(!LIVE){loaded=true;renderList();return}
  fetch(BASE+"/rest/v1/ads?select=*&order=created_at.desc&limit=200",{headers:{apikey:C.SUPABASE_ANON_KEY}})
    .then(function(r){if(!r.ok)throw new Error("load");return r.json()})
    .then(function(rows){ads=rows.map(norm);loaded=true;loadErr=false;renderList()})
    .catch(function(){loadErr=true;renderList()});
}
function isMine(a){return !!(sess&&a.live&&a.uid&&a.uid===sess.user.id)}
function allAds(){
  var out=ads.slice();
  if(!LIVE){out=out.concat(local.map(function(a){return Object.assign({},a,{mine:true})}))}
  if(mineOnly)return out.filter(function(a){return a.mine||isMine(a)});
  if(!LIVE||C.SHOW_SAMPLES){out=out.concat(SAMPLE.map(function(a){return Object.assign({},a,{sample:true})}))}
  return out;
}

/* ---------- screen ---------- */
function renderStatic(){
  $("post").textContent=T("post");$("q").placeholder=T("search");
  var n=$("note");if(!LIVE){n.hidden=false;n.textContent=T("local")}else if(C.SHOW_SAMPLES){n.hidden=false;n.textContent=T("demo")}else{n.hidden=true}
  var ab=$("auth");
  if(!LIVE){ab.hidden=true}else{ab.hidden=false;ab.textContent=sess?(sess.user.email||T("account")).split("@")[0]:T("login")}
  var mb=$("minebar");mb.hidden=!mineOnly;
  if(mineOnly)mb.innerHTML='<span>'+esc(T("myAds"))+'</span> <button class="btn" type="button" id="showall">'+esc(T("showAll"))+'</button>';
  var rs=$("region"),rv=rs.value;rs.innerHTML='<option value="">'+esc(T("allr"))+'</option>'+REGIONS.map(function(r){return '<option>'+esc(r)+'</option>'}).join("");rs.value=rv;
  var ss=$("sort"),sv=ss.value||"new";ss.innerHTML='<option value="new">'+esc(T("newest"))+'</option><option value="lo">'+esc(T("lo"))+'</option><option value="hi">'+esc(T("hi"))+'</option>';ss.value=sv;
  var h='<button class="chip" type="button" data-c="all" aria-pressed="'+(cat==="all")+'">'+esc(T("all"))+'</button>';
  CATS.forEach(function(c){h+='<button class="chip" type="button" data-c="'+c.id+'" aria-pressed="'+(cat===c.id)+'">'+esc(c[lang])+'</button>'});
  $("chips").innerHTML=h;
}
function renderList(){
  var q=$("q").value.trim().toLowerCase(),rg=$("region").value,so=$("sort").value;
  var everything=allAds();
  var list=everything.filter(function(a){
    return (cat==="all"||a.cat===cat)&&(!rg||a.region===rg)&&(!q||(a.title+" "+(a.desc||"")).toLowerCase().indexOf(q)>-1)});
  list.sort(function(a,b){if(so==="lo")return (a.price||1e15)-(b.price||1e15);if(so==="hi")return b.price-a.price;return (b.t||0)-(a.t||0)});
  $("count").textContent=list.length+" "+T("count");
  var msg="";
  if(loadErr&&!everything.length)msg=T("loadErr");
  else if(!list.length)msg=mineOnly?T("noMine"):(everything.length?T("none"):(loaded?T("first"):""));
  $("empty").hidden=!msg;$("empty").textContent=msg;
  $("grid").innerHTML=list.map(function(a){var c=catOf(a.cat);
    return '<button class="card" type="button" data-id="'+esc(a.id)+'"><div class="tile" style="background:var(--t'+c.c+')">'+tileHtml(a,c)+'</div><div class="cbody"><div class="price">'+esc(money(a.price))+'</div><h3>'+esc(a.title)+(a.sample?'<span class="badge">'+esc(T("sample"))+'</span>':'')+'</h3><div class="sub">'+esc(a.region)+' · '+esc(c[lang])+'</div></div></button>'}).join("");
}
function renderAll(){renderStatic();renderList()}

function openSheet(html){var l=$("layer");l.innerHTML='<div class="sheet-bg" id="bg"><div class="sheet" role="dialog" aria-modal="true">'+html+'</div></div>';
  $("bg").addEventListener("click",function(e){if(e.target.id==="bg")closeSheet()});
  var c=l.querySelector(".close");if(c)c.addEventListener("click",closeSheet);}
function closeSheet(){$("layer").innerHTML=""}
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeSheet()});

/* ---------- login / sign up / account ---------- */
function showAuth(mode,after,notice){
  var signup=mode==="signup";
  openSheet('<button class="btn close" type="button">'+esc(T("close"))+'</button><h2>'+esc(signup?T("signup"):T("login"))+'</h2>'
   +(notice?'<p class="sub">'+esc(notice)+'</p>':'')
   +'<form id="af" novalidate style="margin-top:12px">'
   +'<div class="field"><label for="a-email">'+esc(T("email"))+'</label><input id="a-email" type="email" inputmode="email" autocomplete="email" autocapitalize="off"><div class="err" id="e-email"></div></div>'
   +'<div class="field"><label for="a-pass">'+esc(T("pass"))+'</label><input id="a-pass" type="password" autocomplete="'+(signup?"new-password":"current-password")+'"><div class="err" id="e-pass"></div></div>'
   +'<div class="err" id="e-auth" role="alert"></div>'
   +'<button class="btn brand" type="submit" id="ago" style="width:100%">'+esc(signup?T("signup"):T("login"))+'</button></form>'
   +'<div class="row"><button class="btn" type="button" id="aswitch">'+esc(signup?T("haveAcc"):T("noAcc"))+'</button></div>');
  $("aswitch").addEventListener("click",function(){showAuth(signup?"login":"signup",after,notice)});
  $("af").addEventListener("submit",function(e){
    e.preventDefault();
    var email=$("a-email").value.trim(),pw=$("a-pass").value;
    var okEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    $("e-email").textContent=okEmail?"":T("eEmail");
    $("e-pass").textContent=pw.length>=6?"":T("ePass");
    $("e-auth").textContent="";
    if(!okEmail||pw.length<6)return;
    var go=$("ago");go.disabled=true;go.textContent=T("sending");
    var reset=function(){go.disabled=false;go.textContent=signup?T("signup"):T("login")};
    authCall(signup?"signup":"token?grant_type=password",{email:email,password:pw}).then(function(r){
      if(r.ok&&r.j.access_token){
        saveSess(r.j);closeSheet();renderAll();toast(T("welcome"));if(after)after();
      }else if(r.ok&&signup){
        closeSheet();openSheet('<button class="btn close" type="button">'+esc(T("close"))+'</button><h2>'+esc(T("signup"))+'</h2><p>'+esc(T("checkMail"))+'</p>');
      }else{reset();$("e-auth").textContent=authErr(r)}
    }).catch(function(){reset();$("e-auth").textContent=T("eGen")});
  });
}
function showAccount(){
  openSheet('<button class="btn close" type="button">'+esc(T("close"))+'</button><h2>'+esc(T("account"))+'</h2>'
   +'<p class="phone" style="overflow-wrap:anywhere">'+esc(sess.user.email||"")+'</p>'
   +'<div class="row"><button class="btn brand" type="button" id="mine">'+esc(T("mine"))+'</button><button class="btn" type="button" id="out">'+esc(T("logout"))+'</button></div>');
  $("mine").addEventListener("click",function(){mineOnly=true;closeSheet();renderAll()});
  $("out").addEventListener("click",function(){
    var tok=sess&&sess.access_token;clearSess();mineOnly=false;closeSheet();renderAll();toast(T("bye"));
    if(tok)authCall("logout",{},tok).catch(function(){});
  });
}

/* ---------- one ad ---------- */
function showAd(id){
  var a=allAds().filter(function(x){return x.id===id})[0];if(!a)return;var c=catOf(a.cat);
  var link="https://wa.me/"+waNum(a.phone)+"?text="+encodeURIComponent(T("msg")+a.title);
  var rep=C.ADMIN_WHATSAPP&&a.live?"https://wa.me/"+waNum(C.ADMIN_WHATSAPP)+"?text="+encodeURIComponent(T("rmsg")+a.title+" ("+a.id+")"):"";
  var p=safePhoto(a.photo);
  openSheet('<button class="btn close" type="button">'+esc(T("close"))+'</button>'
   +(p?'<img class="big" src="'+esc(p)+'" alt="">':'<div class="tile" style="background:var(--t'+c.c+');border-radius:10px;margin-bottom:12px">'+icon(c)+'</div>')
   +'<div class="price" style="font-size:1.3rem">'+esc(money(a.price))+'</div><h2>'+esc(a.title)+(a.sample?'<span class="badge">'+esc(T("sample"))+'</span>':'')+'</h2>'
   +'<div class="sub">'+esc(a.region)+' · '+esc(c[lang])+'</div>'
   +(a.desc?'<p><strong>'+esc(T("desc"))+'</strong><br>'+esc(a.desc)+'</p>':'')
   +'<p>'+esc(T("seller"))+': <span class="phone">'+esc(fmtPhone(a.phone))+'</span></p>'
   +'<div class="row"><a class="btn brand" href="'+esc(link)+'" target="_blank" rel="noopener">'+esc(T("wa"))+'</a><button class="btn" type="button" id="cp">'+esc(T("copy"))+'</button></div>'
   +(rep?'<div class="row"><a class="btn" href="'+esc(rep)+'" target="_blank" rel="noopener">'+esc(T("report"))+'</a></div>':'')
   +(a.mine||isMine(a)?'<div class="row"><button class="btn" type="button" id="del">'+esc(T("del"))+'</button></div>':''));
  $("cp").addEventListener("click",function(){
    var done=function(){toast(T("copied"))};
    try{navigator.clipboard.writeText(a.phone).then(done,done)}catch(e){done()}});
  var d=$("del");if(d)d.addEventListener("click",function(){
    if(a.mine){
      local=local.filter(function(x){return x.id!==a.id});try{localStorage.setItem("sk_ads",JSON.stringify(local))}catch(e){}closeSheet();renderList();return}
    d.disabled=true;
    fresh().then(function(){
      return fetch(BASE+"/rest/v1/ads?id=eq."+encodeURIComponent(a.id),{method:"DELETE",headers:H({Prefer:"return=minimal"})})
    }).then(function(r){
      if(!r.ok)throw new Error("del");
      ads=ads.filter(function(x){return x.id!==a.id});closeSheet();renderList();toast(T("deleted"));
    }).catch(function(){d.disabled=false;toast(T("delFail"))});
  });
}

/* ---------- post an ad ---------- */
function decodeImage(file){return new Promise(function(res,rej){
  var rd=new FileReader();
  rd.onerror=function(){rej(new Error("img"))};
  rd.onload=function(){
    var blob=new Blob([rd.result],{type:file.type||"image/jpeg"});
    var viaTag=function(){var u=URL.createObjectURL(blob),im=new Image();
      im.onload=function(){URL.revokeObjectURL(u);res({src:im,w:im.naturalWidth||im.width,h:im.naturalHeight||im.height,buf:rd.result})};
      im.onerror=function(){URL.revokeObjectURL(u);rej(new Error("img"))};im.src=u};
    if(window.createImageBitmap){createImageBitmap(blob).then(function(bm){res({src:bm,w:bm.width,h:bm.height,buf:rd.result,close:function(){try{bm.close()}catch(e){}}})},viaTag)}else viaTag();
  };
  rd.readAsArrayBuffer(file)})}
function toJpeg(src,w,h,max,q){
  var s=Math.min(1,max/Math.max(w,h)),cv=document.createElement("canvas");
  cv.width=Math.max(1,Math.round(w*s));cv.height=Math.max(1,Math.round(h*s));
  var cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(src,0,0,cv.width,cv.height);
  return new Promise(function(res,rej){cv.toBlob(function(b){b?res({blob:b,cv:cv}):rej(new Error("img"))},"image/jpeg",q)})}
function fitJpeg(src,w,h,max,q,limit){
  return toJpeg(src,w,h,max,q).then(function(r){
    if(r.blob.size<=limit||(q<=0.7&&max<=800))return r;
    if(q>0.72)return fitJpeg(src,w,h,max,q>0.85?0.85:(q>0.78?0.78:0.7),limit);
    return fitJpeg(src,w,h,Math.round(max*0.8),0.78,limit);
  });
}
function prepPhotos(file){
  return decodeImage(file).then(function(d){
    return fitJpeg(d.src,d.w,d.h,2000,0.92,1900000).then(function(a){
      return toJpeg(a.cv,a.cv.width,a.cv.height,480,0.8).then(function(b){return [a.blob,b.blob,d.buf]});
    }).then(function(r){if(d.close)d.close();return r},function(e){if(d.close)d.close();throw e});
  });
}
/* Keeps every pixel of a JPEG exactly as it is. Removes GPS location and other hidden details.
   Keeps only the "which way up" flag, so sideways phone photos still show the right way. */
function cleanJpeg(buf){
  var b=new Uint8Array(buf),n=b.length;
  if(n<4||b[0]!==0xFF||b[1]!==0xD8)return null;
  var kept=[],orient=1,pos=2,rest=-1;
  while(pos+4<=n){
    if(b[pos]!==0xFF)return null;
    var mk=b[pos+1];
    if(mk===0xFF){pos++;continue}
    if(mk===0xDA){rest=pos;break}
    if(mk===0x01||(mk>=0xD0&&mk<=0xD9))return null;
    var len=(b[pos+2]<<8)|b[pos+3];
    if(len<2||pos+2+len>n)return null;
    var end=pos+2+len,drop=false;
    if(mk===0xE1){
      drop=true;
      if(b[pos+4]===0x45&&b[pos+5]===0x78&&b[pos+6]===0x69&&b[pos+7]===0x66&&b[pos+8]===0&&b[pos+9]===0){
        var t=pos+10,le=(b[t]===0x49),u16=function(o){return le?(b[o]|(b[o+1]<<8)):((b[o]<<8)|b[o+1])};
        var u32=function(o){return le?(b[o]|(b[o+1]<<8)|(b[o+2]<<16)|(b[o+3]*16777216)):(b[o]*16777216+(b[o+1]<<16)+(b[o+2]<<8)+b[o+3])};
        if(t+8<end){var ifd=t+u32(t+4);
          if(ifd+2<=end){var cnt=u16(ifd);
            for(var i=0;i<cnt&&ifd+2+i*12+12<=end;i++){var e=ifd+2+i*12;
              if(u16(e)===0x0112){var v=u16(e+8);if(v>=1&&v<=8)orient=v;break}}}}
      }
    }else if(mk===0xED||mk===0xFE){drop=true}
    if(!drop)kept.push(b.subarray(pos,end));
    pos=end;
  }
  if(rest<0)return null;
  var parts=[new Uint8Array([0xFF,0xD8])];
  if(orient>1)parts.push(new Uint8Array([0xFF,0xE1,0x00,0x22,0x45,0x78,0x69,0x66,0,0,0x4D,0x4D,0,0x2A,0,0,0,8,0,1,0x01,0x12,0,3,0,0,0,1,0,orient,0,0,0,0,0,0]));
  kept.forEach(function(k){parts.push(k)});
  parts.push(b.subarray(rest));
  return new Blob(parts,{type:"image/jpeg"});
}
var MAX_ORIGINAL=20*1024*1024;
function originalPhoto(file,buf){
  if(C.PHOTO_ORIGINALS===false||!file||file.size>MAX_ORIGINAL||file.type!=="image/jpeg")return null;
  try{return cleanJpeg(buf)}catch(e){return null}
}
function uploadPhoto(blob,name){
  return fetch(BASE+"/storage/v1/object/photos/"+name,{method:"POST",headers:H({"Content-Type":blob.type||"image/jpeg","x-upsert":"false"}),body:blob})
    .then(function(r){if(!r.ok)throw new Error("upload");return BASE+"/storage/v1/object/public/photos/"+name});
}
function insertAd(row){
  return fetch(BASE+"/rest/v1/ads",{method:"POST",headers:H({"Content-Type":"application/json",Prefer:"return=minimal"}),body:JSON.stringify(row)})
    .then(function(r){
      if(r.ok)return;
      return r.text().then(function(t){throw new Error(String(t).indexOf("too many ads")>-1?"limit":"insert")});
    });
}
function showPost(){
  if(LIVE&&!sess){showAuth("login",showPost,T("needLogin"));return}
  openSheet('<button class="btn close" type="button">'+esc(T("close"))+'</button><h2>'+esc(T("post"))+'</h2><form id="f" novalidate style="margin-top:12px">'
   +'<div class="field"><label for="f-title">'+esc(T("title"))+'</label><input id="f-title" maxlength="80"><div class="err" id="e-title"></div></div>'
   +'<div class="two"><div class="field"><label for="f-cat">'+esc(T("cat"))+'</label><select id="f-cat"><option value="">—</option>'+CATS.map(function(c){return '<option value="'+c.id+'">'+esc(c[lang])+'</option>'}).join("")+'</select><div class="err" id="e-cat"></div></div>'
   +'<div class="field"><label for="f-reg">'+esc(T("reg"))+'</label><select id="f-reg"><option value="">—</option>'+REGIONS.map(function(r){return '<option>'+esc(r)+'</option>'}).join("")+'</select><div class="err" id="e-reg"></div></div></div>'
   +'<div class="two"><div class="field"><label for="f-price">'+esc(T("price"))+'</label><input id="f-price" inputmode="numeric" placeholder="0"><div class="err" id="e-price"></div></div>'
   +'<div class="field"><label for="f-phone">'+esc(T("phone"))+'</label><input id="f-phone" inputmode="tel" placeholder="0712 345 678"><div class="err" id="e-phone"></div></div></div>'
   +(LIVE?'<div class="field"><label for="f-photo">'+esc(T("photo"))+'</label><input id="f-photo" type="file" accept="image/*"><img class="preview" id="f-prev" alt="" hidden><div class="err" id="e-photo"></div></div>':'')
   +'<div class="field"><label for="f-desc">'+esc(T("d"))+'</label><textarea id="f-desc" rows="3" maxlength="400"></textarea></div>'
   +'<input class="hp" id="f-site" tabindex="-1" autocomplete="off" aria-hidden="true">'
   +'<button class="btn brand" type="submit" id="go" style="width:100%">'+esc(T("publish"))+'</button></form>');
  var fp=$("f-photo");
  if(fp)fp.addEventListener("change",function(){var f=fp.files&&fp.files[0],pv=$("f-prev");
    if(f){pv.src=URL.createObjectURL(f);pv.hidden=false}else{pv.hidden=true}});
  $("f").addEventListener("submit",function(e){
    e.preventDefault();
    if($("f-site").value)return;
    var title=$("f-title").value.trim(),c=$("f-cat").value,r=$("f-reg").value,pr=$("f-price").value.replace(/[,\s]/g,""),ph=$("f-phone").value.replace(/[\s-]/g,"");
    var er={title:title.length<4?T("eTitle"):"",cat:c?"":T("eCat"),reg:r?"":T("eReg"),price:pr!==""&&!/^\d{1,12}$/.test(pr)?T("ePrice"):"",phone:/^(\+?255|0)[67]\d{8}$/.test(ph)?"":T("ePhone")};
    var bad=false;Object.keys(er).forEach(function(k){$("e-"+k).textContent=er[k];if(er[k])bad=true});
    if(bad)return;
    var row={title:title,category:c,region:r,price:pr===""?0:Number(pr),phone:ph,description:$("f-desc").value.trim()||null,photo_url:null};
    var go=$("go");go.disabled=true;go.textContent=T("sending");
    var back=function(){go.disabled=false;go.textContent=T("publish")};
    if(!LIVE){
      local.unshift({id:"l"+Date.now(),title:title,cat:c,region:r,price:row.price,phone:ph,desc:row.description,t:Date.now()});
      try{localStorage.setItem("sk_ads",JSON.stringify(local))}catch(x){}
      closeSheet();toast(T("done"));renderList();return;
    }
    var file=fp&&fp.files&&fp.files[0];
    var base=Date.now()+"-"+Math.random().toString(36).slice(2,8);
    fresh().then(function(){
      if(!sess)throw new Error("auth");
      if(!file)return;
      return prepPhotos(file).then(function(b){
        var orig=originalPhoto(file,b[2]);
        return uploadPhoto(b[1],base+"-t.jpg").then(function(){
          if(!orig)return uploadPhoto(b[0],base+".jpg");
          return uploadPhoto(orig,base+".jpg").catch(function(){return uploadPhoto(b[0],base+".jpg")});
        });
      }).then(function(url){row.photo_url=url});
    }).then(function(){return insertAd(row)}).then(function(){closeSheet();toast(T("done"));loadAds()}).catch(function(err){
      var m=err&&err.message;
      if(m==="img"){back();$("e-photo").textContent=T("ePhoto")}
      else if(m==="auth"){closeSheet();renderAll();showAuth("login",showPost,T("eSession"))}
      else if(m==="limit"){back();toast(T("limit"))}
      else{back();toast(T("fail"))}
    });
  });
}

/* ---------- wiring ---------- */
$("grid").addEventListener("click",function(e){var b=e.target.closest(".card");if(b)showAd(b.getAttribute("data-id"))});
$("chips").addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;cat=b.getAttribute("data-c");renderAll()});
$("minebar").addEventListener("click",function(e){if(e.target.id==="showall"){mineOnly=false;renderAll()}});
$("q").addEventListener("input",renderList);$("region").addEventListener("change",renderList);$("sort").addEventListener("change",renderList);
$("post").addEventListener("click",showPost);
$("auth").addEventListener("click",function(){if(sess)showAccount();else showAuth("login")});
$("lang").addEventListener("click",function(){lang=lang==="sw"?"en":"sw";try{localStorage.setItem("sk_lang",lang)}catch(e){}renderAll()});
renderAll();loadAds();
if(sess)fresh().then(function(){renderAll()});
})();
