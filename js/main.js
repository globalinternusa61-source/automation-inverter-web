(function(){
"use strict";
var $=function(i){return document.getElementById(i)},S=window.SITE;
if(!S){var bn=document.createElement("div");bn.style.cssText="position:fixed;z-index:999;left:0;right:0;top:0;background:#C62828;color:#fff;padding:14px 18px;font:16px/1.5 Arial,sans-serif";bn.textContent="File site-config.js tidak terbaca. Pastikan namanya persis site-config.js, berada satu folder dengan index.html, dan tidak berakhiran .txt (mis. site-config.js.txt).";document.body.appendChild(bn);return}
var C=S.company,T=S.theme;
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function ph(label){var t=esc(label||"Foto");return "data:image/svg+xml;utf8,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500'><rect width='800' height='500' fill='#E4E9EF'/><path d='M0 400L220 230l140 110 150-150 290 210v100H0z' fill='#CBD3DC'/><text x='400' y='255' font-family='Arial' font-size='26' fill='#5d6a78' text-anchor='middle'>"+t+"</text></svg>")}
function img(src,alt,cls){return "<img "+(cls?"class='"+cls+"' ":"")+"src='"+esc(src)+"' alt='"+esc(alt)+"' loading='lazy' data-ph='"+esc(alt)+"'>"}
function fixImgs(root){(root||document).querySelectorAll("img[data-ph]").forEach(function(el){
 function f(){el.onerror=null;el.src=ph(el.getAttribute("data-ph"))}
 el.onerror=f;if(el.complete&&el.naturalWidth===0)f()})}
function wa(msg){return "https://wa.me/"+String(C.whatsapp).replace(/\D/g,"")+"?text="+encodeURIComponent(msg)}
var P={bolt:"M13 2L4 14h6l-1 8 9-12h-6z",search:"M11 4a7 7 0 105 12l5 5 1.5-1.5-5-5A7 7 0 0011 4z",cpu:"M9 3v2H7a2 2 0 00-2 2v2H3v2h2v2H3v2h2v2a2 2 0 002 2h2v2h2v-2h2v2h2v-2h2a2 2 0 002-2v-2h2v-2h-2v-2h2V9h-2V7a2 2 0 00-2-2h-2V3h-2v2h-2V3zM8 8h8v8H8z",screen:"M3 4h18v12H3zm5 14h8v2H8z",gear:"M12 8a4 4 0 100 8 4 4 0 000-8zm-1-6h2l.5 2.6 1.9.8 2.2-1.5 1.4 1.4-1.5 2.2.8 1.9L22 11v2l-2.7.5-.8 1.9 1.5 2.2-1.4 1.4-2.2-1.5-1.9.8L13 22h-2l-.5-2.7-1.9-.8-2.2 1.5-1.4-1.4 1.5-2.2-.8-1.9L2 13v-2l2.7-.5.8-1.9-1.5-2.2 1.4-1.4 2.2 1.5 1.9-.8z",panel:"M4 3h16v18H4zm3 3v5h4V6zm6 0v2h4V6zm0 4v7h4v-7zM7 13v4h4v-4z",shield:"M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5zm-1 13l6-6-1.4-1.4L11 12.2 9.4 10.6 8 12z",tool:"M21 6.5a5 5 0 01-6.7 4.7L7 18.5 5.5 17l7.3-7.3A5 5 0 0117.5 3l-3 3 .5 3 3 .5z",users:"M9 11a4 4 0 100-8 4 4 0 000 8zm8 0a3 3 0 100-6 3 3 0 000 6zM9 13c-4 0-7 2-7 5v2h14v-2c0-3-3-5-7-5zm8 0c-.6 0-1.200.1-1.700.2 1.700 1.100 2.700 2.800 2.700 4.800v2h4v-2c0-2.800-2.200-5-5-5z",headset:"M12 2a8 8 0 00-8 8v6a3 3 0 003 3h2v-8H6v-1a6 6 0 0112 0v1h-3v8h4v1h-5v2h5a3 3 0 003-3V10a8 8 0 00-8-8z",tag:"M3 3h8l10 10-8 8L3 11zm4 3a1.500 1.500 0 100 3 1.500 1.500 0 000-3z",clock:"M12 2a10 10 0 100 20 10 10 0 000-20zm1 5h-2v6l5 3 1-1.700-4-2.300z",check:"M12 2a10 10 0 100 20 10 10 0 000-20zm-1.500 14.500L6 12l1.400-1.400 3.100 3.100 6.100-6.100L18 9.100z"};
function icon(n){return "<svg class='ico' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'><path d='"+(P[n]||P.check)+"'/></svg>"}
function setTheme(){var r=document.documentElement.style;r.setProperty("--p",T.primary);r.setProperty("--s",T.secondary);r.setProperty("--a",T.accent);r.setProperty("--bg",T.background);r.setProperty("--steel",T.steel);r.setProperty("--ff",T.fontFamily)}
function init(){
 setTheme();document.title=C.name+" | "+C.tagline;
 var fv=$("favicon");fv.href=C.favicon;var t=new Image();t.onerror=function(){fv.href="data:,"};t.src=C.favicon;
 var b=$("brand");b.innerHTML=img(C.logo,C.name)+"<span>"+esc(C.name)+"</span>";
 var lg=b.querySelector("img");lg.onerror=function(){lg.remove()};lg.removeAttribute("data-ph");
 $("navWa").href=wa(S.hero.btnWhatsappMessage);$("fab").href=wa(S.hero.btnWhatsappMessage);
 var H=S.hero;$("heroBg").style.backgroundImage="url('"+H.backgroundImage+"')";
 $("heroKicker").textContent=H.kicker;$("heroTitle").textContent=H.title;$("heroSub").textContent=H.subtitle;$("heroDesc").textContent=H.description;
 $("heroWa").textContent=H.btnWhatsapp;$("heroWa").href=wa(H.btnWhatsappMessage);$("heroSvc").textContent=H.btnServices;
 var hi=$("heroImg");hi.src=H.image;hi.alt=H.title;hi.setAttribute("data-ph","Hero");$("heroBadge").textContent=H.badge||"";
 $("brandsTitle").textContent=S.brandsTitle;
 $("plateTitle").textContent=H.plateTitle||"";
 $("plateList").innerHTML=(H.plate||[]).map(function(r){return "<div><dt>"+esc(r.label)+"</dt><dd>"+esc(r.value)+"</dd></div>"}).join("");
 var tb=[];if(C.phone)tb.push("<span><a href='tel:"+esc(C.phone.replace(/[^+\d]/g,""))+"'>"+esc(C.phone)+"</a></span>");if(C.email)tb.push("<span><a href='mailto:"+esc(C.email)+"'>"+esc(C.email)+"</a></span>");if(C.hours)tb.push("<span>"+esc(C.hours)+"</span>");
 $("topbar").innerHTML=tb.join("");
 $("brandRow").innerHTML=S.brands.map(function(x){return "<span><img src='"+esc(x.image)+"' alt='"+esc(x.name)+"' loading='lazy' data-brand='"+esc(x.name)+"'></span>"}).join("");
 document.querySelectorAll("[data-brand]").forEach(function(el){el.onerror=function(){el.parentNode.textContent=el.getAttribute("data-brand")}});
 var A=S.about;$("aboutTitle").textContent=A.title;$("aboutName").textContent=A.name+(C.founded?" - sejak "+C.founded:"");
 $("aboutDesc").textContent=A.description;$("aboutHist").textContent=A.history;$("aboutVision").textContent=A.vision;
 $("aboutMission").innerHTML=A.mission.map(function(m){return "<li>"+esc(m)+"</li>"}).join("");
 $("aboutImg1").src=A.image;$("aboutImg1").alt=A.name;$("aboutImg1").setAttribute("data-ph","Perusahaan");
 $("aboutImg2").src=A.imageTech;$("aboutImg2").alt="Teknisi";$("aboutImg2").setAttribute("data-ph","Teknisi");
 $("svcLead").textContent=S.servicesLead;
 $("svcGrid").innerHTML=S.services.map(function(s){return "<article class='svc rv'>"+img(s.image,s.name)+"<div><h3>"+icon(s.icon)+esc(s.name)+"</h3><p>"+esc(s.desc)+"</p></div><a class='btn btn-sm' target='_blank' rel='noopener' href='"+wa("Halo, saya ingin konsultasi tentang: "+s.name)+"'>"+esc(S.serviceButton)+"</a></article>"}).join("");
 $("macLead").textContent=S.machineryLead;
 var cats=["Semua"].concat(S.machinery.map(function(m){return m.category}).filter(function(v,i,a){return a.indexOf(v)===i}));
 $("macChips").innerHTML=cats.map(function(c,i){return "<button class='chip' type='button' aria-pressed='"+(i===0)+"' data-c='"+esc(c)+"'>"+esc(c)+"</button>"}).join("");
 function drawMac(c){$("macGrid").innerHTML=S.machinery.filter(function(m){return c==="Semua"||m.category===c}).map(function(m){
  return "<button type='button' class='mac' data-src='"+esc(m.image)+"' data-cap='"+esc(m.brand+" "+m.name+" - "+m.desc)+"'><span class='mac-img'>"+img(m.image,m.name)+"</span><span class='mac-b'><b>"+esc(m.name)+"</b><dl><div><dt>Brand</dt><dd>"+esc(m.brand)+"</dd></div><div><dt>Model</dt><dd>"+esc(m.model)+"</dd></div><div><dt>Kategori</dt><dd>"+esc(m.category)+"</dd></div></dl><p>"+esc(m.desc)+"</p></span></button>"}).join("");fixImgs($("macGrid"))}
 drawMac("Semua");
 $("macChips").onclick=function(e){var c=e.target.closest(".chip");if(!c)return;this.querySelectorAll(".chip").forEach(function(x){x.setAttribute("aria-pressed",x===c)});drawMac(c.getAttribute("data-c"))};
 $("whyGrid").innerHTML=S.why.map(function(w){return "<div class='why rv'>"+icon(w.icon)+"<div><h3>"+esc(w.title)+"</h3><p>"+esc(w.desc)+"</p></div></div>"}).join("");
 var G=S.gallery||[];
 function isV(g){return g.type==="video"||g.type==="youtube"}
 function thumb(g){return g.poster||(g.type==="youtube"&&g.youtube?"https://img.youtube.com/vi/"+g.youtube+"/hqdefault.jpg":(g.type==="photo"?g.src:""))}
 function drawGal(f){$("galGrid").innerHTML=G.map(function(g,i){return{g:g,i:i}}).filter(function(o){return f==="Semua"||(f==="Video")===isV(o.g)}).map(function(o){var g=o.g;return "<button type='button' class='prj' data-i='"+o.i+"'>"+((g.type==="video"&&!g.poster)?"<video src='"+esc(g.src)+"#t=0.5' preload='metadata' muted playsinline aria-hidden='true'></video>":img(thumb(g),g.title||g.caption||""))+(isV(g)?"<span class='play' aria-hidden='true'></span>":"")+((g.title||g.caption)?"<span class='cap'>"+(g.title?"<b>"+esc(g.title)+"</b>":"")+(g.caption?"<span class='meta'>"+esc(g.caption)+"</span>":"")+"</span>":"")+"</button>"}).join("");fixImgs($("galGrid"))}
 $("galLead").textContent=S.galleryLead||"";
 var gf=(G.some(isV)&&G.some(function(g){return !isV(g)}))?["Semua","Foto","Video"]:[];
 $("galChips").innerHTML=gf.map(function(c,i){return "<button class='chip' type='button' aria-pressed='"+(i===0)+"' data-c='"+c+"'>"+c+"</button>"}).join("");
 $("galChips").onclick=function(e){var c=e.target.closest(".chip");if(!c)return;this.querySelectorAll(".chip").forEach(function(x){x.setAttribute("aria-pressed",x===c)});drawGal(c.getAttribute("data-c"))};
 if(!G.length)$("gallery").hidden=true;
 drawGal("Semua");
 var st=S.stats.filter(function(x){return x.value});
 $("statGrid").innerHTML=st.map(function(x){return "<div class='stat'><b>"+esc(x.value)+"</b><span>"+esc(x.label)+"</span></div>"}).join("");
 if(!st.length)document.querySelector(".stats").hidden=true;
 $("faqList").innerHTML=S.faq.map(function(f,i){return "<div class='fq'><button type='button' aria-expanded='false' aria-controls='a"+i+"'>"+esc(f.q)+"</button><div class='ans' id='a"+i+"'><div><p>"+esc(f.a)+"</p></div></div></div>"}).join("");
 $("faqList").onclick=function(e){var b=e.target.closest("button");if(!b)return;var o=b.parentNode.classList.toggle("open");b.setAttribute("aria-expanded",o)};
 var rows=[["Perusahaan",C.name],["Alamat",C.address],["Telepon",C.phone&&"<a href='tel:"+esc(C.phone.replace(/[^+\d]/g,""))+"'>"+esc(C.phone)+"</a>"],["WhatsApp","<a target='_blank' rel='noopener' href='"+wa("Halo")+"'>+"+esc(String(C.whatsapp).replace(/\D/g,""))+"</a>"],["Email",C.email&&"<a href='mailto:"+esc(C.email)+"'>"+esc(C.email)+"</a>"],["Jam operasional",C.hours],["Website",C.website&&"<a target='_blank' rel='noopener' href='"+esc(C.website)+"'>"+esc(C.website)+"</a>"]];
 $("info").innerHTML=rows.filter(function(r){return r[1]}).map(function(r,i){return "<li><b>"+r[0]+"</b>"+(i>0&&/^</.test(r[1])?r[1]:esc(r[1]))+"</li>"}).join("");
 var sn={instagram:"Instagram",facebook:"Facebook",linkedin:"LinkedIn",youtube:"YouTube"};
 $("social").innerHTML=Object.keys(sn).filter(function(k){return C.social[k]}).map(function(k){return "<a target='_blank' rel='noopener' href='"+esc(C.social[k])+"'>"+sn[k]+"</a>"}).join("");
 if(C.mapsEmbedUrl){$("map").src=C.mapsEmbedUrl;$("map").hidden=false}
 if(C.mapsUrl)$("social").innerHTML+="<a target='_blank' rel='noopener' href='"+esc(C.mapsUrl)+"'>Buka di Google Maps</a>";
 $("needSel").innerHTML="<option value=''>Pilih kebutuhan</option>"+S.needs.map(function(n){return "<option>"+esc(n)+"</option>"}).join("");
 $("copy").textContent="\u00A9 "+new Date().getFullYear()+" "+C.name+". "+C.tagline;
 fixImgs();
 /* events */
 var nav=$("nav"),bg=$("burger");
 function closeNav(){nav.classList.remove("open");bg.setAttribute("aria-expanded","false")}
 bg.onclick=function(){var o=nav.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
 nav.addEventListener("click",function(e){if(e.target.tagName==="A")closeNav()});
 var tt=$("toTop");tt.onclick=function(){window.scrollTo({top:0,behavior:"smooth"})};
 window.addEventListener("scroll",function(){tt.hidden=window.scrollY<600},{passive:true});
 var lb=$("lb"),lv=$("lbVid"),lf=$("lbFrame"),li=$("lbImg");
 function closeLb(){lb.hidden=true;lv.pause();lv.removeAttribute("src");lv.load();lf.src="about:blank"}
 function openLb(kind,src,cap,alt){li.hidden=kind!=="img";lv.hidden=kind!=="vid";lf.hidden=kind!=="yt";
  if(kind==="img"){li.src=src;li.alt=alt||""}if(kind==="vid"){lv.src=src;var pr=lv.play();if(pr&&pr.catch)pr.catch(function(){})}if(kind==="yt")lf.src=src;
  $("lbCap").textContent=cap||"";lb.hidden=false;$("lbX").focus()}
 $("macGrid").onclick=function(e){var c=e.target.closest(".mac");if(!c)return;var i=c.querySelector("img");openLb("img",i.src,c.getAttribute("data-cap"),i.alt)};
 $("galGrid").onclick=function(e){var c=e.target.closest(".prj");if(!c)return;var g=G[+c.getAttribute("data-i")],cap=[g.title,g.caption].filter(Boolean).join(" - ");
  if(g.type==="youtube")openLb("yt","https://www.youtube-nocookie.com/embed/"+encodeURIComponent(g.youtube)+"?autoplay=1&rel=0",cap);
  else if(g.type==="video")openLb("vid",g.src,cap);else openLb("img",g.src,cap,g.title||g.caption||"")};
 $("lbX").onclick=closeLb;lb.onclick=function(e){if(e.target===lb)closeLb()};
 document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeLb();closeNav()}});
 $("form").onsubmit=function(e){e.preventDefault();var f=e.target,d=new FormData(f),bad=[];
  f.querySelectorAll("[required]").forEach(function(el){var v=!el.value.trim();el.classList.toggle("bad",v);if(v)bad.push(el)});
  var em=f.email;if(em.value&&!/^\S+@\S+\.\S+$/.test(em.value)){em.classList.add("bad");bad.push(em)}else em.classList.remove("bad");
  var tl=f.telp;if(tl.value&&!/^[+\d][\d\s().-]{6,}$/.test(tl.value)){tl.classList.add("bad");bad.push(tl)}
  $("formErr").textContent=bad.length?"Lengkapi kolom yang bertanda merah dengan benar.":"";
  if(bad.length){bad[0].focus();return}
  var m="Halo "+C.name+",\nSaya ingin meminta penawaran/konsultasi.\n\nNama: "+d.get("nama")+"\nPerusahaan: "+(d.get("perusahaan")||"-")+"\nTelepon: "+d.get("telp")+"\nEmail: "+(d.get("email")||"-")+"\nKebutuhan: "+d.get("kebutuhan")+"\n\nPesan:\n"+d.get("pesan");
  window.open(wa(m),"_blank","noopener")};
 if("IntersectionObserver" in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.08});document.querySelectorAll(".rv").forEach(function(el){io.observe(el)})}
 else document.querySelectorAll(".rv").forEach(function(el){el.classList.add("in")});
}
init();
})();
