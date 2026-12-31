// Panel de prueba. Solo se carga fuera de la dirección real (ver PRUEBA en index.html).
{
const J=window.juego,G=J.G,$=i=>document.getElementById(i);
const css=document.createElement('style');css.textContent=`
#pbtn{position:fixed;width:auto;margin:0;left:max(2px,calc(50vw - 40vh));top:2px;z-index:90;height:42px;width:42px;min-height:0;padding:0;border:2px solid #fff;border-radius:21px;background:#1c6fae;color:#fff;font:800 13px Figtree,system-ui,sans-serif}
#ppan{position:fixed;inset:0;z-index:91;background:#1a0b33e6;display:flex;justify-content:center}#ppan[hidden],#ppan [hidden]{display:none!important}
#ppan>div{width:min(100%,440px);overflow:auto;background:#fff4dc;color:#2a1430;padding:16px 16px 28px;font:600 16px/1.4 Figtree,system-ui,sans-serif}
#ppan h2{margin:0 0 4px;font:800 23px/1.15 Figtree,system-ui,sans-serif;color:#2a1430;text-align:left}#ppan p,#ppan ol{margin:0 0 12px;text-align:left;font-size:16px}#ppan ol{padding-left:22px}#ppan li{margin:0 0 8px}
#ppan button{width:auto;margin:0;min-height:48px;padding:0 16px;border:0;border-radius:13px;background:#4a2a72;color:#fff;font:800 16px Figtree,system-ui,sans-serif}
#ppan .op{display:block;width:100%;margin:0 0 9px;padding:11px 14px;background:#fff;color:#2a1430;text-align:left;box-shadow:0 3px 0 #e2cc9c}#ppan .op span{display:block;font-weight:600;font-size:14px;color:#6b4a66}
#ppan .r{background:#d8362c;width:100%;margin-bottom:9px}#ppan .s{background:#eadfc6;color:#2a1430;width:100%;margin-bottom:9px}
#ppan .f{display:flex;gap:9px;align-items:center;justify-content:center;margin:0 0 12px}#pn{min-width:120px;text-align:center;font-size:20px;font-weight:800}`;document.head.append(css);
const TODO=()=>Object.fromEntries(J.TIENDA.filter(t=>t[0]!=='repuesto').map(t=>[t[0],t[3].length])),ensucia=n=>{for(let i=0;i<n;i++)J.mancha()};
const carne=()=>{if(!Object.keys(G.co).some(k=>/^p\d/.test(k)&&G.co[k]))G.co.p0={k:'chori',l:[0,0],s:0}};
// título, resumen, pasos, noche, mejoras, qué pasa al empezar
const alFinal=r=>{let k=G.lleg;const F=n=>{const T=J.nivel()[0],a=Math.round(T*.2),e=a+1,f=e+Math.max(2,Math.round(T*.22));return f+1};k=F();G.fp=3;G.lleg=k;G.n=k-G.fila.filter(Boolean).length;G.mar=r;G.golT=99;G.colN=[];G.pelN=0;G.prox=.2};
const P=[
 ['Jefe de la cancha: el Chori Bravo','Nuevo. El choripán gigante',['Tira rodajas de a dos: ponete en el medio para tapar las dos.','Embiste: levantá la tabla justo antes del golpe y queda mareado.','Escupe chimichurri: limpiá la pantalla con el dedo mientras te cubrís.','Tocalo para tirarle comida. Cuando se cansa, vale doble.'],12,{vallas:1},()=>J.jefeChori(),2,1],
 ['La mudanza completa','Requisitos, jefe, mapa y viaje',['En el galpón mirá el cartel de la mudanza: ya cumplís todo.','Tocá "Enfrentar a Doble Furia" y ganale.','En el mapa podés tocar cada lugar. Después salí a la ruta.','En el viaje, tocá la pantalla para la bocina.'],8,{mosq:1,garrafota:1},()=>{},3],
 ['Solo el mapa y el viaje','Sin pelear',['Tocá los lugares del mapa.','Después tocá "¡A la ruta!".'],8,{mosq:1,garrafota:1},()=>J.ganaViaje(),2],
 ['La cancha: una noche entera','Con el partido de fondo',['Fijate en el cartel: va marcando el partido.','Al preparar la comida, elegí la tanda a la izquierda: ×1, ×2, ×3 o ×4.','Mientras se juega viene poca gente: adelantá choris.','En el entretiempo salen algunos y al final, todos.'],9,{},null,0,1],
 ['La cancha: ganó el Chimi','La salida con hambre',['Salen todos juntos y contentos.','Tienen que pedir más tandas grandes.'],9,{plancha:1},()=>alFinal([2,0]),0,1],
 ['La cancha: perdió el Chimi','La salida amargada',['Salen con pedidos más chicos.','Si te sale muy bien, dejan más propina. Si no, no perdés nada.'],9,{plancha:1},()=>alFinal([0,1]),0,1],
 ['La cancha: ¡cuidado!','El pelotazo',['Tocá la pelota para devolverla de un tablazo.','Repetila y deslizá el dedo sobre la pelota: la pinchás con el cuchillo.','Repetila sin hacer nada y mirá qué pasa.'],9,{},()=>{G.pelN=1;J.pelotazo()},0,1],
 ['La cancha: el pogo','Solo de fondo',['Pasa una banda saltando por atrás de los clientes.','No hay que hacer nada: es para mirar. También sale después de cada gol.'],9,{},()=>{G.pogT=0},0,1],
 ['La cancha: se cuela uno','Mandalo al fondo',['Se mete un hincha entre la gente.','Tocalo antes de que los demás se cansen.'],9,{},()=>J.colado(),0,1],
 ['Jefe final: la hamburguesa','Doble Furia, el jefe de la costanera',['Tocala para tirarle comida.','Cuando ataca, apretá la mitad de abajo y mové la tabla para cubrirte de los pepinos y del kétchup.','Después de atacar queda cansada: ahí cada golpe vale doble.','Tenés cinco corazones. A mitad de vida se enoja y ataca más rápido.'],7,{},()=>J.jefeBurger(),2],
 ['Mosquitos','Los espantás a ojotazos',['Aparecen tres mosquitos arriba de la cocina.','Tocá cada uno para tirarle una ojota.'],3,{},()=>J.mosquitos()],
 ['Mosquitera eléctrica','Ya comprada, para ver cómo queda',['Mirá la lámpara violeta, a la izquierda del mostrador.','Cada tanto fríe un mosquito, y no tiene que venir ninguno grande.'],5,{mosq:1}],
 ['Ola de calor','Muchos piden solo bebida',['Fijate en el fondo anaranjado y en los clientes transpirados.','La mitad tiene que pedir solo una bebida.'],8,{}],
 ['Pedido por celular','Chorivolando, la app de reparto',['Suena el celular del mostrador: tocá Aceptar.','Cociná lo que pide, como con cualquier cliente.','Cuando esté todo, tocá Embolsar.','Pasa el repartidor y te llega la calificación.'],7,{},()=>J.pideRep()],
 ['Bromatología','Limpiá antes de que llegue',['El mostrador arranca sucio: frotá las manchas con el dedo.','A los 25 segundos llega el inspector.','Limpio ganás $1.500. Repetila sin limpiar y te cobra la multa.'],6,{},()=>{G.plata=5000;ensucia(6);G.insp=25}],
 ['Ladrón','Sacalo a chorizazos',['Tocá al ladrón o deslizá hacia él para tirarle comida.','Con tres aciertos se va.'],5,{},()=>{G.plata=6000;J.robo()}],
 ['Perro','Hacele yuyu',['Hay un chorizo en la plancha y el perro lo quiere.','Tocalo antes de que llegue a la carne.'],3,{},()=>{carne();J.perro()}],
 ['Hora pico','Caen varios clientes juntos',['Al ratito de empezar se llena la fila.','Fijate si llegás a atender a todos.'],8,{},()=>{G.pi=G.lleg;G.prox=.1}],
 ['Garrafa vacía','Se corta el fuego',['La cocina se queda sin gas.','Tocá la garrafa, a la derecha de Bebida, y cambiala.'],4,{},()=>{carne();J.PT.gas=.01}],
 ['El carri con todo comprado','Cómo se ven las mejoras juntas',['Regá las plantitas y abrí el puesto.','Fijate que nada tape a nada.'],9,'todo',null,1]];
const b=document.createElement('button');b.id='pbtn';b.textContent='Test';const p=document.createElement('div');p.id='ppan';p.hidden=true;p.innerHTML='<div></div>';document.body.append(b,p);
const caja=p.firstChild;let n=1,pausaba=0,ult=null;
const limpio=()=>{for(const i of['inicio','fin','tienda','armar','pausa','radio','foto','rank','cuenta'])if($(i))$(i).hidden=true};
const lista=()=>{caja.innerHTML=`<h2>¿Qué querés probar?</h2><p>Esto no toca tu partida real ni el ranking.</p>${G.fase==='juego'?'<button class="s" data-x="cierra">Volver al juego</button>':''}${P.map((o,i)=>`<button class="op" data-p="${i}">${o[0]}<span>${o[1]}</span></button>`).join('')}<button class="op" data-x="noche">Una noche completa<span>Elegís cuál y la jugás de principio a fin</span></button><button class="op" data-x="ncan">Una noche en la cancha con todo comprado<span>Parrilla de cuatro, vallas y tandas</span></button><button class="op" data-x="galpon">El galpón con plata<span>Para ver y comprar mejoras</span></button><button class="s" data-x="cierra">Jugar normal</button>`;caja.scrollTop=0};
const detalle=i=>{const o=P[ult=i];caja.innerHTML=`<h2>${o[0]}</h2><ol>${o[2].map(t=>`<li>${t}</li>`).join('')}</ol><button class="r" data-x="empieza">Empezar la prueba</button><button class="s" data-x="lista">Ver las otras pruebas</button>`};
const noche=()=>{caja.innerHTML=`<h2>Una noche completa</h2><p>Elegí la noche y si querés tener mejoras.</p><div class="f"><button data-x="menos" aria-label="Noche anterior">−</button><span id="pn">Noche ${n}</span><button data-x="mas" aria-label="Noche siguiente">+</button></div><button class="r" data-x="sin">Jugar sin mejoras</button><button class="r" data-x="con">Jugar con todas las mejoras</button><button class="s" data-x="lista">Ver las otras pruebas</button>`};
const abre=()=>{pausaba=G.pausa;G.pausa=1;lista();p.hidden=false},cierra=()=>{p.hidden=true;G.pausa=pausaba};
const juega=(nn,tiene,lg=0)=>{const T=J.PT;T.lugar=lg;T.nl=lg?2:nn;T.ap=0;T.noche=nn;T.gas=1;T.repu=1;T.seca=0;T.ayu=[];T.tiene=tiene==='todo'?TODO():{...tiene};T.caja=Math.max(T.caja,5000);J.guardaP();limpio();G.tut=null;J.arranca();G.pausa=0;p.hidden=true};
const X={cierra,lista,noche(){n=J.PT.noche;noche()},menos(){n=Math.max(1,n-1);noche()},mas(){n++;noche()},sin(){juega(n,{})},con(){juega(n,'todo')},ncan(){juega(10,'todo',1)},galpon(){J.PT.caja=150000;J.PT.noche=Math.max(6,J.PT.noche);J.PT.tiene={};J.PT.lugar=0;J.guardaP();limpio();G.fase='menu';G.pausa=0;p.hidden=true;J.abreTienda()},
 empieza(){const o=P[ult];if(o[6]>1){Object.assign(J.PT,{noche:o[3],lugar:o[7]||0,ap:5,nl:o[3],caja:60000,sello:{0:842},tiene:{...o[4]}});J.guardaP();limpio();G.pausa=0;p.hidden=true;if(o[6]===3){G.fase='menu';return J.abreTienda()}return o[5]()}juega(o[3],o[4],o[7]);if(!(o[7]&&!o[5]))Object.assign(G,{robT:null,perT:null,insp:null,mosN:null,repN:0});if(o[6])return;if(G.prev){G.rego=1;G.mug=[];J.abrePuesto()}if(o[5])setTimeout(o[5],900)}};
b.onclick=abre;p.onclick=e=>{const t=e.target.closest('button');if(!t)return;t.dataset.p?detalle(+t.dataset.p):X[t.dataset.x]()};abre();
}
