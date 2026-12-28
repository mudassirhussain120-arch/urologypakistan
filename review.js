// "Leave us a review" box on the home page. Nothing is published automatically.
(()=>{
const URL_="https://script.google.com/macros/s/AKfycbw7yo57qHtwIg2LFFBEvBoFW66Cz_nBY2jo5zn_3ldfOLOUzMcfHcZlcJz6oM_AWMTIBA/exec";
const urgent=document.getElementById("urgent"),lang=document.getElementById("lang");if(!urgent||!lang)return;
const T={
en:{h:"Did we help you find what you needed?",open:"Leave us a review",need:"Please write your name, or choose Post as anonymous.",ph:"Your review",name:"Name (optional)",city:"City (optional)",pub:"You may show my comment on this website",named:"Show my name",anon:"Post as anonymous",note:"Please do not write medical details or phone numbers.",send:"Send review",done:"Thank you for your review."},
ur:{h:"Jo aap dhoond rahe thay, kya woh mil gaya?",open:"Apni raaye dein",need:"Apna naam likhein, ya naam ke baghair shaya karne ko chunein.",ph:"Aap ki raaye",name:"Naam (ikhtiyari)",city:"Sheher (ikhtiyari)",pub:"Aap meri raaye is website par dikha sakte hain",named:"Mera naam dikhayein",anon:"Naam ke baghair shaya karein",note:"Bemari ki tafseel ya phone number na likhein.",send:"Raaye bhejein",done:"Aap ki raaye ka shukriya."}};
const sec=document.createElement("section");sec.className="rv";
sec.innerHTML=`<style>.rv{margin-top:28px;text-align:center}.rv .top{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center}.rv h2{margin:0;font-size:16px}.rv .top button{background:#fff;color:#1F7A4D;border:1px solid #1F7A4D;padding:8px 18px;font-size:15px}.rv form{text-align:left;margin-top:12px;background:#fff;border:1px solid #d5e3d6;border-radius:14px;padding:18px}.rv .need{color:#A32D2D}.rv textarea,.rv input[type=text]{box-sizing:border-box;width:100%;font:inherit;font-size:16px;padding:12px;border:1px solid #9DB8A8;border-radius:12px;margin-bottom:10px;background:#fff;color:#2D3A33}.rv label{display:flex;gap:10px;align-items:center;padding:6px 0;font-size:15px}.rv small{display:block;margin:6px 0 10px;color:#5C6B63}.rv button{font:inherit;font-weight:600;background:#1F7A4D;color:#fff;border:0;border-radius:24px;padding:12px 24px;cursor:pointer}.rv button:disabled{opacity:.45}.rv [hidden]{display:none!important}</style>
<div class="top"><h2></h2><button type="button" data-k="open" aria-expanded="false" aria-controls="rvf"></button></div><form id="rvf" hidden><textarea rows="3" maxlength="500" name="review"></textarea><input type="text" name="nm" maxlength="60" autocomplete="name"><input type="text" name="city" maxlength="40">
<label><input type="checkbox" name="pub"><span data-k="pub"></span></label>
<label><input type="radio" name="as" value="Anonymous" checked><span data-k="anon"></span></label>
<label><input type="radio" name="as" value="Name"><span data-k="named"></span></label>
<small class="need" data-k="need" role="alert" hidden></small><small data-k="note"></small><button type="submit" disabled><span data-k="send"></span></button></form><p data-k="done" role="status" hidden></p>`;
urgent.before(sec);
const f=sec.querySelector("form"),btn=f.querySelector("button"),op=sec.querySelector(".top button"),need=sec.querySelector("[data-k=need]"),done=sec.querySelector('[data-k=done]');
// the language button shows the other language's name
const code=()=>lang.textContent==="English"?"ur":"en";
function draw(){const t=T[code()];sec.querySelector("h2").textContent=t.h;sec.querySelectorAll("[data-k]").forEach(e=>e.textContent=t[e.dataset.k]);
for(const [el,k] of [[f.review,"ph"],[f.nm,"name"],[f.city,"city"]]){el.placeholder=t[k];el.setAttribute("aria-label",t[k])}}
lang.addEventListener("click",draw);draw();
op.onclick=()=>{f.hidden=!f.hidden;op.setAttribute("aria-expanded",!f.hidden);done.hidden=true};
const clean=s=>s.replace(/\S*@\S*/g," ").replace(/\+?\d[\d\s-]{8,}\d/g," ").trim();
f.oninput=()=>{btn.disabled=clean(f.review.value).length<10;done.hidden=true;if(f.as.value!=="Name"||clean(f.nm.value))need.hidden=true};
f.onsubmit=e=>{e.preventDefault();const review=clean(f.review.value);if(review.length<10)return;
if(f.as.value==="Name"&&!clean(f.nm.value)){need.hidden=false;f.nm.focus();return}
fetch(URL_,{method:"POST",mode:"no-cors",keepalive:true,body:JSON.stringify({type:"review",review,name:clean(f.nm.value),city:clean(f.city.value),publish:f.pub.checked,showAs:f.as.value,lang:code()})}).catch(()=>{});
f.reset();btn.disabled=true;f.hidden=true;op.setAttribute("aria-expanded","false");done.hidden=false};
})();
