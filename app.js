// Learn Anywhere app: content, search, answers, quiz, progress and offline updates.
// Kept in its own file so the Content Security Policy can block inline scripts.
/* ================= content ================= */
const SUBJECTS = [
  {k:"Musculoskeletal", d:"Orthopaedics, spine, joints", s:["Physiotherapy management of total knee replacement","Rotator cuff tendinopathy","Ankylosing spondylitis","Cervical radiculopathy"]},
  {k:"Neurology", d:"Stroke, spinal cord, PD", s:["Physiotherapy management of hemiplegia after stroke","Parkinson's disease rehabilitation","Spinal cord injury: complete T6 paraplegia","Guillain-Barre syndrome"]},
  {k:"Cardio-respiratory", d:"ICU, COPD, cardiac rehab", s:["Pulmonary rehabilitation in COPD","Phase 1 cardiac rehabilitation after CABG","Airway clearance techniques","Physiotherapy in the ICU"]},
  {k:"Sports", d:"Injury, return to play", s:["ACL reconstruction rehabilitation","Lateral ankle sprain","Hamstring strain","Patellofemoral pain syndrome"]},
  {k:"Paediatrics", d:"CP, milestones, DMD", s:["Spastic diplegic cerebral palsy","Duchenne muscular dystrophy","Developmental milestones","Congenital talipes equinovarus"]},
  {k:"Geriatrics", d:"Falls, frailty", s:["Falls prevention in older adults","Osteoporosis exercise prescription","Frailty assessment"]},
  {k:"Women's health", d:"Pelvic floor, pregnancy", s:["Antenatal and postnatal exercise","Stress urinary incontinence","Diastasis recti"]},
  {k:"Rehabilitation", d:"Amputation, burns, ICU, community", s:["Lower limb amputation and prosthetic training","Burns rehabilitation","Physiotherapy in the ICU","Community-based rehabilitation"]},
  {k:"Exercise therapy", d:"Principles, techniques", s:["PNF techniques","Muscle energy technique","Principles of resisted exercise"]},
  {k:"Electrotherapy", d:"TENS, US, IFT", s:["TENS: parameters and gate control theory","Therapeutic ultrasound","Interferential therapy"]},
  {k:"Anatomy & biomechanics", d:"Muscles, joints, gait", s:["Brachial plexus","Normal gait cycle","Biomechanics of the shoulder complex"]},
  {k:"Research", d:"Methods, statistics, ICF", s:["Levels of evidence","Reliability and validity of outcome measures","Types of sampling","ICF framework and SOAP notes"]}
];

const LIB_BASE = [
{
  id:"frozen-shoulder", title:"Frozen shoulder (adhesive capsulitis)", subject:"Musculoskeletal", region:"Shoulder", marks:10,
  simple:"The shoulder capsule first becomes inflamed, then thick and tight. The shoulder hurts and slowly loses movement in every direction, most of all turning outwards. It usually recovers over 1 to 3 years, and physiotherapy matched to how irritable the shoulder is speeds this up.",
  flow:["Synovial inflammation of the glenohumeral capsule","Fibroblast proliferation and capsular contracture (rotator interval, coracohumeral ligament)","Painful, global loss of active and passive ROM","Capsular pattern: ER > ABD > IR","Classify irritability: high, moderate or low","Match treatment dose to irritability; add injection if pain blocks progress"],
  exam:[
    {h:"Definition", p:["A condition of insidious onset with painful, progressive loss of active and passive glenohumeral movement due to capsular fibrosis, with a normal X-ray.","Primary (idiopathic) or secondary (diabetes, thyroid disease, post-surgery, immobilisation)."]},
    {h:"Pathophysiology", p:["Synovitis followed by fibroblastic proliferation and myofibroblast contracture of the capsule.","Thickened coracohumeral ligament and rotator interval explain early loss of external rotation.","Reduced capsular volume, loss of the axillary recess."]},
    {h:"Clinical features and stages", p:["Freezing (painful): about 2 to 9 months, night pain.","Frozen (stiff): about 4 to 12 months, stiffness dominates.","Thawing (recovery): about 5 to 24 months.","Key sign: loss of passive external rotation, often more than 50 percent."]},
    {h:"Assessment", p:["Goniometric ROM (ER at 0 and 90 degrees of abduction), capsular end feel.","NPRS, SPADI, QuickDASH; irritability classification (Kelley 2013).","Differentiate from rotator cuff tear (passive ROM preserved) and OA (X-ray changes)."]},
    {h:"Physiotherapy management", p:["High irritability: education, pain relief, gentle pain-free ROM, grade I-II mobilisation, pendular exercise.","Moderate to low irritability: end-range stretching, grade III-IV mobilisation, posterior and inferior glides, mobilisation with movement.","Scapular control and rotator cuff strengthening as ROM returns.","Home programme: wand, towel, sleeper and cross-body stretches.","Combine with intra-articular corticosteroid when pain limits therapy."]},
    {h:"Conclusion", p:["Self-limiting but slow. Irritability-matched physiotherapy with education gives the best function."]}
  ],
  marking:[["Definition and types",1],["Pathophysiology",1.5],["Clinical features and stages",1.5],["Assessment and outcome measures",2],["Physiotherapy management by stage",3],["Diagram",0.5],["Conclusion",0.5]],
  tip:"Draw the shoulder with the thickened capsule and a 3-box stage timeline. Underline 'capsular pattern', 'passive ER' and 'irritability'.",
  evidence:[["Intra-articular corticosteroid injection","Short-term pain relief and ROM gains","A"],["Patient education","Explain natural history, set expectations","B"],["Stretching matched to irritability","Improves ROM and function","B"],["Joint mobilisation","Improves ROM and function","B"],["Shortwave diathermy, ultrasound, electrical stimulation","Only with stretching","C"]],
  evidenceSource:"Kelley et al. 2013 JOSPT clinical practice guideline",
  outcomes:[["SPADI","Pain and disability; MCID about 8 to 13 points"],["QuickDASH","Upper limb function; MCID about 8 to 11 points"],["NPRS","Pain; MCID about 2 points"],["Goniometry","Passive ER, abduction, IR"]],
  recent:["UK FROST trial (Rangan et al., Lancet 2020): early structured physiotherapy with steroid injection, manipulation under anaesthesia and arthroscopic capsular release all improved patients. None was clearly better, and physiotherapy with injection cost least.","Hydrodilatation (capsular distension) may add short-term benefit to physiotherapy."],
  mnemonic:{word:"FFT", items:[["F","Freezing: pain"],["F","Frozen: stiffness"],["T","Thawing: recovery"]], extra:"Capsular pattern ER > ABD > IR: 'Every ABle Individual'."},
  example:"A 52-year-old teacher with type 2 diabetes cannot reach behind her back to tie her sari and wakes at night with pain. X-ray is normal. Passive ER is 30 degrees against 80 degrees on the other side.",
  flags:["Trauma with sudden loss of movement (dislocation or fracture)","Night pain, weight loss, history of cancer","Fever or a hot swollen joint (septic arthritis)"],
  viva:[["Why is external rotation lost first?","Contracture of the coracohumeral ligament and rotator interval, which are tight in external rotation."],["How do you tell frozen shoulder from a rotator cuff tear?","In a cuff tear, active movement is lost but passive movement is preserved. In frozen shoulder both active and passive are lost."],["What is the capsular pattern of the shoulder?","External rotation is most limited, then abduction, then internal rotation."]],
  refs:[
    {c:"Kelley MJ, Shaffer MA, Kuhn JE, et al. Shoulder pain and mobility deficits: adhesive capsulitis. Clinical practice guidelines. J Orthop Sports Phys Ther. 2013;43(5):A1-A31.", q:"Kelley adhesive capsulitis clinical practice guideline 2013"},
    {c:"Rangan A, et al. Management of adults with primary frozen shoulder in secondary care (UK FROST): a multicentre, pragmatic, three-arm, superiority randomised clinical trial. Lancet. 2020;396:977-989.", q:"UK FROST frozen shoulder randomised trial Lancet 2020"},
    {c:"Physiopedia: Adhesive Capsulitis.", u:"https://www.physio-pedia.com/Adhesive_Capsulitis"}
  ],
  keywords:"adhesive capsulitis physiotherapy"
},
{
  id:"knee-oa", title:"Knee osteoarthritis", subject:"Musculoskeletal", region:"Knee", marks:10,
  simple:"Knee osteoarthritis is a slow change in the whole joint: cartilage, bone, lining and muscles. The knee becomes painful and stiff and walking or stairs get harder. Education, exercise and weight loss help every patient, at every stage.",
  flow:["Risk factors: age, obesity, previous injury, malalignment, female sex","Whole-joint change: cartilage loss, osteophytes, subchondral sclerosis, synovitis","Quadriceps inhibition and weakness","Activity-related pain, short morning stiffness, crepitus","Clinical diagnosis; X-ray graded by Kellgren-Lawrence if needed","Core care: education, exercise, weight management; then adjuncts or surgery"],
  exam:[
    {h:"Definition", p:["A degenerative disease of the whole synovial joint with focal cartilage loss, osteophytes, subchondral bone change and synovitis."]},
    {h:"Pathophysiology", p:["Imbalance between cartilage matrix synthesis and breakdown (MMPs, aggrecanases).","Subchondral sclerosis, bone marrow lesions, osteophytes, meniscal degeneration.","Arthrogenic muscle inhibition of the quadriceps."]},
    {h:"Clinical features", p:["Activity-related pain, morning stiffness under 30 minutes, crepitus, bony enlargement, reduced ROM, varus deformity.","NICE (2022): diagnose clinically if 45 or over, activity-related pain, and no or short morning stiffness."]},
    {h:"Assessment", p:["NPRS, WOMAC or KOOS; ROM, quadriceps strength, gait.","OARSI performance tests: 30-second chair stand, 40 m fast-paced walk, stair climb test.","Kellgren-Lawrence grade 0 to 4 on X-ray."]},
    {h:"Physiotherapy management", p:["Education and self-management.","Strengthening: quadriceps (SLR, sit-to-stand, mini squats), hip abductors.","Aerobic and mind-body exercise: walking, cycling, aquatic exercise, tai chi, yoga.","Weight loss if overweight; walking stick in the opposite hand; footwear advice.","Adjuncts for short-term relief: heat or ice, TENS, manual therapy alongside exercise."]},
    {h:"Conclusion", p:["Exercise and education are first-line for all patients, before and alongside any surgery."]}
  ],
  marking:[["Definition",1],["Pathophysiology and risk factors",1.5],["Clinical features and grading",1.5],["Assessment and outcome measures",2],["Physiotherapy management",3],["Diagram",0.5],["Conclusion",0.5]],
  tip:"Put 'Education, Exercise, Weight loss' in a box at the start of management. Draw a normal vs OA knee with labelled osteophytes and joint-space narrowing.",
  evidence:[["Structured land-based exercise","Strengthening, cardio, mind-body","Core"],["Education and self-management","For all patients","Core"],["Weight management","If overweight","Core"],["Topical NSAIDs (knee)","Medication; refer to doctor","1A"],["Arthroscopic lavage or debridement","Do not offer (NICE)","Avoid"]],
  evidenceSource:"OARSI 2019 guideline and NICE NG226 (2022)",
  outcomes:[["WOMAC","Pain, stiffness, function"],["KOOS","Knee-specific; five subscales"],["30-second chair stand","Lower limb strength"],["40 m fast-paced walk","Short-distance walking"],["Stair climb test","Stair function"]],
  recent:["GLA:D programme (Denmark): education plus neuromuscular exercise delivered by trained physiotherapists reduces pain and medication use at scale.","Skou et al. (NEJM 2015): total knee replacement followed by non-surgical care gave more pain relief than non-surgical care alone, but two-thirds of the non-surgical group did not have surgery by 1 year."],
  mnemonic:{word:"EWE", items:[["E","Education"],["W","Weight loss"],["E","Exercise"]], extra:"Walking stick goes in the opposite hand to the painful knee."},
  example:"A 60-year-old farmer has knee pain climbing to his roof and 10 minutes of stiffness each morning. The knee creaks on squatting and he takes 14 seconds for 5 sit-to-stands.",
  flags:["Hot, swollen, very painful joint with fever (infection)","Locking or giving way after injury (mechanical tear)","Night pain and weight loss (tumour)"],
  viva:[["Name the Kellgren-Lawrence grades.","0 none, 1 doubtful narrowing and possible osteophyte, 2 definite osteophyte, 3 moderate osteophytes and definite narrowing, 4 large osteophytes, marked narrowing and bone deformity."],["Why should the stick be held in the opposite hand?","It moves the centre of mass towards the painful side and reduces the adductor moment and load on the affected knee."],["Which performance tests does OARSI recommend?","30-second chair stand, 40 m fast-paced walk and stair climb test."]],
  refs:[
    {c:"Bannuru RR, et al. OARSI guidelines for the non-surgical management of knee, hip, and polyarticular osteoarthritis. Osteoarthritis Cartilage. 2019;27(11):1578-1589.", q:"OARSI guidelines non-surgical management knee osteoarthritis 2019"},
    {c:"NICE guideline NG226. Osteoarthritis in over 16s: diagnosis and management. 2022.", u:"https://www.nice.org.uk/guidance/ng226"},
    {c:"Skou ST, et al. A randomized, controlled trial of total knee replacement. N Engl J Med. 2015;373:1597-1606.", q:"Skou randomized controlled trial total knee replacement 2015"},
    {c:"Physiopedia: Knee Osteoarthritis.", u:"https://www.physio-pedia.com/Knee_Osteoarthritis"}
  ],
  keywords:"knee osteoarthritis exercise therapy"
},
{
  id:"lbp", title:"Non-specific low back pain", subject:"Musculoskeletal", region:"Spine", marks:10,
  simple:"Most back pain has no single serious cause. The pain is real and comes from the tissues and nervous system of the back, and it usually gets better. Staying active, exercise and confidence help more than rest or machines.",
  flow:["Patient with low back pain","Screen red flags (serious pathology)","Check for radicular signs (sciatica)","Stratify risk with STarT Back; note yellow flags","Advice to stay active and reassurance","Exercise, plus manual therapy or psychologically informed care as needed"],
  exam:[
    {h:"Definition", p:["Pain between the costal margins and the gluteal folds, with or without leg pain, not attributable to a specific cause such as fracture, infection, malignancy or inflammatory disease."]},
    {h:"Pathophysiology", p:["Multifactorial nociceptive input from disc, facet joints, ligaments and muscle.","In persistent pain, central sensitisation and altered motor control.","Biopsychosocial model: fear-avoidance, catastrophising and work factors drive disability."]},
    {h:"Classification", p:["Acute under 6 weeks, subacute 6 to 12 weeks, chronic over 12 weeks.","Risk: low, medium or high (STarT Back)."]},
    {h:"Assessment", p:["Red flags and yellow flags; neurological screen (myotomes, dermatomes, reflexes), SLR and slump.","Outcome measures: ODI, RMDQ, NPRS, FABQ."]},
    {h:"Physiotherapy management", p:["Reassurance, education and advice to stay active.","Exercise therapy: motor control, general strengthening, McKenzie, walking, yoga or Pilates.","Manual therapy only with exercise.","Cognitive functional therapy or combined physical and psychological programmes for high-risk patients.","Return-to-work planning; NICE advises against traction, ultrasound, TENS, interferential, belts and orthotics."]},
    {h:"Conclusion", p:["Screen out serious pathology, then build activity, strength and confidence."]}
  ],
  marking:[["Definition and classification",1],["Pathophysiology (biopsychosocial)",1.5],["Red and yellow flags",1.5],["Assessment and outcome measures",2],["Physiotherapy management",3],["Diagram",0.5],["Conclusion",0.5]],
  tip:"Write red flags first, then yellow flags. Draw a lumbar motion segment with disc, facet and nerve root. Name the STarT Back tool.",
  evidence:[["Exercise therapy (chronic LBP)","Reduces pain and disability","A"],["Thrust or non-thrust manual therapy","With exercise, acute and chronic","A/B"],["Pain neuroscience education","Combined with exercise","B"],["Traction, ultrasound, TENS, interferential","Do not offer (NICE NG59)","Avoid"]],
  evidenceSource:"George et al. 2021 JOSPT CPG and NICE NG59",
  outcomes:[["Oswestry Disability Index","Disability; MCID about 10 points"],["Roland-Morris (RMDQ)","Disability; MCID about 2 to 5 points"],["STarT Back","Risk of poor outcome"],["FABQ","Fear-avoidance beliefs"]],
  recent:["RESTORE trial (Kent et al., Lancet 2023): cognitive functional therapy gave larger, lasting improvements in disability than usual care for chronic low back pain.","Guidelines now favour active care and discourage imaging without red flags."],
  mnemonic:{word:"TUNA FISH", items:[["T","Trauma"],["U","Unexplained weight loss"],["N","Neurological deficit"],["A","Age over 50"],["F","Fever"],["I","IV drug use"],["S","Steroid use"],["H","History of cancer"]], extra:"Red flags for low back pain."},
  example:"A 30-year-old call-centre worker has had back pain for 3 weeks after lifting a gas cylinder. No leg symptoms, no red flags. He avoids bending because he believes his disc has 'slipped'.",
  flags:["Saddle anaesthesia, bladder or bowel change (cauda equina: emergency)","History of cancer, weight loss","Fever, IV drug use (infection)","Major trauma or osteoporosis (fracture)"],
  viva:[["Difference between red and yellow flags?","Red flags suggest serious pathology needing referral. Yellow flags are psychosocial factors that predict long-term disability."],["When is the SLR test positive?","Reproduction of radicular leg pain between about 30 and 70 degrees of hip flexion."],["Why avoid bed rest?","It delays recovery, increases deconditioning and reinforces fear-avoidance."]],
  refs:[
    {c:"NICE guideline NG59. Low back pain and sciatica in over 16s: assessment and management. 2016, updated 2020.", u:"https://www.nice.org.uk/guidance/ng59"},
    {c:"George SZ, et al. Interventions for the management of acute and chronic low back pain: revision 2021. J Orthop Sports Phys Ther. 2021;51(11):CPG1-CPG60.", q:"George interventions management acute chronic low back pain revision 2021"},
    {c:"Kent P, et al. Cognitive functional therapy with or without movement sensor biofeedback versus usual care for chronic, disabling low back pain (RESTORE). Lancet. 2023;401:1866-1877.", q:"RESTORE cognitive functional therapy chronic low back pain Lancet 2023"},
    {c:"Physiopedia: Low Back Pain.", u:"https://www.physio-pedia.com/Low_Back_Pain"}
  ],
  keywords:"non-specific low back pain exercise therapy"
},
{
  id:"acl", title:"ACL injury and rehabilitation", subject:"Sports", region:"Knee", marks:10,
  simple:"The anterior cruciate ligament stops the shin bone sliding forward and twisting under the thigh bone. It usually tears when an athlete lands or changes direction and the knee collapses inward. Rehabilitation rebuilds strength, control and confidence, with or without surgery.",
  flow:["Non-contact pivot or landing with knee valgus and rotation","Pop, haemarthrosis within hours, giving way","Lachman, anterior drawer, pivot shift; MRI confirms","Prehabilitation: settle effusion, full extension, quadriceps control","Reconstruction or rehab-only by shared decision","Criteria-based rehab and return to sport (9 months or more)"],
  exam:[
    {h:"Anatomy and function", p:["Runs from the posteromedial side of the lateral femoral condyle to the anterior intercondylar area of the tibia.","Two bundles: anteromedial and posterolateral.","Resists anterior tibial translation and rotatory instability."]},
    {h:"Mechanism and pathology", p:["Non-contact deceleration, pivoting or landing with valgus and rotation.","Poor healing because of the intra-articular synovial environment.","Associated injuries: meniscus, MCL, bone bruises; Segond fracture suggests ACL tear."]},
    {h:"Assessment", p:["Lachman (most sensitive), anterior drawer, pivot shift (most specific).","Effusion grading, ROM, quadriceps lag.","IKDC, KOOS, Lysholm, Tegner; hop test battery; ACL-RSI for psychological readiness."]},
    {h:"Physiotherapy management", p:["Phase 1: control effusion, full extension, quadriceps activation, patellar mobilisation, gait.","Phase 2: closed-chain strengthening; open-chain in a protected range (90 to 45 degrees) early after reconstruction.","Phase 3: neuromuscular training, balance, plyometrics, running, agility.","Phase 4: return to sport when strength and hop tests reach 90 percent or more limb symmetry and psychological readiness is good."]},
    {h:"Conclusion", p:["Rehabilitation is criteria-based, not only time-based, and reduces second ACL injury."]}
  ],
  marking:[["Anatomy and function",1.5],["Mechanism and pathology",1.5],["Special tests and assessment",2],["Phased rehabilitation",3.5],["Diagram",0.5],["Conclusion",1]],
  tip:"Draw the knee in sagittal view with ACL and PCL labelled. Present rehab as a 4-phase table with goals, exercises and criteria to progress.",
  evidence:[["Rehab with optional delayed reconstruction","Similar 2-year outcomes to early reconstruction (KANON)","RCT"],["Delay return to sport until 9 months and meet criteria","Lower reinjury risk (Delaware-Oslo cohort)","Cohort"],["Neuromuscular injury prevention programmes","Reduce ACL injury risk in athletes","SR"]],
  evidenceSource:"KANON trial, Delaware-Oslo ACL cohort, systematic reviews",
  outcomes:[["IKDC subjective form","Symptoms and function"],["KOOS","Five subscales incl. sport and QOL"],["Hop test battery","Limb symmetry index target 90 percent or more"],["ACL-RSI","Psychological readiness"]],
  recent:["Grindem et al. (BJSM 2016): each month of delay in return to sport up to 9 months cut reinjury risk by about 51 percent; passing return-to-sport criteria also lowered risk.","Interest in cross-bracing and ACL healing response is growing but is still early evidence."],
  mnemonic:{word:"3 P's", items:[["P","Pop"],["P","Pain"],["P","Puffy knee within hours"]], extra:"Lachman Leads (most sensitive); Pivot Proves (most specific)."},
  example:"A 19-year-old kabaddi player lands from a raid, feels a pop and the knee swells by evening. Lachman shows increased anterior translation with a soft end feel.",
  flags:["Locked knee that cannot fully extend (bucket-handle meniscal tear)","Calf pain and swelling after surgery (DVT)","Cold, numb foot after major trauma (knee dislocation with vascular injury)"],
  viva:[["Why is open-chain exercise limited to 90-45 degrees early after ACLR?","In that range quadriceps contraction produces less anterior tibial shear, so the graft is less strained."],["What is a Segond fracture?","An avulsion of the lateral tibial plateau, strongly associated with ACL tear."],["What is the 'unhappy triad'?","Combined ACL, MCL and meniscal injury from a valgus-rotation force."]],
  refs:[
    {c:"Frobell RB, et al. A randomized trial of treatment for acute anterior cruciate ligament tears. N Engl J Med. 2010;363(4):331-342.", q:"Frobell randomized trial acute anterior cruciate ligament tears 2010"},
    {c:"Grindem H, et al. Simple decision rules can reduce reinjury risk by 84% after ACL reconstruction: the Delaware-Oslo ACL cohort study. Br J Sports Med. 2016;50(13):804-808.", q:"Grindem simple decision rules reinjury ACL reconstruction Delaware-Oslo"},
    {c:"Filbay SR, Grindem H. Evidence-based recommendations for the management of anterior cruciate ligament (ACL) rupture. Best Pract Res Clin Rheumatol. 2019;33(1):33-47.", q:"Filbay Grindem evidence-based recommendations ACL rupture"},
    {c:"Physiopedia: Anterior Cruciate Ligament (ACL) Injury.", u:"https://www.physio-pedia.com/Anterior_Cruciate_Ligament_(ACL)_Injury"}
  ],
  keywords:"anterior cruciate ligament rehabilitation"
}
];
const BOOKS = window.BOOKS || {};
const LIB = [...LIB_BASE, ...(window.LIB_EXTRA || [])].map(prepTopic);

const QUIZ_BASE = [
  {q:"Which movement is lost most in the capsular pattern of the shoulder?", o:["Internal rotation","Abduction","External rotation","Flexion"], a:2, w:"Shoulder capsular pattern: external rotation > abduction > internal rotation."},
  {q:"Which structure's contracture best explains early loss of shoulder external rotation in frozen shoulder?", o:["Glenoid labrum","Coracohumeral ligament and rotator interval","Supraspinatus tendon","Acromioclavicular ligament"], a:1, w:"The coracohumeral ligament and rotator interval tighten in ER and are thickened in adhesive capsulitis."},
  {q:"According to the Kelley 2013 CPG, which intervention has Grade A evidence for short-term relief in adhesive capsulitis?", o:["Ultrasound","Corticosteroid injection","Shortwave diathermy","Rest in a sling"], a:1, w:"Intra-articular corticosteroid injection has Grade A evidence for short-term pain and function."},
  {q:"Which is NOT an OARSI-recommended performance test for knee OA?", o:["30-second chair stand","40 m fast-paced walk","Stair climb test","Berg Balance Scale"], a:3, w:"OARSI recommends the chair stand, 40 m fast-paced walk and stair climb test (plus others such as TUG)."},
  {q:"First-line treatment for every patient with knee osteoarthritis is:", o:["Arthroscopic washout","Exercise and education","Bed rest","Ultrasound therapy alone"], a:1, w:"OARSI and NICE recommend exercise and education for all, plus weight loss if needed."},
  {q:"Saddle anaesthesia with new bladder change in a back pain patient suggests:", o:["Facet joint pain","Cauda equina syndrome","Non-specific low back pain","Sacroiliac joint pain"], a:1, w:"This is a red flag for cauda equina syndrome and needs emergency referral."},
  {q:"NICE NG59 advises AGAINST which treatment for low back pain?", o:["Group exercise","Manual therapy with exercise","TENS","Psychological therapy with exercise"], a:2, w:"NICE does not recommend TENS, ultrasound, interferential therapy or traction for low back pain."},
  {q:"The most sensitive clinical test for an ACL tear is:", o:["Pivot shift","Lachman test","McMurray test","Valgus stress test"], a:1, w:"Lachman is the most sensitive. Pivot shift is the most specific."},
  {q:"A Segond fracture is most associated with:", o:["PCL tear","ACL tear","Patellar dislocation","Medial meniscus tear alone"], a:1, w:"A lateral tibial plateau avulsion (Segond) strongly suggests ACL rupture."},
  {q:"A common limb symmetry index target for return to sport after ACL reconstruction is:", o:["50 percent","70 percent","90 percent or more","No target needed"], a:2, w:"Strength and hop tests at 90 percent or more of the other limb are commonly used criteria."}
];
const QUIZ_POOL = [...QUIZ_BASE, ...LIB.flatMap(t => (t.mcq || []).map(([q, o, a, w]) => ({ q, o, a, w, t: t.title, s: t.subject })))];

/* Library topics: turn textbook refs into citations and add a typical marks split */
function prepTopic(t){
  const refs = (t.refs || []).map(r => {
    if (!r.b) return r;
    const bk = BOOKS[r.b];
    return bk ? { c: `${bk.a}. ${bk.t}. See: ${r.ch}.`, book: true } : { c: r.ch, book: true };
  });
  let marking = t.marking;
  if (!marking && (t.exam || []).length) {
    const raw = t.exam.map(x => [x.h, /manag|rehab|ponseti|technique|procedure|prescription|phases|stages|grades|patterns/i.test(x.h) ? 3 : 1]);
    raw.push(["Diagram or flowchart", 1]);
    const sum = raw.reduce((n, [, m]) => n + m, 0);
    marking = raw.map(([h, m]) => [h, Math.max(0.5, Math.round(m / sum * 10 * 2) / 2)]);
    const diff = 10 - marking.reduce((n, [, m]) => n + m, 0);
    const big = marking.reduce((b, r, i) => r[1] > marking[b][1] ? i : b, 0);
    marking[big][1] += diff;
  }
  const ei = /^Early Intervention/.test(t.subject || "");
  return { marks: 10, ...(ei ? { course: "PG Diploma in Early Intervention", uni: "Osmania University (with NIEPID, Secunderabad)" } : {}), ...t, refs, marking };
}

/* ================= helpers ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Only https links go into href, so a javascript: or data: address in library content can never run
const safeUrl = u => /^https:\/\//i.test(String(u ?? "").trim()) ? esc(String(u).trim()) : "#";
const pubmed = q => "https://pubmed.ncbi.nlm.nih.gov/?term=" + encodeURIComponent(q);
const physio = q => "https://www.physio-pedia.com/index.php?search=" + encodeURIComponent(q);
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "answer";
const store = {
  get(){ try { return JSON.parse(localStorage.getItem("la-saved") || "[]"); } catch { return []; } },
  set(v){ try { localStorage.setItem("la-saved", JSON.stringify(v)); return true; } catch { return false; } }
};
let sample = null, downloads = null, canImages = false, ctl = null, uid = 0;

/* ================= diagrams ================= */
const STAGES = ["Cause","What happens","Signs","Assess","Treat"];
const STAGE_RX = [/cause|risk|trauma|overload|injury|smok|genetic|infection|ageing|aging|idiopathic|congenital|unknown|preceding|anaesthesia|indication|pain present|excess/i,
  /patho|degenerat|inflamm|loss of|damage|compress|demyelin|tear|narrow|weak(en)?s|erodes|immune|irritation|herniat|deterior|ischaem|reduced lung|airflow|imbalance|interference|produce|cross/i,
  /sign|symptom|feature|pain on|tingl|numb|swelling|stiff|weakness|tremor|gait|deformit|delayed|night|first-step|painful arc|breathless|asymmetr|retained|atelect|morning|ascending|relapse/i,
  /assess|test|exam|screen|classif|grade|score|measure|x-ray|nerve conduction|monitor|identify|explain, position|choose|ask|ottawa|cluster/i,
  /treat|manage|exercise|rehab|training|splint|education|mobilis|strength|brace|surgery|cast|stretch|return|prevent|apply|record|progress|phase|weeks|day 0|use during|reassess|community|care|clear|routine|review/i];
const STAGE_MAP = {"frozen-shoulder":"112234","knee-oa":"011234","lbp":"233344","acl":"023444","subacromial-pain":"012344","tennis-elbow":"012344","carpal-tunnel":"012344","cervical-radiculopathy":"012334","lumbar-disc":"012334","ankylosing-spondylitis":"012234","rheumatoid-arthritis":"112234","tkr":"044444","thr":"044444","plantar-heel-pain":"012344","ankle-sprain":"012344","pfps":"002344","scoliosis":"012344","osteoporosis":"011234","stroke":"014344","parkinsons":"012234","sci":"013444","gbs":"012344","ms":"112234","bells-palsy":"122344","brachial-plexus":"032344","cp":"012344","dmd":"012244","ctev":"013444","copd":"011234","cardiac-rehab":"044344","airway-clearance":"134444","postop-chest":"011444","falls":"334444","pain-science":"011244"};
const PROCESS = new Set(["gait-cycle","pnf","mmt","goniometry","tens","ultrasound","ift","maitland-grades","fitt","brunnstrom","levels-evidence"]);
function stagesOf(a){
  const flow = a.flow || [];
  if (PROCESS.has(a.id) || a.stages === "steps") return null;
  if (typeof a.stages === "string" && a.stages.length === flow.length) return [...a.stages].map(Number);
  if (STAGE_MAP[a.id]) return [...STAGE_MAP[a.id]].map(Number);
  let prev = 0;
  return flow.map((f, i) => {
    let k = STAGE_RX.findIndex(r => r.test(f));
    if (k < 0) k = Math.min(4, Math.floor(i / flow.length * 5));
    k = Math.max(prev, k); prev = k; return k;
  });
}
const short = (t, n = 6) => { let x = String(t).split(/ \(|: |; |, (?=[a-z])/)[0]; const w = x.split(" "); return w.length > n ? w.slice(0, n).join(" ") + "..." : x; };
function glanceData(a){
  const sec = (a.exam||[]).find(x => /feature|clinical|types|stages|grades|phases|mechanism|principle|hierarchy|patterns/i.test(x.h)) || (a.exam||[])[1] || {p:[]};
  const ev = a.evidence || [], bad = r => /avoid|negative|no better|worse|not recommended|little or no/i.test(r[1] + " " + r[2]);
  return [
    ["n-feat", sec.h || "Key points", (sec.p||[]).slice(0, 4).map(x => short(x, 7))],
    ["n-ass", "Assess with", (a.outcomes||[]).slice(0, 4).map(o => short(o[0], 5))],
    ["n-tx", "Best evidence", ev.filter(r => !bad(r)).slice(0, 4).map(r => short(r[0], 6))],
    ["n-avoid", "Avoid or limited", ev.filter(bad).slice(0, 3).map(r => short(r[0], 6))],
    ["n-flag", "Refer if", (a.flags||[]).slice(0, 3).map(f => short(f, 6))],
    ["n-mem", "Remember", a.mnemonic && a.mnemonic.word ? [a.mnemonic.word] : []]
  ].filter(n => n[2].length);
}

/* ================= writing for the marks ================= */
const PATTERNS = {
  "Osmania University (with NIEPID, Secunderabad)": "PG Diploma in Early Intervention: each theory paper is 3 hours, 60 marks external plus 20 internal. Write long answers with definition, types, core content, identification, early intervention and the family's role.",
  "Rajiv Gandhi University of Health Sciences, Karnataka": "RGUHS MPT (2020): four theory papers of 3 hours and 100 marks, each with 10 long essays of 10 marks and no choice. Plan each 10-mark answer in about 15 minutes: definition, key points, a diagram or flowchart, evidence and a short conclusion.",
  "Maharashtra University of Health Sciences, Nashik": "MUHS BPTh (competency-based, 2022): long answer (LAQ), short answer (SAQ) and MCQ questions with internal assessment and OSCE or OSPE practicals. Check the MUHS paper pattern for your batch.",
  "RGUHS (Karnataka)": "RGUHS MPT (2020): four theory papers of 3 hours and 100 marks, each with 10 long essays of 10 marks and no choice. Plan each 10-mark answer in about 15 minutes: definition, key points, a diagram or flowchart, evidence and a short conclusion. For BPT papers, check the RGUHS BPT pattern for your batch.",
  "MUHS (Maharashtra)": "MUHS BPTh (competency-based, 2022): long answer (LAQ), short answer (SAQ) and MCQ questions with internal assessment and OSCE or OSPE practicals. MUHS MPT (2019): four 100-mark papers, each with two 30-mark long answers (choose one of two) and four of five 10-mark short answers. Check the MUHS paper pattern for your batch.",
  "Tamil Nadu Dr. M.G.R. Medical University": "Dr. MGR BPT papers: 10 x 2-mark short answers, 10 x 5-mark short notes and 2 x 15-mark essays (3 hours, 100 marks). MPT (2018-19): 2 x 20-mark essays and 10 x 6-mark short notes."
};
function scaleMarking(a, n){
  const total = a.marking.reduce((t, [, m]) => t + (+m || 0), 0) || 1;
  const rows = a.marking.map(([p, m]) => [p, Math.max(0.5, Math.round((+m || 0) / total * n * 2) / 2)]);
  const diff = n - rows.reduce((t, [, m]) => t + m, 0), big = rows.reduce((b, r, i) => r[1] > rows[b][1] ? i : b, 0);
  rows[big][1] += diff; return rows;
}
function writeGuide(a, n){
  const ex = a.exam || [], def = ((ex[0] || {}).p || [])[0] || a.simple;
  const feat = (ex.find(x => /feature|clinical|types|stages|grades|phases|principle|mechanism/i.test(x.h)) || ex[1] || {p: []}).p || [];
  const man = (ex.find(x => /manag|rehab|treatment|programme|prescription|technique/i.test(x.h)) || {p: []}).p || [];
  const bar = rows => `<div class="markbar">${rows.map(([p, m]) => `<div class="markrow"><span>${esc(p)}</span><b>${esc(m)}</b><span class="bar"><i style="width:${Math.round(m / n * 100)}%"></i></span></div>`).join("")}</div>`;
  const pat = PATTERNS[a.uni || ($("#uni") && $("#uni").value)] || "";
  let h;
  if (n === 2) h = `<p><strong>Short answer (3-4 lines).</strong> Definition plus two key points. No diagram needed.</p>${bar([["Definition", 1], ["Two key points", 1]])}<div class="model"><h5>Model answer</h5><p>${esc(def)}</p><ul class="b">${feat.slice(0, 2).map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
  else if (n <= 6) h = `<p><strong>Short note (about one page).</strong> Definition, ${n === 6 ? "4-5" : "3-4"} key points, a small flowchart or labelled diagram${n === 6 ? ", and one line of evidence" : ""}.</p>${bar(n === 6 ? [["Definition", 1], ["Key points", 2], ["Management", 1.5], ["Diagram", 1], ["Evidence", 0.5]] : [["Definition", 1], ["Key points", 2], ["Management", 1], ["Diagram or flowchart", 1]])}<div class="model"><h5>Model short note</h5><p>${esc(def)}</p><ul class="b">${feat.slice(0, 3).concat(man.slice(0, n === 6 ? 2 : 1)).map(x => `<li>${esc(x)}</li>`).join("")}</ul>${a.mnemonic && a.mnemonic.word ? `<p class="small">Memory trick: ${esc(a.mnemonic.word)}</p>` : ""}${n === 6 && (a.evidence || [])[0] ? `<p class="small">Evidence: ${esc(a.evidence[0][0])}, ${esc(a.evidence[0][1]).toLowerCase()}.</p>` : ""}</div>`;
  else h = `<p><strong>${n === 20 ? "MPT long essay" : "Long essay"} (${n === 20 ? "5-6" : "4-5"} pages).</strong> Use every heading in the exam answer above, draw the flowchart and one labelled diagram, give management in phases with dosage${n === 20 ? ", and add evidence grades, outcome measures, recent advances and references" : ", and finish with a conclusion"}.</p>${bar(scaleMarking(a, n))}`;
  return h + (pat ? `<p class="small" style="margin-top:10px">${esc(pat)}</p>` : `<p class="small" style="margin-top:10px">Typical split for Indian health science university papers. Check your syllabus and past papers.</p>`);
}

/* ================= answer rendering ================= */
const SAFETY = "For study and exam revision only, not medical advice. Doses, schedules, drug and electrotherapy parameters and guidelines change over time: check them against current official guidance (MoHFW, WHO, NICE, your university) and a qualified clinician before using them with a patient.";
function renderAnswer(a, opts = {}){
  const id = "a" + (++uid);
  const marksLabel = a.marks ? a.marks + " marks" : "Full";
  const S = [];
  const add = (key, label, html) => { if (html) S.push({key, label, html}); };
  add("simple","Simple", `<p class="simple">${esc(a.simple)}</p>`);
  const R = (window.RELATE || {})[a.id];
  if (R) add("relate","Like a friend", `<p class="notexam">${svgI("spark")} For understanding only. Do not write this in your exam: examiners want the proper terms from "How to write it in the exam".</p><p class="relate">${esc(R.r)}</p>${R.b ? `<p class="small breaks"><b>Where the comparison stops:</b> ${esc(R.b.replace(/^The analogy breaks because\s*/i, ""))}</p>` : ""}`);
  if ((a.flow||[]).length) {
    const st = stagesOf(a), used = st ? [...new Set(st)].sort() : [];
    const SK = ["flag","violet","saffron","primary","mint"], SI = ["bolt","gear","eye","search","treat"];
    add("flow","Flowchart", `<div class="path-top">${used.length ? `<p class="strip">${used.map(k=>`<span style="--c:var(--${SK[k]})">${svgI(SI[k])}${STAGES[k]}</span>`).join("")}</p>` : ""}<button type="button" class="ghost testme" aria-pressed="false">Test me</button></div><ol class="path">${a.flow.map((f,i)=>{ const k = st ? st[i] : null; return `<li style="--c:var(--${k===null?"primary":SK[k]})"><span class="node">${svgI(k===null?"spark":SI[k])}</span><div class="step"><span class="no">${String(i+1).padStart(2,"0")}</span><span class="stg">${k===null?"Step "+(i+1):STAGES[k]}</span><p>${esc(f)}</p></div></li>`; }).join("")}</ol><p class="small recall-note" hidden>Recall each step in your head, then tap it to check.</p>`);
  }
  const gl = glanceData(a);
  if (gl.length >= 3) add("glance","Diagram", `<div class="glance"><div class="hub">${esc(a.title)}</div>${gl.map(([c,h,items])=>`<div class="node ${c}"><h4>${esc(h)}</h4><ul>${items.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>`);
  if ((a.exam||[]).length) add("exam","Exam answer", `<div class="exam">${a.exam.map(s=>`<h4>${esc(s.h)}</h4><ul class="b">${(s.p||[]).map(p=>`<li>${esc(p)}</li>`).join("")}</ul>`).join("")}</div>${a.tip?`<p class="tip"><strong>For full marks: </strong>${esc(a.tip)}</p>`:""}`);
  if ((a.marking||[]).length) {
    const opts = [2, 5, 6, 15, 20], start = opts.includes(+a.marks) && a.marks !== 10 ? +a.marks : opts.includes(marks) ? marks : 15;
    add("marks","Marks", `<div class="seg wfor" role="group" aria-label="Write it for">${opts.map(n=>`<button type="button" data-w="${n}" aria-pressed="${n===start}">${n} marks</button>`).join("")}</div><div class="wguide">${writeGuide(a, start)}</div>`);
  }
  const ev = a.evidence||[], oc = a.outcomes||[], rc = a.recent||[];
  if (ev.length || oc.length || rc.length || a.patho) {
    let h = "";
    if (ev.length) h += `<h4>Evidence summary</h4><div class="tbl" tabindex="0" role="region" aria-label="Evidence summary table"><table><thead><tr><th>Intervention</th><th>Effect</th><th>Grade</th></tr></thead><tbody>${ev.map(([i,e,g])=>`<tr><td>${esc(i)}</td><td>${esc(e)}</td><td><span class="grade">${esc(g)}</span></td></tr>`).join("")}</tbody></table></div>${a.evidenceSource?`<p class="small" style="margin-top:6px">Source: ${esc(a.evidenceSource)}</p>`:""}`;
    if (oc.length) h += `<h4>Outcome measures</h4><div class="tbl" tabindex="0" role="region" aria-label="Outcome measures table"><table><thead><tr><th>Measure</th><th>What it shows</th></tr></thead><tbody>${oc.map(([n,u])=>`<tr><td><strong>${esc(n)}</strong></td><td>${esc(u)}</td></tr>`).join("")}</tbody></table></div>`;
    if (rc.length) h += `<h4>Recent advances</h4><ul class="b">${rc.map(r=>`<li>${esc(r)}</li>`).join("")}</ul>`;
    add("adv","Advanced", `<div class="adv">${h}</div>`);
  }
  const m = a.mnemonic || {};
  if (m.word) add("mem","Memory trick", `<p class="mnem">${esc(m.word)}</p>${(m.items||[]).length?`<ul class="mnem-list">${m.items.map(([k,v])=>`<li><b>${esc(k)}</b> ${esc(v)}</li>`).join("")}</ul>`:""}${m.extra?`<p class="small" style="margin-top:8px">${esc(m.extra)}</p>`:""}`);
  if (a.example) add("ex","Example", `<p>${esc(a.example)}</p>`);
  if (R && R.p) add("play","Think and play", `<div class="play"><p>${esc(R.p)}</p><p class="small">A thinking game to spark new ideas. Discuss, draw, design or observe. Never try treatments or tests on people.</p></div>`);
  if ((a.flags||[]).length) add("flags","Red flags", `<div class="flags"><h3>Refer, do not treat</h3><ul class="b">${a.flags.map(f=>`<li>${esc(f)}</li>`).join("")}</ul></div>`);
  if ((a.viva||[]).length) add("viva","Viva", `<div class="viva">${a.viva.map(([q,ans])=>`<details><summary>${esc(q)}</summary><p>${esc(ans)}</p></details>`).join("")}</div>`);
  const kw = a.keywords || a.title;
  add("refs","References", `${(a.refs||[]).length?`<ol class="refs">${a.refs.map(r=>r.book?`<li>${esc(r.c)} <span class="pill tag">Textbook</span></li>`:`<li>${esc(r.c)} (${r.u?`<a href="${safeUrl(r.u)}" target="_blank" rel="noopener">open</a>`:`<a href="${pubmed(r.q||r.c)}" target="_blank" rel="noopener">find on PubMed</a>`})</li>`).join("")}</ol>`:""}
    <p class="small" style="margin-top:8px">Read more: <a href="${pubmed(kw)}" target="_blank" rel="noopener">PubMed</a> · <a href="${physio(kw)}" target="_blank" rel="noopener">Physiopedia</a></p>
    ${opts.ai?`<p class="small" style="margin-top:6px">AI-written answer. Check each reference on PubMed before quoting it.</p>`:""}`);
  const labels = {relate:"Understand it like a friend",play:"Think and play",simple:"In simple words",flow:"Flowchart: draw this in your answer",glance:"Diagram at a glance",exam:"How to write it in the exam",marks:"Write it for your marks",adv:"Advanced: evidence and research",mem:"Memory trick",ex:"Real-life example",flags:"Red flags",viva:"Viva questions",refs:"References"};

  const el = document.createElement("article");
  el.className = "sheet"; el.style.setProperty("--sc", subjOf(a.subject)[0]); if (a.id) el.dataset.id = a.id;
  el.innerHTML = `
    <div class="memory">${icoHTML(a.subject)}<div><small>${esc(a.subject || "Topic")}</small>${a.mnemonic && a.mnemonic.word ? `<div class="word">${esc(a.mnemonic.word)}</div><div class="hint">Memory key. Picture this colour and symbol whenever you revise ${esc((a.subject || "this subject").replace(/^Early Intervention: /, ""))}.</div>` : `<div class="hint">Picture this colour and symbol whenever you revise ${esc((a.subject || "this subject").replace(/^Early Intervention: /, ""))}.</div>`}</div></div>
    <div class="sheet-head">
      <div class="meta"><span class="pill marks">${esc(marksLabel)}</span>${a.qtype?`<span class="pill">${esc(a.qtype)}</span>`:""}${a.course?`<span class="pill">${esc(a.course)}</span>`:""}${a.subject?`<span class="pill tag">${esc(a.subject)}</span>`:""}${a.lang&&a.lang!=="English"?`<span class="pill">${esc(a.lang)}</span>`:""}${opts.badge?`<span class="pill ok">${esc(opts.badge)}</span>`:""}</div>
      <h2>${esc(a.title)}</h2>
      <button type="button" class="ghost focus-btn" aria-pressed="false">Focus mode</button>
    </div>
    <p class="safety" role="note"><b>Safety:</b> ${esc(SAFETY)}${a.checked ? `<br><b>Checked:</b> ${esc(a.checked)}` : ""}</p>
    <nav class="jump" aria-label="Sections">${S.map(s=>`<a href="#${id}-${s.key}">${esc(s.label)}</a>`).join("")}</nav>
    ${S.map(s=>`<section class="sec" id="${id}-${s.key}"><h3>${esc(labels[s.key])}</h3>${s.html}</section>`).join("")}
    <section class="sec" data-re hidden><h3 data-re-title>Explained again</h3><div class="reexplain"></div></section>
    <div class="actions"></div>`;
  const wf = el.querySelector(".wfor");
  if (wf) wf.addEventListener("click", e => { const b = e.target.closest("[data-w]"); if (!b) return; wf.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false")); el.querySelector(".wguide").innerHTML = writeGuide(a, +b.dataset.w); });
  const tm = el.querySelector(".testme");
  if (tm) tm.onclick = () => { const on = tm.getAttribute("aria-pressed") !== "true"; tm.setAttribute("aria-pressed", on); tm.textContent = on ? "Show all" : "Test me"; el.querySelectorAll(".path li").forEach(li => li.classList.toggle("hide", on)); el.querySelector(".recall-note").hidden = !on; };
  el.querySelectorAll(".path li").forEach(li => li.addEventListener("click", () => li.classList.remove("hide")));
  el.querySelector(".focus-btn").onclick = () => focusEl === el ? exitFocus() : enterFocus(el);
  el.querySelectorAll(".jump a").forEach(l => l.addEventListener("click", e => { e.preventDefault(); el.querySelector(l.getAttribute("href")).scrollIntoView({behavior:"smooth",block:"start"}); }));

  const actions = el.querySelector(".actions");
  if (a.id && LIB.some(t => t.id === a.id)) {
    if (!opts.badge) studied(a.id);
    const on = !!prog.get().learned[a.id], lb = document.createElement("button");
    lb.className = "ghost learn-btn"; lb.type = "button"; lb.setAttribute("aria-pressed", on ? "true" : "false");
    lb.textContent = on ? "Learned" : "Mark as learned"; lb.onclick = () => toggleLearned(a.id, lb);
    actions.append(lb);
  }
  if (downloads) {
    const d = document.createElement("button"); d.className = "primary saff"; d.type = "button";
    d.textContent = isLatin(a.lang) ? "Download PDF" : "Download for offline";
    d.onclick = () => downloadAnswers([a], slug(a.title), d);
    actions.append(d);
  }
  if (opts.savable) {
    const s = document.createElement("button"); s.className = "primary"; s.type = "button"; s.textContent = "Save to library";
    s.onclick = () => { const saved = store.get(); saved.unshift({...a, id:"saved-"+Date.now(), saved:true}); s.textContent = store.set(saved.slice(0,100)) ? "Saved to library" : "Could not save on this device"; s.disabled = true; renderLib(); };
    actions.append(s);
  }
  if (sample) {
    [["Explain more simply","Explain this again in much simpler words for a first-year student, in short sentences, keeping the key exam terms."],
     ["Tell it as a story","Explain this as a short, memorable story or analogy from everyday life in India, then list the 3 facts the story teaches."],
     ["Revision table","Turn this into a compact revision table in plain text (use | between columns), then 5 one-line high-yield points."],
     ["5 more viva questions","Write 5 more viva questions an Indian BPT examiner would ask on this topic, each with a 1-2 line model answer."]]
     .forEach(([label, instr]) => {
       const b = document.createElement("button"); b.className = "ghost"; b.type = "button"; b.textContent = label;
       b.onclick = () => reExplain(el, a, label, instr);
       actions.append(b);
     });
  }
  if (!actions.children.length) actions.remove();
  return el;
}

/* ================= downloads (PDF / HTML) ================= */
function isLatin(lang){ return !lang || ["English"].includes(lang); }
function ascii(s){
  return String(s ?? "").replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,"-").replace(/→/g,"->").replace(/≥/g,">=").replace(/≤/g,"<=").replace(/…/g,"...").replace(/[^\x09\x0a\x0d\x20-\x7e -ÿ]/g,"");
}
function buildPdf(list){
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit:"pt", format:"a4" });
  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), M = 48, CW = W - M*2;
  let y = M;
  const need = h => { if (y + h > H - M) { doc.addPage(); y = M; } };
  const text = (t, size=10.5, style="normal", color=[25,30,50], indent=0, gap=4) => {
    doc.setFont("helvetica", style); doc.setFontSize(size); doc.setTextColor(...color);
    const lines = doc.splitTextToSize(ascii(t), CW - indent);
    lines.forEach(l => { need(size*1.35); doc.text(l, M + indent, y + size); y += size*1.35; });
    y += gap;
  };
  const head = t => { y += 6; need(30); doc.setDrawColor(47,79,224); doc.setLineWidth(1.2); doc.line(M, y, M+28, y); y += 8; text(t.toUpperCase(), 9, "bold", [47,79,224], 0, 2); };
  const bullet = t => text("- " + t, 10.5, "normal", [25,30,50], 10, 1);
  list.forEach((a, i) => {
    if (i > 0) { doc.addPage(); y = M; }
    text("LEARN ANYWHERE  |  free learning for every student", 8, "bold", [184,110,0], 0, 6);
    text(a.title, 20, "bold", [18,26,51], 0, 2);
    text([a.marks ? a.marks + " marks" : "", a.qtype, a.subject, a.uni].filter(Boolean).join("  |  "), 9, "normal", [89,98,127], 0, 4);
    text("Safety: " + SAFETY + (a.checked ? " Checked: " + a.checked : ""), 8.5, "italic", [150,60,20], 0, 8);
    head("In simple words"); text(a.simple);
    if ((a.flow||[]).length){
      head("Flowchart");
      const st = stagesOf(a), COL = [[196,60,49],[112,72,200],[184,110,0],[47,79,224],[11,138,109]];
      a.flow.forEach((f, k) => {
        doc.setFont("helvetica","normal"); doc.setFontSize(10);
        const lines = doc.splitTextToSize(ascii(f), CW - 120), h = 16 + lines.length * 12;
        need(h + 16);
        const c = COL[st ? st[k] : 3], x = M + 40, w = CW - 80;
        doc.setFillColor(246,248,253); doc.setDrawColor(...c); doc.setLineWidth(1); doc.roundedRect(x, y, w, h, 6, 6, "FD");
        doc.setFillColor(...c); doc.rect(x, y, 4, h, "F");
        doc.circle(x + 20, y + h/2, 9, "F"); doc.setTextColor(255,255,255); doc.setFont("helvetica","bold"); doc.setFontSize(9); doc.text(String(k+1), x + 20, y + h/2 + 3, {align:"center"});
        doc.setTextColor(...c); doc.setFontSize(7); doc.text((st ? STAGES[st[k]] : "Step " + (k+1)).toUpperCase(), x + 38, y + 11);
        doc.setTextColor(25,30,50); doc.setFont("helvetica","normal"); doc.setFontSize(10); doc.text(lines, x + 38, y + 23);
        y += h;
        if (k < a.flow.length - 1) { doc.setDrawColor(150,158,185); doc.setLineWidth(1.2); doc.line(x + 20, y, x + 20, y + 12); doc.setFillColor(150,158,185); doc.triangle(x + 16, y + 9, x + 24, y + 9, x + 20, y + 14, "F"); y += 14; }
      });
      y += 6;
    }
    const gl = glanceData(a);
    if (gl.length >= 3){
      head("Diagram at a glance");
      const GC = {"n-feat":[184,110,0],"n-ass":[47,79,224],"n-tx":[11,138,109],"n-avoid":[110,118,140],"n-flag":[196,60,49],"n-mem":[112,72,200]};
      doc.setFont("helvetica","bold"); doc.setFontSize(11);
      const tl = doc.splitTextToSize(ascii(a.title), CW - 120), th = 14 + tl.length * 13;
      need(th + 20); doc.setFillColor(21,32,90); doc.roundedRect(M + 60, y, CW - 120, th, 8, 8, "F"); doc.setTextColor(243,245,255); doc.text(tl, W/2, y + 18, {align:"center"}); y += th + 10;
      const cw = (CW - 12) / 2;
      for (let i = 0; i < gl.length; i += 2) {
        const pair = gl.slice(i, i + 2).map(([c, h, items]) => { doc.setFont("helvetica","normal"); doc.setFontSize(9.5); const ls = items.flatMap(t => doc.splitTextToSize("- " + ascii(t), cw - 16)); return {c, h, ls, hh: 24 + ls.length * 11.5}; });
        const rh = Math.max(...pair.map(p => p.hh)); need(rh + 10);
        pair.forEach((p, j) => {
          const x = M + j * (cw + 12), c = GC[p.c] || [47,79,224];
          doc.setDrawColor(219,225,239); doc.setFillColor(255,255,255); doc.roundedRect(x, y, cw, rh, 6, 6, "FD"); doc.setFillColor(...c); doc.rect(x + 1, y, cw - 2, 3.5, "F");
          doc.setFont("helvetica","bold"); doc.setFontSize(8); doc.setTextColor(...c); doc.text(ascii(p.h).toUpperCase(), x + 8, y + 16);
          doc.setFont("helvetica","normal"); doc.setFontSize(9.5); doc.setTextColor(25,30,50); doc.text(p.ls, x + 8, y + 29);
        });
        y += rh + 10;
      }
    }
    if ((a.exam||[]).length){ head("How to write it in the exam"); a.exam.forEach(s=>{ text(s.h, 11.5, "bold", [18,26,51], 0, 1); (s.p||[]).forEach(bullet); y += 3; }); if (a.tip) text("For full marks: " + a.tip, 10, "italic", [140,85,0]); }
    if ((a.marking||[]).length){ head("How marks are usually given"); a.marking.forEach(([p,m])=>bullet(p + ": " + m + " marks")); }
    if ((a.evidence||[]).length){ head("Evidence summary"); a.evidence.forEach(([iv,e,g])=>bullet(iv + " - " + e + " [" + g + "]")); if (a.evidenceSource) text("Source: " + a.evidenceSource, 9, "italic", [89,98,127]); }
    if ((a.outcomes||[]).length){ head("Outcome measures"); a.outcomes.forEach(([n,u])=>bullet(n + ": " + u)); }
    if ((a.recent||[]).length){ head("Recent advances"); a.recent.forEach(bullet); }
    if (a.mnemonic && a.mnemonic.word){ head("Memory trick"); text(a.mnemonic.word, 14, "bold", [47,79,224], 0, 2); (a.mnemonic.items||[]).forEach(([k,v])=>bullet(k + " - " + v)); if (a.mnemonic.extra) text(a.mnemonic.extra, 10, "italic"); }
    if (a.example){ head("Real-life example"); text(a.example); }
    if ((a.flags||[]).length){ head("Red flags: refer, do not treat"); a.flags.forEach(bullet); }
    if ((a.viva||[]).length){ head("Viva questions"); a.viva.forEach(([q,ans])=>{ text("Q. " + q, 10.5, "bold", [18,26,51], 0, 0); text("A. " + ans, 10.5, "normal", [25,30,50], 10, 4); }); }
    if ((a.refs||[]).length){ head("References"); a.refs.forEach((r,k)=>text((k+1)+". "+r.c + (r.u ? " " + r.u : ""), 9.5, "normal", [25,30,50], 6, 2)); }
  });
  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++){ doc.setPage(p); doc.setFont("helvetica","normal"); doc.setFontSize(8); doc.setTextColor(140,145,165); doc.text("Learn Anywhere  |  study aid, not medical advice  |  page " + p + " of " + pages, M, H - 24); }
  return doc.output("blob");
}
function buildHtml(list){
  const css = "body{font:16px/1.6 system-ui,sans-serif;max-width:760px;margin:0 auto;padding:24px 16px;color:#121a33}h1{font-size:1.6rem}h2{font-size:.8rem;text-transform:uppercase;letter-spacing:.08em;color:#2f4fe0;margin-top:22px}h3{font-size:1rem;margin:12px 0 4px}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #dde;padding:6px;text-align:left}.m{color:#59627f;font-size:.9rem}hr{margin:40px 0}";
  const li = arr => "<ul>" + arr.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>";
  const body = list.map(a => `<article><p class="m">Learn Anywhere</p><h1>${esc(a.title)}</h1><p class="m">${esc([a.marks ? a.marks + " marks" : "", a.qtype, a.subject, a.uni, a.lang].filter(Boolean).join(" | "))}</p><p class="m"><b>Safety:</b> ${esc(SAFETY)}${a.checked ? " Checked: " + esc(a.checked) : ""}</p>
    <h2>In simple words</h2><p>${esc(a.simple)}</p>
    ${(a.flow||[]).length?`<h2>Flowchart</h2><ol>${(st=>a.flow.map((f,i)=>`<li><small>${st?STAGES[st[i]]:"Step "+(i+1)}</small><br>${esc(f)}</li>`).join(""))(stagesOf(a))}</ol>`:""}
    ${(a.exam||[]).length?`<h2>Exam answer</h2>${a.exam.map(s=>`<h3>${esc(s.h)}</h3>${li(s.p||[])}`).join("")}${a.tip?`<p><strong>For full marks:</strong> ${esc(a.tip)}</p>`:""}`:""}
    ${(a.marking||[]).length?`<h2>Marks</h2>${li(a.marking.map(([p,m])=>p+": "+m))}`:""}
    ${(a.evidence||[]).length?`<h2>Evidence</h2><table>${a.evidence.map(([i,e,g])=>`<tr><td>${esc(i)}</td><td>${esc(e)}</td><td>${esc(g)}</td></tr>`).join("")}</table>`:""}
    ${(a.outcomes||[]).length?`<h2>Outcome measures</h2>${li(a.outcomes.map(([n,u])=>n+": "+u))}`:""}
    ${(a.recent||[]).length?`<h2>Recent advances</h2>${li(a.recent)}`:""}
    ${a.mnemonic&&a.mnemonic.word?`<h2>Memory trick</h2><p><strong>${esc(a.mnemonic.word)}</strong></p>${li((a.mnemonic.items||[]).map(([k,v])=>k+" - "+v))}<p>${esc(a.mnemonic.extra||"")}</p>`:""}
    ${a.example?`<h2>Example</h2><p>${esc(a.example)}</p>`:""}
    ${(a.flags||[]).length?`<h2>Red flags</h2>${li(a.flags)}`:""}
    ${(a.viva||[]).length?`<h2>Viva</h2>${a.viva.map(([q,x])=>`<h3>${esc(q)}</h3><p>${esc(x)}</p>`).join("")}`:""}
    ${(a.refs||[]).length?`<h2>References</h2><ol>${a.refs.map(r=>`<li>${esc(r.c)}${r.u?` ${esc(r.u)}`:""}</li>`).join("")}</ol>`:""}
  </article>`).join("<hr>");
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(list.length===1?list[0].title:"Learn Anywhere library")}</title><style>${css}</style></head><body>${body}</body></html>`;
}
// jsPDF (360 KB) loads on the first download only; the service worker keeps it for offline use
let pdfLib = null;
function loadPdfLib(){
  if (window.jspdf) return Promise.resolve();
  return pdfLib = pdfLib || new Promise((ok, fail) => {
    const s = document.createElement("script"); s.src = "vendor/jspdf.umd.min.js";
    s.onload = ok; s.onerror = () => { pdfLib = null; s.remove(); fail(new Error("pdf_unavailable")); };
    document.head.append(s);
  });
}
async function downloadAnswers(list, name, btn, statusEl){
  const label = btn.textContent; btn.disabled = true; btn.textContent = "Preparing...";
  const say = t => { if (statusEl) statusEl.textContent = t; else btn.textContent = t; };
  try {
    const latin = list.every(a => isLatin(a.lang));
    if (latin) await loadPdfLib().catch(() => {});
    let file;
    if (latin && window.jspdf) file = { filename: name + ".pdf", data: buildPdf(list) };
    else file = { filename: name + ".html", data: buildHtml(list) };
    await downloads.save(file);
    say(file.filename.endsWith(".pdf") ? "Downloaded" : "Downloaded (opens in any browser, works offline)");
  } catch (e) {
    const c = e && e.code;
    say(c === "declined" ? "Download cancelled" : c === "rate_limited" ? "Wait a moment and try again" : "Could not make the file. Try again, or use your browser's Print option to save as PDF.");
  } finally {
    setTimeout(() => { btn.disabled = false; btn.textContent = label; }, statusEl ? 0 : 2500);
  }
}

/* ================= AI ================= */
const SCHEMA = `Return ONLY JSON with this exact shape (no markdown):
{"title": string, "subject": string (e.g. Musculoskeletal, Neurology, Cardio-respiratory, Sports, Paediatrics),
 "simple": string (2-3 plain sentences a first-year student understands),
 "flow": string[] (5-7 short steps from cause/mechanism to management, each under 15 words),
 "exam": [{"h": heading, "p": string[] bullet points}],
 "tip": string (how to present for full marks: diagram to draw, keywords to underline, table to make),
 "marking": [[part name, marks as number]] (typical split that sums to the total marks),
 "evidence": [[intervention, effect, grade or level e.g. "A", "B", "1A", "RCT", "SR", "Avoid"]] (3-6 rows, from named guidelines or systematic reviews),
 "evidenceSource": string (which guideline or reviews the grades come from),
 "outcomes": [[measure name, what it measures and MCID if well established]] (3-5 rows),
 "recent": string[] (1-3 recent advances or landmark trials with author and year),
 "mnemonic": {"word": string, "items": [[letter, meaning]], "extra": string},
 "example": string (realistic Indian patient case),
 "flags": string[] (red flags needing referral; [] if not relevant),
 "viva": [[question, model answer]] (3-5),
 "refs": [{"c": full citation, "q": short PubMed search phrase}] (3-6),
 "keywords": string (PubMed search phrase)}`;

function sizeRule(m, qt){
  if (qt === "Viva") return "Viva preparation: keep 'exam' short (3 headings), and give 6-8 viva questions with crisp model answers.";
  if (qt === "Practical / OSCE") return "Practical/OSCE: 'exam' should be a step-by-step examination or technique procedure (patient position, therapist position, hand placement, procedure, interpretation), with 4-6 headings.";
  return ({2:"2 marks: 'exam' = definition plus 2-3 key bullets only; flow 3-4 steps; evidence 2 rows; viva 2.",
          3:"3 marks: 'exam' = 2-3 headings, 2 bullets each.",
          5:"5 marks short essay: 'exam' = 4 headings, 2-4 bullets each.",
          10:"10 marks long essay: 'exam' = definition, pathophysiology, clinical features, assessment with named outcome measures, phased physiotherapy management, conclusion; 3-5 detailed bullets each.",
          15:"15 marks long essay: as 10 marks plus etiology/classification, differential diagnosis and a phased management table in words; 4-6 bullets each.",
          20:"20 marks long essay: comprehensive; add anatomy/biomechanics, investigations, medical/surgical management overview, complications, home programme and prognosis; 4-6 bullets each."})[m];
}

function errCopy(code){
  return ({not_granted:"Answers need permission to use Claude. Allow it when asked, or open the Library.",
    rate_limited:"Too many questions at once. Wait a minute and try again.",
    cancelled:"Stopped.", refused:"That could not be answered. Try phrasing it as a study topic.",
    invalid_json:"The answer came back in the wrong shape. Try again.",
    session_expired:"Your session expired. Reload the page and try again.",
    sampling_disabled:"AI answers are turned off here. The Library and Quiz still work."}[code]) || "Could not make the answer. Check your connection and try again; the Library works offline.";
}

let marks = 15;
$("#marks").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  marks = +b.dataset.m;
  [...$("#marks").children].forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
});
let photo = null;
$("#photo").addEventListener("change", e => { photo = e.target.files[0] || null; $("#photoName").textContent = photo ? photo.name : ""; });

$("#askForm").addEventListener("submit", async e => {
  e.preventDefault();
  const q = $("#q").value.trim();
  if (!q && !photo) { setStatus(canImages ? "Type a topic or add a photo of the question." : 'Type a topic first, for example "stroke" or "knee pain".', true); $("#q").focus(); return; }
  if (!sample) { showLibMatch(q); return; }
  const lang = $("#lang").value, uni = $("#uni").value, level = $("#level").value, qtype = $("#qtype").value;
  const prompt = `You are an expert physiotherapy professor and examiner in India, teaching students who cannot afford coaching. Write an advanced, exam-ready, evidence-based answer.
Student: ${level}, ${uni}. Question type: ${qtype}. Marks: ${marks}.
Question: ${q || "(see the attached photo of the question)"}
${sizeRule(marks, qtype)}
Follow the answer layout Indian BPT/MPT examiners expect (definition, etiology/pathophysiology, clinical features, assessment with outcome measures, phased physiotherapy management with dosage, diagram suggestion, conclusion). Match depth to ${level}${level==="MPT"?" with critical appraisal and clinical reasoning (ICF)":""}.
The marking split is a typical pattern; do not claim it is the university's official scheme.
Evidence: draw on clinical practice guidelines (JOSPT/APTA CPGs, NICE, OARSI etc.), Cochrane and systematic reviews, PubMed research, Physiopedia and standard Indian syllabus textbooks. Include dosage (sets, reps, frequency) where relevant.
References: cite only real guidelines, textbooks or papers you are confident exist. Never invent DOIs, page numbers or URLs.
Write all text values in ${lang}${lang!=="English"?" (keep medical terms, outcome measure names and citations in English)":""}.
${SCHEMA}`;
  ctl = new AbortController();
  $("#askBtn").disabled = true; $("#stopBtn").hidden = false;
  setStatus("Thinking like an examiner. A detailed answer can take up to a minute.");
  $("#answer").innerHTML = "";
  try {
    const opts = { signal: ctl.signal, modelTier: "complex" };
    if (photo && canImages) opts.images = [photo];
    const a = await sample.json(prompt, opts);
    Object.assign(a, { marks, lang, uni, level, qtype });
    $("#answer").append(renderAnswer(a, { ai: true, savable: true }));
    setStatus("");
    $("#answer").scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (err) {
    setStatus(errCopy(err && err.code), err && err.code !== "cancelled");
    if (err && err.code === "not_granted") showLibMatch(q);
  } finally {
    $("#askBtn").disabled = false; $("#stopBtn").hidden = true;
  }
});
$("#stopBtn").onclick = () => ctl && ctl.abort();

async function reExplain(el, a, label, instr){
  const box = el.querySelector("[data-re]"), out = box.querySelector(".reexplain");
  box.hidden = false; el.querySelector("[data-re-title]").textContent = label; out.textContent = "Thinking...";
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  const lang = a.lang || $("#lang").value;
  try {
    await sample(`${instr} Write in ${lang}. Plain text only, no markdown symbols.\n\nTopic: ${a.title}\nSummary: ${a.simple}\nKey steps: ${(a.flow||[]).join(" -> ")}\nExam headings: ${(a.exam||[]).map(s=>s.h).join(", ")}`,
      { modelTier: "default", onText: ({text}) => { out.textContent = text; } });
  } catch (err) { out.textContent = (err && err.text) || errCopy(err && err.code); }
}
function setStatus(t, bad){ const s = $("#askStatus"); s.textContent = t; s.classList.toggle("err", !!bad); }

/* ================= subjects ================= */
let subject = null;
function renderSubjects(){
  const key = k => SUBJ[k] ? k : Object.keys(SUBJ).find(x => k.startsWith(x.split(" ")[0])) || k;
  $("#subjects").innerHTML = SUBJECTS.map(s => `<button type="button" class="subj" data-k="${esc(s.k)}" aria-pressed="${subject===s.k}" style="--sc:${subjOf(key(s.k))[0]}">${icoHTML(key(s.k))}<b>${esc(s.k)}</b><span>${esc(s.d)}</span></button>`).join("");
  const s = SUBJECTS.find(x => x.k === subject);
  $("#suggest").innerHTML = s ? s.s.map(t => `<button type="button" data-t="${esc(t)}">${esc(t)}</button>`).join("") : "";
}
$("#subjects").addEventListener("click", e => { const b = e.target.closest(".subj"); if (!b) return; subject = subject === b.dataset.k ? null : b.dataset.k; renderSubjects(); });
$("#suggest").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $("#q").value = b.dataset.t; $("#q").focus(); $("#askForm").scrollIntoView({behavior:"smooth",block:"start"}); });

/* ================= library ================= */
function allItems(){ return [...store.get(), ...LIB]; }
function hay(it){ return [it.title, (it.aliases||[]).join(" "), it.subject, it.region, it.simple, it.keywords, (it.flags||[]).join(" "), (it.evidence||[]).flat().join(" "), (it.viva||[]).flat().join(" "), it.mnemonic&&it.mnemonic.extra].join(" ").toLowerCase(); }
const STOP = new Set("the and for with what are how does physiotherapy management explain write about its role describe discuss short note define".split(" "));
function words(q){ return (q||"").toLowerCase().split(/[^a-z0-9']+/).filter(w => w.length > 1 && !STOP.has(w)); }
function score(it, ws){
  const top = [it.title, (it.aliases||[]).join(" "), it.id].join(" ").toLowerCase(), kw = (it.keywords + " " + it.subject + " " + it.region).toLowerCase(), h = hay(it);
  let n = 0;
  // Whole-word matches rank above matches inside longer words, so short queries ("ESI act") find the right topic
  for (const w of ws) {
    const wb = new RegExp("(^|[^a-z0-9])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    n += top.includes(w) ? (wb.test(top) ? 4 : 3) : kw.includes(w) ? (wb.test(kw) ? 2.5 : 2) : h.includes(w) ? 1 : 0;
  }
  return n;
}
function ranked(q){
  const ws = words(q);
  if (!ws.length) return [];
  return allItems().map(it => [it, score(it, ws)]).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).map(([it]) => it);
}
function match(q){ return ranked(q)[0] || null; }
function topicButtons(list){ return `<div class="suggest">${list.map(t => `<button type="button" data-open="${esc(t.id)}">${esc(t.title)}</button>`).join("")}</div>`; }
function showLibMatch(q){
  const r = ranked(q), box = $("#answer");
  if (!r.length) {
    box.innerHTML = `<article class="sheet"><div class="sheet-head"><h2>Not in the library yet</h2></div><section class="sec"><p>We could not find "${esc(q)}". Try a shorter name, such as "stroke" or "knee". These ${LIB.length} topics are ready:</p>${topicButtons(LIB)}</section></article>`;
    setStatus("");
    return;
  }
  box.replaceChildren(renderAnswer(r[0], { badge: "From library" }));
  if (r.length > 1) { const rel = document.createElement("div"); rel.className = "related"; rel.innerHTML = `<h3>Related topics</h3>${topicButtons(r.slice(1, 6))}`; box.append(rel); }
  setStatus("");
  box.scrollIntoView({ behavior: "smooth", block: "start" });
}
$("#answer").addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (!b) return; const it = allItems().find(x => x.id === b.dataset.open); if (it) { $("#answer").replaceChildren(renderAnswer(it, { badge: "From library" })); $("#answer").scrollIntoView({ behavior: "smooth", block: "start" }); } });
function libItems(){
  const q = $("#libSearch").value.trim(), sub = $("#libSubject").value;
  const base = q ? ranked(q) : allItems();
  return base.filter(it => !sub || it.subject === sub);
}
// The library holds hundreds of cards, so they are only built once the Library tab is open.
// That keeps the first screen light on cheap phones.
let libDirty = false;
function renderLib(){
  if ($("#view-lib").hidden) { libDirty = true; $("#libCount").textContent = `${allItems().length} topics`; return; }
  libDirty = false;
  const items = libItems(), learnedSet = new Set(Object.keys(prog.get().learned));
  $("#libCards").innerHTML = items.length ? items.map(it => `<button class="card${learnedSet.has(it.id) ? " learned" : ""}" type="button" data-id="${esc(it.id)}" style="--sc:${subjOf(it.subject)[0]}">${icoHTML(it.subject)}<span class="meta"><span class="pill tag">${esc(it.subject||"Topic")}</span>${it.marks?`<span class="pill marks">${esc(it.marks)} marks</span>`:""}${it.saved?'<span class="pill ok">Saved</span>':""}</span><span class="t">${esc(it.title)}</span><span class="s">${esc((it.simple||"").slice(0,110))}${(it.simple||"").length>110?"...":""}</span></button>`).join("")
    : `<p class="small">No topic matches yet. Try a shorter word, or pick a subject.</p>`;
  $("#libCount").textContent = `${items.length} of ${allItems().length} topics`;
}
function renderShelf(){
  const groups = {};
  Object.values(BOOKS).concat(window.SHELF_EXTRA || []).forEach(b => (groups[b.s] = groups[b.s] || []).push(b));
  $("#shelfCount").textContent = Object.keys(BOOKS).length + (window.SHELF_EXTRA || []).length;
  $("#shelfList").innerHTML = Object.keys(groups).sort().map(g => `<h4>${esc(g)}</h4><ul class="b">${groups[g].map(b => `<li><strong>${esc(b.t)}</strong>${b.a ? ` <span class="small">${esc(b.a)}</span>` : ""}</li>`).join("")}</ul>`).join("");
  $("#freeList").innerHTML = (window.FREE_READS || []).map(r => `<li><a href="${safeUrl(r.u)}" target="_blank" rel="noopener"><strong>${esc(r.t)}</strong></a> <span class="small">${esc(r.d)}</span></li>`).join("");
  const SY = window.SYLLABUS || { stages: [], links: [] }, count = k => LIB.filter(t => t.subject === k).length;
  $("#sylStages").innerHTML = SY.stages.map(st => `<div class="sylrow"><h4>${esc(st.h)}</h4><p class="small">${esc(st.d)}</p><div class="suggest">${st.s.filter(count).map(k => `<button type="button" data-sub="${esc(k)}">${esc(k)} <b>${count(k)}</b></button>`).join("")}</div></div>`).join("");
  $("#sylLinks").innerHTML = SY.links.map(([n, u]) => `<li><a href="${safeUrl(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join("");
  const subs = [...new Set(LIB.map(t => t.subject))].sort();
  const isEI = x => /^Early Intervention/.test(x), opt = x => `<option value="${esc(x)}">${esc(x.replace(/^Early Intervention: /, ""))}</option>`;
  $("#libSubject").innerHTML = `<option value="">All subjects</option><optgroup label="Physiotherapy (BPT, MPT)">${subs.filter(x => !isEI(x)).map(opt).join("")}</optgroup><optgroup label="PG Diploma in Early Intervention">${subs.filter(isEI).map(opt).join("")}</optgroup>`;
}
$("#libSearch").addEventListener("input", renderLib);
$("#libSubject").addEventListener("change", renderLib);
/* Dr. MGR syllabus, topic by topic */
let mgrYear = "I", mgrCourse = "mgr";
const COURSES = () => [window.MGR_BPT && {...window.MGR_BPT, key: "mgr", label: "BPT Physiotherapy (Dr. MGR University)", university: "Tamil Nadu Dr. M.G.R. Medical University", note: "revised January 2022"}, ...(window.COURSE_MAPS || [])].filter(Boolean);
function renderMgr(){
  const CS = COURSES(); if (!CS.length) { $("#mgrMap").hidden = true; return; }
  const M = CS.find(c => c.key === mgrCourse) || CS[0];
  const ids = new Set(LIB.map(t => t.id)), ok = id => id && ids.has(id);
  const all = M.years.flatMap(y => y.s.flatMap(s => s.u.flatMap(u => u.k)));
  $("#mgrCourse").innerHTML = CS.map(c => `<button type="button" data-c="${esc(c.key)}" aria-pressed="${c === M}">${esc(c.label)}</button>`).join("");
  $("#mgrMeta").textContent = `${M.university}, ${M.course}: ${M.regulation}${M.note ? " (" + M.note + ")" : ""}. ${all.filter(k => ok(k[1])).length} of ${all.length} syllabus topics have a ready answer. Exam pattern: ${M.pattern}`;
  if (!M.years.some(y => y.y === mgrYear)) mgrYear = M.years[0].y;
  $("#mgrYears").innerHTML = M.years.map(y => `<button type="button" data-y="${esc(y.y)}" aria-pressed="${y.y === mgrYear}">${M.key === "mgr" ? "Year " : M.tabLabel ? esc(M.tabLabel) + " " : ""}${esc(y.y)}</button>`).join("");
  const y = M.years.find(x => x.y === mgrYear) || M.years[0];
  $("#mgrBody").dataset.uni = M.university;
  $("#mgrBody").innerHTML = y.s.map(s => {
    const ks = s.u.flatMap(u => u.k), n = ks.filter(k => ok(k[1])).length;
    return `<details class="mgrsub"><summary><span>${esc(s.n)}</span><span class="small">${s.e ? "" : "Not examined · "}${n}/${ks.length} ready</span></summary>${s.u.length ? s.u.map(u => `<h3>${esc(u.t)}</h3><ul class="mgrlist">${u.k.map(([t, id]) => ok(id) ? `<li><button type="button" data-open-lib="${esc(id)}">${esc(t)}</button></li>` : `<li class="todo">${esc(t)}</li>`).join("")}</ul>`).join("") : `<p class="small">No detailed syllabus in the regulations.</p>`}</details>`;
  }).join("");
}
$("#mgrCourse").addEventListener("click", e => { const b = e.target.closest("[data-c]"); if (!b) return; mgrCourse = b.dataset.c; renderMgr(); });
$("#mgrYears").addEventListener("click", e => { const b = e.target.closest("[data-y]"); if (!b) return; mgrYear = b.dataset.y; renderMgr(); });
$("#mgrBody").addEventListener("click", e => { const b = e.target.closest("[data-open-lib]"); if (!b) return; const it = allItems().find(x => x.id === b.dataset.openLib); if (!it) return; $("#libAnswer").replaceChildren(renderAnswer({...it, uni: $("#mgrBody").dataset.uni}, {})); $("#libAnswer").scrollIntoView({ behavior: "smooth", block: "start" }); });
$("#sylStages").addEventListener("click", e => { const b = e.target.closest("[data-sub]"); if (!b) return; $("#libSearch").value = ""; $("#libSubject").value = b.dataset.sub; renderLib(); $("#libCards").scrollIntoView({ behavior: "smooth", block: "start" }); });
$("#libCards").addEventListener("click", e => {
  const c = e.target.closest(".card"); if (!c) return;
  const it = allItems().find(x => x.id === c.dataset.id);
  $("#libAnswer").replaceChildren(renderAnswer(it, {}));
  $("#libAnswer").scrollIntoView({ behavior: "smooth", block: "start" });
});
$("#libPdf").addEventListener("click", () => downloadAnswers(libItems(), "learn-anywhere-library", $("#libPdf"), $("#libStatus")));


/* ================= study identity and progress ================= */
// One colour and one picture per subject, repeated on cards, answers and the memory banner, so the subject is recalled visually.
const ICONS = {
  bone:"M9.6 7.2 16.8 14.4a2.3 2.3 0 1 1 2.8 2.8 2.3 2.3 0 1 1-2.8 2.8 2.3 2.3 0 1 1-2.8-2.8L7.2 9.6a2.3 2.3 0 1 1-2.8-2.8 2.3 2.3 0 1 1 2.8-2.8 2.3 2.3 0 1 1 2.4 3.2z",
  brain:"M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z",
  heart:"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10zM8 11h2l1-2 2 4 1-2h2",
  bolt:"M13 2 4 14h7l-1 8 9-12h-7z",
  dumbbell:"M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12",
  hand:"M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11.5V6a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.6-2.2L3.5 14.5a1.6 1.6 0 0 1 2.4-2L8 15",
  child:"M12 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM7 11l5-2 5 2M12 9v6M9 21l3-6 3 6",
  speech:"M4 5h16v11H9l-5 4zM8 10h8M8 13h5",
  people:"M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 11a2.5 2.5 0 1 0 0-5M3 20a6 6 0 0 1 12 0M15 14.5a5 5 0 0 1 6 5.5",
  clip:"M9 4h6v3H9zM7 5H5v16h14V5h-2M8 13l2.5 2.5L16 10",
  medal:"M8 3l4 6 4-6M12 21a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 13v4",
  cane:"M10 21V8a3 3 0 0 1 6 0",
  joint:"M4 20l7-7M11 13l8-8M13 13a2 2 0 1 1-4 0 2 2 0 0 1 4 0z",
  plus:"M12 7v10M7 12h10M4 4h16v16H4z",
  pain:"M3 12h4l2-6 4 12 2-6h6",
  flask:"M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7 15h10",
  rehab:"M12 4a8 8 0 1 0 8 8M20 4v5h-5",
  book:"M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7",
  women:"M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 14v7M9 18h6",
  spark:"M12 3v6M12 15v6M3 12h6M15 12h6",
  flame:"M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 3-5 5-5 8 0 4 3 7 7 7z",
  star:"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  check:"M5 12l5 5 9-10",
  gear:"M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1",
  eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  search:"M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4.2-4.2",
  treat:"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10zM12 9v6M9 12h6"
};
const SUBJ = {
  "Musculoskeletal":["#e8590c","bone"], "Neurology":["#7048e8","brain"], "Cardio-respiratory":["#e03131","heart"],
  "Electrotherapy":["#d97706","bolt"], "Exercise therapy":["#2b8a3e","dumbbell"], "Manual therapy":["#0c8599","hand"],
  "Paediatrics":["#d6336c","child"], "Assessment":["#1971c2","clip"], "Sports":["#f76707","medal"], "Geriatrics":["#846358","cane"],
  "Kinesiology":["#4c6ef5","joint"], "Medicine and surgery":["#c92a2a","plus"], "Pain science":["#ae3ec9","pain"],
  "Physiology":["#099268","flask"], "Rehabilitation":["#1098ad","rehab"], "Research":["#495057","book"],
  "Women's health":["#c2255c","women"], "Community":["#364fc7","people"],
  "Anatomy":["#b8461f","joint"], "Psychology and sociology":["#9c36b5","people"], "Physics":["#5c7cfa","bolt"],
  "Pathology and microbiology":["#5f9e1f","flask"], "First aid and nursing":["#e03131","plus"], "Professional practice":["#3b5bdb","clip"],
  "Early Intervention: Neurobiology":["#6741d9","brain"], "Early Intervention: Child development":["#e64980","child"],
  "Early Intervention: Paediatric therapy":["#f08c00","hand"], "Early Intervention: Speech and language":["#1c7ed6","speech"],
  "Early Intervention: Family and community":["#5f3dc4","people"]
};
const svgI = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[k] || ICONS.spark}"/></svg>`;
const subjOf = sub => SUBJ[sub] || ["#2457f5", "spark"];
const icoHTML = sub => `<span class="ico">${svgI(subjOf(sub)[1])}</span>`;

// Progress lives only on this phone (localStorage): days studied, topics learned, quiz points. Each profile
// (welcome.js) has its own copy, so classmates sharing a phone keep separate streaks.
const progKey = () => "la-progress" + (window.LA_PROFILE ? ":" + window.LA_PROFILE : "");
const GOAL = 3;
const LEVELS = [[0,"Starter"],[5,"Learner"],[15,"Scholar"],[40,"Clinician"],[80,"Expert"],[150,"Master"]];
const prog = {
  get(){ try { return Object.assign({days:{}, learned:{}, xp:0}, JSON.parse(localStorage.getItem(progKey()) || "{}")); } catch { return {days:{}, learned:{}, xp:0}; } },
  set(v){ try { localStorage.setItem(progKey(), JSON.stringify(v)); } catch {} }
};
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
function streakOf(P){
  let n = 0, d = new Date();
  if (!(P.days[dayKey(d)] || []).length) d.setDate(d.getDate() - 1);
  while ((P.days[dayKey(d)] || []).length) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function celebrate(){
  const b = document.createElement("div"); b.className = "burst";
  const cols = ["#ff9f1c","#2457f5","#0f8a5f","#e64980","#7048e8","#ffc94a"];
  b.innerHTML = Array.from({length: 40}, (_, i) => `<i style="left:${Math.random()*100}%;background:${cols[i % cols.length]};animation-delay:${Math.random()*.4}s"></i>`).join("");
  document.body.append(b); setTimeout(() => b.remove(), 2200);
}
function studied(id){
  if (!id || !LIB.some(t => t.id === id)) return;
  const P = prog.get(), k = dayKey(), today = P.days[k] || [];
  if (today.includes(id)) return;
  P.days[k] = [...today, id]; prog.set(P);
  if (P.days[k].length === GOAL) { celebrate(); haptic("success"); }
  renderToday();
}
function renderToday(){
  const box = $("#today"); if (!box) return;
  const P = prog.get(), n = (P.days[dayKey()] || []).length, st = streakOf(P), learned = Object.keys(P.learned).length;
  const lvl = LEVELS.filter(([m]) => learned >= m).pop()[1], next = LEVELS.find(([m]) => m > learned);
  const p = Math.min(100, n / GOAL * 100), p0 = box.dataset.p || 0; box.dataset.p = p;
  box.innerHTML = `<div class="ring" style="--p:${p};--p0:${p0}"><b>${Math.min(n, GOAL)}/${GOAL}</b></div>
    <div><p class="goal">${n >= GOAL ? "Daily goal done. Brilliant!" : n ? `${GOAL - n} more topic${GOAL - n > 1 ? "s" : ""} for today's goal` : "Study 3 topics today"}</p>
    <div class="chips"><span class="chip fire">${svgI("flame")} ${st} day streak</span><span class="chip lvl">${svgI("star")} ${esc(lvl)}${next ? ` · ${next[0] - learned} to ${esc(next[1])}` : ""}</span><span class="chip done">${svgI("check")} ${learned} learned</span>${P.xp ? `<span class="chip">${Math.floor(+P.xp) || 0} quiz points</span>` : ""}</div></div>`;
}
function toggleLearned(id, btn){
  const P = prog.get();
  if (P.learned[id]) delete P.learned[id]; else { P.learned[id] = dayKey(); celebrate(); haptic("success"); }
  prog.set(P); btn.setAttribute("aria-pressed", P.learned[id] ? "true" : "false");
  btn.textContent = P.learned[id] ? "Learned" : "Mark as learned";
  renderToday(); renderLib();
}
// Healthy study: a break after 25 minutes of focus, and a sleep reminder late at night (sleep is when memory is stored).
function nudge(kind, text){
  const box = $("#nudge"); if (!box || box.dataset.k === kind) return;
  box.dataset.k = kind;
  box.innerHTML = `<div class="nudge ${kind === "night" ? "night" : ""}" role="status"><p>${text}</p><button type="button" aria-label="Dismiss">OK</button></div>`;
  box.querySelector("button").onclick = () => { box.innerHTML = ""; box.dataset.k = ""; };
}
(function healthy(){
  const t0 = Date.now(); let shown = 0;
  const h = new Date().getHours();
  if (h >= 23 || h < 5) nudge("night", "<b>It's late.</b> Your brain saves today's learning while you sleep. Do a 10-minute revision, then rest and come back fresh tomorrow.");
  setInterval(() => {
    const blocks = Math.floor((Date.now() - t0) / 1500000);
    if (blocks > shown && !document.hidden) { shown = blocks; nudge("break" + blocks, "<b>25 minutes of focus. Well done!</b> Take a 5-minute break: stand up, stretch, drink water, look far away. You remember more after short breaks."); }
  }, 30000);
})();

/* ================= quiz ================= */
let qi = 0, qscore = 0, QUIZ = [], qrow = 0;
// Shuffle the options too, so the right answer is not always in the same place (kept in order when one option refers to the others)
function shuffleOpts(x){
  if (x.o.some(o => /all of|none of|both|above|neither/i.test(o))) return x;
  const order = x.o.map((_, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
  return { ...x, o: order.map(i => x.o[i]), a: order.indexOf(x.a) };
}
function newRound(){ qrow = 0; QUIZ = QUIZ_POOL.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).slice(0, 10).map(([, x]) => shuffleOpts(x)); qi = 0; qscore = 0; }
function renderQuiz(){
  const box = $("#quiz");
  if (qi >= QUIZ.length) {
    box.innerHTML = `<p class="qprog">Finished</p><p class="score">${qscore} / ${QUIZ.length}</p><p>${qscore >= 8 ? "Excellent. You are exam ready on these topics." : qscore >= 5 ? "Good base. Revise the ones you missed in the Library." : "Read the Library topics, then try again."}</p><div class="row"><button class="primary" type="button" id="qAgain">New set of 10</button></div>`;
    $("#qAgain").onclick = () => { newRound(); renderQuiz(); };
    return;
  }
  const it = QUIZ[qi];
  box.innerHTML = `<p class="qprog">Question ${qi+1} of ${QUIZ.length} · Score ${qscore}${qrow >= 2 ? ` <span class="qstreak">· ${qrow} in a row!</span>` : ""}</p><div class="qtrack"><i style="width:${qi/QUIZ.length*100}%"></i></div><p class="qq">${esc(it.q)}</p><div class="opts">${it.o.map((o,i)=>`<button class="opt" type="button" data-i="${i}">${esc(o)}</button>`).join("")}</div><div id="qAfter"></div>`;
  box.querySelector(".opts").addEventListener("click", e => {
    const b = e.target.closest(".opt"); if (!b || box.dataset.done === String(qi)) return;
    box.dataset.done = String(qi);
    const pick = +b.dataset.i;
    haptic(pick === it.a ? "success" : "error");
    if (pick === it.a) { qscore++; qrow++; const P = prog.get(); P.xp = (P.xp || 0) + 10; prog.set(P); renderToday(); if (qrow === 5) celebrate(); } else qrow = 0;
    box.querySelectorAll(".opt").forEach((x,i) => { if (i === it.a) x.classList.add("right"); else if (i === pick) x.classList.add("wrong"); });
    $("#qAfter").innerHTML = `<p class="why">${pick === it.a ? "<strong>Correct.</strong> " : "<strong>Not quite.</strong> "}${esc(it.w)}</p>${it.t?`<p class="small">Topic: ${esc(it.t)}</p>`:""}<div class="row" style="margin-top:10px"><button class="primary" type="button" id="qNext">${qi+1 < QUIZ.length ? "Next question" : "See score"}</button></div>`;
    $("#qNext").onclick = () => { qi++; renderQuiz(); };
  });
}

/* ================= tabs + start ================= */
const views = ["ask","lib","quiz","about"];
const TITLES = {ask:"Learn Anywhere: free offline physiotherapy study app for BPT and MPT", lib:"Library: physiotherapy exam answers | Learn Anywhere", quiz:"Physiotherapy MCQ quiz | Learn Anywhere", about:"About | Learn Anywhere"};
function show(v){
  views.forEach(x => { const t = $(`[data-view="${x}"]`); $("#view-"+x).hidden = x !== v; t.setAttribute("aria-selected", x === v ? "true" : "false"); t.tabIndex = x === v ? 0 : -1; });
  document.title = TITLES[v];
  if (v === "lib" && libDirty) renderLib();
  moveInk();
  try { localStorage.setItem("la-tab", v); } catch {}
}
document.querySelector("nav.tabs").addEventListener("click", e => { const b = e.target.closest("[data-view]"); if (b) show(b.dataset.view); });
document.querySelector("nav.tabs").addEventListener("keydown", e => {
  const i = views.indexOf(e.target.dataset.view); if (i < 0) return;
  const j = {ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: views.length - 1}[e.key]; if (j === undefined) return;
  e.preventDefault(); const v = views[(j + views.length) % views.length]; show(v); $(`[data-view="${v}"]`).focus();
});

let openedFromLink = false;
function showExample(){ if (openedFromLink) return; $("#answer").replaceChildren(renderAnswer({...LIB[0], uni:"Tamil Nadu Dr. M.G.R. Medical University", qtype:"Long essay"}, { badge: "Example answer" })); }
$("#q").value = "Physiotherapy management of frozen shoulder";
setStatus(""); renderSubjects(); showExample(); renderShelf(); renderMgr(); renderLib(); renderToday(); newRound(); renderQuiz();

/* Topic links from partner apps such as Exercise Prescriptor:
   ?topic=<id> opens that library topic; ?q=<words> opens the closest match. Text only, never markup. */
(function openFromLink(){
  let p; try { p = new URLSearchParams(location.search); } catch { return; }
  const id = (p.get("topic") || "").trim().slice(0, 80), q = (p.get("q") || "").trim().slice(0, 120);
  if (!id && !q) return;
  openedFromLink = true;
  show("ask");
  const it = id ? allItems().find(x => x.id === id) : null;
  if (it) { $("#answer").replaceChildren(renderAnswer(it, { badge: "From library" })); $("#answer").scrollIntoView({ block: "start" }); }
  else if (q || id) { $("#q").value = q || id.replace(/-/g, " "); showLibMatch(q || id.replace(/-/g, " ")); }
})();
try { const t = localStorage.getItem("la-tab"); if (views.includes(t)) show(t); } catch {}

(async () => {
  if (!window.claude || !window.claude.use) {
    // Standalone site: save files with a normal browser download
    downloads = { save: async ({ filename, data }) => {
      const blob = data instanceof Blob ? data : new Blob([data], { type: filename.endsWith(".html") ? "text/html" : "application/octet-stream" });
      const url = URL.createObjectURL(blob), link = document.createElement("a");
      link.href = url; link.download = filename; document.body.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    } };
    $("#libPdf").hidden = false;
    $("#askBtn").textContent = "Find my answer";
    showExample();
    return;
  }
  const [s, d] = await Promise.all([window.claude.use("sample"), window.claude.use("downloads")]);
  sample = s; downloads = d;
  if (sample) { try { const lim = await sample.limits(); canImages = !!(lim && lim.images); } catch {} }
  $("#fileLabel").hidden = !canImages;
  // Question type and Language only shape AI-written answers, so they show only where AI is available
  document.querySelectorAll(".ai-only").forEach(el => el.hidden = !sample);
  $("#libPdf").hidden = !downloads;
  if (sample || downloads) showExample();
})();

/* ================= eye comfort, focus mode, update popup ================= */
const pref = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const themeMeta = document.querySelector('meta[name="theme-color"]'), themeDefault = themeMeta.content;
function setEink(on){
  document.documentElement.toggleAttribute("data-eink", on);
  document.documentElement.classList.toggle("motion", !on && !matchMedia("(prefers-reduced-motion: reduce)").matches);
  $("#einkBtn").setAttribute("aria-pressed", on ? "true" : "false");
  themeMeta.content = on ? "#ecebe4" : themeDefault;
  pref.set("la-eink", on ? "1" : "0");
}
function setText(t){
  if (t === "m") delete document.documentElement.dataset.text; else document.documentElement.dataset.text = t;
  $("#textSize").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === t ? "true" : "false"));
  pref.set("la-text", t);
}
$("#einkBtn").onclick = () => setEink(!document.documentElement.hasAttribute("data-eink"));
$("#textSize").addEventListener("click", e => { const b = e.target.closest("[data-t]"); if (b) setText(b.dataset.t); });
setEink(document.documentElement.hasAttribute("data-eink"));
setText(document.documentElement.dataset.text || "m");

// Focus mode hides everything on the page except the open answer, with a reading progress bar on top
let focusEl = null, focusBar = null;
function focusProgress(){ if (!focusEl) return; const r = focusEl.getBoundingClientRect(), total = r.height - innerHeight + 60; focusBar.querySelector("i").style.width = Math.max(0, Math.min(100, total > 0 ? -r.top / total * 100 : 100)) + "%"; }
function enterFocus(sheet){
  exitFocus(true);
  const wrap = document.querySelector(".wrap");
  for (let n = sheet; n && n !== wrap; n = n.parentElement) for (const s of n.parentElement.children) if (s !== n) s.setAttribute("data-fhide", "");
  focusEl = sheet; sheet.classList.add("focusing");
  const fb = sheet.querySelector(".focus-btn"); fb.setAttribute("aria-pressed", "true"); fb.textContent = "Exit focus";
  focusBar = document.createElement("div"); focusBar.className = "focusbar";
  focusBar.innerHTML = `<b>Focus</b><div class="bar" role="progressbar" aria-label="Reading progress"><i></i></div><button type="button" class="ghost">Exit focus</button>`;
  focusBar.querySelector("button").onclick = () => exitFocus();
  document.body.append(focusBar);
  document.documentElement.classList.add("focus-on");
  scrollTo(0, 0); focusProgress(); focusBar.querySelector("button").focus();
}
function exitFocus(quiet){
  if (!focusEl) return;
  const sheet = focusEl; focusEl = null;
  document.querySelectorAll("[data-fhide]").forEach(n => n.removeAttribute("data-fhide"));
  document.documentElement.classList.remove("focus-on"); sheet.classList.remove("focusing"); focusBar.remove();
  const fb = sheet.querySelector(".focus-btn"); fb.setAttribute("aria-pressed", "false"); fb.textContent = "Focus mode";
  if (!quiet && sheet.isConnected) { sheet.scrollIntoView({ block: "start" }); fb.focus({ preventScroll: true }); }
}
addEventListener("scroll", focusProgress, { passive: true });
addEventListener("keydown", e => { if (e.key === "Escape" && focusEl) exitFocus(); });

/* ================= premium feel: haptics, tab indicator, reveal, ripple, reading spy ================= */
// Haptics: short, quiet pulses on phones that support vibration. Off in e-ink mode or when switched off.
const canBuzz = "vibrate" in navigator, BUZZ = { tap: 8, success: [14, 60, 24], error: [36, 50, 36] };
let lastBuzz = 0;
function haptic(kind){
  if (!canBuzz || document.documentElement.hasAttribute("data-eink") || pref.get("la-haptics") === "0") return;
  if (kind === "tap" && Date.now() - lastBuzz < 80) return;
  lastBuzz = Date.now(); try { navigator.vibrate(BUZZ[kind] || 8); } catch {}
}
if (canBuzz) {
  $("#hapticRow").hidden = false;
  const hb = $("#hapticBtn"), sync = () => hb.setAttribute("aria-pressed", pref.get("la-haptics") === "0" ? "false" : "true");
  hb.onclick = () => { pref.set("la-haptics", pref.get("la-haptics") === "0" ? "1" : "0"); sync(); haptic("success"); };
  sync();
}
const PRESS = "nav.tabs button,.seg button,.subj,.suggest button,.card,.switch,.jump a,.primary,.ghost,.opt,.isi-link,.isi-chip";
document.addEventListener("click", e => { if (e.target.closest(PRESS)) haptic("tap"); });

// Ripple from the finger on press
document.addEventListener("pointerdown", e => {
  if (!document.documentElement.classList.contains("motion")) return;
  const host = e.target.closest(PRESS); if (!host || host.disabled) return;
  host.classList.add("rip-host");
  const r = host.getBoundingClientRect(), d = Math.hypot(r.width, r.height) * 2, dot = document.createElement("span");
  dot.className = "rip"; dot.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  host.append(dot); setTimeout(() => dot.remove(), 650);
}, { passive: true });

// Sliding tab indicator, and a soft shadow once the tab bar sticks to the top
const tabsNav = document.querySelector("nav.tabs"), tabInk = document.createElement("span");
tabInk.className = "tab-ink"; tabInk.setAttribute("aria-hidden", "true"); tabsNav.prepend(tabInk); tabsNav.classList.add("inked");
// show() runs before this block on start, so look the elements up each time
function moveInk(){
  const nav = document.querySelector("nav.tabs"), ink = nav && nav.querySelector(".tab-ink"), b = ink && nav.querySelector('[aria-selected="true"]');
  if (!b || !b.offsetWidth) return;
  ink.style.width = b.offsetWidth + "px"; ink.style.transform = `translateX(${b.offsetLeft}px)`;
  document.documentElement.style.setProperty("--tabs-h", nav.offsetHeight + "px");
}
addEventListener("resize", moveInk); moveInk();
if (document.fonts) document.fonts.ready.then(moveInk);
addEventListener("scroll", () => tabsNav.classList.toggle("stuck", tabsNav.getBoundingClientRect().top <= 1), { passive: true });

// Cards and sections rise into view as you scroll, a few at a time
const REVEAL = ".card,.subj,.sec,.panel,.comfort,.qcard,details.shelf,.isi-link,.today";
const seen = "IntersectionObserver" in window ? new IntersectionObserver(list => {
  let i = 0;
  for (const en of list) if (en.isIntersecting) { en.target.style.transitionDelay = Math.min(i++, 8) * 45 + "ms"; en.target.classList.add("in"); seen.unobserve(en.target); setTimeout(() => { en.target.style.transitionDelay = ""; en.target.classList.remove("rv", "in"); }, 1300); }
}, { rootMargin: "0px 0px -6% 0px" }) : null;
function reveal(root){
  if (!seen || !document.documentElement.classList.contains("motion")) return;
  const els = root.matches && root.matches(REVEAL) ? [root] : [];
  if (root.querySelectorAll) els.push(...root.querySelectorAll(REVEAL));
  els.forEach(el => { if (!el.classList.contains("rv")) { el.classList.add("rv"); seen.observe(el); } });
}
// The jump bar lights up the section you are reading
function spy(sheet){
  if (!("IntersectionObserver" in window) || sheet.dataset.spy) return; sheet.dataset.spy = "1";
  const jump = sheet.querySelector(".jump"); if (!jump) return;
  const io = new IntersectionObserver(list => list.forEach(en => {
    if (!en.isIntersecting) return;
    const a = jump.querySelector(`a[href="#${en.target.id}"]`); if (!a) return;
    jump.querySelectorAll("a").forEach(x => x.removeAttribute("aria-current")); a.setAttribute("aria-current", "true");
    jump.scrollTo({ left: a.offsetLeft - 18, behavior: document.documentElement.classList.contains("motion") ? "smooth" : "auto" });
  }), { rootMargin: "-35% 0px -60% 0px" });
  sheet.querySelectorAll(".sec[id]").forEach(s => io.observe(s));
}
const mainEl = $("#main");
reveal(mainEl); mainEl.querySelectorAll(".sheet").forEach(spy);
new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1) { reveal(n); if (n.classList.contains("sheet")) spy(n); else n.querySelectorAll && n.querySelectorAll(".sheet").forEach(spy); } })
  .observe(mainEl, { childList: true, subtree: true });

// When a new version of the app has downloaded, ask the student to refresh instead of switching under them
function offerUpdate(worker){
  if ($("#update")) return;
  const box = document.createElement("div"); box.className = "update"; box.id = "update"; box.setAttribute("role", "status");
  box.innerHTML = `<p><b>A new version of Learn Anywhere is ready.</b><small>Refresh to get the latest topics and fixes. Your progress stays saved.</small></p><button type="button" class="primary">Refresh now</button><button type="button" class="later">Later</button>`;
  haptic("success");
  box.querySelector(".primary").onclick = () => { reloading = true; worker.postMessage("skip-waiting"); setTimeout(() => location.reload(), 3000); };
  box.querySelector(".later").onclick = () => box.remove();
  document.body.append(box);
}
let reloading = false;
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (reloading) location.reload(); });
  navigator.serviceWorker.register("sw.js").then(reg => {
    // a first install has no controller yet, so there is nothing to refresh
    const ready = w => { if (w && navigator.serviceWorker.controller) offerUpdate(w); };
    ready(reg.waiting);
    reg.addEventListener("updatefound", () => { const w = reg.installing; if (w) w.addEventListener("statechange", () => { if (w.state === "installed") ready(w); }); });
    // look for a new version when the student comes back to the app, and every hour while it stays open
    const check = () => reg.update().catch(() => {});
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") check(); });
    setInterval(check, 36e5);
  }).catch(() => {});
}

/* ================= phone counter ================= */
// Counts each phone once, the first time the app opens with internet on the real site. Nothing about the
// student is sent: no name, no ID, no cookie, just "+1". The About tab shows the running total.
const COUNTER = "https://abacus.jasoncameron.dev";
const COUNTER_KEY = "learn-anywhere-josesyson/phones";
const LIVE_SITE = ["josesyson-physio.github.io", "learn.motionplusphysio.in"].includes(location.hostname);
function showCount(n){
  const el = $("#phoneCount"); if (!el || !Number.isFinite(n) || n < 1) return;
  el.textContent = `About ${n.toLocaleString("en-IN")} phones have opened Learn Anywhere so far.`;
  el.hidden = false;
}
async function phoneCounter(){
  if (!LIVE_SITE || !navigator.onLine) return;
  let counted = null;
  try { counted = localStorage.getItem("la-counted"); } catch { return; } // no storage: skip so we never count twice
  try {
    const res = await fetch(`${COUNTER}/${counted ? "get" : "hit"}/${COUNTER_KEY}`, { cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer" });
    if (!res.ok) return;
    const { value } = await res.json();
    if (!counted) { try { localStorage.setItem("la-counted", "1"); } catch {} }
    showCount(Number(value));
  } catch {}
}
if (document.readyState === "complete") phoneCounter(); else addEventListener("load", phoneCounter);
