const r=(n,d=1)=>Number(n.toFixed(d));
const CALCS=[
{name:'Body mass index (adults)',fields:[['w','Weight (kg)'],['h','Height (cm)']],run:v=>{const b=v.w/(v.h/100)**2;return `BMI ${r(b)} kg/m²: ${b<18.5?'underweight':b<25?'healthy range':b<30?'overweight':'obesity'}`}},
{name:'Mean arterial pressure',fields:[['s','Systolic (mmHg)'],['d','Diastolic (mmHg)']],run:v=>v.s<=v.d?'Systolic must be higher than diastolic.':`MAP about ${r((v.s+2*v.d)/3,0)} mmHg`},
{name:'IV drip rate',fields:[['ml','Volume (mL)'],['hr','Time (hours)'],['df','Drop factor (drops/mL)']],run:v=>`${r(v.ml*v.df/(v.hr*60),0)} drops per minute (${r(v.ml/v.hr)} mL per hour)`},
{name:'Dose by weight',fields:[['w','Weight (kg)'],['mk','Prescribed mg per kg per dose'],['c','Stock strength (mg per mL)']],run:v=>`${r(v.w*v.mk,2)} mg = ${r(v.w*v.mk/v.c,2)} mL. Check the maximum dose and have a second person verify.`},
{name:'Estimated date of delivery',fields:[['lmp','First day of last period','date']],run:v=>{const l=new Date(v.lmp),days=Math.floor((Date.now()-l)/864e5);if(days<0||days>308)return 'Check the date: it should be within the last 44 weeks.';return `EDD ${new Date(+l+280*864e5).toDateString()}. Today: ${Math.floor(days/7)} weeks ${days%7} days (assumes a 28-day cycle).`}},
{name:'qSOFA (adults with suspected infection)',fields:[['rr','Respiratory rate 22 or more','checkbox'],['bp','Systolic BP 100 or less','checkbox'],['m','Altered mental state','checkbox']],run:v=>{const n=v.rr+v.bp+v.m;return `Score ${n} of 3. ${n>=2?'Higher risk: escalate urgently.':'A low score does not rule out sepsis.'}`}}
];
const int=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
CALCS.push(
{name:'Glasgow Coma Scale (adults)',fields:[['e','Eye response (1 to 4)'],['vr','Verbal response (1 to 5)'],['m','Motor response (1 to 6)']],run:v=>{if(!int(v.e,1,4)||!int(v.vr,1,5)||!int(v.m,1,6))return 'Check the ranges: eye 1 to 4, verbal 1 to 5, motor 1 to 6.';const t=v.e+v.vr+v.m;return `GCS ${t} of 15 (E${v.e} V${v.vr} M${v.m})${t<=8?'. 8 or less: protect the airway and escalate urgently.':''}`}},
{name:'Shock index (adults)',fields:[['hr','Heart rate (beats/min)'],['s','Systolic BP (mmHg)']],run:v=>{const i=v.hr/v.s;return `Shock index ${r(i,2)}. ${i>=0.9?'Raised: assess for shock now.':'A normal value does not rule out shock.'}`}},
{name:'Child maintenance fluids (not newborns)',fields:[['w','Weight (kg)']],run:v=>{const k=v.w,h=4*Math.min(k,10)+2*Math.max(0,Math.min(k,20)-10)+Math.max(0,k-20);return `${r(h)} mL per hour by the 4-2-1 rule. Review for illness, losses and local maximums.`}},
{name:'Estimated child weight (1 to 12 years)',fields:[['a','Age (whole years)']],run:v=>int(v.a,1,12)?`About ${v.a<=5?2*v.a+8:3*v.a+7} kg. Estimate only: weigh the child whenever possible.`:'Enter a whole age from 1 to 12.'},
{name:'Body surface area (Mosteller)',fields:[['h','Height (cm)'],['w','Weight (kg)']],run:v=>`${r(Math.sqrt(v.h*v.w/3600),2)} m²`},
{name:'Creatinine clearance (Cockcroft-Gault, adults)',fields:[['a','Age (years)'],['w','Weight (kg)'],['cr','Serum creatinine (µmol/L)'],['f','Female','checkbox']],run:v=>int(v.a,18,120)?`About ${r((140-v.a)*v.w*(v.f?1.04:1.23)/v.cr,0)} mL/min. Unreliable if kidney function is changing quickly.`:'For adults aged 18 to 120, in whole years.'},
{name:'Corrected calcium',fields:[['ca','Total calcium (mmol/L)'],['al','Albumin (g/L)']],run:v=>`${r(v.ca+0.02*(40-v.al),2)} mmol/L. Measure ionised calcium if the result matters.`},
{name:'Anion gap',fields:[['na','Sodium (mmol/L)'],['cl','Chloride (mmol/L)'],['hc','Bicarbonate (mmol/L)']],run:v=>`${r(v.na-v.cl-v.hc)} mmol/L (without potassium). Compare with your laboratory's range.`}
);
