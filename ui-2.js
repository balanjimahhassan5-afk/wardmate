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
const top=pick.closest('label');top.after(star,fresh);out.after(copy);
const current=()=>LIST[pick.value];
const SPEC={'All specialties':/./,'Nurse view':/NEWS2|Glasgow Coma|drip|Infusion|Dose by|Body mass|Urine|Oxygen|delivery|maintenance|Newborn|Shock|Mean arterial|Rule of|Burns/,'Doctor view':/HEART|TIMI|Wells|PERC|CURB|SOFA|eGFR|Creatinine|Blood gas|A-a|water|Anion|Blatchford|CHA2|Corrected|Ottawa|Cardiac/,'Emergency':/Glasgow Coma|Shock|qSOFA|NEWS2|SOFA|Rule of|Burns|Ottawa|HEART|Oxygen|Blood gas/,'Heart':/HEART|TIMI|CHA2|NYHA|CCS|Mean arterial|Corrected QT|Cardiac/,'Lungs':/CURB|for pulmonary|PERC|A-a|Blood gas|Oxygen/,'Kidneys and electrolytes':/eGFR|Creatinine|Sodium|water|osmol|Anion|calcium|Urine/,'Children and newborns':/[Cc]hild|Newborn|Dose by/,'Maternity':/delivery/,'Medicines and fluids':/drip|Infusion|Dose by|Child maintenance|Burns/,'Surgery, bleeding and clots':/Blatchford|DVT|for pulmonary|Burns|Rule of/,'Mental health':/PHQ/,'General':/Body|Ideal|Waist|Glucose|Mean arterial|Urine/};
const spec=el('select');spec.setAttribute('aria-label','Specialty');spec.append(...Object.keys(SPEC).map(k=>el('option',{textContent:k})));
let set={units:'si',dp:0};try{set={...set,...JSON.parse(localStorage.getItem('set'))}}catch(e){}
globalThis.DP=set.dp;
const units=el('select'),dp=el('select');units.setAttribute('aria-label','Units');dp.setAttribute('aria-label','Decimal places');
units.innerHTML='<option value="si">SI units</option><option value="conv">Conventional units</option>';dp.innerHTML='<option value="0">Standard decimals</option><option value="2">At least 2 decimals</option><option value="3">At least 3 decimals</option>';units.value=set.units;dp.value=set.dp;
const CONV=[[/creatinine.*µmol/i,'mg/dL',x=>x*88.4],[/^Glucose \(mmol/,'mg/dL',x=>x/18.016],[/^Urea \(mmol/,'BUN mg/dL',x=>x*0.357],[/calcium \(mmol/i,'mg/dL',x=>x/4.008],[/^(Albumin|Haemoglobin) \(g\/L/,'g/dL',x=>x*10],[/^Temperature/,'°F',x=>(x-32)/1.8],[/^Weight \(kg/,'lb',x=>x*0.45359237],[/^Height \(cm/,'in',x=>x*2.54]];
const conv=(c,l)=>set.units==='conv'&&!/^(Body mass|Glucose unit)/.test(c.name)&&CONV.find(x=>x[0].test(l));
window.toSI=(c,v)=>{for(const [id,l,t] of c.fields){const k=!t&&conv(c,l);if(k&&v[id]!=='')v[id]=String(k[2](+v[id]))}};
const relabel=c=>{for(const [id,l,t] of c.fields){const k=!t&&conv(c,l);if(k)$('#'+id).parentNode.firstChild.textContent=l.replace(/ \(.*\)$/,'')+' ('+k[1]+')'}if(set.units==='conv')$('#form').append(el('p',{textContent:'Results and input limits are still shown in SI units.'}))};
const mini=el('details');mini.innerHTML='<summary>Mini calculator</summary><input inputmode="tel" aria-label="Sum" placeholder="e.g. (500*20)/240"><output></output>';
mini.querySelector('input').oninput=e=>{const s=e.target.value;let a='';if(/^[\d+\-*/(). ]+$/.test(s)&&!/\*\*|\/\//.test(s))try{const n=Function('return '+s)();a=Number.isFinite(n)?String(Math.round(n*1e6)/1e6):'Cannot calculate'}catch(x){}mini.querySelector('output').textContent=a};
function options(){const keep=pick.value,hit=LIST.map((c,i)=>[c,i]).filter(([c])=>match(c.name,find.value.trim())&&SPEC[spec.value].test(c.name)).sort((a,b)=>fav.includes(b[0].name)-fav.includes(a[0].name)||a[0].name.localeCompare(b[0].name));
pick.innerHTML=hit.map(([c,i])=>`<option value="${i}">${fav.includes(c.name)?'★ ':''}${c.name}${tag(c.name)}</option>`).join('');
if(hit.some(h=>String(h[1])===keep))pick.value=keep;return keep!==pick.value}
function chips(){quick.textContent='';const names=[...new Set([...fav,...recent])];for(const n of names){const i=LIST.findIndex(c=>c.name===n);if(i<0)continue;quick.append(el('button',{className:'act',textContent:(fav.includes(n)?'★ ':'')+n,onclick:()=>{find.value='';options();pick.value=i;open()}}))}}
function open(){build();const c=current();if(c)relabel(c);if(c&&set.units==='conv')run();if(!c){star.hidden=true;return}star.hidden=false;
const filled=[];for(const [id,l,t] of c.fields)if(!t&&SHARE.test(l)&&patient[l]!==undefined){$('#'+id).value=patient[l];filled.push(l)}
if(filled.length){$('#form').prepend(el('p',{textContent:'Filled from this patient’s earlier entry, please check: '+filled.join(', ')}));run()}
recent=[c.name,...recent.filter(x=>x!==c.name)].slice(0,10);save('recent',recent);star.textContent=fav.includes(c.name)?'★ Remove favourite':'☆ Add favourite';chips()}
$('#form').addEventListener('input',e=>{const f=current()?.fields.find(x=>x[0]===e.target.id);if(f&&!f[2]&&SHARE.test(f[1])){if(e.target.value)patient[f[1]]=e.target.value;else delete patient[f[1]]}});
top.before(spec,find,quick);$('#calc').append(mini,units,dp);
const store=()=>{try{localStorage.setItem('set',JSON.stringify(set))}catch(e){}};
spec.onchange=()=>{options();open()};
units.onchange=()=>{set.units=units.value;patient={};store();open()};
dp.onchange=()=>{set.dp=+dp.value;globalThis.DP=set.dp;store();open()};
find.oninput=()=>{if(options())open()};pick.onchange=open;
star.onclick=()=>{const n=current().name;fav=fav.includes(n)?fav.filter(x=>x!==n):[...fav,n];save('fav',fav);options();open()};
fresh.onclick=()=>{patient={};find.value='';$('#q').value='';search();options();open()};
copy.onclick=async()=>{const c=current();if(!c)return;const lines=c.fields.map(([id,l,t])=>{const e=$('#'+id);return l+': '+(t==='checkbox'?(e.checked?'yes':'no'):Array.isArray(t)?e.selectedOptions[0].text:e.value)});
try{await navigator.clipboard.writeText([c.name+tag(c.name),...lines,out.textContent,'Check against local protocols.'].join('\n'));copy.textContent='Copied'}catch(e){copy.textContent='Copy failed'}setTimeout(()=>copy.textContent='Copy result',2000)};
new MutationObserver(()=>{const t=out.textContent;out.className=/urgent|high risk|escalate|severe|emergency/i.test(t)?'urgent':/moderate|medium|intermediate|raised|consider|\blikely/i.test(t)?'caution':''}).observe(out,{childList:true});
options();open();
})();
