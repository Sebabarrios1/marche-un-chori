// Panel de prueba. Solo se carga fuera de la dirección real (ver PRUEBA en index.html).
{
const J=window.juego,G=J.G,$=i=>document.getElementById(i);
const css=document.createElement('style');css.textContent=`
#pbtn{position:fixed;width:auto;margin:0;right:6px;bottom:6px;z-index:90;height:38px;padding:0 14px;border:2px solid #fff;border-radius:19px;background:#1c6fae;color:#fff;font:800 14px Figtree,system-ui,sans-serif;opacity:.9}
#ppan{position:fixed;inset:0;z-index:91;background:#1a0b33cc;display:flex;align-items:flex-end;justify-content:center}#ppan[hidden]{display:none}
#ppan>div{width:min(100%,440px);max-height:88%;overflow:auto;background:#fff4dc;color:#2a1430;border-radius:20px 20px 0 0;padding:14px 16px 20px;font:600 15px/1.35 Figtree,system-ui,sans-serif}
#ppan h2,#ppan h3{color:#2a1430;text-align:left}#ppan p{text-align:left}#ppan h2{margin:0;font-size:20px}#ppan h3{margin:14px 0 6px;font-size:15px}#ppan p{margin:4px 0 0;font-size:14px}
#ppan .f{display:flex;flex-wrap:wrap;gap:7px}#ppan button{width:auto;margin:0;flex:0 1 auto;min-height:42px;padding:0 13px;border:0;border-radius:12px;background:#4a2a72;color:#fff;font:700 14px Figtree,system-ui,sans-serif}
#ppan .r{background:#d8362c}#ppan .g{background:#2f8f5b}#ppan .top{display:flex;justify-content:space-between;align-items:center}
#pn{min-width:92px;align-self:center;text-align:center;font-size:17px;font-weight:800}`;document.head.append(css);
const b=document.createElement('button');b.id='pbtn';b.textContent='Prueba';
const p=document.createElement('div');p.id='ppan';p.hidden=true;
const NOV=[['mosquitos','Mosquitos'],['perro','Perro'],['robo','Ladrón'],['insp','Bromatología'],['calor','Ola de calor'],['pico','Hora pico'],['app','Pedido por la app'],['gas','Garrafa vacía']];
p.innerHTML=`<div><div class="top"><h2>Panel de prueba</h2><button class="g" data-x="cierra">Cerrar</button></div><p>Nada de lo que hagas acá toca el juego real ni el ranking.</p>
<h3>Ir a una noche</h3><div class="f"><button data-x="menos">−</button><span id="pn"></span><button data-x="mas">+</button><button class="r" data-x="ir">Jugar esa noche</button><button data-x="galpon">Ver su galpón</button></div>
<h3>Que aparezca ahora</h3><div class="f">${NOV.map(([k,n])=>`<button data-e="${k}">${n}</button>`).join('')}</div>
<h3>Caja y mejoras</h3><div class="f"><button data-x="plata">Sumar $50.000</button><button data-x="todo">Tener todas las mejoras</button><button data-x="nada">Quitar todas</button></div>
<h3>Otros</h3><div class="f"><button data-x="fin">Terminar la noche</button><button data-x="primera">Ver las presentaciones de nuevo</button><button data-x="borra">Empezar de cero</button></div><p id="pav" role="status"></p></div>`;
document.body.append(b,p);
let n=J.PT.noche,pausaba=0;const pinta=t=>{$('pn').textContent='Noche '+n;$('pav').textContent=t||`Caja: $${J.PT.caja.toLocaleString('es-AR')}`};
const abre=()=>{n=G.fase==='juego'?G.noche:J.PT.noche;pausaba=G.pausa;G.pausa=1;pinta();p.hidden=false},cierra=()=>{p.hidden=true;G.pausa=pausaba};
const limpio=()=>{for(const i of['inicio','fin','tienda','armar','pausa','radio','foto','rank','cuenta'])if($(i))$(i).hidden=true};
const juega=()=>{limpio();G.tut=null;J.arranca();G.pausa=0;p.hidden=true};
const vivo=()=>{if(G.fase!=='juego'||G.tut)juega();else cierra();G.pausa=0;if($('pausa'))$('pausa').hidden=true;if(G.prev){G.rego=1;J.abrePuesto()}};
const EV={mosquitos(){G.per=null;J.mosquitos()},perro(){G.mos=null;if(!Object.keys(G.co).some(k=>/^p\d/.test(k)&&G.co[k]))G.co.p0={k:'chori',l:[0,0],s:0};J.perro()},robo(){G.mos=G.per=null;if(G.plata<3000)G.plata=6000;J.robo()},insp(){G.insp=.1},calor(){G.calor=1;G.prox=.5},pico(){G.pi=G.lleg;G.prox=.1},app(){G.rep=null;J.pideRep()},gas(){J.PT.gas=.03}};
const EN={calor:4,app:7,gas:4,insp:6,pico:3};
const X={cierra,menos(){n=Math.max(1,n-1);pinta()},mas(){n++;pinta()},ir(){J.PT.noche=n;J.PT.gas=1;J.guardaP();juega()},galpon(){J.PT.noche=n;J.guardaP();limpio();G.fase='menu';G.pausa=0;p.hidden=true;J.abreTienda()},
 plata(){J.PT.caja+=50000;J.guardaP();pinta()},todo(){for(const t of J.TIENDA)if(t[0]!=='repuesto')J.PT.tiene[t[0]]=t[3].length;J.PT.seca=0;J.guardaP();pinta('Listo, tenés todo. Se ve al empezar una noche.')},nada(){J.PT.tiene={};J.guardaP();pinta('Listo, sin mejoras.')},
 fin(){vivo();if(!G.pun.length){G.pun=[88,91];G.rap=[.8];G.ok=8;G.plata=G.plata||9000}Object.assign(G,{rob:null,mos:null,noti:null,rep:null,repN:0,lleg:999,n:999,fila:[null,null,null]})},
 primera(){for(const k of['lad','rob','mos','per'])delete J.visto[k];J.guarda();pinta('El ladrón, el perro y los mosquitos se presentan como la primera vez.')},
 borra(){Object.assign(J.PT,J.PT0());J.guardaP();n=1;pinta('Partida de prueba en cero.')}};
b.onclick=abre;p.onclick=e=>{if(e.target===p)return cierra();const t=e.target.closest('button');if(!t)return;if(t.dataset.x)return X[t.dataset.x]();const k=t.dataset.e;if((EN[k]||1)>(G.fase==='juego'?G.noche:J.PT.noche)){J.PT.noche=EN[k];J.guardaP();juega()}vivo();setTimeout(EV[k],400)};
}
