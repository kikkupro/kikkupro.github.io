/* Consent-based Google Analytics for the public website only. */
(function(){
  'use strict';
  const ID='G-311FS33R6H', KEY='kikku-analytics-consent-v1', DISABLE='ga-disable-'+ID;
  const pages=new Set(['/','/index.html','/about.html','/filmography.html','/music.html','/portfolio.html','/contact.html']);
  if(!pages.has(location.pathname)||document.querySelector('[data-kikku-analytics]'))return;
  let started=false, choice=null;
  try{choice=localStorage.getItem(KEY)}catch(e){}
  if(choice!=='granted'&&choice!=='denied')choice=null;
  function start(){
    if(started||choice!=='granted')return;
    started=true;window[DISABLE]=false;
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
    const g=window.gtag;
    g('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    g('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    g('js',new Date());
    let ref='';
    try{const u=new URL(document.referrer);if(u.protocol==='https:'||u.protocol==='http:')ref=u.origin+(u.origin===location.origin&&pages.has(u.pathname)?u.pathname:'/');}catch(e){}
    const page=location.origin+(location.pathname==='/index.html'?'/':location.pathname);
    g('config',ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:page,page_referrer:ref});
    g('event','page_view',{send_to:ID,page_location:page,page_referrer:ref,page_title:document.title});
    const tag=document.createElement('script');
    tag.async=true;tag.referrerPolicy='no-referrer';
    tag.src='https://www.googletagmanager.com/gtag/js?id='+ID;
    document.head.append(tag);
  }
  function clearAnalyticsCookies(){
    for(const item of document.cookie.split(';')){
      const name=item.split('=')[0].trim();
      if(name==='_ga'||name.startsWith('_ga_')){
        document.cookie=name+'=; Max-Age=0; path=/; SameSite=Lax';
        document.cookie=name+'=; Max-Age=0; path=/; domain='+location.hostname+'; SameSite=Lax';
      }
    }
  }
  const host=document.createElement('div');host.setAttribute('data-kikku-analytics','');
  document.body.append(host);
  const root=host.attachShadow({mode:'open'});
  root.innerHTML='<style>:host{position:fixed;left:max(16px,env(safe-area-inset-left));bottom:max(16px,env(safe-area-inset-bottom));z-index:2147482999;display:block;font:14px/1.45 Arial,Helvetica,sans-serif;color:#fff6e8;max-width:calc(100vw - 100px)}*{box-sizing:border-box}.panel{width:350px;max-width:100%;background:#1d1813;border:1px solid #98723f;border-radius:8px;padding:16px;box-shadow:0 4px 24px #0008}.panel[hidden]{display:none}h2{font-size:16px;margin:0 0 6px}p{margin:0 0 12px;color:#e3d9cb}a{color:#ecc580;text-decoration:underline;text-underline-offset:2px}.actions{display:flex;gap:8px;flex-wrap:wrap}button{font:600 14px Arial,sans-serif;padding:10px 12px;min-height:40px;flex:1;background:#dfb362;color:#100d0a;border:1px solid #dfb362;border-radius:4px;cursor:pointer}button:focus-visible,a:focus-visible{outline:2px solid #fff6e8;outline-offset:3px}@media(max-width:600px){:host{left:12px;right:12px;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 68px);max-width:none}.panel{width:100%}}</style><section class="panel" role="region" aria-labelledby="kikku-analytics-title" hidden><h2 id="kikku-analytics-title">Website analytics</h2><p>Allow Google Analytics to use cookies and measure visits, devices and traffic sources? Analytics is optional. <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer" target="_blank">How Google uses data</a>. Change your choice in the footer anytime.</p><div class="actions"><button type="button" data-choice="denied">Decline</button><button type="button" data-choice="granted">Allow analytics</button></div></section>';
  const panel=root.querySelector('.panel');
  const footer=document.querySelector('footer');
  let trigger=null;
  function open(){panel.hidden=false;root.querySelector('[data-choice="denied"]').focus()}
  if(footer){
    trigger=document.createElement('button');trigger.type='button';trigger.textContent='Analytics settings';
    trigger.style.cssText='display:inline-block;margin-left:18px;padding:0;border:0;background:transparent;color:#d8b46e;font:inherit;font-size:12px;cursor:pointer;text-decoration:underline;text-underline-offset:3px';
    footer.append(trigger);trigger.addEventListener('click',open);
  }
  function setChoice(value){
    const wasStarted=started;
    choice=value;
    try{localStorage.setItem(KEY,value)}catch(e){}
    panel.hidden=true;
    if(value==='granted')start();
    else{window[DISABLE]=true;clearAnalyticsCookies();if(wasStarted){location.reload();return;}}
    if(trigger&&root.activeElement)trigger.focus({preventScroll:true});
  }
  root.querySelectorAll('[data-choice]').forEach(button=>button.addEventListener('click',()=>setChoice(button.dataset.choice)));
  window.addEventListener('storage',event=>{
    if(event.key!==KEY)return;
    if(event.newValue==='granted'){choice='granted';panel.hidden=true;start();}
    else{choice=event.newValue==='denied'?'denied':null;window[DISABLE]=true;clearAnalyticsCookies();if(started)location.reload();else panel.hidden=choice==='denied';}
  });
  if(choice==='granted')start();else if(choice===null)panel.hidden=false;else window[DISABLE]=true;
})();