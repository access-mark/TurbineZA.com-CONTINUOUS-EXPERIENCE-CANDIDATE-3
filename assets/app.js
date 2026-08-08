const sectorFiles = [
  'automotive_mobility.sector.json','financial_services.sector.json','healthcare.sector.json',
  'it_distribution.sector.json','it_reseller_integrator.sector.json','manufacturing.sector.json',
  'mining.sector.json','retail.sector.json'
];

const iconSvg = {
  healthcare:'<path d="M12 21s-6.7-4.35-9.33-8.17C.9 10.25 2.1 6.5 5.55 5.44 7.4 4.87 9.35 5.5 10.5 7c1.15-1.5 3.1-2.13 4.95-1.56 3.45 1.06 4.65 4.81 2.88 7.39C15.7 16.65 12 21 12 21Z"/><path d="M9 12h6M12 9v6"/>',
  mining:'<path d="m4 20 8-8M7 3l4 4-4 4-4-4 4-4Zm10 10 4 4-4 4-4-4 4-4Z"/>',
  manufacturing:'<path d="M3 21V9l6 3V9l6 3V6h6v15H3Z"/><path d="M7 21v-4h4v4M15 21v-4h3v4"/>',
  retail:'<path d="M6 7V5a6 6 0 0 1 12 0v2M4 7h16l-1 14H5L4 7Z"/>',
  it_distribution:'<path d="M3 7h11v10H3V7Zm11 3h4l3 3v4h-7v-7Z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  it_reseller_integrator:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  financial_services:'<path d="m3 10 9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18"/>',
  automotive_mobility:'<path d="M4 17h16M5 17l1-5 2-3h8l2 3 1 5M7 17v2M17 17v2"/><circle cx="8" cy="14" r="1"/><circle cx="16" cy="14" r="1"/>'
};

const pressures = {
  healthcare:['Clinical capacity','Patient flow','Care continuity'], mining:['Production variance','Asset availability','Safety exposure'],
  manufacturing:['Throughput','Quality control','Plant continuity'], retail:['Demand signal','Margin pressure','Fulfilment'],
  it_distribution:['Channel demand','Stock position','Credit exposure'], it_reseller_integrator:['Pipeline','Delivery commitments','Renewal risk'],
  financial_services:['Exposure','Liquidity','Decision authority'], automotive_mobility:['Production line','Supplier continuity','Quality release']
};

const BIRTH = Object.freeze({
  PURE_BLACK: 900,
  SINGLE_PIXEL: 1100,
  EXPLOSION_OF_LIGHT: 2400,
  TURBINE_REVEALED: 1850,
  COLLAPSE_TO_LIGHT: 1250,
  REALITY_OPEN: 520,
  SHELL_REVEAL: 900
});

const app = document.getElementById('app');
const birth = document.getElementById('birth');
const canvas = document.getElementById('birthCanvas');
const ctx = canvas.getContext('2d');
const singularity = document.getElementById('singularity');
const birthIdentity = document.getElementById('birthIdentity');
const birthStatus = document.getElementById('birthStatus');
const brand = document.getElementById('brand');
const shellNav = document.getElementById('shellNav');
const gateway = document.getElementById('gateway');
const reality = document.getElementById('reality');
let sectors = []; let selected = null; let guide = 0;
let animationFrame = 0; let explosionStart = 0; let explosionActive = false;

const svg = (id) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconSvg[id]||'<circle cx="12" cy="12" r="8"/>'}</svg>`;
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function resizeCanvas(){
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(innerWidth*dpr);
  canvas.height = Math.floor(innerHeight*dpr);
  canvas.style.width = `${innerWidth}px`;
  canvas.style.height = `${innerHeight}px`;
  ctx.setTransform(dpr,0,0,dpr,0,0);
}
window.addEventListener('resize', resizeCanvas, {passive:true});
resizeCanvas();

function setBirthStage(stage){
  app.dataset.birthStage = stage;
  birthStatus.textContent = stage.replaceAll('_',' ');
}

function seededRay(index){
  const n = Math.sin((index + 1) * 12.9898) * 43758.5453;
  return n - Math.floor(n);
}

function renderExplosion(now){
  if(!explosionActive) return;
  const elapsed = now - explosionStart;
  const duration = reducedMotion ? 420 : BIRTH.EXPLOSION_OF_LIGHT;
  const p = Math.max(0, Math.min(1, elapsed/duration));
  const cx = innerWidth/2, cy = innerHeight/2;
  ctx.clearRect(0,0,innerWidth,innerHeight);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  const flare = ctx.createRadialGradient(cx,cy,0,cx,cy,Math.max(innerWidth,innerHeight)*0.64*p);
  flare.addColorStop(0,'rgba(255,255,246,1)');
  flare.addColorStop(.025,`rgba(255,239,190,${.95*(1-p*.15)})`);
  flare.addColorStop(.12,`rgba(255,184,62,${.42*(1-p*.25)})`);
  flare.addColorStop(.36,`rgba(169,95,14,${.12*(1-p*.4)})`);
  flare.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle = flare;
  ctx.beginPath(); ctx.arc(cx,cy,Math.max(innerWidth,innerHeight)*0.64*p,0,Math.PI*2); ctx.fill();

  const rays = reducedMotion ? 72 : 240;
  for(let i=0;i<rays;i++){
    const r1=seededRay(i*3), r2=seededRay(i*3+1), r3=seededRay(i*3+2);
    const angle=(i/rays)*Math.PI*2 + (r1-.5)*.018;
    const base=Math.min(innerWidth,innerHeight)*(.014 + r2*.035);
    const length=Math.max(innerWidth,innerHeight)*(0.18 + r3*.7)*Math.pow(p,.72);
    const alpha=(i%5===0 ? .62 : .18 + r2*.26)*(1-Math.max(0,p-.78)*2.9);
    ctx.strokeStyle = i%5===0 ? `rgba(255,248,218,${alpha})` : `rgba(236,160,44,${alpha})`;
    ctx.lineWidth = i%7===0 ? 1.5 : .45 + r1*.65;
    ctx.beginPath();
    ctx.moveTo(cx+Math.cos(angle)*base,cy+Math.sin(angle)*base);
    ctx.lineTo(cx+Math.cos(angle)*(base+length),cy+Math.sin(angle)*(base+length));
    ctx.stroke();
  }

  for(let i=0;i<(reducedMotion?42:150);i++){
    const a=seededRay(i*5)*Math.PI*2, rr=seededRay(i*5+1), sz=.35+seededRay(i*5+2)*1.35;
    const dist=Math.max(innerWidth,innerHeight)*(.04+rr*.48)*Math.pow(p,.75);
    const alpha=(1-rr)*.32*(1-Math.max(0,p-.7)*1.9);
    ctx.fillStyle=`rgba(239,172,61,${Math.max(0,alpha)})`;
    ctx.beginPath(); ctx.arc(cx+Math.cos(a)*dist,cy+Math.sin(a)*dist,sz,0,Math.PI*2); ctx.fill();
  }
  ctx.restore();

  if(p < 1) animationFrame=requestAnimationFrame(renderExplosion);
  else { explosionActive=false; }
}

function startExplosion(){
  explosionStart=performance.now(); explosionActive=true;
  cancelAnimationFrame(animationFrame); animationFrame=requestAnimationFrame(renderExplosion);
}

async function runBirth(){
  const scale = reducedMotion ? .18 : 1;
  setBirthStage('PURE_BLACK');
  await wait(BIRTH.PURE_BLACK*scale);
  setBirthStage('SINGLE_PIXEL');
  await wait(BIRTH.SINGLE_PIXEL*scale);
  setBirthStage('EXPLOSION_OF_LIGHT');
  startExplosion();
  await wait(BIRTH.EXPLOSION_OF_LIGHT*scale);
  setBirthStage('TURBINE_REVEALED');
  await wait(BIRTH.TURBINE_REVEALED*scale);
  setBirthStage('COLLAPSE_TO_LIGHT');
  await wait(BIRTH.COLLAPSE_TO_LIGHT*scale);
  setBirthStage('REALITY_OPEN');
  await wait(BIRTH.REALITY_OPEN*scale);
  birth.hidden = true;
  await revealShell(scale);
}


function setShellVisibility(visible){
  brand.hidden = !visible;
  shellNav.hidden = !visible;
  brand.classList.toggle('is-visible', visible);
  shellNav.classList.toggle('is-visible', visible);
  brand.setAttribute('aria-hidden', String(!visible));
  shellNav.setAttribute('aria-hidden', String(!visible));
}

function routeShell(route){
  if(route==='experience') return renderStory(0);
  if(route==='realities') return renderGateway();
  return renderShellPanel(route);
}

function renderShellPanel(route){
  const panels={
    platform:{eyebrow:'TURBINE / PLATFORM',title:'One intelligence. Multiple operating realities.',copy:'The platform stays invariant while language, topology, decision surfaces and operating context reconstitute around the selected sector.'},
    proof:{eyebrow:'TURBINE / PROOF',title:'Architecture before theatre.',copy:'Sector manifests, governed synthetic realities and guided intelligence are separated from the constitutional experience engine.'},
    contact:{eyebrow:'TURBINE / CONVERSATION',title:'Bring your operating reality.',copy:'Turbine is designed to begin with the reality you already operate — then assemble the intelligence needed to understand and act.'}
  };
  const p=panels[route]||panels.platform;
  app.className='app phase-shell sector-none';
  setShellVisibility(true); reality.hidden=true; gateway.hidden=false;
  gateway.innerHTML=`<section class="shell-stage shell-panel"><div class="shell-light" aria-hidden="true"><i></i></div><div class="shell-copy"><div class="eyebrow">${p.eyebrow}</div><h1>${p.title}</h1><p>${p.copy}</p><div class="shell-actions"><button data-shell-action="experience">ENTER EXPERIENCE <b>→</b></button><button data-shell-action="realities">CHOOSE A REALITY</button></div></div></section>`;
  gateway.querySelectorAll('[data-shell-action]').forEach(b=>b.onclick=()=>routeShell(b.dataset.shellAction));
}

async function revealShell(scale=1){
  app.className='app phase-shell sector-none';
  setShellVisibility(true); reality.hidden=true; gateway.hidden=false;
  gateway.innerHTML=`<section class="shell-stage shell-arrival"><div class="shell-light" aria-hidden="true"><i></i></div><div class="shell-copy"><div class="eyebrow">TURBINE / OPERATING INTELLIGENCE</div><h1>Enter your<br/><em>operating reality.</em></h1><p>The birth is complete. Choose how you want Turbine to reveal the system beneath your business.</p><div class="shell-actions"><button id="enterExperience">ENTER THE EXPERIENCE <b>→</b></button><button id="chooseReality">CHOOSE A REALITY</button></div></div></section>`;
  await wait(BIRTH.SHELL_REVEAL*scale);
  document.getElementById('enterExperience').onclick=()=>renderStory(0);
  document.getElementById('chooseReality').onclick=()=>renderGateway();
}

shellNav.querySelectorAll('[data-route]').forEach(btn=>btn.addEventListener('click',()=>routeShell(btn.dataset.route)));

async function loadSectors(){
  sectors = await Promise.all(sectorFiles.map(async f => {
    const r = await fetch(`./data/sectors/${f}`); if(!r.ok) throw new Error(`Failed to load ${f}`); return r.json();
  }));
  sectors.sort((a,b)=>a.display_name.localeCompare(b.display_name));
}

const STORY = [
  {k:'INVITATION', eyebrow:'TURBINE / AN EXECUTIVE EXPERIENCE', title:'You are invited.', copy:'Not to watch a demonstration. To enter an operating reality.'},
  {k:'MORNING', eyebrow:'THE FIRST QUESTION', title:'How does your business start its day?', copy:'Before the first decision, your operating reality is already moving.'},
  {k:'FRAGMENTATION', eyebrow:'THE REALITY', title:'The truth is everywhere.', copy:'Email. Excel. Teams. WhatsApp. Approvals. Reports. Systems. Each carries a piece. None carries the whole.'},
  {k:'PRESSURE', eyebrow:'THE EXECUTIVE CONDITION', title:'You assemble the picture before you can act.', copy:'Time is consumed finding context. Decisions wait for certainty. Exceptions travel faster than understanding.'},
  {k:'CONVERGENCE', eyebrow:'THE SHIFT', title:"It doesn't have to be this hard.", copy:'What if the operating reality assembled itself — around what matters now?'}
];

let storyIndex = 0;
let assemblyToken = 0;
let guideTimer = null;
let guideActive = false;

function renderStory(index=0){
  storyIndex=index;
  app.className='app phase-story sector-none';
  setShellVisibility(true); reality.hidden=true; gateway.hidden=false;
  const s=STORY[index];
  const fragments = index===2 ? ['EMAIL','EXCEL','TEAMS','WHATSAPP','APPROVALS','REPORTS','SYSTEMS'] : [];
  gateway.innerHTML=`<section class="story-stage" data-story="${s.k}">
    <div class="story-origin" aria-hidden="true"><i></i></div>
    <div class="story-copy"><div class="eyebrow">${s.eyebrow}</div><h1>${s.title}</h1><p>${s.copy}</p></div>
    ${fragments.length?`<div class="fragment-field">${fragments.map((f,i)=>`<span style="--i:${i}">${f}</span>`).join('')}</div>`:''}
    <button class="story-next" id="storyNext">${index===STORY.length-1?'FIND YOUR REALITY':'CONTINUE'} <b>→</b></button>
    <div class="story-progress">${STORY.map((_,i)=>`<i class="${i<=index?'on':''}"></i>`).join('')}</div>
  </section>`;
  document.getElementById('storyNext').onclick=()=> index<STORY.length-1 ? renderStory(index+1) : renderGateway();
}

function renderGateway(){
  app.className='app phase-gateway sector-none';
  setShellVisibility(true); reality.hidden=true; gateway.hidden=false;
  gateway.innerHTML = `<div class="gateway-shell reality-choice"><div class="eyebrow">YOUR PLAY SPACE</div><h1>Where do you<br/><em>play?</em></h1>
    <p class="lede">Choose the operating reality Turbine should assemble around you.</p>
    <div class="sector-grid">${sectors.map((s,i)=>`<button data-sector="${s.sector_id}" style="--i:${i}">${svg(s.sector_id)}<span>${s.display_name}</span><span class="chev">›</span></button>`).join('')}</div>
    <div class="footnote">ONE TURBINE INTELLIGENCE · SECTOR-NATIVE LANGUAGE · LIVE SYNTHETIC REALITY</div></div>`;
  gateway.querySelectorAll('[data-sector]').forEach(btn=>btn.addEventListener('click',()=>enter(btn.dataset.sector)));
}

function enter(id){ selected=sectors.find(s=>s.sector_id===id); guide=0; assembleReality(); }

function sectorAssets(s){
  const ontology=(s.ontology?.primitives||[]).slice(0,5);
  const surfaces=(s.executive_surfaces||[]).slice(0,5);
  const p=pressures[s.sector_id]||s.priority_risks||[];
  return [
    {id:'pressure', label:'EXECUTIVE PRESSURE', title:p[0]||'Operating pressure', detail:'Requires attention', kind:'metric'},
    {id:'topology', label:'OPERATING TOPOLOGY', title:ontology.slice(0,3).map(x=>x.replace(/\b\w/g,c=>c.toUpperCase())).join(' · '), detail:'Live sector primitives', kind:'topology'},
    {id:'surfaces', label:'DECISION SURFACES', title:surfaces.slice(0,3).join(' · '), detail:'Native executive controls', kind:'surface'},
    {id:'signal', label:'OPERATING SIGNAL', title:s.priority_risks?.[0]||'Operating variance', detail:'Context assembled · authority verified', kind:'signal'},
    {id:'proof', label:'PROOF & AUTHORITY', title:'Decision lineage intact', detail:'Synthetic environment · governed intervention', kind:'proof'}
  ];
}

async function assembleReality(){
  const token=++assemblyToken;
  app.className=`app phase-assembly sector-${selected.sector_id}`; gateway.hidden=true; reality.hidden=false; setShellVisibility(false); brand.hidden=false; brand.classList.add('is-visible'); brand.setAttribute('aria-hidden','false');
  const assets=sectorAssets(selected);
  reality.innerHTML=`<div class="experience-nav"><button id="change">← REALITIES</button><span>${selected.display_name.toUpperCase()} / ASSEMBLING LIVE REALITY</span><button id="guideBtn">TURBINE INTELLIGENCE</button></div>
  <div class="assembly-head"><div><div class="eyebrow">${selected.display_name.toUpperCase()} OPERATING REALITY</div><h2>Watch your reality<br/><em>assemble itself.</em></h2><p>Every component becomes live the moment it locks into place.</p></div><div class="assembly-state"><i></i><span id="assemblyState">CONSTRUCTING</span></div></div>
  <div class="assembly-origin" id="assemblyOrigin"><span></span></div>
  <div class="live-grid" id="liveGrid">${assets.map((a,i)=>`<article class="live-asset asset-${i}" data-asset="${a.id}" tabindex="0"><label>${a.label}</label><strong>${a.title}</strong><p>${a.detail}</p><small>LIVE</small></article>`).join('')}</div>
  <div class="ai-cursor" id="aiCursor"><span></span><b>TURBINE</b></div>
  <div class="intelligence-strip" id="intelStrip"><span>TURBINE INTELLIGENCE</span><p id="intelText">I am assembling the first decision surface while the rest of your sandbox prepares.</p><button id="takeControl">TAKE CONTROL</button></div>`;
  document.getElementById('change').onclick=()=>{++assemblyToken;stopGuide();renderGateway()};
  document.getElementById('takeControl').onclick=()=>takeControl();
  document.getElementById('guideBtn').onclick=()=>startGuide();
  const nodes=[...reality.querySelectorAll('.live-asset')];
  nodes.forEach(n=>{n.addEventListener('click',()=>assetInspect(n)); n.addEventListener('mouseenter',()=>{if(guideActive)takeControl(false)});});
  document.addEventListener('mousemove',humanMovement,{once:true});
  await wait(180);
  for(let i=0;i<nodes.length;i++){
    if(token!==assemblyToken)return;
    await placeAsset(nodes[i],i);
    if(i===0) document.getElementById('intelText').textContent='The first surface is live. You can interact now — construction will continue around you.';
  }
  if(token!==assemblyToken)return;
  document.getElementById('assemblyState').textContent='REALITY LIVE';
  app.classList.remove('phase-assembly'); app.classList.add('phase-reality');
  document.querySelector('.experience-nav span').textContent=`${selected.display_name.toUpperCase()} / EXECUTIVE REALITY`;
  document.getElementById('intelText').textContent='Your operating reality is assembled. I can show you what requires attention — or you can take control.';
  await wait(450); startGuide();
}

function humanMovement(){ if(guideActive) takeControl(false); }

async function placeAsset(node,index){
  const rect=node.getBoundingClientRect();
  const cx=innerWidth/2, cy=innerHeight/2;
  const dx=cx-(rect.left+rect.width/2), dy=cy-(rect.top+rect.height/2);
  node.style.visibility='visible';
  const anim=node.animate([
    {transform:`translate(${dx}px,${dy}px) scale(.08)`,opacity:0,filter:'blur(10px) brightness(2.4)'},
    {offset:.22,transform:`translate(${dx*.9}px,${dy*.9}px) scale(.28)`,opacity:.72,filter:'blur(4px) brightness(1.7)'},
    {offset:.82,transform:'translate(0,0) scale(1.018)',opacity:1,filter:'blur(0) brightness(1.12)'},
    {transform:'translate(0,0) scale(1)',opacity:1,filter:'blur(0) brightness(1)'}
  ],{duration:560+index*35,easing:'cubic-bezier(.16,.82,.18,1)',fill:'forwards'});
  const origin=document.getElementById('assemblyOrigin'); origin.classList.add('placing');
  await anim.finished; origin.classList.remove('placing'); node.classList.add('locked','live');
  await wait(95);
}

function assetInspect(node){
  document.querySelectorAll('.live-asset').forEach(n=>n.classList.remove('selected'));
  node.classList.add('selected');
  const title=node.querySelector('strong').textContent;
  document.getElementById('intelText').textContent=`${title}. Context is live. Turbine keeps the surrounding reality assembled while you inspect this surface.`;
}

const guideSteps=[
  ['pressure','Start here. Turbine surfaces pressure before dashboards — what changed, why it matters, and whether intervention is required.'],
  ['topology','The operating topology is sector-native. Turbine speaks the language of this reality rather than repainting generic software.'],
  ['signal','This signal carries context, consequence and authority into one intervention surface.'],
  ['proof','Every decision retains proof and lineage. You can take control at any point.']
];
function startGuide(){
  if(!selected||!document.getElementById('aiCursor'))return;
  stopGuide(); guideActive=true; document.getElementById('aiCursor').classList.add('active');
  let i=0;
  const step=()=>{
    if(!guideActive)return;
    const [id,text]=guideSteps[i%guideSteps.length]; const node=document.querySelector(`[data-asset="${id}"]`);
    if(!node?.classList.contains('live')){guideTimer=setTimeout(step,350);return;}
    moveCursor(node); document.getElementById('intelText').textContent=text;
    document.querySelectorAll('.live-asset').forEach(n=>n.classList.remove('guided')); node.classList.add('guided');
    i++; guideTimer=setTimeout(step,2600);
  }; step();
}
function moveCursor(node){
  const c=document.getElementById('aiCursor'), r=node.getBoundingClientRect();
  c.style.transform=`translate(${Math.round(r.left+r.width*.72)}px,${Math.round(r.top+r.height*.42)}px)`;
}
function stopGuide(){guideActive=false;clearTimeout(guideTimer);document.querySelectorAll('.guided').forEach(n=>n.classList.remove('guided'));document.getElementById('aiCursor')?.classList.remove('active')}
function takeControl(message=true){stopGuide(); if(message&&document.getElementById('intelText'))document.getElementById('intelText').textContent='You have control. Explore freely. Select Turbine Intelligence whenever you want me to lead again.';}

loadSectors().then(runBirth).catch(err=>{
  console.error(err); birth.hidden=true; setShellVisibility(true); gateway.hidden=false;
  gateway.innerHTML='<div class="gateway-shell"><div class="eyebrow">TURBINE</div><h1>Experience engine unavailable.</h1><p class="lede">Sector manifests could not be loaded. Check repository deployment integrity.</p></div>';
});
