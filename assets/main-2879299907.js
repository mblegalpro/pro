const legacy={"index.html": "/", "terms/index.html": "/terms/", "business/index.html": "/business/", "services/index.html": "/services/", "en/index.html": "/en/", "private/index.html": "/private/", "contacts/index.html": "/contacts/", "practices/index.html": "/practices/", "international/index.html": "/international/", "about/index.html": "/about/", "privacy/index.html": "/privacy/", "en/terms/index.html": "/en/terms/", "en/business/index.html": "/en/business/", "en/services/index.html": "/en/services/", "en/private/index.html": "/en/private/", "en/contacts/index.html": "/en/contacts/", "en/practices/index.html": "/en/practices/", "en/international/index.html": "/en/international/", "en/about/index.html": "/en/about/", "en/privacy/index.html": "/en/privacy/", "en/practices/market-entry/index.html": "/en/practices/market-entry/", "en/practices/civil-disputes/index.html": "/en/practices/civil-disputes/", "en/practices/international-disputes/index.html": "/en/practices/international-disputes/", "en/practices/labour-migration/index.html": "/en/practices/labour-migration/", "en/practices/property/index.html": "/en/practices/property/", "en/practices/disputes-insolvency/index.html": "/en/practices/disputes-insolvency/", "en/practices/tax-regulation/index.html": "/en/practices/tax-regulation/", "en/practices/private-property/index.html": "/en/practices/private-property/", "en/practices/intellectual-property/index.html": "/en/practices/intellectual-property/", "en/practices/foreign-tax/index.html": "/en/practices/foreign-tax/", "en/practices/overseas/index.html": "/en/practices/overseas/", "en/practices/rights-reputation/index.html": "/en/practices/rights-reputation/", "en/practices/family/index.html": "/en/practices/family/", "en/practices/company-support/index.html": "/en/practices/company-support/", "en/practices/employment-migration/index.html": "/en/practices/employment-migration/", "en/practices/corporate/index.html": "/en/practices/corporate/", "practices/market-entry/index.html": "/practices/market-entry/", "practices/civil-disputes/index.html": "/practices/civil-disputes/", "practices/international-disputes/index.html": "/practices/international-disputes/", "practices/labour-migration/index.html": "/practices/labour-migration/", "practices/property/index.html": "/practices/property/", "practices/disputes-insolvency/index.html": "/practices/disputes-insolvency/", "practices/tax-regulation/index.html": "/practices/tax-regulation/", "practices/private-property/index.html": "/practices/private-property/", "practices/intellectual-property/index.html": "/practices/intellectual-property/", "practices/foreign-tax/index.html": "/practices/foreign-tax/", "practices/overseas/index.html": "/practices/overseas/", "practices/rights-reputation/index.html": "/practices/rights-reputation/", "practices/family/index.html": "/practices/family/", "practices/company-support/index.html": "/practices/company-support/", "practices/employment-migration/index.html": "/practices/employment-migration/", "practices/corporate/index.html": "/practices/corporate/"};const [old,par]=location.hash.slice(1).split('?');if(Object.hasOwn(legacy,old))location.replace(legacy[old]+(par?'#'+par:''));
function revealService(){
 const item=document.getElementById(location.hash.slice(1));
 if(item && item.matches('details[data-key]')){item.open=true;item.scrollIntoView({block:'start'});}
}
revealService();window.addEventListener('hashchange',revealService);
let mskTimer;
function showMoscowTime(){
 clearTimeout(mskTimer);
 const clock=document.getElementById('msk');
 if(!clock)return;
 const now=new Date();
 const [h,m]=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Moscow',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(now).split(':');
 clock.dateTime=h+':'+m;
 const digits=clock.querySelectorAll('span'),hands=clock.querySelectorAll('path');
 digits[0].textContent=h;digits[1].textContent=m;
 hands[0].setAttribute('transform','rotate('+((h%12)*30+m/2)+' 10 10)');
 hands[1].setAttribute('transform','rotate('+(m*6)+' 10 10)');
 mskTimer=setTimeout(showMoscowTime,60020-now.getTime()%60000);
}
showMoscowTime();
(()=>{
const en=document.documentElement.lang==="en",key="mb-analytics-v3";
function start(){
 if(window.mbMetricsActive)return;
 window.mbMetricsActive=true;
 const id=115228465;
 const layer=window.dataLayer=window.dataLayer||[];
 const gtag=window.gtag=window.gtag||function(){layer.push(arguments)};
 gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 layer.push({'gtm.start':Date.now(),event:'gtm.js'});
 const google=document.createElement('script');
 google.async=true;
 google.src='https://www.googletagmanager.com/gtm.js?id=GTM-5Q33W44Z';
 document.head.append(google);
 const ym=window.ym=window.ym||function(){(ym.a=ym.a||[]).push(arguments)};
 ym.l=Date.now();
 const tag=document.createElement('script');
 tag.async=true;
 tag.src='https://mc.yandex.ru/metrika/tag.js?id='+id;
 if(!Array.from(document.scripts).some(s=>s.src===tag.src))document.head.append(tag);
 ym(id,'init',{ssr:true,defer:true,webvisor:true,clickmap:true,ecommerce:'dataLayer',referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});
 let previous=document.referrer;
 function pageView(){
  ym(id,'hit',location.href,{title:document.title,referer:previous});
  previous=location.href;
 }
 pageView();
 
 document.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');
  if(!link)return;
  const url=new URL(link.href,location.href);
  const goal=url.protocol==='tel:'?'click_phone':url.protocol==='mailto:'?'click_email':
   url.hostname==='wa.me'?'click_whatsapp':url.hostname==='t.me'?(url.pathname.toLowerCase()==='/mblegalbot'?'click_telegram_bot':url.pathname==='/mb_legal'?'click_telegram_channel':'click_telegram'):null;
  if(goal){
   gtag('event',goal,{send_to:'G-7VR7S4VHKR'});
   ym(id,'reachGoal',goal);
  }
 },true);
}
let saved;try{saved=localStorage.getItem(key)}catch{}
const panel=document.createElement('aside');panel.className='metrics';const slot=document.createElement('div');
slot.className='cookie-position';
document.querySelector('footer').before(slot);
slot.append(panel);

panel.setAttribute('role','region');
panel.setAttribute('aria-label','Cookie');
const info=document.createElement('a');info.href=document.querySelector('.policies a:last-child').href;
info.href+='#analytics';
info.textContent=en?'Learn more':'Подробнее';
const copy=document.createElement('span');
copy.textContent=en?'We use cookies for analytics. ':'Мы используем cookie для аналитики. ';
info.target='_blank';info.rel='noopener';info.title=en?'Privacy policy':'Политика конфиденциальности';
copy.append(info);panel.append(copy);
const actions=document.createElement('div');panel.append(actions);
function btn(parent,label,action){const b=document.createElement('button');b.textContent=label;b.onclick=action;parent.append(b)}
function choose(value){
 try{localStorage.setItem(key,value)}catch{}
 panel.hidden=true;if(saved==='yes'&&value==='no')location.reload();else if(saved!=='yes'&&value==='yes')start();saved=value
}
btn(actions,en?'I agree':'Соглашаюсь',()=>choose('yes'));
btn(actions,en?'Decline':'Отказаться',()=>choose('no'));
panel.onkeydown=e=>{if(e.key==='Escape')panel.hidden=true};
btn(document.querySelector('.policies'),en?'Cookies':'Cookie',()=>{panel.hidden=false;actions.firstChild.focus();panel.scrollIntoView({block:'nearest'})});
panel.hidden=!!saved||!!document.querySelector(".legal");if(saved==='yes')start()
})();
