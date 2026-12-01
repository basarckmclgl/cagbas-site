(()=>{'use strict';
const KEY='cagbas_cookie_preferences_v1';
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(_){return null}};
const save=(analytics,marketing)=>{try{localStorage.setItem(KEY,JSON.stringify({necessary:true,analytics,marketing,updatedAt:new Date().toISOString()}))}catch(_){}};
const style=document.createElement('style');
style.textContent=`
#cagbas-cookie-consent{position:fixed;right:18px;bottom:18px;z-index:1000000;width:min(360px,calc(100vw - 28px));padding:19px 18px 16px;background:#fff;border:1px solid #e5e9ed;border-radius:12px;box-shadow:0 14px 45px #071c3526;color:#172b40;font:12px/1.55 Arial,sans-serif}
#cagbas-cookie-consent[hidden]{display:none!important}
#cagbas-cookie-consent .cc-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 5px}
#cagbas-cookie-consent .cc-title{font-size:16px;letter-spacing:.1px;font-weight:800;margin:0;color:#142c46}
#cagbas-cookie-consent .cc-close{flex:0 0 24px;width:24px;height:24px;min-height:24px;padding:0;border:0;border-radius:50%;background:#f0f2f4;color:#526273;font-size:17px;line-height:1}
#cagbas-cookie-consent .cc-copy{font-size:10px;letter-spacing:.45px;line-height:1.65;color:#75818d;margin:0 0 13px;max-width:290px}
#cagbas-cookie-consent .cc-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-top:1px solid #e7eaed}
#cagbas-cookie-consent .cc-row-copy{min-width:0}
#cagbas-cookie-consent .cc-row-title{display:block;font-size:10px;font-weight:800;color:#24384c;margin-bottom:2px}
#cagbas-cookie-consent .cc-row-desc{display:block;font-size:9px;line-height:1.45;color:#89939d}
#cagbas-cookie-consent .cc-required-state{width:14px;height:14px;flex:0 0 14px;accent-color:#0d7897}
#cagbas-cookie-consent .cc-switch{position:relative;display:inline-flex;flex:0 0 28px;width:28px;height:16px}
#cagbas-cookie-consent .cc-switch input{position:absolute;opacity:0;width:1px;height:1px}
#cagbas-cookie-consent .cc-switch span{width:28px;height:16px;border-radius:20px;background:#cbd3da;transition:background .18s;cursor:pointer}
#cagbas-cookie-consent .cc-switch span:after{content:'';display:block;width:12px;height:12px;margin:2px;border-radius:50%;background:#fff;transition:transform .18s}
#cagbas-cookie-consent .cc-switch input:checked+span{background:#ff7a24}
#cagbas-cookie-consent .cc-switch input:checked+span:after{transform:translateX(12px)}
#cagbas-cookie-consent .cc-switch input:focus-visible+span{outline:2px solid #087fa4;outline-offset:3px}
#cagbas-cookie-consent .cc-actions{display:flex;gap:6px;margin-top:13px}
#cagbas-cookie-consent .cc-actions button{min-height:32px;flex:1;padding:7px 8px;border-radius:7px;font-size:9px;font-weight:800;white-space:nowrap;cursor:pointer}
#cagbas-cookie-consent .cc-reject{border:1px solid #cfd7de;background:#fff;color:#26394c}
#cagbas-cookie-consent .cc-save{border:1px solid #d4dce3;background:#f2f5f7;color:#26394c}
#cagbas-cookie-consent .cc-accept{border:1px solid #ff7626;background:#ff7626;color:#fff}
#cagbas-cookie-consent .cc-links{display:flex;justify-content:space-between;gap:10px;margin-top:10px}
#cagbas-cookie-consent .cc-links a{font-size:9px;color:#6c7b89;text-decoration:underline}
@media(max-width:520px){#cagbas-cookie-consent{right:10px;bottom:10px;width:calc(100vw - 20px);padding:16px 14px 13px}#cagbas-cookie-consent .cc-actions button{font-size:8px;padding:7px 5px}}
`;
document.head.appendChild(style);
const panel=document.createElement('section');panel.id='cagbas-cookie-consent';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Çerez tercihleri');panel.setAttribute('aria-live','polite');
panel.innerHTML='<div class="cc-head"><h2 class="cc-title">Çerez tercihleri</h2><button type="button" class="cc-close" aria-label="Kapat">×</button></div><p class="cc-copy">Zorunlu çerezler sitenin çalışması için gereklidir. Analitik çerezleri yalnızca izninizle kullanılır.</p><div class="cc-row"><div class="cc-row-copy"><span class="cc-row-title">Zorunlu çerezler</span><span class="cc-row-desc">Güvenlik ve temel site işlevleri için gereklidir; kapatılamaz.</span></div><input class="cc-required-state" type="checkbox" checked disabled aria-label="Zorunlu çerezler her zaman aktif"></div><div class="cc-row"><div class="cc-row-copy"><label class="cc-row-title" for="cc-analytics">Analitik çerezleri</label><span class="cc-row-desc">Ziyaret ve kullanım istatistiklerini Google Analytics ile ölçmemizi sağlar.</span></div><label class="cc-switch"><input id="cc-analytics" type="checkbox"><span></span></label></div><div class="cc-row"><div class="cc-row-copy"><label class="cc-row-title" for="cc-marketing">Reklam / pazarlama çerezleri</label><span class="cc-row-desc">İlgi alanlarınıza uygun reklam ve kampanyaların sunulmasına yardımcı olur.</span></div><label class="cc-switch"><input id="cc-marketing" type="checkbox"><span></span></label></div><div class="cc-actions"><button type="button" class="cc-reject">Reddet</button><button type="button" class="cc-save">Tercihlerimi kaydet</button><button type="button" class="cc-accept">Tümünü kabul et</button></div><div class="cc-links"><a href="/yasal-bilgilendirme.html#cerezler">Çerez politikası</a><a href="/yasal-bilgilendirme.html">Gizlilik ve KVKK</a></div>';
document.body.appendChild(panel);
const analytics=panel.querySelector('#cc-analytics');
const marketing=panel.querySelector('#cc-marketing');
const open=()=>{const current=read();analytics.checked=!!(current&&current.analytics);marketing.checked=!!(current&&current.marketing);panel.hidden=false};
const close=()=>{panel.hidden=true};
const finish=(analyticsValue,marketingValue)=>{save(analyticsValue,marketingValue);close();window.dispatchEvent(new CustomEvent('cagbas:cookie-consent',{detail:{necessary:true,analytics:analyticsValue,marketing:marketingValue}}))};
panel.querySelector('.cc-close').addEventListener('click',close);
panel.querySelector('.cc-reject').addEventListener('click',()=>{analytics.checked=false;marketing.checked=false;finish(false,false)});
panel.querySelector('.cc-save').addEventListener('click',()=>finish(analytics.checked,marketing.checked));
panel.querySelector('.cc-accept').addEventListener('click',()=>{analytics.checked=true;marketing.checked=true;finish(true,true)});
document.addEventListener('click',e=>{if(e.target.closest('.footer-cookie-settings,[data-cookie-settings]')){e.preventDefault();open()}});
const current=read();if(!current)open();else{analytics.checked=!!current.analytics;marketing.checked=!!current.marketing;}
window.CAGBASCookieConsent={open,read};
})();