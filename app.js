const $=s=>document.querySelector(s),paths={
print:'M4 10a8 8 0 0 1 16 0M2 7a11 11 0 0 1 19-2M3 15l1-2M7 19c2-3 1-7 2-9a3.2 3.2 0 0 1 6 1c0 5-1 8-2 11M4 17c3-4 0-11 8-11 5 0 6 4 6 7l-1 7M12 11c0 4-1 8-2 10M21 13l-1 4',
home:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
folder:'M2 7V5q0-1 2-1h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2zM2 10h20',
file:'M5 2h10l5 5v15H5zM14 2v6h6M9 12h7M9 16h5',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 15v2',
shield:'M12 2l9 4v5q0 7-9 11-9-4-9-11V6zM8 12l3 3 5-6',
drive:'M3 13l3-9h12l3 9v6H3zM3 13h18M6 16h1M10 16h1',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
screen:'M2 4h20v13H2zM12 17v4M8 21h8',web:'M2 4h20v16H2zM2 9h20M6 6.5h.1M9 6.5h.1',
calendar:'M3 5h18v16H3zM7 3v4M17 3v4M3 10h18',
level:'M5 19v-4M11 19V9M17 19V4',check:'M4 12l5 5L20 6',next:'M9 6l6 6-6 6',play:'M6 4l13 8-13 8z',
download:'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'}
const I=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(n==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'
const key='trace-df01-v1',main=$('main'),tabs=[['home','Course overview','home'],['locker','Evidence locker','folder'],['notes','Case notes','file']]
let state={},local=true
try{state=JSON.parse(localStorage.getItem(key)||'{}')}catch{local=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{local=false}document.querySelectorAll('.storage').forEach(el=>el.innerText=local?'Saved in this browser':'Session only · storage unavailable')}
$('.brand').innerHTML=I('print')+'TraceLab'
$('#privacy').innerHTML=I('drive')+'Local progress'
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const tag=d=>'<span class="tag '+(d.tool.startsWith('Browser')?'browser">'+I('web'):'">'+I('screen'))+d.tool+'</span>'
const pack='<a href="DF01.zip" download class="btn secondary">'+I('download')+'Download case files</a>'
const fields=['Scope and method','Findings and chronology','Limitations and next steps']
function done(i){return !!state['task'+i]&&days[i].questions.every((q,j)=>state['q'+i+j]===q[2])&&(i!==1||state.match&&state.mismatch)&&(i!==4||fields.every((_,j)=>state['r'+j]?.trim())&&state.exported)}
function progress(){
let n=days.filter((_,i)=>done(i)).length
return `<section class="box"><h2>Course progress</h2><div class="stats"><div class="ring" style="--v:${20*n}%"><b>${20*n}%</b></div><div><strong>${n} of 5 days</strong><small>${n===5?'Course complete':'Completed'}</small><div class="ticks">${days.map((_,i)=>'<i class="'+(done(i)?'done':'')+'"></i>').join('')}</div></div></div><div class="note">${I('check')}<span class="storage"></span></div></section>`}
function overview(){
let current=days.findIndex((_,i)=>!done(i)),i=current<0?4:current,d=days[i]
main.innerHTML=`<h1>Digital forensics</h1><div class="meta" style="margin-top:11px">${I('level')} Beginner <i></i>${I('calendar')} 5 days <i></i>${I('clock')} 4 hours <i></i>${I('screen')} FTK Imager & Autopsy</div>
<section class="hero"><div class="eyebrow">${current<0?'COURSE COMPLETE':'DAY 0'+(i+1)+' OF 05'}</div><h2>${d.title}</h2><p>${d.desc}</p><a class="btn" href="#day${i+1}">${I('play')}${current<0?'Review report':state['seen'+i]?'Resume lesson':'Start lesson'}</a></section>
<div class="grid"><section class="box list"><div class="flex"><h2>Course programme</h2><small>5 lessons</small></div>${days.map((d,i)=>`<a class="row ${i===current?'current':''}" href="#day${i+1}"><span class="icon">${I(done(i)?'check':d.icon)}</span><span><small>Day 0${i+1} &nbsp;·&nbsp; ${done(i)?'Complete':d.time+' min'}</small><b>${d.title}</b></span>${tag(d)}${I('next')}</a>`).join('')}</section><aside>${progress()}<section class="box"><div class="inline">${I('folder')}<h2>Case files</h2></div><p>DF-01 · Cedar Studio<br>Fictional evidence for all five days.</p>${pack}</section></aside></div>`
}
function field(k,label,placeholder=''){return `<label>${label}<textarea data-key="${k}" placeholder="${placeholder}">${esc(state[k])}</textarea></label>`}
const back='<a class="link back" href="#home">Course overview</a>'
function locker(){main.innerHTML=back+`<h1>Evidence locker</h1><p>DF-01 · Cedar Studio · Synthetic training data only</p><div class="grid"><section class="box stack"><h2>Inventory 17</h2><p>R. Vale authorised review of this fictional disk image to resolve an inventory discrepancy. Use only the supplied files. No live drives, personal data or external services are needed.</p>${pack}<p>Extract the ZIP before hashing. Individual downloads are also available below.</p>${[['DF01.dd','Original FAT12 disk image · 1,474,560 bytes'],['comparison.dd','Altered copy · hash practice only']].map(([f,t])=>`<div><a class="link" href="${f}" download>${I('download')} ${f}</a><br><small>${t}</small></div>`).join('')}<h3>Evidence manifest</h3><code style="white-space:pre-wrap">DF-01 | Cedar Studio | Fictional training only
Authorised by fictional custodian R. Vale. Examine only these files to reconcile inventory 17.
FAT12 clock set to UTC by scenario. Handover 2025-06-12 10:00 UTC.
SHA-256  69e05d0ff8204f59b17eb102522d1c8866cb5663ee748e889e3f70b7c9fc25f4  DF01.dd (1474560 bytes)
comparison.dd is intentionally altered. Use only in the browser comparison.
Work on a duplicate. Do not mount or write to a device.
</code></section><aside class="box"><h2>Working safely</h2><p>Keep the original unchanged. Duplicate it into Work. Never mount the image. Save derived files separately and keep a log of each action.</p><a class="link" href="#day2">Open hash exercise</a></aside></div>`}
function notes(){main.innerHTML=back+`<h1>Case notes</h1><p>DF-01 · Use a fictional alias. Notes stay in this browser. Clearing site data removes them.</p><div class="box stack">${days.map((d,i)=>field('n'+i,'Day '+(i+1)+' · '+d.title)).join('')}<button class="btn" id="notesExport">${I('download')} Export notes</button> <a class="link" href="#day5">Open report</a></div>`;$('#notesExport').onclick=()=>download(false)}
function download(report){
const content='DF-01 | Cedar Studio | Fictional training '+(report?'report':'notes')+'\n\n'+(report?fields.map((t,j)=>t+'\n'+(state['r'+j]||'')).join('\n\n')+'\n\n':'')+days.map((d,i)=>'Day '+(i+1)+' | '+d.title+'\n'+(state['n'+i]||'[No entry]')).join('\n\n')
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:'text/plain'}));a.download=report?'DF01-report.txt':'DF01-notes.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function question(q,i,j){
let k='q'+i+j,v=state[k]
return `<div id="${k}"><h3>${q[0]}</h3>${q[1].map((o,n)=>`<button class="choice ${v===n?'selected':''}" aria-pressed="${v===n}" onclick="answer(${i},${j},${n})">${o}</button>`).join('')}<div role="status" class="feedback ${v===q[2]?'good':''}">${v===undefined?'':(v===q[2]?'Correct. ':'Try again. ')+q[3]}</div></div>`}
function answer(i,j,n){let k='q'+i+j;state[k]=n;$('#'+k).outerHTML=question(days[i].questions[j],i,j);$('#'+k).querySelectorAll('button')[n].focus({preventScroll:true});update(i)}
function hashBox(){return `<section class="box"><span class="eyebrow">BROWSER EXERCISE</span><h2>Verify SHA-256</h2><p>A digest is a fingerprint of the bytes. Compare both samples with the reference. Then check your FTK raw output locally. Files never leave your browser.</p><b>Expected · DF01.dd</b><code>${reference}</code><div class="inline"><button class="btn secondary" onclick="verify('DF01.dd')">Check DF01.dd</button><button class="btn secondary" onclick="verify('comparison.dd')">Check comparison.dd</button></div><h3><label for="raw">Or select a lab file (up to 2 MB)</label></h3><input id="raw" type="file" onchange="if(this.files[0])verify(this.files[0])"><div role="status" id="result" class="feedback"></div><small id="hashStatus"></small></section>`}
let run=0
async function verify(source){let id=++run,r=$('#result');r.className='feedback';r.textContent='Calculating…'
try{let f=source;if(typeof source==='string'){let res=await fetch(source);if(!res.ok)throw Error('Download failed. Select the extracted file instead.');f=await res.blob()}
if(f.size>2000000)throw Error('Choose a lab file under 2 MB.')
let h=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await f.arrayBuffer())),x=>x.toString(16).padStart(2,'0')).join('')
if(id!==run||!r.isConnected)return
let match=h===reference;if(match){state.match=true;r.classList.add('good')}if(h===changed)state.mismatch=true
r.innerHTML=esc(f.name||source)+' · '+f.size+' bytes<code>'+h+'</code>'+(match?'Match. Record the digest and source.':'Mismatch. Stop, isolate and document this copy. '+(h===changed?'This is the altered training sample.':'Recheck the file and reference.'));update(1)
}catch(e){if(id===run)r.textContent=e.message}}
function update(i){save();if(!$('#status'))return
$('#status').innerHTML=progress();save()
if(i===1)$('#hashStatus').textContent=(state.match?'✓':'○')+' Original match   ·   '+(state.mismatch?'✓':'○')+' Altered sample detected'
let ok=done(i)
$('#finish').innerHTML=ok?'<p class="feedback good">Day '+(i+1)+' complete. Progress updated.</p><a class="btn" href="'+(i===4?'#home':'#day'+(i+2))+'">'+(i===4?'View progress':'Continue to Day '+(i+2))+'</a>':'<small>Complete the practical and answer every check correctly'+(i===1?', including both hash samples':i===4?', then export your completed report':'')+' to finish this day.</small>'}
function lesson(i){
state['seen'+i]=true;let d=days[i]
main.innerHTML=back+`<div class="eyebrow">DAY 0${i+1} OF 05 &nbsp; · &nbsp; ${d.time} MIN</div><div class="lesson"><h1>${d.title}</h1>${tag(d)}</div><div class="grid"><article><section class="box"><span class="eyebrow">${i===0||i===4?'BROWSER SIMULATION':'DESKTOP PRACTICAL · '+d.tool.toUpperCase()}</span><h2>Guided practical</h2><p>${d.intro}</p><ol>${d.steps.map(t=>'<li>'+t+'</li>').join('')}</ol>${d.hint?'<details><summary>Recovery help</summary><p>'+d.hint+'</p></details>':''}${i===0?pack:''}</section>
${i===1?hashBox():''}${i===4?`<section class="box stack"><h2>DF-01 report</h2><a class="link" href="#notes">Review all notes</a>${fields.map((t,j)=>field('r'+j,t,['Authority, item, tools, versions and verification','Cite each file, recorded time and observation','What remains unknown? What would you confirm?'][j])).join('')}<button class="btn" id="export">${I('download')} Export report</button><p id="exportMsg" role="status"></p></section>`:''}
<section class="box"><span class="eyebrow">BROWSER SIMULATION</span><h2>${i===0?'Handling scenarios & knowledge check':'Knowledge check'}</h2>${d.questions.map((q,j)=>question(q,i,j)).join('')}</section><section class="box"><h2>Practical sign-off</h2><label class="check"><input type="checkbox" id="task" ${state['task'+i]?'checked':''}>${d.task}</label><div id="finish" role="status"></div></section></article>
<aside><div id="status"></div><section class="box">${field('n'+i,'Day '+(i+1)+' case notes','Record actions, times and findings…')}<a href="#notes" class="link">All case notes</a></section><section class="box stack"><h2>DF-01 · Cedar Studio</h2>${pack}<br><a class="link" href="#locker">View evidence locker</a></section></aside></div>`
$('#task').onchange=e=>{state['task'+i]=e.target.checked;update(i)}
if(i===4)$('#export').onclick=()=>{if(!fields.every((_,j)=>state['r'+j]?.trim())){$('#exportMsg').textContent='Complete all three fields before exporting.';return}download(true);state.exported=true;$('#exportMsg').textContent='Download requested. Review DF01-report.txt.';update(i)}
update(i)}
function render(){let p=location.hash.slice(1),i=/^day[1-5]$/.test(p)?Number(p[3])-1:-1
$('nav').innerHTML=tabs.map(([id,t,ic])=>`<a href="#${id}" class="${(i>=0||!p?'home':p)===id?'active':''}">${I(ic)}${t}</a>`).join('')
$('footer').innerHTML='DF-01 &nbsp; · &nbsp; Fictional evidence only &nbsp; · &nbsp; <span class="storage"></span>'
if(i>=0)lesson(i);else if(p==='locker')locker();else if(p==='notes')notes();else overview()
document.querySelectorAll('textarea').forEach(el=>el.oninput=()=>{state[el.dataset.key]=el.value;if(state.exported){state.exported=false;if($('#exportMsg'))$('#exportMsg').textContent='Notes changed. Export the updated report.';if(i>=0)update(i)}save()})
save();window.scrollTo(0,0)}
window.onhashchange=render;render()
