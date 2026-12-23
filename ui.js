(()=>{
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}},save=(k,x)=>{try{localStorage.setItem(k,JSON.stringify(x))}catch(e){}};
let fav=load('fav'),recent=load('recent'),patient={};
const SHARE=/^(Weight \(kg\)|Height \(cm\)|Age \(years\)|Systolic|Pulse|Heart rate|Respiratory rate|Sodium|Creatinine|Serum creatinine|Urea|Glucose)/;
const pick=$('#pick'),out=$('#out'),el=(t,p={})=>Object.assign(document.createElement(t),p);
const style=el('style',{textContent:'button.act,select,input:not([type=checkbox]),summary{min-height:48px}button.act{font:inherit;margin:4px 8px 8px 0;padding:8px 14px;border-radius:8px;border:1px solid var(--brand);background:var(--soft);color:var(--ink)}label:has([type=checkbox]){min-height:48px;display:flex;align-items:center}input[type=checkbox]{min-width:24px;height:24px}output.urgent{border:4px solid var(--flag)}output.caution{border:4px solid #b7791f}'});document.head.append(style);
const near=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]<=(a.length>6?2:1)};
const match=(name,q)=>{const n=name.toLowerCase(),w=n.split(/[^a-z0-9]+/);return q.toLowerCase().split(/\s+/).every(t=>n.includes(t)||t.length>3&&w.some(x=>near(t,x)||near(t,x.slice(0,t.length))))};
const find=el('input',{type:'search',placeholder:'Search calculators'});find.setAttribute('aria-label','Search calculators');
const star=el('button',{className:'act'}),fresh=el('button',{className:'act',textContent:'New patient'}),copy=el('button',{className:'act',textContent:'Copy result'}),quick=el('div');
const top=pick.closest('label');top.before(find,quick);top.after(star,fresh);out.after(copy);
const current=()=>LIST[pick.value];
function options(){const keep=pick.value,hit=LIST.map((c,i)=>[c,i]).filter(([c])=>match(c.name,find.value.trim())).sort((a,b)=>fav.includes(b[0].name)-fav.includes(a[0].name)||a[0].name.localeCompare(b[0].name));
pick.innerHTML=hit.map(([c,i])=>`<option value="${i}">${fav.includes(c.name)?'★ ':''}${c.name}${tag(c.name)}</option>`).join('');
if(hit.some(h=>String(h[1])===keep))pick.value=keep;return keep!==pick.value}
function chips(){quick.textContent='';const names=[...new Set([...fav,...recent])];for(const n of names){const i=LIST.findIndex(c=>c.name===n);if(i<0)continue;quick.append(el('button',{className:'act',textContent:(fav.includes(n)?'★ ':'')+n,onclick:()=>{find.value='';options();pick.value=i;open()}}))}}
function open(){build();const c=current();if(!c){star.hidden=true;return}star.hidden=false;
const filled=[];for(const [id,l,t] of c.fields)if(!t&&SHARE.test(l)&&patient[l]!==undefined){$('#'+id).value=patient[l];filled.push(l)}
if(filled.length){$('#form').prepend(el('p',{textContent:'Filled from this patient’s earlier entry, please check: '+filled.join(', ')}));run()}
recent=[c.name,...recent.filter(x=>x!==c.name)].slice(0,10);save('recent',recent);star.textContent=fav.includes(c.name)?'★ Remove favourite':'☆ Add favourite';chips()}
$('#form').addEventListener('input',e=>{const f=current()?.fields.find(x=>x[0]===e.target.id);if(f&&!f[2]&&SHARE.test(f[1])){if(e.target.value)patient[f[1]]=e.target.value;else delete patient[f[1]]}});
find.oninput=()=>{if(options())open()};pick.onchange=open;
star.onclick=()=>{const n=current().name;fav=fav.includes(n)?fav.filter(x=>x!==n):[...fav,n];save('fav',fav);options();open()};
fresh.onclick=()=>{patient={};find.value='';$('#q').value='';search();options();open()};
copy.onclick=async()=>{const c=current();if(!c)return;const lines=c.fields.map(([id,l,t])=>{const e=$('#'+id);return l+': '+(t==='checkbox'?(e.checked?'yes':'no'):Array.isArray(t)?e.selectedOptions[0].text:e.value)});
try{await navigator.clipboard.writeText([c.name+tag(c.name),...lines,out.textContent,'Check against local protocols.'].join('\n'));copy.textContent='Copied'}catch(e){copy.textContent='Copy failed'}setTimeout(()=>copy.textContent='Copy result',2000)};
new MutationObserver(()=>{const t=out.textContent;out.className=/urgent|high risk|escalate|severe|emergency/i.test(t)?'urgent':/moderate|medium|intermediate|raised|consider|\blikely/i.test(t)?'caution':''}).observe(out,{childList:true});
options();open();
})();
