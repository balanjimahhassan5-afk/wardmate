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
