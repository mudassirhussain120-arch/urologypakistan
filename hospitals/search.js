// Urology hospital search, shared by the home page and the city pages. The hospital cards live in the city page.
// gate: on the home page the list stays hidden until the person has chosen an area or hospital
window.startHospitals=function(gate,city="Karachi"){
const LOG_URL="https://script.google.com/macros/s/AKfycbwIpQoEBNiU3qS_JTZIbpU-VmgsJ4aNqcI8aqeR2-DIO4fFjdACr4EzbP0cphZSB0MD/exec";
const $=id=>document.getElementById(id),cards=[...document.querySelectorAll("#hlist .h")],sent=new Set();
let l="en",timer;
const clean=s=>s.replace(/\S*@\S*/g," ").replace(/[0-9\u06F0-\u06F9\u0660-\u0669]+/g," ").replace(/\s+/g," ").trim().slice(0,80);
function log(found,tapped){
 const words=clean($("hq").value)||city.toLowerCase()+" hospitals";if(words.length<3)return;
 const body=JSON.stringify({box:"services",words,found,tapped:tapped||"",lang:l});if(sent.has(body))return;sent.add(body);
 fetch(LOG_URL,{method:"POST",mode:"no-cors",keepalive:true,body}).catch(()=>{});
}
const skip=new Set(["karachi","lahore","peshawar","islamabad","quetta","multan","faisalabad","hyderabad","town","hospital","hospitals","urology","near","me","in","no","road","area","the","mein"]);
// name, Urdu name, extra spellings. The first six show as soon as the box is tapped.
const AREAS=city==="Hyderabad"?[["Latifabad","لطیف آباد",""],["Saddar","صدر","sadar doctors lane"],["Jamshoro","جامشورو",""],["Jamshoro Road","جامشورو روڈ",""],["Heerabad","ہیرآباد","civil"],["Bypass Road","بائی پاس","bypass"]]:city==="Faisalabad"?[["Satyana Road","ستیانہ روڈ","satiana"],["Peoples Colony","پیپلز کالونی",""],["Jaranwala Road","جڑانوالہ روڈ",""],["Sargodha Road","سرگودھا روڈ",""],["Susan Road","سوساں روڈ",""],["Madina Town","مدینہ ٹاؤن",""],["Gulistan Colony","گلستان کالونی",""],["Sheikhupura Road","شیخوپورہ روڈ",""],["Jinnah Colony","جناح کالونی",""],["Jail Road","جیل روڈ",""],["Mall Road","مال روڈ",""]]:city==="Multan"?[["Nishtar Road","نشتر روڈ",""],["Chungi No. 1","چونگی نمبر ایک","chungi suraj miani"],["Bosan Road","بوسن روڈ","gulgasht"],["Khanewal Road","خانیوال روڈ",""],["Abdali Road","ابدالی روڈ",""],["New Multan","نیو ملتان",""],["Sher Shah Road","شیر شاہ روڈ",""],["Officers Colony","آفیسرز کالونی",""],["Kalma Chowk","کلمہ چوک",""],["Duniyapur Road","دنیاپور روڈ",""],["La Salle Road","لاسال روڈ",""],["Musa Wala","موسیٰ والا",""]]:city==="Quetta"?[["Zarghoon Road","زرغون روڈ","zarghun zarghon"],["City centre","اندرون شہر",""],["Patel Road","پٹیل روڈ",""],["Airport Road","ایئرپورٹ روڈ",""],["Jinnah Road","جناح روڈ",""],["Satellite Town","سیٹلائٹ ٹاؤن",""],["Saryab Road","سریاب روڈ","sariab"],["Samungli Road","سمنگلی روڈ",""],["Brewery Road","بروری روڈ",""],["Alamdar Road","علمدار روڈ",""],["Model Town","ماڈل ٹاؤن",""]]:city==="Islamabad"?[["G-8","جی ایٹ","g8"],["F-8","ایف ایٹ","f8"],["Blue Area","بلیو ایریا",""],["G-9","جی نائن","g9"],["G-6","جی سکس","g6"],["F-10","ایف ٹین","f10"],["G-10","جی ٹین","g10"],["G-11","جی الیون","g11"],["H-8","ایچ ایٹ","h8"],["E-11","ای الیون","e11"],["Bahria Town","بحریہ ٹاؤن",""],["CBR Town","سی بی آر ٹاؤن","cbr"],["Murree Road","مری روڈ",""],["Lehtrar Road","لہتراڑ روڈ",""],["River Garden","ریور گارڈن",""],["E-9","ای نائن","e9"],["H-13","ایچ تھرٹین","h13 golra"]]:city==="Peshawar"?[["Hayatabad","حیات آباد",""],["Dabgari Gardens","ڈبگری","dabgari"],["University Road","یونیورسٹی روڈ",""],["Tahkal","تہکال",""],["G.T. Road","جی ٹی روڈ","gt"],["City centre","اندرون شہر","saddar"],["Ring Road","رنگ روڈ",""],["Charsadda Road","چارسدہ روڈ",""],["Jamrud Road","جمرود روڈ",""]]:city==="Lahore"?[["Johar Town","جوہر ٹاؤن","jauhar"],["Gulberg","گلبرگ",""],["DHA (Defence)","ڈیفنس","defence"],["Model Town","ماڈل ٹاؤن",""],["Garden Town","گارڈن ٹاؤن",""],["Jail Road","جیل روڈ",""],
["Faisal Town","فیصل ٹاؤن",""],["Cantt","کینٹ",""],["Ferozepur Road","فیروزپور روڈ","ferozpur"],["Raiwind Road","رائیونڈ روڈ",""],["Bahria Town","بحریہ ٹاؤن",""],["Shadman","شادمان",""],["Allama Iqbal Town","علامہ اقبال ٹاؤن",""],["Wapda Town","واپڈا ٹاؤن",""],["Shahdara","شاہدرہ",""],["Samanabad","سمن آباد",""],["Township","ٹاؤن شپ",""],["Mozang & Anarkali","مزنگ، انارکلی","temple queens"],["Muslim Town & Ichhra","مسلم ٹاؤن، اچھرہ","ichra"],["Shalimar & Misri Shah","شالیمار، مصری شاہ","shalamar"],["Barki Road & Paragon City","برکی روڈ، پیراگون",""],["Valencia & Thokar","ویلنشیا، ٹھوکر","mohlanwal niaz baig"],["Sabzazar & Multan Road","سبزہ زار، ملتان روڈ","mansoorah mustafa"],["Ghazi Road","غازی روڈ",""],["Walton Road & Super Town","والٹن روڈ",""],["Green Town","گرین ٹاؤن",""],["Bedian Road","بیدیاں روڈ",""],["Jallo","جلو","ghurki"],["Guldasht Town","گلدشت ٹاؤن",""],["Khayaban-e-Jinnah","خیابانِ جناح",""]]:[["Saddar","صدر","cantt"],["Clifton","کلفٹن",""],["Defence (DHA)","ڈیفنس","dha"],["Gulshan-e-Iqbal","گلشن اقبال","gulshan"],["North Nazimabad","نارتھ ناظم آباد",""],["Korangi","کورنگی",""],
["Burns Road","برنس روڈ",""],["Bahadurabad","بہادرآباد",""],["PECHS","پی ای سی ایچ ایس",""],["Gulistan-e-Johar","گلستان جوہر","jauhar"],["Nazimabad","ناظم آباد",""],["Gulberg","گلبرگ",""],["Federal B Area","فیڈرل بی ایریا","fb area"],["North Karachi","نارتھ کراچی",""],["Landhi","لانڈھی",""],["Malir","ملیر",""],["Lyari","لیاری",""],["Shah Faisal","شاہ فیصل",""],["Bahria Town","بحریہ ٹاؤن",""],["Gulshan-e-Maymar","گلشن معمار","maymar"],["Metroville & S.I.T.E.","میٹروول","site banaras"],["Hub River Road","حب ریور روڈ",""],["Punjab Colony","پنجاب کالونی",""]];
const esc=t=>t.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function mark(text,typed){const i=text.toLowerCase().indexOf(typed);return !typed||i<0?esc(text):esc(text.slice(0,i))+"<mark>"+esc(text.slice(i,i+typed.length))+"</mark>"+esc(text.slice(i+typed.length))}
function hide(){$("hsug").hidden=true}
function show(v){
 if(!gate)return;
 $("hlist").hidden=$("hdisc").hidden=!v;
 if(!v)$("hcount").hidden=$("hnone").hidden=true;
}
// whatever is typed, show its results (used when no suggestion was tapped)
function results(){show(!!$("hq").value.trim());if($("hq").value.trim())search()}
function suggest(){
 if($("hq").readOnly)return hide();
 const t=$("hq").value.trim().toLowerCase(),starts=x=>(" "+x.toLowerCase().replace(/[()-]/g," ")).includes(" "+t)||x.toLowerCase().startsWith(t);
 const busy=AREAS.map(a=>({a,label:a[0],sub:a[1],n:count(a[0])})).filter(r=>r.n).sort((x,y)=>y.n-x.n);
 const areas=t?busy.filter(r=>r.a.some(x=>x&&starts(x))).slice(0,6):busy;
 const hosp=(t.length>1?cards.filter(c=>starts(c.dataset.name)):[]).slice(0,4).map(c=>({c,label:c.dataset.name,sub:l==="en"?"Hospital":"Aspatal"}));
 const all=!t?[{all:1,label:l==="en"?"All "+city+" hospitals":city+" ke tamam hospitals",sub:"تمام"}]:[];
 const rows=t?[...hosp,...areas].slice(0,7):[...all,...areas]; // empty box: the whole list, which scrolls
 $("hsug").replaceChildren(...rows.map(r=>{const b=document.createElement("button");b.type="button";
  b.innerHTML="<span>"+mark(r.label,t)+"</span><small>"+esc(r.sub)+"</small>";
  b.onpointerdown=e=>e.preventDefault(); // keep the box focused until the tap lands
  b.onclick=()=>pick(r);return b}));
 $("hsug").hidden=!rows.length;$("hsug").scrollTop=0;
}
function pick(r){
 clearTimeout(timer);hide();$("hq").blur();
 show(true);
 if(r.all){$("hq").value="";search();for(const c of cards)c.open=false;log(cards.length,"All hospitals");return}
 if(r.a){$("hq").value=r.a[0];log(search());return}
 $("hq").value=r.label;
 for(const c of cards){c.hidden=c!==r.c;c.open=c===r.c}
 $("hnone").hidden=true;say(1);log(1,r.c.dataset.name);
}
function say(found){
 $("hcount").hidden=!found;
 $("hcount").textContent=found+(l==="en"?" of "+cards.length+" hospitals shown":" hospitals mil gaye")+(gate?".":". "+(l==="en"?"Clear the box to see all.":"Sab dekhne ke liye box khali karein."));
}
// "G.T. Road", "g t road" and "gt road" are the same
const gt=t=>t.replace(/\bg\.?\s?t\.?(?![a-z0-9])/g,"gt");
function wordsOf(value){
 let text=value.toLowerCase();
 // an area typed in Urdu script is read as its English name
 for(const a of [...AREAS].sort((x,y)=>y[1].length-x[1].length))text=text.replace(a[1]," "+a[0].toLowerCase()+" ");
 if(city==="Islamabad")text=text.replace(/\b([a-i])[\s-]*(\d{1,2})(?:\/\d)?(?!\d)/g,"$1$2"); // sectors: "G-8", "g 8/4" and "g8" are one word
 text=gt(text);
 // two spellings of one place, so either one counts
 text=text.replace(/gulistan[\s-]*(e[\s-]*)?(johar|jauhar)/g,"johar jauhar").replace(/(defence \(dha\)|dha \(defence\))/g,"dha");
 return text.replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(w=>w.length>1&&!skip.has(w));
}
const hits=(c,words)=>words.filter(w=>(" "+gt(c.dataset.k)).includes(" "+w)).length;
// only the hospitals that match the most words, so "Officers Colony" does not bring in every other colony
const count=name=>{const w=wordsOf(name),n=cards.map(c=>hits(c,w)),best=Math.max(0,...n);return best?n.filter(x=>x===best).length:0};
// every area that has a hospital, busiest first
function search(){
 const words=wordsOf($("hq").value);
 const scored=cards.map((c,i)=>({c,i,n:hits(c,words)}));
 const best=Math.max(0,...scored.map(x=>x.n));
 scored.sort((a,b)=>b.n-a.n||a.i-b.i);
 for(const x of scored){x.c.hidden=best>0&&x.n<best;$("hlist").append(x.c)}
 // show only matches; with no match show everything, so the list is never empty
 $("hnone").hidden=!(words.length&&!best);
 const found=scored.filter(x=>best&&x.n===best).length;
 say(found);
 return found;
}
$("hq").onkeydown=e=>{if(e.key==="Enter"||e.key==="Escape"){hide();$("hq").blur();results()}};
$("hsug").onmousedown=e=>e.preventDefault(); // using the scrollbar must not close the list
$("hq").onfocus=suggest;$("hq").onblur=()=>{if(!$("hsug").hidden){hide();if($("hq").value.trim())results()}};
$("hq").oninput=()=>{for(const c of cards)c.open=false;search();suggest();
 // while suggestions are showing, wait for a tap; with none to offer, show the results
 show($("hsug").hidden&&$("hq").value.trim().length>2);clearTimeout(timer);timer=setTimeout(()=>log(search()),2000)};
for(const c of cards){
 c.querySelector("summary").onclick=()=>{if(!c.open)log(0,c.dataset.name)};
 for(const a of c.querySelectorAll(".act"))a.onclick=()=>log(0,(a.href.startsWith("tel:")?"Call: ":"Directions: ")+c.dataset.name);
}
show(false);
return {reset(){clearTimeout(timer);$("hq").value="";hide();for(const c of cards){c.hidden=false;c.open=false}$("hcount").hidden=$("hnone").hidden=true;show(false)},lang(x){
 l=x;
 for(const e of document.querySelectorAll("#hosp [data-ur]")){e.dataset.en??=e.textContent;e.textContent=e.dataset[l]}
 $("hq").placeholder=l==="en"?"Area or hospital":"Ilaqa ya hospital";
 if($("hq").value&&!(gate&&$("hlist").hidden))search();
}};
};
