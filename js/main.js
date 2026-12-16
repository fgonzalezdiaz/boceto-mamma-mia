/* Mamma Mia · boceto · lógica común. Sin módulos ni fetch: funciona al abrir los archivos con doble clic. */
{
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hayG=typeof window.gsap!=='undefined';
if(hayG&&window.ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* cabecera sólida al bajar */
const hdr=$('.hdr');
const solid=()=>hdr&&hdr.classList.toggle('solid',scrollY>40||hdr.dataset.siempre==='1');
addEventListener('scroll',solid,{passive:true});solid();

/* aviso breve */
const toast=$('#toast');let tt;
const avisar=m=>{if(!toast)return;toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),2600)};

/* idioma: en el boceto solo hay español */
$$('.idi button').forEach(b=>b.addEventListener('click',()=>{
  if(b.dataset.l!=='es')avisar('En el boceto solo está el español. La web final tendrá ES · EN · DE · CA y no te sacará de la página.');
}));
/* cómo llegar: Apple Maps en iPhone, iPad y Mac; Google Maps en el resto */
const esApple=/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
if(esApple)$$('[data-mapa]').forEach(a=>a.href='https://maps.apple.com/?daddr=Passeig%20Colom%2010%2C%2007590%20Cala%20Ratjada&q=Mamma%20Mia');
/* enlaces aún sin destino */
$$('[data-pend]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();avisar(a.dataset.pend)}));

/* ---------- CARTA ---------- */
const cont=$('#carta');
if(cont&&window.CARTA){
  const li=x=>`<li><span class="n">${esc(x[0])}</span><span class="pts"></span><span class="p">${esc(x[1])} €</span>${x[2]?`<span class="d">${esc(x[2])}</span>`:''}</li>`;
  cont.innerHTML=CARTA.map(c=>{
    const n=c.p?c.p.length:c.g.reduce((a,g)=>a+g[1].length,0);
    const cuerpo=c.p?`<ul class="platos-l">${c.p.map(li).join('')}</ul>`:c.g.map(g=>`${g[0]?`<p class="sub">${esc(g[0])}</p>`:""}<ul class="platos-l">${g[1].map(li).join('')}</ul>`).join('');
    return `<section class="cat" id="${c.id}" aria-labelledby="h-${c.id}"><h2 id="h-${c.id}">${esc(c.t)} <small>${n} platos</small></h2>${c.n?`<p class="cat-nota">${esc(c.n)}</p>`:''}${cuerpo}</section>`;
  }).join('');
  const nav=$('#cats');
  nav.innerHTML=CARTA.map(c=>`<a href="#${c.id}">${esc(c.t)}</a>`).join('');
  const links=$$('a',nav);
  /* salto suave nativo: nunca bloquea el dedo ni el scroll */
  links.forEach(a=>a.addEventListener('click',e=>{
    e.preventDefault();const t=document.getElementById(a.getAttribute('href').slice(1));
    t.scrollIntoView({behavior:quieto?'auto':'smooth',block:'start'});
    history.replaceState(null,'',a.getAttribute('href'));
  }));
  const marcar=id=>{links.forEach(a=>{const on=a.getAttribute('href')==='#'+id;a.classList.toggle('act',on);if(on&&getComputedStyle(nav).flexDirection==='row'){nav.scrollTo({left:a.offsetLeft-nav.clientWidth/2+a.clientWidth/2,behavior:'smooth'})}})};
  const obsCat=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)marcar(e.target.id)})},{rootMargin:'-30% 0px -65% 0px'});
  $$('.cat',cont).forEach(s=>obsCat.observe(s));
  marcar(CARTA[0].id);
}

/* ---------- RESERVAS ---------- */
const form=$('#reserva');
if(form){
  const st={pers:2,dia:null,hora:null};
  const pers=$('#pers'),dias=$('#dias'),horas=$('#horas');
  pers.innerHTML=[1,2,3,4,5,6,7,8].map(n=>`<button type="button" class="chip" data-v="${n}" aria-pressed="${n===2}">${n}</button>`).join('')+`<button type="button" class="chip" data-v="9">Más de 8</button>`;
  const hoy=new Date();hoy.setHours(12,0,0,0);
  const dn=['dom','lun','mar','mié','jue','vie','sáb'],mn=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  const lista=[...Array(21)].map((_,i)=>{const d=new Date(hoy);d.setDate(hoy.getDate()+i);return d});
  dias.innerHTML=lista.map((d,i)=>`<button type="button" class="chip dia" data-i="${i}" aria-pressed="false" aria-label="${d.getDate()} de ${mn[d.getMonth()]}"><small>${i===0?'hoy':i===1?'mañana':dn[d.getDay()]}</small><b>${d.getDate()}</b><small>${mn[d.getMonth()]}</small></button>`).join('');
  const franjas=[['Comida',['13:00','13:30','14:00','14:30','15:00','15:30']],['Cena',['19:00','19:30','20:00','20:30','21:00','21:30','22:00','22:30']]];
  horas.innerHTML=franjas.map(f=>`<p class="turno">${f[0]}</p>`+f[1].map(h=>`<button type="button" class="chip" data-h="${h}" aria-pressed="false">${h}</button>`).join('')).join('');
  const elegir=(cont,btn)=>{$$('.chip',cont).forEach(b=>b.setAttribute('aria-pressed',b===btn?'true':'false'))};
  pers.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;
    if(b.dataset.v==='9'){avisar('Para grupos de más de 8, mejor llámanos: te preparamos la mesa.');return}
    st.pers=+b.dataset.v;elegir(pers,b)});
  dias.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;st.dia=lista[+b.dataset.i];elegir(dias,b)});
  horas.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;st.hora=b.dataset.h;elegir(horas,b)});
  form.addEventListener('submit',e=>{
    e.preventDefault();const err=$('#err');
    const nom=$('#nombre').value.trim(),tel=$('#tel').value.trim(),mail=$('#mail').value.trim();
    const falta=!st.dia?'Elige el día.':!st.hora?'Elige la hora.':!nom?'Escribe tu nombre.':tel.replace(/\D/g,'').length<9?'Revisa el teléfono.':!/^\S+@\S+\.\S+$/.test(mail)?'Revisa el correo.':!$('#acepto').checked?'Acepta la política de privacidad para continuar.':'';
    if(falta){err.textContent=falta;return}
    err.textContent='';
    const d=st.dia,fecha=`${['domingo','lunes','martes','miércoles','jueves','viernes','sábado'][d.getDay()]} ${d.getDate()} de ${['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'][d.getMonth()]}`;
    const ok=$('#ok');
    $('#ok-nombre').textContent=nom.split(' ')[0];
    $('#ok-dl').innerHTML=[['Día',fecha],['Hora',st.hora],['Personas',st.pers],['Teléfono',tel]].map(r=>`<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('');
    form.hidden=true;ok.hidden=false;ok.scrollIntoView({behavior:quieto?'auto':'smooth',block:'center'});
    if(hayG&&!quieto)gsap.from(ok.children,{y:20,opacity:0,stagger:.08,duration:.7,ease:'power3.out'});
  });
  $('#otra').addEventListener('click',()=>{form.reset();st.dia=null;st.hora=null;$$('#dias .chip,#horas .chip').forEach(b=>b.setAttribute('aria-pressed','false'));form.hidden=false;$('#ok').hidden=true});
}

/* ---------- ANIMACIONES ---------- */
if(hayG&&!quieto){
  /* entrada de la portada: titular línea a línea */
  const h1s=$$('.hero h1 .l span');
  if(h1s.length){
    gsap.from(h1s,{yPercent:110,duration:1.3,ease:'power4.out',stagger:.12,delay:.15});
    gsap.from('.hero .lugar, .hero .lema, .hero .btns',{y:24,opacity:0,duration:1,ease:'power3.out',stagger:.12,delay:.6});
    gsap.to('.hero-img',{yPercent:8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  }
  /* apariciones suaves */
  $$('[data-r]').forEach(el=>gsap.from(el,{y:36,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
  /* filetes dorados que se dibujan */
  $$('.valor .linea').forEach((el,i)=>gsap.from(el,{scaleX:0,duration:1.2,ease:'power2.out',delay:i*.12,scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
  /* fotos de platos que se descubren */
  $$('.plato .foto').forEach(el=>{
    gsap.from(el,{clipPath:'inset(18% 12% 18% 12%)',duration:1.4,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 85%',once:true}});
    gsap.from($('img',el),{scale:1.18,duration:1.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 85%',once:true}});
  });
  /* dal giorno alla notte */
  const f=$('.fundido');
  if(f){
    const t1=$('#f-t1'),t2=$('#f-t2');
    gsap.to('.fundido .noche',{opacity:1,ease:'none',scrollTrigger:{trigger:f,start:'top top',end:'bottom bottom',scrub:.6,
      onUpdate:s=>{const n=s.progress>.5;t1.hidden=n;t2.hidden=!n}}});
    gsap.to('.fundido .dia-img',{scale:1.08,ease:'none',scrollTrigger:{trigger:f,start:'top top',end:'bottom bottom',scrub:true}});
  }
  /* ambientes: zoom suave al pasar */
  $$('.amb img').forEach(img=>gsap.fromTo(img,{scale:1.12},{scale:1,ease:'none',scrollTrigger:{trigger:img.parentNode,start:'top bottom',end:'bottom top',scrub:true}}));
  /* contador de la nota */
  const nota=$('#nota');
  if(nota){const o={v:0};ScrollTrigger.create({trigger:nota,start:'top 85%',once:true,onEnter:()=>gsap.to(o,{v:4.3,duration:1.6,ease:'power2.out',onUpdate:()=>nota.textContent=o.v.toFixed(1).replace('.',',')})})}
  /* carta: tira de fotos */
  $$('.tira figure').forEach((el,i)=>gsap.from(el,{y:40,opacity:0,duration:1,delay:.2+i*.12,ease:'power3.out'}));
}
}
