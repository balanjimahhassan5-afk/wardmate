globalThis.CAT={};`
#Anatomy
Alveolus|A tiny air sac in the lung where gas exchange occurs.
Aorta|The main artery carrying blood from the left ventricle.
Atrium|One of the two upper chambers of the heart.
Bronchus|A main air passage branching from the trachea.
Cerebellum|Part of the brain that coordinates movement and balance.
Cerebrum|The largest part of the brain.
Cervix|The lower, narrow part of the uterus opening into the vagina.
Clavicle|Collarbone.
Diaphragm|The dome-shaped muscle that is the main muscle of breathing.
Duodenum|The first part of the small intestine.
Epiglottis|A flap that helps protect the airway during swallowing.
Femur|Thigh bone.
Fibula|The thinner, outer bone of the lower leg.
Hepatocyte|The main functional cell of the liver.
Humerus|Upper arm bone.
Ileum|The last part of the small intestine.
Jejunum|The middle part of the small intestine.
Meninges|The three membranes around the brain and spinal cord.
Myocardium|Heart muscle.
Nephron|The working unit of the kidney.
Oesophagus|The tube from the throat to the stomach.
Patella|Kneecap.
Pericardium|The sac surrounding the heart.
Peritoneum|The membrane lining the abdominal cavity and covering organs.
Pleura|The membranes lining the lungs and chest wall.
Scapula|Shoulder blade.
Sternum|Breastbone.
Tibia|Shin bone.
Trachea|Windpipe.
Ureter|The tube carrying urine from a kidney to the bladder.
Urethra|The tube carrying urine from the bladder out of the body.
Ventricle|A pumping chamber of the heart, or a fluid-filled space in the brain.
#Radiology
Angiography|Imaging of blood vessels, usually with contrast.
Artefact|A feature on an image that does not represent real anatomy.
Computed tomography|Cross-sectional imaging made using X-rays.
Consolidation|Lung air spaces filled with fluid, pus or other material, seen on imaging.
Contrast medium|A substance given to make structures show more clearly on imaging.
Doppler ultrasound|Ultrasound that assesses blood flow.
Echocardiography|Ultrasound imaging of the heart.
Effusion|Abnormal collection of fluid in a body cavity or joint.
Fluoroscopy|Real-time X-ray imaging.
Hyperdense|Appearing brighter than surrounding tissue on CT.
Hypodense|Appearing darker than surrounding tissue on CT.
Lesion|An area of abnormal tissue.
Magnetic resonance imaging|Imaging using a strong magnetic field and radio waves.
Mammography|X-ray imaging of the breast.
Opacity|An area that looks whiter than expected on a radiograph.
Radiograph|An image produced by X-rays.
Radiolucent|Letting X-rays pass, so appearing darker.
Radio-opaque|Blocking X-rays, so appearing whiter.
Ultrasonography|Imaging using high-frequency sound waves.
#Paediatrics
Neonate|A baby in the first 28 days of life.
Infant|A child under one year of age.
Preterm|Born before 37 completed weeks of pregnancy.
Low birth weight|Birth weight under 2500 g.
Fontanelle|A soft gap between the skull bones of a baby.
Meconium|The first stool of a newborn.
Vernix caseosa|The creamy coating on a newborn’s skin.
Lanugo|Fine soft hair on a fetus or newborn.
Kernicterus|Brain damage caused by very high bilirubin in a newborn.
Croup|Viral swelling of the upper airway causing a barking cough and stridor.
Bronchiolitis|Viral infection of the small airways, mainly in infants.
Kwashiorkor|Severe acute malnutrition with swelling of both feet.
Marasmus|Severe wasting from inadequate energy and protein intake.
Intussusception|One part of the bowel sliding into the next.
Febrile convulsion|A seizure with fever in a young child, without brain infection.
Weaning|Gradual introduction of foods other than breast milk.
#Pharmacology
Adverse drug reaction|A harmful, unintended response to a medicine.
Agonist|A substance that activates a receptor.
Antagonist|A substance that blocks or reduces the action at a receptor.
Antipyretic|A medicine that lowers fever.
Antiemetic|A medicine that prevents or relieves vomiting.
Anticoagulant|A medicine that reduces blood clotting.
Bioavailability|The proportion of a dose that reaches the circulation.
Contraindication|A reason a treatment should not be given.
Diuretic|A medicine that increases urine output.
Half-life|The time for the drug level in the body to fall by half.
Parenteral|Given by a route other than the gut, usually by injection.
Pharmacodynamics|What a medicine does to the body.
Pharmacokinetics|How the body absorbs, distributes, changes and removes a medicine.
Sublingual|Placed under the tongue.
Vasopressor|A medicine that raises blood pressure by narrowing vessels.
#Obstetrics
Antepartum haemorrhage|Bleeding from the genital tract in later pregnancy, before birth.
Gravida|The number of times a woman has been pregnant.
Parity|The number of births after the stage of viability.
Placenta praevia|A placenta lying over or near the cervical opening.
Placental abruption|Early separation of a normally placed placenta.
Puerperium|About the first six weeks after birth.
`.split("\n").reduce((c,l)=>{if(l[0]==="#")return l.slice(1);if(l){const [t,d]=l.split("|");TERMS.push([t,d]);CAT[t]=c}return c},"");
