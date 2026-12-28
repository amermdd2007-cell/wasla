// Builds the work/ pages from projects.json (every word, [Arabic, English]) and images.json (sizes of the pictures in work/img).
// Run from the repo root after changing either file:  node tools/work/build.mjs
import fs from 'node:fs';
const read=f=>JSON.parse(fs.readFileSync(new URL(f,import.meta.url)));
const {projects,labels}=read('projects.json'),IMG=read('images.json');
const ORIGIN='https://amermdd2007-cell.github.io/wasla/work/';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const T=(tag,[ar,en],at='')=>`<${tag}${at&&' '+at} data-en="${esc(en)}">${esc(ar)}</${tag}>`;
const lab=([ar,en])=>`aria-label="${esc(ar)}" data-en-label="${esc(en)}"`;

// each project's panel colour, its width in the index grid, and its cover pictures (up: phone screens rising from the bottom)
const LOOK={
 'bug-hunter':{bg:'#f2a93b',n:12,up:1,pics:['bug-hunter-paths','bug-hunter-home','bug-hunter-game','bug-hunter-daily']},
 workplace:{bg:'#1f66b5',n:7,pics:['workplace-lab-en']},
 reels:{bg:'#16294a',n:5,pics:['reel-cpp-in-a-minute','reel-cpp-cheat-sheet']},
 'ieee-sight':{bg:'#cc1a42',n:5,pics:['ieee-post-middle']},
 wasla:{bg:'#c8f560',n:7,pics:['wasla-site-hero']},
 'bug-hunter-launch':{bg:'#3b2a86',n:4,pics:['marketing-launch-post']},
 masar:{bg:'#44bfb7',n:4,up:1,pics:['masar-rafeeq-dark','masar-home-light']},
 pocketdeck:{bg:'#59616d',n:4,up:1,pics:['pocketdeck-monitor','pocketdeck-media']},
 'travel-jo':{bg:'#0b7f7c',n:12,up:1,pics:['travel-jo-038','travel-jo-012','travel-jo-001','travel-jo-014','travel-jo-049']},
};
const ORDER=Object.keys(LOOK),by=s=>projects.find(p=>p.slug===s);

function img(k,sizes,{alt=labels[k],now}={}){
 const m=IMG[k];if(!m)throw Error('no picture '+k);if(!alt)throw Error('no words for '+k);
 const [w,h,ws]=m;
 return `<img src="img/${k}-${ws.at(-1)}.webp" srcset="${ws.map(x=>`img/${k}-${x}.webp ${x}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt[0])}"${alt[1]?` data-en-alt="${esc(alt[1])}"`:''}${now?'':' loading="lazy"'} decoding="async">`;
}
const shot=(k,sizes,o={})=>`<button class="shot" type="button" data-full="img/${k}-${IMG[k][2].at(-1)}.webp" style="--a:${(IMG[k][0]/IMG[k][1]).toFixed(3)}">${img(k,sizes,o)}</button>`;
const none={alt:['','']};
const MARK='<path d="M58 138 C 58 70, 142 130, 142 62" fill="none" stroke="#C8F560" stroke-width="16" stroke-linecap="round"/>';
const arrow='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
const back='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const waA=(ar,en,cls,words)=>`<a class="${cls}" data-wa="${esc(ar)}" data-wa-en="${esc(en)}" href="https://wa.me/962789821025" target="_blank" rel="noopener" data-en="${esc(words[1])}">${esc(words[0])}</a>`;

function page({file,title,desc,body,cur,share}){
 const html=`<!DOCTYPE html>
<html lang="ar" dir="rtl" data-en-title="${esc(title[1])}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title[0])}</title>
<meta name="claude:search" content="${esc(file==='index.html'?'معرض أعمال وصلة: تسعة مشاريع من تطبيقات ومواقع وهويات بصرية ومنشورات وفيديوهات قصيرة. يصفّي الزائر المشاريع حسب النوع ويفتح صفحة كل مشروع. أرضية فاتحة مع لوحة داكنة ومنحنى شعار وصلة وصور المشاريع عليه.':desc[0].slice(0,500))}">
<script>try{const h=document.documentElement,t=localStorage.getItem('wasla-theme');if(t)h.dataset.theme=t;if(localStorage.getItem('wasla-lang')==='en'){h.lang='en';h.dir='ltr'}}catch(e){}</script>
<meta name="description" content="${esc(desc[0])}">
<meta property="og:title" content="${esc(title[0])}">
<meta property="og:description" content="${esc(desc[0])}">
<meta property="og:image" content="${ORIGIN}img/${share}">
<link rel="canonical" href="${ORIGIN}${file==='index.html'?'':file}">
<link rel="icon" type="image/svg+xml" href="../assets/wasla-mark.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="work.css">
</head>
<body>
<a class="skip pill dark" href="#main" data-en="Skip to content">تخطَّ إلى المحتوى</a>
<header class="w"><div class="in">
  <a class="logo" href="../index.html" ${lab(['وصلة، الصفحة الرئيسية','Wasla, home page'])}><svg width="36" height="36" viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" rx="52" fill="#0E1116"/>${MARK}<circle cx="58" cy="138" r="21" fill="#0E1116" stroke="#C8F560" stroke-width="14"/><circle cx="142" cy="62" r="28" fill="#C8F560"/></svg><span class="word">wasla.</span><span class="ar">وَصلة</span></a>
  <nav ${lab(['أقسام الموقع','Site sections'])}>${T('a',['الخدمات','Services'],'class="keep" href="../index.html#services"')}${T('a',['أنظمة جاهزة','Ready-made systems'],'href="../index.html#ready"')}${T('a',['أعمالنا','Our work'],`href="index.html" aria-current="${cur}"`)}${T('a',['مشروع خاص','Custom project'],'href="../index.html#idea"')}</nav>
  <button class="lang" id="lang" type="button" aria-label="Switch to English"><i></i><span lang="en">EN</span><span lang="ar">ع</span></button>
  <button class="mode" id="mode" type="button" ${lab(['التبديل بين الوضع الفاتح والوضع الداكن','Switch between light and dark mode'])}><svg class="moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><svg class="sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>
</div></header>
<main id="main">
${body}
</main>
<footer class="w"><div class="in">
  <a class="logo" href="../index.html"><span class="word">wasla.</span><span class="ar">وَصلة</span></a>
  ${T('span',['من الفكرة إلى منتج جاهز','From idea to working product'])}
  <a class="wa-link" data-wa="مرحبًا وصلة" data-wa-en="Hello Wasla" href="https://wa.me/962789821025" target="_blank" rel="noopener">${T('span',['واتساب','WhatsApp'])}&nbsp;<span dir="ltr">+962 789821025</span></a>
  <span>© <span id="yr"></span></span>
</div></footer>
<dialog id="view" ${lab(['عرض الصورة','Picture'])}><button class="rb cl" type="button" ${lab(['إغلاق','Close'])}>×</button><figure><img src="data:," alt=""></figure><div class="bar"><button class="rb nx" id="pv" type="button" ${lab(['الصورة السابقة','Previous picture'])}>${back}</button><p aria-live="polite"></p><button class="rb nx" id="nx" type="button" ${lab(['الصورة التالية','Next picture'])}>${arrow}</button></div></dialog>
<script src="work.js"></script>
</body>
</html>
`;
 fs.writeFileSync('work/'+file,html);
}

const idea=(h,ar,en)=>`<section class="idea w sec"><div class="in"><div>${T('h2',h)}${T('p',['حدّثنا عن فكرتك، وسنردّ عليك خلال يوم بخطة وسعر ومدة.','Tell us your idea and we will get back to you within a day with a plan, a price and a timeline.'])}</div>${waA(ar,en,'pill lime',['حدّثنا عن فكرتك','Tell us your idea'])}</div></section>`;
const flat=s=>s.pics.every(k=>IMG[k][0]>IMG[k][1]*1.2);
const story=(steps,bg)=>`<ol class="story${steps.every(flat)?' flat':''}" style="--n:${steps.length};--bg:${bg}">${steps.map(s=>`<li><span class="dotl"></span><div>${T('h3',s.h)}${T('p',s.p)}</div><div class="pics">${s.pics.map(k=>shot(k,'(max-width:860px) 80vw, 400px')).join('')}</div></li>`).join('')}</ol>`;
const clip=(v,a,poster=`video/${v}.webp`)=>`<video muted loop playsinline preload="none" poster="${poster}" src="video/${v}.mp4" style="--a:${a}" aria-hidden="true"></video>`;

// ---------- index
const HUNG=[['bug-hunter','bug-hunter-home',22,60,11],['ieee-sight','ieee-post-middle',37.5,38,15],['wasla','wasla-site-hero',56,62,24],['reels','reel-cpp-in-a-minute',73,44,12.5]];
const cover=s=>{const p=by(s),l=LOOK[s];return `<li${l.n===12?' class="full"':''} data-type="${p.type.join(' ')}" style="--n:${l.n};--h:${l.n===12?'36vw':l.n===4?'30vw':'34vw'}"><a class="cover" href="${s}.html"><span class="pic${l.up?' up':''}" style="--bg:${l.bg}">${l.pics.map(k=>img(k,l.up?'230px':'(max-width:680px) 90vw, 620px',none)).join('')}</span>${T('h3',p.name)}${T('p',p.card)}</a></li>`};
page({file:'index.html',cur:'page',share:'wasla-logo-dark-1280.webp',
 title:['أعمال وصلة','Work by Wasla'],
 desc:['أعمال وصلة: تطبيقات ومواقع وهويات بصرية ومنشورات وفيديوهات قصيرة، مع قصة كل مشروع من الفكرة إلى المنتج.','Work by Wasla: apps, websites, brands, posts and reels.'],
 body:`<section class="hero w"><div class="in">
  <div class="top">${T('h1',['مشاريع بدأت بفكرة','Projects that began as an idea'])}${T('p',['تسعة مشاريع من التطبيقات والمواقع والهويات والفيديوهات. في كل صفحة: المشكلة، وما صنعناه، وما تغيّر بعده.','Nine projects: apps, websites, brands and videos. Each page shows the problem, what we made and what changed after.'],'class="lead"')}</div>
  <div class="path"><svg viewBox="0 0 1280 500" preserveAspectRatio="none" aria-hidden="true"><path class="c" pathLength="1" d="M1180 390 C 1080 90, 860 130, 640 270 S 260 450, 110 110" fill="none" stroke="#C8F560" stroke-width="16" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg><i class="d0"></i><i class="d1"></i>${HUNG.map(([s,k,x,y,w],i)=>`<a href="${s}.html" ${lab(by(s).name)}class="h${i}" style="--i:${i};--x:${x}%;--y:${y}%;--s:${w}%;--d:${(.35+i*.22).toFixed(2)}s">${img(k,'(max-width:600px) 40vw, 310px',{...none,now:1})}</a>`).join('')}</div>
</div></section>
<section class="w" id="work"><div class="in">
  <div class="chips" id="filter" role="group" ${lab(['نوع المشروع','Project type'])}>${[['all',['الكل','All']],['app',['تطبيقات','Apps']],['web',['مواقع وأنظمة','Websites and systems']],['brand',['هوية ومنشورات','Brands and posts']],['video',['فيديوهات','Videos']]].map(([t,w],i)=>T('button',w,`type="button" data-t="${t}" aria-pressed="${!i}"`)).join('')}</div>
  <ul class="covers">${ORDER.map(cover).join('\n')}</ul>
</div></section>
<section class="num w sec"><div class="in"><div><strong dir="ltr">112,700</strong>${T('h2',['مشاهدة لفيديو واحد','views on one reel'])}${T('p',['صنعنا فيديو «⁦C++⁩ في دقيقة» بالكود باستخدام Remotion، وحفظه الطلاب 3,616 مرة قبل امتحاناتهم.','“C++ in a minute” was animated in code with Remotion. Students saved it 3,616 times before their exams.'])}${T('a',['شاهد الفيديوهات','Watch the reels'],'class="pill lime" href="reels.html"')}</div><div class="two">${clip('cpp-in-a-minute',.56)}${clip('cpp-cheat-sheet',.56)}</div></div></section>
<section class="w sec"><div class="in"><div class="sh">${T('h2',['من أول تصميم حتى المتجر','From the first design to the store'])}${T('p',['هكذا وصلت لعبة Bug Hunter إلى Google Play، وهكذا نعمل على كل تطبيق.','This is how Bug Hunter reached Google Play, and how we work on every app.'])}</div>
${story([
 {h:['نظام المنتج في Figma أولًا','The product system in Figma first'],p:['الألوان والخطوط والمكوّنات تدخل Figma أولًا، ثم تُبنى كل شاشة من هذه القطع فيبقى التطبيق قطعة واحدة.','Colours, type and components go into Figma first. Every screen is then built from those parts, so the app stays one piece.'],pics:['bug-hunter-design-system','bug-hunter-game']},
 {h:['البناء بـ Flutter','Built in Flutter'],p:['نكتب التطبيق من ملف Figma نفسه، بالعربية والإنجليزية، وننشره على Google Play.','We write the app from the same Figma file, in Arabic and English, and publish it on Google Play.'],pics:['amer-coding']},
 {h:['منشورات وفيديوهات الإطلاق','Launch posts and reels'],p:['صور المتجر والملصقات وفيديوهات إنستغرام، كلها بأسلوب التطبيق نفسه.','Store art, posters and Instagram reels, all in the app’s own style.'],pics:['marketing-poster-dark','marketing-launch-post']}],'#dfe3d3')}
</div></section>
<section class="who w sec"><div class="in">${img('amer-table','(max-width:860px) 92vw, 680px').replace('<img ','<img class="ph" ')}<div>${T('h2',['عامر الدلق، مؤسس وصلة','Amer AL Dalaq, founder of Wasla'])}
${T('p',['طالب ومصمم ومطوّر Flutter. بدأ مع Figma بتطبيق سياحي صمّمه على مدى ثمانية أشهر، ثم تعلّم Flutter ونشر لعبة Bug Hunter بنفسه.','Student, designer and Flutter developer. Amer started in Figma with a tourism app designed over eight months, then learned Flutter and shipped the game Bug Hunter alone.'])}
${T('p',['نستخدم أدوات الذكاء الاصطناعي، وأكثرها Claude، لنسرع في الكود والفيديو. أما الأفكار وكل قرار أخير فمنّا.','We use AI tools, mostly Claude, to move faster on code and video. The ideas and every final decision are ours.'])}
${T('h3',['الأدوات','Tools'])}<ul style="margin-top:6px"><li>Figma</li><li>Flutter</li><li dir="ltr">React + Remotion</li><li>Claude</li></ul></div></div></section>
${idea(['هل مشروعك هو التالي؟','Is your project next?'],'مرحبًا وصلة، اطّلعت على أعمالكم ولديّ فكرة مشروع:','Hello Wasla, I saw your work and I have a project idea:')}`});

// ---------- project pages
const SEE={reels:['شاهد الفيديوهات','Watch the reels'],posts:['شاهد المنشورات','See the posts']};
function gallery(g,i,p){
 const id=i?`gallery-${i+1}`:'gallery',n=g.items.length;
 const links=i===0&&p.links.length?`<div class="links">${p.links.map(([h,w])=>T('a',w,`href="${h==='../'?'../index.html':h}"${h==='../'?'':' target="_blank" rel="noopener"'}`)).join('')}</div>`:'';
 const head=`<div class="sh">${T('h2',g.h)}<div>${T('p',g.p)}${links}</div></div>`;
 let body;
 if(g.kind==='reels')body=`<div class="${n===1?'one':'gal'}" style="--n:${n}">${g.items.map(([v,w])=>`<div class="reel"><button type="button" data-reel="${v}" ${lab(['شغّل: '+w[0],'Play: '+w[1]])}><img src="video/${v}.webp" width="540" height="960" alt="" loading="lazy" decoding="async"><i><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></i></button>${T('span',w)}</div>`).join('')}</div>`;
 else{const cols=g.kind==='desktop'?1:n,small=g.items.every(k=>IMG[k][0]<300);
  body=`<div class="gal ${g.kind}${small?' small':''}${p.slug==='ieee-sight'&&g.kind==='posts'?' joined':''}" style="--n:${cols}">${g.items.map(k=>`<figure>${shot(k,`(max-width:560px) ${cols===1?92:46}vw, (max-width:900px) ${cols===1?92:30}vw, ${Math.round(1280/cols)}px`)}${T('figcaption',labels[k])}</figure>`).join('')}</div>`}
 return `<section class="w sec" id="${id}"><div class="in">${head}${body}</div></section>`;
}
const L=(n,c,cls='')=>`<li${cls}><i>${String(n).padStart(2)}</i>${c}</li>`;
const FIX=`<section class="w sec"><div class="in fix" id="fix"><ol>${L(9,'int a[5] = {3, 1, 4, 1, 5};')}${L(10,'int total = 0;')}${L(11,'for (int i = 0; i <u>&lt;=</u> 5; i++)',' class="bug"')}${L(12,'  total += a[i];')}${L(13,'cout &lt;&lt; total;')}</ol><div aria-live="polite">${T('h2',['أين الخطأ في هذه الحلقة؟','Where is the bug in this loop?'],'id="fixT"')}${T('p',['المصفوفة فيها خمسة أرقام، والحلقة تقرأ رقمًا سادسًا غير موجود.','The array has five numbers, and the loop reads a sixth one that is not there.'],'id="fixP"')}${T('button',['أصلح السطر','Fix the line'],'class="pill" id="fixBtn" type="button"')}</div></div></section>`;

ORDER.forEach((s,i)=>{const p=by(s),l=LOOK[s],nx=by(ORDER[(i+1)%ORDER.length]);
 const stage=s==='reels'?p.show.map(v=>clip(v,.5625)).join(''):s==='workplace'?clip('workplace-ticket',1.6,'img/workplace-lab-en-1600.webp')+p.show.map(k=>shot(k,'(max-width:680px) 46vw, 400px',{now:1})).join(''):p.show.map(k=>shot(k,`(max-width:680px) 40vw, ${Math.min(900,Math.round(1200/p.show.length))}px`,{now:1})).join('');
 const b=p.built;
 page({file:s+'.html',cur:'true',title:[p.name[0]+' | أعمال وصلة',p.name[1]+' | Work by Wasla'],desc:p.lead,share:`${l.pics[0]}-${IMG[l.pics[0]][2].at(-1)}.webp`,
 body:`<section class="hero w" style="padding-bottom:0"><div class="in">
  <a class="crumb" href="index.html">${back}${T('span',['كل الأعمال','All work'])}</a>
  <div class="top">${T('h1',p.h1,'style="font-size:clamp(34px,4.6vw,62px)"')}<div>${T('p',p.lead,'class="lead"')}<div class="act">${T('a',SEE[p.galleries[0].kind]||['شاهد الشاشات','See the screens'],'class="pill dark" href="#gallery"')}${p.links[0]?T('a',p.links[0][1],`class="pill line" href="${p.links[0][0]==='../'?'../index.html':p.links[0][0]}"${p.links[0][0]==='../'?'':' target="_blank" rel="noopener"'}`):''}</div></div></div>
  <div class="stage${s==='workplace'?' vid':''}" style="--bg:${l.bg}">${stage}</div>
  <ul class="facts">${p.facts.map(f=>T('li',f)).join('')}</ul>
</div></section>
<section class="w sec"><div class="in"><div class="sh">${T('h2',p.storyH)}</div>${story(p.story,`color-mix(in srgb,${l.bg} 22%,var(--paper))`)}</div></section>
${s==='bug-hunter'?FIX:''}
${p.galleries.map((g,j)=>gallery(g,j,p)).join('\n')}
${b?`<section class="w sec"><div class="in"><div class="sh">${T('h2',b.h)}${T('p',b.p)}</div><div class="built"><ul>${b.stack.map(([h,t])=>`<li>${T('h3',h)}${T('p',t)}</li>`).join('')}</ul><div class="code">${b.code.map(k=>shot(k,'(max-width:860px) 92vw, 640px')).join('')}</div></div></div></section>`:''}
<div class="w"><a class="next in go" href="${nx.slug}.html"><span>${T('small',['المشروع التالي','Next project'])}${T('b',nx.name)}</span>${arrow}</a></div>
${idea(['هل لديك مشروع مشابه؟','Have a similar project?'],`مرحبًا وصلة، اطّلعت على مشروع ${p.name[0]} ولديّ فكرة:`,`Hello Wasla, I saw ${p.name[1]} and I have an idea:`)}`})});
console.log('built',ORDER.length+1,'pages');
