/* Wasla work pages: language, theme, filter, pictures and reels. Arabic is the text in the page, English sits next to it in data-en. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const keep=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const WA='962789821025';
let en=root.lang==='en';
const tx=p=>p[en?1:0];

/* language */
const EA=[['data-en','textContent'],['data-en-label','ariaLabel'],['data-en-alt','alt']]
 .flatMap(([at,prop])=>$$(`[${at}]`).map(el=>({el,prop,t:[el[prop],el.getAttribute(at)]})));
const title=[document.title,root.dataset.enTitle];
function apply(){
 root.lang=en?'en':'ar';root.dir=en?'ltr':'rtl';document.title=tx(title);
 EA.forEach(({el,prop,t})=>{el[prop]=tx(t)});
 $$('[data-wa]').forEach(a=>{a.href=`https://wa.me/${WA}?text=${encodeURIComponent(a.getAttribute(en?'data-wa-en':'data-wa'))}`});
 $('#lang').ariaLabel=en?'التبديل إلى العربية':'Switch to English';$('#lang').lang=en?'ar':'en';
}
apply();
$('#lang').addEventListener('click',()=>{en=!en;keep('wasla-lang',en?'en':'ar');
 const swap=()=>{const s=$$('section').find(x=>x.getBoundingClientRect().bottom>80),a=s&&s.getBoundingClientRect(),k=a&&(80-a.top)/a.height;
  apply();if(s&&scrollY>0){const b=s.getBoundingClientRect();scrollBy({top:b.top+k*b.height-80,behavior:'instant'})}};
 !RM&&document.startViewTransition?document.startViewTransition(swap):swap()});

/* theme */
$('#mode').addEventListener('click',()=>{const d=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
 root.dataset.theme=d?'light':'dark';keep('wasla-theme',root.dataset.theme)});

/* carrier dove: same as ../index.html. It leaves the WhatsApp buttons with the message, then WhatsApp opens */
/* Phones go to WhatsApp in the same tab: a new tab opened after the animation can be blocked there. Same if a desktop browser blocks it. */
const openWa=url=>{const w=matchMedia('(pointer: coarse)').matches?null:window.open(url,'_blank');if(w)w.opener=null;else location.href=url};
const DOVE=`<svg viewBox="0 0 136 110" stroke="#0e1116" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
<path class="wing far" fill="#d5d8d2" d="M78 50C86 32 84 14 74 0C64 10 58 28 58 46Z"/>
<path fill="#fbfaf7" d="M4 60L30 55C42 45 58 41 74 43C78 31 97 29 102 42C104 62 84 78 60 75C46 73 38 68 30 68L6 78L14 69L2 69Z"/>
<path fill="#ff9d4d" d="M102 40L112 46L102 50Z"/><circle cx="93" cy="42" r="2.4" fill="#0e1116" stroke="none"/>
<g transform="rotate(9 110 48)"><rect x="104" y="48" width="31" height="22" rx="3.5" fill="#c8f560"/><path d="M106 50L119.5 61L133 50" fill="none"/></g>
<path class="wing" fill="#fbfaf7" d="M76 52C70 30 54 10 28 0C28 10 31 17 35 23C33 24 33 24 32 24C35 33 39 39 44 44C43 45 43 45 42 45C50 60 68 64 76 52Z"/></svg>`;
let flying=false;
function dove(btn,done){
 if(flying)return;flying=true;
 const flap=document.createElement('i');flap.className='flap';btn.append(flap);
 btn.animate([{transform:'none'},{transform:'scale(.93,.86)',offset:.5},{transform:'scale(1.03,1.05)',offset:.75},{transform:'none'}],{duration:420,easing:'ease-in-out'});
 const b=btn.getBoundingClientRect(),x0=b.left+b.width/2,y0=b.top+b.height/2;
 /* fly to the side with more room; in the middle, follow the reading direction */
 const off=x0-innerWidth/2,dir=Math.abs(off)<60?(en?1:-1):off>0?-1:1;
 const x1=x0+dir*Math.min(innerWidth*.34,420),y1=-90,cx=x0+dir*20,cy=y0-(y0-y1)*.55,kf=[];
 for(let i=0;i<=20;i++){const t=i/20,q=1-t,x=q*q*x0+2*q*t*cx+t*t*x1,y=q*q*y0+2*q*t*cy+t*t*y1;
  kf.push({transform:`translate(${x}px,${y}px) scale(${dir*Math.min(1,.25+t*3)},${Math.min(1,.25+t*3)}) rotate(${-34+t*12}deg)`,opacity:i?1:0})}
 const d=document.createElement('div');d.className='dove';d.innerHTML=DOVE;document.body.append(d);
 d.animate(kf,{duration:900,delay:190,easing:'cubic-bezier(.35,.1,.7,.8)',fill:'both'}).onfinish=()=>{d.remove();flap.remove();flying=false;done()};
}
$$('.pill[data-wa]').forEach(b=>b.addEventListener('click',e=>{if(RM||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();dove(b,()=>openWa(b.href))}));

/* filter on the index */
const f=$('#filter');
if(f)f.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;
 $$('button',f).forEach(x=>x.setAttribute('aria-pressed',x===b));$('.covers').classList.toggle('some',t!=='all');
 $$('.covers li').forEach(li=>{li.hidden=t!=='all'&&!li.dataset.type.split(' ').includes(t)})});

/* silent clips play only while they are on screen */
if(!RM){const io=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{on?v.play().catch(()=>{}):v.pause()}),{threshold:.25});$$('video[muted]').forEach(v=>io.observe(v))}

/* reels: the file loads on press */
$$('[data-reel]').forEach(b=>b.addEventListener('click',()=>{$$('.reel video').forEach(v=>v.pause());
 const v=document.createElement('video');Object.assign(v,{src:`video/${b.dataset.reel}.mp4`,controls:true,playsInline:true,poster:`video/${b.dataset.reel}.webp`});
 v.addEventListener('play',()=>$$('.reel video').forEach(o=>o!==v&&o.pause()));b.replaceWith(v);v.focus();v.play().catch(()=>{})}));

/* Bug Hunter: fix the line */
const fx=$('#fix');
if(fx)$('#fixBtn').addEventListener('click',()=>{const ok=fx.classList.toggle('ok');
 $('u',fx).textContent=ok?'<':'<=';
 [['#fixT',ok?['أُصلح الخطأ، والمجموع 14','Fixed, and the total is 14']:['أين الخطأ في هذه الحلقة؟','Where is the bug in this loop?']],
  ['#fixP',ok?['تتوقف الحلقة الآن عند آخر رقم في المصفوفة.','The loop now stops at the last number in the array.']:['المصفوفة فيها خمسة أرقام، والحلقة تقرأ رقمًا سادسًا غير موجود.','The array has five numbers, and the loop reads a sixth one that is not there.']],
  ['#fixBtn',ok?['أعد الخطأ','Bring the bug back']:['أصلح السطر','Fix the line']]]
  .forEach(([s,t])=>{const el=$(s);EA.find(x=>x.el===el).t=t;el.textContent=tx(t)})});

/* a picture on its own, with the others of its section beside it */
const dlg=$('#view');
if(dlg){let set=[],i=0;const im=$('img',dlg),cap=$('p',dlg);
 const show=()=>{const b=set[i],s=$('img',b);im.src=b.dataset.full;im.alt=s.alt;im.width=s.getAttribute('width');im.height=s.getAttribute('height');cap.textContent=s.alt;$$('.nx',dlg).forEach(x=>{x.style.visibility=set.length>1?'':'hidden'})};
 const go=d=>{i=(i+d+set.length)%set.length;show()};
 $$('.shot').forEach(b=>b.addEventListener('click',()=>{set=$$('.shot',b.closest('section')).filter(x=>x.offsetParent);i=set.indexOf(b);show();dlg.showModal()}));
 $('.cl',dlg).addEventListener('click',()=>dlg.close());
 $('#pv').addEventListener('click',()=>go(-1));$('#nx').addEventListener('click',()=>go(1));
 dlg.addEventListener('click',e=>{if(e.target.tagName==='FIGURE')dlg.close()});
 dlg.addEventListener('keydown',e=>{const d={ArrowLeft:en?-1:1,ArrowRight:en?1:-1}[e.key];if(d)go(d)});
}
$('#yr').textContent=new Date().getFullYear();
}
