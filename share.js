// Share buttons, "Ask a urologist" and "Was this helpful?" for guide pages. Added with one script tag.
(()=>{
const LOG_URL="https://script.google.com/macros/s/AKfycbwIpQoEBNiU3qS_JTZIbpU-VmgsJ4aNqcI8aqeR2-DIO4fFjdACr4EzbP0cphZSB0MD/exec";
const author=document.querySelector(".article .author");if(!author)return;
const ur=()=>document.body.classList.contains("show-ur");
const t=(en,u)=>`<span data-lang="en">${en}</span><span data-lang="ur">${u}</span>`;
const url=()=>document.querySelector('link[rel=canonical]').href+(ur()?"#roman-urdu":"");
const title=()=>document.querySelector(`.guide-head h1 [data-lang="${ur()?"ur":"en"}"]`).textContent+" | Urology Pakistan";
const slug=location.pathname.split("/").pop().replace(".html","");
const send=(words,found)=>fetch(LOG_URL,{method:"POST",mode:"no-cors",keepalive:true,body:JSON.stringify({box:"helpful",words,found,tapped:slug,lang:ur()?"ur":"en"})}).catch(()=>{});
const sec=document.createElement("section");sec.className="fb";
sec.innerHTML=`<style>.fb .row{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}.fb button,.fb .row a{font:500 15px system-ui,sans-serif;border:1.5px solid #1F7A4D;background:#fff;color:#1F7A4D;border-radius:26px;padding:11px 18px;cursor:pointer;text-decoration:none}.fb .row.sh>*{box-sizing:border-box;width:104px;height:40px;padding:0;display:inline-flex;align-items:center;justify-content:center}.fb .row.sh a.wa{background:#1F7A4D;color:#fff}.fb button[aria-pressed=true]{background:#1F7A4D;color:#fff}.fb textarea{width:100%;margin-top:12px;font:16px system-ui,sans-serif;border:1px solid #9DB8A8;border-radius:12px;padding:12px}.fb small{display:block;margin:6px 0 10px}.fb h3{margin-top:0}.fbtop{margin-top:24px}.fbtop p{margin:0;font-weight:600;color:#0E3B2B}@media print{.fb,.fbtop{display:none}}</style>
<h3>${t("Was this helpful?","Kya yeh madadgaar tha?")}</h3>
<div class="row"><button type="button" data-v="yes">${t("Yes","Haan")}</button><button type="button" data-v="no">${t("No","Nahi")}</button></div>
<div class="cm" hidden><textarea rows="3" maxlength="300" aria-label="Comment"></textarea><small>${t("Optional. Please do not write your name, number or medical details.","Ikhtiyari. Apna naam, number ya bemari ki tafseel na likhein.")}</small><button type="button" class="snd">${t("Send comment","Comment bhejein")}</button></div>
<p class="ty" hidden role="status">${t("Thank you.","Shukriya.")}</p>`;
author.closest("section").before(sec);
// the share buttons sit at the top of the guide, under the description
const top=document.createElement("div");top.className="fb fbtop";
top.innerHTML=`<p>${t("Share with someone who needs to know this","Jise yeh jaanna zaroori hai, us ke saath share karein")}</p>
<div class="row sh"><a class="wa" target="_blank" rel="noopener" aria-label="Share on WhatsApp"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a><button type="button" class="more">${t("Share","Share karein")}</button></div>`;
document.querySelector(".guide-head .wrap").append(top);
const $=s=>top.querySelector(s)||sec.querySelector(s);
$(".wa").onclick=function(){this.href="https://wa.me/?text="+encodeURIComponent(title()+"\n"+url())};
// phones open their own share menu; where there is none, the button copies the link
$(".more").onclick=function(){const b=this,old=b.innerHTML;
if(navigator.share)return navigator.share({title:title(),url:url()}).catch(()=>{});
navigator.clipboard.writeText(url()).then(()=>{b.innerHTML=t("Link copied","Link copy ho gaya");setTimeout(()=>b.innerHTML=old,2000)},()=>prompt("Link",url()))};
let vote="";
sec.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{if(vote)return;vote=b.dataset.v;b.setAttribute("aria-pressed","true");send(vote,vote);$(".cm").hidden=false;$(".ty").hidden=false});
$(".snd").onclick=()=>{const w=$("textarea").value.replace(/\S*@\S*/g," ").replace(/[0-9\u06F0-\u06F9\u0660-\u0669]+/g," ").replace(/\s+/g," ").trim();if(w)send(w,vote);$(".cm").hidden=true};

// Ask a urologist. Questions go to a private Google Sheet.
const QUESTION_URL="https://script.google.com/macros/s/AKfycbw7yo57qHtwIg2LFFBEvBoFW66Cz_nBY2jo5zn_3ldfOLOUzMcfHcZlcJz6oM_AWMTIBA/exec";
if(QUESTION_URL||window.ASK_PREVIEW){
// guides written for parents ask for the child's age
const child=["bedwetting","hypospadias","undescended-testis","vesicoureteric-reflux","childrens-bladder-problems"].includes(slug);
const ages=child?["0-4","5-11","12-17"]:["18-39","40-59","60+","Under 18"];
const ask=document.createElement("section");ask.className="fb ask";
ask.innerHTML=`<style>.ask [hidden]{display:none!important}.ask button:disabled{opacity:.45}.ask h3{margin-bottom:10px}.ask textarea{margin-top:0}.ask label{display:block;margin:12px 0 4px;font-size:15px}.ask select{width:100%;font:16px system-ui,sans-serif;padding:11px;border:1px solid #9DB8A8;border-radius:10px;background:#fff}.ask dialog{border:0;border-radius:16px;padding:22px;width:min(92vw,380px);box-shadow:0 10px 40px rgba(0,0,0,.25)}.ask dialog::backdrop{background:rgba(14,59,43,.55)}.ask input[type=checkbox]{margin-right:8px}</style>
<h3>${t("Ask a urologist a question","Urologist se sawal poochein")}</h3>
<textarea rows="3" maxlength="500" class="q" aria-label="Your question"></textarea>
<small>${t("Relevant questions will be answered and shared publicly. Do not write your name or contact details. This is not a consultation. In an emergency, go to hospital.","Mutalliqa sawalaat ka jawab diya jayega aur sab ke liye shaya hoga. Apna naam ya raabta number na likhein. Yeh consultation nahi hai. Emergency mein hospital jayein.")}</small>
<div class="row"><button type="button" class="sub">${t("Submit question","Sawal bhejein")}</button></div>
<p class="done" hidden role="status">${t("Thank you. Check back in 48 hours for the answer.","Shukriya. Jawab ke liye 48 ghante baad dobara dekhein.")}</p>
<dialog><p><b>${t("Two details to help us answer","Jawab ke liye do maloomat")}</b></p>
${child?`<small>${t("A parent or carer should send this question. Do not write your child's name.","Yeh sawal walidain ya sarparast bhejein. Bachay ka naam na likhein.")}</small>`:""}
<label>${child?t("Child's age","Bachay ki umar"):t("Age","Umar")}</label><select class="age"><option value="">-</option>${ages.map(v=>`<option>${v}</option>`).join("")}</select>
<small class="kid" hidden>${t("Please ask a parent to send this question.","Apne walidain se yeh sawal bhejne ko kahein.")}</small>
<label>${child?t("Child's gender","Bachay ki jins"):t("Gender","Jins")}</label><select class="sex"><option value="">-</option><option value="Male">Male / Mard</option><option value="Female">Female / Aurat</option><option value="Not said">Prefer not to say</option></select>
<label><input type="checkbox" class="ok">${t("I agree this can be published without my name.","Main razi hoon ke yeh mere naam ke baghair shaya ho.")}</label>
<div class="row"><button type="button" class="go" disabled>${t("Send","Bhejein")}</button><button type="button" class="no">${t("Cancel","Cancel")}</button></div></dialog>`;
sec.before(ask);
const a=s=>ask.querySelector(s),box=a("dialog");
const ready=()=>{const kid=a(".age").value==="Under 18";a(".kid").hidden=!kid;a(".go").disabled=kid||!a(".age").value||!a(".sex").value||!a(".ok").checked};
box.onchange=ready;
a(".sub").onclick=()=>{if(a(".q").value.trim().length<10)return a(".q").focus();box.showModal()};
a(".no").onclick=()=>box.close();
a(".go").onclick=()=>{const q=a(".q").value.replace(/\S*@\S*/g," ").replace(/\+?\d[\d\s-]{8,}\d/g," ").trim();
if(QUESTION_URL)fetch(QUESTION_URL,{method:"POST",mode:"no-cors",keepalive:true,body:JSON.stringify({question:q,age:a(".age").value,gender:a(".sex").value,page:slug,lang:ur()?"ur":"en"})}).catch(()=>{});
box.close();a(".q").value="";a(".done").hidden=false};
}
})();
