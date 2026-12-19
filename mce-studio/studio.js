
'use strict'
const $=s=>document.querySelector(s),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const menus={
 'Workspace':['home|⌂|Dashboard','create|＋|Create video','projects|▦|Projects','lab|✧|Creative Lab'],
 'Production':['edit|▷|Production studio','pack|▥|Video packs','library|▤|Library','review|✓|Review centre','jobs|≋|Render queue','delivery|↗|Delivery'],
 'Agency':['clients|◎|Client finder','crm|◫|Client pipeline','orders|▧|Orders & briefs','insights|↗|Profitability'],
 'Control room':['flow|⌘|Workflow designer','workers|◈|BotKindAI','providers|◉|Providers','settings|⚙|Administration','tour|?|Walkthroughs']}
const nav=Object.values(menus).flat().map(l=>l.split('|'))
const types=['Commercial','Video pack','Book trailer','MicroDrama','Guided lesson','Presenter','UGC ad','Jingle','Product demo','Animation','Doodle','AI influencer','Ambient loop','Social short','Affiliate','VSL','Documentary','Freeform']
const stages=['Brief','Concept','Script','Storyboard','Scenes','Audio','Edit','Review','Export']
const tabs=['Assets','Brands','Characters','Locations','Voices','Templates','Skills']
const providers=['Manual import','Motion studies','Direct API','VideoExpress','Artistly','CloneVoice','TalkingPhotos','Videosly','Synthesys','ElevenLabs','ClickSites']
const jobs=['Research','Creative direction','Script','Storyboard','Visual production','Audio','Editing','Quality review','Brand checks','Delivery','Client finder','Campaigns','Support','Profitability','Operations']
const picks=['Approved','Partial','Next','Future'],dots=['#6dd5a6','#f4c15e','#74aefb','#a3a7b7']
picks[0]='Verified'
const status={home:1,create:1,projects:0,lab:2,edit:1,pack:1,library:1,review:1,jobs:1,delivery:1,clients:3,crm:3,orders:3,insights:3,flow:3,workers:3,providers:2,settings:1}
const themes=[
 ['#49395e','#fa8766','#ffd599','#ac5561','#522f49','#201e33'],
 ['#103553','#5bbabe','#fff1be','#408298','#155269','#092837'],
 ['#191531','#975ca3','#ffc47e','#59487e','#3c315d','#19172e'],
 ['#4d2933','#ea9f54','#ffea9c','#b46c43','#754433','#291f26'],
 ['#194842','#77aaa0','#fff3bb','#568580','#225654','#112e35'],
 ['#131833','#38548e','#efb5a2','#394478','#1e2b54','#12152a']]
function art(i=0,scene=0){
 i=Number(i)%themes.length
 let [a,b,c,d,e,f]=themes[i],seed=133+i*109+scene*78,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 let x=640+scene*43%145,y=174+rand()*42
 let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 490"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".52" stop-color="${b}"/><stop offset=".76" stop-color="${c}"/></linearGradient><radialGradient id="g"><stop stop-color="${c}" stop-opacity=".8"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><rect width="960" height="490" fill="url(#s)"/><circle cx="${x}" cy="${y}" r="232" fill="url(#g)"/><circle cx="${x}" cy="${y}" r="${i===2?102:63}" fill="${c}"/>`
 for(let k=0;k<32;k++)svg+=`<ellipse cx="${rand()*960}" cy="${90+rand()*160}" rx="${rand()*160}" ry="${rand()*4}" fill="${c}" opacity=".17"/>`
 for(let k=0;k<3;k++){
 let pts='0,500 '
 for(let j=0;j<=60;j++)pts+=`${j*16},${210+k*66+Math.sin(j*.22+i+k*2)*47+rand()*32+Math.sin(j*.57)*17} `
 svg+=`<polygon points="${pts}960,500" fill="${[d,e,f][k]}"/>`
 }
 if(i===1||i===4){
 svg+=`<rect y="315" width="960" height="200" fill="${e}"/>`
 for(let j=0;j<140;j++)svg+=`<rect x="${rand()*960}" y="${318+rand()*166}" width="${rand()*132}" height="2" fill="${c}" opacity=".2"/>`
 svg+=`<path d="M624 345h100l-20 12h-65Z" fill="${f}"/><path d="M675 338v-124l-58 124M680 335v-90l38 90" fill="${c}"/>`
 }else if(i===2||i===5){
 for(let j=0;j<38;j++){let u=j*27,v=176+rand()*206;svg+=`<rect x="${u}" y="${v}" width="38" height="330" fill="${f}"/>`;for(let k=0;k<12;k++)svg+=`<rect x="${u+rand()*23}" y="${v+rand()*159}" width="4" height="7" fill="${c}" opacity=".68"/>`}
 }else{
 for(let k=0;k<60;k++){let u=rand()*960,h=55+rand()*215;if(u>465&&u<801)continue;svg+=`<path transform="translate(${u} 460) scale(${h/100})" d="M0-100L-12-61H-7L-20-32H-11L-25 0H25L11-32H20L7-61H12Z" fill="${f}"/>`}
 svg+=`<path fill="${f}" d="M430 412L572 250L752 250L884 412Z"/><path d="M473 409L576 251L677 409" fill="${e}"/><path d="M501 393L576 274L651 393Z" fill="${c}"/><path d="M576 282V398M536 336H616M559 305V396M595 305V396M498 372H650" stroke="${f}" stroke-width="6"/><path d="M575 250H751L864 395H675Z" fill="${a}"/>`
 for(let k=0;k<9;k++)svg+=`<path d="M${580+k*20} 252l100 138" stroke="${f}" stroke-width="4"/>`
 svg+=`<path d="M0 399Q460 371 960 419V500H0" fill="${f}"/>`
 }
 for(let k=0;k<5;k++)svg+=`<path d="M${310+rand()*220} ${84+rand()*79}q8 -2 13 6q3 -7 12 -8" fill="none" stroke="${f}" stroke-width="2"/>`
 return `<img alt="" class="art" src="data:image/svg+xml,${encodeURIComponent(svg+'</svg>')}">`
}
const copy=[
 ['Peak & Pine','Roofing • After the storm','A loose shingle can be easy to miss.','Look closer at the edge of the roof.','Book a roof inspection'],
 ['Harbor & Co.','The weekend fleet','A whole weekend on the water.','Choose your boat. We’ll handle the dock.','Reserve a boat'],
 ['Example Press','Lock Nine','Who left a key inside the ice?','By dawn, the lock will thaw.','Read a sample'],
 ['Ember Pictures','The last train','The station clock stopped at midnight.','One more train arrived at 12:01.','Watch episode two'],
 ['Quozant','A moment to reset','What deserves your attention today?','Write one small step you can take.','Start your reflection'],
 ['Northline','The city after dark','What changes when the lights come on?','See the city from a new angle.','Explore the collection']]
function make(type,i){
 const [brand,title,...lines]=copy[i%6]
 return {type,i:i%6,brand,title,brief:`Create a ${type.toLowerCase()} for ${brand}. Open with a clear visual hook and end with one action.`,style:'Cinematic',ratio:type==='MicroDrama'?'9:16':'16:9',mode:'Guided',stage:0,actor:'Mira',place:'Lakeside',voice:'Avery',music:'Warm piano',cta:lines[2],color:'#ff9869',lines,approved:false,step:0,index:0,provider:'Direct API',shots:lines.map((t,n)=>({t,dir:['Wide • establish the setting','Close-up • reveal the detail','Hero shot • hold for action'][n],sec:"5",take:0,ok:false,asset:(i%6)}))}
}
function initial(){
 const projects=[0,2,3,4,1].map(i=>make(types[i],i));projects.forEach((p,j)=>p.stage=[3,2,4,5,1][j])
 return {projects,id:0,show:false,lib:0,worker:0,provider:2,flow:['Creative direction','Script','Storyboard','Visual production','Audio','Editing','Quality review','Delivery'].map(n=>({n,hold:['Storyboard','Quality review','Delivery'].includes(n)})),queue:[],assets:[],brands:['Peak & Pine','Harbor & Co.','Example Press','Northline'],leads:['Blue Cedar Roofing','West Bay Charters','Maple Line Press'].map((n,i)=>({n,industry:['Roofing','Tourism','Publishing'][i],stage:'Prospect'})),lead:0,count:25,price:197,cost:35,hours:2,history:[],config:{},workers:{},settings:{},filter:'',draft:'',notes:{},tour:-1}
}
let D
try{D=JSON.parse(localStorage.getItem('mcePreview3'))}catch{}
D=D||initial()
let p,route,sub,timer,previewTimer,previewIndex=0,playing=false
function save(){try{localStorage.setItem('mcePreview3',JSON.stringify(D))}catch{toast('Browser storage unavailable. Changes last for this visit.')}}
function toast(s){$('#toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',3400)}
const badge=i=>D.show&&i!=null?`<span class="badge" style="--dot:${dots[i]}">${picks[i]}</span>`:''
const link=(key,t,cls='')=>`<a class="${cls}" href="#${key}">${t}</a>`
const btn=(key,t,cls='')=>`<button class="${cls}" data-a="${key}">${t}</button>`
const tag=(s,cls='')=>`<span class="tag ${cls}">${esc(s)}</span>`
const line=(t,d,act='',icon='')=>`<div class="line">${icon}<div><b>${esc(t)}</b><small>${esc(d)}</small></div>${act}</div>`
const thumb=i=>`<div class="thumb cover">${art(i)}</div>`
const field=(k,t,v,type='text')=>`<label>${esc(t)}${type==='area'?`<textarea maxlength="1400" data-k="${k}">${esc(v)}</textarea>`:type==='check'?`<input type="checkbox" data-k="${k}" ${v?'checked':''}>`:Array.isArray(type)?`<select data-k="${k}">${type.map(n=>`<option ${n===v?'selected':''}>${esc(n)}</option>`).join('')}</select>`:`<input maxlength="120" data-k="${k}" type="${type}" value="${esc(v)}">`}</label>`
const pf=(k,t,opts)=>field('p.'+k,t,p[k],opts)
const head=(t,d='',action='')=>`<div class="row head"><div><h1>${esc(t)}</h1>${d?`<p>${esc(d)}</p>`:''}</div><div class="sp row">${badge(status[route])}${action}</div></div>`
const section=(t,action='')=>`<div class="row section"><h2>${t}</h2><div class="sp">${action}</div></div>`
const tabsHTML=(names,index,key)=>`<div class="tabs">${names.map((n,i)=>btn(key+':'+i,esc(n),i===index?'sel':'plain')).join('')}</div>`
function popup(title,html){let d=$('dialog');d.innerHTML=`<div class="row"><h2>${esc(title)}</h2>${btn('close','✕','sp plain')}</div>${html}`;if(!d.open)d.showModal()}
const card=(action,title,desc,i,chip,extra='')=>btn(action,`<div class="cover">${art(i)}${tag(chip)}</div><section><h3>${esc(title)}</h3><small>${esc(desc)}</small>${extra}</section>`,'card')
function projectCards(list){return `<div class="tiles">${list.map(j=>{let x=D.projects[j];return card('open:'+j,x.title,x.type+' · '+x.ratio,x.i,x.approved?'Approved':stages[x.stage],`<div class="bar"><i style="width:${(x.stage+1)*100/9}%"></i></div>`)}).join('')}</div>`}
function reviewList(n=99){return D.projects.map((x,j)=>x.approved?'':line(x.title,stages[x.stage]+' · '+x.type,btn('inspect:'+j,'Review','small'),thumb(x.i))).filter(Boolean).slice(0,n).join('')||'<p>All projects reviewed.</p>'}
function home(){
 return head('Production desk','Your projects, decisions and deliveries.',link('create','＋ New project','hot'))+`<div class="split"><div class="hero">${art(p.i)}<div><div class="eyebrow">Continue working &nbsp; / &nbsp; ${esc(p.type)}</div><h1>${esc(p.title)}</h1><p>${esc(p.brand)} &nbsp; · &nbsp; ${p.shots.length} shots &nbsp; · &nbsp; ${p.ratio}</p><div class="row">${link('edit','Resume '+stages[p.stage].toLowerCase()+' →','hot')}${btn('play','▷ Preview','plain')}</div></div></div><div class="review"><div class="row"><h2>Needs your review</h2>${link('review','All →','sp small plain')}</div>${reviewList(3)}</div></div>
 <div class="stats">${[['projects','Projects',D.projects.length],['review','Awaiting review',D.projects.filter(x=>!x.approved).length],['jobs','In queue',D.queue.filter(x=>!x.done).length],['delivery','Ready to deliver',D.queue.filter(x=>x.done&&!x.sent).length]].map(([k,t,v])=>link(k,`${t}<strong>${v}</strong>`)).join('')}</div>
 ${section('Start a production',link('create','All formats →','plain small'))}<div class="tiles">${[0,2,3].map(i=>card('new:'+i,types[i],['Hook, demonstration and offer','','Cover to campaign','Episode and continuity'][i],i,'＋ Create')).join('')}</div>${section('Recent projects',link('projects','View all →','plain small'))}${projectCards(D.projects.map((_,i)=>i).reverse().slice(0,3))}`
}
function create(){return head('Create a video','Choose a starting point. You can change the production mode at any stage.')+`<div class="tiles">${types.map((t,i)=>card('new:'+i,t,(['Brand film, local service or direct response','One master, multiple customer editions','Fiction, nonfiction, kids or puzzles','Plan a series, cast and episode','Host-led learning and reflection','On-camera script and voice','Creator-led product story','Lyrics, music and visual timing','Product detail and proof','Character-led motion','Narrated whiteboard sequence','Recurring character and social clips','Seamless background motion','Short hook and vertical cut','Offer, disclosure and demonstration','Problem, proof and conversion','Narrated story and references','Start with a blank brief'])[i],i,i<4?'Template':'New',badge(i<4?1:3))).join('')}</div>`}


const duration=()=>p.shots.reduce((sum,x)=>sum+Number(x.sec),0)
function screen(j=p.index){
 let s=p.shots[j]||p.shots[0]
 return `<div class="screen ${p.ratio==='9:16'?'tall':p.ratio==='1:1'?'square':''}" style="--hot:${/^#[a-f0-9]{6}$/i.test(p.color)?p.color:'#ff9665'}">${art(s.asset,j+s.take)}<b>${esc(p.brand)}</b><section><strong>${esc(p.noCaptions?'':s.t)}</strong><small>${j===p.shots.length-1?esc(p.cta):''}</small></section></div>`
}
const strip=()=>`<div class="row">${p.shots.map((x,i)=>btn('shot:'+i,art(x.asset,i+x.take)+`<span>${i+1} · ${x.sec}s ${x.ok?'✓':''}</span>`,p.index===i?'shot sel':'shot')).join('')}</div>`
const modes=['Guided','Expert','Automated']
const guided=['Define the audience, promise and action. Use sample information only.','Choose the creative direction before writing the script.','Write one line per scene. Building the board replaces existing shots.','Check the order and direction of each shot.','Select each thumbnail to edit or replace its source. Approve every shot.','Choose voice, music and mix. The prototype simulates these choices.','Adjust framing, duration and captions. Compare both output formats.','Review the entire sequence and approve the cut before export.','Choose the output formats and send the cut to the simulated queue.']
const options={
 'Commercial':['Local service','Luxury','Humorous','Direct response','Cinematic'],
 'Book trailer':['Fiction','Nonfiction','Children','Puzzle / activity'],
 'MicroDrama':['Thriller','Romance','Comedy','Mystery'],
 'Guided lesson':['Reflection','Tutorial','Case discussion']}
function brief(){
 const k=p.type
 return pf('title','Project name')+pf('brand',k==='Book trailer'?'Author / imprint':'Brand')+pf('brief','Creative brief','area')+pf('audience','Who is this for?')+pf('genre','Format',options[k]||['Cinematic','Conversational','Educational'])+
 (k==='Book trailer'?pf('book','Book title')+pf('blurb','Blurb or sample passage','area')+pf('cover','Cover reference',['Cover study A','Cover study B','Illustrated cover'])+pf('rights','I have rights to the sample material ','check'):'')+
 (k==='MicroDrama'?pf('episode','Season / episode')+pf('cliff','Opening conflict and cliffhanger','area')+pf('actor','Recurring character',['Mira','Jon','Sol']):'')+
 (k==='Guided lesson'||k==='Presenter'?pf('actor','Presenter',['Mira','Jon','Sol'])+pf('goal','Learning objective or key takeaway'):'')+
 (k==='Video pack'?link('pack','Configure customer variants →'):'')+pf('cta','Closing action')
}
function shotFields(){
 let s=p.shots[p.index],sf=(k,t,o)=>field('s.'+k,t,s[k],o)
 return `<div class="row"><h2>Shot ${p.index+1}</h2>${tag(s.ok?'Approved':'Take '+(s.take+1),s.ok?'mint':'')}</div>`+sf('dir','Shot direction','area')+sf('t','Caption')+sf('sec','Seconds',Array.from({length:15},(_,i)=>String(i+1)))+
 (p.stage===4?sf('source','Source',[...providers.slice(0,7),'Synthesys'])+`<div class="row">${btn('replace','Replace asset')}${btn('take','Try another take')}</div>`:'')+
 `<div class="actions">${btn('approveShot',s.ok?'Reopen shot':'Approve shot ✓','hot')}${btn('left','← Earlier')}${btn('right','Later →')}${btn('add','＋ Shot')}${btn('remove','Remove')}</div>`
}
function editorPanel(){
 switch(p.stage){
 case 0:return brief()
 case 1:return ['Cinematic','Playful','Direct response'].map((name,i)=>line(name,[`Open on ${p.place}. Build to the reveal.`,`Give the unexpected detail a voice.`,`Lead with the problem. Show one clear result.`][i],btn('concept:'+i,name===p.style?'Selected':'Choose',name===p.style?'sel':''),thumb((p.i+i)%6))).join('')+pf('hook','Opening hook')+link('lab','Explore creative directions →')
 case 2:return pf('script','Script • one line per shot','area')+`<div class="row">${btn('draft','Suggest script')}${btn('build','Build storyboard →','hot')}</div>`+(p.type==='Book trailer'?pf('post','Posting copy','area'):'')
 case 3:case 4:return shotFields()
 case 5:return pf('voice','Narrator',['Avery','Lena','Sol','No narration'])+pf('music','Soundtrack',['Warm piano','Minimal pulse','Orchestral','Jingle','Silence'])+pf('fx','Sound effects',['Natural ambience','Soft impact','City','None'])+pf('level','Music level','range')+`<div class="wave">${Array.from({length:52},(_,i)=>`<i style="height:${10+Math.abs(Math.sin(i*12))*90}%"></i>`).join('')}</div>`+btn('mix','Simulate audio mix')+`<p>${esc(p.mix||'No mix prepared')}</p>`
 case 6:return pf('ratio','Framing',['16:9','9:16','1:1'])+pf('color','Brand accent','color')+pf('transition','Transitions',['Cut','Dissolve','Fade'])+pf('noCaptions','Hide captions ','check')+pf('cta','Closing action')+field('s.t','Selected caption',p.shots[p.index].t)+field('s.sec','Shot duration (seconds)',String(p.shots[p.index].sec),Array.from({length:15},(_,i)=>String(i+1)))
 case 7:return p.shots.map((s,i)=>line('Shot '+(i+1),s.t,btn('check:'+i,s.ok?'✓ Approved':'Review',s.ok?'sel':'small'))).join('')+pf('review','Revision notes','area')+pf('qa','Brand, rights, sound and CTA reviewed ','check')+`<div class="actions">${btn('revise','Request changes')}${btn('approve',p.approved?'Approved ✓':'Approve cut','hot')}</div>`
 case 8:return pf('format','MP4 output',['Landscape + portrait','Landscape','Portrait','Square'])+pf('res','Resolution',['720p','1080p'])+pf('copy','Delivery note','area')+`<p>${p.approved?'Cut approved.':'Approval required before export.'}</p>`+(p.approved?btn('render','Queue simulated render →','hot'):btn('stage:7','Review cut →','hot'))+' '+btn('manifest','Download sample plan')+(p.type==='Book trailer'?`<hr><h3>Campaign kit</h3>${pf('post','Posting copy','area')}<p>Day 1 • Cover reveal<br>Day 3 • Sample excerpt<br>Day 7 • Reader invitation</p>`:'')
 }}
function editor(){
 let z=p.stage
 return head(p.title,p.type+'   /   '+p.brand,btn('duplicate','Duplicate')+btn('snapshot','Save version'))+
 `<div class="row">${tabsHTML(modes,modes.indexOf(p.mode),'mode')}${btn('history','Version history','sp small plain')}</div>`+
 `<div class="tabs">${stages.map((t,i)=>btn('stage:'+i,`${i+1} ${t} ${badge([1,2,1,1,1,2,1,1,1][i])}`,i===z?'sel':'plain')).join('')}</div>`+
 (p.mode==='Automated'?`<article><div class="row"><div><h2>BotKindAI production run</h2><p>${esc(p.run||'Review the workflow and its approval stops before starting.')}</p></div>${link('flow','Edit workflow','sp')}${btn('run',p.step?'Approve & continue':'Start simulation','hot')}</div>${progress(p.step,D.flow.length)}</article><br>`:'')+
 `<div class="cols"><div><article><div class="row">${tag('Illustrative preview','orange')}<small>${duration()}s · ${p.ratio}</small>${btn('play','▷ Play','small sp')}</div>${screen()}${strip()}<p>Choose a shot to inspect it. Playback uses silent illustrations.</p>${p.type==='Video pack'?link('pack','Open batch studio →'):''}</article>
 ${p.mode==='Expert'?`<article><h2>Production controls</h2>${pf('provider','Provider',providers)}${pf('prompt','Model instructions','area')}${pf('actor','Character lock',['Mira','Jon','Sol','None'])}${pf('place','Location',['Lakeside','City','Mountain lodge','Harbor'])}${pf('seed','Seed')}${pf('budget','Sample budget (USD)','number')}${link('providers','Provider settings')}</article>`:''}</div>
 <article><div class="eyebrow">Step ${z+1} of 9</div><h2>${stages[z]}</h2>${p.mode==='Guided'?`<p>${guided[z]}</p>`:''}${editorPanel()}<hr><div class="row">${z?btn('stage:'+(z-1),'← Back'):link('projects','All projects')}${z<8?btn(z===2?'build':'stage:'+(z+1),'Next · '+stages[z+1]+' →','hot sp'):link('jobs','Queue →','sp')}</div></article></div>`
}
const progress=(a,b)=>`<div class="bar"><i style="width:${100*a/b}%"></i></div>`
const assets=['Mountain lodge','Open water','Neon skyline','Sunset cabin','Quiet lake','Blue hour']
function library(){
 const k=D.lib,items=[[...assets,...D.assets],D.brands,['Mira','Jon','Sol'],['Mountain lodge','Harbor','City','Lakeside'],['Avery','Lena','Sol'],types,['Hook writing','Story structure','Shot planning','Brand review','Caption QA']][k]
 return head('Library','Choose an item to apply to '+p.title,k<2?btn('additem','＋ Add sample','hot'):'')+tabsHTML(tabs,k,'lib')+`<div class="tiles">${items.map((v,i)=>card('apply:'+i,v,['Replace selected shot','Apply to current cut','Set character reference','Set location','Choose narrator','Start new project','Open skill settings'][k],i,tabs[k])).join('')}</div>`
}
function pack(){return head('Video packs','Keep the master intact while preparing customer editions.')+`<div class="cols"><article><h2>${esc(p.title)}</h2>${screen()}${link('edit','Edit master')}</article><article><h2>Batch configuration</h2>${field('D.count','Sample customers • 1 to 100',D.count,'number')}${pf('personal','Personalization',['Overlay','Overlay + audio','Overlay + audio + scenes'])}${pf('format','Formats',['Landscape + portrait','Landscape','Portrait'])}${btn('batch','Preview customer editions','hot')}<p>Simulated customer list. No external files or contacts are used.</p></article></div>${D.batch?.project===D.id?section('Customer editions',btn('batchQueue','Queue approved batch','hot'))+`<article>${D.batch.names.map((n,i)=>line(n,D.batch.personal+' · '+D.batch.format,btn('variant:'+i,D.batch.ok[i]?'Approved ✓':'Review'),thumb(p.i))).join('')}${btn('batchApprove','Approve all sample editions')}</article>`:''}`}
function flow(){return head('Workflow designer','Arrange tasks and choose where the team must wait for you.',btn('auto','Use on current project →','hot'))+`<div class="split"><article class="flow">${D.flow.map((x,i)=>line(x.n,x.hold?'Stop for your approval':'Continue automatically',`<div class="row">${btn('hold:'+i,x.hold?'✓ Gate':'Add gate','small')}${btn('up:'+i,'↑','small')}${btn('down:'+i,'↓','small')}${btn('deleteStep:'+i,'×','small')}</div>`,`<span class="step">${i+1}</span>`)).join('')}</article><article><h2>Add a step</h2>${field('D.task','Worker',D.task||jobs[0],jobs)}${btn('addStep','＋ Add step')}<hr><h3>${esc(p.title)}</h3><p>${D.flow.filter(x=>x.hold).length} approval stops. Changes reset the simulated runs. Delivery always requires a separate decision.</p>${btn('resetflow','Restore default sequence')}</article></div>`}


const journeys=[
 ['Commercial','Turn a roofing brief into an approved ad.','Choose a concept → build the storyboard → review shots → approve the cut → queue a render.'],
 ['Video pack','Personalize one master for 25 customers.','Open batch studio → preview editions → inspect a customer → approve the batch.'],
 ['Book trailer','Launch a fictional book campaign.','Choose a genre → confirm sample rights → edit the script → inspect the campaign kit in Export.'],
 ['MicroDrama','Plan an episode with a recurring cast.','Set conflict and episode → use Expert to lock character and location → inspect the closing shot.'],
 ['Guided lesson','Create a presenter-led lesson.','Set a learning objective → build a short script → choose a narrator and soundtrack.'],
 ['Client acquisition','Move a prospect into production.','Select a sample lead → prepare a pitch → add to pipeline → create an order → open production.'],
 ['Automated production','Delegate a cut with approval stops.','Edit the workflow → use on current project → start simulation → approve each stop → review output.']]
function manager(){
 const n=route==='workers'?D.worker:D.provider,worker=route==='workers',items=worker?jobs:providers,a=items[n],obj=worker?D.workers:D.config
 obj[n]??={}
 const o=obj[n],key=(worker?'workers':'config')+'.',f=(k,t,opts)=>field(key+k,t,o[k],opts)
 const desc=['Import licensed images, clips and audio','Procedural background and caption studies','Model selection and job tracking','Video generation and editing','Artwork and storyboard references','Voice and songs','Presenter footage','Assembly and distribution','Premium presenter production','Voice, music and effects','Campaign websites']
 return head(worker?'BotKindAI workers':'Provider centre',worker?'Set the responsibilities and limits of each worker.':'Interface preview only. No credentials are accepted or connections made.')+`<div class="cols"><article>${items.map((t,i)=>line(t,worker?(obj[i]?.policy||'Manual review'):desc[i],btn((worker?'worker:':'provider:')+i,n===i?'Selected':'Configure',n===i?'sel small':'small'))).join('')}</article><article><h2>${a} ${badge(worker?3:n<2?0:2)}</h2>${worker?f('policy','Review policy',['Manual review','Pause on exceptions','Always pause'])+f('source','Preferred tool',providers)+f('instructions','Instructions','area')+f('limit','Sample job limit','number')+btn('workerTest','Simulate task','hot')+' '+link('flow','Workflow designer'): `<p>${desc[n]}</p>${tag(n<2?'Available in private build':'Connection unverified','orange')}${f('path','Route',['Manual','Direct BYOK','MCP','External editor'])}${f('model','Model preference',['Quality first','Fast draft','Balanced'])}${f('limit','Illustrative spend ceiling','number')}${f('enabled','Include in simulated routing ','check')}${btn('test','Preview capability check','hot')} ${btn('useProvider','Select in Expert')}`}<p>${esc(o.result)}</p></article></div>`
}
function business(){
 const l=D.leads[D.lead]
 if(route==='insights'){
 const count=clamp(D.count),rev=count*D.price,profit=rev-count*D.cost,hours=count*D.hours
 return head('Profitability','Illustrative monthly economics in USD. Change the assumptions to compare scenarios.')+`<div class="cols"><article>${['count','price','cost','hours'].map((k,i)=>field('D.'+k,['Customers (1–100)','Revenue per customer','Variable cost per customer','Human hours per customer'][i],D[k],'number')).join('')}${btn('calc','Recalculate','hot')}</article><article><small>Monthly contribution</small><h1>$${profit.toLocaleString()}</h1>${line('Revenue','$'+rev.toLocaleString())}${line('Human oversight',hours+' h / month')}${line('Contribution per hour',hours?'$'+(profit/hours).toFixed(2):'Enter hours')}${line('Variable costs','$'+(count*D.cost).toLocaleString())}<p>Before fixed overhead and taxes. All values are fictional.</p></article></div>`
 }
 if(route==='orders')return head('Orders & briefs','Sample orders stay in this browser.',link('crm','Pipeline'))+`<article>${D.leads.map((x,i)=>x.order?line(x.n,x.order+' · '+x.stage,btn('produce:'+i,'Open production','hot')):'').join('')||'<p>Create a sample order from the pipeline.</p>'}</article>`
 return head(route==='clients'?'Client finder':'Client pipeline','Fictional US businesses. No live searches or outreach.',route==='clients'?link('crm','Pipeline →'):link('orders','View orders →'))+`<div class="cols"><article>${field('D.filter','Filter sample businesses',D.filter||'All',['All','Roofing','Tourism','Publishing'])}${D.leads.map((x,i)=>D.filter&&D.filter!=='All'&&D.filter!==x.industry?'':line(x.n,x.industry+' · '+x.stage,btn('lead:'+i,D.lead===i?'Selected':'Open',D.lead===i?'sel':'small'),thumb(i))).join('')}</article><article><h2>${l.n}</h2><p>${['Open on a visible roof detail before introducing the service.','Show the first few minutes aboard, then invite a reservation.','Lead with a question from the story and end on the cover.'][D.lead]}</p>${field('lead.pitch','Creative proposal',l.pitch,'area')}${btn('pitch','Draft sample pitch')}${route==='clients'?' '+btn('pipeline','Add to pipeline →','hot'):field('lead.stage','Status',l.stage,['Prospect','Qualified','Proposal drafted','In production','Delivered'])+field('lead.notes','Follow-up notes',l.notes,'area')+field('lead.orderDraft','Order type',l.orderDraft,['Commercial','Video pack','Book trailer'])+btn('order','Create sample order','hot')}</article></div>`
}
function page(){
 switch(route){
 case 'home':return home()
 case 'create':return create()
 case 'edit':return editor()
 case 'projects':return head('Projects','Saved in this browser only.',link('create','＋ New project','hot'))+projectCards(D.projects.map((_,i)=>i).reverse())
 case 'lab':return head('Creative Lab','Try creative directions before committing to a cut.')+`<div class="cols"><article>${pf('brief','Working idea','area')}${pf('audience','Audience')}${pf('style','Tone',['Cinematic','Playful','Direct response'])}${btn('ideas','Explore three angles','hot')}</article><article>${D.ideas?['Question','Close-up','Invitation'].map((t,i)=>line(t,D.ideas[i],btn('idea:'+i,'Use hook'))).join(''):'<h2>Concept studies</h2><p>Explore three example openings for your active project.</p>'+screen()}</article></div>`
 case 'pack':return pack()
 case 'library':return library()
 case 'flow':return flow()
 case 'workers':case 'providers':return manager()
 case 'clients':case 'crm':case 'orders':case 'insights':return business()
 case 'review':return head('Review centre','Open a cut to check its shots, request revisions or approve delivery.')+`<article><h2>Awaiting approval</h2>${reviewList()}</article><article><h2>Approved</h2>${D.projects.map((x,j)=>x.approved?line(x.title,'Ready to export',btn('export:'+j,'Export →')):'').join('')||'<p>No approved cuts yet.</p>'}</article>`
 case 'jobs':case 'delivery':return head(route==='jobs'?'Render queue':'Delivery centre','Simulate processing, recovery and delivery. Nothing is sent.',link('edit','Open studio'))+`<article>${D.queue.map((x,j)=>route==='delivery'&&!x.done?'':line(x.title,x.format+' · '+(x.sent?'Delivered (sample)':x.done?'Ready':x.failed?'Interrupted':'Queued'),x.done?(x.sent?btn('receipt:'+j,'View record'):btn('send:'+j,'Simulate delivery')):x.failed?btn('retry:'+j,'Retry'):btn('fail:'+j,'Interrupt','plain small')+btn('finish:'+j,'Finish simulation','hot small'),thumb(x.i))).join('')||'<p>No matching jobs. Approve a project in Review and queue it from Export.</p>'+link('review','Review centre →')}</article>`
 case 'settings':return head('Administration','Superuser preview • sample preferences only.')+`<div class="cols"><article><h2>Workspace</h2>${field('settings.name','Display name',D.settings.name||'Studio operator')}${field('settings.role','Default collaborator role',D.settings.role,['Reviewer','Editor','Operator'])}${field('settings.limit','Monthly budget warning (sample USD)',D.settings.limit,'number')}${field('settings.qa','Ask for final review ','check')}${link('providers','Provider settings')} ${link('workers','Workers')}</article><article><h2>Prototype controls</h2><p>All sample changes stay in your browser. This public preview cannot accept client files or keys. It has no connection to production.</p>${btn('status','Toggle development status')}${line('Walkthrough feedback',Object.keys(D.notes).length+' screens annotated',btn('notes','Open'))}<div class="actions">${btn('download','Download feedback')}${btn('reset','Reset demo')}</div></article></div>`
 case 'tour':return head('Superuser walkthroughs','Choose a scenario to create a working sample. Use Feedback to flag changes before implementation.')+`<div class="tiles">${journeys.map(([t,d,h],i)=>btn('journey:'+i,`<div class="cover">${art(i)}${tag('0'+(i+1))}</div><section><h3>${t}</h3><p>${d}</p><small>${h}</small><div class="actions"><span class="tag orange">Start walkthrough →</span></div></section>`,'card')).join('')}</div>`
 }}
function render(){
 route=location.hash.slice(1)||'home';if(!nav.some(x=>x[0]===route))route='home'
 p=D.projects[D.id];p.genre??=(options[p.type]||['Cinematic'])[0];p.script??=p.lines.join('\n');p.shots.forEach(x=>{x.sec=String(x.sec);x.source??='Motion studies'})
 $('aside').innerHTML=`<div class="brand"><i></i><div>MCE <span>Studio</span></div></div>${Object.entries(menus).map(([title,items])=>`<h4>${title}</h4>`+items.map(v=>{const [k,icon,n]=v.split('|');return link(k,`<b>${icon}</b>${n}`,k===route?'sel':'')}).join('')).join('')}<hr>${btn('notes','✎ Feedback','plain')}`
 $('header').innerHTML=`${btn('menu','☰','mobile')}<span class="tag orange">PROTOTYPE</span><span class="wide muted">Superuser &nbsp; / &nbsp; ${esc(nav.find(x=>x[0]===route)[2])}</span><div class="sp"></div>${link('tour','Walkthroughs','plain')}${btn('status','Status '+(D.show?'on':'off'),D.show?'sel':'')}${btn('notes','Feedback','wide plain')}<span class="avatar">S</span>`
 $('main').innerHTML=(D.show?`<div class="row head">${picks.map((_,i)=>badge(i)).join('')}<small>Private build status · All actions here are simulated.</small></div>`:'')+(D.tour>=0&&route!=='tour'?`<article class="row head"><div><b>${journeys[D.tour][0]} walkthrough</b><p>${journeys[D.tour][2]}</p></div>${btn('endtour','End tour','small sp')}</article>`:'')+page()+`<div class="foot">MCE Studio · Interactive design preview · Fictional data only · No live generation, sending or billing. Changes stay on this device.</div>`
 document.title='MCE Studio · '+nav.find(x=>x[0]===route)[2];save()
}
const clamp=n=>Math.min(100,Math.max(1,Math.round(+n||1)))
function go(r){if(r===route){render();window.scrollTo(0,0)}else location.hash=r;save()}
function update(e){
 const t=e.target;if(!t.dataset.k)return
 let [scope,k]=t.dataset.k.split('.'),o={p,D,s:p.shots[p.index],workers:D.workers[D.worker],config:D.config[D.provider],settings:D.settings,lead:D.leads[D.lead]}[scope]
 o[k]=t.type==='checkbox'?t.checked:t.type==='number'?Math.max(0,Math.min(+t.value||0,1000000)):t.value
 if(scope==='s')o.ok=false
 if(scope==='s'||scope==='p'&&!['review','qa','format','res','copy','post'].includes(k)){p.approved=false;p.qa=false;if(['personal','format'].includes(k))delete D.batch}
 if(scope==='D'&&k==='count')delete D.batch
 save()
}
document.oninput=update
document.onchange=e=>{if(!e.target.dataset.k)return;update(e);if(e.target.tagName==='SELECT'||['checkbox','color'].includes(e.target.type))render()}
function start(i){let x=make(types[i],i);if(i>4){x.title=types[i]+' study';x.brand='Northline'}D.id=D.projects.push(x)-1;p=x;go('edit')}
function edit(i=D.id,z){D.id=i;p=D.projects[i];if(z!=null)p.stage=z;go('edit')}
function resetRuns(){D.projects.forEach(x=>{x.step=0;x.run=''})}
function file(name,obj){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}));a.download=name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function stop(){clearTimeout(previewTimer);playing=false}
function preview(){
 const s=p.shots[previewIndex]
 popup('Silent storyboard preview',screen(previewIndex)+progress(previewIndex+1,p.shots.length)+`<div class="row">${btn('prev','←')}${btn('pause',playing?'Pause':'Play')}${btn('next','→')}<small>Shot ${previewIndex+1} of ${p.shots.length} · ${s.sec}s</small></div>`)
 clearTimeout(previewTimer);if(playing)previewTimer=setTimeout(()=>{if(previewIndex===p.shots.length-1)stop();else previewIndex++;preview()},s.sec*1000)
}
const noteKey=()=>route==='edit'?'Studio / '+stages[p.stage]:route


function action(k,i){
 const s=p.shots[p.index],d=$('dialog'),l=D.leads[D.lead],q=D.queue[i]
 const invalidate=()=>{p.approved=false;p.qa=false}
 const advance=z=>{p.stage=z;scrollTo(0,0)}
 switch(k){
 case 'menu':document.body.classList.toggle('menuOpen');return
 case 'close':stop();d.close();return
 case 'status':D.show=!D.show;break
 case 'notes':return popup('Walkthrough feedback',`<p>Screen · ${esc(noteKey())}. Notes are local. Download them to share your priorities.</p><label>Priority<select id="rank">${['Launch essential','Later','Remove','Question'].map(x=>`<option ${D.notes[noteKey()]?.rank===x?'selected':''}>${x}</option>`).join('')}</select></label><textarea placeholder="What would you change?" id="note">${esc(D.notes[noteKey()]?.note)}</textarea><div class="actions">${btn('keep','Save feedback','hot')}${btn('download','Download all notes')}</div>`)
 case 'keep':D.notes[noteKey()]={rank:$('#rank').value,note:$('#note').value};d.close();toast('Saved in this browser');break
 case 'download':return file('MCE-walkthrough-feedback',D.notes)
 case 'manifest':return file('sample-production-plan',{simulation:true,project:p})
 case 'reset':if(confirm('Clear all prototype data and feedback in this browser?')){D=initial();return go('home')}return
 case 'new':D.tour=-1;return start(i)
 case 'open':return edit(i)
 case 'inspect':return edit(i,7)
 case 'export':return edit(i,8)
 case 'journey':D.tour=i;if(i===5){D.filter='All';D.lead=0;return go('clients')}if(i===6)return go('flow');return start(i)
 case 'endtour':D.tour=-1;return go('tour')
 case 'duplicate':{let x=structuredClone(p);x.title+=' • Copy';x.approved=false;x.qa=false;x.step=0;x.run='';D.id=D.projects.push(x)-1;toast('Editing a separate copy');break}
 case 'snapshot':D.history.unshift({id:D.id,time:new Date().toLocaleString(),data:structuredClone(p)});toast('Snapshot saved locally');break
 case 'history':return popup('Saved versions',D.history.map((x,j)=>x.id===D.id?line(x.data.title,x.time,btn('restore:'+j,'Open as copy')):'').join('')||'<p>Use Save version to keep a snapshot. Changes also save automatically.</p>')
 case 'restore':D.id=D.projects.push(structuredClone(D.history[i].data))-1;d.close();break
 case 'mode':p.mode=modes[i];break
 case 'stage':advance(i);break
 case 'concept':p.style=['Cinematic','Playful','Direct response'][i];p.hook=[p.lines[0],'What if the scenery could talk?',p.lines[2]][i];invalidate();break
 case 'ideas':D.ideas=[`What would ${p.audience||'your audience'} notice first?`,p.lines[0],`A closer look at ${p.brand}.`];break
 case 'idea':p.hook=D.ideas[i];invalidate();return edit(D.id,1)
 case 'draft':p.script=[p.hook||p.lines[0],p.blurb||p.goal||p.lines[1],p.cliff||p.cta].join('\n');p.post=`${p.book||p.title} — ${p.cta}`;invalidate();break
 case 'build':{let lines=p.script.split('\n').filter(t=>t.trim());if(!lines.length||lines.length>12)return toast('Use 1–12 nonempty lines.')
 if(p.shots.some(x=>x.ok||x.take)&&!confirm('Replace the current storyboard and approvals?'))return
 p.shots=lines.map((t,j)=>({dir:['Establish the setting','Show the detail','Reveal the result'][j]||'Cutaway',t,sec:"5",take:0,ok:false,asset:p.i}));p.index=0;invalidate();advance(3);break}
 case 'shot':p.index=i;break
 case 'check':p.shots[i].ok=!p.shots[i].ok;invalidate();break
 case 'approveShot':s.ok=!s.ok;invalidate();break
 case 'take':s.take++;s.ok=false;invalidate();break
 case 'replace':return popup('Choose sample footage',`<div class="cols block">${assets.map((n,j)=>card('pick:'+j,n,'Replace shot '+(p.index+1),j,'Select')).join('')}</div>`)
 case 'pick':s.asset=i;s.source='Manual import';s.ok=false;invalidate();d.close();break
 case 'left':case 'right':{let j=p.index+(k==='left'?-1:1);if(!p.shots[j])return toast('Already at the edge');p.shots.splice(p.index,1);p.shots.splice(j,0,s);p.index=j;invalidate();break}
 case 'add':if(p.shots.length>=12)return toast('12-shot preview limit');p.index=p.shots.push({...s,t:'New shot',ok:false})-1;invalidate();break
 case 'remove':if(p.shots.length===1)return toast('Keep one shot');p.shots.splice(p.index,1);p.index=0;invalidate();break
 case 'mix':p.mix=`Simulated mix · ${p.voice} / ${p.music} / ${p.fx||'Natural ambience'}`;break
 case 'revise':invalidate();p.shots.forEach(x=>x.ok=false);advance(4);toast('Reopened shots for changes');break
 case 'approve':if(!p.shots.every(x=>x.ok)||!p.qa)return toast('Approve all shots and check the final review box.');if(p.type==='Book trailer'&&!p.rights)return toast('Confirm sample rights in Brief first.');p.approved=true;advance(8);break
 case 'render':if(!p.approved)return toast('Review the cut first.');D.queue.unshift({title:p.title,i:p.i,format:p.format||'Landscape + portrait',snapshot:structuredClone(p)});return go('jobs')
 case 'play':previewIndex=0;playing=true;return preview()
 case 'pause':playing=!playing;return preview()
 case 'prev':case 'next':previewIndex=(previewIndex+(k==='prev'?-1:1)+p.shots.length)%p.shots.length;return preview()
 case 'lib':D.lib=i;break
 case 'additem':return popup('Create a sample entry',`<label>Fictional name<input id="entry" maxlength="50"></label>${btn('entry','Add to library','hot')}`)
 case 'entry':if(!$('#entry').value.trim())return; (D.lib?D.brands:D.assets).push($('#entry').value.trim());d.close();break
 case 'apply':if(D.lib===5)return start(i)
 if(D.lib===6){D.worker=[2,1,3,8,7][i];p.skill=['Hook writing','Story structure','Shot planning','Brand review','Caption QA'][i];D.workers[D.worker]??={};D.workers[D.worker].instructions??=p.skill;return go('workers')}
 if(D.lib===0){s.asset=i%6;s.ok=false;s.source='Manual import'}
 if(D.lib===1)p.brand=D.brands[i]
 if(D.lib===2)p.actor=['Mira','Jon','Sol'][i]
 if(D.lib===3)p.place=['Mountain lodge','Harbor','City','Lakeside'][i]
 if(D.lib===4)p.voice=['Avery','Lena','Sol'][i]
 if([2,3].includes(D.lib))p.mode='Expert'
 invalidate();return edit(D.id,[4,0,4,4,5][D.lib])
 case 'batch':D.batch={project:D.id,personal:p.personal||'Overlay',format:p.format||'Landscape + portrait',names:Array.from({length:clamp(D.count)},(_,j)=>D.brands[j]||'Sample client '+(j+1)),ok:{}};break
 case 'variant':return popup('Customer edition',screen(0).replace(`<b>${esc(p.brand)}</b>`,`<b>${esc(D.batch.names[i])}</b>`)+`<p>${esc(D.batch.personal)} · Illustrative brand change</p>${btn('variantOk:'+i,'Approve edition','hot')}`)
 case 'variantOk':D.batch.ok[i]=true;d.close();break
 case 'batchApprove':D.batch.names.forEach((_,j)=>D.batch.ok[j]=true);break
 case 'batchQueue':if(!D.batch.names.every((_,j)=>D.batch.ok[j]))return toast('Review the sample editions before queuing.');D.queue.unshift({title:p.title+' × '+D.batch.names.length,format:D.batch.format,i:p.i,snapshot:structuredClone(D.batch)});return go('jobs')
 case 'finish':q.done=true;break
 case 'fail':q.failed=true;break
 case 'retry':q.failed=false;break
 case 'send':q.sent=true;toast('Simulated delivery only. Nothing was sent.');break
 case 'receipt':return popup('Sample delivery',line(q.title,q.format+' · No external recipient'))
 case 'lead':D.lead=i;break
 case 'pitch':l.pitch=`Hi ${l.n} team, what if your next spot opened with ${['a shingle speaking in the wind','a sunrise from the deck','a line from your next book'][D.lead]}? We could test two openings with one closing invitation.`;break
 case 'pipeline':l.stage='Proposal drafted';return go('crm')
 case 'order':l.order=l.orderDraft||'Commercial';l.stage='In production';return go('orders')
 case 'produce':{const lead=D.leads[i];if(lead.project==null){let x=make(lead.order,i);x.brand=lead.n;x.title=lead.n+' • '+x.type;x.brief=lead.pitch||'Create an original campaign.';lead.project=D.projects.push(x)-1}return edit(lead.project)}
 case 'provider':D.provider=i;break
 case 'worker':D.worker=i;break
 case 'test':D.config[D.provider].result='Simulation only · '+(D.provider<2?'Local source available':'Live connection and usage rights still require verification.');break
 case 'workerTest':D.workers[D.worker].result='Sample task prepared • '+(D.workers[D.worker].policy||'Manual review');break
 case 'useProvider':p.mode='Expert';p.provider=providers[D.provider];return edit(D.id,4)
 case 'hold':D.flow[i].hold=!D.flow[i].hold;resetRuns();break
 case 'up':case 'down':{let j=i+(k==='up'?-1:1);if(!D.flow[j])return toast('Already at the edge');D.flow.splice(j,0,D.flow.splice(i,1)[0]);resetRuns();break}
 case 'deleteStep':if(D.flow.length===1)return toast('Keep one step');D.flow.splice(i,1);resetRuns();break
 case 'addStep':D.flow.push({n:D.task||jobs[0],hold:true});resetRuns();break
 case 'resetflow':D.flow=initial().flow;resetRuns();break
 case 'auto':p.mode='Automated';p.step=0;p.run='';return edit()
 case 'run':{let idx=D.flow.findIndex((x,j)=>x.hold&&j>=p.step)
 if(idx<0){p.step=0;p.run='Simulation finished. Review the cut manually before export.';advance(7)}
 else{p.step=idx+1;let task=D.flow[idx].n;p.run='Paused for approval · '+task;advance(({'Creative direction':1,Script:2,Storyboard:3,'Visual production':4,Audio:5,Editing:6})[task]||7)}break}
 case 'calc':D.count=clamp(D.count);break
 }
 render()
}
document.onclick=e=>{
 const a=e.target.closest('[data-a]'),anchor=e.target.closest('a')
 if(e.target.closest('aside')||!e.target.closest('aside')&&document.body.classList.contains('menuOpen'))document.body.classList.remove('menuOpen')
 if(anchor&&anchor.hash===location.hash)scrollTo(0,0)
 if(!a)return
 const [k,v]=a.dataset.a.split(':');action(k,Number(v))
}
$('dialog').oncancel=stop
onhashchange=()=>{stop();$('dialog').close();document.body.classList.remove('menuOpen');render();scrollTo(0,0)}
render()

