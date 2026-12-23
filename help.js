(()=>{
const USE=`Body mass|Screen adult weight status
Mean art|Estimate perfusion pressure
IV drip|Set a gravity infusion
Dose by|Work out a weight-based dose
Estimated date|Date a pregnancy from the last period
qSOFA|Flag adults with infection at higher risk
Glasgow Coma|Record level of consciousness
Shock|Quick check for haemodynamic instability
Child maint|Routine fluid need in a child
Estimated child|When a child cannot be weighed
Body surf|Dosing and cardiac index
Creatinine cl|Kidney function for drug dosing
Corrected cal|Adjust calcium for low albumin
Anion|Classify metabolic acidosis
NEWS2|Detect deterioration in adults
Infusion|Set a weight-based infusion pump rate
Oxygen|Plan cylinder supply, especially for transfer
Urine|Monitor kidney perfusion
Ideal|Dosing and ventilator planning
Sodium corr|Interpret sodium when glucose is high
Calculated|Compare with measured osmolality
eGFR|Stage chronic kidney function
CURB|Severity of community-acquired pneumonia
Wells score for pul|Pre-test probability of embolism
Wells score for DVT|Pre-test probability of deep vein clot
PERC|Avoid testing when embolism risk is already low
CHA2|Stroke risk in atrial fibrillation
Burns|Starting fluid for major burns
Corrected QT|Check QT allowing for heart rate
Newborn|Track weight loss after birth
Glucose unit|Convert glucose units
Waist|Screen central obesity
A-a|Investigate low oxygen
Free water|Plan correction of high sodium
Cardiac index|Cardiac output for body size
HEART|Triage chest pain
TIMI for u|Risk in unstable angina or NSTEMI
TIMI for S|Risk after STEMI
Rule of|Estimate adult burn area
Ottawa knee|Decide on knee X-ray
Ottawa ankle|Decide on ankle or foot X-ray
SOFA|Track organ dysfunction in critical illness
PHQ|Screen and monitor depression
NYHA|Grade heart failure symptoms
CCS|Grade angina
Glasgow-B|Need for intervention in upper GI bleeding
Blood gas|Interpret acid-base status`.split('\n').map(l=>l.split('|'));
const st=document.createElement('style');st.textContent=':focus-visible{outline:3px solid #e8a317;outline-offset:2px}nav button{min-height:48px}';document.head.append(st);
const form=$('#form'),btn=(t,f)=>{const b=document.createElement('button');b.className='act';b.textContent=t;b.onclick=f;return b};
function add(){const c=LIST[$('#pick').value];if(!c||form.querySelector('.help'))return;
const box=document.createElement('div');box.className='help';const u=USE.find(x=>c.name.startsWith(x[0]));
if(u)box.append(Object.assign(document.createElement('p'),{textContent:'When to use: '+u[1]+tag(c.name)}));
box.append(Object.assign(document.createElement('a'),{href:'https://pubmed.ncbi.nlm.nih.gov/?term='+encodeURIComponent(c.name.replace(/\(.*?\)/g,'')),target:'_blank',rel:'noopener',textContent:'Search PubMed (needs internet)'}));
const labels=[...form.querySelectorAll(':scope>label')];
if(c.fields.length>=5){let i=-1;const note=document.createElement('p');
const show=()=>{labels.forEach((l,j)=>l.hidden=i>=0&&j!==i);note.textContent=i<0?'':`Question ${i+1} of ${labels.length}`};
box.append(document.createElement('br'),btn('Step by step / Next',()=>{i=i<labels.length-1?i+1:-1;show()}),btn('Back',()=>{if(i>0)i--;show()}),note)}
form.append(box)}
new MutationObserver(add).observe(form,{childList:true});add();
})();
