const r=(n,d=1)=>Number(n.toFixed(d));
const CALCS=[
{name:'Body mass index (adults)',fields:[['w','Weight (kg)'],['h','Height (cm)']],run:v=>{const b=v.w/(v.h/100)**2;return `BMI ${r(b)} kg/m²: ${b<18.5?'underweight':b<25?'healthy range':b<30?'overweight':'obesity'}`}},
{name:'Mean arterial pressure',fields:[['s','Systolic (mmHg)'],['d','Diastolic (mmHg)']],run:v=>v.s<=v.d?'Systolic must be higher than diastolic.':`MAP about ${r((v.s+2*v.d)/3,0)} mmHg`},
{name:'IV drip rate',fields:[['ml','Volume (mL)'],['hr','Time (hours)'],['df','Drop factor (drops/mL)']],run:v=>`${r(v.ml*v.df/(v.hr*60),0)} drops per minute (${r(v.ml/v.hr)} mL per hour)`},
{name:'Dose by weight',fields:[['w','Weight (kg)'],['mk','Prescribed mg per kg per dose'],['c','Stock strength (mg per mL)']],run:v=>`${r(v.w*v.mk,2)} mg = ${r(v.w*v.mk/v.c,2)} mL. Check the maximum dose and have a second person verify.`},
{name:'Estimated date of delivery',fields:[['lmp','First day of last period','date']],run:v=>{const l=new Date(v.lmp),days=Math.floor((Date.now()-l)/864e5);if(days<0||days>308)return 'Check the date: it should be within the last 44 weeks.';return `EDD ${new Date(+l+280*864e5).toDateString()}. Today: ${Math.floor(days/7)} weeks ${days%7} days (assumes a 28-day cycle).`}},
{name:'qSOFA (adults with suspected infection)',fields:[['rr','Respiratory rate 22 or more','checkbox'],['bp','Systolic BP 100 or less','checkbox'],['m','Altered mental state','checkbox']],run:v=>{const n=v.rr+v.bp+v.m;return `Score ${n} of 3. ${n>=2?'Higher risk: escalate urgently.':'A low score does not rule out sepsis.'}`}}
];
