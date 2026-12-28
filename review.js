// "Leave us a review" box on the home page. Nothing is published automatically.
(()=>{
const URL_="https://script.google.com/macros/s/AKfycbw7yo57qHtwIg2LFFBEvBoFW66Cz_nBY2jo5zn_3ldfOLOUzMcfHcZlcJz6oM_AWMTIBA/exec";
const urgent=document.getElementById("urgent"),lang=document.getElementById("lang");if(!urgent||!lang)return;
const T={
en:{h:"Was this website helpful? Leave us a review",ph:"Your review",name:"Name (optional)",city:"City (optional)",pub:"You may show my comment on this website",named:"Show my name",anon:"Post as anonymous",note:"Please do not write medical details or phone numbers.",send:"Send review",done:"Thank you for your review."},
ur:{h:"Kya yeh website madadgaar thi? Apni raaye dein",ph:"Aap ki raaye",name:"Naam (ikhtiyari)",city:"Sheher (ikhtiyari)",pub:"Aap meri raaye is website par dikha sakte hain",named:"Mera naam dikhayein",anon:"Naam ke baghair shaya karein",note:"Bemari ki tafseel ya phone number na likhein.",send:"Raaye bhejein",done:"Aap ki raaye ka shukriya."}};
const sec=document.createElement("section");sec.className="rv";
sec.innerHTML=`<style>.rv{margin-top:28px;background:#fff;border:1px solid #d5e3d6;border-radius:14px;padding:18px}.rv h2{margin:0 0 12px}.rv textarea,.rv input[type=text]{box-sizing:border-box;width:100%;font:inherit;font-size:16px;padding:12px;border:1px solid #9DB8A8;border-radius:12px;margin-bottom:10px;background:#fff;color:#2D3A33}.rv label{display:flex;gap:10px;align-items:center;padding:6px 0;font-size:15px}.rv small{display:block;margin:6px 0 10px;color:#5C6B63}.rv button{font:inherit;font-weight:600;background:#1F7A4D;color:#fff;border:0;border-radius:24px;padding:12px 24px;cursor:pointer}.rv button:disabled{opacity:.45}.rv [hidden]{display:none!important}</style>
<h2></h2><form><textarea rows="3" maxlength="500" name="review"></textarea><input type="text" name="nm" maxlength="60" autocomplete="name"><input type="text" name="city" maxlength="40">
<label><input type="checkbox" name="pub"><span data-k="pub"></span></label>
<label><input type="radio" name="as" value="Anonymous" checked><span data-k="anon"></span></label>
<label><input type="radio" name="as" value="Name"><span data-k="named"></span></label>
<small data-k="note"></small><button type="submit" disabled><span data-k="send"></span></button></form><p data-k="done" role="status" hidden></p>`;
urgent.before(sec);
const f=sec.querySelector("form"),btn=f.querySelector("button"),done=sec.querySelector('[data-k=done]');
// the language button shows the other language's name
const code=()=>lang.textContent==="English"?"ur":"en";
function draw(){const t=T[code()];sec.querySelector("h2").textContent=t.h;sec.querySelectorAll("[data-k]").forEach(e=>e.textContent=t[e.dataset.k]);
for(const [el,k] of [[f.review,"ph"],[f.nm,"name"],[f.city,"city"]]){el.placeholder=t[k];el.setAttribute("aria-label",t[k])}}
lang.addEventListener("click",draw);draw();
const clean=s=>s.replace(/\S*@\S*/g," ").replace(/\+?\d[\d\s-]{8,}\d/g," ").trim();
f.oninput=()=>{btn.disabled=clean(f.review.value).length<10;done.hidden=true};
f.onsubmit=e=>{e.preventDefault();const review=clean(f.review.value);if(review.length<10)return;
fetch(URL_,{method:"POST",mode:"no-cors",keepalive:true,body:JSON.stringify({type:"review",review,name:clean(f.nm.value),city:clean(f.city.value),publish:f.pub.checked,showAs:f.as.value,lang:code()})}).catch(()=>{});
f.reset();btn.disabled=true;done.hidden=false};
})();
