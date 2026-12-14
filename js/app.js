(function(){
"use strict";
var G=window.GUIDES,T=window.TREES,$=function(s,r){return (r||document).querySelector(s)};
var main=$("#main"),nav=$("#nav");
var store={get:function(k,d){try{var v=localStorage.getItem("kg:"+k);return v===null?d:JSON.parse(v)}catch(e){return d}},
           set:function(k,v){try{localStorage.setItem("kg:"+k,JSON.stringify(v))}catch(e){}}};
var LEG={"tray-overview":["Wi-Fi (curved lines)","Sound (speaker)","Battery","Brightness (sun)","Bluetooth","Notifications (bell)","Hidden icons (^)","Clock"],"switch-network":["Network icon","FishHeadCove (the printer's network)","Connect"],"touchpad-gestures":["Move","Click","Scroll","Right-click","Zoom","Drag"],
"touchpad-settings":["Touchpad page","Tap to click","Right-click option","Pointer speed"],"launcher":["The launcher (Start) button","Search box: just start typing","Leave menu: shut down, restart"],
"wifi-menu":["Network icon in the tray","Your connected network","Other networks nearby"],
"settings-wifi":["Wi-Fi on/off switch","Wi-Fi &amp; Networking page","List of networks"],
"printers-settings":["Printers in the left list","Add Printer…","Print Test Page","Your printer"],
"add-printer":["Your printer: click it","Enter the address by hand (a helper can do this)","Add"],
"print-dialog":["Printer name","Number of copies","Print"],
"wordcraft":["Save","Ribbon tabs (Home, Insert…)","Print"],
"gridcraft":["Formula bar","A cell with a result","Save"],
"pdfcraft":["Tabs: Read, Organize, Secure","A page card","Combine…"],
"libreoffice":["Save","Bold","Print","Menus"],
"pwa-apps":["Gemini","Google Meet"],
"brave-install-app":["Brave menu button","Save and share","Install page as app…"],
"meet-permissions":["Padlock / site settings icon","Allow","Call controls"],
"meet-controls":["Microphone","Camera","Share screen","Leave call"],
"sound-settings":["Output: where sound plays","Input: your microphone","Level bar: moves when you talk","Test Speakers"],
"dolphin":["Places list","Address bar","Removable devices (USB)"],
"usb-eject":["Your USB drive","Eject button","“Safe to remove” message"],
"spectacle":["Capture mode","Take a New Screenshot","Where pictures are saved"],
"discover":["Updates","Update All","Restart message"],
"leave-menu":["Launcher button","Restart","Shut Down"],
"display-settings":["Scale: size of everything","Brightness","Night Light switch"]};
var CATS=["Basics","Everyday","Documents","Files","System","Help"];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function strip(h){return String(h).replace(/<[^>]*>/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ")}
function guide(id){for(var i=0;i<G.length;i++)if(G[i].id===id)return G[i]}
var done=store.get("done",{});
function saveDone(){store.set("done",done)}
function prog(g){var n=(g.steps||[]).length,c=0;for(var i=0;i<n;i++)if(done[g.id+":"+i])c++;return{n:n,c:c}}

/* ---------- settings: text size & theme ---------- */
var fs=store.get("fs",19);function applyFs(){document.documentElement.style.setProperty("--fs",fs+"px")}applyFs();
$("#bigger").onclick=function(){fs=Math.min(30,fs+2);store.set("fs",fs);applyFs()};
$("#smaller").onclick=function(){fs=Math.max(14,fs-2);store.set("fs",fs);applyFs()};
function applyTheme(t){document.documentElement.setAttribute("data-theme",t)}
var theme=store.get("theme",(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light");applyTheme(theme);
$("#theme").onclick=function(){theme=theme==="dark"?"light":"dark";store.set("theme",theme);applyTheme(theme)};
$("#print").onclick=function(){window.print()};

/* ---------- navigation ---------- */
function buildNav(cur){
  var h='<a href="#/" class="'+(cur==="home"?"on":"")+'">🏠 Home</a>';
  h+='<a href="#/fix/internet" class="'+(cur==="fix"?"on":"")+'">🔧 Troubleshooters</a>';
  h+='<a href="#/cheat" class="'+(cur==="cheat"?"on":"")+'">🪟 Windows → Fedora</a>';
  h+='<a href="#/glossary" class="'+(cur==="glossary"?"on":"")+'">📖 Words explained</a>';
  nav.innerHTML=h;
}

/* ---------- views ---------- */
function home(){
  buildNav("home");
  var total=0,c=0;G.forEach(function(g){var p=prog(g);total+=p.n;c+=p.c});
  var h='<section class="hero"><h1>Welcome! 👋</h1><p class="lead">This guide helps you use your computer after moving from Windows. Nothing here needs the internet, and you can’t break anything by reading it.</p>'
   +'<p><a class="btn" href="#/g/tray-icons">🔣 What are the little icons?</a><a class="btn" href="#/g/first-look">Start here: your desktop</a><a class="btn alt" href="#/fix/internet">🔧 My internet isn’t working</a><a class="btn alt" href="#/g/printer">🖨 Set up my printer</a></p>'
   +(total?'<div class="cap">Steps you’ve ticked off: '+c+' of '+total+'</div><div class="bar"><i style="width:'+(100*c/total)+'%"></i></div>':'')+'</section>';
  CATS.forEach(function(cat){
    var list=G.filter(function(g){return g.cat===cat});if(!list.length)return;
    h+='<h2>'+cat+'</h2><div class="grid">';
    list.forEach(function(g){var p=prog(g);
      h+='<a class="card" href="#/g/'+g.id+'">'+(p.n&&p.c===p.n?'<span class="done" title="All steps done">✓</span>':'')+'<div class="em">'+g.emoji+'</div><h3>'+g.title+'</h3><p>'+g.blurb+'</p><div class="meta">⏱ '+g.time+(p.c?' · '+p.c+'/'+p.n+' steps':'')+'</div></a>'});
    h+='</div>';
  });
  h+='<h2>Quick fixes</h2><div class="grid"><a class="card" href="#/fix/internet"><div class="em">📶</div><h3>Internet troubleshooter</h3><p>Answer a few questions.</p></a><a class="card" href="#/fix/call"><div class="em">🎥</div><h3>Video call troubleshooter</h3><p>No sound, camera or microphone?</p></a></div>';
  main.innerHTML=h;
}
function box(cls,label,html){return '<div class="box '+cls+'"><b class="lbl">'+label+'</b>'+html+'</div>'}
function guideView(id){
  var g=guide(id);if(!g)return notFound();buildNav("g");
  var idx=G.indexOf(g),p=prog(g);
  var h='<div class="crumbs"><a href="#/">Home</a> › '+g.cat+'</div><h1>'+g.emoji+' '+g.title+'</h1><p class="lead">'+g.intro+'</p>'+(g.widget?'<div id="quiz" class="quiz"></div>':'');
  if(g.cat!=="Help"&&p.n)h+='<div class="cap" id="pcap">'+p.c+' of '+p.n+' steps done</div><div class="bar"><i id="pbar" style="width:'+(100*p.c/p.n)+'%"></i></div>';
  if(g.table){h+='<table><thead><tr>'+g.table.head.map(function(x){return '<th>'+x+'</th>'}).join('')+'</tr></thead><tbody>'+g.table.rows.map(function(r){return '<tr>'+r.map(function(x){return '<td>'+x+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table>'}
  (g.code||[]).forEach(function(c){h+='<h3>'+c.t+'</h3><pre><button class="copy" type="button">Copy</button><code>'+esc(c.c)+'</code></pre>'});
  (g.steps||[]).forEach(function(s,i){
    var k=g.id+":"+i,d=!!done[k];
    h+='<section class="step'+(d?' done':'')+'" id="s'+i+'"><header><div class="num">'+(i+1)+'</div><h3>'+s.h+'</h3>'
      +(g.cat!=="Help"?'<label class="chk"><input type="checkbox" data-k="'+k+'" '+(d?'checked':'')+' aria-label="Mark step '+(i+1)+' done"><span>Done</span></label>':'')+'</header>';
    if(s.p)h+='<p>'+s.p+'</p>';
    if(s.list)h+='<ol>'+s.list.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol>';
    if(s.img)h+='<figure><img src="img/'+s.img+'.svg" alt="'+esc(s.cap||s.h)+'" loading="lazy" data-cap="'+esc(s.cap||'')+'"><figcaption>'+(s.cap||'')+' <em>(click the picture to enlarge)</em></figcaption></figure>'+(LEG[s.img]?'<ol class="legend">'+LEG[s.img].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol>':'');
    if(s.win)h+=box('win','🪟 Compared with Windows',s.win);
    if(s.tip)h+=box('tip','💡 Tip',s.tip);
    if(s.warn)h+=box('warn','⚠️ Careful',s.warn);
    h+='</section>';
  });
  if(g.fix&&g.fix.length){h+='<h2>If something goes wrong</h2>'+g.fix.map(function(f){return '<details><summary>'+f.q+'</summary><p>'+f.a+'</p></details>'}).join('')}
  var pv=G[idx-1],nx=G[idx+1];
  h+='<div class="pager"><span>'+(pv?'<a class="btn alt" href="#/g/'+pv.id+'">← '+pv.title+'</a>':'')+'</span><span>'+(nx?'<a class="btn" href="#/g/'+nx.id+'">'+nx.title+' →</a>':'')+'</span></div>';
  main.innerHTML=h;
  [].forEach.call(main.querySelectorAll('.chk input'),function(cb){cb.onchange=function(){
    if(cb.checked)done[cb.dataset.k]=1;else delete done[cb.dataset.k];saveDone();cb.closest('.step').classList.toggle('done',cb.checked);
    var q=prog(g);var b=$('#pbar');if(b)b.style.width=(100*q.c/q.n)+'%';var pc=$('#pcap');if(pc)pc.textContent=q.c+' of '+q.n+' steps done'}});
  [].forEach.call(main.querySelectorAll('.copy'),function(b){b.onclick=function(){var t=b.nextSibling.textContent;
    (navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='Copied ✓'},function(){var r=document.createRange();r.selectNodeContents(b.nextSibling);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Press Ctrl+C'})}});
  if(g.widget==='trayquiz')trayQuiz($('#quiz'));
  document.title=g.title+' · My Computer Guide';
}
function fixView(id){
  var t=T[id];if(!t)return notFound();buildNav("fix");
  var path=[],cur=t.start;
  function render(){
    var n=t.nodes[cur];
    var h='<div class="crumbs"><a href="#/">Home</a> › Troubleshooters</div><h1>🔧 '+t.title+'</h1><p><a class="btn'+(id==='internet'?'':' alt')+'" href="#/fix/internet">Internet</a><a class="btn'+(id==='call'?'':' alt')+'" href="#/fix/call">Video call</a></p>';
    if(typeof n==="string")n=t.nodes[n];
    h+='<div class="q"><p>'+n.q+'</p>';
    if(n.opts)h+=n.opts.map(function(o,i){return '<button class="btn" data-go="'+o[1]+'">'+o[0]+'</button>'}).join('');
    else h+='<button class="btn" data-a="y">Yes</button><button class="btn alt" data-a="n">No</button>';
    h+='</div>';
    if(path.length)h+='<p><button class="btn alt" id="back">← Back</button> <button class="btn alt" id="again">Start over</button></p>';
    main.innerHTML=h;
    [].forEach.call(main.querySelectorAll('[data-go]'),function(b){b.onclick=function(){path.push(cur);cur=b.dataset.go;render()}});
    [].forEach.call(main.querySelectorAll('[data-a]'),function(b){b.onclick=function(){var nx=n[b.dataset.a];path.push(cur);
      if(typeof nx==="string"){cur=nx;render()}else result(nx)}});
    var bk=$('#back');if(bk)bk.onclick=function(){cur=path.pop();render()};var ag=$('#again');if(ag)ag.onclick=function(){path=[];cur=t.start;render()};
  }
  function result(r){
    main.innerHTML='<div class="crumbs"><a href="#/">Home</a> › Troubleshooters</div><h1>🔧 '+t.title+'</h1><div class="ans '+(r.done?'good':'fixit')+'"><b>'+(r.done?'Good news':'Try this')+'</b><p>'+(r.done||r.fix)+'</p></div>'
     +'<p><button class="btn" id="again">Start over</button> <a class="btn alt" href="#/">Home</a></p>';
    $('#again').onclick=function(){path=[];cur=t.start;render()};
  }
  render();document.title=t.title;
}
function cheat(){buildNav("cheat");
  main.innerHTML='<h1>🪟 Windows → Fedora cheat sheet</h1><p class="lead">What you did in Windows, and what to do now.</p><table><thead><tr><th>In Windows</th><th>Now</th></tr></thead><tbody>'
   +window.CHEAT.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'}).join('')+'</tbody></table>';document.title="Windows to Fedora";}
function glossary(){buildNav("glossary");
  main.innerHTML='<h1>📖 Words explained</h1><p class="lead">Plain-English meanings.</p>'+window.GLOSSARY.slice().sort(function(a,b){return a[0].localeCompare(b[0])}).map(function(r){return '<details><summary>'+r[0]+'</summary><p>'+r[1]+'</p></details>'}).join('');document.title="Glossary";}
function notFound(){buildNav("");main.innerHTML='<h1>Page not found</h1><p><a class="btn" href="#/">Go to Home</a></p>'}


/* ---------- "Find the icon" practice game ---------- */
function trayQuiz(host){
  var items=[["wifi","Wi-Fi (internet)","curved lines like a fan"],["volume","Sound","a speaker with waves"],["battery","Battery","a battery shape"],["brightness","Brightness","a sun"],["bluetooth","Bluetooth","an angular shape like a sideways B"],["bell","Notifications","a bell"]];
  var score=0,tries=0,target;
  function round(){
    target=items[Math.floor(Math.random()*items.length)];
    var order=items.slice().sort(function(){return Math.random()-.5});
    host.innerHTML='<h2>🎯 Practice: find the icon</h2><p class="q">Which one is the <b>'+target[1]+'</b> icon?</p><div class="qgrid">'
     +order.map(function(it){return '<button type="button" class="qbtn" data-k="'+it[0]+'" aria-label="'+it[1]+' icon"><img src="img/tray-'+it[0]+'.svg" alt="" width="72" height="72"></button>'}).join('')
     +'</div><div id="qfb" role="status" aria-live="polite"></div><p class="cap">Score: '+score+' right out of '+tries+'</p>';
    [].forEach.call(host.querySelectorAll('.qbtn'),function(b){b.onclick=function(){
      tries++;var ok=b.dataset.k===target[0],picked=items.filter(function(i){return i[0]===b.dataset.k})[0];if(ok)score++;
      host.querySelector('#qfb').innerHTML=ok?'<div class="ans good"><b>Yes!</b> That is '+target[1]+': '+target[2]+'.</div><button class="btn" id="qn" type="button">Next →</button>'
        :'<div class="ans fixit"><b>Not quite.</b> That one is <b>'+picked[1]+'</b> ('+picked[2]+'). The <b>'+target[1]+'</b> icon is '+target[2]+'. Try again.</div>';
      host.querySelector('.cap').textContent='Score: '+score+' right out of '+tries;
      if(ok){[].forEach.call(host.querySelectorAll('.qbtn'),function(x){x.disabled=true});host.querySelector('#qn').onclick=round}}});
  }
  round();
}

/* ---------- router ---------- */
function route(){
  var h=(location.hash||"#/").replace(/^#\/?/,"").split("/");
  try{ if(h[0]==="g")guideView(h[1]); else if(h[0]==="fix")fixView(h[1]||"internet"); else if(h[0]==="cheat")cheat(); else if(h[0]==="glossary")glossary(); else {home();document.title="My Computer Guide"} }
  catch(e){main.innerHTML='<h1>Something went wrong</h1><pre>'+esc(e.message)+'</pre>'}
  window.scrollTo(0,0);hideResults();
}
window.addEventListener("hashchange",route);

/* ---------- search ---------- */
var index=[];
G.forEach(function(g){
  index.push({t:g.title,s:strip(g.blurb),u:"#/g/"+g.id,x:(g.title+" "+g.blurb+" "+g.intro).toLowerCase()});
  (g.steps||[]).forEach(function(s,i){index.push({t:s.h,s:g.title,u:"#/g/"+g.id,x:strip((s.h||"")+" "+(s.p||"")+" "+(s.list||[]).join(" ")+" "+(s.tip||"")+" "+(s.win||"")).toLowerCase()})});
  (g.fix||[]).forEach(function(f){index.push({t:strip(f.q),s:g.title,u:"#/g/"+g.id,x:strip(f.q+" "+f.a).toLowerCase()})});
});
window.GLOSSARY.forEach(function(r){index.push({t:r[0],s:r[1],u:"#/glossary",x:(r[0]+" "+r[1]).toLowerCase()})});
var res=$("#results"),q=$("#q");
function hideResults(){res.hidden=true}
q.addEventListener("input",function(){
  var v=q.value.trim().toLowerCase();if(v.length<2){hideResults();return}
  var words=v.split(/\s+/),out=[];
  index.forEach(function(r){var sc=0;words.forEach(function(w){if(r.t.toLowerCase().indexOf(w)>-1)sc+=3;else if(r.x.indexOf(w)>-1)sc+=1;else sc-=100});if(sc>0)out.push([sc,r])});
  out.sort(function(a,b){return b[0]-a[0]});out=out.slice(0,8);
  res.innerHTML=out.length?out.map(function(o){return '<a href="'+o[1].u+'"><b>'+esc(o[1].t)+'</b><small>'+esc(o[1].s.slice(0,90))+'</small></a>'}).join(''):'<a href="#/"><b>No matches</b><small>Try a different word, like “wifi”, “print” or “camera”.</small></a>';
  res.hidden=false});
q.addEventListener("keydown",function(e){if(e.key==="Escape"){q.value="";hideResults()}if(e.key==="Enter"){var f=res.querySelector("a");if(f)f.click()}});
document.addEventListener("click",function(e){if(!e.target.closest(".search"))hideResults()});
res.addEventListener("click",function(){q.value="";});

/* ---------- lightbox ---------- */
var lb=$("#lightbox");
main.addEventListener("click",function(e){var t=e.target;if(t.tagName==="IMG"&&t.closest("figure")){$("img",lb).src=t.src;$("img",lb).alt=t.alt;$("p",lb).textContent=t.dataset.cap||"";lb.hidden=false}});
lb.addEventListener("click",function(){lb.hidden=true});document.addEventListener("keydown",function(e){if(e.key==="Escape")lb.hidden=true});

route();
})();
