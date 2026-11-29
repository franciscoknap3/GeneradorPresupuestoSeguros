const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
const get=(o,p)=>p.split(".").reduce((a,k)=>a?.[k],o);
const put=(o,p,v)=>{const k=p.split("."),l=k.pop();k.reduce((a,x)=>a[x],o)[l]=v};
const today=()=>new Date().toISOString().slice(0,10);
const PER={mes:["por mes","MENSUAL","mensuales"],trimestre:["por trimestre","TRIMESTRAL","trimestrales"],semestre:["por semestre","SEMESTRAL","semestrales"],año:["por año","ANUAL","anuales"]};
const SANS="Helvetica,Arial,sans-serif",ROUND="'Trebuchet MS','Segoe UI',Verdana,sans-serif",SERIF="Georgia,'Times New Roman',serif";
const FONTS={sans:[SANS,SANS],serif:[SANS,SERIF],round:[ROUND,ROUND]};
const KEY="fakseg_v2";
const DEF=()=>({
 brand:{name:"FakSeguros",slogan:"Asesoramiento y seguros a tu medida",title:"PRESUPUESTO",subtitle:"DE SEGURO",c1:"#14284B",c2:"#2F6DB5",c3:"#C99A2E",logo:"",logoH:54,logoBox:false,showName:true,font:"sans",head:"light",round:10},
 meta:{num:"FS-2026-0147",date:today(),days:7,period:"mes"},
 client:{name:"Juan Pérez",dni:"30.123.456",tel:"+54 9 260 000-0000",loc:"Mendoza"},
 risk:{type:"Automóvil particular",rows:[{k:"Vehículo",v:"Volkswagen Gol Trend"},{k:"Año / Uso",v:"2019 · Particular"},{k:"Dominio",v:"AB 123 CD"}],desc:"Vehículo de uso particular, guardado en garaje cerrado. Conductor principal: el titular. Se busca cobertura contra robo, incendio y daños a terceros."},
 companies:[{n:"IAPSER",logo:""},{n:"Mercantil Andina",logo:""}],
 opts:[
  {name:"Responsabilidad Civil",co:"IAPSER",price:18500,note:"",feats:"Daños a terceros\nDefensa legal\nAsistencia básica 24 hs"},
  {name:"Terceros Completo",co:"Mercantil Andina",price:34900,note:"",feats:"Daños a terceros\nRobo e incendio total\nCristales y cerraduras\nGrúa 200 km\nAsistencia 24 hs"},
  {name:"Todo Riesgo",co:"Mercantil Andina",price:61700,note:"Franquicia: $ 60.000",feats:"Daños a terceros\nDaño total y parcial\nRobo, hurto e incendio\nCristales y neumáticos\nAuto sustituto 7 días"}],
 rec:1,cols:"auto",sum:9500000,show:{sum:true,notes:true,desc:true,valid:true},
 notes:"Presupuesto válido por {dias} días corridos desde su emisión; los valores pueden variar según la compañía.\nLa cobertura definitiva queda sujeta a la póliza emitida y a las condiciones generales de la aseguradora.\nMedios de pago: débito automático, tarjeta de crédito o efectivo en oficina.\nEste presupuesto no constituye una póliza ni una cobertura vigente hasta su contratación.",
 adv:{name:"Francisco Knap",role:"Asesor de seguros · FakSeguros",mat:"Matrícula SSN N.º XXXXX",wa:"+54 9 XXX XXX-XXXX",mail:"contacto@fakseguros.com",web:"",hours:"Lunes a viernes · 9 a 13 y 17 a 21 hs\nCerrado feriados y días no laborables",sign:""}
});
let S=DEF();
try{const j=JSON.parse(localStorage.getItem(KEY)||"null");if(j){S=Object.assign(DEF(),j);["brand","meta","show","adv"].forEach(k=>S[k]=Object.assign(DEF()[k],j[k]))}}catch(e){}
{const o={c1:"#12305a",c2:"#1fa2a6",c3:"#f2b632"},d=DEF().brand;if(["c1","c2","c3"].every(k=>String(S.brand[k]).toLowerCase()===o[k])){["c1","c2","c3","head","round"].forEach(k=>S.brand[k]=d[k])}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const lines=t=>String(t||"").split("\n").map(x=>x.trim()).filter(Boolean);
const num=v=>(v===""||isNaN(Number(v)))?"–":Number(v).toLocaleString("es-AR");
const money=v=>"$ "+num(v);
const fd=d=>{if(!d)return"–";const[y,m,x]=d.split("-");return`${x}/${m}/${y}`};
const plus=(d,n)=>{if(!d)return"";const t=new Date(d+"T12:00:00");t.setDate(t.getDate()+Number(n||0));return t.toISOString().slice(0,10)};
const F=(l,p,t="text",x="")=>`<label>${l}<input type="${t}" data-p="${p}" value="${esc(get(S,p))}" ${x}></label>`;
const T=(l,p,r=3)=>`<label>${l}<textarea rows="${r}" data-p="${p}">${esc(get(S,p))}</textarea></label>`;
const SEL=(l,p,o)=>`<label>${l}<select data-p="${p}">${o.map(([v,t])=>`<option value="${v}" ${String(get(S,p))===String(v)?"selected":""}>${t}</option>`).join("")}</select></label>`;
const CK=(l,p)=>`<label class="chk"><input type="checkbox" data-p="${p}" ${get(S,p)?"checked":""}> ${l}</label>`;
const RG=(l,p,a,b)=>`<label>${l}<input type="range" min="${a}" max="${b}" data-p="${p}" value="${get(S,p)}"></label>`;
const coSel=(p,cur)=>{const l=[...new Set([...S.companies.map(c=>c.n),cur].filter(Boolean))];return`<label>Compañía<select data-p="${p}">${l.map(c=>`<option ${c===cur?"selected":""}>${esc(c)}</option>`).join("")}</select></label>`};
const FILE=(l,k)=>`<label>${l}<input type="file" accept="image/*" data-img="${k}"></label>`;
const ICONS={
 palette:'<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
 image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
 file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8M16 17H8M10 9H8"/>',
 user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
 building:'<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
 shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
 eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
 list:'<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4M12 16h4M8 11h.01M8 16h.01"/>',
 contact:'<path d="M16 2v2M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2M8 2v2"/><circle cx="12" cy="11" r="3"/><rect x="3" y="4" width="18" height="18" rx="2"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',up:'<path d="m18 15-6-6-6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',plus:'<path d="M5 12h14M12 5v14"/>'
};
const I=n=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
const D=(ic,t,b,o)=>`<details ${o?"open":""}><summary>${I(ic)}${t}</summary>${b}</details>`;

function form(){
 const open=[...document.querySelectorAll("#form details")].map(d=>d.open);
 const b=S.brand,n=S.opts.length;
 $("#form").innerHTML=[
 D("palette","Diseño y colores",`${F("Nombre de la empresa","brand.name")}${F("Eslogan","brand.slogan")}<div class="g2">${F("Título","brand.title")}${F("Subtítulo","brand.subtitle")}</div>
  <div class="gc"><label>Principal<input type="color" data-p="brand.c1" value="${b.c1}"></label><label>Acento<input type="color" data-p="brand.c2" value="${b.c2}"></label><label>Detalle<input type="color" data-p="brand.c3" value="${b.c3}"></label></div>
  <div class="g2">${SEL("Tipografía","brand.font",[["sans","Moderna"],["serif","Elegante"],["round","Redondeada"]])}${SEL("Encabezado","brand.head",[["light","Claro"],["grad","Degradado"],["solid","Sólido"]])}</div>${RG("Redondeo de esquinas","brand.round",0,24)}`,1),
 D("image","Logo del productor",`${FILE("Subir logo (PNG, JPG o SVG)","logo:0")}${b.logo?`<div class="thumb"><img src="${b.logo}" alt=""></div><button class="btn tx" data-act="nologo" style="margin-top:8px">Quitar logo</button>`:""}
  ${RG("Tamaño del logo","brand.logoH",30,100)}${CK("Logo sobre recuadro blanco (si tiene fondo blanco)","brand.logoBox")}${CK("Mostrar nombre y eslogan junto al logo","brand.showName")}`),
 D("file","Datos del presupuesto",`<div class="g3">${F("N.º","meta.num")}${F("Emisión","meta.date","date")}${F("Validez (días)","meta.days","number",'min="1"')}</div>${SEL("Período de los valores","meta.period",[["mes","Mensual"],["trimestre","Trimestral"],["semestre","Semestral"],["año","Anual"]])}`),
 D("user","Cliente",`${F("Nombre","client.name")}<div class="g2">${F("DNI","client.dni")}${F("Teléfono","client.tel")}</div>${F("Localidad","client.loc")}`),
 D("car","Riesgo a asegurar",`${F("Tipo de seguro / riesgo","risk.type")}
  ${S.risk.rows.map((r,i)=>`<div class="row"><label>Dato<input data-p="risk.rows.${i}.k" value="${esc(r.k)}"></label><label>Valor<input data-p="risk.rows.${i}.v" value="${esc(r.v)}"></label><button class="btn x" data-act="delrow" data-i="${i}" aria-label="Quitar dato">${I("x")}</button></div>`).join("")}
  <button class="btn add" data-act="addrow">${I("plus")}Agregar dato</button>${T("Descripción del riesgo","risk.desc",5)}`),
 D("building","Compañías y logos",`${S.companies.map((c,i)=>`<div class="opt"><div class="row"><span class="th">${c.logo?`<img src="${c.logo}" alt="Logo de ${esc(c.n)}">`:"Sin logo"}</span><b style="flex:1">${esc(c.n)}</b><button class="btn x" data-act="delco" data-i="${i}" aria-label="Quitar compañía">${I("x")}</button></div>${FILE("Subir logo de la compañía","co:"+i)}${c.logo?`<button class="btn tx" data-act="nocolo" data-i="${i}" style="margin-top:6px">Quitar logo</button>`:""}</div>`).join("")}
  <div class="row" style="margin-top:10px"><label>Nueva compañía<input id="newco" placeholder="Ej: Sancor Seguros"></label><button class="btn" data-act="addco">${I("plus")}Agregar</button></div>`,1),
 D("shield",`Opciones de cobertura (${n})`,`${S.opts.map((o,i)=>`<div class="opt"><div class="row"><label>Nombre del plan<input data-p="opts.${i}.name" value="${esc(o.name)}"></label><button class="btn sq" data-act="up" data-i="${i}" aria-label="Subir opción" ${i===0?"disabled":""}>${I("up")}</button><button class="btn sq" data-act="down" data-i="${i}" aria-label="Bajar opción" ${i===n-1?"disabled":""}>${I("down")}</button>${n>1?`<button class="btn x" data-act="delopt" data-i="${i}" aria-label="Quitar opción">${I("x")}</button>`:""}</div>
  <div class="g2">${coSel(`opts.${i}.co`,o.co)}${F("Precio ($)",`opts.${i}.price`,"number",'min="0"')}</div>${F("Nota del plan (ej: franquicia)",`opts.${i}.note`)}${T("Coberturas (una por línea)",`opts.${i}.feats`,5)}
  <label class="chk"><input type="radio" name="rec" data-rec="${i}" ${S.rec===i?"checked":""}> Recomendada / elegida</label></div>`).join("")}
  ${n<12?`<button class="btn add" data-act="addopt">${I("plus")}Agregar opción</button>`:""}
  <div class="g2">${SEL("Columnas por fila","cols",[["auto","Automático (3 por hoja)"],["1","1"],["2","2"],["3","3"]])}${F("Suma asegurada ($)","sum","number",'min="0"')}</div>`,1),
 D("eye","Secciones visibles",`${CK("Descripción del riesgo","show.desc")}${CK("Resumen con total","show.sum")}${CK("Condiciones y observaciones","show.notes")}${CK("Fecha de validez","show.valid")}`),
 D("list","Condiciones",T("Una por línea (usá {dias} para la validez)","notes",6)),
 D("contact","Asesor y contacto",`${F("Nombre","adv.name")}${F("Cargo","adv.role")}${F("Matrícula","adv.mat")}<div class="g2">${F("WhatsApp","adv.wa")}${F("Email","adv.mail")}</div>${F("Web / Instagram","adv.web")}${T("Horario (una línea por renglón)","adv.hours",3)}
  ${FILE("Firma o sello (opcional)","sign:0")}${S.adv.sign?`<div class="thumb"><img src="${S.adv.sign}" alt=""></div><button class="btn tx" data-act="nosign" style="margin-top:8px">Quitar firma</button>`:""}`)
 ].join("");
 document.querySelectorAll("#form details").forEach((d,i)=>{if(open[i]!==undefined)d.open=open[i]});
}

function preview(){
 const b=S.brand,m=S.meta,a=S.adv,box=$("#sheets"),sel=S.opts[S.rec]||S.opts[0],P=PER[m.period]||PER.mes;
 const perPage=S.cols==="auto"?3:Math.min(3,Math.max(1,+S.cols));
 const ft=FONTS[b.font]||FONTS.sans;
 const logo=b.logo?`<span class="lgw ${b.logoBox?"box":""}"><img src="${b.logo}" alt="" style="height:${+b.logoH||54}px"></span>`:`<svg viewBox="0 0 38 46"><path d="M0 6L19 0L38 6V26C38 40 19 46 19 46C19 46 0 40 0 26Z" fill="${esc(b.head==="light"?b.c1:"#fff")}"/><text x="19" y="31" text-anchor="middle" fill="${esc(b.head==="light"?"#fff":b.c1)}" font-size="22" font-weight="700" font-family="Helvetica,Arial,sans-serif">${esc((b.name||"F")[0].toUpperCase())}</text></svg>`;
 const kv=(k,v)=>`<div class="kv"><span>${esc(k)}</span><b>${esc(v)}</b></div>`;
 const lg=nm=>{const c=S.companies.find(x=>x.n===nm);return c&&c.logo?`<img src="${c.logo}" alt="">`:""};
 const dark=b.head==="grad"||b.head==="solid",bg=b.head==="grad"?`linear-gradient(115deg,${b.c1} 50%,${b.c2})`:b.c1,hs=dark?` style="background:${bg}"`:"",hc=dark?" dark":"";

 const pages=[];
 for(let i=0;i<S.opts.length;i+=perPage){
  pages.push(S.opts.slice(i,i+perPage).map((o,idx)=>({o,origIdx:i+idx})));
 }
 if(!pages.length)pages.push([]);
 const totalPages=pages.length;

 const footerHTML=(pg)=>`<div class="ft"><div><small>Tu asesor</small><b>${esc(a.name)}</b><div class="a">${esc(a.role)}</div>${a.mat?`<div class="a">${esc(a.mat)}</div>`:""}</div><div><small>Contacto</small>${a.wa?"WhatsApp: "+esc(a.wa)+"<br>":""}${esc(a.mail)}${a.web?"<br>"+esc(a.web):""}</div><div class="r"><small>Horario de atención</small>${lines(a.hours).map(esc).join("<br>")}${totalPages>1?`<div class="pgnum">Página ${pg} de ${totalPages}</div>`:""}</div></div>`;

 const cardsHTML=(items,cols)=>`<div class="cards" style="grid-template-columns:repeat(${cols},1fr)">${items.map(({o,origIdx})=>`<div class="card ${origIdx===S.rec?"rec":""}"><span class="band">${origIdx===S.rec?"Opción recomendada<i></i>":"Opción "+(origIdx+1)}</span><div class="in"><h4>${esc(o.name)}</h4><div class="co">${lg(o.co)}<small>${esc(o.co)}</small></div><div class="pb"><div class="pr"><sup>$</sup>${num(o.price)}</div><small>${P[0]}</small>${o.note?`<span class="nb">${esc(o.note)}</span>`:""}</div><ul>${lines(o.feats).map(x=>`<li><i class="ck"></i>${esc(x)}</li>`).join("")}</ul></div></div>`).join("")}</div>`;

 box.innerHTML=pages.map((items,pIdx)=>{
  const isFirst=pIdx===0;
  const isLast=pIdx===totalPages-1;
  const cols=S.cols==="auto"?Math.min(3,Math.max(1,items.length)):Math.min(3,+S.cols);

  const headerHTML=isFirst
   ?`<div class="sh${hc}"${hs}><div class="brand">${logo}${b.showName===false?"":`<div><b>${esc(b.name)}</b><small>${esc(b.slogan)}</small></div>`}</div><div class="tr"><h2>${esc(b.title)}</h2><span>${esc(b.subtitle)}</span><dl class="meta"><dt>N.º</dt><dd>${esc(m.num)}</dd><dt>Emisión</dt><dd>${fd(m.date)}</dd>${S.show.valid?`<dt>Válido hasta</dt><dd>${fd(plus(m.date,m.days))}</dd>`:""}</dl></div></div>`
   :`<div class="sh sh-cont${hc}"${hs}><div class="brand">${logo}${b.showName===false?"":`<div><b>${esc(b.name)}</b><small>Cotización para ${esc(S.client.name)} · ${esc(S.risk.type)}</small></div>`}</div><div class="tr"><h2>${esc(b.title)}</h2><dl class="meta"><dt>N.º</dt><dd>${esc(m.num)}</dd><dt>Hoja</dt><dd>${pIdx+1} de ${totalPages}</dd></dl></div></div>`;

  const clientBlock=isFirst?`<div class="two">
   <div class="bx"><h5>Datos del cliente</h5>${kv("Nombre",S.client.name)}${kv("DNI",S.client.dni)}${kv("Teléfono",S.client.tel)}${kv("Localidad",S.client.loc)}</div>
   <div class="bx"><h5>Datos del riesgo</h5>${kv("Tipo",S.risk.type)}${S.risk.rows.filter(r=>r.k||r.v).map(r=>kv(r.k,r.v)).join("")}</div></div>
   ${S.show.desc&&S.risk.desc.trim()?`<div class="bx desc"><h5>Descripción del riesgo</h5>${esc(S.risk.desc.trim())}</div>`:""}`:"";

  const sectionTitle=isFirst
   ?`<div class="st">Opciones de cobertura<small>Valores ${P[2]} en pesos argentinos (ARS)</small></div><div class="ul"></div>`
   :`<div class="st" style="margin-top:4px">Más opciones de cobertura (${pIdx*perPage+1} a ${pIdx*perPage+items.length} de ${S.opts.length})<small>Valores ${P[2]} en pesos argentinos (ARS)</small></div><div class="ul"></div>`;

  const bottomBlock=isLast?`
   ${S.show.sum?`<div class="sum"><div><small>Plan seleccionado</small><b>${esc(sel.name)}</b></div><div><small>Compañía</small><b>${esc(sel.co)}</b></div><div><small>Suma asegurada</small><b>${money(S.sum)}</b></div><div class="tot"><small>Total ${P[1].toLowerCase()}</small><b>${money(sel.price)}</b></div></div>`:""}
   ${S.show.notes||a.sign?`<div class="nt"><div>${S.show.notes?`<h3>Condiciones y observaciones</h3><ul>${lines(S.notes).map(x=>`<li>${esc(x.replace(/\{dias\}/g,m.days))}</li>`).join("")}</ul>`:""}</div>${a.sign?`<div class="sg"><img src="${a.sign}" alt=""><i>${esc(a.name)}</i></div>`:""}</div>`:""}`
   :`<div class="cont-hint">Continúa en la página ${pIdx+2} con más alternativas y condiciones generales →</div>`;

  return `<div class="sheet">${headerHTML}<div class="body">${clientBlock}${sectionTitle}${cardsHTML(items,cols)}${bottomBlock}</div>${footerHTML(pIdx+1)}</div>`;
 }).join("");

 document.querySelectorAll(".sheet").forEach(sh=>{
  [["--c1",b.c1],["--c2",b.c2],["--c3",b.c3],["--c2t",rgba(b.c2,.16,true)],["--c1s",rgba(b.c1,.18)],["--f",ft[0]],["--fh",ft[1]],["--r",b.round+"px"]].forEach(([k,v])=>sh.style.setProperty(k,v));
 });
 document.documentElement.style.setProperty("--ac",b.c1);
 fit();
}
function rgba(h,a,solid){const m=String(h).replace("#","").match(/^([0-9a-f]{6})$/i);if(!m)return solid?"#eef1f5":"rgba(0,0,0,.12)";const n=parseInt(m[1],16),r=n>>16,g=n>>8&255,bl=n&255;return solid?`rgb(${Math.round(255-(255-r)*a)},${Math.round(255-(255-g)*a)},${Math.round(255-(255-bl)*a)})`:`rgba(${r},${g},${bl},${a})`}
function fit(){
 const st=$("#stage"),sc=$("#scaler"),k=Math.min(1,st.clientWidth/794);
 sc.style.transform=`scale(${k})`;
 st.style.height=($("#sheets").offsetHeight*k)+"px";
}
addEventListener("resize",fit);
function setView(v){document.body.dataset.view=v;document.querySelectorAll(".tabs .btn").forEach(b=>b.classList.toggle("on",b.dataset.v===v));fit()}
function img(file,mx,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onerror=()=>cb(r.result);im.onload=()=>{if(!im.width)return cb(r.result);const k=Math.min(1,mx[0]/im.width,mx[1]/im.height),c=document.createElement("canvas");c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext("2d").drawImage(im,0,0,c.width,c.height);cb(c.toDataURL("image/png"))};im.src=r.result};r.readAsDataURL(file)}

const F_=$("#form");
F_.addEventListener("input",e=>{const t=e.target;if(t.dataset.p){put(S,t.dataset.p,t.type==="checkbox"?t.checked:t.value);save();preview()}});
F_.addEventListener("change",e=>{const t=e.target,f=t.files&&t.files[0];
 if(t.dataset.rec!==undefined){S.rec=+t.dataset.rec;save();preview()}
 if(f&&t.dataset.img){const[k,i]=t.dataset.img.split(":");img(f,k==="co"?[300,120]:k==="logo"?[600,300]:[400,160],d=>{if(k==="logo")S.brand.logo=d;else if(k==="co")S.companies[+i].logo=d;else S.adv.sign=d;save();form();preview()})}});
document.addEventListener("click",e=>{const t=e.target.closest("[data-act]");if(!t)return;const i=+t.dataset.i,a=t.dataset.act;
 if(a==="addrow")S.risk.rows.push({k:"",v:""});
 else if(a==="delrow")S.risk.rows.splice(i,1);
 else if(a==="addco"){const v=$("#newco").value.trim();if(!v)return;if(!S.companies.some(c=>c.n===v))S.companies.push({n:v,logo:""})}
 else if(a==="delco")S.companies.splice(i,1);
 else if(a==="nocolo")S.companies[i].logo="";
 else if(a==="addopt"){if(S.opts.length<12)S.opts.push({name:"Nueva opción",co:(S.companies[0]||{}).n||"",price:0,note:"",feats:"Cobertura 1\nCobertura 2"})}
 else if(a==="delopt"){S.opts.splice(i,1);if(S.rec>=S.opts.length)S.rec=S.opts.length-1}
 else if(a==="up"||a==="down"){const j=a==="up"?i-1:i+1;if(j<0||j>=S.opts.length)return;[S.opts[i],S.opts[j]]=[S.opts[j],S.opts[i]];if(S.rec===i)S.rec=j;else if(S.rec===j)S.rec=i}
 else if(a==="nologo")S.brand.logo="";
 else if(a==="nosign")S.adv.sign="";
 else if(a==="reset"){if(!confirm("¿Restablecer todos los datos al ejemplo?"))return;S=DEF()}
 else if(a==="tab"){setView(t.dataset.v);scrollTo(0,0);return}
 else if(a==="print"){setView("view");setTimeout(()=>window.print(),80);return}
 else if(a==="pdf"){pdf(false);return}
 else if(a==="wa"){pdf(true);return}
 save();form();preview()});

function buildWaMessage(){
 const sel=S.opts[S.rec]||S.opts[0];
 const P=PER[S.meta.period]||PER.mes;
 const veh=S.risk.rows.map(r=>r.v).filter(Boolean).join(" · ");
 return `Hola ${S.client.name||""}! 👋 Te comparto el presupuesto de seguro N.º *${S.meta.num}*`
  +(veh?` para *${veh}*`:` (${S.risk.type})`)
  +(sel?`.\n✅ Opción recomendada: *${sel.name}* (${sel.co}) — *${money(sel.price)}* ${P[0]}.`:"")
  +(S.show.valid?`\n📅 Válido hasta el ${fd(plus(S.meta.date,S.meta.days))}.`:"")
  +`\n\nAdjunto el detalle completo en PDF.`;
}

function formatWaPhone(raw){
 let d=String(raw||"").replace(/\D+/g,"");
 if(!d)return"";
 if(d.startsWith("0"))d=d.slice(1);
 if(d.length===10)d="549"+d;
 else if(d.startsWith("54")&&!d.startsWith("549")&&d.length===12)d="549"+d.slice(2);
 return d;
}

async function generatePdfDoc(){
 const sheets=[...document.querySelectorAll(".sheet")];
 const docPdf=new window.jspdf.jsPDF({unit:"mm",format:"a4",orientation:"portrait"});
 for(let idx=0;idx<sheets.length;idx++){
  const cv=await html2canvas(sheets[idx],{scale:2,useCORS:true,backgroundColor:"#ffffff",windowWidth:1400,
   onclone:d=>{
    d.body.dataset.view="view";
    const sc=d.getElementById("scaler"),st=d.getElementById("stage");
    sc.style.transform="none";sc.style.width="auto";st.style.cssText="overflow:visible;height:auto";
    d.querySelectorAll(".sheet").forEach(s=>{s.style.boxShadow="none";s.style.margin="0"});
   }});
  if(idx>0)docPdf.addPage();
  docPdf.addImage(cv.toDataURL("image/jpeg",.95),"JPEG",0,0,210,297);
 }
 return docPdf;
}

async function pdf(shareWa=false){
 const nm=(S.client.name||"cliente").replace(/[^\w\- ]+/g,"").trim().replace(/ +/g,"_");
 const fileName=`Presupuesto_${S.meta.num}_${nm}.pdf`;
 if(!window.html2canvas||!window.jspdf){window.print();return}
 const btn=document.querySelector(shareWa?'[data-act="wa"]':'[data-act="pdf"]'),lb=btn.querySelector("span")||btn,txt=lb.textContent,y=scrollY;
 lb.textContent=shareWa?"Preparando WhatsApp…":"Generando PDF…";btn.disabled=true;scrollTo(0,0);
 try{
  await new Promise(r=>setTimeout(r,200));
  const docPdf=await generatePdfDoc();

  if(shareWa){
   const blob=docPdf.output("blob");
   const file=new File([blob],fileName,{type:"application/pdf"});
   const msg=buildWaMessage();

   // 1) Si el navegador/dispositivo soporta compartir archivos directamente (celular / tablets / Safari / Edge)
   if(navigator.canShare && navigator.canShare({files:[file]})){
    await navigator.share({
     files:[file],
     title:`Presupuesto ${S.meta.num}`,
     text:msg
    });
    return;
   }

   // 2) En PC de escritorio: copia el PDF al portapapeles si es compatible, o lo deja listo y abre WhatsApp Web directo al número del cliente
   const phone=formatWaPhone(S.client.tel);
   const waUrl=`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
   let copied=false;
   try{
    if(navigator.clipboard && window.ClipboardItem){
     await navigator.clipboard.write([new ClipboardItem({"application/pdf":blob})]);
     copied=true;
    }
   }catch(err){}

   if(copied){
    alert("¡PDF copiado en memoria! Se abrirá WhatsApp: solo presioná Ctrl+V (o Pegar) en el chat del cliente para enviarlo.");
   }else{
    // Si el navegador de PC bloquea adjuntar archivos por URL por seguridad, ofrece descarga directa para arrastrar al chat
    docPdf.save(fileName);
    alert("Tu navegador de escritorio no permite adjuntar archivos automáticamente a WhatsApp Web por seguridad. El PDF se guardó para que lo arrastres directo al chat que se abrirá ahora.");
   }
   window.open(waUrl,"_blank","noopener");
  }else{
   docPdf.save(fileName);
  }
 }catch(e){
  if(e?.name!=="AbortError"){console.error(e);if(!shareWa)window.print();}
 }
 finally{scrollTo(0,y);lb.textContent=txt;btn.disabled=false}
}
form();preview();
