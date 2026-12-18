const menu=document.querySelector('.mobile-menu'),nav=document.querySelector('.site-links');if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus();}});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));}
// Update the copyright year whenever a page is loaded or revisited.
(function(){function updateYear(){const year=String(new Date().getFullYear());document.querySelectorAll('[data-current-year]').forEach(el=>{el.textContent=year;});}updateYear();window.addEventListener('pageshow',updateYear);document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateYear();});})();


/* Shared, local website guide. No external API or tracking. */
(function () {
  'use strict';
  if (document.querySelector('kikku-site-assistant')) return;
  const host = document.createElement('kikku-site-assistant');
  document.body.append(host);
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = `<style>
:host{all:initial;position:fixed;inset:auto max(20px,env(safe-area-inset-right)) max(20px,env(safe-area-inset-bottom)) auto;z-index:2147483000;font:14px/1.5 Arial,Helvetica,sans-serif;color:#f5eee2;--gold:#dfb66f;--line:#59452e;--bg:#18120e;display:block;width:0;height:0}
*{box-sizing:border-box}button,input{font:inherit}button{cursor:pointer}button:focus-visible,input:focus-visible,a:focus-visible{outline:2px solid #f4d59d;outline-offset:3px}button[disabled]{cursor:default;opacity:.55}a{color:#ecc580;text-underline-offset:3px}
.launch{position:absolute;right:0;bottom:0;width:58px;height:58px;border:1px solid #f3cd85;border-radius:50%;background:linear-gradient(135deg,#f1d090,#b98235);color:#17100a;box-shadow:0 6px 26px #0009;display:grid;place-items:center}
.bubble-icon{position:relative;width:26px;height:20px;border:2px solid currentColor;border-radius:8px;display:grid;place-items:center;font-size:17px;line-height:1;letter-spacing:1px;padding-bottom:5px}.bubble-icon:after{content:'';position:absolute;bottom:-5px;left:4px;width:7px;height:7px;background:#d7a858;border-left:2px solid currentColor;border-bottom:2px solid currentColor;transform:skewY(-36deg)}
.panel{position:absolute;right:0;bottom:70px;width:min(370px,calc(100vw - 40px));height:min(510px,calc(100vh - 112px));height:min(510px,calc(100dvh - 112px));display:flex;flex-direction:column;background:var(--bg);border:1px solid #907043;border-radius:14px;box-shadow:0 18px 65px #000a;overflow:hidden}
.panel[hidden]{display:none}.head{display:flex;align-items:center;gap:11px;padding:14px;background:linear-gradient(120deg,#352416,#201710);border-bottom:1px solid var(--line);flex:none}.monogram{width:39px;height:39px;flex:none;display:grid;place-items:center;background:#dfb66f;color:#24170d;border-radius:50%;font:bold 25px Georgia,serif}.head strong{font-size:16px;display:block}.head small{color:#d4bf9f;display:block;font-size:12px}.close{margin-left:auto;width:36px;height:36px;color:#ebd5b1;background:transparent;border:1px solid transparent;border-radius:6px;font-size:25px;line-height:1}.close:hover{border-color:var(--line)}
.messages{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:15px;display:flex;flex-direction:column;gap:12px;scrollbar-color:#735b38 #18120e}.msg{max-width:94%;border:1px solid #463727;border-radius:10px 10px 10px 2px;padding:10px 12px;background:#261d15;white-space:pre-wrap;overflow-wrap:anywhere}.msg.user{align-self:flex-end;background:#6a4c26;border-color:#8a6534;border-radius:10px 10px 2px 10px;color:#fff6e7}.msg a{display:inline-block;margin:7px 9px 0 0;font-weight:bold;font-size:13px}.suggestions{display:grid;gap:7px}.suggestions button{text-align:left;border:1px solid #6f5431;background:#1d160f;color:#edc785;border-radius:6px;padding:9px 10px}.suggestions button:hover{background:#392719}.note{font-size:11px;color:#baaa94;padding:7px 13px 0;flex:none}.compose{display:flex;gap:8px;padding:9px 12px 13px;flex:none}.compose input{min-width:0;flex:1;padding:11px;border-radius:8px;background:#100d0a;color:#fff;border:1px solid #665038;font-size:16px}.compose input::placeholder{color:#b4a99b}.send{width:44px;flex:none;background:#dfb66f;color:#1a120a;border:0;border-radius:8px;font-size:21px;font-weight:700}
@media(max-width:600px){:host{right:max(12px,env(safe-area-inset-right));bottom:max(12px,env(safe-area-inset-bottom))}.panel{width:min(370px,calc(100vw - 24px));bottom:65px;height:min(490px,calc(100vh - 97px));height:min(490px,calc(100dvh - 97px))}.launch{width:54px;height:54px}}
</style>
<section class="panel" hidden role="region" aria-labelledby="kikku-chat-title">
<div class="head"><span class="monogram" aria-hidden="true">K</span><div><strong id="kikku-chat-title">Kikku Pro Assistant</strong><small>Website guide</small></div><button class="close" type="button" aria-label="Minimize chat">×</button></div>
<div class="messages" role="log" aria-live="polite" aria-relevant="additions" tabindex="0" aria-label="Chat messages"></div>
<div class="note">Answers are based on the website.</div>
<form class="compose"><input aria-label="Your question" placeholder="Ask a question..." maxlength="500" autocomplete="off"><button class="send" type="submit" aria-label="Send question">➤</button></form>
</section><button class="launch" type="button" aria-label="Open Kikku Pro Assistant" aria-expanded="false"><span class="bubble-icon" aria-hidden="true">···</span></button>`;
  const panel = root.querySelector('.panel'), launch = root.querySelector('.launch'), messages = root.querySelector('.messages'), form = root.querySelector('form'), input = root.querySelector('input');
  panel.id='kikku-chat-panel';launch.setAttribute('aria-controls',panel.id);
  const storageKey = 'kikku-guide-conversation-v1';
  const links = {
    about:['Read biography','/about.html'], film:['View filmography','/filmography.html'], stolen:['Production credits','/about.html#stolen-ties'], music:['Explore music projects','/music.html'], portfolio:['View portfolio','/portfolio.html'], technology:['Web, software & app development','/portfolio.html#technology-services'], contact:['Contact page','/contact.html'], email:['Email Kikku Pro','mailto:talirecom@gmail.com'], whatsapp:['Open WhatsApp','https://wa.me/256755875051'], imdb:['IMDb profile','https://www.imdb.com/name/nm14219751/'], origin:['Origin of the name','/about.html#name-origin'], education:['Early life and education','/about.html#early-life'], choir:['Choir partnerships','/about.html#choirs'], marketing:['Digital marketing','/about.html#marketing'], artists:['Artist partnerships','/about.html#music-promotion'], personal:['Personal music projects','/about.html#personal-music'], profiles:['Social and professional profiles','/contact.html']
  };

  /* Search the public pages themselves instead of relying only on topic keywords. */
  const publicPages=['/about.html','/filmography.html','/music.html','/portfolio.html','/contact.html'];
  const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
  const normalize=s=>clean(String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' '));
  const stop=new Set('a an the and or to of in on for is are was were be been being it its he his him she her they their them i me my you your we our who what when where why how can could would should do does did tell about please give show view find me information details more know called name kikku pro uganda talire raymond'.split(' '));
  let indexPromise, siteIndex=[], profileFields={}, pending=false, customAnswers=[];
  function extractPage(path,doc){
    const main=doc.querySelector('main');if(!main)return;
    if(path==='/contact.html'){const email=main.querySelector('a.direct-card[href^="mailto:"]')?.getAttribute('href'),wa=main.querySelector('a.direct-card[href^="https://wa.me/"]')?.getAttribute('href');if(email)links.email[1]=email;if(wa)links.whatsapp[1]=wa;}
    main.querySelectorAll('script,style,nav,button,svg,figure,.cover-fallback,form').forEach(el=>el.remove());
    function add(el,title,body,kind='paragraph'){
      title=clean(title);body=clean(body);
      if(!body||body.length>1800)return;
      const section=el.closest('[id]'),anchor=section&&section.id&&/^[a-zA-Z0-9_-]+$/.test(section.id)?'#'+section.id:'';
      const href=path+anchor;
      if(!siteIndex.some(x=>x.href===href&&x.body===body))siteIndex.push({title,body,kind,href});
    }
    main.querySelectorAll('dt').forEach(dt=>{const dd=dt.nextElementSibling;if(dd&&dd.tagName==='DD'){const label=clean(dt.textContent),value=clean(dd.textContent);if(path==='/about.html')profileFields[normalize(label)]=value;add(dt,label,label+': '+value,'field');}});
    main.querySelectorAll('.music-item,.screen-card,.featured-film,.portfolio-card').forEach(el=>{const h=el.querySelector('h2,h3,h4,.music-info strong,strong');if(!h)return;const section=el.closest('section'),sectionTitle=section?.querySelector('h2')?.textContent;const body=clean(el.innerText||el.textContent);add(el,h.textContent,(sectionTitle&&path==='/music.html'?sectionTitle+' — ':'')+body,'card');});
    main.querySelectorAll('p,li,tr').forEach(el=>{if(el.closest('.music-item,.screen-card,.featured-film,.portfolio-card,aside'))return;const section=el.closest('section,article'),heading=section?.querySelector('h1,h2,h3')?.textContent||'';let body=el.tagName==='TR'?Array.from(el.querySelectorAll('td,th')).map(x=>clean(x.textContent)).join(' — '):el.textContent;if(clean(body).length>=16)add(el,heading,body);});
    main.querySelectorAll('.artist-grid a,.artist-card,.partner-card').forEach(el=>add(el,el.textContent,el.textContent,'card'));
  }
  function readSite(){
    if(!indexPromise)indexPromise=Promise.allSettled([...publicPages,'/assets/assistant-answers.json'].map(async path=>{
      const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),4500);
      try{const response=await fetch(path,{signal:controller.signal,cache:'no-cache'});if(!response.ok)return;if(path.endsWith('.json')){const items=await response.json();customAnswers=Array.isArray(items)?items.filter(x=>x&&typeof x.question==='string'&&typeof x.answer==='string'):[];return;}const markup=await response.text();const doc=new DOMParser().parseFromString(markup.replace(/<img\b[^>]*>/gi,''),'text/html');extractPage(path,doc);}finally{clearTimeout(timeout);}
    }));
    return indexPromise;
  }
  function source(href){return 'source:'+href;}
  function lookup(question){
    const query=normalize(question),tokens=[...new Set(query.split(' ').filter(t=>t.length>1&&!stop.has(t)))];
    if(!tokens.length)return null;
    const phrase=tokens.join(' ');
    const matches=siteIndex.map(item=>{
      const title=normalize(item.title),body=normalize(item.body),words=new Set((title+' '+body).split(' '));
      const hits=tokens.filter(t=>words.has(t)).length, exactTitle=title===phrase, exactBody=(' '+body+' ').includes(' '+phrase+' ');
      const all=hits===tokens.length;
      if(!all||(!exactTitle&&!exactBody&&tokens.length<2))return null;
      if(tokens.length===1&&!exactTitle)return null;
      let score=hits*4+(exactTitle?35:0)+(exactBody?18:0)+(item.kind==='card'?8:0)+(item.kind==='field'?5:0);
      if(tokens.length>1&&title.includes(phrase))score+=12;
      if(item.href.includes('#personal-life'))score+=8;
      score-=Math.min(item.body.length/250,5);
      return {item,score};
    }).filter(Boolean).sort((a,b)=>b.score-a.score);
    const best=matches[0]?.item;if(!best)return null;
    const lines=[best.body];
    if(best.kind==='paragraph'&&best.body.length<90){const next=matches.find(x=>x.item.href===best.href&&x.item.body!==best.body&&x.item.body.length>90&&x.item.body.length<450);if(next)lines.push(next.item.body);}
    return {role:'assistant',text:lines.join('\n\n'),links:[source(best.href)]};
  }
  function profileAnswer(question){
    const q=normalize(question);
    const f=(key,fallback)=>profileFields[key]||fallback;
    const answer=(text,anchor='profile')=>({role:'assistant',text,links:[source('/about.html#'+anchor)]});
    if(/\b(nalukwago|hannah|joy)\b/.test(q)||/\b(girlfriend|fiancee|fiance|fiancees|relationship|romantic partner|wife|married)\b/.test(q)){
      if(/\b(age|birthday|date of birth|how old|when was.*born)\b/.test(q))return answer('The website does not state Nalukwago Joy Hannah’s age or date of birth.','personal-life');
      return answer(f('girlfriend fiancee','Nalukwago Joy Hannah')+' is listed on the official biography as Talire Raymond’s girlfriend/fiancée. The biography describes her companionship, encouragement and support as an important part of his life.','personal-life');
    }
    if(/\b(parents|mother and father|father and mother)\b/.test(q))return answer('His parents are '+f('mother','Mrs. Nabiryo Annet')+' and '+f('father','Mr. Basoga Musa')+'.');
    if(/\b(nabiryo|annet|mother|mum|mom)\b/.test(q)&&!/\b(song|film|video|movie|engonzi)\b/.test(q))return answer(f('mother','Mrs. Nabiryo Annet')+' is listed as his mother.');
    if(/\b(basoga musa|father|dad)\b/.test(q)&&!/\b(song|film|video|movie|greedy|uneducated)\b/.test(q))return answer(f('father','Mr. Basoga Musa')+' is listed as his father.');
    if(/\b(age|birthday|date of birth|how old|when was.*born)\b/.test(q)){const dob=f('date of birth','15 March 2003');const date=new Date(dob),now=new Date();let age=now.getFullYear()-date.getFullYear();if(now.getMonth()<date.getMonth()||(now.getMonth()===date.getMonth()&&now.getDate()<date.getDate()))age--;return answer('Talire Raymond was born on '+dob+(Number.isFinite(age)?'. He is '+age+' years old.':'.'));}
    if(/\b(birthplace|where.*born|home village|where.*from)\b/.test(q))return answer('His birthplace is '+f('birthplace','Lubanyi Village, Jinja District')+', Uganda.');
    return null;
  }

  const welcome = {role:'assistant',text:'Hello! I’m the Kikku Pro Uganda website assistant. How can I help you?',links:[]};
  let history=[welcome], draft='', timer=0, readingUntil=0, hovering=false;
  try {const saved=JSON.parse(sessionStorage.getItem(storageKey)||'null');if(saved&&Array.isArray(saved.history)&&saved.history.length&&saved.history.length<=61){history=saved.history.filter(x=>x&&['assistant','user'].includes(x.role)&&typeof x.text==='string'&&Array.isArray(x.links));if(!history.length)history=[welcome];if(typeof saved.draft==='string')draft=saved.draft.slice(0,500);}} catch {}
  function save(){try{sessionStorage.setItem(storageKey,JSON.stringify({history,draft}));}catch{}}
  function append(item){const el=document.createElement('div');el.className='msg '+item.role;el.append(document.createTextNode(item.text));for(const key of item.links){let label,url;if(Object.prototype.hasOwnProperty.call(links,key)){[label,url]=links[key];}else if(typeof key==='string'&&key.startsWith('source:')){url=key.slice(7);if(!/^\/(?:about|filmography|music|portfolio|contact)\.html(?:#[a-zA-Z0-9_-]+)?$/.test(url))continue;label='View source on website';}else if(typeof key==='string'&&key.startsWith('custom:')){try{const u=new URL(key.slice(7),location.origin);if(!['https:','http:','mailto:','tel:'].includes(u.protocol)||u.username||u.password)continue;url=u.href;label='More information';}catch{continue;}}else continue;const a=document.createElement('a');a.href=url;a.textContent=label;if(url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer';}el.append(document.createElement('br'),a);}messages.append(el);}
  function suggestions(){const el=document.createElement('div');el.className='suggestions';['Who is Kikku Pro Uganda?','View film credits','Music promotion & artist management','Website & app development','Booking and collaborations'].forEach(q=>{const b=document.createElement('button');b.type='button';b.textContent=q;b.addEventListener('click',()=>ask(q));el.append(b);});messages.append(el);}
  function render(){messages.replaceChildren();history.forEach(append);if(history.length===1)suggestions();messages.scrollTop=messages.scrollHeight;}
  async function respond(question){
    await readSite();
    const q=question.toLowerCase().replace(/[’']/g,'');
    const result=(text,...ls)=>({role:'assistant',text,links:ls});
    if(/\b(hi|hello|hey|good morning|good evening)\b/.test(q)&&q.trim().split(/\s+/).length<=3)return result('Hello! Ask me about Kikku Pro Uganda’s biography, film credits, music projects, website and app development, services or contact details.','about','portfolio','contact');
    const queryNorm=' '+normalize(question)+' ';const custom=customAnswers.find(x=>x.question.split(',').map(normalize).some(k=>k.length>=2&&queryNorm.includes(' '+k+' ')));if(custom&&custom.answer.trim())return result(custom.answer.trim(),...(custom.url?['custom:'+custom.url]:[]));
    const profile=profileAnswer(question);if(profile)return profile;
    if(/\b(software|website development|web developer|web development|website design|app development|application development|mobile apps?|web apps?|apps|programming|coding|developer)\b|\b(build|create|design|develop|make)\b.*\b(website|app|software)\b/.test(q))return result('Kikku Pro Uganda builds websites and develops software, web applications and mobile apps. You can explore these development services in his portfolio or contact him to discuss a project.','technology','contact');
    const found=lookup(question);
    if(found&&!/\b(booking|hire|contact|email|whatsapp|price|cost|quote|book)\b/.test(q))return found;
    if(/stolen ties/.test(q))return result('The Stolen Ties is a 2026 Ugandan psychological thriller directed by Nsamba Seth. Kikku Pro contributed to production, writing, story editing, cinematography, film editing and music composition.','stolen','film');
    if(/booking|collaborat|hire|contact|email|whatsapp|phone|number|price|cost|quote|book\b/.test(q))return result('For bookings, creative collaborations and project enquiries, contact Kikku Pro Uganda directly through the email or WhatsApp links below. Pricing and availability can be discussed directly.','contact','email','whatsapp');
    if(/origin|meaning|why.*name|how.*name|da agent|bedbug/.test(q))return result('The name comes from the Luganda word “kiku” (bedbug). Inspired by Da Agent’s way of spelling his name, Talire added another K to make “Kikku”. “Pro” reflects production and promotion work, and “Uganda” identifies his country.','origin');
    if(/school|education|studied|study|early life|grew up/.test(q)&&!/market|digital|bricoss|choir/.test(q))return result('Talire Raymond was born in Lubanyi Village, Jinja District. His education included St. Kizito Mpala Primary School, Entebbe Secondary School, Bright Comprehensive Secondary School and Kisozi Seed Secondary School.','education');
    if(/choir|gospel|spring of hope|sacred/.test(q))return result('Kikku Pro Uganda works with Spring of Hope Choir BRICOSS and Sacred Gospel Choir BRICOSS on audiovisual production, promotion and creative media.','choir','music');
    if(/digital|marketing|bricoss|bright comprehensive/.test(q))return result('His digital media work includes institutional marketing and visual communication. He is the digital marketing agent at Bright Comprehensive Secondary School, Maddu.','marketing','portfolio');
    if(/smart wire|enkya ndi|solo release|own song/.test(q))return result('His personal music projects include Smart Wire and Enkya Ndi, which features SK Kikumba. His main professional focus is supporting artists and producing creative projects.','personal','music');
    if(/artist|promot|a&r|manag|hornet|katson|kikumba|mora ug|jam k|kamesh|urbanz|eng mo|red dazzle/.test(q))return result('Kikku Pro works as a music promoter and managing partner, supporting artists with promotion, distribution, project development and creative media. His collaborators and selected releases are listed on the biography and music pages.','artists','music');
    if(/film|movie|acting|actor|cinema|screen|poline|destiny|tough luck|greedy father|war of love|uneducated dad/.test(q))return result('His screen credits include The Stolen Ties, The Tough Luck, Poline (The Village Girl), The Destiny Entuuko, The Uneducated Dad and other short films. His work includes editing, cinematography, production and acting.','film','imdb');
    if(/music|song|listen|release|track|bandcamp|spotify|mdundo/.test(q))return result('Explore his music promotion projects, video editing credits, artist collaborations and personal releases on the Music page.','music');
    if(/skill|service|portfolio|design|photograph|edit|producer|production|work/.test(q))return result('His services include film production, cinematography, video editing, music promotion, artist management, photography, graphic design, songwriting, digital marketing, website design and development, software development and web and mobile app development.','portfolio','contact');
    if(/social|facebook|instagram|tiktok|youtube|twitter|linkedin|imdb|profile/.test(q))return result('His official website links to IMDb, Facebook, TikTok, YouTube, X, LinkedIn and music platforms.','profiles','imdb');
    if(/girlfriend|fianc|relationship|partner|family|parent|mother|father|birth|age|born|biograph|who is|talire|kikku|about|name/.test(q))return result('Kikku Pro Uganda is the professional name of Talire Raymond, a Ugandan filmmaker, music promoter, web and software developer, and digital media specialist from Lubanyi Village, Jinja District. His biography includes his background, career and personal profile.','about');
    return result('I don’t have a reliable answer to that question in my website guide. Try asking about film, music, website and app development, services or biography, or contact Kikku Pro Uganda directly.','contact');
  }
  function collapse(manual=false){clearTimeout(timer);panel.hidden=true;launch.setAttribute('aria-expanded','false');launch.setAttribute('aria-label','Open Kikku Pro Assistant');hovering=false;if(manual)launch.focus();}
  function schedule(){clearTimeout(timer);if(panel.hidden||hovering||panel.contains(root.activeElement)||input.value.trim()||pending)return;timer=setTimeout(()=>{if(!hovering&&!panel.contains(root.activeElement)&&!input.value.trim())collapse();},Math.max(5000,readingUntil-Date.now()+5000));}
  function open(){panel.hidden=false;launch.setAttribute('aria-expanded','true');launch.setAttribute('aria-label','Minimize Kikku Pro Assistant');input.value=draft;render();readSite();schedule();}
  async function ask(value){const q=value.trim().slice(0,500);if(!q||pending)return;pending=true;const send=root.querySelector('.send');send.disabled=true;history.push({role:'user',text:q,links:[]});input.value='';draft='';save();render();const working=document.createElement('div');working.className='msg';working.textContent='Checking the website…';messages.append(working);messages.scrollTop=messages.scrollHeight;schedule();let reply;try{reply=await respond(q);}catch{reply={role:'assistant',text:'I couldn’t check the website right now. Please try again or use the contact page.',links:['contact']};}history.push(reply);if(history.length>61)history=[welcome,...history.slice(-60)];pending=false;send.disabled=false;save();render();if(panel.contains(root.activeElement)&&!input.value.trim())root.activeElement.blur();readingUntil=Date.now()+20000;schedule();}
  launch.addEventListener('click',()=>panel.hidden?open():collapse(true));
  root.querySelector('.close').addEventListener('click',()=>collapse(true));
  form.addEventListener('submit',e=>{e.preventDefault();ask(input.value);});
  input.addEventListener('input',()=>{draft=input.value;save();schedule();});
  panel.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen'){hovering=true;schedule();}});
  panel.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen'){hovering=false;schedule();}});
  panel.addEventListener('pointerdown',schedule);panel.addEventListener('focusin',schedule);panel.addEventListener('focusout',()=>setTimeout(schedule,0));messages.addEventListener('scroll',schedule,{passive:true});
  root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();e.stopPropagation();collapse(true);}});
  window.addEventListener('pagehide',save);window.addEventListener('pageshow',()=>{if(!panel.hidden)schedule();});
})();

/* Admin entry point: GitHub permissions protect content publishing. */
(function(){document.querySelectorAll('footer').forEach(f=>{if(f.querySelector('[data-kikku-admin]'))return;const a=document.createElement('a');a.href='/admin/';a.textContent='Admin login';a.dataset.kikkuAdmin='';a.style.cssText='display:inline-block;margin-left:18px;color:#d8b46e;font-size:12px;text-decoration:underline;text-underline-offset:3px';f.append(a);});})();
