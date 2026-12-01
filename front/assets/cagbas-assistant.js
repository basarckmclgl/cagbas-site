(() => {
 if (window.__CAGBAS_ASSISTANT__) return; window.__CAGBAS_ASSISTANT__=true;
 const phone="905384483866", services=["Web Tasarım","Grafik Tasarım","Sosyal Medya Yönetimi","Dijital Pazarlama"], state={service:"",messages:[]};
 const css=document.createElement("style");css.textContent=`
 #cagbas-assistant{position:fixed;right:22px;bottom:22px;z-index:999999;font-family:Arial,sans-serif;color:#122b47}#cagbas-assistant *{box-sizing:border-box}
 #cagbas-assistant-toggle{border:0;border-radius:999px;background:#09294e;color:#fff;padding:13px 18px;display:flex;align-items:center;gap:10px;box-shadow:0 8px 28px #071c3540;cursor:pointer;font-size:14px;font-weight:700}
 #cagbas-assistant-toggle i{width:9px;height:9px;background:#35d39a;border-radius:50%;box-shadow:0 0 0 4px #35d39a25}
 #cagbas-assistant-window{display:none;position:absolute;right:0;bottom:66px;width:min(370px,calc(100vw - 28px));height:min(540px,calc(100dvh - 110px));background:#fff;border:1px solid #e4eaf0;border-radius:18px;box-shadow:0 18px 60px #071c3530;overflow:hidden;flex-direction:column}
 #cagbas-assistant-window.open{display:flex}.cagbas-bot-head{background:#09294e;color:#fff;padding:16px;display:flex;align-items:center;justify-content:space-between}
 .cagbas-bot-brand{font-size:14px;font-weight:800;letter-spacing:.08em}.cagbas-bot-sub{font-size:11px;color:#c4d1df;margin-top:4px}
 .cagbas-bot-close{border:1px solid #ffffff55;background:transparent;color:#fff;border-radius:50%;width:30px;height:30px;font-size:19px;cursor:pointer}
 .cagbas-bot-log{padding:15px;overflow:auto;flex:1;background:#f6f8fb;display:flex;flex-direction:column;gap:10px}
 .cagbas-bot-msg{max-width:88%;padding:11px 13px;border-radius:13px;font-size:13px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}
 .cagbas-bot-msg.bot{align-self:flex-start;background:#fff;border:1px solid #e6ebf0;border-bottom-left-radius:4px}.cagbas-bot-msg.user{align-self:flex-end;background:#e8f1fa;color:#102b49;border-bottom-right-radius:4px}
 .cagbas-bot-choices{display:flex;flex-wrap:wrap;gap:7px}.cagbas-bot-choices button{border:1px solid #cdd9e5;background:#fff;color:#09294e;border-radius:999px;padding:8px 11px;font-size:12px;cursor:pointer}
 .cagbas-bot-choices button:hover{border-color:#ed6a35;background:#fff8f4}.cagbas-bot-form{display:flex;gap:8px;padding:11px;border-top:1px solid #e8edf2;background:#fff}
 .cagbas-bot-form input{min-width:0;flex:1;border:1px solid #dce4ec;border-radius:10px;padding:11px;font-size:13px;outline:none}.cagbas-bot-form input:focus{border-color:#ed6a35}
 .cagbas-bot-form button{border:0;border-radius:10px;background:#ed6a35;color:#fff;padding:0 14px;font-weight:700;cursor:pointer}
 .cagbas-bot-wa{display:inline-flex;margin-top:7px;background:#20bd68;color:#fff!important;text-decoration:none;padding:9px 12px;border-radius:9px;font-size:12px;font-weight:700}
 @media(max-width:600px){#cagbas-assistant{right:12px;bottom:14px}#cagbas-assistant-toggle{padding:12px 15px}}`;
 document.head.appendChild(css);
 const root=document.createElement("div");root.id="cagbas-assistant";root.innerHTML=`
 <section id="cagbas-assistant-window" aria-label="ÇAĞBAŞ Proje Asistanı"><header class="cagbas-bot-head"><div><div class="cagbas-bot-brand">ÇAĞBAŞ <span style="color:#f17a43">ASİSTAN</span></div><div class="cagbas-bot-sub">Projeniz için doğru yönlendirme</div></div><button class="cagbas-bot-close" type="button" aria-label="Sohbeti kapat">×</button></header><div class="cagbas-bot-log" aria-live="polite"></div><form class="cagbas-bot-form"><input aria-label="Mesajınız" placeholder="Size nasıl yardımcı olabiliriz?" maxlength="500"><button type="submit">Gönder</button></form></section><button id="cagbas-assistant-toggle" type="button"><i></i> Proje Asistanı</button>`;
 document.body.appendChild(root);
 const panel=root.querySelector("#cagbas-assistant-window"),log=root.querySelector(".cagbas-bot-log"),input=root.querySelector("input");
 function say(t,who="bot",html=false){const d=document.createElement("div");d.className="cagbas-bot-msg "+who;html?d.insertAdjacentHTML("beforeend",t):d.textContent=t;log.appendChild(d);log.scrollTop=log.scrollHeight;}
 function picks(items){const w=document.createElement("div");w.className="cagbas-bot-choices";items.forEach(x=>{const b=document.createElement("button");b.type="button";b.textContent=x.label;b.onclick=()=>{say(x.label,"user");x.run()};w.appendChild(b)});log.appendChild(w);log.scrollTop=log.scrollHeight;}
 function wa(){const msg=["Merhaba ÇAĞBAŞ, web sitenizdeki Proje Asistanı üzerinden ulaşıyorum.","İlgilendiğim hizmet: "+(state.service||"Belirtilmedi"),"Görüşme özeti:",...state.messages.slice(-8)].join("\n");say('Bu ihtiyaca uygun hazır bir örnek bulamadıysanız projenizi WhatsApp üzerinden birlikte değerlendirebiliriz.<br><a class="cagbas-bot-wa" target="_blank" rel="noopener noreferrer" href="https://wa.me/'+phone+'?text='+encodeURIComponent(msg)+'">WhatsApp üzerinden görüş</a>',"bot",true);}
 function catalog(){say("Çalışma örneklerini katalog sayfamızda inceleyebilirsiniz. Aradığınız örneği bulamazsanız WhatsApp üzerinden özel projenizi konuşabiliriz.");const a=document.createElement("a");a.href="/katalog.html";a.textContent="Kataloğu görüntüle";a.style.cssText="font-size:13px;color:#e9632c;font-weight:700";log.appendChild(a);picks([{label:"Aradığım örneği bulamadım",run:wa},{label:"Hizmetleri göster",run:start}]);}
 function choose(s){state.service=s;state.messages.push("Hizmet: "+s);say(s+" için yardımcı olayım. Nasıl ilerlemek istersiniz?");picks([{label:"Örnekleri incele",run:catalog},{label:"Hizmet hakkında bilgi",run:()=>say(s+" kapsamında ihtiyacınızı, hedefinizi ve beklentinizi netleştirebiliriz. Projenizi birkaç cümleyle anlatabilirsiniz.")},{label:"Özel proje görüşmesi",run:wa}]);}
 function start(){say("Merhaba! Ben ÇAĞBAŞ Proje Asistanı. Dijital projeniz için doğru hizmeti ve örnek çalışmaları bulmanıza yardımcı olabilirim. Hangi konuda destek arıyorsunuz?");picks(services.map(s=>({label:s,run:()=>choose(s)})));}
 function answer(v){const t=v.toLocaleLowerCase("tr-TR");state.messages.push(v);
 if(/web|site|internet|kurumsal/.test(t))return choose(services[0]);if(/grafik|logo|kimlik|afiş|broşür/.test(t))return choose(services[1]);if(/sosyal medya|instagram|içerik|post|reels/.test(t))return choose(services[2]);if(/reklam|pazarlama|seo|google|kampanya/.test(t))return choose(services[3]);if(/örnek|katalog|portföy|çalışma/.test(t))return catalog();
 if(/fiyat|ücret|bütçe|teklif/.test(t)){say("Proje fiyatı kapsam ve ihtiyaçlara göre belirlenir. En doğru değerlendirme için WhatsApp üzerinden görüşebiliriz.");return wa();}
 say("Size doğru yönlendirme yapabilmem için hizmet alanını seçebilirsiniz.");picks(services.map(s=>({label:s,run:()=>choose(s)})));}
 function openAssistant(){panel.classList.add("open");if(!log.children.length)start();}
 root.querySelector("#cagbas-assistant-toggle").onclick=()=>{if(panel.classList.contains("open"))panel.classList.remove("open");else openAssistant();};
 document.addEventListener("click",e=>{const trigger=e.target.closest('[data-open-assistant],a[href="#cagbas-assistant"]');if(!trigger)return;e.preventDefault();openAssistant();});
 root.querySelector(".cagbas-bot-close").onclick=()=>panel.classList.remove("open");
 root.querySelector("form").onsubmit=e=>{e.preventDefault();const v=input.value.trim();if(!v)return;input.value="";say(v,"user");answer(v);};
})();