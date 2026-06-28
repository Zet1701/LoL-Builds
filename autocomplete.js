function normalize(s){return s.toLowerCase().replace(/['\s.\-&]/g,'');}
function fuzzyMatch(q,name){
  const qn=normalize(q),n=normalize(name);
  if(n.startsWith(qn)) return 3;
  if(n.includes(qn))   return 2;
  let qi=0;
  for(let i=0;i<n.length&&qi<qn.length;i++){if(n[i]===qn[qi])qi++;}
  return (qi===qn.length&&qn.length>=2)?1:0;
}
function makeAutocomplete(inp,dd,list){
  let fi=-1;
  inp.addEventListener('input',()=>{
    const q=inp.value.trim();
    if(q.length<1){dd.classList.remove('open');return;}
    const res=list.map(c=>({c,s:fuzzyMatch(q,c)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,8);
    if(!res.length){dd.classList.remove('open');return;}
    fi=-1;
    dd.innerHTML=res.map(({c})=>`<div class="dd-item" data-val="${c}">${c}</div>`).join('');
    dd.classList.add('open');
    dd.querySelectorAll('.dd-item').forEach(it=>{
      it.addEventListener('mousedown',e=>{e.preventDefault();inp.value=it.dataset.val;dd.classList.remove('open');});
    });
  });
  inp.addEventListener('keydown',e=>{
    const its=dd.querySelectorAll('.dd-item');
    if(!its.length)return;
    if(e.key==='ArrowDown')fi=Math.min(fi+1,its.length-1);
    else if(e.key==='ArrowUp')fi=Math.max(fi-1,0);
    else if(e.key==='Enter'&&fi>=0){inp.value=its[fi].dataset.val;dd.classList.remove('open');e.preventDefault();return;}
    else if(e.key==='Escape'){dd.classList.remove('open');return;}
    its.forEach((it,i)=>it.classList.toggle('focused',i===fi));
  });
  inp.addEventListener('blur',()=>setTimeout(()=>dd.classList.remove('open'),150));
}
