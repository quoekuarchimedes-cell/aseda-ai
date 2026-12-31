const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Aseda AI</title><link rel="manifest" href="/manifest.json"><meta name="theme-color" content="#131314"><link rel="icon" href="/icon.svg"><script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script><style>
*{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif;background:#131314;color:#e3e3e3;height:100dvh;display:flex;overflow:hidden}
body.light{background:#fff;color:#1f1f1f}
#side{width:270px;background:#1e1f20;padding:16px;display:none;flex-direction:column;gap:10px;z-index:5}
body.light #side{background:#f0f4f9}
#side.open{display:flex}
.sidebtn{background:#2a2b2c;color:inherit;border:0;padding:12px;border-radius:24px;text-align:left;cursor:pointer;font-size:15px}
body.light .sidebtn{background:#e9eef6}
.hist{padding:10px;border-radius:12px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hist:hover{background:#333537}
main{flex:1;display:flex;flex-direction:column;min-width:0}
header{display:flex;align-items:center;gap:12px;padding:14px 18px}
.iconbtn{background:none;border:0;color:inherit;font-size:24px;cursor:pointer}
.pill{border:1px solid #444746;background:#1e1f20;color:inherit;padding:9px 18px;border-radius:24px;font-size:16px;cursor:pointer}
body.light .pill{background:#fff}
.avatar{margin-left:auto;width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#4285f4,#9b72cb,#d96570);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:bold}
#chat{flex:1;overflow-y:auto;padding:20px;max-width:820px;width:100%;margin:auto}
#hello{margin-top:12vh}
#hello h1{font-size:44px;margin:0;background:linear-gradient(90deg,#4285f4,#9b72cb,#d96570);-webkit-background-clip:text;color:transparent}
#hello p{font-size:28px;color:#8e918f;margin:6px 0 28px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.card{background:#1e1f20;border:0;color:inherit;text-align:left;padding:18px;border-radius:18px;cursor:pointer;font-size:15px;line-height:1.4}
body.light .card{background:#f0f4f9}
.msg{margin:22px 0;line-height:1.65;font-size:16px}
.user{display:flex;justify-content:flex-end}
.user div{background:#333537;padding:12px 18px;border-radius:24px 24px 6px 24px;max-width:85%;white-space:pre-wrap}
body.light .user div{background:#e9eef6}
.user img{max-width:220px;border-radius:16px;display:block;margin-bottom:8px}
.ai h3{margin:18px 0 6px}.ai p{margin:8px 0}.ai li{margin:5px 0}
.actions button{background:none;border:0;color:#8e918f;cursor:pointer;font-size:18px;margin-right:8px}
.dots span{display:inline-block;width:8px;height:8px;background:#9b72cb;border-radius:50%;margin-right:4px;animation:b 1s infinite}
.dots span:nth-child(2){animation-delay:.15s}.dots span:nth-child(3){animation-delay:.3s}
@keyframes b{50%{transform:translateY(-6px);opacity:.5}}
#bottom{padding:8px 16px 18px;max-width:820px;width:100%;margin:auto}
#modes{display:flex;gap:8px;overflow-x:auto;padding-bottom:10px}
.chip{white-space:nowrap;border:1px solid #444746;background:transparent;color:inherit;padding:8px 14px;border-radius:20px;cursor:pointer}
.chip.on{background:#c2e7ff;color:#001d35;border-color:#c2e7ff}
#fileChip{display:none;align-items:center;gap:10px;background:#1e1f20;border-radius:16px;padding:8px 12px;margin-bottom:8px;font-size:14px}
body.light #fileChip{background:#f0f4f9}
#fileChip img{width:44px;height:44px;object-fit:cover;border-radius:10px}
#fileChip button{margin-left:auto;background:none;border:0;color:inherit;font-size:18px;cursor:pointer}
#box{display:flex;align-items:flex-end;gap:6px;background:#1e1f20;border-radius:32px;padding:10px 12px}
body.light #box{background:#f0f4f9}
#t{flex:1;background:none;border:0;outline:0;color:inherit;font-size:17px;resize:none;max-height:140px;padding:10px 4px;font-family:inherit}
#send{background:#a8c7fa;color:#062e6f;width:44px;height:44px;border-radius:50%;border:0;font-size:22px;cursor:pointer}
.small{text-align:center;color:#8e918f;font-size:12px;margin-top:10px}
@media(max-width:700px){#side{position:fixed;height:100%}#hello h1{font-size:36px}}
</style></head><body>
<aside id="side">
<button class="iconbtn" onclick="side.classList.remove('open')">☰</button>
<button class="sidebtn" onclick="newChat()">＋ New chat</button>
<button class="sidebtn" onclick="document.body.classList.toggle('light')">🌙 Dark / Light</button>
<button class="sidebtn" onclick="installApp()">⬇ Install Aseda AI</button>
<div style="color:#8e918f;margin-top:10px">Recent</div><div id="history"></div>
</aside>
<main>
<header><button class="iconbtn" onclick="side.classList.toggle('open')">☰</button>
<button class="pill" onclick="newChat()">Aseda AI ▾</button><div class="avatar">A</div></header>
<section id="chat">
<div id="hello"><h1>Hello, student</h1><p>What shall we learn today?</p>
<div class="cards">
<button class="card" onclick="pick('Explain simply','Explain bioassay simply')">💡<br><br>Explain a topic simply</button>
<button class="card" onclick="pick('Summarize','Summarize this: ')">📝<br><br>Summarize my notes</button>
<button class="card" onclick="pick('Make a quiz with answers','Quiz me on photosynthesis')">❓<br><br>Quiz me for exams</button>
<button class="card" onclick="pick('Make flashcards','Make flashcards on the heart')">🃏<br><br>Make flashcards</button>
</div></div><div id="msgs"></div>
</section>
<div id="bottom">
<div id="modes"></div>
<div id="fileChip"></div>
<div id="box">
<button class="iconbtn" onclick="file.click()">＋</button>
<input type="file" id="file" accept=".txt,.md,.pdf,image/*" hidden><input type="file" id="cam" accept="image/*" capture="environment"  onchange="file.files=this.files;file.dispatchEvent(new Event('change'))"hidden><button class="iconbtn" onclick="cam.click()">📷</button>
<textarea id="t" rows="1" placeholder="Ask Aseda AI"></textarea>
<button class="iconbtn" id="micBtn" onclick="voice()">🎤</button>
<button id="send" onclick="go()">↑</button>
</div><div class="small">Aseda AI can make mistakes. Check important answers.</div>
</div></main>
<script>
let mode='Explain simply',installPrompt=null,lastAnswer='',rec=null,fileText='',imageData=null,fileName='';
let modes=['Explain simply','Summarize','Make a quiz with answers','Make flashcards','Give exam tips','Chat','Generate image'];
modes.forEach(m=>{let b=document.createElement('button');b.className='chip'+(m==mode?' on':'');b.textContent=m.replace('Make a quiz with answers','Quiz Me').replace('Make flashcards','Flashcards');b.onclick=()=>{mode=m;document.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));b.classList.add('on');t.focus()};document.getElementById('modes').appendChild(b)});
function pick(m,text){mode=m;t.value=text;t.focus()}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function md(s){return esc(s).replace(/^### (.*)$/gm,'<h3>$1</h3>').replace(/^## (.*)$/gm,'<h3>$1</h3>').replace(/\\*\\*(.*?)\\*\\*/g,'<b>$1</b>').replace(/^[-*] (.*)$/gm,'<li>$1</li>').replace(/\\n\\n/g,'</p><p>').replace(/\\n/g,'<br>')}
function addUser(text,img){hello.style.display='none';msgs.innerHTML+='<div class="msg user"><div>'+(img?'<img src="'+img+'">':'')+esc(text)+'</div></div>';chat.scrollTop=chat.scrollHeight}
function addAI(text,img){lastAnswer=text;msgs.innerHTML+='<div class="msg ai">'+(img?'<img src="'+img+'" style="max-width:100%;border-radius:18px">':'')+'<p>'+md(text)+'</p><div class="actions"><button title="Copy" onclick="navigator.clipboard.writeText(lastAnswer);this.textContent=String.fromCharCode(10003)">⧉</button><button title="Download" onclick="download()">⬇</button><button title="Listen / Stop" onclick="speak()">🔊</button></div></div>';chat.scrollTop=chat.scrollHeight}
function download(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lastAnswer],{type:'text/plain'}));a.download='aseda-ai-notes.txt';a.click()}
function speak(){if(speechSynthesis.speaking){speechSynthesis.cancel();return}speechSynthesis.speak(new SpeechSynthesisUtterance(lastAnswer))}
function addDiagram(s){let e=x=>String(x||'').replace(/&/g,'&amp;').replace(/</g,'&lt;');let c=['#7c3aed','#2563eb','#0891b2','#059669','#d97706','#dc2626','#db2777'];let it=(s.items||[]).slice(0,7),n=it.length||1,b='';let H=s.type=='cycle'?540:100+n*78;if(s.type=='pyramid'){it.forEach((x,i)=>{let w1=130+i*68,w2=w1+68,y=64+i*72;b+='<polygon points="'+(320-w1/2)+','+y+' '+(320+w1/2)+','+y+' '+(320+w2/2)+','+(y+64)+' '+(320-w2/2)+','+(y+64)+'" fill="'+c[i%7]+'"/><text x="320" y="'+(y+40)+'" text-anchor="middle" fill="#fff" font-size="19" font-weight="bold">'+e(x.label)+'</text>'})}else if(s.type=='bar'){let m=Math.max(...it.map(x=>+x.value||0),1);it.forEach((x,i)=>{let y=70+i*72,w=360*(+x.value||0)/m;b+='<text x="20" y="'+(y+28)+'" font-size="17" font-weight="bold">'+e(x.label)+'</text><rect x="190" y="'+y+'" width="'+w+'" height="38" rx="8" fill="'+c[i%7]+'"/><text x="'+(200+w)+'" y="'+(y+26)+'" font-size="17">'+e(x.value)+'</text>'})}else if(s.type=='cycle'){it.forEach((x,i)=>{let a=-Math.PI/2+i*2*Math.PI/n,px=320+190*Math.cos(a),py=290+180*Math.sin(a);b+='<rect x="'+(px-85)+'" y="'+(py-30)+'" width="170" height="60" rx="14" fill="'+c[i%7]+'"/><text x="'+px+'" y="'+(py+6)+'" text-anchor="middle" fill="#fff" font-size="17" font-weight="bold">'+e(x.label)+'</text>'})}else{it.forEach((x,i)=>{let y=64+i*78;b+='<rect x="120" y="'+y+'" width="400" height="56" rx="14" fill="'+c[i%7]+'"/><text x="320" y="'+(y+36)+'" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold">'+e(x.label)+'</text>'+(i<n-1?'<text x="320" y="'+(y+76)+'" text-anchor="middle" font-size="22">↓</text>':'')})}let svg='<svg viewBox="0 0 640 '+H+'" style="width:100%;height:auto;background:#fff;border-radius:14px"><text x="320" y="38" text-anchor="middle" font-size="24" font-weight="bold">'+e(s.title)+'</text>'+b+'</svg>';let d=document.createElement('div');d.className='msg ai';d.innerHTML='<b>Aseda</b>'+svg+it.map(x=>'<p><b>'+e(x.label)+':</b> '+e(x.detail)+'</p>').join('');msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight}
async function go(){let text=t.value.trim();if(!text&&!fileText&&!imageData)return;if(!text)text=imageData?'Explain this picture':'Summarize this file';addUser((fileName?'📎 '+fileName+'\\n':'')+text,imageData);saveHist(text);let sendText=text,sendFile=fileText,sendImg=imageData;t.value='';clearFile();let load=document.createElement('div');load.className='msg dots';load.innerHTML='<span></span><span></span><span></span>';msgs.appendChild(load);chat.scrollTop=chat.scrollHeight;
try{let r=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode:mode,text:sendText,fileText:sendFile,image:sendImg})});let d=await r.json();load.remove();if(d.diagram)addDiagram(d.diagram);else addAI(d.answer||d.error||'No answer. Try again.',d.image)}catch(e){load.remove();addAI('Connection problem. Check your internet and try again.')}}
t.addEventListener('keydown',e=>{if(e.key=='Enter'&&!e.shiftKey){e.preventDefault();go()}});
function showChip(label,img){fileChip.style.display='flex';fileChip.innerHTML=(img?'<img src="'+img+'">':'📄')+'<span>'+esc(label)+'</span><button onclick="clearFile()">✕</button>'}
function clearFile(){fileText='';imageData=null;fileName='';file.value='';fileChip.style.display='none';fileChip.innerHTML=''}
file.onchange=async()=>{let f=file.files[0];if(!f)return;fileName=f.name;showChip('Reading '+f.name+'...');
try{
if(f.type.startsWith('image/')){imageData=await new Promise(res=>{let r=new FileReader();r.onload=()=>res(r.result);r.readAsDataURL(f)});showChip(f.name,imageData)}
else if(f.type=='application/pdf'||f.name.endsWith('.pdf')){pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';let pdf=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise;let out='';for(let i=1;i<=Math.min(pdf.numPages,20);i++){let page=await pdf.getPage(i);let c=await page.getTextContent();out+=c.items.map(x=>x.str).join(' ')+'\\n'}fileText=out;if(!fileText.trim()){showChip('No text found in this PDF. It may be scanned pictures.')}else showChip(f.name+' ('+pdf.numPages+' pages)')}
else{fileText=await f.text();showChip(f.name)}
}catch(e){showChip('Could not read that file. Try another one.')}
t.focus()};
function voice(){if(rec){rec.stop();return}let R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){alert('Voice not supported on this browser');return}rec=new R();rec.lang='en-GH';micBtn.textContent='⏹';rec.onresult=e=>t.value=e.results[0][0].transcript;rec.onend=()=>{rec=null;micBtn.textContent='🎤'};rec.onerror=()=>{rec=null;micBtn.textContent='🎤'};rec.start()}
function saveHist(text){let h=JSON.parse(localStorage.getItem('aseda')||'[]');h.unshift(text);h=h.slice(0,15);localStorage.setItem('aseda',JSON.stringify(h));showHist()}
function showHist(){let h=JSON.parse(localStorage.getItem('aseda')||'[]');history.innerHTML=h.map(x=>'<div class="hist" onclick="t.value=this.textContent;side.classList.remove(\\'open\\')">'+esc(x)+'</div>').join('')}
function newChat(){msgs.innerHTML='';hello.style.display='block';t.value='';clearFile();side.classList.remove('open')}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
function installApp(){if(installPrompt)installPrompt.prompt();else alert('Tap the browser menu, then Add to Home screen')}
showHist();if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js');
</script></body></html>`;
const manifest = JSON.stringify({name:"Aseda AI",short_name:"Aseda AI",start_url:"/",display:"standalone",background_color:"#131314",theme_color:"#131314",icons:[{src:"/icon.svg",sizes:"any",type:"image/svg+xml"}]});
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="24" fill="#131314"/><text x="50" y="68" font-size="58" text-anchor="middle" fill="#a8c7fa" font-family="Arial" font-weight="bold">A</text></svg>`;
const sw = `self.addEventListener('fetch',e=>{});`;
export default {
  async fetch(req, env) {
    let u = new URL(req.url);
    if (u.pathname == '/api') {
      let {mode, text, fileText, image} = await req.json();
    if(/diagram|chart|pyramid|flowchart|hierarchy|cycle|process/i.test(text)){try{let r=await env.AI.run('@cf/meta/llama-3.1-8b-instruct-fast',{messages:[{role:'system',content:'Return ONLY valid JSON, no markdown. Format {"type":"pyramid","title":"Title","items":[{"label":"Short label","detail":"Short detail","value":0}]}. Type must be pyramid for hierarchy or ranking, steps for a process or flowchart, cycle for a repeating cycle, or bar for comparing numbers. Use 3 to 7 items. Labels maximum 4 words.'},{role:'user',content:text}]});let s=r.response;let j=JSON.parse(s.slice(s.indexOf('{'),s.lastIndexOf('}')+1));return Response.json({reply:'<b>'+j.title+'</b><br>'+j.items.map((x,i)=>'<div style="background:#1e3a5f;border:1px solid #38bdf8;border-radius:10px;padding:10px;margin:6px auto;max-width:'+(45+i*12)+'%;text-align:center">'+x+'</div>').join('<div style="text-align:center">↓</div>')})}catch(e){}}
      if(mode=='Generate image'||/^draw |^generate an image/i.test(text)){try{let g=await env.AI.run('@cf/black-forest-labs/flux-1-schnell',{prompt:text});return Response.json({answer:'Here is your image:',image:'data:image/png;base64,'+g.image})}catch(e){return Response.json({answer:'Image error: '+e.message})}}
if(image){try{let ask=()=>env.AI.run('@cf/meta/llama-3.2-11b-vision-instruct',{messages:[{role:'user',content:[{type:'text',text:mode+': '+text+'. Read any text in the picture and explain clearly.'},{type:'image_url',image_url:{url:image}}]}]});let r;try{r=await ask()}catch(e){await env.AI.run('@cf/meta/llama-3.2-11b-vision-instruct',{prompt:'agree'});r=await ask()}return Response.json({answer:r.response||'I could not read that picture.'})}catch(e){return Response.json({answer:'Picture error: '+e.message})}}
      let prompt = mode + ': ' + text;
      if (fileText) prompt += '\n\nFile content:\n' + fileText.slice(0, 12000);
      let r = await env.AI.run('@cf/meta/llama-3.1-8b-instruct-fast', {messages:[
        {role:'system', content:'You are Aseda AI, a friendly study helper for Ghanaian students. Use simple clear language. Use short headings and bullet points where helpful.'},
        {role:'user', content: prompt}
      ]});
      return Response.json({answer: r.response});
    }
    if (u.pathname == '/manifest.json') return new Response(manifest, {headers:{'Content-Type':'application/json'}});
    if (u.pathname == '/icon.svg') return new Response(icon, {headers:{'Content-Type':'image/svg+xml'}});
    if (u.pathname == '/sw.js') return new Response(sw, {headers:{'Content-Type':'text/javascript'}});
    return new Response(html, {headers:{'Content-Type':'text/html'}});
  }
};
