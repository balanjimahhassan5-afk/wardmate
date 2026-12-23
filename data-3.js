const TERMS=[
['Anaemia','Haemoglobin concentration below the normal range for age, sex and pregnancy status.'],
['Apnoea','Temporary stopping of breathing.'],
['Bradycardia','Slow heart rate; in adults, usually below 60 beats per minute.'],
['Cyanosis','Bluish colour of skin or mucous membranes, often from low oxygen.'],
['Dyspnoea','Difficult or uncomfortable breathing.'],
['Haematuria','Blood in the urine.'],
['Hypoglycaemia','Low blood glucose.'],
['Hypotension','Abnormally low blood pressure.'],
['Jaundice','Yellowing of skin and eyes from raised bilirubin.'],
['Oedema','Swelling caused by fluid in the tissues.'],
['Oliguria','Reduced urine output; in adults, often below 0.5 mL/kg/hour.'],
['Tachycardia','Fast heart rate; in adults, above 100 beats per minute.']];
const FLAGS=[
['Anaphylaxis (adult)','Sudden airway, breathing or circulation problem, often with rash or swelling.',['Call for help and remove the trigger.','Adrenaline 1 mg/mL: 0.5 mg (0.5 mL) IM, outer mid-thigh.','Lie flat (sit up if breathing is hard); give oxygen.','Repeat adrenaline after 5 minutes if no improvement; give IV fluids.']],
['Postpartum haemorrhage','Blood loss of 500 mL or more, or 300 mL or more with abnormal vital signs.',['Call for help; massage the uterus.','Oxytocin 10 IU IV or IM.','Tranexamic acid 1 g IV over 10 minutes, within 3 hours of birth.','IV fluids; check for tears and retained tissue; refer or escalate.']],
['Sepsis (adult)','Suspected infection with fast breathing, low BP, confusion, mottled skin or low urine output.',['Escalate immediately.','Take blood cultures if this causes no delay; measure lactate.','Give antibiotics within 1 hour, per local protocol.','For low BP or lactate 4 or more, give crystalloid (guide: 30 mL/kg), reassessing often.']]];
TERMS.push(...`
Abscess|A collection of pus in a cavity within tissue.
Acidosis|A process that increases acidity of the blood or tissues.
Acute|Of sudden onset or short duration.
Afebrile|Without fever.
Alkalosis|A process that reduces acidity of the blood or tissues.
Alopecia|Hair loss.
Amenorrhoea|Absence of menstruation.
Analgesia|Relief of pain.
Aneurysm|Abnormal localised widening of a blood vessel.
Angina|Chest pain or discomfort from too little oxygen reaching heart muscle.
Anorexia|Loss of appetite.
Anuria|Little or no urine output; in adults often under 100 mL per day.
Aphasia|Impaired ability to use or understand language.
Arrhythmia|An abnormal heart rhythm.
Ascites|Fluid collecting in the peritoneal cavity.
Asphyxia|Impaired gas exchange causing low oxygen and raised carbon dioxide.
Ataxia|Poorly coordinated movement.
Atelectasis|Collapse of part or all of a lung.
Atrophy|Wasting or shrinking of tissue or an organ.
Auscultation|Listening to body sounds, usually with a stethoscope.
Benign|Not cancerous.
Biopsy|Removal of tissue for examination.
Bradypnoea|Abnormally slow breathing.
Bronchospasm|Sudden narrowing of the airways from muscle contraction.
Cachexia|Severe weight and muscle loss linked to chronic illness.
Cellulitis|Spreading bacterial infection of the skin and tissue beneath it.
Cholecystitis|Inflammation of the gallbladder.
Chronic|Long-lasting or persistent.
Contracture|Fixed shortening of muscle or other tissue that limits movement.
Contusion|A bruise.
Crepitus|A grating or crackling sensation or sound.
Debridement|Removal of dead, damaged or contaminated tissue.
Dehiscence|Splitting open of a closed wound.
Dehydration|Loss of body water.
Diaphoresis|Heavy sweating.
Diplopia|Double vision.
Diuresis|Increased urine production.
Dysmenorrhoea|Painful menstruation.
Dyspepsia|Indigestion; discomfort in the upper abdomen.
Dysphagia|Difficulty swallowing.
Dysuria|Painful or difficult urination.
Eclampsia|New seizures in pregnancy or after birth linked to pre-eclampsia.
Ecchymosis|A larger patch of bleeding under the skin.
Embolism|Blockage of a vessel by material carried in the blood.
Emesis|Vomiting.
Epistaxis|Nosebleed.
Erythema|Redness of the skin.
Febrile|Having a fever.
Fistula|An abnormal channel between two organs or surfaces.
Gangrene|Death of tissue, from poor blood supply or infection.
Glycosuria|Glucose in the urine.
Haematemesis|Vomiting blood.
Haemoptysis|Coughing up blood.
Haemorrhage|Loss of blood from vessels.
Hemiplegia|Paralysis of one side of the body.
Hepatomegaly|Enlarged liver.
Hyperglycaemia|High blood glucose.
Hyperkalaemia|High blood potassium.
Hypertension|Persistently high blood pressure.
Hyperthermia|Raised body temperature from failure to lose or control heat.
Hypokalaemia|Low blood potassium.
Hyponatraemia|Low blood sodium.
Hypothermia|Core body temperature below 35 °C.
Hypoxaemia|Low oxygen in arterial blood.
Hypoxia|Too little oxygen reaching the tissues.
Idiopathic|Of unknown cause.
Incontinence|Involuntary loss of urine or faeces.
Infarction|Tissue death from loss of blood supply.
Ischaemia|Inadequate blood supply to tissue.
Lethargy|Abnormal drowsiness or lack of energy.
Lochia|Vaginal discharge after childbirth.
Malaise|A general feeling of being unwell.
Melaena|Black, tarry stool from digested blood.
Meningism|Neck stiffness, headache and light sensitivity suggesting meningeal irritation.
Menorrhagia|Heavy menstrual bleeding.
Metastasis|Spread of cancer to a distant site.
Myalgia|Muscle pain.
Necrosis|Death of cells or tissue.
Nocturia|Waking at night to pass urine.
Orthopnoea|Breathlessness when lying flat.
Pallor|Unusual paleness.
Paraplegia|Paralysis of the lower limbs, often including part of the trunk.
Paraesthesia|Tingling, prickling or numbness.
Petechiae|Tiny red or purple spots from bleeding under the skin.
Polydipsia|Excessive thirst.
Polyuria|Passing unusually large volumes of urine.
Pre-eclampsia|New high blood pressure after 20 weeks of pregnancy with protein in urine or organ dysfunction.
Pruritus|Itching.
Pyrexia|Fever.
Sepsis|Life-threatening organ dysfunction from a harmful body response to infection.
Stridor|Harsh, high-pitched breathing sound from upper airway narrowing.
Syncope|Fainting; brief loss of consciousness with quick recovery.
Tachypnoea|Abnormally fast breathing.
Thrombosis|Formation of a clot inside a blood vessel.
Tinnitus|Hearing sound with no outside source.
Urticaria|Hives; raised itchy weals.
Vertigo|A false sense of spinning or movement.
Wheeze|A whistling breathing sound from narrowed airways.
`.split("\n").filter(Boolean).map(l=>l.split("|")));
FLAGS.push(
['Severe pre-eclampsia and eclampsia','After 20 weeks or after birth: BP 160/110 or more, or high BP with severe headache, visual changes or upper abdominal pain, or any fit. Check against: MSF obstetric guide.',['Call for help. Left side, protect the airway, give oxygen. Do not restrain.','Magnesium sulfate loading: 4 g IV over 15 to 20 minutes, plus 10 g IM (5 g in each buttock).','Then 5 g IM every 4 hours, alternate buttocks, until 24 hours after birth or the last fit.','Before each dose: respiratory rate at least 16, knee reflex present, urine at least 30 mL per hour. If not, withhold.','Toxicity: stop magnesium; give calcium gluconate 1 g IV slowly.','Treat BP of 160/110 or more per protocol; arrange birth or urgent referral.']],
['Severe hypoglycaemia (adult)','Low glucose (below 4 mmol/L) with confusion, fitting or unconsciousness. Source check pending.',['Call for help; check airway and breathing.','Unable to swallow safely: nothing by mouth. Give 10% glucose 150 to 200 mL IV over 15 minutes.','No IV access: glucagon 1 mg IM.','Alert and able to swallow: 15 to 20 g of fast-acting sugar.','Recheck in 10 to 15 minutes and repeat if still low. Then give food or a glucose infusion and find the cause.']],
['Stroke','Sudden loss of balance or vision, face droop, arm or leg weakness, or speech difficulty. Source check pending.',['Record the time last seen well.','Check airway, breathing and glucose. Give oxygen only if saturation is low (below 94%).','Nil by mouth until a swallow check.','Do not give aspirin until a scan has excluded bleeding.','Refer urgently for CT. Do not lower BP without a medical order.']],
['Acute chest pain (adult)','Pressure or pain in chest, arm or jaw, with sweating, breathlessness or nausea. Source check pending.',['Call for help; record a 12-lead ECG within 10 minutes.','Suspected heart attack: aspirin 150 to 300 mg chewed, unless allergic, bleeding or dissection is suspected.','Oxygen only if saturation is below 90%.','Nitrate only if prescribed; not if systolic BP is below 90 or after recent sildenafil or similar.','Take troponin, monitor, and refer urgently.']],
['Severe asthma (adult)','Cannot finish sentences, respiratory rate 25 or more, pulse 110 or more. Life-threatening: silent chest, cyanosis, exhaustion, confusion, saturation below 92%. Source check pending.',['Call for help; sit upright; give oxygen to saturation 93 to 95%.','Salbutamol 5 mg nebulised (or 4 to 10 puffs by spacer), every 20 minutes for the first hour.','Add ipratropium 0.5 mg nebulised.','Prednisolone 40 to 50 mg by mouth, or hydrocortisone 100 mg IV.','Poor response: magnesium sulfate 2 g IV over 20 minutes; escalate. No sedatives.']],
['Newborn not breathing','Not breathing or only gasping after birth. Check against: WHO newborn resuscitation.',['Call for help. Dry, stimulate and keep warm.','Position head slightly extended; suction only if the airway is blocked.','Start bag and mask ventilation within 1 minute of birth, about 40 breaths per minute; watch the chest rise.','Check heart rate after 30 to 60 seconds; if not rising, correct the mask seal and head position.','Heart rate below 60 despite good ventilation: 3 compressions to 1 breath, if trained.','Continue monitoring and refer. Follow local protocol on when to stop.']],
['Severe malaria','Malaria with reduced consciousness, fits, severe anaemia, breathing difficulty, shock, jaundice or inability to drink. Check against: WHO and MSF.',['Call for help; check airway, breathing and glucose.','Artesunate IV or IM at 0, 12 and 24 hours, then daily.','Dose: under 20 kg 3 mg/kg; 20 kg and over, including adults, 2.4 mg/kg.','Give at least 3 doses; when able to swallow, give a full 3-day ACT course.','Manage fits and anaemia; give fluids cautiously.','If referring, give the first artesunate dose before transfer.']]
);
