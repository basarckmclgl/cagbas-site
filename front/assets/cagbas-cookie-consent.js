(()=>{'use strict';
const KEY='cagbas_cookie_preferences_v1';
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(_){return null}};
const save=value=>{try{localStorage.setItem(KEY,JSON.stringify({necessary:true,analytics:value,marketing:value,updatedAt:new Date().toISOString()}))}catch(_){}};
const style=document.createElement('style');
style.textContent=`
#cagbas-cookie-consent{position:fixed;right:18px;bottom:18px;z-index:1000000;width:min(360px,calc(100vw - 28px));padding:16px;background:#fff;border:1px solid #dfe7ef;border-radius:16px;box-shadow:0 14px 45px #071c3530;color:#17324e;font:13px/1.5 Arial,sans-serif}
#cagbas-cookie-consent[hidden]{display:none!important}
#cagbas-cookie-consent .cc-title{font-size:14px;font-weight:800;margin:0 0 5px;color:#09294e}
#cagbas-cookie-consent .cc-copy{font-size:11px;color:#62758a;margin:0 0 11px}
#cagbas-cookie-consent .cc-required{display:flex;align-items:center;justify-content:space-between;padding:8px 10px;margin-bottom:11px;background:#f4f7fa;border-radius:9px;font-size:11px}
#cagbas-cookie-consent .cc-required b{color:#16815c;font-size:10px}
#cagbas-cookie-consent .cc-actions{display:flex;gap:8px}
#cagbas-cookie-consent button{min-height:36px;flex:1;border-radius:9px;padding:8px 10px;font-size:11px;font-weight:800;cursor:pointer}
#cagbas-cookie-consent .cc-accept{border:1px solid #ff7626;background:#ff7626;color:#fff}
#cagbas-cookie-consent .cc-reject{border:1px solid #cbd6e1;background:#fff;color:#17324e}
#cagbas-cookie-consent .cc-links{display:flex;justify-content:space-between;gap:10px;margin-top:9px}
#cagbas-cookie-consent .cc-links a{font-size:10px;color:#60768c;text-decoration:underline}
@media(max-width:520px){#cagbas-cookie-consent{right:10px;bottom:10px;width:calc(100vw - 20px);padding:13px}}
`;
document.head.appendChild(style);
const panel=document.createElement('section');panel.id='cagbas-cookie-consent';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Çerez tercihleri');panel.setAttribute('aria-live','polite');
panel.innerHTML='<h2 class="cc-title">Çerez tercihleri</h2><p class="cc-copy">Sitemizin güvenli ve doğru çalışması için zorunlu çerezler kullanılır. İsteğe bağlı çerezler yalnızca izninizle etkinleştirilir.</p><div class="cc-required"><span>Zorunlu çerezler</span><b>HER ZAMAN AKTİF</b></div><div class="cc-actions"><button type="button" class="cc-reject">Reddet</button><button type="button" class="cc-accept">Kabul Et</button></div><div class="cc-links"><a href="/yasal-bilgilendirme.html#cerezler">Çerez politikası</a><a href="/yasal-bilgilendirme.html">Gizlilik ve KVKK</a></div>';
document.body.appendChild(panel);
const open=()=>{panel.hidden=false};
const close=()=>{panel.hidden=true};
panel.querySelector('.cc-accept').addEventListener('click',()=>{save(true);close();window.dispatchEvent(new CustomEvent('cagbas:cookie-consent',{detail:{analytics:true,marketing:true}}))});
panel.querySelector('.cc-reject').addEventListener('click',()=>{save(false);close();window.dispatchEvent(new CustomEvent('cagbas:cookie-consent',{detail:{analytics:false,marketing:false}}))});
document.addEventListener('click',e=>{if(e.target.closest('.footer-cookie-settings,[data-cookie-settings]')){e.preventDefault();open()}});
if(!read())open();
window.CAGBASCookieConsent={open,read};
})();