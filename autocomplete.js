function normalize(s) {
  return s.toLowerCase().replace(/['\s.\-&]/g, '');
}

function fuzzyMatch(query, name) {
  const q = normalize(query);
  const n = normalize(name);
  if (n.startsWith(q)) return 3;
  if (n.includes(q)) return 2;
  let qi = 0;
  for (let i = 0; i < n.length && qi < q.length; i++) {
    if (n[i] === q[qi]) qi++;
  }
  if (qi === q.length && q.length >= 2) return 1;
  return 0;
}

function makeAutocomplete(inputEl, ddEl, sourceList) {
  let focusIdx = -1;

  inputEl.addEventListener('input', () => {
    const q = inputEl.value.trim();
    if (q.length < 1) { ddEl.classList.remove('open'); return; }

    const results = sourceList
      .map(c => ({ c, score: fuzzyMatch(q, c) }))
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);

    if (!results.length) { ddEl.classList.remove('open'); return; }

    focusIdx = -1;
    ddEl.innerHTML = results.map(({ c }) =>
      `<div class="dd-item" data-val="${c}">${c}</div>`
    ).join('');
    ddEl.classList.add('open');

    ddEl.querySelectorAll('.dd-item').forEach(item => {
      item.addEventListener('mousedown', e => {
        e.preventDefault();
        inputEl.value = item.dataset.val;
        ddEl.classList.remove('open');
      });
    });
  });

  inputEl.addEventListener('keydown', e => {
    const items = ddEl.querySelectorAll('.dd-item');
    if (!items.length) return;
    if (e.key === 'ArrowDown') { focusIdx = Math.min(focusIdx + 1, items.length - 1); }
    else if (e.key === 'ArrowUp') { focusIdx = Math.max(focusIdx - 1, 0); }
    else if (e.key === 'Enter' && focusIdx >= 0) {
      inputEl.value = items[focusIdx].dataset.val;
      ddEl.classList.remove('open');
      e.preventDefault(); return;
    } else if (e.key === 'Escape') { ddEl.classList.remove('open'); return; }
    items.forEach((it, i) => it.classList.toggle('focused', i === focusIdx));
  });

  inputEl.addEventListener('blur', () => {
    setTimeout(() => ddEl.classList.remove('open'), 150);
  });
}
