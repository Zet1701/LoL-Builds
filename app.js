const lanes = ['Top Lane','Jungle','Mid Lane','Bot Lane (ADC)','Support'];

document.querySelectorAll('#mode-group .tag').forEach(t=>{
  t.addEventListener('click',()=>{
    document.querySelectorAll('#mode-group .tag').forEach(x=>x.classList.remove('active'));
    t.classList.add('active');
  });
});

makeAutocomplete(document.getElementById('my-champ'), document.getElementById('my-champ-dd'), CHAMPION_NAMES);

const enemyGrid=document.getElementById('enemy-grid');
const enemyInputs=[];
lanes.forEach(lane=>{
  const wrap=document.createElement('div'); wrap.className='enemy-field';
  const lbl=document.createElement('label'); lbl.textContent=lane;
  const inp=document.createElement('input'); inp.type='text'; inp.placeholder='Champion (optional)';
  inp.dataset.lane=lane; inp.dataset.isLane='false'; inp.autocomplete='off';
  const dd=document.createElement('div'); dd.className='dropdown';
  wrap.appendChild(lbl); wrap.appendChild(inp); wrap.appendChild(dd);
  enemyGrid.appendChild(wrap);
  makeAutocomplete(inp,dd,CHAMPION_NAMES);
  enemyInputs.push(inp);
});

const itemGrid=document.getElementById('item-grid');
const enemyItemInputs=[];
for(let i=0;i<5;i++){
  const wrap=document.createElement('div'); wrap.className='enemy-field';
  const lbl=document.createElement('label'); lbl.textContent=`Gegner Item ${i+1}`;
  const inp=document.createElement('input'); inp.type='text'; inp.placeholder='Item (optional)'; inp.autocomplete='off';
  const dd=document.createElement('div'); dd.className='dropdown';
  wrap.appendChild(lbl); wrap.appendChild(inp); wrap.appendChild(dd);
  itemGrid.appendChild(wrap);
  makeAutocomplete(inp,dd,ITEM_NAMES);
  enemyItemInputs.push(inp);
}

function updateLaneHighlight(){
  const myLane=document.getElementById('my-lane').value;
  enemyInputs.forEach(inp=>{
    const isLane=inp.dataset.lane===myLane;
    inp.dataset.isLane=isLane?'true':'false';
    inp.parentElement.classList.toggle('lane-enemy',isLane);
  });
}
document.getElementById('my-lane').addEventListener('change',updateLaneHighlight);

function generate(){
  const mode=document.querySelector('#mode-group .tag.active')?.dataset.val||'Ranked';
  const myChamp=document.getElementById('my-champ').value.trim();
  const myLane=document.getElementById('my-lane').value;
  if(!myChamp){alert('Bitte deinen Champion eintragen!');return;}
  if(!myLane){alert('Bitte Lane wählen!');return;}
  if(!CHAMPION_DATA[myChamp]){alert(`"${myChamp}" nicht gefunden – prüf die Schreibweise oder nutze das Autocomplete.`);return;}

  const enemies=enemyInputs.filter(i=>i.value.trim()).map(i=>({name:i.value.trim(),lane:i.dataset.lane,isLaneEnemy:i.dataset.lane===myLane}));
  const enemyItems=enemyItemInputs.map(i=>i.value.trim()).filter(Boolean);

  const result=getBuildRecommendation(myChamp,myLane,mode,enemies,enemyItems);
  if(!result){document.getElementById('output-inner').innerHTML='<div class="err">Build konnte nicht berechnet werden.</div>';document.getElementById('output').classList.add('visible');return;}
  renderResult(result,myChamp,mode,myLane);
}

function renderResult(r,champ,mode,lane){
  const output=document.getElementById('output');
  const inner=document.getElementById('output-inner');
  output.classList.add('visible');

  let h=`<div class="champ-header"><span class="champ-name">${champ}</span><span class="mode-badge">${mode}</span><span class="lane-badge">${lane}</span></div>`;
  if(r.mode_note) h+=`<div class="mode-note">${r.mode_note}</div>`;

  h+=block('Starteritem','starter',r.starter.name,r.starter.why);
  h+=block('Boots','boots',r.boots.name,r.boots.why);

  h+=`<div class="core-section"><div class="core-title">Core Build – Empfohlene Reihenfolge</div>`;
  r.items.forEach((item,i)=>{ h+=block(`${i+1}. Kernitem`,'core',item.name,item.why); });
  h+=`</div>`;

  if(r.situational&&r.situational.length>0){
    h+=`<div class="sit-section"><div class="sit-title">Situative Items</div>`;
    r.situational.forEach(sit=>{ h+=block('Situativ','situational',sit.item,sit.reason); });
    h+=`</div>`;
  }

  if(r.counterItems&&r.counterItems.length>0){
    h+=`<div class="counter-section"><div class="counter-title">Counter gegen Gegner-Items</div>`;
    r.counterItems.forEach(ci=>{
      h+=`<div class="counter-block"><div class="counter-row"><span class="counter-item">${ci.item}</span><span class="priority-badge priority-${ci.priority.toLowerCase()}">${ci.priority}</span></div><div class="counter-reason">${ci.reason}</div></div>`;
    });
    h+=`</div>`;
  }

  if(r.altBuildWarnings&&r.altBuildWarnings.length>0){
    r.altBuildWarnings.forEach(w=>{
      h+=`<div class="alt-warning"><div class="alt-heading">${w.heading}</div><div class="alt-text">${w.response}</div></div>`;
    });
  }

  if(r.coaching&&Object.keys(r.coaching).length>0){
    const c=r.coaching;
    h+=`<div class="coaching-section"><div class="coaching-title">Coach-Analyse</div>`;
    if(c.early)     h+=coachBlock('Early Game (Lv 1–6)','early',c.early);
    if(c.mid)       h+=coachBlock('Mid Game (nach 1. Item)','mid',c.mid);
    if(c.late)      h+=coachBlock('Late Game (3+ Items)','late',c.late);
    if(c.teamfight) h+=coachBlock('Teamfight','teamfight',c.teamfight);
    if(c.sidelane)  h+=coachBlock('Sidelane vs Teamfight','sidelane',c.sidelane);
    h+=`</div>`;
  }

  inner.innerHTML=h;
  output.scrollIntoView({behavior:'smooth',block:'start'});
}

function block(label,type,name,why){
  return `<div class="item-block item-${type}"><div class="item-num">${label}</div><div class="item-name">${name}</div><div class="item-why">${why}</div></div>`;
}
function coachBlock(label,type,text){
  return `<div class="coach-block coach-${type}"><div class="coach-label">${label}</div><div class="coach-text">${text}</div></div>`;
}
