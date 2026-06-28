// UI Setup
const lanes = ['Top Lane', 'Jungle', 'Mid Lane', 'Bot Lane (ADC)', 'Support'];

// Mode Tags
document.querySelectorAll('#mode-group .tag').forEach(t => {
  t.addEventListener('click', () => {
    document.querySelectorAll('#mode-group .tag').forEach(x => x.classList.remove('active'));
    t.classList.add('active');
  });
});

// My Champion Autocomplete
makeAutocomplete(
  document.getElementById('my-champ'),
  document.getElementById('my-champ-dd'),
  CHAMPION_NAMES
);

// Enemy Inputs aufbauen
const enemyGrid = document.getElementById('enemy-grid');
const enemyInputs = [];

lanes.forEach((lane, idx) => {
  const wrap = document.createElement('div');
  wrap.className = 'enemy-field';

  const lbl = document.createElement('label');
  lbl.textContent = lane;

  const inp = document.createElement('input');
  inp.type = 'text';
  inp.placeholder = 'Champion (optional)';
  inp.dataset.lane = lane;
  inp.dataset.isLane = 'false';
  inp.autocomplete = 'off';

  const dd = document.createElement('div');
  dd.className = 'dropdown';

  wrap.appendChild(lbl);
  wrap.appendChild(inp);
  wrap.appendChild(dd);
  enemyGrid.appendChild(wrap);

  makeAutocomplete(inp, dd, CHAMPION_NAMES);
  enemyInputs.push(inp);
});

// Enemy Items aufbauen
const itemGrid = document.getElementById('item-grid');
const enemyItemInputs = [];
const itemSlotCount = 5;

for (let i = 0; i < itemSlotCount; i++) {
  const wrap = document.createElement('div');
  wrap.className = 'enemy-field';

  const lbl = document.createElement('label');
  lbl.textContent = `Gegner Item ${i + 1}`;

  const inp = document.createElement('input');
  inp.type = 'text';
  inp.placeholder = 'Item Name (optional)';
  inp.autocomplete = 'off';

  const dd = document.createElement('div');
  dd.className = 'dropdown';

  wrap.appendChild(lbl);
  wrap.appendChild(inp);
  wrap.appendChild(dd);
  itemGrid.appendChild(wrap);

  makeAutocomplete(inp, dd, ITEM_NAMES);
  enemyItemInputs.push(inp);
}

// Lane-Enemy automatisch markieren
function updateLaneEnemy() {
  const myLane = document.getElementById('my-lane').value;
  enemyInputs.forEach(inp => {
    inp.dataset.isLane = (inp.dataset.lane === myLane) ? 'true' : 'false';
    inp.parentElement.classList.toggle('lane-enemy', inp.dataset.lane === myLane);
  });
}
document.getElementById('my-lane').addEventListener('change', updateLaneEnemy);

// === GENERATE ===
function generate() {
  const mode    = document.querySelector('#mode-group .tag.active')?.dataset.val || 'Ranked';
  const myChamp = document.getElementById('my-champ').value.trim();
  const myLane  = document.getElementById('my-lane').value;

  if (!myChamp) { alert('Bitte deinen Champion eintragen!'); return; }
  if (!myLane)  { alert('Bitte deine Lane wählen!'); return; }
  if (!CHAMPION_DATA[myChamp]) {
    alert(`"${myChamp}" nicht gefunden. Tipp: Prüf die Schreibweise oder nutze das Autocomplete.`);
    return;
  }

  const enemies = enemyInputs
    .filter(inp => inp.value.trim())
    .map(inp => ({
      name: inp.value.trim(),
      lane: inp.dataset.lane,
      isLaneEnemy: inp.dataset.lane === myLane
    }));

  const enemyItemNames = enemyItemInputs
    .map(inp => inp.value.trim())
    .filter(Boolean);

  const result = getBuildRecommendation(myChamp, myLane, mode, enemies, enemyItemNames);

  if (!result) {
    document.getElementById('output-inner').innerHTML =
      `<div class="err">Champion "${myChamp}" nicht in der Datenbank. Versuch einen anderen Namen.</div>`;
    document.getElementById('output').classList.add('visible');
    return;
  }

  renderResult(result, myChamp, mode);
}

function renderResult(result, champName, mode) {
  const output = document.getElementById('output');
  const inner  = document.getElementById('output-inner');
  output.classList.add('visible');

  let html = `<div class="champ-header"><span class="champ-name">${champName}</span><span class="mode-badge">${mode}</span></div>`;

  if (result.mode_note) {
    html += `<div class="mode-note">${result.mode_note}</div>`;
  }

  // Starter
  html += block('Starteritem', result.starter.name, result.starter.why, 'starter');

  // Boots
  html += block('Boots', result.boots.name, result.boots.why, 'boots');

  // Core Items
  result.items.forEach((item, i) => {
    html += block(`${i + 1}. Kernitem`, item.name, item.why, 'core');
  });

  // Situational
  if (result.situational) {
    html += block('Situatives Item', result.situational.item, result.situational.reason, 'situational');
  }

  // Counter Items (aus Gegner-Items)
  if (result.counterItems && result.counterItems.length > 0) {
    html += `<div class="counter-section"><div class="counter-title">Counter gegen Gegner-Items</div>`;
    result.counterItems.forEach(ci => {
      html += `<div class="counter-block">
        <div class="counter-priority priority-${ci.priority.toLowerCase()}">${ci.priority}</div>
        <div class="item-name">${ci.item}</div>
        <div class="item-why">${ci.reason}</div>
      </div>`;
    });
    html += `</div>`;
  }

  // Tip
  html += `<div class="tip-box"><div class="tip-label">Matchup-Tipp</div><div class="tip-text">${result.tip}</div></div>`;

  // Extra Tips
  if (result.extra_tips && result.extra_tips.length > 0) {
    result.extra_tips.forEach(t => {
      html += `<div class="tip-box tip-secondary"><div class="tip-text">${t}</div></div>`;
    });
  }

  inner.innerHTML = html;
  output.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function block(label, name, why, type) {
  return `<div class="item-block item-${type}">
    <div class="item-num">${label}</div>
    <div class="item-name">${name}</div>
    <div class="item-why">${why}</div>
  </div>`;
}
