
'use strict'
const $=s=>document.querySelector(s),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const menus={
 'Workspace':['home|⌂|Command Centre','team|◇|Decisions','engine|◉|Production engine','projects|▦|Projects','tour|?|Walkthroughs'],
 'Revenue studios':['agency|◈|Agency Studio','drama|◐|MicroDrama Studio','kdp|▥|KDP Studio','buyer|↳|Buyer rehearsal','pack|▤|Video Pack Studio'],
 'Creative':['lab|✧|Creative Lab','create|＋|Create video','tools|✣|Production tools'],
 'Production':['edit|▷|Production editor','library|▤|Library','review|✓|Review centre','jobs|≋|Render queue','delivery|↗|Delivery'],
 'Agency':['clients|◎|Client finder','crm|◫|Client pipeline','orders|▧|Orders & briefs','insights|↗|Profitability'],
 'Control room':['flow|⌘|Workflow designer','workers|◈|BotKindAI','providers|◉|Providers','settings|⚙|Administration','plan|☷|Roadmap']}
const nav=Object.values(menus).flat().map(l=>l.split('|'))
const types=['Commercial','Video pack','Book trailer','MicroDrama','Guided lesson','Presenter','UGC ad','Jingle','Product demo','Animation','Doodle','AI influencer','Ambient loop','Social short','Affiliate','VSL','Documentary','Freeform']
const stages=['Brief','Concept','Script','Storyboard','Scenes','Audio','Edit','Review','Export']
const tabs=['Assets','Brands','Characters','Locations','Voices','Templates','Skills']
const providers=['Manual import','Motion studies','Direct API','VideoExpress','Artistly','CloneVoice','TalkingPhotos','Videosly','Synthesys','ElevenLabs','ClickSites']
const jobs=['Research','Creative direction','Script','Storyboard','Visual production','Audio','Editing','Quality review','Brand checks','Delivery','Client finder','Campaigns','Support','Profitability','Operations']
const picks=['Approved','Partial','Next','Future'],dots=['#6dd5a6','#f4c15e','#74aefb','#a3a7b7']
picks[0]='Verified'
const status={agency:2,drama:2,kdp:2,tools:1,home:1,create:1,projects:0,lab:2,edit:1,pack:1,library:1,review:1,jobs:1,delivery:1,clients:3,crm:3,orders:3,insights:3,flow:3,workers:3,providers:2,settings:1}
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
const storage=new URLSearchParams(location.search).has('practice')?sessionStorage:localStorage
let D
try{D=JSON.parse(storage.getItem('mcePreview3'))}catch{}
D=D||initial()
let p,route,sub,timer,previewTimer,previewIndex=0,playing=false
function save(){try{storage.setItem('mcePreview3',JSON.stringify(D))}catch{toast('Browser storage unavailable. Changes last for this visit.')}}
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
 return `<div class="row"><h2>Shot ${p.index+1}</h2>${tag(s.ok?'Approved':'Take '+(s.take+1),s.ok?'mint':'')}</div>`+sf('dir','Shot direction','area')+sf('voiceLine','Spoken line')+sf('sound','Audio intention',['Dialogue','Ambient sound','Intentional silence'])+sf('t','Caption')+(p.sponsored?sf('placement','Sponsor placement / disclosure'):'')+routeInfo()+sf('sec','Seconds',Array.from({length:15},(_,i)=>String(i+1)))+
 (p.stage===4?btn('eOpen:4','Change shot provider','sel')+`<div class="row">${btn('replace','Replace asset')}${btn('take','Try another take')}</div>`:'')+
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
 case 7:return (p.plan?note('Estimate at planning',cash(p.plan.cost)+' · '+p.plan.minutes+' min · '+p.plan.tool):'')+timedShots()+pf('review','Revision notes','area')+pf('qa','Brand, rights, sound and CTA reviewed ','check')+`<div class="actions">${btn('revise','Request changes')}${btn('approve',p.approved?'Approved ✓':'Approve cut','hot')}</div>`
 case 8:return pf('format','MP4 output',['Landscape + portrait','Landscape','Portrait','Square'])+pf('res','Resolution',['720p','1080p'])+pf('copy','Delivery note','area')+`<p>${p.approved?'Cut approved.':'Approval required before export.'}</p>`+(p.approved?btn('render','Queue simulated render →','hot'):btn('stage:7','Review cut →','hot'))+' '+btn('manifest','Download sample plan')+(p.type==='Book trailer'?`<hr><h3>Campaign kit</h3>${pf('post','Posting copy','area')}<p>Day 1 • Cover reveal<br>Day 3 • Sample excerpt<br>Day 7 • Reader invitation</p>`:'')
 }}
function editor(){
 let z=p.stage
 return head(p.title,p.type+'   /   '+p.brand,btn('eOpen:0','Production engine','sel')+btn('duplicate','Duplicate')+btn('snapshot','Save version'))+
 `<div class="row">${tabsHTML(modes,modes.indexOf(p.mode),'mode')}${btn('history','Version history','sp small plain')}</div>`+
 `<div class="tabs">${stages.map((t,i)=>btn('stage:'+i,`${i+1} ${t} ${badge([1,2,1,1,1,2,1,1,1][i])}`,i===z?'sel':'plain')).join('')}</div>`+
 (p.mode==='Automated'?`<article><div class="row"><div><h2>BotKindAI production run</h2><p>${esc(p.run||'Review the workflow and its approval stops before starting.')}</p></div>${link('flow','Edit workflow','sp')}${btn('run',p.step?'Approve & continue':'Start simulation','hot')}</div>${progress(p.step,D.flow.length)}</article><br>`:'')+
 `<div class="cols"><div><article><div class="row">${tag('Illustrative preview','orange')}<small>${duration()}s · ${p.ratio}</small>${btn('play','▷ Play','small sp')}</div>${screen()}${strip()}<p>Choose a shot to inspect it. Playback uses silent illustrations.</p>${p.type==='Video pack'?link('pack','Open batch studio →'):''}</article>
 ${p.mode==='Expert'?`<article><h2>Production controls</h2>${btn('eOpen:0',esc(route22(setup22(p).video))+' →','sel')}${pf('prompt','Model instructions','area')}${pf('actor','Character lock',['Mira','Jon','Sol','None'])}${pf('place','Location',['Lakeside','City','Mountain lodge','Harbor'])}${pf('seed','Seed')}${link('providers','Provider settings')}</article>`:''}</div>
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
 return head(worker?'BotKindAI workers':'Provider centre',worker?'Set the responsibilities and limits of each worker.':'Interface preview only. No credentials are accepted or connections made.')+`<div class="cols"><article>${items.map((t,i)=>line(t,worker?(obj[i]?.policy||'Manual review'):desc[i],btn((worker?'worker:':'provider:')+i,n===i?'Selected':'Configure',n===i?'sel small':'small'))).join('')}</article><article><h2>${a} ${badge(worker?3:n<2?0:2)}</h2>${worker?f('policy','Review policy',['Manual review','Pause on exceptions','Always pause'])+f('source','Preferred tool',providers)+f('instructions','Instructions','area')+f('limit','Sample job limit','number')+btn('workerTest','Simulate task','hot')+' '+link('flow','Workflow designer'): `<p>${desc[n]}</p>${tag(n<2?'Available in private build':'Connection unverified','orange')}${f('path','Route',['Manual','Direct BYOK','MCP','External editor'])}${f('model','Model preference',['Quality first','Fast draft','Balanced'])}${f('limit','Illustrative spend ceiling','number')}${f('enabled','Include in simulated routing ','check')}${btn('test','Preview capability check','hot')} ${btn('useProvider','Use in engine')}`}<p>${esc(o.result)}</p></article></div>`
}
function business(){
 const l=D.leads[D.lead]
 if(route==='insights'){
 const count=clamp(D.count),rev=count*D.price,profit=rev-count*D.cost,hours=count*D.hours
 return head('Profitability','Illustrative monthly economics in USD. Change the assumptions to compare scenarios.')+`<div class="cols"><article>${['count','price','cost','hours'].map((k,i)=>field('D.'+k,['Customers (1–100)','Revenue per customer','Variable cost per customer','Human hours per customer'][i],D[k],'number')).join('')}${btn('calc','Recalculate','hot')}</article><article><small>Monthly contribution</small><h1>$${profit.toLocaleString()}</h1>${line('Revenue','$'+rev.toLocaleString())}${line('Human oversight',hours+' h / month')}${line('Contribution per hour',hours?'$'+(profit/hours).toFixed(2):'Enter hours')}${line('Variable costs','$'+(count*D.cost).toLocaleString())}<p>Before fixed overhead and taxes. All values are fictional.</p></article></div>`
 }
 if(route==='orders')return head('Orders & briefs','Sample orders stay in this browser.',link('crm','Pipeline'))+`<article>${D.leads.map((x,i)=>x.order?line(x.n,x.order+' · '+x.stage,btn('produce:'+i,'Open production','hot')):'').join('')||'<p>Create a sample order from the pipeline.</p>'}</article>`
 return head(route==='clients'?'Client finder':'Client pipeline','Fictional US businesses. No live searches or outreach.',route==='clients'?link('crm','Pipeline →'):link('orders','View orders →'))+`<div class="cols"><article>${field('D.filter','Filter sample businesses',D.filter||'All',['All','Roofing','Tourism','Publishing'])}${D.leads.map((x,i)=>D.filter&&D.filter!=='All'&&D.filter!==x.industry?'':line(x.n,x.industry+' · '+x.stage,btn('lead:'+i,D.lead===i?'Selected':'Open',D.lead===i?'sel':'small'),thumb(i))).join('')}</article><article><h2>${l.n}</h2><p>${['Open on a visible roof detail before introducing the service.','Show the first few minutes aboard, then invite a reservation.','Lead with a question from the story and end on the cover.'][D.lead]}</p>${field('lead.pitch','Creative proposal',l.pitch,'area')}${btn('pitch','Draft sample pitch')}${route==='clients'?' '+btn('pipeline','Add to pipeline →','hot')+' '+btn('v2lead','Brief in Agency Studio'):field('lead.stage','Status',l.stage,['Prospect','Qualified','Proposal drafted','In production','Delivered'])+field('lead.notes','Follow-up notes',l.notes,'area')+field('lead.orderDraft','Order type',l.orderDraft,['Commercial','Video pack','Book trailer'])+btn('order','Create sample order','hot')}</article></div>`
}
function page(){
 switch(route){
 case 'engine':return panel22()
 case 'team':return teamPanel22()
 case 'home':return commandCentre()
 case 'buyer':return customer()
 case 'agency':case 'drama':case 'kdp':return studioV2()
 case 'plan':return planV2()
 case 'tools':return toolsV2()
 case 'create':return create()
 case 'edit':return editor()
 case 'projects':return head('Projects','Saved in this browser only.',link('create','＋ New project','hot'))+projectCards(D.projects.map((_,i)=>i).reverse())
 case 'lab':return head('Creative Lab','Try creative directions before committing to a cut.')+`<div class="cols"><article>${pf('brief','Working idea','area')}${pf('audience','Audience')}${pf('style','Tone',['Cinematic','Playful','Direct response'])}${btn('ideas','Explore three angles','hot')}</article><article>${D.ideas?['Question','Close-up','Invitation'].map((t,i)=>line(t,D.ideas[i],btn('idea:'+i,'Use hook'))).join(''):'<h2>Concept studies</h2><p>Explore three example openings for your active project.</p>'+screen()}</article></div>`
 case 'pack':return pack()
 case 'library':return library()
 case 'flow':return flow()
 case 'workers':case 'providers':return jump22()+manager()
 case 'clients':case 'crm':case 'orders':case 'insights':return business()
 case 'review':return head('Review centre','Open a cut to check its shots, request revisions or approve delivery.')+`<article><h2>Awaiting approval</h2>${reviewList()}</article><article><h2>Approved</h2>${D.projects.map((x,j)=>x.approved?line(x.title,'Ready to export',btn('export:'+j,'Export →')):'').join('')||'<p>No approved cuts yet.</p>'}</article>`
 case 'jobs':case 'delivery':return queueView()
 case 'settings':return head('Administration','Superuser preview • sample preferences only.')+`<div class="cols"><article><h2>Workspace</h2>${field('settings.name','Display name',D.settings.name||'Studio operator')}${field('settings.role','Default collaborator role',D.settings.role,['Reviewer','Editor','Operator'])}${field('settings.limit','Monthly budget warning (sample USD)',D.settings.limit,'number')}${field('settings.qa','Ask for final review ','check')}${link('providers','Provider settings')} ${link('workers','Workers')}</article><article><h2>Prototype controls</h2><p>All sample changes stay in your browser. This public preview cannot accept client files or keys. It has no connection to production.</p>${btn('status','Toggle development status')}${line('Walkthrough feedback',Object.keys(D.notes).length+' screens annotated',btn('notes','Open'))}<div class="actions">${btn('download','Download feedback')}${btn('reset','Reset demo')}</div></article></div>`
 case 'tour':return jump22()+head('Three commercial walkthroughs','Start in a studio and follow the numbered steps.')+missionCards()+section('Individual workflow exercises')+head('Superuser walkthroughs','Choose a scenario to create a working sample. Use Feedback to flag changes before implementation.')+`<div class="tiles">${journeys.map(([t,d,h],i)=>btn('journey:'+i,`<div class="cover">${art(i)}${tag('0'+(i+1))}</div><section><h3>${t}</h3><p>${d}</p><small>${h}</small><div class="actions"><span class="tag orange">Start walkthrough →</span></div></section>`,'card')).join('')}</div>`
 }}
function render(){
 initV2();upgrade()
 route=location.hash.slice(1)||'home';if(!nav.some(x=>x[0]===route))route='home'
 if(keys.includes(route))D.tour=-1
 p=D.projects[D.id];p.genre??=(options[p.type]||['Cinematic'])[0];p.script??=p.lines.join('\n');p.shots.forEach(x=>{x.sec=String(x.sec);x.source??='Motion studies';x.sound??=x.t?'Dialogue':'Ambient sound';x.voiceLine??=x.t})
 $('aside').innerHTML=`<div class="brand"><i></i><div>MCE <span>Studio</span> <small>v2.2</small></div></div>${Object.entries(menus).map(([title,items])=>`<h4>${title}</h4>`+items.map(v=>{const [k,icon,n]=v.split('|');return link(k,`<b>${icon}</b>${n}`,k===route?'sel':'')}).join('')).join('')}<hr>${btn('notes','✎ Feedback','plain')}`
 $('header').innerHTML=`${btn('menu','☰','mobile')}<span class="tag orange">PROTOTYPE</span><span class="wide muted">Superuser &nbsp; / &nbsp; ${esc(nav.find(x=>x[0]===route)[2])}</span><div class="sp"></div>${link('tour','Walkthroughs','plain')}${btn('status','Status '+(D.show?'on':'off'),D.show?'sel':'')}${btn('notes','Feedback','wide plain')}<span class="avatar">S</span>`
 $('main').innerHTML=(D.show?`<div class="row head">${picks.map((_,i)=>badge(i)).join('')}<small>Private build status · All actions here are simulated.</small></div>`:'')+(D.tour>=0&&route!=='tour'?`<article class="row head"><div><b>${journeys[D.tour][0]} walkthrough</b><p>${journeys[D.tour][2]}</p></div>${btn('endtour','End tour','small sp')}</article>`:'')+backV2()+page()+`<div class="foot">MCE Studio · Interactive design preview · Fictional data only · No live generation, sending or billing. Changes stay on this device.</div>`
 document.title='MCE Studio · '+nav.find(x=>x[0]===route)[2];save()
}
const clamp=n=>Math.min(100,Math.max(1,Math.round(+n||1)))
function go(r){if(r===route){render();window.scrollTo(0,0)}else location.hash=r;save()}
function update(e){
 const t=e.target;if(!t.dataset.k)return
 let [scope,k]=t.dataset.k.split('.'),o={p,D,customer:D.customer,m:D.v2[route],s:p.shots[p.index],workers:D.workers[D.worker],config:D.config[D.provider],settings:D.settings,lead:D.leads[D.lead]}[scope]
 o[k]=t.type==='checkbox'?t.checked:t.type==='number'?Math.max(0,Math.min(+t.value||0,1000000)):t.value
 if(scope==='customer'&&k==='genre'){o.genre=formats.indexOf(t.value);o.rights=false}
 if(scope==='D'&&['fastType','fastBrief','fastBrand'].includes(k)){D.recommended=null;D.fastRights=false}
 if(scope==='p'&&k==='provider')p.shots.forEach(v=>{if(!v.override){v.source=t.value;v.ok=false}})
 if(scope==='s'&&k==='source')o.override=true
 if((scope==='p'||scope==='s')&&p.batchKey&&!['format','res','copy','post'].includes(k)){
 let parent=keys.find(n=>D.v2[n].project===D.id)
 if(parent&&currentJob(D.v2[parent])){let m=D.v2[parent];m.batchKey=p.batchKey=parent+'-'+Date.now();m.done=m.done.filter(j=>j<3);delete m.buyer;delete m.saved}
 }
 if(scope==='m'){changeV2(k);save();return}
 if(scope==='p'||scope==='s')delete p.team22; if(scope==='s')o.ok=false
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
const noteKey=()=>D.v2[route]?.stage!=null?route+' / '+paths[route].steps[D.v2[route].stage]:route==='edit'?'Studio / '+stages[p.stage]:route


function action(k,i){
 if(/^e[A-Z]/.test(k))return do22(k,i)
 if(k.startsWith('x'))return directorAction(k,i)
 if(k.startsWith('v2'))return actV2(k,i)
 const s=p.shots[p.index],d=$('dialog'),l=D.leads[D.lead],q=D.queue[i]
 const invalidate=()=>{delete p.team22;p.approved=false;p.qa=false;let parent=keys.find(n=>D.v2[n].project===D.id)
 if(parent&&currentJob(D.v2[parent])){let m=D.v2[parent];m.batchKey=p.batchKey=parent+'-'+Date.now();m.done=m.done.filter(j=>j<3);delete m.buyer;delete m.saved}}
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
 case 'duplicate':{let x=structuredClone(p);delete x.batchKey;delete x.team22;x.title+=' • Copy';x.approved=false;x.qa=false;x.step=0;x.run='';D.id=D.projects.push(x)-1;toast('Editing a separate copy');break}
 case 'snapshot':D.history.unshift({id:D.id,time:new Date().toLocaleString(),data:structuredClone(p)});toast('Snapshot saved locally');break
 case 'history':return popup('Saved versions',D.history.map((x,j)=>x.id===D.id?line(x.data.title,x.time,btn('restore:'+j,'Open as copy')):'').join('')||'<p>Use Save version to keep a snapshot. Changes also save automatically.</p>')
 case 'restore':D.id=D.projects.push(structuredClone(D.history[i].data))-1;delete D.projects[D.id].batchKey;d.close();break
 case 'mode':p.mode=modes[i];break
 case 'stage':advance(i);break
 case 'concept':p.style=['Cinematic','Playful','Direct response'][i];p.hook=[p.lines[0],'What if the scenery could talk?',p.lines[2]][i];invalidate();break
 case 'ideas':D.ideas=[`What would ${p.audience||'your audience'} notice first?`,p.lines[0],`A closer look at ${p.brand}.`];break
 case 'idea':p.hook=D.ideas[i];invalidate();return edit(D.id,1)
 case 'draft':p.script=[p.hook||p.lines[0],p.blurb||p.goal||p.lines[1],p.cliff||p.cta].join('\n');p.post=`${p.book||p.title} — ${p.cta}`;invalidate();break
 case 'build':{let lines=p.script.split('\n').filter(t=>t.trim());if(!lines.length||lines.length>12)return toast('Use 1–12 nonempty lines.')
 if(p.shots.some(x=>x.ok||x.take)&&!confirm('Replace the current storyboard and approvals?'))return
 p.shots=lines.map((t,j)=>({dir:['Establish the setting','Show the detail','Reveal the result'][j]||'Cutaway',t,voiceLine:t,sound:'Dialogue',source:p.provider,sec:"5",take:0,ok:false,asset:p.i}));p.intended=null;p.index=0;invalidate();advance(3);break}
 case 'shot':p.index=i;break
 case 'check':p.shots[i].ok=!p.shots[i].ok;invalidate();break
 case 'approveShot':s.ok=!s.ok;invalidate();break
 case 'take':s.take++;s.ok=false;invalidate();break
 case 'replace':return popup('Choose sample footage',`<div class="cols block">${assets.map((n,j)=>card('pick:'+j,n,'Replace shot '+(p.index+1),j,'Select')).join('')}</div>`)
 case 'pick':s.asset=i;s.engine=spec22(p,'video','Manual import');s.source='Manual import';s.override=true;s.ok=false;invalidate();d.close();break
 case 'left':case 'right':{let j=p.index+(k==='left'?-1:1);if(!p.shots[j])return toast('Already at the edge');p.shots.splice(p.index,1);p.shots.splice(j,0,s);p.index=j;invalidate();break}
 case 'add':if(p.shots.length>=12)return toast('12-shot preview limit');p.index=p.shots.push({...s,t:'New shot',ok:false})-1;invalidate();break
 case 'remove':if(p.shots.length===1)return toast('Keep one shot');p.shots.splice(p.index,1);p.index=0;invalidate();break
 case 'mix':p.mix=`Simulated mix · ${p.voice} / ${p.music} / ${p.fx||'Natural ambience'}`;break
 case 'revise':invalidate();p.shots.forEach(x=>x.ok=false);advance(4);toast('Reopened shots for changes');break
 case 'approve':if(validateCut(p))return toast(validateCut(p));if(!p.shots.every(x=>x.ok)||!p.qa)return toast('Approve all shots and check the final review box.');if(p.type==='Book trailer'&&!p.rights)return toast('Confirm sample rights in Brief first.');p.approved=true;advance(8);break
 case 'render':if(p.type==='Book trailer'&&(p.format||dual)!==dual)return toast('Starter requires landscape and portrait together.');if(validateCut(p))return toast(validateCut(p));if(!p.approved||!p.qa)return toast('Review the cut first.');if(p.batchKey&&D.queue.some(q=>q.snapshot?.batchKey===p.batchKey&&q.format===(p.format||dual)&&JSON.stringify(q.snapshot)===JSON.stringify(p)))return go('jobs');D.queue.unshift({title:p.title,i:p.i,format:p.format||'Landscape + portrait',snapshot:structuredClone(p)});return go('jobs')
 case 'play':previewIndex=0;playing=true;return preview()
 case 'pause':playing=!playing;return preview()
 case 'prev':case 'next':previewIndex=(previewIndex+(k==='prev'?-1:1)+p.shots.length)%p.shots.length;return preview()
 case 'lib':D.lib=i;break
 case 'additem':return popup('Create a sample entry',`<label>Fictional name<input id="entry" maxlength="50"></label>${btn('entry','Add to library','hot')}`)
 case 'entry':if(!$('#entry').value.trim())return; (D.lib?D.brands:D.assets).push($('#entry').value.trim());d.close();break
 case 'apply':if(D.lib===5)return start(i)
 if(D.lib===6){D.worker=[2,1,3,8,7][i];p.skill=['Hook writing','Story structure','Shot planning','Brand review','Caption QA'][i];D.workers[D.worker]??={};D.workers[D.worker].instructions??=p.skill;return go('workers')}
 if(D.lib===0){s.asset=i%6;s.ok=false;s.source='Manual import';s.override=true}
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
 case 'send':if(stageName(q)!=='Ready')return toast('This output is not eligible for delivery.');q.sent=true;toast('Simulated delivery only. Nothing was sent.');break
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
 case 'useProvider':{
 const t=providers[D.provider],task=t==='Artistly'?'image':t==='Videosly'?'publish':['CloneVoice','ElevenLabs'].includes(t)?'audio':'video'
 const r=spec22(p,task,t)
 if(r.tool!==t&&!(t==='VideoExpress'&&r.tool==='VideoExpress 3.5'))return toast('Unavailable for this project or task')
 if(D.config[D.provider]?.path==='Manual'&&r.via==='MCP')r.via='Manual';setup22(p)[task]=r;sync22(task);D.task22=task;return go('engine')}
 case 'hold':D.flow[i].hold=!D.flow[i].hold;resetRuns();break
 case 'up':case 'down':{let j=i+(k==='up'?-1:1);if(!D.flow[j])return toast('Already at the edge');D.flow.splice(j,0,D.flow.splice(i,1)[0]);resetRuns();break}
 case 'deleteStep':if(D.flow.length===1)return toast('Keep one step');D.flow.splice(i,1);resetRuns();break
 case 'addStep':D.flow.push({n:D.task||jobs[0],hold:true});resetRuns();break
 case 'resetflow':D.flow=initial().flow;resetRuns();break
 case 'auto':p.mode='Automated';p.step=0;p.run='';return edit()
 case 'run':{let idx=D.flow.findIndex((x,j)=>x.hold&&j>=p.step)
 if(idx<0){p.step=0;p.run='Simulation finished. Review the cut manually before export.';advance(7)}
 else{p.step=idx+1;let task=D.flow[idx].n;p.run='Paused for approval · '+task;advance(({'Creative direction':1,Script:2,Storyboard:3,'Visual production':4,Audio:5,Editing:6})[task]||7)}break}
 case 'calc':if(route==='insights')D.count=clamp(D.count);break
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


const paths={
 agency:{title:'Agency Studio',tag:'01  /  Agency cash flow',i:0,desc:'Take a prospect from an ad review to a creative pitch, a finished spot and a monthly offer.',steps:['Client intelligence','Creative concepts','Proposal & budget','Produce the spot','Delivery & renewal'],defaults:{client:'Blue Cedar Roofing',url:'bluecedar.example',goal:'Inspection bookings',ad:'Current spot opens on a company logo and lists services.',style:'Humorous',offer:'Book a roof inspection',price:1200,cost:175,hours:4,monthly:1800,editions:4,plan:'Creative refresh',angle:0}},
 drama:{title:'MicroDrama Studio',tag:'02  /  Agency series',i:2,desc:'Develop a branded series, lock the cast and setting, then pitch a repeatable episode package.',steps:['Series & sponsor','Cast & continuity','Episode planner','Direct the pilot','Season delivery'],defaults:{series:'The Last Crossing',model:'Client commission',sponsor:'Harbor & Co.',placement:'A ferry ticket reveals a clue.',premise:'A dockworker receives a ticket dated tomorrow.',cast:'Mira · night dispatcher',actor:'Mira',support:'Jon · ferry captain',voice:'Lena',look:'Ochre raincoat, silver watch',place:'Harbor',prop:'Blue ferry ticket',ep:0,season:3,fee:3600,cost:380,hours:6,seconds:'60',camera:'Slow push toward the ticket',genre:'Mystery',audience:'Short-form mystery fans',episodes:[['The ticket','The last ferry left an hour ago.','Mira, who issued this ticket?','The date is tomorrow.'],['The passenger','The ferry returns empty.','Look at the name on the manifest.','Mira sees her own name.'],['The crossing','The horn sounds twice.','That signal means someone is waiting.','A second Mira waves from the dock.']]}},
 kdp:{title:'KDP Studio',tag:'03  /  Book campaigns',i:1,desc:'Build a book promotion in two formats and rehearse the WarriorPlus buyer journey.',steps:['Book library','Reader & angle','Trailer design','Create campaign','Buyer rehearsal'],defaults:{genre:'Fiction',book:'Lock Nine',author:'A. Vale',blurb:'A lock keeper discovers a key frozen inside a canal.',audience:'Readers of locked-room mysteries',cover:'Midnight edition',format:'Cinematic trailer',cta:'Read a sample',angle:0,sku:'Starter',entry:'New buyer',provider:'Customer API · sample',terms:false}}
}
const keys=Object.keys(paths)
const formats=['Fiction','Nonfiction','Children','Puzzle / activity']
const books=[['Lock Nine','A lock keeper discovers a key frozen inside a canal.','Readers of locked-room mysteries','Who left a key inside the ice?','Cinematic trailer'],['A Smaller Desk','A practical guide to clearing a workspace in ten minutes.','Busy home workers','Which three things did you use today?','Practical demonstration'],['Pip and the Puddle','A little bird finds a second sky in a puddle.','Parents choosing read-aloud books','Where does the sky go when it rains?','Illustrated read-aloud'],['The Odd Square','A book of number patterns and visual puzzles.','Puzzle lovers','Which number breaks the pattern?','Puzzle challenge']]
const offers=['Starter','Creative bump','Pro + Client','Campaign Expansion','Recurring Revenue Kit','Author Client Finder','Launch Bundle','Ever Continuity','Next! Coach']
const privileges=['One campaign · two formats · commercial use','Additional hooks, styles and CTA ideas','Author workspaces, brand profiles and approvals','12 additional promotions across up to four books','Service menu, onboarding and monthly packages','Author research and prospect review','Starter and all four one-time upgrades','Monthly angles for saved books','Ongoing project guidance']
function initV2(){
 D.v2??=Object.fromEntries(keys.map(k=>[k,{...structuredClone(paths[k].defaults),stage:0,done:[],versions:[]}]))
}
function missionCards(){return `<div class="missions">${keys.map(k=>{
 const x=paths[k],m=D.v2[k]
 return `<div class="mission"><div class="cover">${art(x.i)}${tag(m.done.length+' / 5 steps')}</div><section><div class="eyebrow">${x.tag}</div><h2>${x.title} ${badge(2)}</h2><p>${x.desc}</p>${progress(m.done.length,5)}${link(k,(m.done.length?'Resume':'Start')+' · '+x.steps[m.stage]+' →',k==='agency'?'hot':'')}</section></div>`}).join('')}</div>`}
const cash=n=>Number(n).toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})
function commandCentre(){
 const a=D.v2.agency,b=D.v2.drama
 return head('Command Centre','Choose a business outcome or return to an active cut.',link('plan','Launch roadmap')+link('create','＋ New video','hot'))+jump22()+fastPanel()+missionCards()+
 `<div class="mast"><div><small>Monthly proposal · sample</small><strong>${cash(a.monthly)}</strong></div><div><small>Series proposal · sample</small><strong>${cash(b.model==='Original IP'?0:b.fee)}</strong></div><div><small>Awaiting review</small><strong>${D.projects.filter(x=>!x.approved).length}</strong></div><div><small>Pending renders</small><strong>${D.queue.filter(x=>!x.done).length}</strong></div>${link('insights','Model profitability →','small')}</div>
 <div class="split"><div><h2>Current project</h2><div class="hero block">${art(p.i)}<div><div class="eyebrow">${esc(p.type)}</div><h1>${esc(p.title)}</h1><p>${esc(p.brand)} · ${p.shots.length} shots · ${p.ratio}</p><div class="row">${link('edit','Resume '+stages[p.stage].toLowerCase()+' →','hot')}${btn('play','▷ Preview','plain')}</div></div></div></div><div class="review"><div class="row"><h2>Review queue</h2>${link('review','View all →','sp plain small')}</div>${reviewList(4)}</div></div>`+section('Recent projects',link('projects','View all →','plain small'))+projectCards(D.projects.map((_,i)=>i).reverse().slice(0,3))}
function toolsV2(){
 const items=['Creative brief','Concepts','Scriptwriting','Storyboard','Images & video','Voice, music & effects','Editing & captions','Quality review','Export & delivery']
 return head('Production tools','Open a tool on the active project • '+p.title,link('projects','Switch project'))+`<div class="tiles">${items.map((t,i)=>card('v2tool:'+i,t,guided[i],i,'Open tool')).join('')}</div>`+section('Other resources')+`<div class="row">${['library','lab','providers','flow','workers'].map(k=>link(k,nav.find(x=>x[0]===k)[2])).join('')}</div>`
}
const roadmapRows=[
 ['Now','Validate the three workflows','Walk through all three studios. Record launch essentials and friction using Feedback.','tour'],
 ['Shared production','From brief to approved cut','Creative direction, provider tests, voices, continuity, rights, editing, recovery and cost tracking.','tools'],
 ['First job','Supervised BotKindAI','Set the budget, approve the storyboard, resolve a timeout and review the master.','team'],
 ['Agency launch','Sell a creative test','One reviewed commercial, variants, a pitch and a recurring offer. Use manual fulfillment until demand is proven.','agency'],
 ['Agency launch','Pilot a sponsored series','One 60–90 second pilot, a second-episode continuity check, sponsor review and cost per episode.','drama'],
 ['Parallel launch','Buyer platform & KDP','Verify purchases and restoration, produce all four genres, test both exports and every sold upgrade.','kdp'],
 ['Repeatable service','Customer packs & renewals','Two brands × two formats. Verify personalization time and prevent brand leakage.','pack'],
 ['Expansion','Season production & new products','Extend proven workflows to original series, MicroDrama Studio, lessons and independent software families.','create'],
 ['Maturity','Expand unattended production','Worker permissions, retry limits, human approval, measured quality and profit per oversight hour.','workers']]
function planV2(){return head('Launch roadmap · v2.2','Visual sequence for review. Status labels describe the private application.')+`<article>${roadmapRows.map(([phase,t,d,k],i)=>line(t,phase+' · '+d,link(k,'Explore →','small'),`<span class="step">${i+1}</span>`)).join('')}</article>`}
function backV2(){
 if(!['edit','jobs','delivery','review'].includes(route))return ''
 const k=keys.find(k=>D.v2[k].project===D.id)
 return k?`<div class="row return">${link(k,'← '+paths[k].title,'small')}<span>Review the cut, queue an export and finish the simulation to unlock delivery.</span>${link('jobs','Queue','small sp')}</div>`:''
}
const note=(label,value)=>`<div class="note"><small>${esc(label)}</small>${esc(value)}</div>`
const f2=(m,k,t,options)=>field('m.'+k,t,m[k],options)
function angles(k,m){
 if(k==='agency'&&m.client!=='Blue Cedar Roofing'){
 const hook=m.client==='West Bay Charters'?['Your weekend starts on the water.','A gull reviews the captain.','Watch the dock disappear.','How far can one morning take you?','A minute on deck.']:['What happens on page two?','The bookmark has a secret.','Read the opening line.','One scene changes everything.','Meet your next read.']
 return hook.map(t=>[t,m.research||m.goal])
 }
 if(k==='agency')return [[`What happens after the storm?`,m.goal],['I’m hanging on by one nail here.','A loose shingle tells the story.'],['Start at the roof edge.','Show the inspection from the homeowner’s perspective.'],['Before the next gust…','Compare two details side by side.'],['One photo. One clear next step.','A roofer explains a single visible issue.']]
 const j=formats.indexOf(m.genre)
 return [[books[j][3],m.format],[`Inside ${m.book}`,m.blurb],[`Looking for your next ${['mystery','practical guide','read-aloud','puzzle'][j]}?`,'Open on the cover, then show one sample.']]
}
function choiceCards(k,m){return angles(k,m).map(([t,u],i)=>btn('v2angle:'+i,`<span class="step">${i+1}</span><span><strong>${esc(t)}</strong><small>${esc(u)}</small></span>`,m.angle===i?'choice sel':'choice')).join('')}
function economics(revenue,cost,hours){return note('Illustrative contribution • before overhead',cash(revenue-cost)+(hours>0?' · '+cash((revenue-cost)/hours)+' / human hour':' · enter human hours'))}
function agencyPanel(m){
 const f=(...args)=>f2(m,...args)
 switch(m.stage){
 case 0:return `<p>Choose a fictional account. Website and advertising data are simulated.</p>`+f('client','Account',['Blue Cedar Roofing','West Bay Charters','Maple Line Press'])+f('url','Sample website')+f('goal','Campaign objective')+f('ad','Existing ad observation','area')+btn('v2research','Analyze sample account')+(m.research?note('Opportunity',m.research):'')+`<div class="actions">${link('clients','Client finder')}${link('crm','Pipeline')}</div>`
 case 1:return f('style','Creative treatment',['Humorous','Luxury','UGC','Jingle','Product demo','Cinematic'])+choiceCards('agency',m)+f('offer','Call to action')+f('reference','Reference direction','area')
 case 2:return f('proposal','Editable proposal','area')+`<div class="cols">${f('price','Project fee • USD','number')}${f('cost','Variable cost • USD','number')}</div>`+f('hours','Human hours','number')+btn('calc','Recalculate','small')+economics(m.price,m.cost,m.hours)+f('signed','Simulate client approval ','check')
 case 4:return f('plan','Renewal offer',['Creative refresh','White-label fulfillment','Multi-location campaign','Branded MicroDrama'])+`<div class="cols">${f('monthly','Monthly fee • USD','number')}${f('editions','Monthly videos','number')}</div><div class="cols">${f('monthCost','Monthly variable costs','number')}${f('monthHours','Monthly human hours','number')}</div>`+btn('calc','Recalculate','small')+economics(m.monthly,m.monthCost||0,m.monthHours||0)+note('Monthly proposal',`${m.editions} videos · ${cash(m.monthly)} per month. ${cash(m.monthly*12)} annualized if retained.`)+btn('v2renew','Save simulated renewal')+`<div class="actions">${link('pack','Video packs')}${btn('xPitch','Pitch a series')}</div>`
 }}
function dramaPanel(m){
 const f=(...args)=>f2(m,...args)
 switch(m.stage){
 case 0:return f('series','Series title')+f('model','Business model',['Client commission','Sponsored series','Original IP'])+f('premise','Series bible • premise','area')+f('genre','Genre',['Mystery','Comedy','Drama','Romance'])+f('audience','Audience')+(m.model!=='Original IP'?f('sponsor','Fictional sponsor')+f('placement','Placement and disclosure plan','area'):note('Original series','No sponsor placement or guaranteed revenue.'))
 case 1:return f('cast','Lead character and role')+f('support','Supporting character')+f('voice','Voice reference',['Lena','Avery','Sol'])+f('look','Wardrobe and appearance')+f('place','Recurring location')+f('prop','Continuity prop')+btn('v2lock','Lock continuity references','hot')+(m.lock?note('Continuity',m.lock===lockString(m)?'References match the saved bible.':'References changed. Review and lock again.'):'')
 case 2:return tabsHTML(['Episode 1','Episode 2','Episode 3'],m.ep,'v2episode')+f('title','Episode title')+f('hook','Opening beat')+f('dialogue','Dialogue','area')+f('cliff','Cliffhanger')+f('camera','Camera direction')+f('seconds','Duration in seconds',['60','75','90'])+note('Continuity check',m.lock===lockString(m)?'Cast, voice, look, location and prop match.':'Return to Cast & continuity before producing.')+btn('v2season','View episode arc')+consistency(m)
 case 4:return btn('v2season','Review season plan')+(m.model!=='Original IP'?f('sponsorOK','Simulate sponsor sign-off ','check')+f('fee','Three-episode fee • USD','number'):'')+f('cost','Variable cost per episode','number')+f('hours','Human hours per episode','number')+btn('calc','Recalculate','small')+economics(m.model==='Original IP'?0:m.fee,3*m.cost,3*m.hours)+btn('v2renew','Save season plan')
 }}
function bookPanel(m){
 const f=(...args)=>f2(m,...args)
 switch(m.stage){
 case 0:return f('genre','Sample book • changing genre loads another example',formats)+bookArt(formats.indexOf(m.genre))+f('book','Title')+f('author','Author / imprint')+f('blurb','Book description','area')+f('cover','Cover reference',coverNames)+f('terms','Confirm rights for this simulation ','check')
 case 1:return f('audience','Target readers')+choiceCards('kdp',m)+f('cta','Closing action')
 case 2:return f('format','Video style',['Cinematic trailer','Practical demonstration','Illustrated read-aloud','Puzzle challenge','Animated cover','Author presenter','BookTok short'])+f('extract','Sample passage or visual reveal','area')+f('post','Posting copy','area')+note('One campaign • two exports','Day 1 · Cover reveal. Day 3 · Excerpt. Day 7 · Reader invitation. Landscape and vertical share one allowance.')
 case 4:return link('buyer','Open the full buyer journey →','hot')+f('entry','Account',['New buyer','Returning buyer','Restore purchase'])+f('sku','Selected entitlement',offers)+note('Sample product library',privileges[0]+(m.sku===offers[0]?'':' + '+privileges[offers.indexOf(m.sku)]))+f('provider','Credential simulation',['Customer API · sample','Missing credential'])+btn('v2verify','Simulate purchase verification')+' '+btn('v2refund','Simulate refund')+note('Access',m.access||'Awaiting verification')+(m.access?.startsWith('Active')?`<div class="row">${btn('v2buyer','Enter buyer workspace','hot')}${btn('v2kit','View campaign kit')}</div>`:'')
 }}


const lockString=m=>JSON.stringify([m.cast,m.support,m.look,m.voice,m.place,m.prop])
const episodeKeys=['title','hook','dialogue','cliff']
function setEpisode(m,i){m.ep=i;episodeKeys.forEach((key,j)=>m[key]=m.episodes[i][j])}
function currentJob(m){return D.queue.find(x=>x.snapshot?.batchKey&&x.snapshot.batchKey===m.batchKey&&x.done&&!/Draft only|Superseded|Prior revision/.test(stageName(x)))}
function producePanel(k,m){
 let x=D.projects[m.project],job=currentJob(m)
 return `<p>Build a tailored sample in the shared editor. Review the shots, approve the cut and finish the simulated render.</p>`+
 (k==='agency'?f2(m,'duration','Spot length',['15','30','60'])+note('Campaign variants','Use Duplicate in the editor to compare openings and formats.'):'')+
 f2(m,'route','Production route',['Direct BYOK','Ponna workflow','Commercial provider','Manual import'].filter(v=>k!=='kdp'||!['Ponna workflow','Commercial provider'].includes(v)))+
 f2(m,'quality','Model priority',['Best available quality','Fast draft','Low cost'])+estimateBox(m,k)+
 note('Starting preset • fine-tune in Production engine after building your cut',({'Direct BYOK':'Customer-selected model → narration → shared renderer','Ponna workflow':'Artistly → VideoExpress → Videosly (publishing)','Commercial provider':'Synthesys → ElevenLabs → shared renderer','Manual import':'Approved media → shared renderer'})[m.route||'Direct BYOK'])+
 (x?note('Current cut',x.title+' · '+(job?'Preview ready':x.approved?'Approved • queue the render':'In review')):'')+
 `<div class="actions">${btn('v2produce',x?'Resume editor →':'Build sample cut →','hot')}${x?btn('v2rebuild','Create fresh version')+link('jobs','Render queue'):''}</div>`+
 (job?note('Output ready',job.format):'')
}
function studioV2(){
 let k=route,m=D.v2[k],x=paths[k],z=m.stage
 if(k==='drama'&&m.title===undefined)setEpisode(m,0)
 if(k==='agency'&&z===2)m.proposal??=m.client+' · '+m.style+' spot. Open with “'+angles(k,m)[m.angle][0]+'” Close with “'+m.offer+'”. Deliver a landscape and portrait cut for review.'
 if(k==='kdp'&&z===2){m.post??=angles(k,m)[m.angle][0]+' '+m.book+' · '+m.cta;m.extract??=samplePages[formats.indexOf(m.genre)]}
 const title=m.client||m.series||m.book
 if(k==='agency'){m.monthCost??=m.cost*4;m.monthHours??=m.hours*4}
 if(k==='drama'&&m.sponsorOK===undefined)m.sponsorOK=false
 return head(x.title,x.desc,link('tools','Production tools')+(k==='kdp'?link('buyer','Start as buyer →','hot'):'')+(k==='drama'&&D.seriesArchive?.length?btn('xArchive','Series archive'):''))+
 (k==='drama'&&m.originAccount?note('Linked agency account',m.originAccount+' · '+m.placement+(m.referenceProject!=null?' · Reference cut: '+D.projects[m.referenceProject].title:'')):'')+
 tabsHTML(x.steps.map((t,i)=>(m.done.includes(i)?'✓ ':`${i+1} `)+t),z,'v2step')+
 `<div class="split path"><article><div class="eyebrow">${x.tag} · ${z+1} / 5</div><h2>${x.steps[z]}</h2>`+
 (z===4?deliveryStatus(m):'')+(z===3?producePanel(k,m):({agency:agencyPanel,drama:dramaPanel,kdp:bookPanel})[k](m))+
 `<hr><div class="row">${z?btn('v2step:'+(z-1),'← Back'):link('home','Command Centre')}${btn('v2next',z===4?'Finish rehearsal ✓':'Continue →','hot sp')}</div></article>
 <div><article><div class="cover briefArt">${art(x.i,z)}${tag('SAMPLE PROJECT')}</div><h2>${esc(title)}</h2><p>${esc(k==='agency'?m.goal:k==='drama'?m.model:m.genre)}</p>${progress(m.done.length,5)}<small>${m.done.length} of 5 decisions complete</small>
 ${x.steps.map((t,j)=>line(t,(['Define the outcome','Confirm direction','Prepare production','Approve and render','Complete rehearsal'])[j],btn('v2step:'+j,m.done.includes(j)?'✓':'→','small'),`<span class="step">${j+1}</span>`)).join('')}</article>
 <article><h3>Superuser review</h3><p>${k==='agency'?'Would you pay to produce this concept before pitching it?':k==='drama'?'Does the sponsor fit the story, and can episode two reuse the cast?':'Can a buyer finish a campaign without an internal account?'}</p>${btn('notes','Record feedback')} ${btn('v2plan','Download plan','plain small')}</article></div></div>`
}
function changeV2(key){
 const m=D.v2[route]
 m.done=m.done.filter(j=>j<m.stage)
 if(m.stage<=3){if(route==='drama')m.sponsorOK=false;delete m.project;delete m.batchKey;delete m.access;delete m.saved;delete m.buyer}
 if(m.stage===4){delete m.saved;delete m.buyer;if(key!=='provider')delete m.access}
 if(route==='agency'){
 if(key==='client'){let i=['Blue Cedar Roofing','West Bay Charters','Maple Line Press'].indexOf(m.client);m.url=['bluecedar.example','westbay.example','mapleline.example'][i];m.goal=['Inspection bookings','Weekend bookings','Book discovery'][i];m.offer=['Book a roof inspection','Reserve a charter','Read a sample'][i];m.ad='The spot opens on a logo.';m.angle=0}
 if(m.stage===0)delete m.research
 if(m.stage<2){delete m.proposal;m.signed=false}
 }
 if(route==='drama'&&episodeKeys.includes(key))m.episodes[m.ep][episodeKeys.indexOf(key)]=m[key]
 if(route==='kdp'){
 if(key==='genre'){const [book,blurb,audience,,format]=books[formats.indexOf(m.genre)];Object.assign(m,{book,blurb,audience,format,cover:coverNames[formats.indexOf(m.genre)],terms:false,angle:0})}
 if(m.stage<2){delete m.extract;delete m.post}
 }
}
function gate(k,m){
 let z=m.stage
 if(z===3&&k==='kdp'&&currentJob(m)&&currentJob(m).format!=='Landscape + portrait')return 'Export landscape and portrait together for Starter.'
 if(z===3&&!currentJob(m))return 'Finish a simulated render in the queue first.'
 if(z===4&&k!=='kdp'&&!currentJob(m)?.accepted)return 'Simulate delivery and acceptance in Delivery first.'
 if(z===4&&!m.saved&&k!=='kdp')return 'Save the renewal or season plan first.'
 if(k==='agency'&&z===0&&!m.research)return 'Analyze the sample account first.'
 if(k==='agency'&&z===2&&!m.signed)return 'Simulate client approval first.'
 if(k==='drama'&&[1,2].includes(z)&&m.lock!==lockString(m))return 'Lock your continuity references first.'
 if(k==='kdp'&&!m.terms)return 'Confirm sample rights in Book library.'
 if(k==='kdp'&&z===4&&!m.buyer)return 'Enter the verified sample buyer workspace first.'
}
function makeCut(k,m){
 const isD=k==='drama',isA=k==='agency',j=isA?0:isD?3:2,x=make(types[j],j)
 const a=isD?[]:angles(k,m)[m.angle]
 x.title=isA?m.client+' • '+m.style:isD?m.series+' · E'+(m.ep+1)+' · '+m.title:m.book+' • '+m.format
 x.brand=isA?m.client:isD?(m.model==='Original IP'?m.series:m.sponsor):m.author
 x.brief=isA?[m.goal,m.research,m.reference,m.proposal].filter(Boolean).join('\n'):isD?[m.premise,m.cast,m.support,m.look,m.place,m.prop,m.model==='Original IP'?'':m.placement].join('\n'):m.blurb
 x.provider=({'Ponna workflow':'VideoExpress','Commercial provider':'Synthesys','Manual import':'Manual import'})[m.route]||'Direct API'
 x.format='Landscape + portrait';x.mode='Guided';x.stage=3;x.cta=isA?m.offer:isD?'Watch the next episode':m.cta
 x.lines=isA?[a[0],a[1],m.offer]:isD?[m.hook,m.dialogue,m.cliff]:[a[0],m.extract||m.blurb,m.book]
 if(isD)Object.assign(x,{voice:m.voice,actor:m.cast,place:m.place,episode:m.title,cliff:m.cliff})
 if(k==='kdp')Object.assign(x,{genre:m.genre,book:m.book,blurb:m.blurb,cover:m.cover,post:m.post,rights:m.terms})
 x.script=x.lines.join('\n')
 const len=isA?Number(m.duration||15):isD?Number(m.seconds):15
 configureCut(x,m,k)
 if(m.quick){x.stage=7;x.brief=m.quickBrief;x.title=m.quickBrief.slice(0,54);x.batchKey='quick-'+D.projects.length;D.tour=-1;return edit(D.projects.push(x)-1)}
 x.batchKey=m.batchKey=k+'-'+Date.now()+'-'+D.projects.length
 m.project=D.projects.push(x)-1;m.versions.push(m.project)
 if(isA){const l=D.leads.find(v=>v.n===m.client);if(l)Object.assign(l,{stage:'In production',project:m.project,pitch:m.proposal,order:'Commercial'})}
 D.tour=-1;return edit(m.project)
}
function actV2(k,i){
 const m=D.v2[route],r=route
 const dialog=$('dialog')
 if(k==='v2lead'){
 const a=D.v2.agency,l=D.leads[D.lead]
 if(a.done.length&&!confirm('Start a new agency brief? Existing editor projects will be retained.'))return
 D.v2.agency={...structuredClone(paths.agency.defaults),client:l.n,url:['bluecedar.example','westbay.example','mapleline.example'][D.lead],goal:['Inspection bookings','Weekend bookings','Book discovery'][D.lead],offer:['Book a roof inspection','Reserve a charter','Read a sample'][D.lead],stage:0,done:[],versions:[]}
 D.tour=-1;return go('agency')
 }
 if(k==='v2tool')return edit(D.id,i)
 if(k==='v2step'){m.stage=i;scrollTo(0,0)}
 if(k==='v2next'){
 const error=gate(r,m);if(error)return toast(error)
 const missing=paths[r].steps.findIndex((_,j)=>j<m.stage&&!m.done.includes(j))
 if(missing>=0){m.stage=missing;toast('Complete the earlier decision first.')}
 else{
 if(!m.done.includes(m.stage))m.done.push(m.stage)
 if(m.stage===4){save();render();return popup('Rehearsal complete',`<p>All five decisions recorded. No orders, emails or charges were created.</p>${btn('v2plan','Download plan','hot')} ${link('home','Command Centre')}`)}
 m.stage++
 }
 scrollTo(0,0)
 }
 if(k==='v2research')m.research=['Use a visible roof detail before asking for an inspection.','Open on a sunrise from the deck and show the boarding experience.','Lead with an excerpt before the cover reveal.'][['Blue Cedar Roofing','West Bay Charters','Maple Line Press'].indexOf(m.client)]
 if(k==='v2angle'){m.angle=i;changeV2('angle')}
 if(k==='v2lock'){m.frozen={cast:m.cast,voice:m.voice,wardrobe:m.look,location:m.place,prop:m.prop};m.lock=lockString(m);toast('Continuity saved for all three episodes')}
 if(k==='v2episode'){setEpisode(m,i);changeV2('ep')}
 if(k==='v2season')return popup('Season arc',m.episodes.map((ep,j)=>line('E'+(j+1)+' · '+ep[0],ep.slice(1).join(' / '))).join('')+note('Continuity reference',m.cast+' · '+m.look+' · '+m.prop))
 if(k==='v2produce'&&m.project!=null)return edit(m.project)
 if(k==='v2produce'||k==='v2rebuild'){
 if(![0,1,2].every(j=>m.done.includes(j)))return toast('Complete the first three steps before producing.')
 m.done=m.done.filter(j=>j<3);delete m.saved;delete m.buyer
 return makeCut(r,m)
 }
 if(k==='v2renew'){
 if(!currentJob(m)?.accepted)return toast('Deliver and record acceptance first.')
 if(r==='drama'&&m.model!=='Original IP'&&!m.sponsorOK)return toast('Simulate sponsor approval before saving.')
 if(r==='agency'){let l=D.leads.find(v=>v.n===m.client);if(l)l.notes=m.plan+' · '+cash(m.monthly)+' per month proposed'}
 m.saved=true;toast('Plan saved locally')
 }
 if(k==='v2verify'){m.access='Active · '+m.entry+' · '+m.sku;delete m.buyer}
 if(k==='v2refund'){m.access='Refunded · sample access revoked';delete m.buyer;m.done=m.done.filter(j=>j<4)}
 if(k==='v2buyer'){
 if(!m.access?.startsWith('Active'))return toast('Verify sample purchase first.')
 if(m.provider==='Missing credential')toast('Saved work available. New generation requires a credential.')
 if(!currentJob(m))return toast('Complete production first.')
 m.buyer=true;save()
 return popup('Buyer dashboard • sample',`<p>Purchased products / KDP Book Campaign Studio</p>${line(m.book,m.sku+' · sample project restored',thumb(2))}${note('Your tools',privileges[offers.indexOf(m.sku)])}${note('Starter campaign',m.post)}${btn('v2kit','Open promotion kit','hot')} ${btn('close','Return to review')}`)
 }
 if(k==='v2kit')return popup('Promotion kit',note('Posting copy',m.post)+note('Schedule','Cover reveal → excerpt → reader invitation')+note('Next! Coach','Review the opening on a phone and confirm the destination before publishing.')+btn('v2plan','Download sample plan'))
 if(k==='v2plan')return file('Studio-'+r,{simulation:true,workspace:m,project:D.projects[m.project],output:currentJob(m)?.format})
 render()
}



const dual='Landscape + portrait'
const coverNames=['Midnight edition','Desk essentials','Illustrated cover','Number grid']
const samplePages=['A gloved hand lifts a key from the ice.','Three tools stay on the desk. Everything else moves.','Pip taps a reflected cloud.','2, 4, 8, 15, 32. Which number breaks the pattern?']
const routeNames=['Direct BYOK','Ponna workflow','Commercial provider','Manual import']
const routeTools=['Direct API','VideoExpress','Synthesys','Manual import']
function estimate(m,k){
 const seconds=+(k==='agency'?m.duration||15:k==='drama'?m.seconds:15)
 const idx=Math.max(0,routeNames.indexOf(m.route||routeNames[0]))
 const factor=seconds/15,quality=m.quality==='Fast draft'?0.6:m.quality==='Low cost'?0.45:1
 return {tool:routeTools[idx],seconds,cost:Math.ceil([8,5,14,0][idx]*factor*quality),minutes:Math.ceil([10,15,12,25][idx]*factor)}
}
function estimateBox(m,k){
 const q=estimate(m,k)
 return `<div class="estimate"><div><small>Planned route</small><b>${esc(q.tool)}</b></div><div><small>Model cost</small><b>${cash(q.cost)}</b></div><div><small>Review & finishing</small><b>${q.minutes} min</b></div></div><small>Illustrative estimates for ${q.seconds}s. No live rates or connections. All frames use sample artwork.</small>`
}
function fastPanel(){
 const key=D.fastType||'Agency commercial',r=key==='Agency commercial'?'agency':key==='Branded episode'?'drama':'kdp'
 const m={route:D.fastProvider||'Direct BYOK',duration:30,seconds:75}
 return `<article class="quick"><div class="row"><div><div class="eyebrow">Quick start · simulated director</div><h2>What would you like to make?</h2></div>${btn('xMore',D.showQuick?'Hide options':'Plan a cut →','hot sp')}</div>
 ${D.showQuick?`<div class="cols"><section>${field('D.fastType','Production',key,['Agency commercial','Branded episode','Book trailer'])}${field('D.fastBrief','Fictional brief',D.fastBrief||'','area')}${field('D.fastBrand','Client or imprint',D.fastBrand||'')}${btn('xSuggest','Recommend a plan','hot')}</section>
 <section>${D.recommended?`<h3>${esc(D.recommended.title)}</h3>${note('Direction',D.recommended.reason)}${field('D.fastProvider','Adjust provider',m.route,routeNames.filter(x=>r!=='kdp'||['Direct BYOK','Manual import'].includes(x)))}${estimateBox(m,r)}${r==='kdp'?field('D.fastRights','Confirm sample rights ',D.fastRights,'check'):''}<div class="actions">${btn('xStart','Approve plan & review cut →','hot')}</div>`:'<p>Use a fictional brand and brief. Review the suggested route, then adjust individual shots if needed. This creates a separate sample project.</p>'}</section></div>`:''}</article>`
}
function configureCut(x,m,k){
 const ad=k==='agency',series=k==='drama',a=series?null:angles(k,m)[m.angle],q=estimate(m,k)
 const chapter=formats.indexOf(m.genre)
 const product=m.client==='Blue Cedar Roofing'?'A closer look can reveal a loose shingle.':m.client==='West Bay Charters'?'Your weekend starts at the dock.':'One chapter can change the story.'
 const hook=m.opening||(series?m.hook:a[0])
 let spoken=ad?[hook,product,'See the details for yourself.']:series?[m.hook,m.dialogue,m.cliff]:[hook,m.extract||m.blurb,m.book]
 if(m.quickBrief)spoken=[hook,m.quickBrief,series?m.cliff:ad?'Discover the difference.':m.book]
 const dirs=ad?['Open on the problem in context.','Show one specific detail and the service in action.','Hold a clean frame for the brand and offer.']:series?[m.camera,'Cut to the lead and reveal the clue.','Hold the final reaction before the cliffhanger.']:[m.cover,samplePages[chapter]||'Show inside page',m.cover+' • title and end card']
 const count=Math.ceil(q.seconds/45),beat=q.seconds/3
 x.lines=spoken;x.script=spoken.join('\n');x.provider=q.tool;x.plan=estimate(m,k);x.origin=k;x.intended=q.seconds
 x.shots=spoken.flatMap((v,i)=>Array.from({length:count},(_,n)=>{
 const duration=Math.floor((n+1)*beat/count)-Math.floor(n*beat/count)
 const visual=n?['Reaction close-up','Detail insert','Wide closing frame'][i]:dirs[i]
 const asset=ad?Math.max(0,['Blue Cedar Roofing','West Bay Charters','Maple Line Press'].indexOf(m.client)):series?3:[2,4,0,1][chapter]||2
 return {sec:String(duration),asset,t:n?'':v===x.cta?'':v,voiceLine:n?'':v,sound:n?'Ambient sound':'Dialogue',take:i*2+n,dir:visual+(series?` · ${m.place} · ${m.prop} · ${m.look}`:''),source:x.provider,ok:false,placement:series&&m.model!=='Original IP'&&i===2&&n===count-1?m.placement:''}
 }))
 if(series){x.references={cast:m.cast,voice:m.voice,wardrobe:m.look,location:m.place,prop:m.prop};x.sponsored=m.model!=='Original IP';x.episodeNo=m.ep+1}
}
function timedShots(){
 return p.shots.map((s,i)=>`<div class="take"><div class="cover">${art(s.asset,i+s.take)}${tag(s.sec+'s')}</div><div><b>Shot ${i+1} · ${esc(s.sound||'Dialogue')}</b><small>${esc(s.dir)}</small>${s.voiceLine?`<p>${esc(s.voiceLine)}</p>`:''}<small>Caption · ${esc(s.t||'None')}</small>${s.placement?note('Sponsor placement',s.placement):''}<small>Plan · ${esc(s.source)} / Preview · Sample</small><div class="row">${btn('xEdit:'+i,'Edit','small')}${btn('check:'+i,s.ok?'✓ Approved':'Approve','small '+(s.ok?'sel':''))}</div></div></div>`).join('')
}
function validateCut(x){
 if(x.shots.some(s=>!s.dir.trim()||!Number.isInteger(+s.sec)||+s.sec<1||+s.sec>15))return 'Every shot needs visual direction and 1–15 whole seconds.'
 if(x.intended&&x.shots.reduce((v,s)=>v+Number(s.sec),0)!==x.intended)return 'Match the planned '+x.intended+' seconds before approval.'
 if(x.shots.some(s=>s.sound==='Dialogue'&&!s.voiceLine?.trim()))return 'Add dialogue or choose ambient sound or intentional silence.'
 if(x.sponsored&&!x.shots.some(s=>s.placement?.trim()))return 'Specify sponsor placement on at least one shot.'
}
function consistency(m){
 const prior=[...(m.versions||[])].reverse().map(i=>D.projects[i]).find(x=>x?.references&&x.episodeNo!==m.ep+1)
 const ref={cast:m.cast,voice:m.voice,wardrobe:m.look,location:m.place,prop:m.prop}
 const castCard=(t,r,i)=>`<section><div class="cover briefArt">${art(3,i)}${tag(t)}</div>${Object.keys(ref).map(key=>`<p>${esc(key)} · ${esc(r[key])}${ref[key]!==r[key]?' ⚠':''}</p>`).join('')}</section>`
 let old=prior?.references||m.frozen
 return `<h3>Continuity comparison</h3><p>Illustrative frames only. Compare saved references before directing the next episode.</p><div class="cols">${castCard(prior?'Episode '+prior.episodeNo:'Locked reference',old||ref,0)}${castCard('Episode '+(m.ep+1),ref,1)}</div>${old?note('Reference check',Object.keys(ref).filter(key=>ref[key]!==old[key]).join(', ')||'Text references match. Visual review still required.'):'<small>Lock the first reference in Cast & continuity.</small>'}`
}
function pitchSeries(){
 const a=D.v2.agency,old=D.v2.drama
 D.seriesArchive??=[];D.seriesArchive.push(structuredClone(old))
 const m={...structuredClone(paths.drama.defaults),stage:0,done:[],versions:[],sponsor:a.client,series:a.client+' • After hours',model:'Client commission',audience:a.audience||'Prospective customers · '+a.goal,placement:a.offer+' · sponsor acknowledgement at the end',premise:`A short mystery at ${a.client} built around ${a.goal.toLowerCase()}.`,referenceProject:a.project,originAccount:a.client,prop:'A weathered envelope',place:'Client workshop',cast:'Mira · shift lead',support:'Jon · field technician',camera:'Track the clue into the workshop',episodes:[['The warning','The envelope arrives before the storm.','Who could have known?','A map inside points to our door.'],['The mark','The rain uncovers a hidden mark.','I saw that symbol yesterday.','The mark is on the envelope too.'],['The sender','A stranger arrives carrying a second letter.','You sent this?','The handwriting is mine.']]}
 D.v2.drama=m;setEpisode(m,0);go('drama')
}
function stageName(q){
 if(q.sent)return q.accepted?'Accepted':'Delivered (sample)'
 if(q.snapshot?.type==='Book trailer'&&q.format!==dual)return 'Draft only · both formats required'
 if(q.snapshot?.batchKey&&D.queue.some(other=>other!==q&&other.done&&other.snapshot?.batchKey===q.snapshot.batchKey&&D.queue.indexOf(other)<D.queue.indexOf(q)))return 'Superseded'
 if(q.snapshot?.batchKey&&!D.projects.some(x=>x.batchKey===q.snapshot.batchKey&&x.approved))return 'Prior revision · review required'
 if(q.done&&q.snapshot?.sponsored&&!q.sponsorOK)return 'Awaiting sponsor'
 return q.done?'Ready':q.failed?'Interrupted':'Queued'
}
function queueView(){
 return head(route==='jobs'?'Render queue':'Delivery centre','Sample workflow only. A draft cannot be delivered.',link('edit','Open studio'))+`<article>${D.queue.map((q,j)=>{
 const state=stageName(q)
 if(route==='delivery'&&!q.done)return ''
 const act=state==='Ready'?btn('send:'+j,'Simulate delivery','hot small'):state==='Awaiting sponsor'?btn('xSign:'+j,'Simulate sponsor approval'):q.sent&&!q.accepted?btn('xAccept:'+j,'Simulate acceptance'):state==='Interrupted'?btn('retry:'+j,'Retry'):state==='Queued'?btn('fail:'+j,'Interrupt')+btn('finish:'+j,'Finish simulation','hot small'):q.sent?btn('receipt:'+j,'View record'):''
 return line(q.title,q.format+' · '+state,act,thumb(q.i))
 }).join('')||'<p>Approve a cut and queue a render first.</p>'}</article>`
}
function deliveryStatus(m){
 const q=currentJob(m)
 return q?note('Campaign status',stageName(q))+(q.accepted?'':link('delivery','Review delivery →')):''
}
function routeInfo(){
 return note('Shot '+(p.index+1)+' • '+route22(p.shots[p.index].engine||setup22(p).video),'Illustrative only • no provider calls.')+(p.stage===4?'':btn('eOpen:4','Change shot provider','sel'))
}


function bookArt(i){
 return `<div class="bookArt"><div class="book">${art([2,4,0,1][i])}<span>${esc(formats[i])}</span><strong>${esc(books[i][0])}</strong><small>EXAMPLE PRESS</small></div><section><h3>${esc(coverNames[i])}</h3><p>${esc(samplePages[i])}</p><small>Sample interior · ${esc(books[i][2])}</small></section></div>`
}
function customer(){
 const b=D.customer,g=b.genre,active=b.active
 let left='',right=''
 if(!active){
 left=`<h2>${b.refund?'Purchase refunded':'Start with a purchase'}</h2><p>Explore the buyer journey with a fictional receipt. No sign-up, payment or real keys.</p>`+field('customer.offer','Sample offer',b.offer,offers)+note('Included',privileges[offers.indexOf(b.offer)])+btn('xBuy',b.refund?'Simulate repurchase':'Verify sample purchase','hot')
 right=note('Access status',b.refund?'Access revoked. Restore cannot reactivate a refunded purchase.':'Waiting for a verified receipt.')+btn('xRestore','Restore purchase')
 }else if(!b.signed){
 left=`<h2>Welcome back</h2><p>Sign in as the sample author to recover your purchased library.</p>${btn('xRestore','Restore purchase','hot')}`
 right=note('Saved account','Example Press · sample receipt on file')
 }else{
 left=`<div class="eyebrow">My products / KDP Studio</div><h2>${esc(b.offer)}</h2>${note('Access',privileges[offers.indexOf(b.offer)])}
 ${field('customer.genre','Choose a book',formats[g],formats)}
 ${bookArt(g)}${field('customer.rights','I have rights to this sample ',b.rights,'check')}
 ${field('customer.credential','Generation setup',b.credential,['Missing credential','Sample customer key'])}
 <small>Only the mock generation step needs a sample key. Never enter a real credential.</small>
 ${field('customer.angle','Marketing angle',b.angle,['Hook first','Inside the book','Cover reveal'])}
 ${note('Storyboard',`${b.angle} · ${books[g][3]} → ${samplePages[g]} → Read a sample`)}
 ${b.saved?'<p>Starter campaign used. Reopen your saved promotion at any time.</p>':btn('xGenerate','Create sample promotion','hot')}`
 right=`<div class="row"><h2>My campaigns</h2>${tag(b.saved?'1 / 1 used':'0 / 1 used','mint')}</div>`+
 (b.saved?`<h3 class="block">${esc(b.saved.book)}</h3><div class="cols proof">${['Landscape','Portrait'].map((t,i)=>`<div class="screen ${i?'tall':''}">${art([2,4,0,1][b.saved.genre])}<section>${esc(b.saved.book)}<small>${t}</small></section></div>`).join('')}</div><p>One campaign, both formats. The prototype provides a sample plan only.</p>${btn('xKit','Download campaign plan')}${note('Posting copy',b.saved.copy)}${note('Next! Coach','Check title placement in both crops. Share the cover, then an excerpt, then invite readers to sample the book.')}`:'<p>Your saved projects will appear here.</p>')+
 `<hr><div class="row">${btn('xLeave','Sign out')}${btn('xRefund','Refund sample receipt')}</div>`
 }
 return head('Buyer rehearsal','Standalone sample account · No live WarriorPlus connection',link('kdp','Back to production'))+`<div class="cols"><article>${left}</article><article>${right}</article></div>`
}
function directorAction(k,i){
 let b=D.customer,dialog=$('dialog')
 if(k==='xMore')D.showQuick=!D.showQuick
 if(k==='xSuggest'){
 const t=D.fastType||'Agency commercial',r=t==='Agency commercial'?'agency':t==='Branded episode'?'drama':'kdp'
 if(!D.fastBrief?.trim())return toast('Enter a fictional brief first.')
 D.recommended={r,title:{agency:'30s · Problem, proof, invitation',drama:'75s · Mystery with a sponsor reveal',kdp:'15s · Story hook and book reveal'}[r],reason:{agency:'Start on the customer’s problem. Show one detail in action and close with a single invitation.',drama:'Lead with a question, use a recurring prop and hold the sponsor reveal for the middle beat.',kdp:'Use an opening question, a short excerpt and a readable cover in both formats.'}[r]}
 D.fastProvider=r==='agency'?'Ponna workflow':'Direct BYOK'
 }
 if(k==='xStart'){
 if(!D.recommended)return toast('Refresh the plan after changing the brief.');let r=D.recommended.r
 if(r==='kdp'&&D.fastRights!==true)return toast('Confirm sample rights first.')
 let m={...structuredClone(paths[r].defaults),versions:[],route:D.fastProvider,quickBrief:D.fastBrief,seconds:'75',duration:'30',terms:true}
 const brand=D.fastBrand?.trim()||'Example Studio'
 if(r==='agency')Object.assign(m,{client:brand,opening:'Ready for a closer look?',goal:D.fastBrief,offer:'Find out more',style:'Cinematic',proposal:D.fastBrief})
 if(r==='drama'){setEpisode(m,0);m.sponsor=brand;m.placement='Sponsor credit · '+brand;m.premise=D.fastBrief;m.hook='It started with an unexpected clue.'}
 if(r==='kdp'){m.author=brand;m.book=D.fastBrief.slice(0,38);m.opening='What happens on the next page?';m.blurb=D.fastBrief;m.post=m.book+' · Read a sample'}
 m.quick=true;return makeCut(r,m)
 }
 if(k==='xPitch')return popup('Pitch a branded series',note('Current client',D.v2.agency.client+' · '+D.v2.agency.offer)+`<p>Keep the open series or start a linked pitch. Your previous series will stay in the series archive.</p><div class="row">${btn('xLinked','Start linked series','hot')}${link('drama','Open existing series')}</div>`)
 if(k==='xLinked'){dialog.close();return pitchSeries()}
 if(k==='xSwitch'){let old=D.v2.drama;D.v2.drama=D.seriesArchive[i];D.seriesArchive[i]=old;dialog.close()}
 if(k==='xArchive')return popup('Series archive',D.seriesArchive.map((x,j)=>line(x.series,x.sponsor,btn('xSwitch:'+j,'Reopen'))).join(''))
 if(k==='xEdit'){p.index=i;p.stage=4;scrollTo(0,0)}
 if(k==='xSign'&&stageName(D.queue[i])==='Awaiting sponsor'){D.queue[i].sponsorOK=true;if(D.v2.drama.batchKey===D.queue[i].snapshot.batchKey)D.v2.drama.sponsorOK=true}
 if(k==='xAccept'&&D.queue[i].sent){D.queue[i].accepted=true;let lead=D.leads.find(l=>l.n===D.queue[i].snapshot?.brand);if(lead)lead.stage='Delivered'}
 if(k==='xBuy'){b.active=true;b.signed=true;b.refund=false;b.offer??=offers[0]}
 if(k==='xLeave')b.signed=false
 if(k==='xRestore'){if(!b.active)return toast('No active purchase to restore.');b.signed=true}
 if(k==='xRefund'){b.signed=false;b.active=false;b.refund=true;b.credential='Missing credential';b.rights=false}
 if(k==='xGenerate'){
 if(!b.active||!b.signed||b.saved)return
 if(b.rights!==true)return toast('Confirm sample rights.')
 if(b.credential!=='Sample customer key')return toast('Choose the sample key before generating.')
 b.saved={genre:b.genre,book:books[b.genre][0],angle:b.angle,formats:['Landscape','Portrait'],copy:books[b.genre][3]+' '+books[b.genre][0]+' · Read a sample',simulation:true}
 }
 if(k==='xKit'&&b.signed&&b.active&&b.saved)return file('sample-book-promotion',b.saved)
 render()
}
function upgrade(){
 D.customer??={genre:0,credential:'Missing credential',angle:'Hook first',offer:offers[0]}
 if(D.v21)return
 for(const x of D.projects){
 const total=x.shots.reduce((n,s)=>n+Number(s.sec),0)
 let elapsed=0
 for(const s of x.shots){let prev=elapsed;elapsed+=Number(s.sec);s.sec=String(Math.round(elapsed)-Math.round(prev));s.voiceLine??=s.t;s.sound??=s.t?'Dialogue':'Ambient sound'}
 if(x.type==='MicroDrama'&&total===75)x.intended=75
 }
 for(const k of ['agency','drama']){const m=D.v2[k];if(m.done.includes(4)&&!currentJob(m)?.accepted){m.done=m.done.filter(i=>i!==4);m.saved=false}}
 D.v21=true
}



// v2.2 • local demonstration only
const video22=['VideoExpress 3.5','Direct API','Synthesys','Manual import','Motion studies']
const tasks22={
 video:['Video generation',video22],image:['Reference images',['Artistly','Direct API','Manual import']],
 audio:['Narration',['ElevenLabs','CloneVoice','Direct API','Manual import']],
 publish:['Publishing',['Manual export','Videosly']]
}
const api22={video:['Veo · demo','Kling · demo','Wan · demo'],audio:['Speech A','Speech B'],image:['Image A','Image B']}
const drivers22=['MCP','Muse • browser','Grok Bot • browser','Manual']
const fee22={'VideoExpress 3.5':2,'Direct API':4,Synthesys:6,Artistly:1,ElevenLabs:2,CloneVoice:1,Videosly:0}
const local22=t=>/Manual|Motion/.test(t)
const money22=n=>'$'+n.toFixed(2)
function tools22(x,t){
 const list=tasks22[t][1]
 return x.origin==='kdp'||x.type==='Book trailer'?list.filter(v=>v==='Direct API'||v.startsWith('Manual')):list
}
function models22(t){return [...(api22[t]||[]),...(D.custom22?.[t]||[])]}
function spec22(x,t,tool){
 const a=tools22(x,t)
 if(tool==='VideoExpress')tool='VideoExpress 3.5'
 if(!a.includes(tool))tool=a.includes('Direct API')?'Direct API':a[0]
 return {tool,via:tool==='Direct API'||['Synthesys','ElevenLabs'].includes(tool)?'Direct API':local22(tool)?'Local':'MCP',model:tool==='Direct API'?models22(t)[0]:''}
}
function setup22(x){
 if(!x.engines){
 x.engines={video:spec22(x,'video',x.provider),audio:spec22(x,'audio','Manual import'),image:spec22(x,'image','Manual import'),publish:spec22(x,'publish','Manual export'),priority:'Profit per oversight hour',res:'720p',cap:0,fallback:'Ask me'}
 for(const s of x.shots)if(s.override)s.engine=spec22(x,'video',s.source)
 }
 return x.engines
}
function route22(r){return [r.tool,r.model,r.via!==r.tool?r.via:''].filter(Boolean).join(' · ')}
function cost22(r){
 if(r.tool==='Direct API'&&!api22.video.concat(api22.image,api22.audio).includes(r.model))return null
 return (fee22[r.tool]||0)+(r.tool==='Direct API'&&r.model===api22.video[1]?1:0)
}
function quote22(x){
 const a=setup22(x),fees=[a.audio,a.image,a.publish,...x.shots.map(s=>s.engine||a.video)].map(cost22)
 return fees.includes(null)?null:fees.reduce((u,v)=>u+v,0)
}
function hold22(x){
 const q=quote22(x)
 return q===null?'Unknown price • confirm a quote':q>x.engines.cap?'Over ceiling • adjust plan or limit':'Within sample ceiling'
}
function select22(k,title,v,list){return '<label>'+esc(title)+'<select data-engine="'+k+'">'+list.map(a=>'<option '+(a===v?'selected':'')+'>'+esc(a)+'</option>').join('')+'</select></label>'}
function input22(k,title,v){return '<label>'+esc(title)+'<input type="number" min="0" max="10000" step="0.5" data-engine="'+k+'" value="'+v+'"></label>'}
function sync22(t){
 const a=setup22(p)
 p.provider=a.video.tool
 for(const s of p.shots){
 s.override=!!s.engine
 if(t==='shot'?s===p.shots[p.index]:t!=='video'||!s.engine)s.ok=false
 s.source=(s.engine||a.video).tool
 }
 p.approved=p.qa=false;p.run='';p.step=0;delete D.batch
 const parent=keys.find(k=>D.v2[k].project===D.id)
 if(parent&&currentJob(D.v2[parent])){const m=D.v2[parent];m.batchKey=p.batchKey=parent+'-'+Date.now();m.done=m.done.filter(i=>i<3);delete m.buyer;delete m.saved}
 if(p.team22)p.team22.rights=false;if(p.team22?.step>0){p.team22.step=0;p.team22.log.push('Plan changed • review again')}
}
function panel22(){
 const a=setup22(p),s=p.shots[p.index],t=D.task22||'video',task=t==='shot'?'video':t
 const r=t==='shot'?s.engine||a.video:a[t],q=quote22(p),price=cost22(r)
 const via=r.tool==='Direct API'?['Direct API']:local22(r.tool)?['Local']:['Synthesys','ElevenLabs'].includes(r.tool)?['Direct API',...drivers22]:drivers22
 const options=tools22(p,task)
 return head('Production engine',p.title+'  /  '+p.shots.length+' shots',link('edit','Return to editor')+link('team','Review decisions →','hot'))+
 '<article class="pilot22">'+select22('project','Active project',(D.id+1)+' · '+p.title,D.projects.map((x,i)=>(i+1)+' · '+x.title))+
 '<div><small>Sample total · USD</small><h2>'+(q===null?'Quote needed':money22(q))+'</h2></div><div><small>Budget check</small><b>'+hold22(p)+'</b></div></article>'+
 '<div class="tabs">'+Object.keys(tasks22).concat('shot').map((k,i)=>btn('eTask:'+i,k==='shot'?'Shot '+(p.index+1):tasks22[k][0],t===k?'sel':'plain')).join('')+'</div>'+
 '<div class="cols"><div><article><div class="eyebrow">'+(t==='shot'?'Shot override':task==='video'?'Project default':'Shared production step')+'</div><h2>'+tasks22[task][0]+'</h2>'+
 (t==='shot'?select22('shot','Choose shot',String(p.index+1),p.shots.map((_,i)=>String(i+1)))+(s.engine?btn('eReset','Use project default','small'):'<small>Inherits project video until you change a setting.</small>'):'')+
 select22('tool','Provider',r.tool,options)+select22('via','Connection or operator',r.via,via)+
 (r.tool==='Direct API'?select22('model','Model and version',r.model,models22(task))+'<div class="row"><input id="custom22" maxlength="64" placeholder="Provider / model / version" aria-label="Add model name">'+btn('eModel','Add sample model','small')+'</div><small>Labels only. Never enter API keys or client data.</small>':'')+
 note(local22(r.tool)?'Local workflow':'Connection unverified',route22(r)+' • '+(price===null?'Unpriced':money22(price)+(task==='video'?' per shot':' per project')))+
 '<details><summary>Compare sample costs</summary>'+options.map(v=>{let opt=spec22(p,task,v);return v==='Direct API'?models22(task).map(model=>{let c=cost22({...opt,model});return line(model,c===null?'Quote needed':money22(c))}).join(''):line(v,money22(cost22(opt)))}).join('')+'</details>'+
 '<p>Fictional costs and model names for comparison. No account discovery or live execution.</p>'+
 (p.type==='Book trailer'||p.origin==='kdp'?note('KDP buyer independence','Direct API or manual assets only. No Ponna dependency.'):'')+
 '</article><article><h2>Production policy</h2>'+select22('priority','Optimize for',a.priority,['Profit per oversight hour','Premium quality','Fast draft','Lowest spend'])+select22('res','Target resolution',a.res,['720p','1080p'])+input22('cap','Sample spending ceiling (USD)',a.cap)+select22('fallback','If a tool fails',a.fallback,['Ask me','Manual handoff','Switch worker after review'])+'<p>Policies guide this rehearsal. Changes never authorize real charges.</p></article></div>'+
 '<div><article><h2>Production plan</h2>'+line('Reference images',route22(a.image))+line('Project video',route22(a.video),btn('eTask:0','Edit','small'))+
 p.shots.map((v,i)=>line('Shot '+(i+1)+(v.engine?' • override':''),route22(v.engine||a.video),btn('eShot:'+i,'Edit','small'),thumb(v.asset??p.i))).join('')+
 line('Voice',route22(a.audio),btn('eTask:2','Edit','small'))+line('Assembly','FFmpeg · '+a.res)+line('Publishing',route22(a.publish),btn('eTask:3','Edit','small'))+
 '<small>One video fee per shot plus shared steps. Sample amounts exclude subscriptions and labour.</small></article>'+
 '<article><h2>Reusable presets</h2><p>Save tools, policy and shot overrides by position. Applying a preset keeps this project’s spending ceiling.</p><input aria-label="Preset name" id="preset22" maxlength="36" placeholder="e.g. Premium commercial">'+btn('eSave','Save preset','sel')+
 (D.presets22||[]).map((v,i)=>line(v.name,v.kdp?'Book campaign':'Internal studio',(v.kdp===(p.type==='Book trailer'||p.origin==='kdp')?btn('eApply:'+i,'Apply','small'):'')+btn('eRemove:'+i,'Delete','small plain'))).join('')+'</article></div></div>'
}

function teamState(x){return x.team22??={step:0,rights:false,log:[],minutes:0}}
const stops22=['Review direction & budget','Run production','Resolve timeout','Review master','Approve release','Review renewal','Draft saved']
function jump22(){const a=setup22(p),j=teamState(p)
 return '<article class="pilot22"><div><div class="eyebrow">BotKindAI • Decisions</div><h2>'+stops22[j.step]+'</h2><small>'+esc(p.title)+' · '+esc(route22(a.video))+'</small></div>'+link('engine','Choose production tools')+link('team','Open decision →','hot')+'</article>'}
function teamPanel22(){
 const a=setup22(p),j=teamState(p),i=j.step,q=quote22(p),book=p.type==='Book trailer'||p.origin==='kdp',series=p.type==='MicroDrama'
 const specialty=book?'Book rights, cover fidelity, genre and two formats for one allowance':series?'Sponsor terms, placement, voice, cast and episode continuity':'Claims, brand, opening hook, captions and call to action'
 const actions=[
 note('Creative direction',p.brief)+note('Storyboard',p.shots.map((x,n)=>(n+1)+'. '+x.dir).join(' • '))+
 '<label><input data-engine="rights" type="checkbox" '+(j.rights?'checked':'')+'> Sample rights and brief reviewed</label>'+btn('eNext','Approve direction & ceiling','hot'),
 note('Ready to simulate','Visuals, voice and graphics can run together. Try a timeout to rehearse recovery.')+btn('eNext','Run sample production','hot')+btn('eFail','Simulate timeout'),
 note('Paused • '+a.fallback,'Shot 1 timed out. Other assets are preserved. Check the original request before retrying.')+(j.checked?note('No output or charge found','Choose one recovery method. No duplicate dispatch.')+select22('replacement','Replacement worker',j.replacement||'Manual handoff',book?['Manual handoff','API operator']:['Manual handoff','Muse','Grok Bot','API operator'])+btn('eRecover','Resume shot 1 only','hot'):btn('eCheck','Check original request','hot')),
 note('Quality review',specialty)+screen(0)+btn('eNext','Approve sample master','hot')+btn('eRevise','Return shot 1 for revision'),
 note('Release review', (book?'Landscape and portrait':series?'Pilot and continuity sample':'Master and alternate opening')+' • '+route22(a.publish)+' • no files sent')+btn('eNext','Simulate release approval','hot'),
 note('Follow-up',book?'Prepare another book promotion.':series?'Prepare a three-episode proposal.':'Prepare a monthly refresh. No revenue recorded.')+btn('eNext','Create draft only','hot'),
 note('Draft saved',j.draft||'Ready for review')
 ]
 return head('BotKindAI decisions','Supervised walkthrough • fictional jobs and costs only',link('engine','Change tools')+link('edit','Review cut'))+
 select22('project','Active project',(D.id+1)+' · '+p.title,D.projects.map((x,i)=>(i+1)+' · '+x.title))+
 '<div class="cols"><div><article><div class="eyebrow">Step '+(i+1)+' of 7</div><h2>'+stops22[i]+'</h2>'+progress(i,6)+note(hold22(p),(q===null?'Unknown':money22(q))+' estimated / '+money22(a.cap)+' ceiling')+(i===0?input22('cap','Adjust rehearsal ceiling (USD)',a.cap):'')+
 '<div class="team22">'+actions[i]+'</div></article><article><h2>Decision history</h2>'+(j.log.map(v=>line(v,'')).join('')||'<p>Waiting for first approval.</p>')+btn('eRestart','Restart rehearsal','small')+'</article></div>'+
 '<div><article><h2>Team handoffs</h2>'+line('Research & creative','Brief → storyboard',tag(i?'Approved':'Review'))+line('Visual production',p.shots.map((s,n)=>(n+1)+' · '+route22(s.engine||a.video)).join(' / '),tag(i===2?'Paused':i>=3?'Ready':'Planned'))+line('Voice & graphics',route22(a.audio)+' / '+route22(a.image),tag(i>=2?'Ready':'Planned'))+line('Edit & quality',specialty,tag(i>=4?'Approved':'Pending'))+line('Delivery',route22(a.publish),tag(i>=5?'Simulated':'Hold'))+'</article>'+
 '<article><h2>Order economics</h2>'+line('Collected revenue','$0 • rehearsal only')+line('Sample fulfillment cost',i>=3&&q!==null?money22(q):'Pending')+input22('minutes','Active human minutes (sample)',j.minutes)+line('Contribution per human hour',i>=3&&j.minutes&&q!==null?money22(-q*60/j.minutes):'Awaiting time and cost')+'<p>Unpaid samples show a cost. Draft proposals never count as sales.</p></article></div></div>'
}
document.addEventListener('change',e=>{
 const el=e.target,k=el.dataset.engine;if(!k)return
 const v=el.value,a=setup22(p),j=teamState(p),t=D.task22||'video',s=p.shots[p.index]
 if(k==='project'){D.id=el.selectedIndex;D.task22='video'}
 else if(k==='shot')p.index=el.selectedIndex
 else if(k==='rights')j.rights=el.checked
 else if(k==='replacement')j.replacement=v
 else if(k==='minutes')j.minutes=Math.max(0,Number(v)||0)
 else if(['cap','priority','res','fallback'].includes(k)){
 a[k]=k==='cap'?Math.min(10000,Math.max(0,Number(v)||0)):v
 if(k==='res')sync22('all')
 if(j.step){j.step=0;j.log.push('Policy changed • review again')}
 }else{
 const key=t==='shot'?'video':t
 const r=k==='tool'?spec22(p,key,v):{...(t==='shot'?s.engine||a.video:a[t]),[k]:v}
 if(t==='shot')s.engine=r;else a[t]=r
 sync22(t)
 }
 render()
})
function do22(k,i){
 const a=setup22(p),s=p.shots[p.index],j=teamState(p),t=D.task22||'video',book=p.type==='Book trailer'||p.origin==='kdp'
 const record=(step,msg)=>{j.step=step;j.log.push(msg)}
 switch(k){
 case 'eOpen':D.task22=['video','image','audio','publish','shot'][i];return go('engine')
 case 'eTask':D.task22=['video','image','audio','publish','shot'][i];break
 case 'eShot':p.index=i;D.task22='shot';break
 case 'eReset':delete s.engine;sync22('shot');break
 case 'eModel':{
 const name=$('#custom22').value.trim(),key=t==='shot'?'video':t
 if(!name||/^(sk-|https?:)|[<>]/i.test(name))return toast('Use a model label only')
 D.custom22??={};D.custom22[key]??=[]
 if(!models22(key).includes(name))D.custom22[key].push(name)
 const r={...spec22(p,key,'Direct API'),model:name}
 if(t==='shot')s.engine=r;else a[t]=r
 sync22(t);break}
 case 'eSave':{
 const name=$('#preset22').value.trim();if(!name)return toast('Name your preset first')
 D.presets22??=[];D.presets22.push(structuredClone({name,kdp:book,a,shots:p.shots.map(v=>v.engine)}));toast('Preset saved locally');break}
 case 'eRemove':D.presets22.splice(i,1);break
 case 'eApply':{
 const v=structuredClone(D.presets22[i]);if(v.kdp!==book)return
 p.engines={...v.a,cap:a.cap};p.shots.forEach((s,n)=>s.engine=v.shots[n]);sync22('all');toast('Applied • review your plan');break}
 case 'eNext':
 if(quote22(p)===null||quote22(p)>a.cap)return toast('Review the quote and ceiling in Change tools')
 if(!j.rights)return toast('Review sample rights and brief first')
 if(j.step===5)j.draft=book?'Book promotion':p.type==='MicroDrama'?'Three-episode proposal':'Monthly refresh'
 record([1,3,2,4,5,6][j.step],['Direction and budget approved','Sample production completed','','Master approved','Release simulated • nothing sent','Follow-up draft created'][j.step]);break
 case 'eFail':j.checked=false;record(2,'Shot 1 timed out • remaining work saved');break
 case 'eCheck':j.checked=true;j.log.push('Status checked • no charge');break
 case 'eRecover':if(j.checked)record(3,'Shot 1 recovered by '+(j.replacement||'Manual handoff')+' • one result');break
 case 'eRevise':record(1,'Shot 1 revision requested');break
 case 'eRestart':delete p.team22;break
 }
 render()
}
const skin22=document.createElement('style')
skin22.textContent='.pilot22{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:0 0 18px;background:linear-gradient(110deg,#1d3030,#1c202d);border-color:#395552}.pilot22>:first-child{flex:1 1 240px;min-width:0}.pilot22 h2{margin:4px 0}.pilot22 b{display:block;color:var(--mint)}details{margin:12px 0}summary{cursor:pointer;color:var(--mint)}.team22 button{margin:6px 6px 0 0}.team22 input[type=checkbox]{width:auto;display:inline}.cols>*{min-width:0}select[data-engine]{max-width:100%}#preset22{margin-bottom:8px}'
document.head.append(skin22)

render()
