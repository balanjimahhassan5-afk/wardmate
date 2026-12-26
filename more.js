(()=>{
const CATS=['General','Pharmacology','Anatomy','Pathology','Radiology','Surgery','Emergency','Paediatrics','Obstetrics','Lab Values','Nursing','Microbiology','Word parts'];
const MAP={Pharmacology:'Analgesia',Surgery:'Abscess,Biopsy,Debridement,Dehiscence,Fistula,Contracture',Emergency:'Apnoea,Asphyxia,Stridor,Haemorrhage,Sepsis,Syncope,Bronchospasm,Cyanosis',Obstetrics:'Amenorrhoea,Dysmenorrhoea,Menorrhagia,Lochia,Eclampsia,Pre-eclampsia','Lab Values':'Acidosis,Alkalosis,Anaemia,Glycosuria,Haematuria,Hyperglycaemia,Hyperkalaemia,Hypoglycaemia,Hypokalaemia,Hyponatraemia,Hypoxaemia',Pathology:'Aneurysm,Atelectasis,Atrophy,Cellulitis,Cholecystitis,Embolism,Gangrene,Infarction,Ischaemia,Metastasis,Necrosis,Thrombosis,Ascites,Hepatomegaly,Cachexia'};
const catOf=t=>(globalThis.CAT||{})[t]||Object.keys(MAP).find(k=>MAP[k].split(',').includes(t))||'General';
const el=(t,p={})=>Object.assign(document.createElement(t),p),btn=(t,f)=>el('button',{className:'act',textContent:t,onclick:f});
let cat='All';const bar=el('div');$('#terms').before(bar);
const near=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]<2};
const rank=(t,q)=>{const n=t[0].toLowerCase();return !q||n===q?0:n.startsWith(q)?1:n.includes(q)?2:3};
function list(){const q=$('#q').value.trim().toLowerCase(),box=$('#terms');box.textContent='';
const all=TERMS.filter(t=>ok('Term: '+t[0])),hit=all.filter(t=>(cat==='All'||catOf(t[0])===cat)&&((t[0]+' '+t[1]).toLowerCase().includes(q)||q.length>4&&near(q,t[0].toLowerCase()))).sort((a,b)=>rank(a,q)-rank(b,q)||a[0].localeCompare(b[0]));
for(const t of hit.slice(0,100)){const d=el('details');d.append(el('summary',{textContent:t[0]+tag('Term: '+t[0])}),el('small',{textContent:catOf(t[0])}),el('div',{textContent:t[1]}));box.append(d)}
if(hit.length>100)box.append(el('p',{textContent:'Showing 100 of '+hit.length+'. Type more letters to narrow the list.'}));
if(!hit.length)box.textContent=all.length?'No match in this category.':NONE}
for(const c of ['All',...CATS]){const b=btn(c,()=>{cat=c;[...bar.children].forEach(x=>x.setAttribute('aria-pressed',x===b));list()});b.setAttribute('aria-pressed',c==='All');bar.append(b)}
document.head.append(el('style',{textContent:'button[aria-pressed=true].act{background:var(--brand);color:#fff}textarea{box-sizing:border-box;width:100%;font:inherit;background:var(--bg);color:var(--ink)}'}));
$('#q').oninput=list;search=list;list();
const book=btn('📖 Dictionary',()=>show('dict'));$('header').append(book);
const work=el('section',{id:'work',hidden:true});$('main').append(work);
const tab=el('button',{textContent:'Work tools',onclick:()=>show('work')});tab.dataset.t='work';tab.setAttribute('aria-pressed','false');$('nav').append(tab);
const form=(title,heads)=>{const d=el('details');d.append(el('summary',{textContent:title}));const areas=heads.map(h=>{const l=el('label',{textContent:h}),a=el('textarea',{rows:2});l.append(a);d.append(l);return [h,a]});
const c=btn('Copy',async()=>{try{await navigator.clipboard.writeText(title+'\n'+areas.map(([h,a])=>h+': '+a.value).join('\n'));c.textContent='Copied'}catch(e){c.textContent='Copy failed'}setTimeout(()=>c.textContent='Copy',2000)});d.append(c);work.append(d)};
work.append(el('p',{textContent:'Nothing typed here is saved. Do not enter names or other identifiers.'}));
form('SBAR handover',['Situation','Background','Assessment','Recommendation']);
form('Nursing note (SOAPIE)',['Subjective','Objective','Assessment','Plan','Intervention','Evaluation']);
form('Admission note',['Reason for admission','History','Allergies','Current medicines','Observations','Plan']);
const tasks=el('details'),ul=el('div'),inp=el('input',{placeholder:'New task'});inp.setAttribute('aria-label','New task');
tasks.append(el('summary',{textContent:'Task checklist'}),inp,btn('Add task',()=>{if(!inp.value.trim())return;const l=el('label');l.append(el('input',{type:'checkbox'}),document.createTextNode(inp.value.trim()));ul.append(l);inp.value=''}),ul);work.append(tasks);
const wipe=()=>{work.querySelectorAll('textarea,input').forEach(x=>x.value='');ul.textContent=''};
work.append(btn('New patient (clear all)',()=>{wipe();[...document.querySelectorAll('#calc button')].find(b=>b.textContent==='New patient')?.click()}));
[...document.querySelectorAll('#calc button')].find(b=>b.textContent==='New patient')?.addEventListener('click',wipe);
})();
