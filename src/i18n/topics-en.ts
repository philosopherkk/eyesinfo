import type { Block } from "@/data/topics";
import { PROCEDURE_DAY_EN } from "./procedure-day-en";

export type TopicPack = {
  title: string;
  tag: string;
  meta: string;
  blocks: Block[];
  /** Optional scannable bullets — keep in sync with TC topic.keyPoints when set. */
  keyPoints?: string[];
};

const w = (text: string): Block => ({ type: "warn", text });
const note = (text: string): Block => ({ type: "note", text });
const h = (text: string, id?: string): Block =>
  id ? { type: "h", text, id } : { type: "h", text };
const p = (text: string): Block => ({ type: "p", text });
const ul = (items: string[]): Block => ({ type: "ul", items });
const ol = (items: string[]): Block => ({ type: "ol", items });

export const EN_PACKS: Record<string, TopicPack> = {
  d1: {
    title: "Refractive error",
    tag: "Common in Hong Kong",
    meta: "Myopia (short-sightedness) · hyperopia (long-sightedness) · astigmatism · presbyopia (age-related difficulty focusing up close)",
    keyPoints: [
      "Myopia, hyperopia, astigmatism and presbyopia involve how the eye focuses light or focuses up close. High myopia usually means ≥ 600 degrees.",
      "High myopia can raise the risk of retinal detachment and other eye diseases. These are relative-risk figures, not your personal chance.",
      "New flashes or a clear increase in floaters need a prompt dilated eye examination. A curtain in your vision or a sudden drop in vision means go to A&E now.",
      "Childhood myopia care aims to slow progression. It does not shorten the eye or “cure” the degree.",
    ],
    blocks: [
      h("What it is"),
      p("Light should focus on the retina, the light-sensitive layer at the back of the eye. In myopia (short-sightedness), distant objects are blurred. In hyperopia (long-sightedness), close work can be harder. Astigmatism makes images distorted. Presbyopia is the age-related loss of the eye’s ability to focus up close. Strictly, this is a decline in accommodation (near focusing), not a classic refractive error. It is included here because the optical approaches are similar."),
      p("In Hong Kong, 100 degrees = 1.00 D (dioptres, a unit of focusing power). High myopia is usually ≥ 600 degrees (−6.00 D). Myopia is often caused by an eye that is longer than usual (axial myopia). Each extra 1 mm of axial length is roughly 2.5–3.00 D."),
      p("Myopia is very common among schoolchildren in Hong Kong. Earlier school screening reports could exceed 80% in secondary school. More recent, larger questionnaire surveys report about 60–70%. These figures use different methods: dilated refraction screening is not the same as a self-report questionnaire. They cannot be compared directly, and neither figure predicts your child’s own future."),
      h("Long-term risks of high myopia (≥ 600 degrees)"),
      note(
        "The “multiples” below are approximate relative risks compared with people without myopia or with low myopia. People without myopia usually have a low starting risk, so absolute risk still varies. This is not your personal lifetime chance, and it does not mean “10–20 times the risk means 1 in 10–20 people”. For a fuller explanation, see the dedicated page on long-term high-myopia risks (pathologic myopia and related conditions).",
      ),
      {
        type: "table",
        rows: [
          ["Related eye disease", "Literature report (approximate education figures)"],
          [
            "Retinal detachment",
            "About 10–20 times the risk compared with people without myopia (relative risk; not your personal absolute chance)",
          ],
          ["Open-angle glaucoma", "About 2–3 times (relative risk)"],
          [
            "Nuclear cataract (clouding in the centre of the lens)",
            "About 2–5 times; may begin earlier (relative risk)",
          ],
          [
            "Myopic maculopathy",
            "Structural or degenerative change; can permanently damage central vision (not a relative-risk multiple)",
          ],
          [
            "Posterior staphyloma",
            "A structural expansion at the back of the eye (a structural change, not a relative-risk multiple)",
          ],
        ],
      },
      p("If you have high myopia and develop new flashes or a clear increase in floaters, arrange a dilated fundus examination as soon as possible, ideally the same day. A curtain in your vision or a sudden drop in vision means go to A&E now. For more about pathologic myopia, myopic maculopathy and retinal tears, see the dedicated high-myopia risks page."),
      w("The eye axis (the front-to-back length of the eye) cannot be shortened. Childhood myopia care aims to slow progression and reduce the chance of ending with high myopia. It is not a “cure” for the degree. Laser refractive surgery or lens surgery changes how the eye focuses; it does not remove the retinal risks of high myopia."),
      h("What a doctor may discuss"),
      ul([
        "After an eye examination (refraction), spectacles or contact lenses may be used. High myopia needs regular dilated fundus examinations by an ophthalmologist.",
        "For childhood myopia, spending time outdoors in natural daylight is linked with slower onset. Shade and corridors count too. How long to spend outdoors each day is a public-health suggestion, not a personal prescription or the “most important” or “most effective” treatment. See the childhood-myopia page.",
        "A doctor may consider low-concentration atropine (a prescription medicine), corneal reshaping, or optical designs that create defocus. The choice depends on age, degree and axial length, and needs individual assessment. See the childhood-myopia page.",
        "For adults, laser refractive surgery or implantable contact lenses are optional procedures. The retina must be checked for disease first. They do not treat disease at the back of the eye.",
        "For presbyopia, drops that make the pupil smaller (miosis) are another option. Approval overseas does not mean they are registered in Hong Kong. Do not order them online yourself. See the relevant page for registration status and the named-patient route.",
      ]),
    ],
  },
  d2: {
    title: "Dry eye",
    tag: "Very common",
    meta: "Gritty dryness · do not dismiss severe cases as “just dry eye”",
    keyPoints: [
      "Dry eye often means the tear film is unstable or insufficient. In Hong Kong, evaporative dry eye is common and may occur with meibomian gland dysfunction (the oil-producing glands in the eyelids are not working well).",
      "Grit, burning and blurred vision that comes and goes can be dry eye. Tearing can still happen with dry eye.",
      "A sudden drop in vision or sudden blindness, or severe eye pain with headache and vomiting: go to A&E now.",
      "Severe pain and sensitivity to light, a very red and swollen eye with heavy discharge, or dry mouth, joint pain or rash as well: do not assume it is ordinary dry eye. Get medical assessment as soon as possible, ideally the same day.",
    ],
    blocks: [
      h("What it is"),
      p("The tear film is the thin layer of oil, water and mucus that covers the eye. It cannot stay stable, or there may not be enough of it. Dry eye is very common in urban Hong Kong."),
      p("Evaporative dry eye often happens when the meibomian glands (the oil-producing glands in the eyelids) do not work well. The eyelids have about 25–40 of these glands. If they make too little oil, tears evaporate quickly. Screens, air conditioning, contact lenses, some medicines and menopause can make it worse. The International Dry Eye Workshop (TFOS DEWS II) describes dry eye as an eye-surface disease with several causes. Inflammation and tears that become too salty (high osmolarity) can form a cycle that makes symptoms worse."),
      h("Symptoms / when to seek care"),
      ul([
        "A gritty or burning feeling, or a sensation that something is in the eye. Tearing can sometimes be a reflex response.",
        "Vision may blur from time to time and improve briefly after blinking.",
        "The eyelids may feel sticky in the morning, with foamy discharge at the lid margin.",
      ]),
      w("A sudden drop in vision or sudden blindness: go to A&E now. Severe eye pain with headache and vomiting: go to A&E now. Severe pain with sensitivity to light, one very red and swollen eye with heavy discharge, or dry mouth, joint pain or rash as well: do not treat this as ordinary dry eye. Get a doctor’s assessment as soon as possible, ideally the same day."),
      h("What a doctor may discuss"),
      ul([
        "Cut down long periods of screen use. Look into the distance from time to time, blink deliberately and add moisture to the air. The “20-20-20” rule is a memory aid, not a regimen proven in a large trial.",
        "Preservative-free artificial tears are lubricants used to relieve symptoms. The formulation, frequency and preservative content are covered on the ocular surface lubricants page.",
        "After a warm compress, massage the lid margin and clean it. This is common home care for meibomian gland dysfunction. Keep the compress at a comfortable, moderate temperature. See the warm-compress page.",
        "Anti-inflammatory eye drops (for example, the ciclosporin class) are prescription medicines. A registered doctor decides whether they are suitable under Hong Kong registration. They are not over-the-counter products for self-purchase.",
        "If symptoms are more severe, a doctor may discuss punctal plugs (small devices that reduce tear drainage) or other clinic procedures. Results vary from person to person, and not everyone needs them.",
      ]),
    ],
  },
  d3: {
    title: "Cataract",
    tag: "Lens clouding",
    meta: "Gradual blur and glare · discuss surgery with an ophthalmologist when daily life is affected",
    keyPoints: [
      "A cataract is clouding of the natural lens. It is not a film on the surface, and eye drops cannot dissolve it.",
      "Gradual blur, glare and faded colours are common. If daily life or driving is affected, discuss surgery with an ophthalmologist.",
      "“Wait until it is ripe” is not the usual rule with modern ultrasound cataract surgery. Timing depends on how the cataract affects you, not on waiting for a “fully ripe” lens.",
      "Sudden severe pain, nausea and a steamy or foggy cornea (the clear front surface of the eye): consider acute angle closure and go to A&E now.",
    ],
    blocks: [
      h("What it is"),
      p("The proteins in the natural lens break down and become cloudy. Age is the most common reason. Ultraviolet light, diabetes, long-term steroid use, eye injury and high myopia are also linked with cataracts. In Hong Kong, cataract surgery commonly uses phacoemulsification (ultrasound to break up and remove the cloudy lens) and places an intraocular lens (IOL, an artificial lens) in the eye. Whether surgery is needed depends on your examination and how daily life is affected. A doctor can explain this; this page is not an advertisement."),
      w("Waiting until the cataract is “ripe” is not the usual rule in the modern phacoemulsification era. A harder lens often needs more ultrasound energy. This can increase the risk of damage to the corneal endothelium (the cell layer at the back of the cornea) and other complications. Surgery is considered when vision or glare affects daily life, driving, or monitoring of the fundus (the back of the eye) — not while waiting for a “fully ripe” lens."),
      h("Common symptoms"),
      ul([
        "Gradual blurring, faded colours, glare at night or double vision",
        "Your glasses prescription may change noticeably over a short time, or night driving may become difficult",
        "If you have high hyperopia (long sight) and a shallow anterior chamber (the space in front of the iris), a thicker lens can narrow the drainage angle further. This can increase the risk of acute angle-closure glaucoma.",
      ]),
      h("What a doctor may discuss"),
      ul([
        "In the early stages, glasses and better lighting may help.",
        "Surgery needs an in-person assessment. A doctor may explain phacoemulsification (a small incision at the edge of the cornea, usually with numbing eye drops) and the different intraocular lens classes.",
        "The lens’s optical design depends on the fundus (the back of the eye), corneal astigmatism, night-driving needs and your expectations about glasses. No one lens suits everyone.",
        "The steps, lens classes and published risks, including posterior capsule opacity (clouding behind the lens implant), are covered on the phacoemulsification and intraocular lenses page. Published complication figures are study results, not your personal prediction or a clinic’s success rate.",
        "See “The day of cataract surgery and lens implantation” for what happens on the day.",
        "See “The day of posterior capsulotomy” for the laser day for posterior capsule opacity.",
      ]),
    ],
  },
  d4: {
    title: "Glaucoma",
    tag: "Lost nerve fibres and visual field cannot be restored",
    meta: "Open-angle · normal-tension · ocular hypertension (high pressure) · angle-closure attack",
    keyPoints: [
      "Glaucoma can damage the optic nerve. Open-angle glaucoma is often painless and the visual field may slowly narrow. High eye pressure is not required for glaucoma to be present.",
      "An acute angle-closure attack can cause a red, painful eye, headache, vomiting, rainbow halos and a sudden drop in vision. Go to A&E now. If you cannot get there, call 999.",
      "If you know you have narrow angles or have had an attack, tell the examiner before dilation or before taking some over-the-counter medicines. Do not buy dilating drops yourself to “clear your eyes”.",
      "Chronic angle closure can be painless. A personalised target eye pressure and OCT/visual-field monitoring are covered on the glaucoma-monitoring page.",
    ],
    blocks: [
      h("What it is"),
      p("Glaucoma is a group of diseases that can damage the optic nerve over time. Eye pressure is often involved, but damage can happen even when pressure is in the statistically normal range. Lost nerve fibres and visual field cannot be restored. Treatment aims to slow worsening, not to cure glaucoma. Angle closure is more common in Chinese people than in many Western groups."),
      p("The types below help with understanding. Only an ophthalmologist can diagnose glaucoma after an in-person assessment."),
      h("1. Primary open-angle glaucoma"),
      p("In primary open-angle glaucoma, the drainage angle is open. The drainage channel (the trabecular meshwork) has more resistance, so eye pressure is often raised. Early disease usually has no symptoms and may be found during screening or an eye examination. Risk factors include age, family history, high myopia and a thin cornea."),
      p("A doctor may discuss pressure-lowering eye drops or selective laser trabeculoplasty (SLT, a laser treatment for the drainage angle). The LiGHT trial supports SLT as one first-line option for suitable people. It is not mandatory for everyone and is not a personal guarantee. If drops or laser are not enough or are not tolerated, the doctor may discuss surgery. Monitoring needs eye pressure, visual field and OCT (a scan of the optic nerve and retina), not just one pressure reading."),
      h("2. Normal-tension glaucoma"),
      p("Normal-tension glaucoma means there are glaucomatous changes to the optic disc and visual field, but repeated pressure measurements remain in the statistically normal range. A commonly cited upper limit is around 21 mmHg, but this is not the same cut-off for everyone. It is also seen in East Asia."),
      p("Possible related factors include bleeding in the optic disc, low blood pressure at night, sleep apnoea and migraine. Whether further tests are needed is for the doctor to decide."),
      p("The CNTGS study found that, after accounting for cataract effects, the group whose pressure was lowered by a further 30% or so had less worsening. However, the intention-to-treat analysis found no significant difference, and many untreated people also did not worsen. Whether to lower pressure actively should therefore be assessed individually by the doctor."),
      p("A doctor may also need to exclude compression of an atypical optic nerve or another optic nerve disease. This is the doctor’s job, not something to do yourself with an MRI."),
      h("3. Ocular hypertension"),
      p("Ocular hypertension means pressure is above the usual cut-off, but the optic disc and visual field still look normal. High pressure does not always mean glaucoma, and not everyone needs drops immediately. The OHTS study found that some people developed open-angle glaucoma over the following years. A thin cornea, higher pressure and a larger cup-to-disc ratio (the central hollow of the optic disc looks larger) are important to consider."),
      p("A doctor may discuss monitoring or lowering pressure by about 20%. Regular follow-up is still needed: a normal visual field today does not guarantee it will be normal in five years."),
      h("4. Angle closure and an acute attack"),
      p("The iris blocks the route by which aqueous fluid (the fluid inside the eye) reaches the trabecular meshwork. Hyperopia, a shallow anterior chamber, a thicker lens with age and Chinese ancestry are associated with angle closure."),
      p("Stages such as suspect closure, angle closure and angle-closure glaucoma are research and teaching labels. They are not for self-diagnosis. Chronic closure can be painless, with repeated pressure rises and slow visual-field loss."),
      p("Public research linked to the Zhongshan Ophthalmic Center helps show how common “narrow angles” are in Chinese populations. These are population figures, not your personal risk or a clinic outcome guarantee."),
      p("In the Guangzhou Liwan Eye Study (a Zhongshan team study), among urban Chinese people aged ≥50 who had open angles at baseline, about one in five developed some form of primary angle closure over ten years. The cumulative figure for any stage was about 20.5%. Most were suspect closure or PACS (primary angle-closure suspect); fewer progressed to angle-closure glaucoma or PACG (primary angle-closure glaucoma). A thicker lens, shallower anterior chamber and narrower angles were associated with higher incidence."),
      p("In the Zhongshan Angle-Closure Prevention (ZAP) Trial, community-screened people with primary angle-closure suspect (PACS) in both eyes received laser peripheral iridotomy (LPI, a laser procedure that creates a small opening in the iris) in one eye, with the other eye as the control. LPI reduced later progression to angle-closure-related endpoints. Even so, overall progression and acute attacks remained relatively uncommon in this community PACS group. Whether to offer preventive laser is an individual risk decision for a doctor. This page does not guarantee that everyone must or must not have it."),
      w("An acute angle-closure attack is an emergency. Pressure can rise to tens of mmHg in a short time. Symptoms include a red, painful eye; headache; nausea or vomiting; rainbow halos around lights; a sharp drop in vision; a steamy cornea; and a mid-dilated pupil that does not respond. Hours without pressure lowering can permanently damage the optic nerve. Go to A&E now. If you cannot get there yourself, call 999. Do not put dilating drops in yourself, do not stay in a dark room and endure it, and do not wait for a private clinic to open. The other eye may also be narrow. After emergency care, a doctor may offer preventive laser iridotomy to the other eye."),
      h("Dilating drops and medicines: why they may trigger an acute attack (education, not a prescription)"),
      p("When the pupil is partly dilated, the peripheral iris can block the outflow of aqueous fluid (pupillary block). If the front of the eye is already narrow or shallow, this can trigger acute angle closure. Higher-risk groups usually include people with known narrow angles or a history of angle closure, hyperopia or a shallow anterior chamber, and older Chinese adults, especially women. These are population and anatomical estimates, not personal probability guarantees."),
      p("Topical dilating drops (used for eye examinations): clinics commonly use short-acting mydriatic drops (drops that widen the pupil) to examine the fundus. Most people are fine. If you know you have narrow angles, have had an acute attack, or were told “do not dilate”, tell the examiner before dilation. Do not buy dilating drops yourself to “clear your eyes”."),
      p("Systemic or over-the-counter medicines: some cold or cough remedies, antihistamines, anticholinergic or sympathomimetic ingredients, and some psychiatric or anti-Parkinson medicines can widen the pupil or move the ciliary body and trigger an attack. Reviews of medicine-induced angle closure describe this mechanism; no brand names are listed here. A Hong Kong prospective series reported that some people with acute primary angle closure had a recent upper respiratory infection or had taken cough medicine. This is an observation from that study. It does not mean that a cold always causes an attack, and it is not a brand comparison. If you have a history of narrow angles, tell the doctor or pharmacist before getting medicines. If you develop a red, painful eye, rainbows, nausea or vomiting, or a sudden drop in vision, go to A&E or call 999 now. Do not add more dilating drops or “wait one more night”."),
      p("Spending long periods in the dark or feeling emotionally aroused can also dilate the pupil. This is the same physiological pathway described in trigger education. It does not mean that turning off the lights will inevitably cause an attack."),
      ul([
        "A&E may use several ways to lower pressure, including topical drops, oral or intravenous carbonic-anhydrase inhibitors (a class of pressure-lowering medicine), or hyperosmotic agents (a class of osmotic medicine). The duty doctor chooses according to kidney function and allergy history.",
        "Once the cornea is clearer, laser peripheral iridotomy is often performed. Some people later need discussion of early lens extraction. The EAGLE trial had strict entry criteria; see the hyperopia/shallow-chamber page. This does not apply to every narrow angle.",
      ]),
      h("Three care directions a doctor may discuss (education overview, not a prescription)"),
      p("Glaucoma care usually has three paths. They can be used alone or in sequence. The right path depends on the type (open-angle, angle-closure or normal-tension, for example), the target pressure, changes in the visual field and optic nerve, side effects, and whether drops can be taken on schedule. Only an ophthalmologist can decide. This page does not rank which is “best” or quote a clinic’s success rate."),
      ul([
        "Pressure-lowering drops (long-term medicine): these are the long-term foundation for most open-angle disease and ocular hypertension. Taking them on time and avoiding missed doses is one modifiable reason for worsening. The glaucoma drops page explains the mechanisms, cautions and technique for five topical classes. No product names are listed here. Do not stop them on your own or lend leftover bottles.",
        "Laser: for open-angle disease or ocular hypertension, selective laser trabeculoplasty (SLT) and similar treatments may be considered. The LiGHT randomised trial (Gazzard et al., Lancet 2019) supports SLT as one first-line option for suitable people. A later six-year visual-field progression analysis (Montesano et al.) also found slower average field worsening in the SLT-first group. These are public trial and analysis results, not your personal prognosis, a brand comparison, or a requirement that everyone have laser treatment. Field already lost cannot be restored. The doctor decides whether laser is suitable and whether drops can be reduced. Micropulse laser trabeculoplasty (MLT) is in the same trabecular-laser family but delivers energy differently; see the dedicated MLT page. This overview does not rank which is better. For angle-closure-related care, laser peripheral iridotomy (LPI) and similar treatments are discussed above. Preventive laser is not “everyone must” or “everyone must not”. Drops or further surgery may still be needed after laser.",
        "Surgery (more often discussed when drops or laser are not enough or are not tolerated): options include traditional filtering surgery (for example, the trabeculectomy class), aqueous drainage devices, and several minimally invasive glaucoma surgery (MIGS) classes. Indications, risks and aftercare differ widely. The dedicated ELT/trabecular-bypass page compares the mechanisms of excimer laser trabeculostomy (ELT) and trabecular-bypass MIGS. The aim is still to lower pressure and slow worsening; lost field does not return. This page quotes no success rates, lists no device or implant brand names, and has no DIY postoperative drop timetable.",
      ]),
      p("For a personalised target pressure and help reading OCT or visual-field reports, see the glaucoma-monitoring hub for target eye pressure (IOP), OCT/visual-field results and report interpretation."),
      h("Seeking care and what a doctor may discuss"),
      ul([
        "See the glaucoma-monitoring hub for a personalised target pressure, OCT, visual field and report interpretation. Lost field does not return.",
        "Pressure-lowering drops must be taken on schedule. Missed doses are a preventable reason for worsening. The glaucoma drops page covers five classes, their mechanisms and cautions.",
        "Laser treatments (iridotomy or trabeculoplasty) and surgery classes need individual assessment. This page does not quote clinic success rates.",
      ]),
    ],
  },
  d5: {
    title: "Age-related macular degeneration",
    tag: "Central vision",
    meta: "Straight lines look bent or a central dark patch: same-day ophthalmic assessment",
    keyPoints: [
      "Age-related macular degeneration (AMD) affects central vision. Examination distinguishes dry and wet forms.",
      "An Amsler grid can help you monitor your vision yourself. A normal result does not rule out disease.",
      "New distortion or a central dark patch needs a dilated fundus examination as soon as possible, ideally the same day.",
      "Sudden blindness or a clear curtain in your vision: go to A&E now.",
    ],
    blocks: [
      h("What it is"),
      p("The macula is the part of the retina responsible for fine central vision. This condition is often called AMD for short. Dry AMD is more common. It mainly involves drusen (small deposits) and geographic atrophy (loss of retinal tissue in a map-like pattern). Wet AMD involves leakage and bleeding from new blood vessels in the choroid (the vascular layer beneath the retina). It can damage vision severely and quickly."),
      p("PCV (polypoidal choroidal vasculopathy) is not rare among Chinese people with wet disease. Wet macular neovascularisation and leakage involve several signals. VEGF-A (vascular endothelial growth factor A) promotes endothelial cell growth, new vessels and increased permeability. It is one of the main targets of anti-VEGF treatment. Ang-2 (angiopoietin-2) can weaken vessel stability through Tie-2 and make vessels more responsive to VEGF. Literature reviews and dual-pathway drug labels describe this mechanism, but the independent contribution of Ang-2 inhibition to clinical benefit is still being established."),
      p("Related family factors such as PlGF (placental growth factor) and PDGF (platelet-derived growth factor) are also discussed in how vessels mature and in scar-related processes. No single molecule explains every patient. Whether to inject, and which registered class of medicine to use, is decided only by an ophthalmologist according to the indication. This page does not compare products."),
      h("Symptoms"),
      ul([
        "Straight lines look bent (metamorphopsia, a distortion of vision), there is a central dark patch, or colours look washed out",
        "Recognising faces, reading or seeing traffic lights becomes difficult",
      ]),
      h("Care a doctor may discuss"),
      ul([
        "Stop smoking and have blood pressure and lipids checked and managed. AREDS2-type nutrient formulas are mainly discussed for people who already have intermediate age-related macular changes. They are not for preventing AMD in every healthy eye, and they are not a substitute for stopping smoking. Whether to use them is a doctor’s decision, not an advertisement.",
        "An Amsler grid can be used for self-checks of central vision; see the Amsler grid tool. New distortion, a central dark patch or a sudden drop in vision needs a dilated fundus examination as soon as possible, ideally the same day. Sudden blindness or a clear curtain: go to A&E now.",
        "For wet AMD, an ophthalmologist may consider intravitreal anti-VEGF injections (medicine injected into the vitreous, the gel inside the eye) according to Hong Kong-registered indications. Recovery of lost vision is not guaranteed.",
        "The number of injections and the interval between them vary. OCT (optical coherence tomography, a scan of the retina) follow-up is usual.",
        "PCV is more common in Chinese wet disease. Education figures on how often injections are given are on the intravitreal anti-VEGF page; this is not a product comparison.",
        "See “The day of an intravitreal anti-VEGF injection” for the day of treatment and which symptoms afterwards mean A&E.",
      ]),
      p("Nutrition reference: AREDS2 Research Group, JAMA 2013. No product names are listed on this page."),
    ],
  },
  d6: {
    title: "Diabetic retinopathy",
    tag: "Regular eye checks",
    meta: "Often causes no symptoms early · regular dilated fundus (back-of-eye) checks",
    keyPoints: [
      "Diabetes can damage the retina. Early diabetic retinopathy may have no symptoms, so do not wait until your vision is affected.",
      "Have dilated fundus (back-of-eye) examinations at the intervals advised by your ophthalmologist. The timing depends on the stage of disease.",
      "If floaters suddenly increase but you have no curtain or sudden blindness, arrange a dilated examination as soon as possible, ideally the same day.",
      "A curtain, a dark shadow blocking your vision, or a sudden drop in vision means go to A&E now.",
    ],
    blocks: [
      h("What it is"),
      p("Diabetic retinopathy happens when long-term high blood sugar damages the tiny blood vessels in the retina (the light-sensitive layer at the back of the eye). This can cause leakage, swelling of the macula (the central part of the retina used for fine vision), reduced blood flow, and abnormal new vessels."),
      p("The new vessels can bleed or pull the retina away from its normal position. Early disease can cause no symptoms, so do not wait until you cannot see. This is an eye complication of diabetes. A registered doctor should coordinate your medical and eye care."),
      h("Symptoms"),
      ul([
        "Early disease may cause no symptoms.",
        "Later, you may notice blurred vision, a sudden shower of floaters (spots or threads drifting in your vision), a dark shadow, or reduced central vision.",
      ]),
      p("A sudden increase in floaters, with no curtain or sudden blindness, needs a dilated fundus examination as soon as possible, ideally the same day."),
      p("A curtain, a dark shadow, or a sudden drop in vision means go to A&E now. Early disease can be silent, so do not wait until you cannot see."),
      h("What a doctor may discuss"),
      ul([
        "Your medical team will monitor your blood sugar, blood pressure and lipids. The eye team will examine the fundus and treat eye complications.",
        "Trials such as UKPDS have linked tighter glucose control with a lower risk of microvascular complications, including retinopathy. Studies often report a relative risk reduction (a comparison between groups). The absolute risk reduction depends on your starting risk, so you cannot apply a study percentage directly to yourself. Your medical team sets glucose targets; the eye team does fundus examinations.",
        "Have dilated fundus examinations at intervals chosen by your ophthalmologist. Most people need regular checks, but there is no single date that suits everyone.",
        "For diabetic macular oedema (swelling of the central retina), an ophthalmologist may consider an intravitreal injection (medicine injected into the gel inside the eye) and other care. Do not self-medicate. The intravitreal anti-VEGF page gives education about anti-VEGF medicine compared with laser alone. This is not your personal prognosis or a comparison of brands.",
        "If your doctor arranges an injection, see “The day of an intravitreal anti-VEGF injection” for the order of the day. This page does not treat scatter laser for proliferative disease (widespread new vessels) as the same procedure.",
        "For proliferative disease, a doctor may consider retinal laser or vitrectomy (surgery involving the gel inside the eye), based on an individual assessment.",
        "During pregnancy, closer monitoring is needed.",
      ]),
    ],
  },
  d7: {
    title: "Conjunctivitis",
    tag: "Red eye",
    meta: "Red, itchy eye · do not buy steroid drops yourself for more severe allergy; a doctor must assess you",
    keyPoints: [
      "Conjunctivitis is inflammation of the conjunctiva (the clear tissue covering the white of the eye). Red, itchy eyes are common. Infection and allergy are among the causes.",
      "Do not buy steroid eye drops yourself for more severe allergy. A doctor must assess you.",
      "Severe eye pain with headache and vomiting, or a sudden drop in vision or sudden blindness: go to A&E now.",
      "Severe pain and sensitivity to light, or contact-lens-related pain and light sensitivity that persists after removing the lens: have an eye assessment as soon as possible, ideally the same day.",
    ],
    blocks: [
      h("What it is"),
      p("Conjunctivitis is inflammation of the conjunctiva (the clear tissue covering the white of the eye). The sections below separate infectious, allergic (including more severe VKC/AKC), and medicine-related causes. These causes need different care; do not reuse the same leftover bottle of drops."),
      h("Infectious"),
      p("Viral conjunctivitis often causes watery discharge and spreads easily through hand-to-eye contact and shared towels. This is general public-health education, in the spirit of CDC/AAO guidance. Bacterial discharge tends to be stickier."),
      p("In adults with a risk of sexually transmitted infection, a doctor may explain or check for chlamydia- or gonococcus-associated conjunctivitis. Public references include the MSD Manual. This is not something to treat by buying medicine yourself. Do not buy steroid eye drops yourself."),
      h("Allergic (including VKC / AKC)"),
      p("Itching is usually the main symptom. Vernal keratoconjunctivitis (VKC) and atopic keratoconjunctivitis (AKC) are more severe, long-lasting allergies. They can lead to a shield ulcer (an ulcer on the cornea, the clear front surface of the eye), so they are not an ordinary red eye. Do not buy steroid drops yourself."),
      p("See the allergic-conjunctivitis treatment page for medicine classes and principles. See the allergy and the Hong Kong environment page for local triggers."),
      h("Medication-related"),
      p("Benzalkonium chloride (BAK), a common preservative in multi-dose drops, can irritate the surface of the eye (Goldstein et al., Eye 2022)."),
      p("Long-term eye drops, especially glaucoma drops, have also been discussed in the literature as causing scarring or pseudopemphigoid-like conjunctivitis (Singh et al., Ocul Surf 2022). This needs an ophthalmologist’s assessment. It is not a guide for stopping or changing medicines yourself."),
      h("Common symptoms"),
      ul([
        "Red eye, discharge, a gritty feeling, or sensitivity to light.",
        "Allergy often causes intense itching. VKC/AKC may cause large papillae (small bumps on the conjunctiva) and involvement of the cornea.",
      ]),
      h("When it is urgent"),
      ul([
        "Pain with headache and vomiting: go to A&E now. The doctor needs to rule out acute angle-closure glaucoma (a sudden rise in eye pressure).",
        "A sudden drop in vision or sudden blindness: go to A&E now.",
        "Severe sensitivity to light and pain without those red flags: have an eye assessment as soon as possible, ideally the same day, to rule out keratitis (inflammation of the cornea).",
        "Contact-lens-related pain and light sensitivity: if it still hurts after removing the lens, have the same-day assessment. Do not delay.",
      ]),
      h("What a doctor may discuss"),
      ul([
        "Wash your hands often, do not share towels, and pause contact lens use while symptoms are troublesome. Cool compresses and allergy advice from a doctor or pharmacist may also help.",
        "Viral conjunctivitis often needs supportive care only. Antibiotics may be considered for bacterial infection.",
        "For general allergy, avoid triggers. A doctor or pharmacist can decide whether antihistamines or mast-cell stabilisers are suitable, based on registration in Hong Kong.",
        "Medicine classes for VKC/AKC are covered on the related page. All require a doctor’s prescription.",
        "Prescription drops may be needed if a doctor assesses them as suitable. Never use steroid drops long term on your own.",
      ]),
    ],
  },
  d8: {
    title: "Floaters and retinal detachment risk",
    tag: "Do not ignore flashes",
    meta: "New flashes or more floaters: same-day dilated assessment",
    keyPoints: [
      "Floaters are often clumps or opacities (cloudy areas) in the vitreous (the gel inside the eye). Do not assume that new or suddenly more floaters are harmless.",
      "New flashes or a clear increase in floaters need a dilated fundus examination as soon as possible, ideally the same day.",
      "A curtain in your vision or sudden blindness means go to A&E now.",
      "A doctor decides whether a retinal tear needs laser after a dilated examination. Do not go home and wait for laser if the retina is detached.",
    ],
    blocks: [
      h("What it is"),
      p("The vitreous (the gel inside the eye) can liquefy and shrink. Collagen fibres clump together and cast shadows, which you notice as floaters (spots or threads drifting in your vision)."),
      p("Most floaters are caused by a posterior vitreous detachment (the vitreous pulling away from the back of the eye), which is usually benign. A few can warn of a retinal tear or bleeding."),
      p("High myopia (short-sightedness, usually ≥ 600 degrees) can bring these changes on in your 20s or 30s. It can also increase the risk of tears and retinal detachment."),
      h("Often benign — still needs a doctor to confirm"),
      ul([
        "Only a few stable specks or threads that have not changed for years.",
        "They move with your eye, and there is no missing area in your visual field.",
        "No flashes, and your vision is unchanged.",
        "A dilated examination has already ruled out a retinal tear.",
      ]),
      h("Same-day dilated exam (see an ophthalmologist as soon as possible)"),
      ul(["A sudden shower of many new specks", "Frequent flashes, especially in the dark"]),
      h("Go to A&E now (curtain or sudden vision loss)"),
      ul(["A curtain or shadow across your visual field", "Any sudden, sharp drop in vision or sudden blindness"]),
      h("What a doctor may discuss"),
      ul([
        "New or suddenly more floaters need a dilated examination as soon as possible, ideally the same day. Do not diagnose them yourself. A curtain or sudden loss of vision means A&E.",
        "Most benign floaters are simply observed. Your brain may notice them less over the following months.",
        "YAG vitreolysis (a laser treatment sometimes considered for floaters) is not routine. Evidence and suitable cases are limited, so a doctor must weigh the risks to eye pressure, the lens and the retina.",
        "Vitrectomy (surgery involving the gel inside the eye) can remove floaters, but it can speed up cataract formation and carries a risk of retinal detachment. It is only discussed when symptoms badly affect daily life and a doctor agrees it is appropriate.",
        "The risk of a tear depends on its type. A symptomatic horseshoe tear with traction (pulling on the retina) is higher risk. An asymptomatic atrophic hole or an operculated hole (a hole covered by a flap) is lower risk. Laser is decided after dilation, not from one percentage.",
        "If your doctor suggests barrier laser, see “The day of argon retinal barrier laser” for the order of the day. YAG vitreolysis is a different treatment and is not routine.",
      ]),
    ],
  },
  d9: {
    title: "Blepharitis, stye and chalazion",
    tag: "Eyelid problems",
    meta: "Red eyelid lumps · do not squeeze them yourself",
    keyPoints: [
      "Blepharitis is inflammation along the eyelid margin. A stye is usually a painful, sudden infection. A chalazion is often a lump caused by a blocked meibomian gland (an oil-producing gland in the eyelid).",
      "Do not squeeze eyelid lumps hard yourself.",
      "Warm compresses are common home care. If they do not help or the lump persists, a doctor may discuss incision and curettage (opening and scraping out the lump).",
      "Marked red, painful swelling, fever, affected vision, or a rapidly enlarging lump needs prompt medical assessment. If it is severe or you cannot travel, call 999 or go to A&E.",
    ],
    blocks: [
      h("What it is"),
      p("Blepharitis is long-lasting inflammation around the roots of the lashes. It is often linked with meibomian gland dysfunction, Demodex (a tiny eyelash mite), or seborrhoea (oily skin)."),
      p("A stye is a sudden, painful bacterial infection. A chalazion is a lump caused by a blocked meibomian gland and a granuloma (a small area of inflamed tissue). It is usually less painful."),
      p("Incision and curettage is considered only if home care does not help, and only after a doctor decides."),
      h("Common symptoms"),
      ul([
        "Red, swollen eyelids, crusting, sticky lids in the morning, or lost lashes.",
        "A painful or painless lump on the eyelid.",
      ]),
      h("What a doctor may discuss"),
      ul([
        "A doctor may suggest warm compresses, gentle massage and cleaning along the lid margin as home care. Follow the advice given at your consultation about how long and how to do it. Do not squeeze.",
        "A stye may need prescribed antibiotics. If attacks keep happening, a doctor may consider an eye prescription or medical tests according to the risk. This is not automatically needed every time.",
        "Chalazion incision and curettage is usually done through the inner surface of the lid (the conjunctival side) to reduce scarring on the skin. Recurrence varies with the technique and the person; it is not your personal prognosis.",
        "If your doctor suggests incision and curettage, see “The day of chalazion incision and curettage” for what happens on the day.",
        "Atypical lumps, lumps that do not resolve, or recurrent lumps with lash loss, an ulcer or thickening may need a laboratory test. This is especially important in older people. Not every recurrent chalazion is sent for testing automatically.",
      ]),
    ],
  },
  d10: {
    title: "Pterygium",
    tag: "Sun and wind",
    meta: "A triangular growth on the white · protect from UV",
    keyPoints: [
      "A pterygium is a growth of conjunctival tissue (the clear tissue on the white of the eye) onto the cornea (the clear front surface). It often grows from the nasal (inner) side and is linked with long-term ultraviolet (UV) light and wind or dust.",
      "It can cause a foreign-body sensation (a gritty feeling) and astigmatism (blurred or distorted vision). Larger growths may cover the pupil.",
      "Sun protection and reducing long-term UV exposure are the focus of this education page, not a recommendation to buy a product.",
      "A doctor decides whether surgery is needed after an examination and according to your symptoms. This page does not compare clinics.",
    ],
    blocks: [
      h("What it is"),
      p("A pterygium is a fibrovascular growth (tissue containing small blood vessels) that grows onto the cornea. It is often linked with long-term UV exposure."),
      p("It often grows from the nasal side and is associated with wind, dust and outdoor work. A larger growth can cause astigmatism or cover the pupil."),
      p("Hats and sunglasses are everyday ways to protect your eyes. This page is not a shop or a product recommendation."),
      h("Common symptoms"),
      ul([
        "A triangular growth on the white of the eye, extending towards the cornea.",
        "Redness, a gritty sensation, or reduced vision when the growth is larger.",
      ]),
      h("What a doctor may discuss"),
      ul([
        "Protect your eyes from UV with a hat and sunglasses that block UV.",
        "Lubricating drops may be used for irritation or redness. A doctor decides whether a short course of anti-inflammatory drops is needed.",
        "A doctor may discuss surgery if the growth is increasing quickly, affects vision, repeatedly becomes inflamed, threatens the visual axis (the line used for looking straight ahead), or causes astigmatism. Conjunctival grafting (a graft of surface tissue) is often done at the same time to reduce recurrence.",
        "It can come back. The chance varies from person to person, and this page does not guarantee that it will not grow again or quote success rates.",
      ]),
    ],
  },
  "t-allergy": {
    title: "Allergic conjunctivitis — principles",
    tag: "Needs medical assessment",
    meta: "Seasonal or year-round · more severe types (vernal / atopic keratoconjunctivitis)",
    keyPoints: [
      "Allergic conjunctivitis can be seasonal or year-round. More severe types include vernal and atopic keratoconjunctivitis (VKC and AKC).",
      "Care focuses on avoiding triggers and using medicine classes only under a doctor’s guidance. This page does not promote brands.",
      "Do not keep using steroid eye drops for longer than your doctor advises. Long-term use can raise eye pressure and cataract risk, so review is needed.",
      "Off-label eyelid tacrolimus is covered on related pages. Warning signs and steroid-sparing options are on the steroid-sparing page.",
    ],
    blocks: [
      p(
        "Allergic conjunctivitis is inflammation of the conjunctiva (the clear tissue covering the white of the eye) caused by an allergy. It can be seasonal or year-round. Vernal keratoconjunctivitis (VKC) and atopic keratoconjunctivitis (AKC) are more severe types. This page explains medicine classes and known risks for discussion with a doctor. It does not recommend buying any product. Prescription medicines need a registered doctor. Off-label use (use not listed on the registered label) needs informed consent.",
      ),
      h("Steroid eye drops and ointments"),
      p(
        "These are prescription-only medicines. Studies report that acute inflammation may ease within one to two days. In Hong Kong, doctors choose the strength according to severity and monitor eye pressure and the lens. Do not extend the course or buy leftover “strong” drops yourself.",
      ),
      ul([
        "Raised eye pressure (steroid glaucoma); some people respond more strongly to steroids",
        "Posterior subcapsular cataract (clouding behind the lens)",
        "Higher risk of bacterial, herpes simplex and fungal infections",
        "Delayed healing of the cornea (the clear front surface of the eye)",
      ]),
      w(
        "Do not extend steroid drops yourself. Long-term use can raise eye pressure and cataract risk. Your doctor needs to review you.",
      ),
      h("Ciclosporin eye drops"),
      p(
        "Ciclosporin is a prescription medicine that helps calm the immune system. It often takes weeks to work. Registration examples, EU public information and the different VKC/AKC labels are explained on the steroid-sparing medicines page.",
      ),
      h("Tacrolimus ointment (eyelids)"),
      p(
        "In Hong Kong, tacrolimus ointment is mainly registered for skin conditions. Use on the eyelids is usually off-label, and it must not be used as eye drops. See the steroid-sparing hub and the eyelid-tacrolimus page for warnings and when to seek urgent care.",
      ),
    ],
  },
  "t-vegf": {
    title: "Intravitreal anti-VEGF injection",
    tag: "Doctor’s decision",
    meta: "Often called a back-of-the-eye injection in Hong Kong",
    keyPoints: [
      "Anti-VEGF injections are used for some new blood vessels or swelling in the macula (the central part of the retina). An examination decides whether they suit you.",
      "This page explains treatment classes and the day of the visit. It does not sell medicines, rank products or promise better vision.",
      "After an injection, worse pain, worse redness or a sudden drop in vision means go to A&E now. The doctor needs to rule out endophthalmitis (infection or severe inflammation inside the eye).",
      "New flashes or many more floaters, without a curtain or sudden blindness, need a dilated eye examination as soon as possible, ideally the same day.",
    ],
    blocks: [
      p("Anti-VEGF medicines block a signal called VEGF (vascular endothelial growth factor) that can make new blood vessels grow. They are injected into the vitreous (the gel inside the eye) for some diseases affecting the macula (the central part of the retina). An ophthalmologist decides whether treatment suits you, which Hong Kong-registered medicine to use, and how often and how far apart injections should be. This decision follows an examination and optical coherence tomography (OCT, a scan of the retina). This page does not promote any injection or promise better vision."),
      h("Anti-VEGF medicines discussed in Hong Kong (INN only)"),
      p("Depending on Hong Kong-registered uses and current supply, a doctor may discuss one or more of the following international nonproprietary names (INNs). An INN is a generic medicine name. Trade names are not listed here, to avoid medicine advertising:"),
      {
        type: "table",
        rows: [
          ["INN", "Education note"],
          [
            "ranibizumab",
            "An anti-VEGF-A fragment. It is one of the medicines used in large trials for wet macular disease (see below).",
          ],
          [
            "aflibercept",
            "A VEGF trap (a way of binding VEGF). VIEW and related studies showed different injection schedules with vision outcomes comparable to monthly ranibizumab.",
          ],
          [
            "brolucizumab",
            "A single-chain antibody fragment. HAWK/HARRIER met the trial standard for being no worse than aflibercept. Intraocular inflammation (inflammation inside the eye) needs an individual discussion, including retinal vasculitis (inflammation of retinal blood vessels) and vascular occlusion (blocked blood flow). After injection, a sudden vision drop, many new floaters or a missing area in your visual field needs prompt care. A sharp drop or curtain means A&E.",
          ],
          [
            "faricimab",
            "A medicine that targets two signals (Ang-2 and VEGF-A). TENAYA/LUCERNE explored longer injection intervals.",
          ],
        ],
      },
      p("An ophthalmologist must decide whether treatment suits you, which medicine to use, the interval and whether public or private supply is used. This depends on your examination and Hong Kong registration. Overseas approval does not mean a medicine is registered or available for you in Hong Kong. This page does not rank which INN is “best”, and it is not a clinic success rate."),
      note(
        "Trials elsewhere may use anti-VEGF INNs that are uncommon in Hong Kong practice. Those results are only a general guide to the treatment class. They do not mean that a medicine should be prescribed here.",
      ),
      h("Polypoidal choroidal vasculopathy (PCV) — education"),
      p("PCV is more common in East Asian and Chinese people with wet macular disease. It often needs tests such as indocyanine green angiography (ICGA, a dye-based scan) to help distinguish it. Do not label it yourself. The Asian multicentre EVEREST II randomised trial (JAMA Ophthalmol 2020) studied people with symptomatic macular PCV. It compared ranibizumab alone with ranibizumab plus verteporfin photodynamic therapy (vPDT). At 24 months, the combination group had greater vision gain and a higher rate of polyp shrinkage, with a lower median (middle) injection count. These are trial results, not your personal prognosis or a comparison of products or clinic success on this site. A specialist decides whether to inject, which Hong Kong-registered INN to use, and whether to add photodynamic therapy (PDT)."),
      h("Diabetic macular oedema: anti-VEGF class — education"),
      p("For centre-involved diabetic macular oedema (DME, swelling in the central retina), anti-VEGF medicines can give better vision outcomes than traditional laser alone in suitable cases. Large trials include aflibercept in VIVID-DME/VISTA-DME (Korobelnik et al.) and Protocol T, which compared several anti-VEGF medicines (Wells et al., DRCR). These are published trial results, not personal prognosis or brand comparisons. VIEW discusses dosing in wet age-related macular degeneration, not as primary DME evidence. A doctor decides which INN and interval to use after considering Hong Kong registration and your examination."),
      h("The procedure — consent education"),
      p("This is an outpatient injection and usually takes a few minutes. Sterile technique and iodine applied to the conjunctiva (the clear tissue on the white of the eye) have the strongest evidence for reducing endophthalmitis. This describes a class of care, not a promotion for any product."),
      p("See “The day of an intravitreal anti-VEGF injection” for the order of the day and diagrams. The steps below are a consent-style outline, not instructions to inject yourself."),
      ol([
        "Confirm the eye, the medicine and your history, including glaucoma, recent surgery and blood thinners.",
        "Use numbing drops. Sometimes a cotton pad soaked in anaesthetic is also used.",
        "Use a speculum (an instrument that holds the eyelids open). Do not talk or reach towards the eye; this reduces droplet contamination.",
        "Clean the conjunctiva and injection site with diluted povidone-iodine for at least about 30 seconds. Some guidance, including UK guidance, asks for several minutes. Follow the duty doctor’s sterile protocol. If you are allergic to iodine, use the alternative specified by the doctor. Do not switch to saline yourself.",
        "Measure from the limbus (the edge of the cornea). It is often about 3.5–4.0 mm if your natural lens is present. It may be a little closer, about 3.0–3.5 mm, if there is an implant or no lens. The injection goes into the pars plana (the flat part of the eye), avoiding the horizontal rectus muscle.",
        "Use a fine needle, typically about 0.05 mL. Follow that product’s instructions.",
        "After the needle is removed, press lightly. Check whether you can count fingers or see light, and measure eye pressure if needed.",
        "Follow the review plan. You can often continue your usual drops on the same day. Driving depends on your vision.",
      ]),
      h("Risks reported in the literature (per injection or over time — not any clinic’s statistics)"),
      {
        type: "table",
        rows: [
          ["Event", "Note (education; this page’s bibliography does not map each row to a percentage)"],
          ["Subconjunctival haemorrhage (bleeding under the clear tissue on the white)", "Common; usually fades in 1–2 weeks"],
          ["Floaters or a foreign-body sensation", "Common; caused by the liquid used to carry the medicine or a strand in the vitreous gel"],
          ["A short rise in eye pressure", "Can happen minutes to hours after injection. Tell the doctor if you have glaucoma."],
          ["Endophthalmitis (infection or severe inflammation inside the eye)", "Uncommon but an emergency. The lifetime risk adds with more injections."],
          ["Sterile inflammation or an endophthalmitis-like reaction", "Uncommon; a doctor must distinguish it from infection."],
          ["Touching the lens or causing cataract", "Uncommon; the injection must stay well back in an eye with its natural lens."],
          ["Vitreous haemorrhage (bleeding into the gel inside the eye)", "Uncommon"],
          ["Retinal tear or detachment", "Uncommon. A curtain or sudden vision drop means A&E. New flashes or more floaters without a curtain or sudden blindness need same-day dilation."],
          ["Retinal artery occlusion (a blocked artery supplying the retina)", "Very rare; sudden blindness is an emergency."],
        ],
      },
      ul([
        "After repeated injections, some people have a sustained rise in eye pressure that needs glaucoma-style care.",
        "The literature discusses long-term anti-VEGF treatment and macular geographic atrophy (loss of tissue in the macula). This is a trade-off for the doctor to weigh, not a reason to stop injections yourself.",
        "Product labels mention a theoretical risk of arterial clots. Large studies do not agree about stroke and heart attack. Tell the doctor about cardiovascular disease and do not stop a prescribed medicine yourself.",
        "During pregnancy or when planning pregnancy, most products lack enough data. This needs an individual discussion.",
      ]),
      w("After injection, worse pain, worse redness or a sudden drop in vision means go to A&E now. The doctor needs to rule out endophthalmitis. Do not wait for a routine clinic. If you cannot get there, call 999. A curtain or sudden blindness also means A&E. New flashes or a clear increase in floaters, without those warning signs, need a dilated fundus examination as soon as possible, ideally the same day."),
    ],
  },
  "t-chalazion": {
    title: "Incision and curettage of a chalazion",
    tag: "Consent summary",
    meta: "Inner-lid (conjunctival-side) incision",
    keyPoints: [
      "Incision and curettage (opening and scraping out a chalazion) is usually a day-case procedure through the inner surface of the lid. This is a consent summary, not a DIY cut.",
      "Do not squeeze the lump. Warm compresses before and after treatment follow your doctor’s advice.",
      "A lump that keeps returning, or one with an ulcer, lash loss or in an older adult, may need a laboratory test to rule out sebaceous carcinoma (cancer). Not every recurrence is sent automatically.",
      "Marked eyelid redness and pain, fever, affected vision or a rapidly growing lump needs prompt medical assessment. If it is severe or you cannot travel, call 999 or go to A&E.",
    ],
    blocks: [
      p("If a doctor recommends incision, the consent discussion may cover the steps below. Many chalazia shrink after weeks of warm compresses and eyelid cleaning. Not every lump needs surgery; an examination decides."),
      p("See “The day of chalazion incision and curettage” for the order of the day and diagrams. The lines below are consent points, not instructions to cut or squeeze the lump yourself."),
      note(
        "These steps are what a doctor may explain for informed consent. They are not instructions to cut or squeeze the lump yourself. Whether to operate, and how, can only be decided in person.",
      ),
      h("Steps"),
      ol([
        "Clean around the eye. Use numbing drops first, then local anaesthetic under the skin of the lid (often a lidocaine-class medicine). Tell the doctor about any allergies.",
        "A chalazion clamp holds the lump, reduces bleeding and helps keep the curette (a spoon-shaped instrument) away from the eyeball.",
        "Usually a small vertical cut is made on the conjunctival (inner lid) side. One aim is to reduce the risk of a skin scar, but this is not a cosmetic guarantee. If the lump is close to the skin, the doctor may use a skin cut instead.",
        "The curette removes the granuloma contents (inflamed tissue). The doctor may try to clear the contents and wall as far as practical. The lump can still come back.",
        "Pressure is applied for a few minutes to stop bleeding. A conjunctival cut is usually left without stitches.",
        "Antibiotic ointment may be used, sometimes with a pad for a few hours.",
      ]),
      p(
        "Aftercare always follows the treating doctor’s written instructions. The points below are only common education, not a personal timetable. Use the ointment as directed. Swelling and a little blood-stained fluid for a day or two are common, and an intermittent cold compress may be suggested. Avoid rubbing, swimming and eye make-up for about a week, following your doctor. Whether to restart warm compresses and massage once the wound has settled also follows the written instructions. Children need a parent’s help. Do not squeeze the lump yourself.",
      ),
      h("Other options a doctor may discuss"),
      ul([
        "Warm compresses and eyelid cleaning first, especially if the meibomian glands (oil-producing glands in the eyelids) are not working well.",
        "An intralesional steroid (an injection into the lump) in selected cases. Risks include raised eye pressure, skin thinning or pigment change.",
        "Oral or topical antibiotics are not automatic. A chalazion is usually a sterile granuloma (inflamed tissue without infection).",
      ]),
      h("Published risks"),
      ul([
        "Recurrence varies with the technique and meibomian gland function. It is higher if gland dysfunction is not addressed.",
        "Bruising and swelling usually fade over 1–2 weeks.",
        "Bleeding: pressure usually stops it. Further treatment is rarely needed.",
        "Infection or an abscess: uncommon.",
        "Lid notching or mild deformity or asymmetry, if the cut is near the margin or surgery is repeated.",
        "A small conjunctival granuloma (a fleshy growth on the inner lid): occasional; further treatment may be needed.",
        "A residual lump if the wall is left or the clamp position is inaccurate.",
        "Eyeball perforation or injury to vision: extremely rare — hence the clamp.",
        "Anaesthetic allergy or a vasovagal faint (dizziness and sweating with anxiety).",
      ]),
      w(
        "Lid redness with severe pain, fever, affected vision, or a lump that enlarges quickly: do not rely on warm compresses or squeezing alone. See a doctor promptly. If you cannot get there yourself or it is severe, call 999 or go to A&E.",
      ),
      w(
        "A recurrent or atypical lump with an ulcer, lash loss or thickening — especially in older people — may need a laboratory test (pathology) to rule out sebaceous carcinoma (cancer). Not every recurrence is sent automatically.",
      ),
    ],
  },
  "t-myopia": {
    title: "Childhood myopia: options a doctor may discuss",
    tag: "Children and teens",
    meta: "Outdoor time · low-concentration atropine · lens designs",
    keyPoints: [
      "Childhood myopia care aims to slow progression. It does not shorten the eye (axial length) or “cure” the prescription.",
      "Outdoor daylight is linked with slower onset. This is public-health guidance, not a personal prescription.",
      "A doctor may discuss low-dose atropine, orthokeratology (overnight rigid contact lenses) or defocus optics (lens designs). Each option needs an individual assessment; this page does not promote products.",
      "Myopia control does not remove existing fundus (back-of-eye) risk. New flashes or many new floaters need a same-day dilated examination. A curtain or sudden blindness means A&E; call 999 if you cannot get there.",
    ],
    blocks: [
      p("This page summarises published research and classes of options often discussed in Hong Kong. It is not a pitch to buy drops, lenses or devices. It cannot promise slower progression, and it is not a cure for myopia. Any medicine needs a prescription. Orthokeratology and contact lenses must be fitted by a qualified person."),
      h("Outdoor time — a public-health measure"),
      p("Outdoor natural light is linked with a lower chance of myopia appearing. Shade, corridors and walking to school count. You do not need to chase harsh sun. School or a doctor can discuss how long is suitable for your child’s age and lifestyle. This is not a light-dose prescription. The outdoor-time tool is a public-health log using round numbers, not a personal progress report."),
      h("Childhood myopia in Hong Kong: before and after pandemic restrictions — education"),
      p("The Hong Kong Children Eye Study repeated surveys over time (JAMA Network Open 2023). Among children aged 6–8, myopia prevalence was about 23.5–24.9% in 2015–2019, about 28.8% in 2020 during restrictions, and about 36.2% in 2021 after easing. These are population figures, not your child’s personal odds or a brand comparison."),
      p("Outdoor time fell compared with pre-pandemic levels, while near work and screen time rose. Younger children and those from lower-income families had higher risk during restrictions; these are observations from the study. After easing, habits had not fully returned to pre-pandemic patterns. This supports continued attention to outdoor time and near-work hygiene, not a promise of slower progression."),
      h("Low-concentration atropine — prescription medicine"),
      p("Atropine is a muscarinic antagonist (a medicine that blocks certain nerve receptors). A doctor must decide the concentration, whether to use it and when to stop. Do not dilute drops or buy unofficial preparations. The CUHK LAMP study compared 0.05%, 0.025%, 0.01% and placebo. It is important local literature, not a personal prescription."),
      {
        type: "table",
        rows: [
          ["LAMP year-1 mean change (literature), not a prediction for one child", "Spherical equivalent (a measure of focusing power)", "Axial length (front-to-back length of the eye)", "Approx. vs placebo (year-1 literature)"],
          ["0.05%", "−0.27 D", "+0.20 mm", "SE ~67% / AL ~51%"],
          ["0.025%", "−0.46 D", "+0.29 mm", "SE ~43% / AL ~29%"],
          ["0.01%", "−0.59 D", "+0.36 mm", "SE ~27% / AL ~12%"],
          ["Placebo", "−0.81 D", "+0.41 mm", "—"],
        ],
      },
      p("Possible effects include light sensitivity, mild near blur, rebound after stopping (more often at higher concentrations), and occasional allergic conjunctivitis. Daytime photochromic or UV-blocking lenses may be needed. This table cites published year-1 figures only. Later years are reported separately. A doctor decides whether to continue. Rebound can occur. This is not a ranking of which concentration is “best”, or a cross-brand/cross-therapy efficacy table."),
      h("LAMP2: children not yet myopic — incidence, not control of an existing prescription"),
      p("The same Hong Kong team’s LAMP2 randomised trial (JAMA 2023) studied children aged 4–9 who did not yet meet myopia criteria after cycloplegia (temporarily relaxing the eye’s focusing ability). They used night-time low-concentration atropine for two years. Two-year cumulative myopia incidence was about 28.4% with 0.05%, about 45.9% with 0.01%, and about 53.0% with placebo. Rapid movement towards myopia (a myopic shift) was also lower in the 0.05% group. The 0.01% group did not differ significantly from placebo on that measure."),
      p("These are trial results, not a personal prescription, a ranking of which concentration is “best”, or a cross-brand league table. A registered doctor must decide the concentration, whether to use it and when to stop after an examination. Parents must not dilute drops or buy unofficial preparations. Photophobia (light sensitivity) and other effects are described above."),
      h("Lens designs that change how light focuses"),
      p("Ordinary single-vision lenses can leave light at the edges of the visual field focused behind the retina (hyperopic defocus). Some defocus spectacles, daily-disposable contact lenses and orthokeratology aim to create peripheral myopic defocus instead. Registration, fitting qualifications and published data differ by design. A doctor or optometrist must explain them under Hong Kong rules. This page does not compare brands, quote unchecked “X% effective” figures, or list shops and prices."),
      ul([
        "Orthokeratology uses overnight rigid gas-permeable lenses. There is a risk of infectious keratitis (infection of the cornea, the clear front surface), including Acanthamoeba. Hygiene is strict, and it is not for everyone.",
        "Defocus spectacles or defocus-design daily disposable lenses need wear time set by the fitter. They are not “no follow-up needed” products, and they do not promise slower progression.",
        "Repeated low-level red-light devices have debated long-term safety, including for the macula. Do not buy a home machine on your own. This site does not present them as an “emerging effective therapy”. Only a doctor can assess whether to use them.",
      ]),
      w("Myopia control does not remove existing fundus risk. It is not a cure for myopia or fundus disease. Highly myopic children still need regular dilated examinations. New flashes or many new floaters need a same-day dilated examination. A curtain or sudden vision loss means A&E; call 999 if you cannot get there."),
      p("Key paper: Yam JC et al. LAMP year 1, Ophthalmology 2019. Later years are reported separately."),
    ],
  },
  "t-cataract": {
    title: "Phacoemulsification and intraocular lenses",
    tag: "Consent summary",
    meta: "Cataract surgery as a class of care",
    keyPoints: [
      "Phacoemulsification (ultrasound to break up and remove the cloudy lens) removes the lens and places an intraocular lens (IOL, an artificial lens). The optical class is chosen individually; no brand names are listed here.",
      "Worse pain, a sudden vision drop, pus-like discharge or marked redness after surgery means go to A&E now. The doctor needs to rule out endophthalmitis (infection or severe inflammation inside the eye). Call 999 if you cannot get there.",
      "New flashes or many new floaters need a same-day dilated examination. A curtain or sudden blindness means A&E; call 999 if you cannot get there.",
      "Blur years later is often posterior capsule opacity (clouding behind the lens implant). YAG capsulotomy (a laser treatment) is decided after assessment — see the day-of page.",
    ],
    blocks: [
      h("When it is worth discussing surgery"),
      ul([
        "Reading, driving or watching TV is limited by blur or glare.",
        "Oncoming headlights at night affect driving safety.",
        "High hyperopia (long-sightedness) with a narrow drainage angle.",
        "Cataract blocks monitoring of diabetic retinopathy or macular disease.",
      ]),
      h("Do you have to wait until it is “ripe”? (a common myth)"),
      p("In public education, waiting until the cataract is fully ripe or the eye is completely cloudy before surgery is mostly an older idea. It is not a general rule in the phacoemulsification era."),
      p("More usual discussion points are whether the cataract already limits reading, driving, night glare, work or fall risk; whether it blocks monitoring of diabetic eye disease or macular disease; and whether a thickening lens adds to narrow-angle risk. An ophthalmologist examines you before deciding. This page does not say “everyone must operate now” or “everyone must wait longer”."),
      p("When a lens is hypermature (very advanced), extremely hard, or the zonules (tiny fibres supporting the lens) are unstable, surgery can be harder and some complication risks can rise. This is an education concept, not your personal odds. Waiting until it is too ripe is not necessarily safer. Conversely, if vision is still adequate and daily life is unhindered, that does not mean surgery must happen immediately. Whether and when to operate is not an advertising timetable."),
      h("Before the operation"),
      ul([
        "Optical biometry measures axial length (the front-to-back length of the eye), keratometry (corneal curvature) and chamber depth. Very dense cataracts may need ultrasound axial length.",
        "The IOL power is calculated. The formula depends on the eye, not one formula for all.",
        "The doctor checks the ocular surface, eye pressure, endothelium (the cell layer at the back of the cornea), fundus when visible, glaucoma or macular disease.",
        "Dilation and antiseptic are used. Whether to pause an anticoagulant is a joint decision; this page does not give a blanket rule.",
      ]),
      h("Usual procedure in Hong Kong: phacoemulsification"),
      p("This is a consent-style outline, not a clinic’s private protocol. The incision, energy and anaesthesia depend on the nucleus (the central part of the lens), cornea and general health."),
      p("See “The day of cataract surgery and lens implantation” for the order of the day and diagrams. The lines below keep the consent-style class outline."),
      ol([
        "Anaesthesia: usually topical drops, sometimes intracameral anaesthetic (medicine inside the front of the eye). Sedation may be used if needed. General anaesthesia is considered for children or special anatomy.",
        "Dilute iodine is used on the conjunctiva and lids, with an alternative if you are allergic to iodine. A drape and speculum (an instrument that holds the eyelids open) are used.",
        "The clear-corneal main incision is usually about 2.2–2.7 mm, plus a side port. Often no suture is needed.",
        "Viscoelastic (a gel-like protective substance) protects the endothelium and holds the chamber.",
        "Continuous curvilinear capsulorrhexis makes a round window in the anterior capsule (the front of the lens capsule).",
        "Hydrodissection (a fluid technique) separates the nucleus.",
        "Ultrasound emulsifies the nucleus into small fragments and aspirates (removes) them.",
        "Femtosecond laser–assisted cataract surgery (FLACS) is another option. Laser may assist capsulorrhexis, nucleus fragmentation or incisions, but phaco usually still removes the nucleus. Not everyone needs it. FACT (Day et al., Ophthalmology 2020) was a randomised trial designed to test whether femto was no worse than standard phaco. Primary vision outcomes did not show a clinical advantage that would justify writing femto as a “standard upgrade”. FEMCAT (Schweitzer et al., Lancet 2020) was a multicentre randomised trial: it did not show that femto was better, and cost-effectiveness did not support routine universal use. Those are named-trial results, not your personal prognosis, not a clinic or device-brand comparison, and not an advert that femto is “safer” or “always better”.",
        "The remaining cortex (outer lens material) is aspirated.",
        "A foldable lens is injected into the bag and centred.",
        "Viscoelastic is removed and the wound is hydrated. Occasionally one suture is needed.",
        "Some centres give an intracameral antibiotic. Postoperative steroid, NSAID and/or antibiotic drops are prescribed individually.",
      ]),
      p("Uncomplicated cases often take about 15–30 minutes. Most people go home the same day. Vision usually settles over days to weeks. It is not “surgery’s done and vision’s a perfect hundred”."),
      h("Other operations still discussed"),
      ul([
        "Extracapsular extraction uses a larger wound to deliver the whole nucleus. It may be used for dense nuclei, weak zonules or limited equipment. Sutures are needed.",
        "Lensectomy through the pars plana (the flat part of the eye) may be discussed when combined with vitreous surgery.",
      ]),
      h("Optical classes of lens — not a brand pitch"),
      {
        type: "table",
        rows: [
          ["Type", "Typical features (individual)"],
          ["Monofocal", "Clearest at the targeted distance (far, intermediate or near). Other distances usually need glasses. Glare is relatively less."],
          ["Enhanced monofocal", "Slightly longer depth of focus. Night optical effects vary by product and pupil; generally less than multifocal lenses that split light, but not a promise of “few halos”."],
          ["Toric", "Corrects regular corneal astigmatism; it must sit at the right axis."],
          ["EDOF (extended depth of focus)", "More continuous far-to-intermediate vision; fine print may still need glasses."],
          ["Multifocal / trifocal", "Tries far, intermediate and near. There is more glare and haloing. Usually unsuitable if there is macular disease or a significant field defect."],
        ],
      },
      h("Complication figures from the literature — not any clinic’s success rate"),
      p("The ranges below are education-only ballparks. This page’s bibliography (the ESCRS endophthalmitis prophylaxis trial) does not map each row to a percentage. A harder nucleus, trauma, pseudoexfoliation (protein deposits), high myopia, a hypermature lens or combined vitreous surgery can raise risk. These figures cannot predict one person, and they are not any clinic’s success rate."),
      {
        type: "table",
        rows: [
          ["Event", "Note (education; this page’s bibliography does not map each row to a percentage)"],
          ["Posterior capsule rupture / vitreous loss", "Uncommon; higher in training; higher with a hard nucleus or incomplete capsulorrhexis"],
          ["Dropped nucleus", "Uncommon; may need retinal surgery"],
          ["Suprachoroidal haemorrhage (bleeding in the suprachoroidal space beneath the choroid)", "Very rare but can be severe"],
          ["Endophthalmitis (infection or severe inflammation inside the eye)", "Uncommon; an emergency. The bibliography (ESCRS) emphasises prevention; intracameral antibiotic lowers published rates"],
          ["Clinically significant macular oedema", "Postoperative macular oedema can occur; higher with diabetes or posterior capsule rupture"],
          ["Retinal detachment after surgery", "Uncommon; higher with high myopia, younger age, male sex, or after capsule rupture"],
          ["Endothelial failure / bullous keratopathy", "Uncommon; low endothelial counts and high ultrasound energy raise risk"],
          ["Posterior capsule opacification (years later)", "Not uncommon over years; rates vary by person — see below; not a returning cataract"],
        ],
      },
      h("Also possible in the first days (most can be managed)"),
      ul([
        "Transient corneal oedema (temporary swelling), a foreign-body sensation, or photophobia (light sensitivity).",
        "A short rise in eye pressure (retained viscoelastic, inflammation or a steroid response).",
        "Wound leak or iris prolapse — uncommon; may need a suture.",
        "Hyphaema (bleeding in the front of the eye), iris trauma, zonular dialysis (supporting fibres break), or a decentred lens.",
        "Vision may not match expectations: glasses, a contact lens, and rarely lens exchange or corneal laser — individual assessment.",
        "Negative dysphotopsia (a shadow towards the temple): seen in early literature; most ease over weeks to months.",
        "Toxic anterior segment syndrome: rare sterile inflammation, and it must be distinguished from infection.",
      ]),
      w("Worse pain, a sudden vision drop, pus-like discharge or marked redness means go to A&E now. The doctor needs to rule out endophthalmitis. Call 999 if you cannot get there. New flashes or many new floaters need a same-day dilated fundus examination. A curtain or sudden loss of vision also means A&E."),
      h("Years later: posterior capsule opacification — not a returning cataract"),
      p("The implant stays in the original bag. Lens epithelial cells can cloud the posterior capsule over years (PCO, sometimes called an after-cataract). A systematic overview pooled roughly 12% at 1 year, 21% at 3 years, and 28% at 5 years (Schaumberg et al., Ophthalmology 1998; mostly Nd:YAG/dissection definitions). A large modern UK registry shows a similar rise with time (RCOphth NOD Report 9, Eye 2023). These are not your personal odds. Rates vary with the lens, surgery and how PCO is counted. This is not a new lens growing back, and it is not a failed operation."),
      p("Blur years after cataract surgery is usually PCO, not a “returning cataract”. Not every blur needs YAG capsulotomy (laser opening of the posterior capsule). A doctor must judge whether it affects function and exclude macular, corneal or other causes. The laser is outpatient, with no incision. See the YAG fact sheet. The order of the day is on “The day of posterior capsulotomy”."),
      w("After YAG, new flashes or many new floaters, without a curtain, sudden blindness or severe pain, need a same-day dilated fundus examination. A curtain, sudden blindness or severe pain means A&E now; call 999 if you cannot get there."),
    ],
  },
  "t-warm": {
    title: "Warm compresses and eyelid massage",
    tag: "Home care",
    meta: "Meibomian gland dysfunction · blepharitis · chalazion",
    keyPoints: [
      "Warm compresses and gentle eyelid massage are common home-care approaches for meibomian gland dysfunction (MGD), blepharitis and chalazion.",
      "Keep the compress warm, not hot. Follow your doctor’s advice and do not risk burning your skin.",
      "Stop warm compresses and seek medical care for suddenly red, hot and painful eyelids with fever, a rapidly growing lump, a drop in vision, or unusually heavy discharge.",
      "After chalazion surgery, follow your doctor’s instructions about when to restart compresses. Do not make your own schedule.",
    ],
    blocks: [
      h("Home care: follow your doctor’s advice"),
      p("Warmth can help soften oil that has become stuck in the eyelid glands. This is a common home-care approach for meibomian gland dysfunction (MGD), blepharitis (inflammation of the eyelid margin) and chalazion (an eyelid lump). The meibomian glands are the oil-producing glands in the eyelids. This page explains the idea only; it is not a treatment plan or a product recommendation."),
      p("Warm compresses and gentle cleaning along the eyelid margin are often discussed. The temperature, time and massage technique differ from person to person. Follow the doctor who examined you, not a schedule from a webpage."),
      ul([
        "Use warmth, not heat. Stop if it hurts. Be extra careful with children, older people, or anyone whose skin feels numb or has reduced sensation.",
        "Do not put a hot-water bag directly on your eye. Do not apply a warm compress while wearing contact lenses. Do not use a raw egg or a towel that is too hot.",
        "After chalazion surgery, restart warm compresses only as your doctor instructs, based on your wound. See “The day of chalazion incision and curettage” for the procedure on the day. The timing still depends on your wound and your doctor’s advice.",
      ]),
      w("Stop warm compresses and seek medical care if your eyelids suddenly become red, hot and painful, especially with fever. Seek care too if a lump grows quickly or changes colour, redness worsens, your vision drops, or discharge becomes unusually heavy."),
    ],
  },
  "t-demodex": {
    title: "Demodex-related blepharitis",
    tag: "Lash mites",
    meta: "Cylindrical dandruff · a doctor must diagnose",
    keyPoints: [
      "Demodex mites can live in the follicles around your lashes and in the meibomian glands (the oil-producing glands in the eyelids). Cylindrical debris (collarettes) at the lash roots is a sign doctors often look for. Whether there is too much, and what to do, needs an examination.",
      "The mite life cycle is about two weeks. Treatment courses often last several weeks. This page does not recommend any mite-killing product.",
      "Home care is non-medicine education. Any medicine must be registered in Hong Kong and used under a doctor’s prescription or guidance.",
      "This cannot replace an assessment by a registered doctor. Increasing redness and pain, or a change in vision, needs medical care.",
    ],
    blocks: [
      p("Demodex mites can live in the lash follicles and meibomian glands (the oil-producing glands in the eyelids). They can contribute to long-lasting blepharitis (inflammation of the eyelid margin). Cylindrical debris at the lash roots, called collarettes, is a sign doctors often look for. A doctor must decide whether there is too much and how to treat it. The mite life cycle is about two weeks, so any treatment course often lasts several weeks. This page does not recommend a particular mite-killing product."),
      h("Home care (non-medicine)"),
      ul([
        "Follow your doctor’s instructions for eyelid cleaning and warm compresses.",
        "If a cleanser contains tea tree oil, the concentration must be suitable. Do not apply high-concentration tea tree oil directly to the moist lining of the eye.",
        "A doctor must assess whether procedures such as eyelid debridement (careful cleaning or removal of damaged tissue) are needed.",
      ]),
      h("Medicines (check Hong Kong registration)"),
      ul([
        "Prescription eye drops registered overseas or specifically for Demodex-related blepharitis may be discussed. They may not be registered in Hong Kong. Unregistered products must not be sold in Hong Kong or promoted as treatment here. Do not import them yourself. This page lists no product names.",
        "Oral antibiotics or antiparasitic medicines, if used, are prescription medicines. Some uses are off-label (not listed on the registered label). They may be contraindicated (should not be used) during pregnancy and in some other situations.",
        "Short courses of steroid drops may reduce inflammation, but they do not kill mites. A doctor must decide whether they are appropriate.",
      ]),
    ],
  },
  "t-dry": {
    title: "Dry-eye types and a step-by-step overview",
    tag: "International consensus summary",
    meta: "Evaporative · tear-water deficiency · mixed",
    keyPoints: [
      "Dry eye can be evaporative, aqueous-deficient (not enough tear water), or mixed. A doctor chooses the next step after an examination.",
      "This page explains types and care options. It is not a personal prescription or a ranking of brands.",
      "A sudden drop in vision, severe pain with light sensitivity, one-sided red swelling with heavy discharge, or dry mouth, joint pain or rash is not “ordinary dry eye”.",
      "Lubricant classes are on the lubricants page. This cannot replace an assessment by a registered doctor.",
    ],
    blocks: [
      p("According to TFOS DEWS II, most dry eye is evaporative and is mainly caused by meibomian gland dysfunction (MGD: the oil-producing glands in the eyelids do not work well). Aqueous-deficient dry eye is less common and includes Sjögren syndrome (an autoimmune condition that can reduce tear production). Clinics most often see mixed disease."),
      p("A common cycle is: tears become saltier (higher osmolarity) → inflammatory substances and matrix metalloproteinases (enzymes that can break down tissue) are released → goblet cells (cells that make mucus) and the surface epithelium (the cells covering the eye) are injured → the tear film becomes less stable. This is an international consensus framework, not a shopping list."),
      {
        type: "table",
        rows: [
          ["Test", "Common reference ranges (a doctor must interpret them)"],
          ["Tear break-up time (TBUT) / non-invasive TBUT (NITBUT)", "≥10 seconds is often acceptable; ≤5 seconds suggests marked instability"],
          ["Schirmer I test (without anaesthetic)", "≥10 mm in 5 minutes; <5 mm suggests marked tear-water deficiency"],
          ["Osmolarity (tear saltiness)", "About ≤308 mOsm/L is often considered acceptable; a clear rise supports a dry-eye diagnosis"],
          ["MMP-9 rapid test (a test for inflammatory enzyme activity)", "A positive result suggests inflammation on the eye’s surface; a doctor decides whether medicine is needed"],
        ],
      },
      h("Why using drops again and again may not be enough (education, not self-diagnosis)"),
      p("Artificial tears and lubricating drops mainly relieve dryness and occasional blurred vision. They usually cannot cure MGD or Sjögren syndrome. See “Lubricants and ocular-surface lubricants” for more about the eye’s surface. If frequent watery lubrication alone helps very little, a doctor may reconsider:"),
      ul([
        "Is evaporative disease or MGD the main problem? Warm compresses and cleaning the eyelid margin may matter. “Just two more drops” is often not enough.",
        "Is there also inflammation on the eye’s surface? Prescription anti-inflammatory drops (for example, the ciclosporin class) need a doctor’s prescription and can take time to work. Short courses of steroid drops should only be used while eye pressure is being monitored.",
        "Is the drop type a poor match? Options include preservative-free, more viscous (thicker) or night-time ointment forms. See the lubricants page; no product names are listed here.",
        "Could it be something other than simple dry eye? These include infection, a severe allergic flare, contact-lens-related keratitis (inflammation of the cornea, the clear front surface), uveitis or scleritis (inflammation inside or around the eye), and acute angle closure (a sudden blockage of the eye’s drainage channel).",
      ]),
      p("“Drops never help” is not a diagnosis. The tear film, eyelid margin and eye’s surface need to be examined before deciding the next step. This is an international consensus framework, not a shopping list."),
      h("Care options a doctor may discuss by severity"),
      ul([
        "Lubrication: preservative-free artificial tears (for example, hyaluronic acid, carboxymethylcellulose or hydroxypropyl guar classes); warm compresses; less screen time; adding moisture to the air. These are ingredient classes, not product recommendations. See “Lubricants and ocular-surface lubricants” for forms, preservatives, expectations and limits; see “Warm compresses and eyelid massage” for warm-compress steps.",
        "Night-time gel or ointment; dietary omega-3: the DREAM randomised trial (Asbell et al. / DREAM Study, NEJM 2018) in people with moderate to severe symptoms did not show that omega-3 (n-3) fatty-acid supplements were better than placebo for the main symptom outcome. Whether to use them is an individual decision. This is not a medicine advertisement or a brand comparison.",
        "Prescription anti-inflammatory drops (for example, the ciclosporin class) need a doctor’s prescription and can take time to work. Short courses of steroid drops should only be used while eye pressure is being monitored.",
        "Punctal plugs (small devices that reduce tear drainage) are usually considered after inflammation is controlled. IPL (intense pulsed light), thermal pulsation and similar devices are clinic procedures. Benefit and need vary from person to person.",
        "Severe Sjögren syndrome, graft-versus-host disease, or a persistent epithelial defect (an area where the eye’s surface cells have not healed): a doctor may discuss autologous serum (serum made from your own blood) and similar options, subject to infection-control and prescribing rules.",
        "Scleral and other special contact lenses that hold a reservoir of tears need a professional fitting.",
      ]),
      w("A sudden drop in vision, severe pain with light sensitivity, one red and swollen eye with heavy discharge, or dry mouth with joint pain and rash is not “ordinary dry eye”. Seek medical assessment and do not assume it is simple dry eye."),
    ],
  },
  "t-glaucoma-monitor": {
    title: "Glaucoma monitoring: target IOP, OCT / visual field and reports",
    tag: "Long-term monitoring education",
    meta: "Target IOP · OCT RNFL / GCL · Humphrey-class field · colour maps are not a verdict",
    keyPoints: [
      "Glaucoma monitoring covers target IOP, OCT (RNFL/GCL) and fields — report colours are not verdicts.",
      "No booking, referral or report scoring; no cure or guarantee claims.",
      "Acute angle-closure attack or sudden vision drop/blindness: A&E now (call 999 if needed).",
      "New clear field-cut sensation without emergency red flags: see an ophthalmologist promptly.",
    ],
    blocks: [
      h("What it is"),
      p("Public education on long-term glaucoma monitoring: teaching figures for target pressure, how structure (OCT) and function (visual field) are read together, and what colour maps on reports mean. This page does not score your report and does not teach DIY dose changes or stopping drops. Disease types (open-angle, normal-tension, ocular hypertension, angle closure) are on the glaucoma overview; five pressure-lowering drop classes are on the glaucoma drops page."),
      h("Why monitor"),
      p("Lost nerve fibres and field usually do not return. In the spirit of the Early Manifest Glaucoma Trial (EMGT), lowering IOP may slow progression in some people — not a cure and not a personal guarantee. Monitoring usually includes IOP, structure (OCT RNFL / ganglion-cell–related measures) and function (Humphrey-class automated perimetry). Follow-up density follows risk and speed of change — not one timetable for everyone."),
      h("Target IOP (teaching)"),
      note("Target IOP is set individually by the treating clinician from optic-nerve structure, visual-field function and speed of change — it is not your prescription target, and you should not self-match to a table."),
      p("Literature often discusses relative pressure drops: normal-tension glaucoma (CNTGS) commonly discusses a further drop of about 30%; ocular hypertension (OHTS) commonly discusses about 20%. Actual millimetre-of-mercury targets and percentage drops are decided only by an ophthalmologist; this page is not a visit."),
      p("Educational factors that may shape a target (a list, not a DIY score): optic-nerve damage, visual field, speed of change, age, thin cornea, disc haemorrhage, family history."),
      h("Structure and function: OCT / visual field"),
      p("OCT colour maps are usually compared with that machine’s age norms: green often within a common statistical range, yellow borderline, red uncommon — statistical hints, not a verdict and not “already blind”. Macular / ganglion-cell complex (GCC and similar) is more sensitive to central-pattern loss. Humphrey-class field: mean deviation (MD) more negative usually means lower overall sensitivity; pattern standard deviation (PSD) reflects focal loss; glaucoma hemifield test (GHT) compares upper and lower halves. First tests often show a learning effect — repeat to build a baseline."),
      p("If OCT already shows clear thinning while the field is still relatively preserved, that is a time to discuss stronger IOP lowering to slow worsening — not a vision-preservation guarantee."),
      h("Worsening clues (education only — not self-diagnosis)"),
      ul([
        "Structure (OCT): larger cup–disc ratio, rim notches, disc haemorrhage, progressive RNFL / ganglion-cell–related thinning",
        "Function (visual field): clear MD worsening, new scotomas or central encroachment, progression analysis suggesting change (doctor interprets)",
        "IOP: persistently above target, or large swings — still combine with structure and function; one reading is not enough",
      ]),
      h("What reports look like"),
      ul([
        "Green / yellow / red are often statistical colours vs that machine’s norms — not a court verdict",
        "Thickness numbers from different brands are usually not directly cross-comparable",
        "Red ≠ blind; false positives, poor fixation, cataract and small pupils all matter",
        "One bad field often needs a repeat before it means much",
        "Do not send report photos to non-treating clinicians as a formal reading",
        "This site will not score your report — bring the printout to follow-up",
      ]),
      h("Go to A&E now (if you cannot get there: call 999)"),
      ul([
        "Acute angle-closure attack: severe red painful eye, headache and vomiting, rainbows, sudden vision drop — A&E now; if you cannot travel: call 999 (see urgent, glaucoma overview, hyperopia / shallow-chamber page)",
        "Sudden vision drop or sudden blindness",
      ]),
      h("Same-day / scheduled follow-up"),
      ul([
        "If already diagnosed: keep the pressure / OCT / field schedule the doctor set — do not invent your own denser or looser plan",
        "New sense of field loss or tunnel vision without A&E red flags: see an ophthalmologist as soon as possible",
        "Do not stop, change doses or lend leftover drops yourself — see the glaucoma drops page",
      ]),
      note("Public education only; no booking, referral or report scoring; no cure or guarantee claims; no brand-vs-brand machine efficacy ranking. Related: glaucoma overview, glaucoma drops, hyperopia / shallow chamber and angle closure, urgent page."),
    ],
  },
  "t-drops": {
    title: "How to use eye drops",
    tag: "Technique",
    meta: "Follow the product label and your doctor’s demonstration",
    keyPoints: [
      "This page explains how to use eye drops after a prescription. It is not a recommendation to buy any product.",
      "Follow the product label and your doctor’s instructions for timing, order, storage and how long to use a bottle after opening.",
      "Missing doses can make pressure control less stable. This is one factor you can improve, but it is not the only possible cause.",
      "See the related pages for the five glaucoma drop classes and lubricant ingredient classes.",
    ],
    blocks: [
      p("This is education for people who have been prescribed eye drops. It is not a product pitch. Missing doses can make pressure control less stable. This is one factor among others, not the only cause. See “Glaucoma eye drops” for the five glaucoma drop classes and “Lubricants and ocular-surface lubricants” for lubricant ingredient classes."),
      ol([
        "Wash your hands. Shake the bottle only if its label says to do so.",
        "Tilt your head back and gently pull down your lower eyelid to make a small pocket.",
        "Do not let the bottle tip touch your eye or lashes. Follow the doctor’s demonstration for how many drops to use and how to place them.",
        "Close your eyes gently. Do not squeeze or blink hard.",
        "Follow the product label and your doctor’s demonstration for whether to press the inner corner of your eye (to slow drainage), how long to wait between drops, and how long the bottle can be used after opening. This page does not replace your own instructions.",
      ]),
      p("Always follow the product label and your doctor’s instructions for when to use the drops, the order in which to use them, storage, and how long to keep the bottle after opening. Do not use this page to create your own fixed timetable or disposal date."),
    ],
  },
  "t-iol": {
    title: "Choosing an intraocular lens (IOL) — the details",
    tag: "No single lens suits everyone",
    meta: "Monofocal · toric · extended depth of focus (EDOF) · multifocal",
    keyPoints: [
      "An intraocular lens (IOL) is an artificial lens placed in the eye. The optical classes include monofocal, toric, extended depth of focus (EDOF) and multifocal. The choice must be discussed individually before surgery.",
      "This page lists no product names. A newer model or a higher fee does not automatically make a lens the best choice.",
      "Macular disease, severe dry eye or clear glaucoma-related loss of the visual field usually means multifocal and many EDOF designs are not suitable.",
      "See “The day of cataract surgery and lens implantation” for the order of implantation on the day.",
    ],
    blocks: [
      h("Lens classes at a glance"),
      {
        type: "table",
        rows: [
          ["Lens class", "Far", "Intermediate", "Near", "Halos / glare", "Macular disease"],
          ["Monofocal", "Best at the chosen distance", "Depends on the chosen distance", "Depends on the chosen distance", "Usually fewer, but this varies", "Often still an option"],
          ["Enhanced monofocal", "Good at the chosen distance", "Often a little better than standard monofocal", "Glasses are often still needed", "Generally fewer than with multifocal lenses that split light, but not guaranteed", "Often still an option"],
          ["Toric (for astigmatism)", "Added to any of the classes above", "Same as the base lens design", "Same as the base lens design", "Same as the base lens design", "Same as the base lens design"],
          ["EDOF", "Good", "Good", "Fine print often still needs glasses", "Mild to moderate; depends on the design", "Use with caution"],
          ["Multifocal / trifocal", "Good", "Good", "Near vision often needs fewer reading glasses, but you may still need glasses", "More noticeable", "Usually not suitable"],
        ],
      },
      p("For regular corneal astigmatism (astigmatism of the clear front surface) of about ≥0.75–1.00 D (D means dioptres, a unit of focusing power), a doctor may discuss a toric lens. If the lens rotates by about 1°, roughly 3.3% of the astigmatism correction can be lost. A newer model or a higher fee is not automatically the best fit. Macular disease (disease of the central retina), severe dry eye, or clear glaucoma-related visual-field loss usually makes multifocal and most EDOF designs unsuitable; a doctor must assess each case. Product choice is an individual discussion before surgery. This page lists optical classes only and no product names. See “The day of cataract surgery and lens implantation” for the order of implantation on the day."),
    ],
  },
  "t-early": {
    title: "Hyperopia (long-sightedness), a shallow anterior chamber and the lens",
    tag: "Angle-closure education",
    meta: "Anterior chamber · drainage angle · emergency signs",
    keyPoints: [
      "Long-sightedness (hyperopia) often means a shorter eye, a shallower anterior chamber (the space in front of the iris) and a narrower drainage angle. Angle closure is discussed more often in Chinese populations.",
      "This page does not mean that everyone with long-sightedness needs cataract surgery.",
      "An acute angle-closure attack can cause severe pain, vomiting, rainbow-coloured halos and a cloudy (steamy) cornea. Go to A&E now; call 999 if you cannot get there. Do not put dilating drops in yourself.",
      "The lens becomes thicker with age. How this affects the drainage angle is a learning point, not a self-diagnosis. A specialist should decide individual care.",
    ],
    blocks: [
      p("Long-sightedness (hyperopia) often means a shorter eye, a shallower anterior chamber and a narrower drainage angle. The lens becomes thicker with age. Angle-closure glaucoma is more common in Chinese people than in many Western populations. This is not a recommendation for everyone with long-sightedness to have cataract surgery."),
      w("An acute angle-closure attack is an emergency. Eye pressure can rise to tens of mmHg. Symptoms can include severe pain, vomiting, rainbow-coloured halos around lights, a cloudy (steamy) cornea and a mid-dilated pupil that does not respond. Hours without treatment can permanently damage the optic nerve (the nerve that carries vision to the brain). Go to A&E now. Call 999 if you cannot get there. Do not put dilating drops in yourself or wait for a private clinic to open."),
      p("The EAGLE trial (Lancet 2016) included people aged ≥50 without cataract that was already affecting vision. They had newly diagnosed primary angle closure (the drainage angle is closing) and eye pressure ≥30 mmHg, or primary angle-closure glaucoma (glaucoma caused by that blockage). The trial compared early lens extraction (removal of the natural lens) with laser iridotomy (a laser opening in the iris). These results should not be applied to everyone with a narrow angle or long-sightedness."),
      p("Key paper: Azuara-Blanco A et al. Lancet 2016. These are study results, not a prediction for you."),
    ],
  },
  "t-yag": {
    title: "YAG capsulotomy and retinal barrier laser",
    tag: "A summary for discussion with your doctor",
    meta: "Posterior capsule opacity · sealing a retinal tear",
    keyPoints: [
      "YAG capsulotomy treats posterior capsule opacity (clouding of the membrane behind the lens implant). It is not a cataract that has come back, and not every blur needs it.",
      "Barrier laser creates scars around selected retinal tears to help seal them. It cannot reattach a retina that has already detached.",
      "After YAG, new flashes or many new floaters (spots or threads), without a curtain, sudden blindness or severe pain, need a dilated eye examination the same day.",
      "A curtain, sudden blindness or severe pain means go to A&E now. Call 999 if you cannot get there.",
    ],
    blocks: [
      h("YAG posterior capsulotomy"),
      p("This is not a cataract that has “come back”. Cells in the lens can cloud the membrane behind the lens implant over time. This is called posterior capsule opacity. It is not uncommon years after surgery. Published rates vary and are not your personal chance. Outpatient laser treatment does not need an incision. Not every blur needs YAG; a doctor should decide whether it affects your vision and daily life. A short rise in eye pressure and extra floaters can occur, and a retinal tear is uncommon. After YAG, new flashes or many new floaters (spots or threads), without a curtain, sudden blindness or severe pain, need a dilated fundus (back-of-eye) examination the same day. A curtain, sudden blindness or severe pain means go to A&E now; call 999 if you cannot get there. See “The day of posterior capsulotomy” for the order of the day and diagrams."),
      h("Retinal barrier laser"),
      p("Barrier laser creates scars around a retinal tear. This helps reduce fluid passing under the retina. It is used for selected tears where the retina has not detached. Activity limits depend on the tear and your doctor’s instructions; there is no blanket two-week ban on sport. Laser cannot fix a retina that is already detached. An expanding curtain is an emergency: go to A&E now and call 999 if you cannot get there. See “The day of argon retinal barrier laser” for the order of the day and diagrams. This page is not a treatment plan or a set of instructions to follow yourself. Laser cannot put a detached retina back in place."),
    ],
  },
  "t-mfiol": {
    title: "Multifocal lens — why it may not suit you",
    tag: "Informed choice",
    meta: "Optical aberrations · pupil size · fundus (back of the eye)",
    keyPoints: [
      "Before choosing a multifocal intraocular lens (IOL, an artificial lens), the doctor looks at how the eye focuses light, pupil size, the back of the eye and your daily needs. No single measurement decides the choice on its own.",
      "An irregular cornea, wet age-related macular degeneration (AMD), a significant epiretinal membrane (ERM, a thin membrane on the macula) or swelling, or clear glaucoma-related loss of the visual field usually means multifocal lenses are not suitable.",
      "Frequent night driving also needs careful consideration.",
      "The final choice needs an in-person examination and informed consent. This page does not promote any lens model.",
    ],
    blocks: [
      p("This is a plain-language summary of why a doctor may advise against a multifocal lens. No single measurement decides the choice on its own. The choice still needs an in-person examination and informed consent. This page does not recommend any particular lens model."),
      h("Situations that need extra caution or where multifocals are not suitable (no numerical cut-off)"),
      ul([
        "Irregular astigmatism, corneal ectasia (a weakening and bulging of the cornea) or a corneal scar, and an unstable tear film or severe dry eye",
        "Macular (central retina) or optic-nerve disease, a significant epiretinal membrane (ERM, a thin membrane on the macula) or swelling, or a clear loss of the visual field",
        "Very small pupils or large pupils at night, or previous surgery to reshape the cornea",
        "Frequent night driving, high sensitivity to visual side effects, or expectations that are not realistic",
      ]),
    ],
  },
  "t-octm": {
    title: "Macular OCT: wet age-related macular degeneration (AMD), diabetic macular oedema and retinal vein occlusion",
    tag: "A scan of the back of the eye",
    meta: "Central retinal thickness · fluid in or under the retina",
    keyPoints: [
      "Macular OCT (a scan of the central retina) measures changes over time. It does not replace a dilated eye examination.",
      "Wet AMD: new distortion of straight lines needs prompt care. An ophthalmologist decides whether injections are suitable.",
      "Retinal vein occlusion also means checking blood pressure and other whole-body factors.",
      "Severe pain or a sudden drop in vision after an injection can mean endophthalmitis (infection or severe inflammation inside the eye). Go to A&E now; call 999 if you cannot get there.",
    ],
    blocks: [
      p("The macula is the central part of the retina. It helps you see fine detail. Optical coherence tomography (OCT) is a scan that measures the retina in detail. It is used to compare changes over time and does not replace a dilated fundus (back-of-eye) examination. Central retinal thickness is often about 250–300 μm in a healthy eye, but machines cannot be compared directly with one another."),
      ul([
        "Intraretinal fluid (IRF): fluid within the retina. Fluid that persists often suggests a poorer outlook",
        "Subretinal fluid (SRF): fluid under the retina. It needs follow-up scans over time; the doctor decides whether it is acceptable for that condition",
        "Pigment epithelial detachment (PED): a separation at the back of the retina. A large height or shape change can suggest active new blood vessel growth",
        "Hyperreflective foci: bright spots on the scan. Spots near the fovea (the centre of sharp vision) may be related to inflammation",
      ]),
      p("Wet age-related macular degeneration (AMD): new distortion needs prompt review. Smoking greatly increases the risk. An ophthalmologist can decide whether an injection into the vitreous (the gel inside the eye) is suitable and which Hong Kong-registered medicine to use. Large-trial averages do not guarantee your vision. See “The day of an intravitreal anti-VEGF injection” for what happens on the injection day. The decision still depends on an examination by an ophthalmologist."),
      p("Diabetic macular oedema: swelling of the central retina. Blood sugar control (including HbA1c) and blood-pressure control matter as much as eye treatment, and you need follow-up with your medical team. Choosing medicine is a prescribing decision."),
      p("Retinal vein occlusion: a blocked vein in the retina. Blood pressure and other whole-body factors must be checked. Central retinal thickness can be very high. Severe pain or a sharp drop in vision after an injection means endophthalmitis must be ruled out. Go to A&E now; call 999 if you cannot get there."),
    ],
  },
  "t-presbyopia": {
    title: "Presbyopia (age-related near focusing): options and limitations",
    tag: "Five options to discuss with your doctor",
    meta: "Glasses · contact lenses · miotic (pupil-narrowing) drops · corneal laser · lens surgery",
    keyPoints: [
      "Presbyopia is the age-related loss of accommodation (the eye’s ability to focus up close). Strictly, it is not a classic refractive error (a focusing problem such as short-sightedness, long-sightedness or astigmatism), but it is often discussed alongside these conditions because the optical options are similar.",
      "Options a doctor or optometrist may discuss include reading glasses, progressive lenses, contact lenses, miotic drops (overseas approval does not mean Hong Kong registration), corneal laser or lens surgery.",
      "No single method suits everyone, and there is no “cure” for presbyopia.",
      "A curtain or sudden drop in vision means go to A&E now; call 999 if you cannot get there. New flashes or clearly more floaters, without those warning signs, need a dilated examination as soon as possible, ideally the same day.",
    ],
    blocks: [
      h("What it is"),
      p("Presbyopia happens when the lens becomes stiffer with age, so focusing up close becomes harder. It often starts around the forties. It is a decline in accommodation (near focusing), not a classic refractive error. Nothing can restore the lens to how it worked at age 20. Presbyopia continues to progress, so any option will need review as it changes."),
      p("A doctor or optometrist may discuss five classes of options. This is not a ranking of which option is best, and it does not recommend a product or service. Whether an option is suitable depends on an examination of the eye’s surface, the fundus (back of the eye) and the cornea (clear front surface)."),
      h("1. Spectacles"),
      p("Options include reading glasses, progressive lenses, bifocals or glasses for indoor intermediate distances. They are reversible and do not involve surgery inside the eye. You need to wear them to see clearly at the chosen distances. Progressive lenses can cause distortion at the edges. They do not “cure” presbyopia."),
      h("2. Contact lenses"),
      p("Options include monovision (one eye set for distance and the other for near), multifocal contact lenses, or distance contact lenses plus reading glasses. They can be tried, and you can stop if they are not right for you, but a qualified fitter should assess you. Overnight wear and contact with water increase the risk of microbial keratitis (infection of the cornea). Giant papillary conjunctivitis (inflammation of the inner eyelid) and dry eye can also occur. See the contact-lens page."),
      h("3. Miotic drops"),
      p("These drops narrow the pupil (the dark centre of the eye). This creates a pinhole effect, which can make near work easier for a few hours. They do not restore the eye’s ability to focus. Headache, dim night vision and pulling on the vitreous (the gel inside the eye) or retina are discussed. Overseas prescription miotic drops for presbyopia are not the same as Hong Kong registration or retail sale. A doctor decides whether any class can be used, after checking Drug Office registration status and examining the fundus. This page does not list ingredients as a menu. Do not buy them online."),
      h("4. Corneal laser (including designs for presbyopia)"),
      p("Excimer or femtosecond laser changes the shape of the cornea. For presbyopia, this may create monovision (one eye focused for distance and the other for near) or a multifocal pattern on the cornea. It does not restore the lens’s ability to focus. Possible problems include dry eye, halos (rings around lights) and too little or too much correction. Thin corneas and keratoconus (a cone-shaped cornea) are usually unsuitable. See the laser page."),
      h("5. Intraocular lens surgery"),
      p("The natural lens is removed and an artificial lens (intraocular lens, IOL) is placed. This may be done when cataract is already affecting vision, or as refractive lens exchange (replacing a clear lens to change focusing). Refractive lens exchange in a clear lens has stricter criteria."),
      p("Optical classes include monofocal (including monovision), enhanced monofocal, toric (for astigmatism), extended depth of focus (EDOF, a longer range of clear vision) and multifocal. Surgery inside the eye has risks, including capsule rupture (a tear in the lens membrane), macular oedema (swelling of the central retina), endophthalmitis (infection or severe inflammation inside the eye) and retinal detachment. Multifocal or EDOF designs try to provide far, intermediate and near vision, but can cause halos and reduce contrast. Macular or visual-field disease makes multifocal lenses unsuitable."),
      p("A cataract does not “grow back” in the natural lens. Posterior capsule opacification (clouding behind the implant) is different; see YAG. Changing a poorly chosen IOL can also be difficult, and not everyone ends up glasses-free. See “Phacoemulsification and intraocular lenses” and the lens vision demo. If cataract is already present, see “The day of cataract surgery and lens implantation” for the order of the day. Refractive lens exchange while the lens is still clear has stricter criteria and is not described on that page."),
      w("No option suits everyone, and none “cures” presbyopia. This page does not compare clinics, quote prices or guarantee vision. A curtain or sudden drop in vision means go to A&E now; call 999 if you cannot get there. New flashes or a clear increase in floaters, without a curtain or sudden blindness, need a dilated fundus examination as soon as possible, ideally the same day. See the urgent page."),
    ],
  },
  "t-tacrolimus-eyelid": {
    title: "Tacrolimus ointment on the eyelids (off-label)",
    tag: "Off-label use",
    meta: "Atopic keratoconjunctivitis (AKC) · see the steroid-sparing page",
    keyPoints: [
      "In Hong Kong, tacrolimus ointment is mainly registered for skin conditions. Using it on the eyelids for atopic keratoconjunctivitis (AKC, a long-term allergic eye condition) is often off-label. Off-label means the use is not listed on the registered label.",
      "Do not use it as eye drops or buy it to use in your eye yourself. This page gives no strength, frequency or length of treatment.",
      "Worse pain, a sudden drop in vision, clusters of blisters or yellow-green pus: stop using it and seek medical care now.",
      "The full warning signs, common misunderstandings and references are on the steroid-sparing medicines page.",
    ],
    blocks: [
      p(
        "Tacrolimus ointment is registered in Hong Kong mainly for skin conditions. Using it on the eyelids to treat atopic keratoconjunctivitis (AKC) is often off-label. An ophthalmologist (an eye specialist) must assess whether it is suitable. Do not buy it to put in your eye as a drop. This page is only a short guide. The full mechanism, warning signs, misunderstandings and references are on the steroid-sparing medicines page.",
      ),
      w(
        "Off-label means the eyelid use is not listed on the registered label. It must not be used as eye drops. It is generally not used in children under two years old. This page gives no strength, frequency or length of treatment. Worse pain, a sudden drop in vision, clusters of blisters (the doctor needs to exclude herpes, a viral infection) or yellow-green pus: stop using it and seek medical care now. The product label includes warnings about a possible cancer risk. A causal link has not been fully established. Do not buy or use it yourself.",
      ),
    ],
  },
  "t-ptk": {
    title: "Recurrent corneal erosion and therapeutic keratectomy (PTK)",
    tag: "Pain on waking",
    meta: "RCE · epithelial basement-membrane dystrophy",
    keyPoints: [
      "Recurrent corneal erosion (RCE) can cause severe pain when you wake, sensitivity to light and tearing. The pain may ease for hours to days and then return.",
      "Therapeutic keratectomy (PTK) is a specialist discussion. It is not a laser you can use at home.",
      "This page explains the mechanism and care options. It lists no device brands and does not promise that the problem will never return.",
      "A sudden drop in vision or a severely red, painful eye with sensitivity to light: follow the A&E or same-day pathway. Do not wait it out alone.",
    ],
    blocks: [
      h("What is happening"),
      p(
        "The epithelium (the thin layer of cells on the cornea, the clear front surface of the eye) is anchored to the Bowman layer (the surface layer beneath the epithelium). Tiny attachment structures called hemidesmosomes and type VII collagen hold it in place. Injury or epithelial basement-membrane dystrophy (a condition in which the eye’s surface does not attach well) can make the loose epithelium tear when you open your eyes. This can cause severe pain, sensitivity to light and tearing. The pain may ease for hours to days and then return.",
      ),
      h("Care a doctor may discuss"),
      ol([
        "Initial care: night-time lubricant or hypertonic saline (a saltier solution) is often tried first. How well it works varies, and epithelial basement-membrane dystrophy tends to recur. Your doctor decides how long to use it and whether a bandage contact lens (a protective lens) is needed.",
        "Other procedures: a doctor may discuss polishing with a diamond burr, or anterior stromal puncture (a procedure in the front of the cornea) for a lesion near the edge. These are generally not used in the central visual axis (the centre used for looking straight ahead).",
        "Third-line treatment: therapeutic keratectomy (PTK) uses excimer laser to remove a few micrometres of the Bowman layer (the surface layer beneath the epithelium) and rebuild attachment. Whether long-term treatment reduces recurrence varies from person to person. It cannot guarantee that the problem will not return.",
      ]),
      p(
        "After PTK, you may need a bandage contact lens for several days. Shallow laser treatment can cause a slight shift towards long-sightedness. Tell the doctor if you have had herpes simplex keratitis (infection of the cornea caused by the herpes virus), because treatment can reactivate it.",
      ),
    ],
  },
  "t-rd": {
    title: "Retinal detachment, membrane, tear and vitrectomy",
    tag: "Emergency education",
    meta: "Whether the macula (central retina) is still attached affects urgency",
    keyPoints: [
      "A curtain in your vision, a large missing area in your visual field or a sudden drop in vision can mean retinal detachment. Go to A&E now. If you cannot get there, call 999.",
      "If the macula (the central part of the retina) is still attached (macula-on), this is an emergency. Surgery should be arranged promptly. Do not wait to “see if it settles”.",
      "New flashes or a clear increase in floaters (spots or threads), without a curtain or sudden blindness, need a dilated eye examination as soon as possible, ideally the same day.",
      "After surgery, a new curtain, severe pain, a sudden drop in vision or pus-like discharge means go to A&E now. If you cannot get there, call 999. Do not arrange a flight yourself while gas remains in the eye.",
    ],
    blocks: [
      {
        type: "table",
        rows: [
          ["Type", "What is happening"],
          [
            "Rhegmatogenous (caused by a tear; most common)",
            "A tear lets fluid pass under the retina. This can be linked to PVD (posterior vitreous detachment, when the gel inside the eye pulls away from the retina), high myopia (short-sightedness), surgery or injury.",
          ],
          [
            "Tractional (pulling)",
            "Membranes (thin sheets of tissue) pull on the retina. This can follow proliferative diabetic retinopathy (advanced diabetes-related eye disease), injury or ROP (retinopathy of prematurity, an eye condition in premature babies).",
          ],
          [
            "Exudative (fluid leakage without a tear)",
            "No tear. This can occur with wet age-related macular degeneration (AMD), PCV (polypoidal choroidal vasculopathy, a blood-vessel condition at the back of the eye), uveitis (inflammation inside the eye) or a tumour.",
          ],
        ],
      },
      p(
        "If the macula is still attached (macula-on), this is an emergency. Surgery should be arranged as soon as possible, often within hours to a day. The outlook is often better when the macula is still attached, but this is not a guarantee. If the macula is already detached (macula-off), surgery is still needed promptly. Published studies more often support surgery within a few days of losing central vision, especially the first three days. Outcomes are usually better than with further delay. These are study results, not a guarantee for you. This does not mean “wait a week”, and it does not mean that each extra day always costs one more line. Do not wait to see whether it settles. A curtain, a large missing area in your visual field or a sudden drop in vision: go to A&E now; call 999 if you cannot get there. New flashes or a clear increase in floaters (spots or threads), without a curtain, sudden blindness or severe pain, need a dilated fundus (back-of-eye) examination the same day if possible.",
      ),
      p(
        "For a selected tear that has not detached, a doctor may discuss outpatient barrier laser (laser treatment to help seal the tear). See “The day of argon retinal barrier laser”. A curtain or a sudden drop in vision already present means go to A&E now; call 999 if you cannot get there. Do not go home and wait for laser.",
      ),
      p(
        "An epiretinal membrane is a thin layer on the surface of the retina. A doctor may discuss peeling it (removing it) if folds affect vision. This is not automatic when it is first found. A macular hole is a hole in the central retina. A doctor may discuss vitrectomy (surgery to remove the gel inside the eye), treatment of the ILM (inner limiting membrane, a thin layer at the back of the retina) and gas tamponade (a bubble placed in the eye). Whether the hole closes depends on how long it has been present and the individual case. This is not a guarantee. A shorter duration is usually more favourable.",
      ),
      h("Two operations a doctor may discuss for a detachment caused by a tear"),
      p(
        "A doctor may discuss pars plana vitrectomy (an operation inside the eye), a scleral buckle (a band placed around the outside of the eye), or both. The choice depends on where the tear is, whether a PVD is already present, PVR (proliferative vitreoretinopathy, scar tissue that can pull on the retina), the state of your natural lens and the doctor’s judgement. This page does not compare clinics or their “success rates”. The rates of anatomical reattachment (the retina being put back in place) at first surgery vary with the tear, PVR, lens status and technique. Complex eyes usually have lower rates. This page does not summarise all success rates for rhegmatogenous (tear-related) detachments from a single paper. These are study outcomes, not your personal chance.",
      ),
      h("Pars plana vitrectomy — an outline"),
      ol([
        "Local or general anaesthesia (numbing medicine), as assessed by the doctor.",
        "Usually three small tubes (micro-trocars; commonly 23, 25 or 27 gauge) are placed 3.5–4 mm behind the limbus (the edge of the cornea). If your natural lens is present, they are placed a little farther back to avoid the lens.",
        "Fluid is used for irrigation (washing) to maintain eye pressure. The central vitreous (gel inside the eye) is removed. The doctor may trigger or complete a PVD.",
        "The doctor looks for every tear. Dyes may help the doctor see membranes. Fluid under the retina may be drained through a tear or a temporary cut at the back of the retina (posterior retinotomy), as the doctor decides.",
        "Laser or freezing treatment (cryotherapy) may be used around the tears to form a scar and seal the edges.",
        "The eye may be filled with expanding gas (SF6 or C3F8) or silicone oil. Gas is absorbed by the body. Silicone oil needs a second operation to remove it.",
        "Some macular holes or tears in the lower part of the retina need a face-down or side-lying position so the bubble covers the tear.",
      ]),
      h("While gas is in the eye"),
      ul([
        "Do not fly or have nitrous-oxide anaesthetic (a gas used for anaesthesia) until the bubble is gone. The usual flying restriction is often 2–4 weeks for SF6 and 6–10 weeks or more for C3F8. Your doctor confirms when it is safe.",
        "Vision is expected to be poor while the bubble is large. This is not instant failure.",
        "Travel at high altitude by road can also expand the bubble. Ask your doctor before you go.",
      ]),
      h("Scleral buckle — an outline"),
      ol([
        "The conjunctiva (the clear tissue on the white of the eye) is opened. The doctor locates the tear on the sclera (the white outer coat of the eye), often with indirect ophthalmoscopy (a way of examining the back of the eye).",
        "Freezing treatment (cryotherapy), or occasionally laser from outside the eye, is used at the tear.",
        "A silicone or sponge explant (a band placed around the eye) is stitched on. It may be segmental (part-way around) or encircling (all the way around), so the wall of the eye is pushed inward at the tear.",
        "In some cases, fluid under the retina is drained through the sclera. Whether to drain it depends on the amount of fluid and eye pressure.",
        "Gas is usually not placed inside the eye. So there is usually no flying ban lasting several weeks, unless gas is also used.",
      ]),
      h("Vitrectomy — complications reported in the literature"),
      {
        type: "table",
        rows: [
          ["Possible event", "Note (education; this page’s bibliography does not map each row to a percentage)"],
          ["Cataract if the natural lens remains", "Cataract is clouding of the natural lens. Most become noticeable within two years, and cataract surgery may be needed later."],
          ["Redetachment / PVR", "Can occur; usually higher in complex eyes."],
          ["Tears caused during surgery (iatrogenic tears)", "Can occur during surgery; often treated with laser in the same sitting."],
          [
            "High or low IOP (intraocular pressure, pressure inside the eye)",
            "May relate to gas expansion, steroid medicine, silicone oil or damage to the ciliary body (the part that helps control fluid in the eye).",
          ],
          [
            "Endophthalmitis (infection or severe inflammation inside the eye)",
            "Uncommon — an emergency. Go to A&E now; call 999 if you cannot get there.",
          ],
          [
            "Oil emulsification (silicone oil breaking down), keratopathy (corneal disease) or secondary glaucoma (high eye pressure caused by another condition)",
            "Longer oil use means more monitoring; plan removal.",
          ],
          [
            "Missing area in the visual field, macular fold or sympathetic ophthalmia (inflammation affecting both eyes)",
            "The last is extremely rare.",
          ],
        ],
      },
      h("Scleral buckle — complications reported in the literature"),
      ul([
        "Diplopia (double vision): more common early. Most ease as swelling settles; a few need prism lenses or further surgery.",
        "More myopia (short-sightedness) or astigmatism (distorted vision) after an encircling band; glasses may need to change.",
        "Eyelid swelling and redness for weeks is common.",
        "Extrusion (the band coming through the tissue) or infection needing removal of the explant can occur.",
        "Anterior-segment ischaemia (the front part of the eye not getting enough blood) is rare but serious with a high, tight encircling band.",
        "Choroidal effusion (fluid in the layer beneath the retina) or haemorrhage (bleeding); very rare intrusion of the buckle into the eye.",
      ]),
      w(
        "After surgery, a new curtain, severe pain, a sudden drop in vision or pus-like discharge means go to A&E now. If you cannot get there, call 999. Do not arrange a flight yourself while gas remains in the eye.",
      ),
    ],
  },
  "t-entropion": {
    title: "True entropion (eyelid turning in)",
    tag: "Eyelid turning in",
    meta: "Age-related entropion · lashes rubbing the cornea",
    keyPoints: [
      "True entropion means the edge of the eyelid turns in. The lashes then rub the cornea (the clear front surface of the eye).",
      "Involutional entropion (entropion related to ageing) is common in older adults.",
      "This is different from epiblepharon (false entropion). In true entropion, the eyelid edge itself is in the wrong position.",
      "Severe pain, a sudden drop in vision or a white cornea needs prompt assessment by an eye specialist.",
      "Whether surgery is needed is decided after an examination. This page does not offer bookings or compare clinics.",
    ],
    blocks: [
      h("What is happening"),
      p(
        "The eyelid edge turns inward, so the lashes rub the cornea. In older adults, this is often involutional entropion, related to ageing changes in the eyelid tissues. It is not the same as childhood epiblepharon, where an extra skin fold pushes the lashes towards the cornea but the eyelid edge stays in its normal position.",
      ),
      h("Common symptoms and when to seek care"),
      ul([
        "A gritty feeling, tearing, redness or sensitivity to light.",
        "Repeated small injuries to the cornea; in severe cases, an ulcer (an open sore) can occur.",
        "Severe pain, a sudden drop in vision or a white cornea: seek prompt assessment by an ophthalmologist (eye specialist).",
      ]),
      h("What a doctor may discuss"),
      ul([
        "Preservative-free lubricant can reduce friction, but it cannot correct the position of the eyelid edge.",
        "Tape can pull the eyelid outward as a temporary measure. It is not a cure.",
        "Surgery may include tightening the muscles or ligaments that support the eyelid. The type depends on the examination.",
        "If gently pushing the skin fold with a cotton bud still leaves the lashes pointing inward, this supports true entropion rather than epiblepharon. This is an educational contrast, not a home diagnosis.",
        "This page does not compare brands, offer bookings or quote success rates.",
      ]),
    ],
  },
  "t-epiblepharon": {
    title: "Epiblepharon (false entropion)",
    tag: "Children",
    meta: "An extra skin fold · the eyelid edge stays in position",
    keyPoints: [
      "Epiblepharon (false entropion) is an extra skin fold that pushes the lashes towards the cornea (the clear front surface of the eye). The eyelid edge itself stays in its normal position.",
      "It is more common in the lower eyelids of East Asian children. Some improve as the face grows.",
      "Gently lifting the fold with a cotton bud can let the lashes point forward. This is a teaching contrast with true entropion, not a home diagnosis.",
      "Ongoing irritation, sensitivity to light or involvement of the cornea needs assessment by an eye specialist.",
    ],
    blocks: [
      h("What is happening"),
      p(
        "Extra skin or a fold of the orbicularis oculi muscle (the muscle that closes the eyelid) pushes the lashes towards the cornea. The eyelid edge itself is in its normal position. This is more common in the lower eyelids of East Asian children, and some improve as the face grows. Gently lifting the fold with a cotton bud can let the lashes point forward. This helps explain the difference from true entropion; it is not a home diagnosis.",
      ),
      h("Common symptoms and when to seek care"),
      ul([
        "Frequent blinking, rubbing the eyes or mild sensitivity to light.",
        "Corneal fluorescein staining (a dye test that shows damage to the eye’s surface) that stays positive may need treatment.",
        "Increasing redness, much more discharge or an effect on learning: arrange a review.",
      ]),
      h("What a doctor may discuss"),
      ul([
        "Mild cases may need lubricant and regular monitoring of the corneal staining. Not everyone needs surgery.",
        "Some younger children improve naturally. Whether to wait depends on the state of the cornea and the doctor’s assessment.",
        "If the cornea is repeatedly damaged, a doctor may discuss an operation to fix the skin to the tarsal plate (the firm support within the eyelid). Young children usually need general anaesthesia.",
        "The choice of operation is individual. This page does not compare brands or quote success rates.",
      ]),
    ],
  },
  "t-ptosis": {
    title: "Ptosis (a drooping upper eyelid)",
    tag: "Eyelid position; children need early assessment",
    meta: "Levator muscle and aponeurosis (the lid-lifting tendon)",
    keyPoints: [
      "Ptosis often involves the levator muscle (the muscle that lifts the upper lid) or its aponeurosis (its tendon). A doctor needs to examine the cause.",
      "New ptosis with a dilated pupil, double vision or headache: go to A&E now. The doctor needs to exclude third-nerve palsy and other emergencies. Call 999 if you cannot get there.",
      "A tumour, myasthenia (a muscle disease that can cause variable weakness) or a neurological emergency must be assessed first. This is not always a simple eyelid operation.",
      "This page cannot replace an in-person visit with a registered doctor.",
    ],
    blocks: [
      h("What it is"),
      p(
        "The upper eyelid sits lower than it should. In adults, age-related changes in the aponeurosis (the tendon that lifts the lid) are common. Long-term use of rigid contact lenses can also be linked. In children, ptosis is often present from birth and may be caused by poor development of the levator muscle. A lump pressing on the lid, muscle disease such as myasthenia, or nerve disease—including third-nerve palsy or Horner syndrome—must also be considered.",
      ),
      h("Common symptoms and when to seek care"),
      ul([
        "The upper part of your vision may be covered. You may lift your chin, tilt your head upwards, or notice deeper forehead lines when you look at things.",
        "In children, a drooping lid can cover the visual axis (the line used for looking straight ahead) and increase the risk of amblyopia (reduced vision that develops when the brain does not learn to use an eye clearly). Do not wait until the child is older.",
        "New ptosis with a dilated pupil, double vision or headache: go to A&E now. The doctor needs to exclude third-nerve palsy (a problem with the nerve that controls the eyelid and eye movement) and other emergencies. Call 999 if you cannot get there.",
        "Symptoms that are milder in the morning and worse later in the day, or that come and go, may need assessment for myasthenia.",
      ]),
      h("What a doctor may discuss"),
      ul([
        "The doctor may test how well the levator muscle works, use a phenylephrine test, check the Bell phenomenon (the eye rolling upwards when the lids are closed) and protect the cornea (the clear front surface of the eye).",
        "If the aponeurosis is the cause and the muscle still works well, the doctor may discuss repair of the aponeurosis or an operation related to the Müller muscle (a small muscle that helps lift the lid).",
        "For severe congenital ptosis with poor muscle function, the doctor may discuss suspension from the forehead muscle (a class of operation).",
        "A tumour, myasthenia or a neurological emergency must be dealt with first. This is not always an eyelid operation.",
      ]),
    ],
  },
  "t-nldo": {
    title: "Blocked tear drainage and watering eyes",
    tag: "Tear drainage",
    meta: "Babies and adults; causes and care differ",
    keyPoints: [
      "The nasolacrimal duct (the passage that drains tears into the nose) can become blocked. This can cause watering. Babies and adults need different assessments.",
      "Acute dacryocystitis (a sudden infection or inflammation of the tear sac) can cause a red, hot, painful swelling near the inner corner of the eye. Get medical care promptly. Do not squeeze it hard yourself.",
      "A baby’s watering and an adult’s newly acquired blockage are assessed differently by eye specialists.",
      "This page does not offer appointments or compare surgical success rates.",
    ],
    blocks: [
      h("What it is"),
      p(
        "Tears drain through small openings and passages into the nose. The nasolacrimal duct is the main passage. A blockage can make tears overflow and, in severe cases, can lead to repeated dacryocystitis (infection or inflammation of the tear sac).",
      ),
      p(
        "In newborns, the Hasner valve (a small fold that usually opens to let tears drain) may not have opened. This is a congenital (present from birth) blockage. In adults, primary nasolacrimal duct obstruction is more common, and it is also seen in middle-aged women.",
      ),
      h("Common symptoms and when to seek care"),
      ul([
        "Tears keep overflowing, or there is discharge at the inner corner of the eye.",
        "Pus comes back when the tear sac is pressed.",
        "Acute dacryocystitis causes a red, hot, painful swelling near the inner corner of the eye. Get medical care promptly. Do not squeeze it hard yourself.",
      ]),
      h("What a doctor may discuss"),
      ul([
        "For a congenital blockage, the doctor may first show you how to massage the tear sac gently. Whether to probe the passage with a fine instrument or place a tube depends on the child’s age and whether the blockage continues.",
        "For an acquired blockage, the doctor may flush the tear passages to confirm where the blockage is. The doctor may discuss dacryocystorhinostomy (DCR), an operation that creates a new tear drainage route. The operation may be done from outside or with a small camera inside the nose.",
        "If there is an acute infection, the doctor will control the infection and inflammation first. The doctor may assess a definitive drainage operation after the inflammation settles.",
        "This page lists no branded tubes and does not compare surgical success rates.",
      ]),
    ],
  },
  "t-strab": {
    title: "Squint (strabismus) and lazy eye (amblyopia)",
    tag: "Common eye-alignment problems",
    meta: "In-turned · out-turned · double vision · when it is urgent",
    keyPoints: [
      "A squint (strabismus) means the eyes do not point in the same direction. Lazy eye (amblyopia) means vision did not develop clearly in one eye. They are related, but they are not the same.",
      "Sudden double vision with headache, a dilated pupil or weakness in an arm or leg: go to A&E now. Call 999 if you cannot get there.",
      "A white pupil at any age: go to A&E now, or have a same-day dilated examination to exclude retinoblastoma (a rare eye cancer) and other causes. Do not wait at home.",
      "This page cannot tell a true squint from pseudo-esotropia (an apparent squint). An eye that looks straight does not rule out lazy eye.",
    ],
    blocks: [
      h("What it is"),
      p(
        "Squint means the two eyes do not point at the same object. One eye may turn in, out, up or down. It may be present all the time or come and go. It may also appear when you are tired, have a fever, or look near or far.",
      ),
      p(
        "Lazy eye means that, during the years when vision develops, the brain has not learned to form a clear image from that eye. Even with suitable glasses, one eye may remain weaker. A squint can cause lazy eye, and lazy eye can make a squint more noticeable.",
      ),
      p(
        "Vision can still improve after age 6. Evidence is clearer at about ages 7–12. Improvement is often smaller in the teens, especially after patching. Arrange an assessment earlier. Do not decide at home that a birthday means it is too late.",
      ),
      h("Common types (labels, not a diagnosis)"),
      {
        type: "table",
        rows: [
          ["Type", "How the eye turns", "Often discussed in Hong Kong"],
          [
            "Esotropia (in-turned squint)",
            "Towards the nose",
            "Infantile esotropia; long-sightedness (hyperopia) causing focusing-related inward turning; some nerve palsies in adults",
          ],
          [
            "Exotropia (out-turned squint)",
            "Outwards",
            "Intermittent exotropia in children is common; more obvious when tired or in sunlight",
          ],
          [
            "Hyper- or hypotropia (one eye higher or lower)",
            "One eye higher or lower",
            "Oblique muscles (muscles that help the eye move diagonally), head position, or the trochlear nerve",
          ],
          [
            "Paralytic squint",
            "A muscle suddenly becomes weak",
            "Third, fourth or sixth nerve; new double vision in an adult must be taken seriously",
          ],
          [
            "Restrictive squint",
            "Tissue holds the eyeball and limits movement",
            "Thyroid eye disease, a fracture around the eye socket, or scarring after surgery",
          ],
        ],
      },
      h("Possible causes (only an examination can sort them)"),
      ul([
        "Focusing (refractive): long-sightedness can cause focusing-related inward turning. A large difference in focusing power between the eyes can lead the brain to ignore the blurrier eye.",
        "Development: eye alignment is still settling in infancy. A family history is common, but it does not mean the child will inherit it.",
        "Poor vision in one eye: cataract, disease at the back of the eye (fundus disease), or uncorrected refractive error (a focusing problem). The brain may stop using that eye, and the eye may slowly turn out.",
        "Nerves: the sixth nerve (difficulty turning the eye outwards, causing inward turning), the fourth or trochlear nerve (superior oblique muscle and head tilt), or the third nerve (ptosis, limited eye movements, and a possibly dilated pupil).",
        "Eye socket and muscles: thyroid eye disease, myasthenia (double vision that varies and is often better in the morning), injury, or a tumour (less common).",
        "Whole-body causes: stroke, raised pressure inside the skull, diabetic nerve palsy, infection or inflammation. The doctor decides whether imaging is needed.",
        "After surgery or over- or under-correction: a change in alignment after squint or retinal surgery needs review. Do not diagnose it yourself.",
      ]),
      h("Symptoms"),
      ul([
        "An eye turn, sensitivity to light, a head tilt, squinting, or covering one eye to see steadily.",
        "Children may not say “double”. They may blink more, lose their place when reading, or a parent may notice an eye that seems to turn or close at times.",
        "New double vision in an adult that becomes one image when either eye is closed is usually due to alignment, a nerve or a muscle problem. It is not simply “the glasses”.",
        "Pseudo-esotropia: a flat nasal bridge and skin folds at the inner corner of the eye can look like an inward turn. Only an examination can tell; do not rule it out at home.",
      ]),
      h("Go to A&E now (call 999 if you cannot get there)"),
      ul([
        "Sudden double vision with ptosis (a drooping eyelid), a dilated pupil, severe headache, vomiting, slurred speech, weakness or reduced consciousness. The doctor needs to exclude third-nerve palsy and other neurological emergencies.",
        "A new squint, double vision or a stuck eye after an injury to the head or eye socket.",
        "A white pupil (leukocoria, a white appearance in the pupil) at any age: go to A&E now, or have a same-day dilated examination by an ophthalmologist to exclude retinoblastoma and other causes. Do not wait and watch at home. Call 999 if you cannot get to A&E.",
        "New nystagmus (involuntary, rapid eye movements) that is asymmetric, or that comes with double vision, severe vertigo or neurological signs: go to A&E and call 999 if you cannot get there. Known stable, long-standing congenital or infantile nystagmus on its own is not automatically a reason to go to A&E now.",
        "A child’s eye that suddenly turns markedly while the child is unwell. This is not “ordinary squint”.",
      ]),
      h("Same-day eye assessment (see an ophthalmologist as soon as possible)"),
      ul([
        "New adult double vision without the red flags above: have a same-day assessment by an ophthalmologist who can examine the nerves, or an eye assessment in A&E. The doctor may decide whether dilation and imaging are needed.",
        "New nystagmus without the emergency red flags above: have a same-day assessment by an ophthalmologist as soon as possible.",
        "A child’s squint that worsens over days, a constant head tilt, or covering one eye to look.",
        "Known thyroid eye disease or myasthenia with a sudden worsening of double vision.",
      ]),
      h("Routine clinic assessment is reasonable (do not wait indefinitely)"),
      ul([
        "A baby whose eyes are still unsteady or turned after about 3–4 months: arrange specialist assessment. This is usually not a same-day emergency, but do not wait until school.",
        "Intermittent outward turning in a child, a mild long-term inward turn, or an abnormal preschool vision screen.",
        "Follow-up after a diagnosis, while patching or wearing glasses.",
      ]),
      h("What a doctor may discuss"),
      ul([
        "Children often need cycloplegic refraction (an eye test with drops that relax focusing). Without dilation, long-sightedness and focusing-related inward turning can be missed.",
        "Glasses and prism lenses may be used. Some focusing-related inward turning is treated with glasses for long-sightedness first. Surgery is not automatic.",
        "For lazy eye: patching the better eye or using prescribed medicine to blur its vision, with scheduled reviews. Glasses alone are not the whole plan.",
        "Surgery is one way to align the eyes. Lazy-eye therapy still continues. See the squint-surgery topic for the operation and aftercare. This page does not compare success rates.",
        "For adult paralytic squint, find the cause first (a nerve, thyroid disease or myasthenia). Prism lenses or botulinum toxin injections (a medicine class) are options a doctor may discuss. This page does not promote a product.",
      ]),
      h("Parent questions: pseudo-esotropia, screening timing and following the patching plan", "parent-gaps"),
      p(
        "The sections below give parents more information without changing the definitions or urgency advice above. Parents cannot rule out a true squint or lazy eye at home. Patching hours and any medicine used to blur the better eye are medical decisions. This site gives no personal dose.",
      ),
      h("Pseudo-esotropia: it looks like a turn, but still needs an examination"),
      p(
        "Many Asian toddlers have a flatter nasal bridge and epicanthic folds (skin folds at the inner corner of the eye). These can hide the white of the eye on the nasal side, so the eyes look turned in. This is pseudo-esotropia (pseudostrabismus). The visual axes (the lines used for looking) may still be aligned.",
      ),
      ol([
        "Corneal light reflex: a clinician checks whether the light spots are centred and the same in both eyes. This is often the case with pseudo-esotropia, but not with true inward turning. Cover tests and other examinations are still needed. A phone selfie is not a substitute.",
        "Facial features change with growth. As the nasal bridge becomes higher, an apparent squint may become less obvious. This does not mean an examination was never needed.",
        "Even if a child was once called “just pseudo”, keep watching. Some children later develop a true squint or lazy eye. New intermittent turning, a head tilt, covering one eye to look, or an abnormal vision screen means reassessment. Do not wait indefinitely based on an old impression.",
        "Cycloplegic refraction may still be needed. Even when pseudo-esotropia is suspected, the doctor may dilate the eyes to look for long-sightedness and exclude focusing-related inward turning.",
      ]),
      p("Do not use a torch at home to decide that a squint is not real. An eye that does not look turned does not rule out lazy eye."),
      h("Children’s vision and alignment: general milestones (not a Hong Kong legal timetable)"),
      p(
        "This summary reflects international paediatric and paediatric-ophthalmology consensus in general terms. Follow local paediatric, maternal and child health, or ophthalmology advice in practice. This page does not invent month-by-month local percentages or guarantees.",
      ),
      {
        type: "table",
        rows: [
          ["Stage", "What parents should watch for", "Why not to delay"],
          [
            "Newborn to early months",
            "Red reflex (a red reflection in the pupil), the appearance of the eyelids and pupils, and a clear constant turn",
            "White pupil; new nystagmus with red flags; or a sudden marked turn while unwell → A&E / same-day dilation",
          ],
          [
            "Later infancy",
            "Alignment still unsteady or persistently turned; poor tracking (following objects); frequent head tilt",
            "A persistent turn after about 3–4 months needs planned assessment. This is usually not a same-day emergency, but do not wait until school.",
          ],
          [
            "Preschool (can match pictures or symbols)",
            "Kindergarten or school vision screen, unequal vision between the eyes, intermittent outward turning, or light sensitivity with a head tilt",
            "The brain generally responds better to lazy-eye treatment when it starts earlier. Abnormal screens need follow-up. Do not “leave it another year”.",
          ],
          [
            "Around school entry and after",
            "Losing place when reading, copying the board is difficult, or one eye stays weaker",
            "Older children may still improve (see PEDIG literature), but do not decide at home that an age has closed the door.",
          ],
        ],
      },
      ul([
        "Do not wait for: a white pupil; new or asymmetric nystagmus with red flags; double vision or a stuck eye after an injury; or new adult double vision with neurological red flags → A&E / 999.",
        "A child’s squint that worsens over days, a constant head tilt, or covering one eye to look → same-day assessment or see an ophthalmologist as soon as possible.",
        "An abnormal screen, more frequent intermittent outward turning, or repeated turns noticed by teachers or parents → arrange specialty care. Do not wait indefinitely for the child to “grow out of it”.",
      ]),
      h("Patching: following the plan matters more than simply having heard of a patch"),
      p(
        "Patching for lazy eye helps the brain use the weaker eye. PEDIG (the Pediatric Eye Disease Investigator Group) and related studies show that, at suitable ages and levels of severity, daily patching as prescribed can improve vision in the lazy eye. Not following the patching plan can waste that opportunity. These are study results, not a guarantee for your child. The prescribing doctor decides the hours, whether to add near activities, and whether to use medicine to blur the better eye. This site gives no personal dose.",
      ),
      ol([
        "Follow the written hours and days. Do not lengthen patching to all day or stop on your own.",
        "During patching, use the near activities the doctor suggests to help “work the weaker eye”.",
        "Keep a record (a calendar or diary) of patching and bring it to reviews.",
        "Skin and mood: ask the doctor about alternatives if the tape causes an allergy. Talking with the school is safer than secretly reducing hours.",
        "Wearing glasses for the recommended time still matters. “Patch only, never glasses” or “glasses only, never review” does not follow common trial designs.",
        "Pause and seek care for red flags: a sudden clear worsening of the squint after patching, a red, painful, light-sensitive patched eye, or a sudden drop in vision in the better eye. Contact the prescribing doctor at once. Do not “add hours to catch up” yourself.",
      ]),
      ul([
        "Do not buy unverified patch products online as treatment; copy doses from parent groups; or claim “X weeks of patching will definitely fix it”.",
      ]),
      h("Common myths (for parents)"),
      {
        type: "table",
        rows: [
          ["Myth", "Closer to the evidence"],
          [
            "“A flat nasal bridge means pseudo — no examination needed”",
            "Only an examination can separate true from pseudo. A true squint can still appear later.",
          ],
          [
            "“It will straighten as they grow”",
            "Spontaneous improvement is not promised. The window for improving lazy eye can narrow.",
          ],
          [
            "“Longer patching is always better / shorter is always harmless”",
            "The doctor sets the hours using evidence.",
          ],
          [
            "“Glasses alone equal cured lazy eye”",
            "Correcting focusing is one step. Lazy eye often still needs patching or medicine to blur the better eye, and reviews.",
          ],
          [
            "“Surgery that aligns the eyes means lazy eye is fixed”",
            "Surgery mainly addresses alignment. Lazy-eye therapy may still continue at the same time.",
          ],
          [
            "“One ‘pseudo’ result lasts for life”",
            "New symptoms or an abnormal screen need reassessment.",
          ],
          [
            "“Online stereo apps are enough”",
            "They do not replace cycloplegic refraction and specialist alignment examinations.",
          ],
        ],
      },
      w(
        "This page cannot tell a true squint from pseudo-esotropia or a neurological emergency. An eye that does not look turned does not rule out lazy eye. Sudden double vision with headache, a dilated pupil or weakness: go to A&E now; call 999 if you cannot get there. This page makes no cure claims, does not compare success rates, and does not offer bookings or clinic advertising.",
      ),
    ],
  },
  "t-child": {
    title: "Children’s vision milestones",
    tag: "For parents",
    meta: "A general guide, not a test score",
    keyPoints: [
      "These milestones are rough guides. Children vary widely, and they do not replace an eye examination.",
      "If your baby’s eyes are still turned after about 3–4 months, arrange prompt specialist assessment. This is usually not a same-day emergency, but do not wait until school.",
      "A white pupil at any age: go to A&E now or have a same-day dilated examination. Call 999 if you cannot get to A&E.",
      "Children often need cycloplegic refraction (an eye test with dilating drops that relax focusing). Without it, long-sightedness can be missed or underestimated.",
    ],
    blocks: [
      h("What it is"),
      p(
        "The timings below are rough guides for public education. Children differ widely, and this page cannot replace an examination. Babies start looking at faces in the first few weeks. Their eye alignment should gradually settle around 2–3 months.",
      ),
      p(
        "If a squint (strabismus, an eye turn) continues after 3–4 months, see an ophthalmologist (eye specialist) promptly. This is usually not a same-day emergency, but do not wait until school.",
      ),
      p(
        "A white pupil (leukocoria, a white appearance in the pupil) at any age: go to A&E now, or have a same-day dilated examination by an ophthalmologist to exclude retinoblastoma (a rare eye cancer in children) and other causes. Do not wait and watch at home. Call 999 if you cannot get to A&E.",
      ),
      p(
        "New nystagmus (involuntary, rapid eye movements) that is asymmetric (different between the eyes), or that comes with double vision, severe vertigo (a spinning sensation) or neurological signs: go to A&E and call 999 if you cannot get there. New nystagmus without those red flags needs a same-day eye assessment as soon as possible. Known stable, long-standing congenital or infantile nystagmus on its own is not automatically a reason to go to A&E now.",
      ),
      p(
        "Preschool is an important window for finding lazy eye (amblyopia), squint and high refractive error (focusing power well outside the usual range).",
      ),
      h("When to see an ophthalmologist (eye specialist)"),
      ul([
        "A white pupil (a white appearance in the pupil) at any age: go to A&E now, or have a same-day dilated examination by an ophthalmologist to exclude retinoblastoma and other causes. Do not wait and watch at home.",
        "New nystagmus with asymmetric eye movements, double vision, severe vertigo or neurological signs: go to A&E and call 999 if you cannot get there. Known stable, long-standing congenital or infantile nystagmus on its own is not automatically an emergency.",
        "New nystagmus without those emergency red flags: have a same-day assessment by an ophthalmologist as soon as possible.",
        "A clear squint or sensitivity to light: see an ophthalmologist promptly. This is usually not a same-day emergency, but do not wait until school.",
        "A family history of lazy eye, squint, congenital cataract or glaucoma.",
        "Prematurity, developmental delay, or an abnormal vision screen at kindergarten.",
      ]),
      h("What a doctor may discuss"),
      ul([
        "Children often need cycloplegic refraction (an eye test with drops that relax the focusing muscles). Because children can focus strongly, long-sightedness or other focusing problems can be missed without dilation.",
        "See the childhood-myopia topic for outdoor natural light and ways to slow myopia (short-sightedness). This page does not sell or recommend atropine.",
        "The milestones are reminders only. Do not decide at home that a particular month is too late for an assessment.",
      ]),
    ],
  },
  "t-cl": {
    title: "Contact lenses: hygiene and complications",
    tag: "Keratitis (corneal infection or inflammation) can damage vision",
    meta: "Types · hygiene · serious and milder problems · when to remove lenses and seek care",
    keyPoints: [
      "Follow Hong Kong-registered labels and the instructions from the professional who fits your lenses. This page does not promote brands.",
      "Contact with water while wearing lenses, including water from taps, is an important risk factor for Acanthamoeba keratitis (AK).",
      "A red, painful eye with sensitivity to light: remove your lenses at once. If the pain continues after removal, do not delay—have a same-day assessment.",
      "“Not very red” does not rule out keratitis. A photograph cannot diagnose infection on this page.",
    ],
    blocks: [
      h("What they are"),
      p(
        "Contact lenses are medical devices that sit on the cornea (the clear front surface of the eye). Poor care or use can cause microbial keratitis (MK, an infection or inflammation of the cornea), scarring, a hole in the cornea, or the need for a corneal transplant. This page provides public education. It does not sell lenses, fit them, or rank brands.",
      ),
      h("Types (classes, not brand names)"),
      ul([
        "Soft lenses: daily, two-week or monthly disposables. Many are silicone hydrogel (SiHy), a material designed to let more oxygen reach the eye.",
        "Rigid gas-permeable (RGP) lenses: firm lenses that let oxygen through. They need an adjustment period.",
        "Orthokeratology (ortho-K): lenses worn at night to temporarily reduce myopia (short-sightedness) during the day. They do not shorten the eye’s axial length (its front-to-back length). Hygiene must be especially strict.",
        "Scleral lenses: larger lenses that rest on the sclera (the white outer coat of the eye). They need specialist fitting.",
        "Optical designs for myopia control: discussed only as a class. No product names are listed. Children need an adult to help with hygiene and follow-up.",
      ]),
      h("Microbial keratitis risk (approximate figures from several studies)"),
      p(
        "Incidence figures vary widely. They are study results, not your personal risk. A large Australian study (Stapleton et al., Ophthalmology 2008) reported about 1.9 cases per 10,000 wearers per year for daily-wear soft lenses. Overnight soft lenses were about 19.5 per 10,000 wearers per year, and overnight silicone hydrogel lenses about 25.4 per 10,000 wearers per year.",
      ),
      p(
        "A Hong Kong series (Lam et al., Eye 2002) reported about 3 per 10,000 wearers for daily wear and about 9 per 10,000 wearers for extended wear. In the Australian study, daily disposables had a similar overall rate to daily soft wear, with fewer severe infections reported. These figures are not a guarantee and do not compare brands.",
      ),
      p("Even lenses labelled for continuous wear can increase infection risk overnight."),
      h("Hygiene and wearing steps (education, not a personal prescription)"),
      ol([
        "Wash and dry your hands before handling lenses. Keep bottle tips and lenses away from your eyelids, surfaces and taps.",
        "Never rinse lenses or cases with tap water, distilled water or saliva. Water is linked to Acanthamoeba keratitis (AK).",
        "Throw away used solution. Do not leave old solution in the case and add fresh solution on top to save money. Replace the case about every three months and let it air-dry.",
        "Do not swim, bathe or use a hot tub while wearing lenses. Remove them before showering.",
        "Daily disposables are for single use. Do not wear them overnight unless a doctor has given written instructions and regular reviews.",
        "Put lenses in before make-up. Remove lenses before removing make-up.",
      ]),
      h("Water and Acanthamoeba: why even a drop matters", "water-acanthamoeba"),
      p(
        "Acanthamoeba is a microorganism found widely in environmental water, including tap-water systems. With a contact lens on, water can trap organisms between the lens and cornea and increase the risk of Acanthamoeba keratitis (AK).",
      ),
      p(
        "AK is uncommon, but it can be very painful, difficult to treat and threaten sight. See “Serious complications” below for typical features. This section gives care principles only. It does not rank which solution “kills Acanthamoeba best”, and it does not promise that switching to daily disposables will prevent AK.",
      ),
      {
        type: "table",
        rows: [
          ["Do not", "Do"],
          [
            "Rinse lenses or cases with tap, distilled or bottled water, or saliva",
            "Use only the disinfection or care system recommended by your fitter. Follow Hong Kong-registered labelling.",
          ],
          [
            "Handle lenses with wet hands that are not dried",
            "Wash your hands, then dry them thoroughly before touching lenses.",
          ],
          [
            "Shower, bathe, use a hot tub, or swim in pools, the sea or lakes while wearing lenses",
            "Remove lenses before contact with water. After swimming, do not treat a water-soaked lens as clean enough for the next day.",
          ],
          [
            "Leave old solution in the case and add fresh solution on top; leave the case where bathroom splashes reach it",
            "Use fresh solution each time. Rinse the case with solution, not water, and air-dry it. Keep care products away from bathroom spray.",
          ],
          [
            "Assume that chlorinated pools make swimming in lenses safe",
            "Chlorine does not make swimming in lenses safe.",
          ],
        ],
      },
      p(
        "If a lens or case may have touched water, follow your fitter’s instructions. This often means throwing away a daily disposable, or fully disinfecting a reusable lens and deciding whether to replace the case or lens. If the eye is red, painful or light-sensitive, remove the lens and get same-day eye care. Do not “wear one more night to see”.",
      ),
      h("Orthokeratology (OK or ortho-K): hygiene when wearing lenses overnight", "ok-hygiene"),
      p(
        "OK uses rigid gas-permeable lenses at night to temporarily reduce myopia (short-sightedness) during the day. Overnight wear is linked with a risk of corneal infection. Scarring after infection in children can affect visual development. This section is about hygiene and warning signs only. It does not compare effectiveness, the amount of myopia control, or products.",
      ),
      p(
        "The focusing change returns after lenses are stopped. OK does not shorten the eye’s axial length (its front-to-back length). Whether OK is used for myopia management is a prescribing and informed-consent decision. This section does not discuss or cite trials of how well OK works.",
      ),
      ol([
        "Before wearing: wash and dry your hands. Check for cracks, deposits or damage. Use the directed care system before inserting the lenses. After insertion, do not stay up for a long time reading or using screens before sleep; follow your fitter’s routine.",
        "Before sleep: check that the lens is comfortable. For sharp pain, a severe gritty feeling or unusual blur, do not force yourself to sleep. Remove the lens and contact your eye-care professional.",
        "Removing in the morning: wash and dry your hands. Use the recommended lubrication or gentle lens movement before removal; do not force a dry removal. Clean and disinfect the lens at once. Do not leave it on the sink “for later”.",
        "Cleaning: rub gently with your fingertip to remove deposits, even if a label says “no-rub”. Many care routines still emphasise mechanical cleaning; follow the written instructions. Throw away old solution, soak in fresh solution for the full recommended time, and use no tap water at any step.",
        "Case: empty it every day. Rinse with care solution, not water, and air-dry it face-down. Replace it if damaged and on the recommended schedule. Replacing it about every three months is common advice, but follow your fitter.",
        "Follow-up: keep reviews. For discomfort, redness, pain, light sensitivity or a sudden drop in vision, stop wearing the lenses and have a same-day eye assessment. Do not “wear one more night to reshape”.",
        "Parents: primary-school children often cannot judge contamination risk alone. Supervise until the routine is stable.",
      ]),
      ul([
        "Do not rinse a rigid lens under tap water, share lenses, or wear a lost-and-found lens without full disinfection.",
        "Do not read a temporary reduction in daytime blur as “the infection risk is gone”. Do not assume this site offers a guaranteed-safe treatment for myopia.",
      ]),
      h("Common myths (hygiene)"),
      {
        type: "table",
        rows: [
          ["Myth", "Closer to the evidence"],
          [
            "“Distilled or boiled-and-cooled water is clean enough”",
            "It is still not a contact-lens disinfection system. AK is linked to water exposure.",
          ],
          [
            "“Wring out a daily disposable after swimming and reuse it”",
            "Throw it away after contact with water.",
          ],
          [
            "“OK rigid lenses rarely get infected like soft lenses”",
            "Rigid lenses can still cause MK or AK. Overnight wear and hygiene still matter.",
          ],
          [
            "“Top up solution to save money”",
            "Empty used solution. Do not leave old solution and add fresh solution on top.",
          ],
          [
            "“A bit of redness will be fine after sleeping in them”",
            "Redness, pain, light sensitivity or a vision change means remove the lenses and seek care.",
          ],
          [
            "“Buy a steroid drop to clear the redness”",
            "Steroids can worsen infection.",
          ],
        ],
      },
      h("Serious complications"),
      {
        type: "table",
        rows: [
          [
            "Microbial keratitis (MK, infection or inflammation of the cornea)",
            "Redness, pain, light sensitivity, reduced vision or a white spot on the cornea",
            "Pseudomonas and other germs; can permanently damage vision",
          ],
          [
            "Acanthamoeba keratitis (AK)",
            "Pain may be much worse than the visible signs; light sensitivity",
            "Linked to water and hygiene; needs specialist care. No brand names are listed here.",
          ],
          [
            "Contact-lens peripheral ulcer (CLPU, an ulcer near the edge of the cornea)",
            "A white spot near the edge and a gritty feeling",
            "It must still be distinguished from infection. Do not start steroid drops yourself.",
          ],
        ],
      },
      h("Milder or chronic problems"),
      ul([
        "Contact lens acute red eye (CLARE): a red, painful eye after overnight wear, often linked to toxins or lack of oxygen. Infection must still be excluded.",
        "Giant papillary conjunctivitis (GPC): small bumps on the inner upper eyelid, mucus, and the lens shifting. A break or daily disposables may be needed.",
        "Corneal new vessels (CNV): long-term lack of oxygen or a tight fit. Over time, this can affect the clarity of the cornea.",
        "Epithelial defects related to the eyelid margins (SEAL), worse dry eye, and long-term loss of endothelial cells (the cell layer at the back of the cornea): related to wearing time and fit.",
        "The focusing change after orthokeratology returns when lenses are stopped. This is expected. It does not mean OK permanently shortens the eye.",
      ]),
      h("When to remove the lens; A&E versus same-day care"),
      ul([
        "Redness, pain, light sensitivity or a change in vision: take the lens out now. Do not “try it a bit longer”.",
        "A sudden drop in vision or sudden blindness, or severe pain with vomiting: go to A&E now. Call 999 if you cannot get there. See the urgent-care page.",
        "A red, painful, light-sensitive eye related to contact lenses, without sudden blindness: have a same-day eye assessment. Do not delay if pain continues after removal.",
        "Do not start antibiotic or steroid drops yourself.",
      ]),
      w(
        "This page cannot judge infection from a photograph. “Not very red” does not rule out keratitis. Care products must follow Hong Kong registration; no brands are promoted. This page does not claim to cure keratitis, and following every step does not promise zero infection.",
      ),
    ],
  },
  "t-steroid": {
    title: "Steroid eye drops",
    tag: "Not for long-term self-use",
    meta: "Eye pressure · cataract · spread of infection",
    keyPoints: [
      "Steroid eye drops are prescription medicines for inflammation (swelling or irritation) diagnosed by a doctor.",
      "Using them for a long time without supervision can raise eye pressure, speed up cataract (clouding of the lens), and hide signs of infection.",
      "Do not reuse or share leftover “white-of-eye” drops.",
      "If redness and pain worsen, vision drops, or infection is suspected during treatment: stop using them and seek medical care.",
    ],
    blocks: [
      h("What they are"),
      p(
        "Steroid eye drops (also called corticosteroid drops) are prescription medicines. A doctor prescribes them for inflammation that has been diagnosed. Using them for a long time without supervision can raise intraocular pressure (IOP, the pressure inside the eye), speed up cataract, and hide signs of infection. This includes herpes simplex keratitis (a corneal infection caused by the herpes virus). The infection can worsen while its signs become less obvious.",
      ),
      h("Common misunderstandings"),
      ul([
        "A red eye does not always mean inflammation that needs steroid drops.",
        "Drops described as “white-of-eye” drops may still be prescription medicines in Hong Kong. They are not lubricants (drops that only relieve dryness).",
        "The dose may need to be reduced gradually (tapered) according to the doctor’s instructions. Do not stop suddenly or continue indefinitely without review.",
      ]),
      h("What a doctor may discuss"),
      ul([
        "Before prescribing, the doctor checks for infection. Eye pressure is monitored during treatment.",
        "If a shorter course, or a medicine that does not penetrate as deeply into tissue, is enough, a long-lasting, stronger preparation is not needed.",
        "Leaving leftover steroid drops for family members is unsafe.",
        "When longer control of inflammation on the eye surface is needed, a doctor may discuss steroid-sparing medicines (medicines that reduce the need for long-term steroid treatment), such as cyclosporine or tacrolimus (generic medicine names). See the dedicated steroid-sparing medicines page.",
      ]),
    ],
  },
  "t-ted": {
    title: "Thyroid eye disease",
    tag: "The eye socket and hormone conditions",
    meta: "Bulging eyes · double vision · optic nerve compression",
    keyPoints: [
      "Thyroid eye disease can cause bulging eyes and double vision. In a small number of cases, it can press on the optic nerve and threaten sight.",
      "Suspected optic nerve compression (a drop in vision, poor colour vision, unequal pupils, or missing parts of the visual field): go to A&E now. Call 999 if you cannot get there.",
      "If your eyelids cannot close and the cornea (the clear front surface of the eye) looks white, with severe pain, do not wait for a routine clinic.",
      "After emergency care, specialists decide whether steroids or decompression are appropriate. Do not choose treatment yourself.",
    ],
    blocks: [
      h("What it is"),
      p(
        "Thyroid eye disease (thyroid-associated orbitopathy) is an autoimmune condition affecting tissues around the eye. The eye socket is called the orbit. This page is for education, not self-diagnosis or a personal prescription.",
      ),
      p(
        "TRAb (thyroid receptor antibodies) act mainly on TSH receptors on fibroblasts (support cells) in the orbit. There is also cross-talk with IGF-1 receptors. This can expand glycosaminoglycans (large sugar molecules that hold water), fat and the extraocular muscles (the muscles that move the eye). The mechanism is still being studied. It is not always one antibody directly activating both receptors together.",
      ),
      p(
        "This can cause proptosis (bulging eyes), limited eye movement, diplopia (double vision), and, when severe, pressure at the back of the eye socket. Endocrinology (hormone disorders) and ophthalmology (eye disease) share care.",
      ),
      p(
        "Most cases are linked with Graves hyperthyroidism (an overactive thyroid). Some are linked with Hashimoto thyroiditis (inflammation of the thyroid). Some people have thyroid function tests that look normal but still have eye signs (euthyroid TED). Controlling thyroid status is necessary, but it is not enough on its own. Orbital activity can continue after thyroid treatment.",
      ),
      h("Common symptoms"),
      ul([
        "Redness, tearing, photophobia (sensitivity to light), incomplete eyelid closure, or eyelids that are pulled back",
        "Double vision or noticeable bulging eyes; the eyelids may look puffier in the morning",
        "Restricted eye movement and an exposed, dry surface of the eye",
      ]),
      h("Active and inactive disease (education, not a home scorecard)"),
      p(
        "Specialists judge whether inflammation is still active. Active disease may lead to a discussion of immunosuppression (medicines that calm the immune system). When inflammation is largely quiet, staged rehabilitative surgery is more often considered.",
      ),
      p(
        "Clinical activity scores (for example, CAS) are used by clinic teams. This page is not a home score or a self-diagnosis checklist from a European expert group.",
      ),
      h("What a specialist may discuss (treatment classes, not your prescription)"),
      ol([
        "Supportive care: lubrication and protection of the eye surface, and head elevation. Stopping smoking, including avoiding second-hand smoke, is among the most important things you can change. For some double vision, a specialist or orthoptist may prescribe prism (a lens or film that shifts the image) to ease double vision when looking straight ahead. Do not use prism stickers on your own, and do not treat them as a substitute for an examination.",
        "Mild disease that has recently become active: a doctor may discuss selenium (a nutrient) according to local nutrition and test results. European evidence is stronger in areas where selenium deficiency is common. Whether it is suitable in Hong Kong, and for how long, is always a specialist decision. This page has no public dose table. It does not mean that moderate to severe disease should be treated with selenium on your own.",
        "Moderate to severe active disease: intravenous corticosteroids (steroid medicines given into a vein) and steroid-sparing agents (for example, the mycophenolate class), arranged and monitored by specialists.",
        "Where registered and appropriate, specialists may discuss medicines that target IGF-1R (a receptor involved in thyroid eye disease) or the IL-6 receptor inhibitor class. Hearing, high blood sugar and infection risks are explained by the specialist team. No product names or trial scoreboards are listed here.",
      ]),
      w(
        "Suspected optic nerve compression (DON, dysthyroid optic neuropathy): a drop in vision, poor colour vision, unequal pupils in response to light, loss of parts of the visual field, or swelling of the optic disc. Whether these signs start suddenly or gradually, treat them as threatened sight and go to A&E now. Call 999 if you cannot get there. Do not wait at home for thyroid tablets to “settle”. Incomplete eyelid closure with a white cornea and severe pain also must not wait for a routine clinic. After A&E, specialists decide between steroids and decompression; this is not a choice to make at home.",
      ),
      h("The usual order of rehabilitative surgery when disease is inactive"),
      p(
        "When inflammation is largely quiet and surgery is still needed, education usually follows a strict order: orbital decompression → strabismus (squint) surgery → eyelid surgery. Each step can change the next one. See the strabismus-surgery page. Whether and when to operate is decided in person.",
      ),
      ul([
        "Stopping smoking throughout care",
        "No biologic product names on this page",
        "Endocrine and eye specialists coordinate care. This page provides general education only",
      ]),
    ],
  },
  "t-roles": {
    title: "Eye specialists, optometrists and dispensing opticians",
    tag: "Who does what",
    meta: "Different roles and responsibilities",
    keyPoints: [
      "Ophthalmologists (eye specialists), optometrists and dispensing opticians have different roles. This page is education, not a ranking of providers.",
      "Eye pain, a sudden drop in vision, flashes, a curtain, double vision, injury or a chemical splash need an emergency or specialist eye assessment. Go to A&E now if symptoms are severe or sudden. Call 999 if you cannot get there.",
      "Childhood squint (strabismus), lazy eye (amblyopia), or an abnormal screening result that needs cycloplegic refraction (an eye test with drops that relax focusing): see an ophthalmologist.",
      "Changing spectacles regularly is not the same as having a dilated fundus (back-of-eye) examination.",
    ],
    blocks: [
      h("What each role does"),
      p(
        "Eye symptoms should be assessed by a suitably qualified, registered healthcare professional. In Hong Kong, an ophthalmologist is a doctor registered with the Medical Council and listed on the specialist register in ophthalmology. They diagnose eye disease, prescribe treatment, and carry out laser treatment and surgery.",
      ),
      p(
        "Optometrists are registered under the Supplementary Medical Professions Ordinance. They mainly test vision, fit spectacles or contact lenses, and carry out screening within their professional scope. If they find eye disease, it needs assessment by a doctor.",
      ),
      p(
        "Dispensing opticians make spectacles to a prescription. They do not diagnose eye disease. In Hong Kong, only people on the specialist register may use the title “ophthalmology specialist doctor”.",
      ),
      p(
        "This page cannot diagnose a physical eye disease or replace an in-person ophthalmologist visit when one is needed.",
      ),
      h("When to see an ophthalmologist"),
      ul([
        "Eye pain, a sudden drop in vision, flashes, a curtain in your vision, double vision, injury or a chemical splash",
        "Diabetes, glaucoma, macular disease (disease of the central retina), or assessment before cataract surgery",
        "Childhood squint, lazy eye, or an abnormal screening result that needs cycloplegic refraction",
      ]),
      h("Where to seek care"),
      ul([
        "Changing spectacles regularly does not mean you have had a dilated fundus examination.",
        "The three roles can work together, but they cannot replace each other’s surgical or prescribing responsibilities.",
        "This page compares roles, not individual providers.",
      ]),
    ],
  },
  "t-dilate": {
    title: "After your pupil is dilated",
    tag: "The day of the examination",
    meta: "Light sensitivity for about four to six hours · blurred near vision",
    keyPoints: [
      "Dilation widens the pupil (the dark centre of the eye) and temporarily reduces focusing so the doctor can examine the fundus (the back of the eye). Children often need stronger cycloplegic drops (drops that relax the focusing muscles) for an eye test.",
      "You may be sensitive to light and find reading or your phone difficult for a while. Children’s stronger drops can last longer. Arrange a lift in advance; do not drive yourself.",
      "Tell the staff if you know you have narrow angles (a narrow space in front of the iris). In rare cases, eye pressure rises suddenly. Eye pain, foggy vision, headache or vomiting with this means go to A&E now. Call 999 if you cannot get there.",
      "Do not refuse a needed dilation just to rush to a meeting. Disease at the back of the eye can be missed.",
    ],
    blocks: [
      h("What dilation is"),
      p(
        "Dilating drops enlarge the pupil and temporarily reduce focusing. This lets the doctor see the edge of the lens, the vitreous (the gel inside the eye) and the retina (the light-sensitive layer at the back of the eye). Children often need stronger cycloplegic drops, which can last longer. This is for the examination; it is not a treatment.",
      ),
      h("On the day"),
      ul([
        "Sensitivity to light: wear sunglasses and avoid strong light.",
        "Reading and using a phone may be difficult for a while.",
        "Do not drive yourself. Arrange a lift or use public transport in advance.",
        "A sudden rise in eye pressure is very rare, especially with a shallow front chamber of the eye (a narrow angle). Eye pain, foggy vision, headache or vomiting: go to A&E now. Call 999 if you cannot get there.",
      ]),
      h("What a doctor may discuss"),
      p(
        "If you have a narrow angle, a doctor may first assess whether dilation is safe, or use another method. Do not refuse necessary dilation just to rush to a meeting; disease at the back of the eye can be missed.",
      ),
    ],
  },
  "t-pterygium": {
    title: "Pterygium",
    tag: "Ultraviolet light (UV)",
    meta: "Everyday sun protection, not a product pitch",
    keyPoints: [
      "Pterygium is linked to long-term UV (ultraviolet) exposure and wind or dust. It can cause a gritty feeling, astigmatism (distorted vision), or cover the visual axis (the line used for looking straight ahead).",
      "Everyday sun protection is the focus of this education page, not a product pitch.",
      "Whether surgery is needed depends on your symptoms and examination.",
      "This page cannot replace an in-person visit with a registered doctor.",
    ],
    blocks: [
      h("What it is"),
      p(
        "Pterygium is a growth of fibrovascular tissue (tissue containing small blood vessels) from the conjunctiva (the clear tissue covering the white of the eye) towards the cornea (the clear front surface of the eye). It is more common on the nasal side (towards the nose). Long-term UV exposure, wind and dust are linked with it. It can cause a gritty feeling, astigmatism, or cover the visual axis.",
      ),
      h("Common symptoms"),
      ul([
        "A white or pink triangular growth at the inner corner of the eye.",
        "Redness, dryness, and occasional inflammation (swelling or irritation).",
      ]),
      h("What a doctor may discuss"),
      ul([
        "Lubricants (drops or gels that relieve dryness) can reduce irritation.",
        "A hat and sunglasses help reduce UV exposure as everyday habits. This page does not recommend brands.",
        "If the growth reaches the visual axis, causes noticeable astigmatism, or leads to repeated inflammation, a doctor may discuss removal. Recurrence is possible. The type of operation depends on the examination.",
      ]),
    ],
  },
  "t-lube": {
    title: "Lubricating eye drops and eye-surface lubricants",
    tag: "Eases symptoms; does not cure dry eye",
    meta: "The three layers of tears · ingredient groups · preservatives · when to see a doctor",
    keyPoints: [
      "Lubricating drops are grouped by their ingredients. This page does not recommend brands or compare prices.",
      "Lubricants can ease dryness. They cannot replace prescription medicines or treat cataract, glaucoma or infection.",
      "A sudden drop in vision or sudden blindness, or severe eye pain with headache and vomiting: go to A&E now. Call 999 if you cannot get there.",
      "If severe pain, sensitivity to light or a drop in vision continues after several weeks of use, get an examination to rule out inflammation or infection.",
    ],
    blocks: [
      h("What they are"),
      p(
        "Lubricating eye drops (often called artificial tears), gels and ointments can ease dryness, a gritty feeling and vision that comes and goes blurry. They support the tear film (the thin layer of tears on the eye). They do not cure meibomian gland dysfunction (oil glands in the eyelids not working properly) or Sjögren syndrome (an autoimmune condition that can cause dry eyes and mouth). This page is general education, not a medicine advertisement. See the dry-eye overview and “Dry-eye types and a step-by-step overview”. Product names are not listed.",
      ),
      h("The three layers of the tear film"),
      {
        type: "table",
        rows: [
          ["Layer", "Main job", "When the layer is not enough"],
          [
            "Oil layer (outermost)",
            "Slows tears from drying up; mostly made by meibomian glands (oil glands in the eyelids)",
            "Dry eye caused by rapid evaporation, often with MGD (meibomian gland dysfunction); wind and air-conditioning can make it worse",
          ],
          [
            "Water layer (middle)",
            "Keeps the eye wet, supplies oxygen and washes away small particles",
            "Dry eye caused by too little water; medicines or autoimmune disease may contribute",
          ],
          [
            "Mucin layer (next to the cornea)",
            "Helps tears spread evenly over the eye",
            "Tears may not spread well, so the tear film breaks up early",
          ],
        ],
      },
      p(
        "Many people have more than one pattern. Evaporative dry eye often goes with MGD. Too little watery tear is less common but can be severe. A doctor chooses a lubricant according to the type and the eye-surface findings. A higher price does not mean a better choice.",
      ),
      h("Forms"),
      {
        type: "table",
        rows: [
          ["Form", "When it is often used", "What to expect"],
          [
            "Watery drops",
            "During the day, for mild to moderate dryness, or when wearing spectacles",
            "They leave the eye quickly, so you may need them often. Vision may blur briefly just after a drop",
          ],
          [
            "Thicker drops or gel",
            "For moderate to severe dryness, wind or air-conditioning",
            "They last longer. Blurred vision may also last a little longer",
          ],
          [
            "Night ointment or thick gel",
            "For sticky eyelids in the morning or eyelids that do not close fully during sleep",
            "Vision may be blurred. This is usually for bedtime only unless a doctor advises otherwise",
          ],
        ],
      },
      h("Ingredient groups (not a shopping list)"),
      ul([
        "Water-based or longer-lasting: sodium hyaluronate (HA), carmellose, hypromellose, polyvinyl alcohol, polyethylene glycol or propylene glycol, hydroxypropyl guar and similar ingredients",
        "Lipid supplements: lipid or emulsion (oil-and-water) formulas, often considered when MGD leaves the oil layer thin",
        "Ointment bases: liquid paraffin or petrolatum-type preparations for night-time protection",
        "By situation: evaporative dry eye / MGD may need lipid support plus warm eyelid care; aqueous-deficient dry eye often needs frequent preservative-free watery drops. A doctor should assess the eye; do not choose or use a lubricant yourself online",
      ]),
      h("Preservatives (including benzalkonium chloride, or BAK)"),
      p(
        "Bottles containing BAK and holding several doses are often tolerated when dryness is mild and drops are used only occasionally. If you need drops often for a long time, already have eye-surface disease, have had eye surgery, or use other drops at the same time, ask a doctor or pharmacist whether a preservative-free preparation is better. A so-called “vanishing” preservative is not the same as no preservative. The choice depends on an examination, not on changing products yourself based on how many drops you use each day. Do not keep an opened single-dose container overnight.",
      ),
      h("How often (education, not your prescription)"),
      ul([
        "Lubricants ease dryness; they do not cure it. How often you use them, and whether you need preservative-free ones, depends on the eye surface and the advice of a doctor or pharmacist",
        "Night ointment is usually for bedtime only. Do not use thick ointment before driving during the day",
        "Leave a gap between two medicines and use thin ones before thick ones. Follow the label and the doctor’s demonstration (see the drops tool)",
        "Contact lenses: use only lubricants allowed for that lens type. Sleeping in contact lenses is a separate risk; see the contact-lens page",
      ]),
      h("What you can expect"),
      ul([
        "Some people have less dryness, grittiness or blurred vision after blinking. However, the evidence is not strong, not everyone improves, and this is not a cure. Tear break-up time (how quickly the tear film breaks) does not necessarily increase, and lubricants do not heal the meibomian glands.",
        "Aqueous deficiency (including Sjögren syndrome) often needs very frequent preservative-free drops. If drops are not enough, a doctor may discuss tear-duct plugs or prescription anti-inflammatory medicines",
        "Evaporative dry eye / MGD: lubricants can help. Warm compresses and cleaning the eyelid margins matter too",
        "Severe pain, sensitivity to light or a drop in vision after several weeks of drops is not ordinary dry eye. Get an examination to rule out inflammation, infection or nerve-related eye-surface pain",
      ]),
      w(
        "Sudden vision drop or sudden blindness: go to A&E now. Severe eye pain with headache and vomiting: go to A&E now. Call 999 if you cannot get there. Lubricants are not a treatment for cataract, glaucoma or infection. No brands, no price comparison. Do not touch the tip to the eye; discard if expired or discoloured.",
      ),
    ],
  },
  "t-rvo": {
    title: "Retinal vein or artery blockage",
    tag: "Sudden change in vision",
    meta: "Vein blockage · artery blockage · when to get urgent help",
    keyPoints: [
      "A blocked vein or artery in the retina (the light-sensitive layer at the back of the eye) can cause a sudden change in vision. Blood pressure, blood sugar and blood fats also need attention.",
      "A sudden black patch or severe loss of vision: go to A&E now. Call 999 if you cannot get there.",
      "If you are aged 50 or over and have temple pain, pain when chewing, shoulder-girdle pain, or a curtain-like drop in vision, giant-cell arteritis must be ruled out immediately.",
      "For a vein blockage without these warning signs, a dilated eye examination and OCT (a scan of the retina) should be arranged as soon as possible, ideally the same day. Severe pain or a sudden drop in vision after an injection means A&E.",
    ],
    blocks: [
      p(
        "Arteries bring blood to the retina, and veins carry it away. A blockage is a blood-vessel event. It can be linked with blood pressure, diabetes, blood fats, an abnormal heart rhythm, glaucoma and, for an artery blockage, the carotid arteries (in the neck) and giant-cell arteritis (inflammation of a temple artery). This page does not promote any injection. If a doctor arranges an intravitreal anti-VEGF injection (a medicine injected into the gel inside the eye to block a growth signal), see “The day of an intravitreal anti-VEGF injection” for what happens on the day.",
      ),
      h("Vein blockages"),
      {
        type: "table",
        rows: [
          ["Type", "What you may notice", "What a doctor may discuss"],
          [
            "Branch vein blockage",
            "A patch or half of the visual field may be blurred; bleeding follows one vessel",
            "Anti-VEGF medicines may be discussed for swelling of the macula (the central retina). Laser may be used if new vessels grow",
          ],
          [
            "Central vein blockage",
            "More widespread bleeding and a clearer drop in vision",
            "Macular swelling is treated similarly. New-vessel glaucoma must be watched for over weeks to months. “100-day glaucoma” is only a memory aid, not a fixed timetable",
          ],
        ],
      },
      p(
        "These blockages can be linked with high blood pressure, diabetes, blood fats, glaucoma, blood that is unusually thick or inflamed, and other general conditions. General and eye doctors may coordinate checks. Whether treatment or laser is needed, and how far apart injections are, depends on OCT and the eye examination. This page does not promise that vision will return to what it was before the blockage.",
      ),
      h("Artery blockages — more urgent"),
      p(
        "A central artery blockage usually causes a sudden, often painless, severe loss of vision. The pupil may respond poorly to light, and the back of the eye may show a “cherry-red spot”. A branch artery blockage can cause a fixed missing patch in the visual field. The retina is very sensitive to a lack of oxygen.",
      ),
      w(
        "Sudden black-out or severe painless loss of vision: go to A&E now. If you cannot get there: call 999. If you are aged 50 or over and also have temple pain, pain when chewing, shoulder-girdle pain, or a curtain-like drop in vision, giant-cell arteritis must be ruled out immediately. Do not wait for the next routine clinic. See the giant-cell arteritis page.",
      ),
      ul([
        "The emergency team may assess other stroke symptoms and coordinate general medical care",
        "Afterwards, the carotid arteries, heart rhythm (including atrial fibrillation), blood pressure and blood sugar may need checks",
        "No clinic drop can “open” a newly blocked retinal artery. Do not massage the eye or take unofficial clot-dissolving medicines",
      ]),
      h("When to see an eye specialist the same day (vein blockage without red flags)"),
      p(
        "If vision slowly becomes blurred over several days, or a patch of the visual field is missing, but there is no severe pain or vomiting, arrange a dilated eye examination and OCT as soon as possible, ideally the same day. New flashes or a curtain still need the retinal-detachment pathway. Severe pain or a sudden drop in vision after an injection must be checked for endophthalmitis (infection or severe inflammation inside the eye); go to A&E now.",
      ),
      w(
        "You cannot tell from this description whether it is an artery or vein blockage, or whether vision will recover. Treat sudden blindness as an emergency.",
      ),
    ],
  },
  "t-lasik": {
    title: "Laser refractive surgery: LASIK and SMILE",
    tag: "Optional surgery",
    meta: "Excimer and femtosecond lasers · does not treat the back of the eye",
    keyPoints: [
      "Laser refractive surgery reshapes the cornea (the clear front surface of the eye) to reduce the need for spectacles. It does not shorten the eye or remove the back-of-eye risks of high myopia (short-sightedness).",
      "Suitability depends on corneal thickness, topography (a map of the corneal surface), the eye surface and a dilated examination. No brands are listed.",
      "A sudden drop in vision or sudden blindness: go to A&E now. Call 999 if you cannot get there.",
      "A red, painful eye with sensitivity to light, without sudden blindness or severe pain with vomiting, needs same-day eye assessment. People with high myopia still need regular dilated eye examinations after surgery.",
    ],
    blocks: [
      p(
        "Laser changes the shape of the cornea so that light focuses on the retina (the light-sensitive layer at the back of the eye). It can reduce dependence on spectacles or contact lenses. It does not shorten the eye or remove the risks of high myopia, such as retinal detachment, macular disease or glaucoma. Common procedures discussed in Hong Kong include LASIK, SMILE and surface ablation (PRK-type treatment). No platform or brand names are listed. A specialist decides suitability after checking corneal thickness, topography, the ocular surface and a dilated fundus (back-of-eye) examination.",
      ),
      h("LASIK"),
      ol([
        "Make a corneal flap (a thin hinged layer). Femtosecond laser is usually used; a mechanical blade is sometimes used",
        "Lift the flap and use an excimer laser to reshape the stroma (the main layer of the cornea)",
        "Put the flap back, usually without stitches",
      ]),
      h("SMILE"),
      ol([
        "A femtosecond laser cuts a small lens-shaped piece called a lenticule inside the stroma",
        "It is removed through a small incision, without lifting a large flap",
        "If enhancement is needed, the method often differs from lifting a LASIK flap; the examination decides",
      ]),
      h("When surface ablation (PRK-type treatment) may be discussed"),
      p(
        "No flap is made. The surface epithelium (the outer cell layer) is removed before the surface is reshaped. Recovery is often slower and there may be pain for several days. A doctor may prefer this approach for some occupations or when the cornea is thin. Vision may be hazy afterwards, and medicines should be used as instructed.",
      ),
      h("Common benefits and limits"),
      {
        type: "table",
        rows: [
          ["", "LASIK", "SMILE"],
          ["Incision / flap", "A corneal flap", "Small incision; no large flap"],
          [
            "Recovery (general)",
            "Distance vision often improves gradually over the first few days, but this varies and is not a guaranteed timetable",
            "Also varies; this table is not a clinic success rate",
          ],
          [
            "Enhancement",
            "The literature more often describes lifting the flap and reshaping again",
            "The method differs; surface ablation may sometimes be used",
          ],
          [
            "Shared limits",
            "Dry eye, night glare, under- or over-correction, or regression; thin corneas and keratoconus (a cone-shaped cornea) may make surgery unsuitable",
            "The same limits",
          ],
        ],
      },
      h("Risks reported in the literature (education, not a clinic’s success rate)"),
      ul([
        "Dry eye: common for months after surgery, and often improves as nerves recover. Severe dry eye already present usually makes surgery unsuitable at first",
        "Night glare, halos (rings of light) and starbursts: more noticeable with large pupils or a high prescription; some improve",
        "Under- or over-correction, remaining astigmatism (distorted focus), or regression over the years: spectacles or a limited further operation may be needed",
        "Flap-related problems (LASIK): slip, wrinkles or epithelial ingrowth (surface cells growing under the flap); be careful after a blow to the eye",
        "Diffuse lamellar keratitis (inflammation between corneal layers) or infection: uncommon but needs prompt treatment",
        "Corneal ectasia (a cornea that becomes cone-shaped, also called iatrogenic keratoconus): rare; screening with topography before surgery helps reduce this risk",
        "SMILE: incomplete removal of the lenticule, a torn incision, or loss of suction during the procedure, which may require a later date or a different operation",
      ]),
      h("Presbyopia and laser"),
      p(
        "Laser cannot restore the eye’s ability to focus up close. After about 40, a doctor may discuss monovision (one eye set for distance and the other for near) or a multifocal corneal design. Depth perception, night driving and adaptation vary from person to person. Presbyopia (age-related difficulty focusing up close) can still worsen with age.",
      ),
      w(
        "Sudden vision drop or sudden blindness: go to A&E now. Call 999 if you cannot get there. A red, painful eye with sensitivity to light, without sudden blindness or severe pain and vomiting: get an eye assessment as soon as possible, ideally the same day. Do not treat this as ordinary dry eye or use drops you choose yourself. No instrument brands are compared, and there is no promise of “never needing glasses again”. People with high myopia still need regular dilated fundus follow-up.",
      ),
    ],
  },
  "t-uveitis": {
    title: "Uveitis (inflammation inside the eye)",
    tag: "Inflammation of the uvea",
    meta: "SUN anatomical groups · infectious and non-infectious causes · specialist treatment",
    keyPoints: [
      "Uveitis is grouped by where it occurs and whether infection or a non-infectious cause is likely. Infection must be ruled out before immunosuppressive medicines (medicines that calm the immune system) are used.",
      "Do not use leftover steroid drops or put medicines meant for skin or rheumatology (joint and muscle disease) in your eyes.",
      "A sudden drop in vision, a curtain, severe pain with headache or vomiting, or suspected endophthalmitis (infection or severe inflammation inside the eye) after surgery or an injection: go to A&E now. Call 999 if you cannot get there.",
      "Other new red, painful eyes with sensitivity to light need a specialist dilated examination as soon as possible, ideally the same day.",
    ],
    blocks: [
      h("What it is"),
      p(
        "The uvea (the middle layer of the eye) includes the iris (the coloured part), ciliary body (which makes fluid and helps focus) and choroid (the blood-vessel layer under the retina). Uveitis is inflammation of these tissues. It may also affect the vitreous (the gel inside the eye), retina or optic nerve. The SUN anatomical groups help doctors communicate. Only an ophthalmologist can diagnose the cause after an examination. This page is education, not a do-it-yourself test panel or prescription.",
      ),
      h("Anatomical groups (SUN)"),
      {
        type: "table",
        rows: [
          ["Group", "Main site", "Education guide / possible links"],
          [
            "Anterior (front)",
            "Anterior chamber (the space between the cornea and iris)",
            "Most common, about 75% of uveitis",
          ],
          [
            "Intermediate (middle)",
            "Mainly the vitreous",
            "Often idiopathic (no known cause); some links with multiple sclerosis",
          ],
          [
            "Posterior (back)",
            "Retina / choroid",
            "Infectious causes are more common than in front disease (for example toxoplasma, CMV, tuberculosis or syphilis; the doctor must investigate)",
          ],
          [
            "Panuveitis",
            "Both front and back are clearly affected",
            "May be linked with Behçet disease, VKH (Vogt–Koyanagi–Harada disease), sarcoidosis and similar conditions",
          ],
        ],
      },
      p(
        "In acute anterior uveitis, Western teaching often links about half of cases with HLA-B27 (a genetic marker). The actual share depends on ethnicity and the types of patients seen in a clinic. Not every case is HLA-B27. A positive result does not mean you must have a spondyloarthropathy (a group of inflammatory joint and spine conditions). Whether to test is the doctor’s decision. These are study or teaching figures, not your personal risk.",
      ),
      p(
        "The course may be acute (sudden), recurrent (comes back) or chronic (long-lasting). The same person may have different groups at different times.",
      ),
      h("Symptoms"),
      ul([
        "Sensitivity to light, eye pain, redness and blurred vision",
        "More floaters (spots or threads in your vision); posterior disease may cause less redness or pain, with more blur or floaters",
      ]),
      h("Signs a doctor may see (not a home mirror checklist)"),
      ul([
        "Keratic precipitates (tiny deposits on the back of the cornea) and anterior-chamber flare or cells (signs of inflammation in the front of the eye)",
        "Posterior synechiae (the iris sticking to the lens); an irregular pupil or a pupil that reacts poorly to light",
        "Snowballs or snowbank (inflammatory clusters in the vitreous or at its edge); choroidal or retinal lesions (areas of disease)",
      ]),
      h("Tests a doctor may arrange (not a do-it-yourself test package)"),
      p(
        "Blood tests, chest imaging or taps are chosen after taking your history and examining your eyes. Education examples include CBC (full blood count), ESR/CRP (inflammation blood tests), HLA-B27, ACE with chest imaging, and syphilis serology (blood tests such as TPPA/RPR). Do not assume it is “autoimmune” before infection has been considered.",
      ),
      h("Treatment steps a specialist may discuss (medicine classes, not your prescription)"),
      ol([
        "Anterior uveitis: after infection is excluded, steroid drops plus a cycloplegic medicine (which relaxes the focusing muscles and reduces pain) are often first-line",
        "Periocular (around the eye) or intravitreal (inside the gel in the eye) steroids in selected cases; eye pressure and cataract risks must be weighed",
        "Systemic steroids (taken by mouth or given into a vein) for more severe, both-eye or posterior disease, with monitoring",
        "Steroid-sparing immunosuppressants as classes (for example methotrexate, mycophenolate, azathioprine or cyclosporine), with specialist monitoring",
        "Biologics as classes (for example anti-TNF medicines); no product names are listed",
      ]),
      w(
        "Using steroids or immunosuppression before an untreated infection has been excluded can make infection worse. Do not use leftover “whitening” drops yourself, or put skin or rheumatology medicines in your eyes.",
      ),
      h("Complications"),
      ul([
        "Band keratopathy (calcium deposits on the cornea), cataract or secondary glaucoma",
        "Cystoid macular oedema (swelling in the central retina), vasculitis (inflammation of blood vessels) or retinal detachment",
        "Long-term, poorly controlled disease can, in severe cases, lead to phthisis (a shrunken, damaged eye)",
      ]),
      h("When urgent or same-day specialist care is needed"),
      ul([
        "Sudden vision drop, sudden blindness, a curtain, or severe pain with headache and vomiting: go to A&E now. Call 999 if you cannot get there. After surgery, a penetrating injury or an intravitreal injection, a new red painful eye, a sharp vision drop or hypopyon (pus in the front of the eye) means suspected endophthalmitis; go to A&E now. Sudden blur or eye pain while taking immunosuppressants: go to A&E promptly or get urgent eye care that can dilate the pupil. Other new red, painful, light-sensitive eyes without these warning signs: same-day ophthalmic specialist dilated examination if possible",
        "If floaters clearly increase without a curtain or sudden blindness: same-day dilated fundus examination if possible",
      ]),
    ],
  },
  "t-gldrops": {
    title: "Glaucoma eye drops",
    tag: "Medicines that lower eye pressure",
    meta: "Five medicine groups · taking them regularly · how to put drops · no brand names",
    keyPoints: [
      "Glaucoma drops are grouped by how they work. This page does not list brand names. Taking them regularly matters.",
      "Do not change the dose, stop, or share leftover bottles yourself.",
      "Severe eye pain with headache or vomiting, seeing rainbows, or a sudden drop in vision: go to A&E now. Acute angle closure (a sudden blockage of the eye’s drainage angle) must be ruled out. Call 999 if you cannot get there.",
      "How to put drops is on the drops page. Monitoring the target intraocular pressure (IOP, the pressure inside the eye) is on the glaucoma-monitoring page.",
    ],
    blocks: [
      h("What they are"),
      p(
        "Most long-term care for open-angle glaucoma and ocular hypertension (high eye pressure) aims to lower eye pressure and slow damage to the optic nerve. Aqueous humour (the clear fluid in the front of the eye) is made by the ciliary body and leaves through the trabecular meshwork (a filter-like drainage tissue) and the uveoscleral pathway. Pressure-lowering drops are prescription medicines chosen by an ophthalmologist. This page explains medicine classes only, with no product names. See also the glaucoma-monitoring hub (target IOP, OCT and visual field reports) and the glaucoma overview.",
      ),
      h("Five topical classes (how they work and education points)"),
      {
        type: "table",
        rows: [
          ["Class", "Main way it works", "Education points"],
          [
            "Prostaglandin analogues (PGA)",
            "Increase drainage through the uveoscleral pathway",
            "Literature often reports a clinically meaningful pressure drop with a single medicine; usually used once at night. Lashes and iris or skin around the eye may darken. Use caution in active uveitis or CME (cystoid macular oedema)",
          ],
          [
            "Beta-blockers",
            "Reduce aqueous humour production",
            "Discuss asthma, COPD (chronic obstructive pulmonary disease) and some heart-rhythm problems. Medicine absorbed into the body can affect heart rate",
          ],
          [
            "Carbonic-anhydrase inhibitors (topical CAI)",
            "Reduce aqueous humour production",
            "Tell the doctor about a sulphonamide allergy. Stinging or a change in taste is possible",
          ],
          [
            "Alpha-2 agonists (for example the brimonidine class)",
            "Reduce production and help drainage",
            "Avoid or use extreme caution in infants because of central nervous system depression (suppressed brain activity). Dry mouth, tiredness and allergic conjunctivitis can occur",
          ],
          [
            "Rho-kinase (ROCK) inhibitors",
            "Act on trabecular drainage",
            "Conjunctival hyperaemia (redness of the clear eye surface) or bleeding under the conjunctiva may occur",
          ],
        ],
      },
      p(
        "Fixed combinations put two classes in one bottle to reduce the number of drops. This is only a concept; no branded combinations are compared here. Whether to switch or add a medicine is the doctor’s decision.",
      ),
      h("Adherence"),
      p(
        "Studies often find that people do not take glaucoma drops exactly as prescribed. Missed doses and stopping without telling the doctor can contribute to worsening, although they are not the only causes. If side effects are difficult, return for a review and discuss a change rather than stopping alone. These study findings are not a prediction for you.",
      ),
      h("Drop technique and punctal occlusion (education)"),
      ol([
        "Wash your hands. Shake the bottle only if the label says to",
        "Tilt your head back and pull down the lower eyelid. Do not touch the tip to your eye or lashes",
        "Close your eye gently for about one to two minutes. Light pressure on the punctum (the tiny tear opening near the inner corner of the eye) can reduce absorption through the nose",
        "Leave several minutes between two drops, often about five minutes as a general guide. Use thin medicines before thick ones. Follow the label and the doctor’s demonstration",
        "See the correct-drop-use page and the drops tool for more steps",
      ]),
      h("Systemic carbonic-anhydrase inhibitors (for example the acetazolamide class)"),
      p(
        "In an acute attack or when pressure is very high, A&E or a specialist may use oral (by mouth) or intravenous (into a vein) CAIs. This is not a home “rescue pill”, and this page gives no do-it-yourself dose schedule. Serious risks include electrolyte imbalance (problems with salts in the body), blood disorders and severe sulphonamide-related skin reactions, including Stevens–Johnson syndrome. The treating doctor must check allergy, kidney disease and electrolyte problems.",
      ),
      w(
        "Severe eye pain with headache and vomiting, seeing rainbows, or a sudden severe loss of vision: go to A&E now. Acute angle closure must be ruled out. Sudden vision drop or sudden blindness: go to A&E now. Call 999 if you cannot get there. Do not change doses, stop on your own or lend leftover drops.",
      ),
    ],
  },
  "t-migraine": {
    title: "Migraine and the eye",
    tag: "Visual aura vs must-not-miss emergencies",
    meta: "Scintillating scotoma · retinal migraine · cluster · GCA · IIH",
    keyPoints: [
      "Migraine can have visual aura; eye care separates typical reversible aura from sight- or life-threatening emergencies.",
      "Sudden monocular blur or vision loss: do not assume migraine first — A&E now.",
      "New ptosis and double vision with a dilated pupil: A&E now (exclude posterior communicating aneurysm, etc.).",
      "Age ≥50 with visual red flags plus new headache / jaw claudication: do not miss giant-cell arteritis (see that page).",
    ],
    blocks: [
      h("What it is"),
      p("Migraine is a neurological condition; some people have visual aura. Ophthalmology’s job is to separate typical reversible binocular aura from blinding or life-threatening vascular emergencies. This page is education — not a neurology or ophthalmology visit, and not booking."),
      h("Visual aura (scintillating scotoma)"),
      p("Typically a zigzag fortification spectrum that expands, then a temporary scotoma; usually binocular (still in both fields with one eye closed), lasting about 20–60 minutes, often followed by headache, photophobia or nausea. Aura is usually reversible, but a first episode, a change in pattern, or other neurological signs still needs a doctor."),
      h("Versus TIA / retinal artery occlusion (education table)"),
      {
        type: "table",
        rows: [
          ["Feature", "Migraine visual aura", "Vascular events to exclude (TIA / CRAO and similar)"],
          ["Field", "Often binocular, positive expanding scintillation then scotoma", "Often monocular or a fixed black patch; CRAO is sudden severe vision loss"],
          ["Timing", "Often 20–60 minutes, builds then fades", "Sudden; arterial occlusion is a minutes-scale emergency"],
          ["Company", "Later migraine or personal/family migraine history", "Carotid, rhythm or blood-pressure disease; stroke signs"],
        ],
      },
      p("Visual snow is a different, ongoing dotted disturbance — not the same as classic scintillating aura, and not a self-label from this page."),
      h("Retinal migraine"),
      p("A rare diagnosis of temporary monocular vision loss only after embolism, vasospasm and other fundus emergencies are excluded. Sudden monocular blur or sudden vision drop: do not treat it as migraine first — go to A&E now (aligned with this site’s urgent page)."),
      p("A first or worst headache that climbs to extreme pain within minutes (thunderclap): go to A&E now — do not tough it out as migraine. Stroke signs, whether or not you call them an “aura”: go to A&E now."),
      w("New ptosis and double vision with a dilated pupil: go to A&E now to exclude a posterior communicating aneurysm and similar. Do not wait for a headache to pass."),
      h("Cluster headache (education only)"),
      p("Severe one-sided orbital pain attacks with tearing, nasal stuffiness or a red eye, in clusters. Care is neurology/headache specialty; this page only helps recognition — no drug or inhaler pitch."),
      h("Giant-cell arteritis (GCA) — a blinding emergency not to miss"),
      ul([
        "More often in older adults; new headache, jaw claudication, scalp tenderness, shoulder stiffness",
        "Sudden vision drop or sudden blindness: go to A&E now — permanent blindness is possible",
        "Same urgency when linked to retinal artery occlusion or ischaemic optic neuropathy",
      ]),
      p("Fuller public education (systemic clues, work-up concepts, treatment classes) is on the giant-cell arteritis page. This page keeps only the must-not-miss emergency points."),
      h("Idiopathic intracranial hypertension (IIH)"),
      p("May bring headache, pulsatile tinnitus and papilloedema; vision can worsen gradually or faster. Needs specialty assessment — not a DIY diagnosis."),
      h("Aligned with the urgent page"),
      ul([
        "Sudden vision drop or sudden blindness, or a field curtain: go to A&E now",
        "Severe eye pain with headache and vomiting: go to A&E now (also exclude acute angle closure)",
        "New double vision with a dilated pupil, or suspected GCA with sudden vision loss: go to A&E now",
      ]),
    ],
  },
  "t-strabsx": {
    title: "Strabismus surgery",
    tag: "Surgery to realign the eyes",
    meta: "Pre-op assessment · indications education · post-op red flags",
    keyPoints: [
      "Strabismus surgery adjusts extraocular-muscle insertion or force — education, not a success-rate chart.",
      "Preoperative assessment is specialist-led; amblyopia and emergency flags are on the strabismus page.",
      "Sudden severe pain, vision drop, heavy pus-like discharge or fever after surgery: A&E now (call 999 if needed).",
      "Do not self-add leftover steroid drops.",
    ],
    blocks: [
      h("What it is"),
      p("Strabismus surgery adjusts extraocular muscle insertion or pull to improve alignment and some diplopia. This page is public education about surgery — not a booking menu or success-rate comparison. When to seek care, amblyopia and emergency flags are on the strabismus-and-amblyopia page; TED rehab order is on the thyroid-eye-disease page."),
      h("Classification reminder (see the strabismus page)"),
      ul([
        "Constant vs intermittent; eso / exo / vertical",
        "Accommodative vs non-accommodative; paralytic vs restrictive (e.g. thyroid eye disease)",
      ]),
      h("Pre-operative assessment (what a doctor / orthoptist may do — not a DIY kit)"),
      ul([
        "Prism cover testing, control, distance and near measurements",
        "Hess chart or similar motility mapping in selected cases — interpreted by the examiner",
      ]),
      h("When surgery may be discussed (education, not a guarantee)"),
      ul([
        "Constant strabismus, or intermittent exotropia with poor control affecting life or appearance",
        "Selected paralytic cases with diplopia that persists after a conservative wait",
        "Marked abnormal head posture; timing of infantile strabismus is a specialist decision",
        "Treat amblyopia first when needed, then discuss surgical timing",
        "Surgery can improve alignment and some diplopia; stereo recovery is not guaranteed",
      ]),
      p("Surgery aligns what remains after an appropriate glasses prescription. A hyperopic / accommodative component usually still needs glasses; do not expect “surgery means no glasses”. Whether glasses continue is decided at follow-up."),
      h("Technique as classes"),
      ul([
        "Recession, resection / shortening, transposition — chosen from measurements and goals",
        "Usually under the conjunctiva; this page makes no skin-scar or cosmetic promise",
        "Adjustable sutures are a technique some surgeons use in selected cooperative adults — not a menu tick-box and not a guarantee of greater accuracy. Use is decided by the surgeon for the case.",
        "No public millimetre-per-prism-dioptre dosing tables (operator protocol, not education)",
      ]),
      h("After surgery"),
      p("Redness and foreign-body sensation are often expected. Any post-op antibiotic or steroid drops are prescribed only by the operating surgeon; this page lists no drug names and gives no times-a-day or weeks schedule."),
      p("Undercorrection or overcorrection can occur; some people need further surgery or temporary prism. Short-term diplopia after adult surgery is common; most improve as swelling settles or the brain adapts, but disappearance is not guaranteed. Long-term diplopia and whether re-operation is needed can only be explained in person."),
      w("Sudden severe pain, rapid vision drop, copious pus, corneal haze or fever after surgery: exclude infection or anterior-segment ischaemia — go to A&E now (if you cannot get there: call 999). Infection is uncommon but sight-threatening. Do not add leftover steroid drops on your own."),
      h("TED rehab sequence"),
      p("In inactive thyroid eye disease, staged surgery is taught as orbital decompression → strabismus surgery → eyelid surgery. See the TED page."),
    ],
  },
  "t-scleritis": {
    title: "Episcleritis and scleritis",
    tag: "Ocular surface and scleral inflammation",
    meta: "Episclera milder · sclera more painful · no immunosuppression before infection is excluded",
    keyPoints: [
      "Episcleritis is usually milder; scleritis is more painful and may link to systemic inflammation.",
      "Necrotising scleritis or severe boring pain that wakes you: A&E now or same-day emergency eye care.",
      "Sudden vision drop or severe pain with headache/vomiting: A&E — do not self-label conjunctivitis.",
      "Do not immunosuppress before infection is excluded; post-op/trauma red pain with pus needs specialist exclusion of infection.",
    ],
    blocks: [
      h("What it is"),
      p("The episclera sits under the conjunctiva, above the sclera. Episcleritis is usually milder, often idiopathic, and many episodes are self-limiting. Scleritis is deeper, typically more painful, more often linked to systemic rheumatic or vasculitic disease, and can threaten sight. Neither is a home label for “ordinary red-eye drops”. Related uveitis is covered on the uveitis page."),
      h("How a doctor may help tell them apart (not a home drop experiment)"),
      p("In clinic, phenylephrine may be used to see whether superficial vessels blanch, helping separate episcleral from deeper injection. That is an examination-room tool — this page does not instruct patients to instil phenylephrine themselves."),
      h("Anterior scleritis types (plain-language education)"),
      ul([
        "Diffuse: broader redness and tenderness",
        "Nodular: a local raised nodule",
        "Necrotising: tissue damage possible — heavier disease needing urgent specialty care",
      ]),
      h("Posterior scleritis"),
      p("Further back, the eye may look less red and the diagnosis is easy to miss. Pain on movement and vision change can occur. A doctor may arrange B-scan ultrasound; education sometimes mentions a “T-sign” — an imaging finding, not a DIY ultrasound."),
      h("Systemic associations (education list, not a self-ordered work-up)"),
      p("Examples include rheumatoid arthritis, granulomatosis with polyangiitis (GPA) and other autoimmune or vasculitic disease. Blood tests, imaging or cross-specialty review are doctor-arranged. Infection must be excluded before immunosuppression — treating as autoimmune first can worsen untreated infection."),
      h("Treatment a specialist may discuss (classes, not a public dose table)"),
      ol([
        "Episcleritis: lubrication often first; brief oral NSAID only if a doctor advises",
        "Scleritis: may need systemic NSAID, corticosteroids, steroid-sparing immunosuppression, or biologics as classes — always under specialty monitoring",
        "No biologic or oral brand menus, and no milligram / times-daily public default schedules",
      ]),
      w("Necrotising scleritis (tissue may thin or necrose) or severe boring pain that wakes you: do not treat this as something that can wait for clinic — go to A&E now, or same-day urgent eye care. Sudden vision drop or sudden blindness, or severe pain with headache and vomiting: go to A&E now. Do not self-label as conjunctivitis."),
      p("After eye surgery or trauma (even months later or longer), new redness, severe pain or pus-like discharge: an ophthalmologist must exclude infection or post-operative necrotising inflammation. Do not assume “rheumatic flare” or restart leftover steroid drops. No immunosuppression until infection is excluded."),
      h("Other red eyes (do not self-match)"),
      ul([
        "Conjunctivitis, acute angle-closure glaucoma, anterior uveitis and keratitis can all be red and painful",
        "This page does not replace slit-lamp examination; follow the urgent page for red flags",
      ]),
    ],
  },

  "t-gca": {
    title: "Giant-cell arteritis",
    tag: "Large-vessel vasculitis and vision emergencies",
    meta: "New headache · jaw claudication · sudden blindness · go to A&E now",
    keyPoints: [
      "Giant-cell arteritis almost only affects adults about ≥50 and can cause irreversible vision loss quickly.",
      "Any new visual symptom (sudden drop, curtain, amaurosis fugax, new double vision, etc.): A&E now.",
      "Do not wait for a booked temporal-artery biopsy before starting the emergency path.",
      "Suspicious systemic clues without visual symptoms: same-day specialist assessment when possible; any later visual symptom still means A&E.",
    ],
    blocks: [
      h("Vision red flags: go to A&E now"),
      w("Suspected GCA with any new visual symptom (sudden vision drop, sudden blindness, a field curtain, transient monocular black-out, new double vision): go to A&E now. Lost vision is often permanent; urgent care is to protect remaining vision and the fellow eye. Do not wait for temporal-artery biopsy or ultrasound scheduling before the urgent path starts."),
      ul([
        "Sudden vision drop or sudden blindness, or a field curtain: go to A&E now",
        "Brief monocular blackout (one eye goes dark or blank, then recovers): still go to A&E now, even if vision has returned",
        "New double vision: go to A&E now",
        "Severe pain with headache and vomiting: go to A&E now (also exclude acute angle closure and other emergencies)",
        "If you cannot get there: call 999",
      ]),
      h("What it is"),
      p("Giant-cell arteritis (GCA, also called temporal arteritis) is seen almost exclusively in adults about 50 years of age or older; it is a large-vessel vasculitis. Inflammation can hit arteries that feed the optic nerve and retina and cause irreversible vision loss within a short time — for example arteritic anterior ischaemic optic neuropathy (A-AION) or central retinal artery occlusion. In plain terms: inflamed vessels can permanently damage sight quickly, so treat it as an emergency. This page is public education, not a rheumatology or ophthalmology diagnostic tool, and it does not handle booking."),
      h("Possible systemic clues (education list, not a home scorecard)"),
      ul([
        "New or changed headache (often temple or scalp)",
        "When eating, the jaw tires or hurts quickly and eases when you stop (clinically called jaw claudication)",
        "Scalp tenderness; discomfort over the temporal artery area",
        "Shoulder- or hip-girdle stiffness and ache, in the educational sense of polymyalgia rheumatica (PMR)",
        "Unexplained fatigue, feverishness, poor appetite or weight loss (non-specific)",
      ]),
      p("These are education prompts for describing history at assessment — not a self-score and not a way to “rule out” GCA at home. With or without these clues, any new visual symptom still follows the emergency path."),
      h("Suspicious systemic clues without new visual symptoms"),
      p("Age 50 or over with the suspicious systemic clues above (for example new headache, jaw claudication, scalp tenderness, shoulder-girdle stiffness) but no new visual symptoms yet: aim for same-day assessment by rheumatology or ophthalmology. If same-day specialty access is not possible, or any new visual symptom appears: go to A&E now. Do not start oral or topical steroids yourself."),
      note("Specialty-guidance concept (British Society for Rheumatology GCA guideline, 2020): without new visual symptoms, aim for same-day specialty assessment; if any visual symptom appears or same-day specialty care is not available, still take the immediate A&E path. This page is not a home steroid protocol."),
      h("Tests a doctor may arrange (concepts, not a DIY lab panel)"),
      ul([
        "Blood inflammation markers such as ESR and CRP — interpreted by a doctor; normal values do not fully exclude disease, and abnormal values alone are not a diagnosis",
        "Imaging such as temporal-artery or large-vessel ultrasound / other imaging, by specialty resources and the case",
        "Temporal-artery biopsy as a tissue-diagnosis concept — whether and when is a specialty decision and must not delay urgent care when sight is threatened",
      ]),
      h("Treatment a specialist may discuss (classes, not a public prescription)"),
      ol([
        "High-dose corticosteroids: intravenous versus oral is a specialty decision for vision-threatening versus other disease; this page lists no milligrams or times-daily",
        "To reduce long-term steroid use, a specialist may discuss other drug classes (for example IL-6–targeted biologics). Whether they apply and whether they are registered locally is a specialty judgement",
        "Infection, glucose and bone risks: specialists explain monitoring and prevention; this page is not a shopping list",
      ]),
      p("Overlap with retinal artery occlusion is on the retinal vascular occlusion page."),
      h("Common questions"),
      p("I have always had migraine — how is this different? Age 50 or over, a new or changed headache, jaw or scalp clues, or any new visual symptom: do not self-label it as your usual migraine; treat it as new. See the migraine and the eye page."),
      p("Systemic clues only, no new visual symptoms — still A&E? Age 50 or over with suspicious systemic clues and no new visual symptoms: same-day rheumatology or ophthalmology. If you cannot get same-day specialty care, or any visual symptom appears: go to A&E now. Do not start steroids yourself."),
      p("Brief monocular blackout that then recovers — still A&E? Yes. Even after recovery, go to A&E now."),
      p("What to say / bring to A&E? Say sudden vision drop or suspected giant-cell arteritis; when symptoms started; a list of medicines (especially steroids and anticoagulants / antiplatelets); glasses; ideally someone with you."),
      p("Carers can watch for the systemic clues above (new headache, jaw or scalp discomfort, shoulder-girdle stiffness) and help describe the history; any new visual symptom still means go to A&E now."),
      note("This page does not replace face-to-face care or A&E triage. It is not a home steroid protocol and has no public dose table. Do not start, adjust or stop systemic steroids yourself. No clinic phones, booking or messaging contacts; this site does not refer."),
    ],
  },

  "t-chem": {
    title: "Chemical eye injury",
    tag: "Irrigate first · go to A&E while irrigating",
    meta: "Immediate irrigation · A&E · specialty staging and class discussion",
    keyPoints: [
      "Chemical splash: first priority is immediate copious irrigation, then A&E.",
      "Irrigate while going to A&E; if you cannot travel: call 999.",
      "Do not delay irrigation waiting for a private clinic; do not attempt acid–base neutralisation experiments at home.",
      "Bring photos of the container/label and timing of irrigation to A&E.",
    ],
    blocks: [
      h("Do this first: copious irrigation"),
      ol([
        "Irrigate at once with plenty of clean water or saline for at least 20–30 minutes, lids open. Keep irrigating on the way if you can. You do not need a special irrigating solution first.",
        "Remove contact lenses if easy; do not interrupt irrigation for long just to remove a lens.",
        "Do not use neutralising agents, oils, vinegar/baking soda “to try first”, or leftover eye drops as first aid. Do not wait for a private clinic to open before irrigating.",
        "Go to A&E while irrigating. If you cannot get there: call 999. Bring the chemical name if known.",
      ]),
      p("You do not need to measure pH before irrigating. No home test strips does not delay flushing; measurement belongs in hospital."),
      h("What it is"),
      p("Chemical splash can damage the conjunctiva and cornea within minutes; severe cases reach deeper tissue. First priority is immediate copious irrigation, then A&E. Public education only — not a home acid–base neutralisation experiment, and not a booking page."),
      h("What A&E / a specialist may do (concepts)"),
      ul([
        "Continue irrigation, examine and clear residual particles; assess the epithelium, conjunctiva and anterior segment",
        "In clinic, acid–base monitoring may guide whether irrigation is enough — patients are not required to own strips before they may flush",
        "Lime, cement and solid particles that remain can keep injuring the eye; removing debris is clinical care — do not scrape the cornea hard yourself",
        "Staging language (for example a doctor’s corneal injury grade or limbal ischaemia) is for prognosis and follow-up — not a self-score",
      ]),
      h("Want to know more: alkali versus acid"),
      ul([
        "Alkalis often penetrate tissue more readily and damage can deepen over time",
        "Acids more often denature surface protein and penetrate less deeply — they can still be severe; do not take them lightly",
        "A few chemicals are exceptions; A&E decides how to manage them. For you the action is the same: irrigate now, go now",
      ]),
      h("After A&E, classes a specialist may discuss (not a medicine list)"),
      ol([
        "Antibiotic class: to reduce infection risk — prescribed by a doctor; no brand names or times-a-day schedules here",
        "Steroid class: whether and when depends on how the corneal surface is healing — specialty decision",
        "Preservative-free lubricants: protect the surface and ease dryness",
        "Cycloplegic / mydriatic class: ease spasm and synechia risk — form and dose by the doctor",
      ]),
      p("For severe cases, specialists may discuss amniotic membrane placement/graft and later reconstruction for limbal stem-cell deficiency (LSCD). Follow specialty instructions."),
      h("Longer-term issues that may follow"),
      ul([
        "Conjunctival scarring, dry eye, an unstable ocular surface",
        "Secondary glaucoma, cataract, corneal opacity",
        "Limbal stem-cell deficiency needing long specialty follow-up",
      ]),
      p("Surface and dry-eye education sits under Cornea and ocular surface and related topics; pressure and glaucoma under the glaucoma pages."),
      h("Common questions"),
      p("What can I irrigate with at home or on site? Shower, tap, bottled water or drinking water all work; do not spend time hunting for saline."),
      p("How do I keep irrigating on the way? Take a large bottle of water in the car or ambulance and keep pouring on the eye."),
      p("What to bring to A&E? A photo of the container or label; an MSDS/SDS if available; when the splash happened and how long you have irrigated; for workplace injury, notify a supervisor if you can."),
      p("Why not wait for a private clinic? A&E / emergency eye care can keep irrigating and remove residue; waiting for a clinic to open delays flushing."),
      note("Chemical splash: irrigate with lots of water for 20–30 minutes first, go to A&E while irrigating. Sudden vision drop or sudden blindness, or severe pain with headache and vomiting: go to A&E now. This page lists no clinic phones, does not compare clinics, and is not a surgery booking menu; this site does not refer."),
    ],
  },

  "t-high-myopia-pathology": {
    title:
      "Long-term risks of high myopia: pathologic myopia, myopic maculopathy & retinal breaks",
    tag: "Structural risks in depth",
    meta: "Pathologic myopia · myopic maculopathy · tear / detachment",
    keyPoints: [
      "This page deepens pathologic myopia, myopic maculopathy and tear/detachment risk — relative-risk education, not personal absolute odds.",
      "Early disease can be silent; distortion, central shadow, or many new floaters/flashes raise concern.",
      "An expanding curtain: A&E now (call 999 if needed).",
      "New flashes or clearly more floaters: same-day dilated exam when possible — not a substitute for regular checks.",
    ],
    blocks: [
      h("What it is"),
      p("High myopia usually means a deeper refractive error or a clearly longer eye (axial length). Most people with high myopia see well with spectacles or contact lenses day to day, but some eyes develop structural change over time. International literature calls the state with associated structural complications pathologic myopia; the cluster of degenerative changes at the macula is myopic maculopathy."),
      p("Key concepts (public education only — not a diagnosis):"),
      ul([
        "Axial elongation: the eye lengthens front-to-back; the posterior retina, choroid and sclera are stretched and thinned.",
        "Posterior staphyloma: local outward bulging of the posterior sclera, changing retinal forces and shape, and linked with some tractional macular disease.",
        "Myopic maculopathy (a conceptual pathway — do not self-stage): from earlier tessellated fundus and diffuse/patchy chorioretinal atrophy toward macular atrophy; “plus” lesions include lacquer cracks, myopic choroidal neovascularisation (myopic CNV) and Fuchs spots, which more readily affect central vision.",
        "Lacquer cracks: linear breaks in Bruch’s membrane and related complex, seen as fine yellowish-white lines; not immediate blindness by themselves, but an important harbinger of CNV.",
        "Myopic CNV: abnormal vessels under the macula that may bleed or leak suddenly — often sudden central vision drop and distortion.",
        "Myopic traction maculopathy (MTM): vitreoretinal traction plus staphyloma forces may cause foveoschisis / maculoschisis, lamellar or full-thickness macular hole, and in severe cases macular retinal detachment.",
        "Peripheral retinal tear / retinal detachment: peripheral degeneration is more common in high myopia; a tear can lead to detachment — a different place and mechanism from maculopathy, but still a long-term high-myopia risk. If a doctor suggests barrier laser, the order of the day is on The day of argon retinal barrier laser.",
      ]),
      p("This page deepens the high-myopia risk overview on the refractive-error topic, focusing on macular and peripheral structural change. It does not replace regular dilated fundus exams. Childhood / adolescent options a doctor may discuss for slowing progression are on another education page — a different layer from “structural risk already present”."),
      h("Common symptoms"),
      p("Early on, many people have no clear symptoms and changes are found only on routine checks. When structure changes, there may be: gradual or sudden central vision drop; metamorphopsia (straight lines bend, grids warp) — Amsler grid can help you notice; a central grey/black patch or “something covering” vision; a sudden surge of floaters and flashes; a curtain or shadow spreading across part of the field (high concern for retinal detachment); lower contrast and reading difficulty."),
      note("Amsler grid (home monitoring concept): in good light, cover one eye and look at the centre spot. New warp, gaps or a dark patch: seek care promptly. It is only an alert aid and cannot replace an eye exam."),
      h("Go to A&E now (if you cannot get there: call 999)"),
      ul([
        "Sudden many floaters plus flashes, or a curtain / spreading shadow (suspect retinal detachment)",
        "Sudden clear drop in central vision with distortion or a central black spot (suspect macular bleed / myopic CNV)",
        "Sudden monocular vision drop with severe eye pain, headache and nausea (rule out other emergencies such as acute glaucoma)",
      ]),
      h("Same-day dilated fundus exam when possible"),
      ul([
        "New warp or defect on Amsler",
        "Central vision steadily worse over a few days",
        "Known high myopia with new ongoing flashes or a clear increase in floaters — see an ophthalmologist as soon as possible",
      ]),
      h("Routine clinic follow-up"),
      ul([
        "Stable high myopia without new red flags: dilated fundus / OCT on the schedule your ophthalmologist sets",
        "Known lacquer cracks, atrophy, staphyloma or tractional macular change: review interval adjusted to the eye",
        "Children / teens still progressing: discussion of slowing progression belongs on the childhood-myopia education page — different from structural risk on this page",
      ]),
      h("What a doctor may do"),
      p("Vision, refraction, pressure; visual field if needed; dilated fundus (posterior pole and periphery); OCT; fundus imaging; fluorescein angiography (FFA) when CNV is suspected; axial length / staphyloma assessment; optic-nerve evaluation if glaucoma is a concern. Individual — not a guaranteed checklist. Anti-VEGF injection or surgery are specialty-level class discussions only; this page lists no brand names and makes no outcome promises. The order of the day is on The day of an intravitreal anti-VEGF injection."),
      h("Common myths"),
      {
        type: "table",
        rows: [
          ["Myth", "Closer to the evidence"],
          [
            "“Stable degree means no fundus problem”",
            "After adult refraction is relatively stable, pathologic-myopia changes can still evolve with age and axial length.",
          ],
          [
            "“Floaters always mean detachment”",
            "Floaters are common; sudden increase plus flashes or a curtain is the red flag.",
          ],
          [
            "“Distortion is only presbyopia / wrong glasses”",
            "Central distortion warrants macular concern (including myopic CNV); use Amsler and get checked promptly.",
          ],
          [
            "“Lacquer cracks mean I am already blind”",
            "They are a structural warning needing follow-up — not the same as immediate blindness.",
          ],
          [
            "“After refractive surgery there is no high-myopia risk”",
            "Corneal refractive surgery mainly changes corneal power; axial length and fundus risk remain. Keep fundus follow-up as for high myopia.",
          ],
          [
            "“A normal OCT means I never need another check”",
            "Structure can change over time; interval is set by the doctor by risk.",
          ],
        ],
      },
      note("Public education only; not a consultation, booking or brand page; no cure or guarantee claims; anti-VEGF / surgery at concept level only; does not replace a face-to-face visit. Glaucoma and cataract are mentioned only briefly — see related topics."),
    ],
  },

  "t-keratoconus": {
    title: "Keratoconus: progression, acute hydrops, and care concepts",
    tag: "Corneal ectasia",
    meta: "Progression monitoring · acute hydrops · optics / CXL classes",
    keyPoints: [
      "Keratoconus is corneal thinning and protrusion; progression monitoring and optics/CXL are specialist class discussions — no brand ranking.",
      "Acute hydrops: sudden vision drop, markedly white cloudy cornea, severe pain or photophobia — emergency path.",
      "Contact-lens-related severe red pain with discharge: do not delay after lens removal — exclude infectious keratitis.",
      "Other progression or optical problems: same-day specialist assessment when possible.",
    ],
    blocks: [
      h("What it is"),
      p("Keratoconus is a corneal ectatic disease: the central or paracentral cornea gradually thins and bulges forward in a cone shape, causing irregular astigmatism and deepening myopia. Vision blurs and spectacles often cannot fully correct it."),
      p("Public-education points:"),
      ul([
        "Often found from adolescence to young adulthood; both eyes may be involved, but asymmetry is common.",
        "Causes are multifactorial: genetic tendency, environment and behaviour (especially forceful eye rubbing and severe allergic eye disease).",
        "Progression means ongoing steepening, thinning, or clear worsening of vision / refraction — whether it is “still progressing” needs serial topography / tomography comparison, not feeling alone.",
        "Acute corneal hydrops: sudden break in Descemet’s membrane (and related structure), aqueous entering the stroma, rapid corneal clouding, sudden vision drop, irritation and pain — a known but relatively uncommon acute complication.",
        "Two care layers (concepts): (1) slow or stop biomechanical worsening — corneal collagen cross-linking (CXL) class; (2) improve optical quality — spectacles, rigid gas-permeable lenses, scleral lenses and similar classes; transplantation is considered later.",
      ]),
      p("This page discusses classes and principles only — no brand comparison and no success rates. See related pages for refractive-surgery screening, allergy and rubbing, and contact-lens infection red flags."),
      h("Common symptoms"),
      ul([
        "Gradual blur; astigmatism / myopia increasing clearly over a short period",
        "Many pairs of glasses still unsatisfactory; ghosting, glare, poor night vision; one eye clearly worse",
        "Young people who itch and rub often from allergy need particular attention",
        "In acute hydrops: sudden worse blur in one eye, white cloudy cornea, light sensitivity, tearing, discomfort",
        "Early disease can resemble “ordinary myopia and astigmatism”, so topography / tomography matters in screening (including before refractive surgery)",
      ]),
      h("Go to A&E now (if you cannot get there: call 999)"),
      ul([
        "Suspected acute hydrops: sudden vision drop, clearly cloudy/white cornea, severe pain or marked light sensitivity",
        "Contact-lens-related severe red painful eye with heavy discharge — rule out infectious keratitis; do not delay if pain continues after lens removal",
      ]),
      h("Same-day / prompt ophthalmology when possible"),
      ul([
        "Large refraction change over a short time, or spectacles cannot bring one eye to a reasonable acuity — see an ophthalmologist as soon as possible",
        "Known keratoconus with new pain or sudden worse blur",
        "Newly diagnosed children / teens who need assessment of whether progression continues",
      ]),
      h("Routine clinic follow-up"),
      ul([
        "After diagnosis: repeat topography / tomography, refraction and contact-lens review on the schedule your doctor sets",
        "Discussion of whether CXL assessment criteria are met (usually emphasises documented progression)",
        "Allergy control and stop-rubbing education, plus prescription medicines when needed",
      ]),
      h("Tests, optics and CXL (classes)"),
      ul([
        "Tests: vision, refraction, slit lamp; corneal topography / tomography; thickness. Individual — not a guaranteed checklist",
        "Optics: spectacles / soft lenses; RGP improves optics and does not by itself stop progression; scleral / mini-scleral; hybrid / piggyback classes — no brand names",
        "CXL: riboflavin plus UVA aiming to strengthen biomechanics and slow or halt progression; epi-off has more public evidence; important to consider when progression is documented",
        "Oral riboflavin does not replace a clinical CXL procedure; CXL does not guarantee return to “normal” vision",
        "Late or severe scarring / extreme thinning: a specialist may discuss corneal transplant classes — individual judgement, no success-rate comparison",
      ]),
      h("Common myths"),
      {
        type: "table",
        rows: [
          ["Myth", "Closer to the evidence"],
          [
            "“Keratoconus is only a laser-surgery complication”",
            "Keratoconus can exist on its own; pre-op screening is meant to find high-risk or unsuitable corneas.",
          ],
          [
            "“Hard lenses stop the disease”",
            "RGP mainly improves optics; it does not replace progression monitoring and CXL assessment.",
          ],
          [
            "“CXL means vision will be normal”",
            "CXL is mainly about biomechanical stability and slowing progression — not a vision guarantee.",
          ],
          [
            "“Rubbing a bit is fine”",
            "Forceful rubbing is linked with progression; treat allergy itch medically rather than as a habit.",
          ],
          [
            "“Hydrops always means immediate transplant”",
            "Hydrops is usually managed first; transplant timing is a specialty decision.",
          ],
          [
            "“Children never get keratoconus”",
            "Young people also need vigilance; after a new diagnosis, progression is often reassessed.",
          ],
        ],
      },
      note("Public education only; not a consultation, booking or brand page; no cure or guarantee claims; no device or lens trade names; does not replace a face-to-face visit."),
    ],
  },

  "t-allergy-hk": {
    title:
      "Eye allergy and the Hong Kong environment: triggers, infection red flags, and when not to self-buy steroids",
    tag: "Hong Kong environment triggers",
    meta: "Dust mites · air-con indoors · do not self-buy steroids",
    keyPoints: [
      "Hong Kong triggers (dust mites, sealed air-con, etc.) can worsen ocular allergy; environment steps do not replace red-flag care.",
      "Do not self-buy steroid eye drops to “stop the itch.”",
      "Severe pain with headache/vomiting or sudden vision drop/blindness: A&E now.",
      "Severe photophobia and pain, or contact-lens red pain that persists after removal: same-day ophthalmic assessment.",
    ],
    blocks: [
      h("What it is"),
      p("Ocular allergy (including allergic conjunctivitis) is conjunctival inflammation to allergens, often alongside nasal allergy. Versus viral/bacterial “red eye”, allergy highlights intense itch, usually watery discharge, often both eyes together or in sequence, and may recur with the environment. Milder seasonal/perennial disease is not the same severity as VKC/AKC (which can injure the cornea) — the latter must not be treated as ordinary red eye with self-bought drops (see the conjunctivitis overview; drug-class risks on the allergy treatment-principles page). This page does not replace the conjunctivitis overview; it covers Hong Kong environment triggers and when not to treat everything as ordinary eye allergy."),
      h("Hong Kong environment: common triggers (qualitative)"),
      p("In a subtropical city with sealed homes, humidity and long air-conditioning, indoor allergens are often discussed more than “one week of pollen spikes”. This is trigger education — not a prediction of what you are sensitised to. This page does not invent unverified city-wide eye-allergy prevalence percentages."),
      h("1. House dust mites (year-round, mainly indoors)"),
      p("Across much of Asia (including Hong Kong nasal-allergy research), house dust mites are an important — often the most common identifiable — inhalant allergen. They favour mattresses, soft toys, carpets and dampness. Itchy eyes worse on waking or after long time at home → think year-round indoor triggers. Environment steps (not a treatment promise): wash bedding at a suitable temperature and dry thoroughly; reduce excess humidity; cut down dust-trapping soft toys / heavy curtains; mite covers only if a doctor/allergy assessment suggests them. These steps do not replace seeking care for red flags."),
      h("2. Air-conditioning and sealed indoors"),
      p("Long air-conditioning can dry the ocular surface; people also stay in spaces with higher indoor allergen load. Dryness plus itch leads to rubbing and worse inflammation. Do not aim vents at the eyes; clean filters (reduce dust/mould irritation — not a promise to eliminate allergy)."),
      h("3. Season and weather (qualitative)"),
      p("Hong Kong may not have a single dominant pollen season; seasonal change, humid “returning damp”, pollution or dust events can worsen nose and eye symptoms. Asia reviews note combustion pollutants and environmental tobacco smoke can aggravate allergic rhinoconjunctivitis. Do not label every red eye viral/bacterial — and do not label every red eye allergy."),
      h("4. Pollen and outdoors (qualitative)"),
      p("Relative to indoor mites, pollen positives were less common in a Hong Kong chronic-rhinitis clinic skin-prick sample, but some people are still grass-sensitive. Itchy watery eyes after grass cutting or countryside time can be a history clue — this page does not quote a city-wide pollen-sensitisation population %."),
      h("5. Other"),
      ul([
        "Pet dander and cockroach-related allergy",
        "Contact lenses can trigger or worsen papillary conjunctivitis (see the contact-lens page); stop wear as advised when symptomatic",
        "Misusing “get-the-red-out” drops (steroids or vasoconstrictors) can mask disease",
      ]),
      h("Common symptoms"),
      ul([
        "More like allergy: intense itch, tearing, mild–moderate redness, watery discharge, often both eyes, may have nasal symptoms, linked to environment",
        "Raise concern: severe pain, marked light sensitivity, vision drop, thick purulent discharge, one eye rapidly worse, a white corneal spot, contact-lens-related red pain — rule out keratitis / infectious conjunctivitis",
        "Children/teens with long intense itch plus giant papillae on the upper lid and corneal involvement: think VKC and similar — do not self-buy steroids as “ordinary pollen eye”",
      ]),
      h("Go to A&E now (if you cannot get there: call 999)"),
      ul([
        "Severe eye pain with headache and vomiting — rule out acute angle-closure glaucoma and similar",
        "Sudden vision drop or sudden blindness",
      ]),
      h("Same-day ophthalmic assessment when possible"),
      ul([
        "Severe light sensitivity / severe pain — see an ophthalmologist as soon as possible",
        "Contact-lens-related red pain and light sensitivity: remove lenses at once; if pain continues after removal, do not delay",
        "Suspected corneal involvement, blur, purulent discharge with acute one-eye worsening",
        "Worsening after using unknown “strong” eye drops",
      ]),
      h("Clinic (still do not wait indefinitely)"),
      ul([
        "Recurrent itch affecting sleep, school or work",
        "Clear nasal allergy, asthma or atopic dermatitis as well",
        "Need to decide on allergen testing or whether further self-medication is unsuitable",
      ]),
      h("Tests (education level)"),
      p("Slit lamp ± fluorescein to exclude keratitis; history of contact lenses, recent infection, contagious contacts, medicines (especially steroids); allergen assessment (skin-prick / specific IgE) only if a doctor decides it is needed. Photos cannot diagnose."),
      h("When not to self-buy or continue steroid eye drops"),
      p("Behaviour red lines; pharmacology and class risks sit on the allergic-conjunctivitis treatment-principles page (this page does not rewrite that monograph)."),
      ol([
        "Without a prescription, do not buy “strong / steroid” drops to clear redness — infection can worsen",
        "If you were prescribed steroids before, do not extend, double or share with family; pressure / cataract / infection risks are on the drug-principles page",
        "Itch alone is not a licence for steroids; milder cases start with trigger avoidance, cool compresses, and discussion of antihistamine / mast-cell stabiliser classes",
        "VKC/AKC or corneal involvement: specialty care — do not order overseas preparations online",
        "Contact-lens red pain: remove lenses and seek care; do not keep wearing while putting in steroids",
      ]),
      p("Even non-steroid over-the-counter drops need registered ingredients locally; this page does not promote brands."),
      h("Common myths"),
      {
        type: "table",
        rows: [
          ["Myth", "Closer to the evidence"],
          [
            "“No pollen in Hong Kong means no eye allergy”",
            "Year-round indoor mites and similar triggers are discussed more often.",
          ],
          [
            "“Air-con means no allergy”",
            "Air-con keeps people in indoor allergen spaces and can worsen dryness.",
          ],
          [
            "“If it itches, buy a steroid”",
            "Other diseases must be excluded; steroids are not a DIY OTC plan.",
          ],
          [
            "“Both eyes = infection; one eye = allergy”",
            "Both eyes can be allergy or infection; acute one-eye severe pain and light sensitivity needs keratitis ruled out.",
          ],
          [
            "“Share eye-drop bottles”",
            "Contamination and cross-infection risk — do not share.",
          ],
          [
            "“Blast a fan at the eyes”",
            "Worsens dryness; do not aim airflow at the eyes.",
          ],
        ],
      },
      note("Public education only; not consultation, booking, purchase or referral; no cure or guarantee claims; no unverified city-wide prevalence figures; do not teach self-buying or extending steroid eye drops. Drug monograph on a separate page."),
    ],
  },

  "t-bluelight": {
    title: "Blue light and screens: common myths",
    tag: "Myth-bust",
    meta: "Digital eye strain · not a product pitch · AAO / Cochrane",
    keyPoints: [
      "Screen-related discomfort is often digital eye strain; this page clears blue-light myths — not a pitch for blue-blocking products.",
      "Public reviews do not support “must buy blue-blocking glasses” as a routine conclusion (see on-page framing).",
      "Sudden vision drop, field loss, many new floaters or flashes: A&E now — unrelated to buying blue-blocking products.",
      "This cannot replace a registered doctor visit.",
    ],
    blocks: [
      p("Public education; does not replace a visit; no booking, purchase or referral. No spectacle, film, supplement or device brands."),
      h("Separate two things first"),
      ol([
        "Sunlight includes UV and a large amount of visible light (including blue). Long excess UV relates to some surface and intraocular risks; outdoors, shade / hat / proper sunglasses make sense — that is not the same issue as a phone “blue-filter” sticker.",
        "Phone / tablet / computer screens are mainly visible light (with some blue), at far lower energy than daylight. American Academy of Ophthalmology (AAO): there is currently no scientific evidence that digital-device light damages the eyes; special “blue-blocking” glasses for computer use are not recommended.",
      ]),
      h("Myth 1: “Screen blue light ruins the retina / causes macular degeneration”"),
      p("At ordinary daily use levels, there is no clinical evidence adequate to support “screen blue light causes human retinal toxicity / AMD”. AAO: cell and animal blue-light experiments do not mimic a human eye with a computer screen; there is no meaningful link between screen blue light and human retinal damage or AMD."),
      w("Sudden vision drop, a field defect, many new floaters or flashes: go to A&E now (if you cannot get there: call 999) — unrelated to whether you buy a blue-blocking product."),
      h("Myth 2: “Dry, aching eyes and headache mean blue-light injury, so buy blue blockers”"),
      p("More often this is digital eye strain: long near work, fewer blinks, unstable tear film → dryness, ache, temporary blur; posture, distance, glare and room lighting also matter. AAO: discomfort comes from how you use the device, not from the screen “emitting a toxin”."),
      ul([
        "Comfort habits (comfort advice, not a treatment promise): look into the distance on a schedule (“20-20-20” is a memory aid, not a prescription)",
        "Screen about an arm’s length, gaze slightly downward; cut glare; reduce harsh brightness contrast",
        "For dryness, lubricating drops may ease symptoms locally — ongoing problems need an eye assessment",
        "Contact-lens wearers may alternate with spectacles to ease dryness (comfort tip, not a treatment promise)",
      ]),
      h("Myth 3: “Blue-blocking glasses / films are proven to protect the macula and cure eye strain”"),
      p("Cochrane 2023 (CD013244): versus non-filtering lenses, blue-filtering spectacles probably give little or no short-term relief of computer eye strain; little or no effect on best-corrected acuity; sleep evidence is unclear; included trials did not report macular-health outcomes that could support such claims. Author team: current evidence does not support routinely prescribing blue-filtering lenses to the general public."),
      p("This site: does not sell, recommend or rank any blue-blocking brand; does not publish homemade safe wavelength / illuminance cut-off tables; marketing that claims “prevent eye disease / protect the macula / treat eye strain” warrants caution about improper medical advertising."),
      h("Sleep and evening screens"),
      p("Blue light can affect circadian rhythm. AAO: reduce screens about two to three hours before bed; night / dark mode may help — you do not need to buy separate blue-blocking glasses for this. Ongoing sleep problems belong with a family doctor and similar — this page does not diagnose insomnia."),
      h("Children and screens"),
      p("AAO: no evidence that screens harm children’s eyes or the developing visual system; limits may still be set for learning, sleep, outdoor time and other reasons. Childhood myopia and outdoor time are on the childhood-myopia page and the outdoor tool — those cover daylight / outdoor epidemiology, not “blue-blocking glasses instead of outdoors”."),
      h("What this page is not"),
      ul([
        "Not a substitute for diagnosis; not a product manual",
        "Not a slogan war of “blue light harmful vs harmless” — it follows checked AAO and Cochrane public positions to reduce panic buying",
      ]),
      note("Literature links are public education sources, not sales. Figures and conclusions stay in the source context — not a personal prognosis. No booking, purchase or referral."),
    ],
  },

  "t-colour-vision": {
    title: "Colour vision deficiency: congenital vs acquired",
    tag: "Colour vision education",
    meta: "Stable congenital vs acquired warning · no fitness-to-drive ruling",
    keyPoints: [
      "Most congenital colour-vision anomalies are stable; acquired change can warn of fundus, optic-nerve or drug toxicity issues.",
      "This site does not rule on individual job or driving fitness.",
      "Sudden colour change with vision drop, field loss, double vision or severe headache/eye pain with nausea: A&E now.",
      "Other new acquired colour change: same-day assessment when possible.",
    ],
    blocks: [
      h("What it is"),
      p("Colour vision is the ability of the eyes and brain to tell colours apart. Colour vision deficiency (CVD; often called colour weakness / colour blindness) is broadly congenital or acquired. This page does not quote “X% of males” prevalence figures."),
      h("1. Congenital colour vision deficiency"),
      ul([
        "Usually cone photopigment gene variants; red–green (protan / deutan) is common",
        "Often X-linked, so males are found more often; typically both eyes, from childhood, relatively stable — not an inflammatory disease",
        "Congenital blue–yellow (tritan) types are less common",
        "Key point: most congenital CVD cannot be “cured” with medicines; early recognition, compensation, and understanding school / work needs matter",
      ]),
      h("2. Acquired colour vision deficiency"),
      ul([
        "Appears later from eye disease, optic neuropathy, brain visual pathways, systemic disease, or some drug / chemical toxicities",
        "May be more obvious in one eye; may fluctuate or worsen; may accompany acuity or field change",
        "Köllner’s rule (rough, not absolute): early acquired blue–yellow more often linked with retina / outer layers or optical media; red–green more often with optic nerve / inner layers — late disease or some toxicities may not fit",
        "Acquired CVD can be a signal to find a cause — not simply “born colour weak”",
      ]),
      h("Test names (classes, not products)"),
      ul([
        "Pseudoisochromatic plate screening (Ishihara-class): common red–green screen; pass/fail alone does not set severity or an occupational decision",
        "Arrangement / sorting tests (Farnsworth D-15, HRR and similar classes): help type and rough severity",
        "Anomaloscope: one specialty reference standard; not stocked in every clinic",
        "Online self-test charts are unreliable and are not formal reports",
      ]),
      h("Common symptoms"),
      ul([
        "Congenital: lifelong trouble with some red/green objects, wires, map legends, medicine labels; worse in dim light / low contrast; daily life often manageable, but exams / design / some jobs are affected",
        "Acquired (higher concern): colours that used to be normal now look washed, yellowed, bluer or harder to tell apart; with vision drop, field loss, pupil change, eye pain or neurological symptoms; colour change after a medicine (tell the prescribing doctor and an ophthalmologist)",
      ]),
      h("Go to A&E now (if you cannot get there: call 999)"),
      ul([
        "Sudden colour-vision change plus sudden vision drop, field loss, double vision, severe headache, or eye pain with nausea — rule out optic-nerve / retinal / neurological emergencies",
      ]),
      h("Same-day / prompt assessment"),
      ul([
        "New colour-vision change (especially one eye) — see an ophthalmologist as soon as possible",
        "Difficulty telling colours while on medicines that may affect optic nerve / retina",
        "A child needing a formal colour-vision report before school entry or subject choice",
      ]),
      h("Clinic"),
      ul([
        "Suspected congenital CVD: type and daily-living advice",
        "Work or driving questions (qualitative; Hong Kong law / employers / Transport Department govern)",
        "Colour assessment as part of follow-up for chronic eye disease",
      ]),
      h("Work / driving (qualitative — no local score cut-offs)"),
      p("Whether private-car driving requires colour-vision pass varies by place; some guidance notes private and commercial standards may differ, and people with marked deficiency should still learn traffic-light position and adaptation. Aviation, maritime, rail, electrical, chemical, dyeing, some disciplined services / healthcare roles may have separate employer or regulator rules, often needing named tests beyond plates alone. For Hong Kong specifics, check the Transport Department, the relevant regulator, or occupational health at the employer — this site does not decide individual fitness."),
      h("What a doctor may do"),
      p("History (lifelong / family / one or both eyes / medicines / systemic disease / toxins); acuity, pupils, anterior segment and fundus; for acquired CVD, closer optic-nerve and macular review; a colour-test battery; field, OCT, electrophysiology, neuroimaging or toxicity work-up when needed. Congenital: genetics and adaptation — generally no “cure course” to sell. Acquired: find and manage reversible causes (registered doctor decides)."),
      h("Common myths"),
      {
        type: "table",
        rows: [
          ["Myth", "Closer to the evidence"],
          [
            "“Colour blind means seeing no colour at all”",
            "Most people confuse some colours; the world is not simply black and white.",
          ],
          [
            "“Failing a plate test means you can never drive”",
            "Rules vary by place and vehicle class; check official Transport Department requirements.",
          ],
          [
            "“Eye supplements cure colour weakness”",
            "Congenital photopigment anomalies are not generally corrected by supplements.",
          ],
          [
            "“One childhood test lasts for life”",
            "Congenital CVD is relatively stable; later change raises acquired concern.",
          ],
          [
            "“Acquired colour change is always minor”",
            "It can be an early clue to optic-nerve or macular disease.",
          ],
          [
            "“Special glasses mean you will pass occupational colour standards”",
            "Filter aids are personal assists; formal occupational tests follow the regulator — this site makes no pass promise.",
          ],
        ],
      },
      note("Public education only; no clinic, brand filters, supplements or “correction courses”; Ishihara and similar are method-class names only; no driving / occupational fitness ruling; does not replace a face-to-face visit."),
    ],
  },

  "t-steroid-sparing": {
    title: "Steroid-sparing medicines: cyclosporine drops and tacrolimus",
    tag: "Prescription / off-label education",
    meta: "Ocular-surface immunomodulation · prescription-class education · not a purchase pitch",
    keyPoints: [
      "Steroid-sparing education covers classes such as ciclosporin drops and tacrolimus — not a purchase pitch.",
      "Eyelid tacrolimus is often off-label: not as eye drops; generally not used under age two.",
      "Sudden vision drop or severe pain with headache/vomiting: A&E now.",
      "Worse pain, sudden vision drop or pus-like discharge on treatment: stop and seek same-day care when possible.",
    ],
    blocks: [
      h("What it is"),
      p(
        "“Steroid-sparing”: when ocular-surface or eyelid inflammation needs longer control, a doctor may add non-steroid topical immunomodulators to lower the risks of long-term glucocorticoids (raised pressure, cataract, infection — see the steroid eye-drops page). Two classes: (1) cyclosporine eye drops / ophthalmic emulsion; (2) tacrolimus ointment on the eyelids (mostly dermatology-registered in Hong Kong; eyelid use is usually off-label). Not over-the-counter self-care; during active infection, do not add immunosuppression yourself.",
      ),
      h("Cyclosporine"),
      p(
        "Education on mechanism: dampens some T-lymphocyte–related inflammation. Onset often takes weeks. Stinging or burning on instillation is common. Active infection usually means stop — the doctor decides.",
      ),
      p(
        "Cyclosporine eye preparations are a prescription immunomodulator class. Suitability and which product to use are decided by the treating doctor and the current label / Hong Kong registration status. This page lists no trade names, registration numbers, manufacturers, prices, shops or purchasing help, and makes no efficacy comparison or guarantee.",
      ),
      p(
        "In EU and similar public information, some cyclosporine ophthalmic emulsions are described for adults with dry eye disease and severe keratitis not improved by tear substitutes — Hong Kong follows the local label.",
      ),
      p(
        "Important distinction: overseas, other same-strength cyclosporine emulsions may be registered for severe VKC and related uses — do not write a Hong Kong dry-eye cyclosporine emulsion / drop as Hong Kong–approved therapy for severe VKC. Cyclosporine-class use in VKC/AKC may be off-label or a different product. No brand efficacy ranking.",
      ),
      h("Tacrolimus on the eyelids"),
      p(
        "Mainly dermatology-registered in Hong Kong; controlling AKC-related eyelid inflammation is usually off-label. Do not put it in the eye as drops; do not self-buy for the eyes; generally not used under age two. This page states no strength, frequency or course. Early burning is common; severe pain, sudden vision drop, herpes-like blisters or purulent discharge → stop and seek care. Label malignancy-risk concerns (causality not fully established). Small studies compared eyelid tacrolimus vs steroid ointment for AKC-related eyelid eczema — not a personal guarantee.",
      ),
      h("Use categories (education, not your prescription)"),
      {
        type: "table",
        rows: [
          ["Direction", "Education note"],
          [
            "Cyclosporine drops / emulsion",
            "Prescription immunomodulator; onset often weeks. Indication and suitability follow the local label and the doctor (not a purchase pitch).",
          ],
          [
            "VKC / AKC ocular surface",
            "May be off-label or a different overseas product; do not treat a HK dry-eye cyclosporine emulsion / drop as VKC approval.",
          ],
          [
            "Tacrolimus ointment on lids",
            "Mostly dermatology-registered; eyelid use usually off-label. Not as eye drops; no dosing here.",
          ],
          [
            "Long-term steroids",
            "Pressure, cataract and infection risks: see the steroid eye-drops page; steroid-sparing is arranged by a doctor.",
          ],
        ],
      },
      h("Go to A&E now (if you cannot travel, call 999)"),
      ul([
        "Sudden vision drop or sudden blindness",
        "Severe eye pain with headache and vomiting — rule out acute angle closure and similar",
        "Much worse pain after use, sudden vision drop, heavy purulent discharge, or suspected severe infection / endophthalmitis",
      ]),
      h("Same-day ophthalmology assessment when possible"),
      ul([
        "New herpes-like blisters, severe photophobia or a white corneal spot — see an ophthalmologist as soon as possible",
        "Ongoing severe stinging after drops with clear vision worsening",
        "Suspected active infection while still on immunosuppressive drops/ointment — the doctor decides whether to stop",
        "Child / adolescent VKC or corneal involvement — do not treat as ordinary red eye and self-buy medicine",
      ]),
      h("Main risks and cautions (education)"),
      ul([
        "Cyclosporine: stinging/burning common; usually stop in active infection",
        "Eyelid tacrolimus: early burning; off-label; label malignancy-risk concern (causality not fully established)",
        "Neither is OTC self-care; dose, course and suitability are only for the prescribing doctor — not stated here",
        "Does not erase all long-term steroid risk discussion — see the steroid eye-drops page",
      ]),
      h("Common myths"),
      {
        type: "table",
        rows: [
          ["Myth", "Closer to the evidence"],
          [
            "“I can just switch my steroid to cyclosporine / tacrolimus myself”",
            "Needs a doctor; adding immunosuppression during active infection can worsen disease.",
          ],
          [
            "“Cyclosporine eye drops are OTC and cure dry eye / allergy”",
            "Prescription-only in Hong Kong; not OTC self-care and not a cure promise. Not a purchase pitch.",
          ],
          [
            "“An overseas same-strength VKC cyclosporine emulsion means severe VKC is approved in Hong Kong”",
            "Overseas and Hong Kong labelled indications can differ; do not write a HK dry-eye use as VKC approval.",
          ],
          [
            "“Tacrolimus ointment can be used as eye drops”",
            "No. Eyelid use is usually off-label; only a doctor decides.",
          ],
          [
            "“These medicines have no side effects”",
            "Burning is common; infection and sudden vision-drop red flags mean stop and seek care.",
          ],
          [
            "“Under-twos can self-buy and use it”",
            "Generally not used under age two; do not self-buy for the eyes.",
          ],
        ],
      },
      note(
        "Public education only: cyclosporine (INN) ophthalmic preparations are discussed as a prescription-class education topic — not a purchase, sourcing, price or shop pitch. No brand names; no brand efficacy ranking; no personal dosing; no cure or guarantee claims; no booking or referral. Related pages: allergic conjunctivitis principles, eyelid tacrolimus, steroid eye drops, allergy and the Hong Kong environment.",
      ),
    ],
  },


  "t-optic-neuritis": {
    title: "Optic neuritis: what it is, when to seek care, and what a doctor may discuss",
    tag: "Optic-nerve inflammation",
    meta: "Monocular vision drop · pain on movement · ONTT education",
    keyPoints: [
      "Optic neuritis often brings sudden monocular vision loss and pain on eye movement — education, not personal prognosis.",
      "With severe headache, vomiting, limb weakness, double vision or altered consciousness: A&E / 999.",
      "Sudden uni- or binocular vision drop, marked colour washout or pain on movement: see an ophthalmologist promptly.",
      "ONTT and similar trial figures are literature education — not your personal prescription.",
    ],
    blocks: [
      h("What it is"),
      p("Optic neuritis is inflammation of the optic nerve (the nerve that carries retinal signals to the brain). Common features include monocular (or occasionally binocular) vision loss over days to weeks, pain on eye movement, washed-out or grey colours, and reduced contrast sensitivity. Ordinary “eye strain” often improves with rest; if vision, colour or movement-pain changes accompany it, do not treat it as fatigue alone — seek assessment."),
      p("Public-education points:"),
      ul([
        "Causes may be infection-related (relatively uncommon) or non-infectious / immune-related (more often discussed).",
        "“Typical” demyelinating optic neuritis and links to central demyelinating disease (including multiple sclerosis) belong in specialist assessment; in Asian populations other antibody-related optic neuritis spectra (e.g. anti-AQP4 / anti-MOG) are also discussed — whether blood tests are done, and which type applies, is not a self-label exercise.",
        "This page covers classes and principles only — no clinic comparison and no personal cure rates.",
      ]),
      h("Common symptoms (education, not a diagnostic checklist)"),
      ul([
        "Blurred or sudden monocular vision loss",
        "Pain on eye movement",
        "Reduced colour saturation; vision looking grey",
        "Visual-field defects (central or other patterns)",
        "A relatively sluggish pupil light response (examined by a doctor)",
      ]),
      h("Go to A&E now (if you cannot get there, call 999)"),
      ul([
        "Severe headache, vomiting, limb weakness, diplopia, altered consciousness or other neurological signs → A&E / 999",
      ]),
      h("Same-day ophthalmic assessment when possible"),
      ul([
        "Sudden monocular or binocular vision drop, clearly washed-out colours, or severe pain on eye movement — see an ophthalmologist promptly",
      ]),
      p("Clinic follow-up follows the doctor’s plan; once a type is diagnosed, review timing is set by the specialty team."),
      h("What a doctor may discuss / arrange (concepts)"),
      ul([
        "Vision, colour vision, visual fields, relative afferent pupillary defect",
        "Fundus exam; OCT of optic-nerve fibre / macular structure when needed",
        "MRI of the optic nerve and brain when clinically indicated",
        "Blood tests (infection markers, specific autoantibodies — case by case)",
        "Whether neurology / neuro-ophthalmology co-management is needed",
      ]),
      p("Treatment classes (not a prescription): for some acute optic neuritis, a doctor may discuss short-course high-dose corticosteroids to speed visual recovery. The large randomised Optic Neuritis Treatment Trial (ONTT) suggested that, in that trial setting, intravenous then oral steroids accelerated recovery; lower-dose oral-only regimens were not the approach supported by that trial; final vision differences must be read as trial results, not a guarantee for you. Other types (e.g. some antibody-related optic neuritis) may follow different strategies — only a doctor decides. No trade names; no booking, prescribing or purchasing on this site."),
      h("Common misconceptions"),
      {
        type: "table",
        rows: [
          ["Misconception", "Closer wording"],
          ["“Eye strain equals optic neuritis”", "Most eye strain improves with rest; vision / colour / movement-pain changes need optic neuritis and related causes ruled out."],
          ["“It must be multiple sclerosis”", "Optic neuritis has many causes; MS risk is stratified by imaging and clinical features — not the same for everyone."],
          ["“Steroids guarantee full recovery”", "Many people improve a lot, but colour / contrast can stay altered long term — not a cure promise."],
          ["“Asian patients always need long-term immunosuppression”", "Long-term immune modulation is an individualised specialty decision; this page gives no recipes."],
        ],
      },
      note("Public education only — not personal prognosis; does not replace a registered ophthalmology / neurology visit. No booking, prescribing or purchasing. For emergencies go to A&E / call 999."),
    ],
  },

  "t-corneal-transplant": {
    title: "Corneal transplant: full-thickness vs lamellar concepts, aftercare and RSVP",
    tag: "Corneal replacement",
    meta: "PK · lamellar · rejection alerts · registry survival education",
    keyPoints: [
      "Corneal transplant includes full-thickness and lamellar concepts; aftercare and RSVP warning signs are the education focus.",
      "RSVP symptoms: do not self-escalate drops — contact the surgeon promptly or go to A&E.",
      "Severe pain, heavy discharge or sudden vision drop: A&E / 999.",
      "Registry survival figures are not your personal prognosis or a clinic success rate.",
    ],
    blocks: [
      h("What it is"),
      p("Corneal transplant (keratoplasty) replaces damaged, cloudy or under-functioning cornea with donor tissue, usually to improve vision, ease pain or restore structure. Public education often groups surgery as:"),
      ul([
        "Full-thickness (penetrating keratoplasty, PK): replaces the full corneal thickness.",
        "Lamellar / partial-thickness: replaces only some layers — e.g. anterior lamellar (stroma / front-surface problems) or endothelial / posterior lamellar (endothelial failure).",
      ]),
      p("Which type fits depends on which layers are diseased, scarring, infection history, pressure and the whole eye — only a corneal specialist can decide. This page does not rank “which is best” or clinic success rates."),
      h("Why aftercare matters (education, not a guarantee)"),
      p("Donor tissue is foreign to the body; the immune system may mount rejection. The cornea’s relative “immune privilege” means rejection risk varies by person and disease state — but is never zero. Aftercare commonly includes:"),
      ul([
        "Protecting the eye; avoid trauma and forceful rubbing",
        "Anti-inflammatory / anti-rejection drops as directed (classes only; no trade names)",
        "Timely review for infection, pressure, sutures and graft clarity",
      ]),
      p("Over years, donor endothelial cell density falls; some grafts later cloud from endothelial failure, rejection, infection or disease recurrence — whether to reoperate is individual."),
      h("RSVP warning signs (seek care promptly)"),
      p("The English RSVP mnemonic is used for self-watching after surgery (education):"),
      ul([
        "Redness",
        "Sensitivity to light",
        "Vision change",
        "Pain",
      ]),
      p("If one or more appear, do not escalate drop doses yourself — contact the operating doctor promptly or go to A&E. Rejection, infection, suture problems and raised pressure can look similar."),
      h("Go to A&E now (if you cannot get there, call 999)"),
      ul(["Severe pain, heavy discharge or sudden vision drop → A&E / 999"]),
      h("What a doctor may discuss"),
      ul([
        "Indications: advanced keratoconus, scar, endothelial decompensation, post-infection opacity and similar (individualised)",
        "Surgery type (full-thickness vs lamellar), sutures, gas / tamponade when relevant",
        "Post-op drop plans, pressure monitoring, steroid-related cataract / glaucoma risk (class education)",
        "How rejection is recognised and managed in principle (intensified anti-inflammatory care — by the doctor)",
        "Possibility of re-graft and the usual rise in risk with repeat grafts (see registry literature)",
      ]),
      h("Common misconceptions"),
      {
        type: "table",
        rows: [
          ["Misconception", "Closer wording"],
          ["“Good aftercare guarantees success”", "Aftercare matters, but original disease, vascularisation, prior rejection and surgery type also matter."],
          ["“Corneal grafts never reject”", "Rejection can occur at any postoperative time; long-term vigilance is needed."],
          ["“Lamellar equals zero rejection”", "Some lamellar approaches can lower certain rejection risks — not a guarantee."],
          ["“Failure means it can never be redone”", "Re-graft is possible, but risk often rises with repeats; individual assessment."],
          ["“Everyone has the same high success rate”", "Registry survival curves vary widely by indication — not personal prognosis."],
        ],
      },
      note("Public education only — not personal prognosis; does not replace a face-to-face visit. No booking, prescribing or purchasing. Postoperative emergencies: A&E / 999. Related reading may include the keratoconus page; this page makes no success-rate comparisons."),
    ],
  },

  "t-nystagmus": {
    title: "Nystagmus: infantile vs acquired types, and when to seek care",
    tag: "Involuntary eye movements",
    meta: "Infantile · acquired · head posture / surgery-goal hedges",
    keyPoints: [
      "Nystagmus includes infantile and acquired forms; head posture / surgery goals are specialist discussions.",
      "New nystagmus with asymmetry, double vision, severe vertigo, vomiting, unsteady gait or weakness: A&E / 999.",
      "New nystagmus without those red flags: see an ophthalmologist promptly.",
      "Long-standing stable congenital/infantile nystagmus alone is not automatically “A&E now.”",
    ],
    blocks: [
      h("What it is"),
      p("Nystagmus is involuntary, repetitive swinging or jerking of the eyes (horizontal, vertical, torsional or mixed). When fixating a steady target, the eyes should not keep shaking uncontrollably. It may:"),
      ul([
        "Start in early life (often called infantile / congenital nystagmus syndrome spectra)",
        "Or appear later (acquired), when neurological, vestibular, drug / toxin or visual-pathway causes need more active exclusion",
      ]),
      p("Some infantile forms link to sensory visual disorders (e.g. albinism, retinal / optic-nerve developmental problems, congenital cataract); others are called idiopathic after work-up. Classification and naming have been updated over years (including CEMAS-oriented syndrome labels) — the public need not self-label."),
      h("Types (coarse education split)"),
      ol([
        "Infantile onset (often noticed in the first months of life): idiopathic or with sensory-system anomalies; some children have little sense that the world is shaking (little oscillopsia), so family may notice eye movements or abnormal head posture first",
        "Fusion-development–related / latent nystagmus: may relate to childhood strabismus; direction change when one eye is covered is examined by a doctor",
        "Acquired: may relate to peripheral vestibular problems, central nervous system disease, drugs, metabolism and similar; oscillopsia, vertigo, poor balance and diplopia are more common companions",
      ]),
      h("Go to A&E now (if you cannot get there, call 999)"),
      ul([
        "New nystagmus (especially in older children or adults) that is asymmetric / mainly unilateral, or with diplopia, severe vertigo, vomiting, unsteady gait, limb weakness, severe headache or altered consciousness → A&E / 999",
      ]),
      h("Same-day ophthalmic assessment when possible"),
      ul([
        "New nystagmus without the emergency red flags above — see an ophthalmologist promptly",
        "Infants with new nystagmus plus strabismus, leukocoria or very poor vision → prompt paediatric ophthalmology (other intraocular disease must also be excluded)",
      ]),
      p("Known stable infantile nystagmus without new neurological signs is followed in clinic for optical correction, amblyopia risk and whether surgery is discussed."),
      h("What a doctor may discuss / arrange"),
      ul([
        "Vision, refraction, colour / stereo (age-appropriate)",
        "Direction and intensity of nystagmus, null zone, abnormal head posture, strabismus",
        "Slit-lamp and fundus exam to exclude clear media or retinal / optic-nerve structural problems",
        "When needed: electrophysiology, genetic counselling, neurology review, imaging or vestibular testing",
        "Optics: correct refractive error; occasionally prisms to improve head posture (individualised)",
        "Surgery classes: for marked abnormal head posture, extraocular-muscle surgery may be discussed to shift the null zone toward primary position (functional goals below)",
        "Medicine classes: for acquired forms or severe oscillopsia, specialists may discuss drug options — no trade names and no prescribing on this page",
      ]),
      p("For infantile nystagmus, surgery discussions in the literature mainly centre on functional goals such as improving abnormal head posture / finding a quieter direction of gaze (null zone / head posture) — not a guarantee of “curing” nystagmus or bringing vision to normal. Conclusions from published reviews and society assessments are not your personal prognosis and not a brand comparison."),
      h("Common misconceptions"),
      {
        type: "table",
        rows: [
          ["Misconception", "Closer wording"],
          ["“Nystagmus always means a brain tumour”", "Most infantile forms are not tumours; new acquired nystagmus still needs central causes taken seriously."],
          ["“Children’s nystagmus can be ignored”", "Sensory causes and amblyopia risk need exclusion — ophthalmic assessment is appropriate."],
          ["“Surgery always cures it”", "Surgery often improves head posture; the waveform may remain; results vary. Not a guarantee of curing nystagmus."],
          ["“A short course of medicine always fixes it”", "Some vestibular problems improve, but timing and whether medicine is used are doctor decisions — not a guarantee."],
        ],
      },
      note("Public education only — not personal prognosis; does not replace a face-to-face visit. No booking, prescribing or purchasing. Emergencies: A&E / 999. Structural cross-links may include strabismus / child-vision pages; this page does not re-sell amblyopia treatment."),
    ],
  },

  "t-ocular-tumours": {
    title: "Eye tumours: eyelid, orbit and intraocular (public education)",
    tag: "Mass education",
    meta: "Eyelid / orbit / intraocular · COMS · retinoblastoma · soft urgency",
    keyPoints: [
      "Eye tumours may involve lid, orbit or intraocular structures — public education, not a personal prognosis promise.",
      "Childhood white-pupil warnings need prompt paediatric ophthalmology / dilated exam; teaching order is life, then eye, then vision.",
      "Severe eye pain with nausea/vomiting, sudden severe vision loss or systemic instability: A&E / 999.",
      "Other new suspicious lumps or vision change: same-day ophthalmic assessment when possible.",
    ],
    blocks: [
      h("What it is"),
      p("“Eye tumours” in public education often cover several sites (benign and malignant both occur):"),
      ol([
        "Eyelid and ocular surface: e.g. eyelid lumps; malignant ones may enlarge progressively, ulcerate, bleed or cause local lash loss — get checked; do not self-label as a stye.",
        "Orbit (tissues around the globe): may limit eye movements (diplopia), cause proptosis or compress the optic nerve (field / vision change).",
        "Intraocular: in adults, uveal melanoma (including choroidal) is a commonly discussed primary malignancy; in children, retinoblastoma is a key education theme. Small intraocular lesions can be asymptomatic early, so this page is not for fearful self-scanning; new floaters, flashes, distortion, field loss or childhood warning signs warrant care.",
      ]),
      p("This page is classification and care-path education only — no clinic comparison and no personal survival guarantees."),
      h("Adults: uveal / choroidal melanoma (education)"),
      p("Uveal melanoma is among the most discussed primary intraocular malignancies in adults. Diagnosis rests mainly on clinical exam and imaging (ultrasound and similar). Treatment concepts may include plaque / brachytherapy, enucleation and other specialty strategies. The large multicentre randomised Collaborative Ocular Melanoma Study (COMS), in eligible medium-sized choroidal melanomas, compared iodine-125 brachytherapy with enucleation: overall survival did not show one clearly better than the other in that trial population — those are trial-group results, not your personal prognosis, and not a brand / centre comparison. Whether eye-sparing radiation is suitable can only be decided by an ocular oncology team."),
      h("Children: retinoblastoma (education)"),
      p("Retinoblastoma is one of the most important intraocular malignancy education themes in young children and relates to RB1 and related pathways; some cases are hereditary / germline and some are not — it can occur with or without family history; whether genetic testing is done is decided by specialty / genetic counselling."),
      p("Soft warning signs for carers (not self-diagnosis):"),
      ul([
        "Leukocoria on flash photos (asymmetric red reflex)",
        "New or progressive strabismus",
        "Clearly worse visual behaviour, or a red painful eye (more often later)",
      ]),
      p("If these appear → prompt paediatric ophthalmology / dilated eye exam. Public education on treatment priorities often stresses life first, then eye salvage, then vision — local therapies (laser / cryotherapy classes), systemic or local chemotherapy pathways, radiation or enucleation are decided only by a paediatric ocular oncology team. This page does not promise that “early care always saves the eye / always cures”."),
      h("Go to A&E now (if you cannot get there, call 999)"),
      ul(["Severe eye pain with nausea/vomiting, sudden severe vision loss, or systemic instability → A&E / 999"]),
      h("Same-day ophthalmic assessment when possible"),
      ul([
        "Progressive eyelid mass, ulceration, bleeding or local lash loss — see an ophthalmologist promptly",
        "New diplopia, limited eye movements or clear proptosis",
        "New adult field loss or unexplained painless vision drop",
        "Childhood leukocoria, new strabismus or sudden change in visual behaviour",
      ]),
      h("What a doctor may discuss / arrange"),
      ul([
        "Slit-lamp, dilated fundus, orbital / ocular ultrasound",
        "When needed: OCT, fluorescein / ICG angiography, MRI / CT by suspected site",
        "Children: complete fundus exam under anaesthesia and team staging",
        "Adult choroidal lesions: size stratification and metastasis-risk discussion (individualised)",
        "Genetic counselling (retinoblastoma and similar)",
      ]),
      h("Common misconceptions"),
      {
        type: "table",
        rows: [
          ["Misconception", "Closer wording"],
          ["“Cancer is only for older people”", "Adults and children have different tumour spectra; childhood leukocoria / strabismus still need careful assessment."],
          ["“No pain means no problem”", "Intraocular tumours can be painless early; warning signs still warrant examination."],
          ["“Early discovery always cures / saves the eye”", "Earlier assessment helps planning; outcomes vary by type and stage — not a guarantee."],
          ["“Eye-sparing treatment is always worse / better than enucleation”", "COMS and related work show comparable survival for certain medium melanomas under either strategy; individual choice is complex."],
          ["“The newest chemotherapy path suits everyone”", "Pathways and indications vary by stage and centre experience; this page does not sell techniques."],
        ],
      },
      note("Public education only — not personal prognosis; does not replace a face-to-face visit. No booking, prescribing or purchasing, and no cure promise. Emergencies: A&E / 999. Childhood warning signs: see also the strabismus and child-vision pages."),
    ],
  },

  "t-macular-hole": {
    title: "Macular hole",
    tag: "Macula topic",
    meta: "Full-thickness / lamellar / pseudo-hole · OCT · closure not guaranteed",
    keyPoints: [
      "Macular holes include full-thickness, lamellar and pseudo-hole ideas; OCT and dilation are central to assessment.",
      "New clear central vision drop, distortion or central scotoma: prompt (usually same-day) ophthalmic assessment.",
      "Curtain, large field cut or sudden blindness: A&E / 999 (see retinal-detachment page).",
      "New flashes or clearly more floaters without curtain / sudden blindness: same-day dilated exam when possible.",
    ],
    blocks: [
      { type: "h", text: "What it is" },
      {
        type: "p",
        text: "A macular hole is a defect or layered separation at the macula (the retinal region of sharpest central vision). Public education often means a full-thickness macular hole (FTMH)—a full-thickness break in that retina. There are also lamellar holes and pseudo-holes from epiretinal-membrane contraction (looks like a hole on the surface, but OCT shows it is not full-thickness). The three are managed differently; do not self-label.",
      },
      {
        type: "p",
        text: "Common symptoms: blurred central vision and reading difficulty; bent straight lines or image distortion (metamorphopsia); a fixed central scotoma or a sense that “a piece is missing.”",
      },
      {
        type: "p",
        text: "Most idiopathic FTMHs relate to vitreous traction on the macula / vitreomacular interface change (traction during age-related posterior vitreous detachment is the classic pathologic concept). High myopia, trauma, and other retinal disease can also be associated—which category applies is for a doctor to judge.",
      },
      { type: "h", text: "Formation and staging (soft concepts, not a self-test)" },
      {
        type: "p",
        text: "In the public literature, Gass and others described early stages and pathogenesis of idiopathic macular hole from clinical / biomicroscopic observation, later reappraised staging; modern practice often uses OCT and International Vitreomacular Traction Study (IVTS)–style imaging classes to aid communication (vitreomacular adhesion / traction, FTMH size, and so on). This page does not teach you to stage yourself; stage language is only vocabulary for reading a doctor’s report.",
      },
      { type: "h", text: "Prevalence (named studies · not personal risk)" },
      {
        type: "ul",
        items: [
          "Beaver Dam Eye Study (SD-OCT, Meuer et al., 2015): among gradable scans in roughly ages 63–102 in that round, estimated FTMH prevalence was about 0.4%; the same study also reported lamellar holes, epiretinal membranes, and other interface findings. These are results for that study, method, and age band—not your personal risk, and not a clinic comparison.",
          "FTMH is relatively uncommon in population studies; after OCT became widespread, “interface abnormalities” are seen more often—that does not mean everyone progresses to an FTMH.",
        ],
      },
      {
        type: "note",
        text: "Do not list bare “X per 10,000” figures without a study name; this page does not scare-stack uncited numbers.",
      },
      { type: "h", text: "Natural history (education)" },
      {
        type: "ul",
        items: [
          "Eye Disease Case-Control Study (Chew et al., 1999): in eyes that already had a macular hole, some holes enlarged and some vision worsened in follow-up; the rate of later new holes in fellow eyes that were initially unaffected was relatively low in that study’s follow-up strata. Not a prediction of whether you personally will worsen.",
          "Vitrectomy for Macular Hole Study (Kim et al., 1995): many stage-2 FTMHs in the observation arm progressed to larger stages in follow-up—supporting the educational point that FTMHs are often not stably static, still not a personal timetable.",
          "Spontaneous closure can occur, but published series do not make it a reliable expectation for most FTMHs; do not assume “it will heal by itself.”",
        ],
      },
      { type: "h", text: "When to seek care" },
      {
        type: "p",
        text: "Prompt (usually same-day) ophthalmic assessment: new clear drop in central vision, metamorphopsia, or a central scotoma.",
      },
      {
        type: "ul",
        items: [
          "A&E / 999 (and see the retinal detachment topic): a curtain over the visual field, large field loss, sudden blindness; severe pain with vomiting, penetrating injury, chemical splash, and so on (see the urgent page).",
          "New flashes or a clear increase in floaters without a curtain / without sudden blindness: seek dilated fundus exam as soon as possible (ideally same day)—the same path as the retinal detachment topic; the macular-hole topic does not replace peripheral tear / detachment checks.",
        ],
      },
      { type: "h", text: "Tests a doctor may discuss (concepts)" },
      {
        type: "ul",
        items: [
          "Vision testing and an Amsler grid (supportive; not a substitute for examination)",
          "Dilated fundus examination",
          "Optical coherence tomography (OCT): distinguish FTMH / lamellar / pseudo-hole, measure minimum aperture, assess vitreomacular traction, and whether an epiretinal membrane is present—the core modern tool for diagnosis and shared understanding",
          "Fundus photography or other imaging when needed (doctor’s decision)",
        ],
      },
      { type: "h", text: "Treatment classes (not a prescription · not a guarantee)" },
      {
        type: "p",
        text: "For a symptomatic FTMH, a doctor may discuss pars plana vitrectomy to relieve traction, often with internal limiting membrane–related steps, and intraocular gas tamponade to encourage anatomic closure; posture (e.g. face-down) may be discussed in some cases—how many days and whether it is required can only be individualised by a doctor; this page is not a recipe.",
      },
      {
        type: "ul",
        items: [
          "Kelly / Wendel early series (1991, 1993): pioneering / series experience of vitreous surgery for idiopathic macular hole—foundational technique direction, not a modern single success-rate benchmark, and not your prognosis.",
          "Multicentre randomised trial (Freeman et al. / Vitrectomy for Macular Hole Study, 1997): versus observation, the surgery arm had higher anatomic closure rates and signals of visual benefit, with adverse events such as cataract—results under trial conditions, not clinic advertising.",
          "Moorfields randomised trial (Ezra / Gregor et al., 2004): compared natural history, vitrectomy, and vitrectomy plus autologous serum—educationally stresses surgery’s role versus observation, not a guarantee.",
          "Larger holes may involve discussion of technique variants such as inverted ILM flaps (e.g. methods reported by Michalewska et al.)—options education, not a ranking of clinic technique.",
        ],
      },
      {
        type: "ul",
        items: [
          "Whether closure occurs varies with duration, hole size, and individual factors, and is still not guaranteed; shorter duration is often more favourable—not “earlier always means full recovery.”",
          "In phakic eyes, cataract often accelerates after surgery (qualitative education; details in the retinal detachment topic’s gas / complication concepts).",
          "While expansile gas remains in the eye, do not fly and avoid nitrous oxide anaesthesia; blurred vision before the bubble absorbs is expected—see the retinal detachment topic.",
        ],
      },
      {
        type: "note",
        text: "This page does not offer booking, prescribing, or purchasing; it lists no trade names (if gas chemistry is needed for education, use generic classes such as sulfur hexafluoride / perfluoropropane—same as the retinal detachment topic, not as brands).",
      },
      { type: "h", text: "Common misconceptions" },
      {
        type: "table",
        rows: [
          ["Misconception", "Closer wording"],
          [
            "“Macular hole = retinal detachment; operate immediately”",
            "They differ; a curtain / sudden blindness is an emergency path. Whether to operate on an FTMH is a specialty decision from OCT and symptoms.",
          ],
          [
            "“A hole always means blindness”",
            "Impact is mainly central vision; degree varies—not a single outcome.",
          ],
          [
            "“Surgery always closes and vision always recovers”",
            "Anatomic closure and vision gain are related but not guaranteed; cataract and other factors can also affect postoperative vision.",
          ],
          [
            "“OCT interface change = FTMH”",
            "Membrane, traction, lamellar hole, and pseudo-hole differ from FTMH and need a doctor’s reading.",
          ],
          [
            "“The fellow eye will soon be hit for sure”",
            "Named follow-up studies show limited strata for fellow-eye new holes; not a personal-risk guarantee.",
          ],
        ],
      },
      {
        type: "note",
        text: "Public education only—not personal prognosis, and not a substitute for an in-person visit with a registered ophthalmology specialist. This site does not book, prescribe, or sell. Emergencies: A&E / call 999. Cross-read: retinal detachment topic; epiretinal membrane topic.",
      },
    ],
  },

  "t-erm": {
    title: "Epiretinal membrane (macular pucker / ERM)",
    tag: "Macula topic",
    meta: "ERM · not surgery just because it is found · OCT",
    keyPoints: [
      "Epiretinal membrane (ERM) is not automatically surgery on discovery; OCT and dilation guide assessment.",
      "Outpatient reasons include distortion, gradual central blur and reading difficulty.",
      "Curtain or sudden blindness: A&E / 999 (see retinal-detachment page).",
      "New flashes or clearly more floaters: same-day dilation when possible — also exclude peripheral tear/detachment.",
    ],
    blocks: [
      { type: "h", text: "What it is" },
      {
        type: "p",
        text: "An epiretinal membrane (ERM; also called a preretinal membrane) is a sheet of fibrocellular tissue on the macular surface. When it contracts it can wrinkle and thicken the retina, lowering central vision or causing metamorphopsia (straight lines bend).",
      },
      {
        type: "p",
        text: "Public education often roughly groups appearance as: cellophane macular reflex (CMR)—earlier, without clear retinal folds; and preretinal macular fibrosis (PMF)—more advanced, with visible folds.",
      },
      {
        type: "p",
        text: "Most are idiopathic (a concept linked to age-related posterior vitreous detachment / vitreoretinal interface change); they can also follow retinal tear / detachment, inflammation, vascular occlusion, diabetic retinopathy, trauma, or prior intraocular surgery—classification is a doctor’s judgement; this page is not a self-diagnosis list.",
      },
      {
        type: "ul",
        items: [
          "Membrane contraction can create a pseudo–macular hole (looks like a hole; OCT shows it is not full-thickness)",
          "Less often it can coexist with or relate to lamellar / full-thickness holes—see the macular hole topic",
          "Having an ERM is not the same as having an FTMH.",
        ],
      },
      { type: "h", text: "Common symptoms (education, not a diagnosis checklist)" },
      {
        type: "ul",
        items: [
          "Metamorphopsia and reading strain",
          "Mild to moderate central blur",
          "Some people are nearly asymptomatic and are found only on exam / OCT",
        ],
      },
      { type: "h", text: "Prevalence (named studies · not personal risk · methods matter a lot)" },
      {
        type: "p",
        text: "Population figures vary widely by age band, ethnicity, fundus photography vs OCT, and grading definitions—so studies must be named; bare scare-stacks are forbidden. If citing both photography studies (roughly percent-level) and OCT studies (higher percent), one sentence must say: methods differ; the numbers are not direct personal-odds comparisons.",
      },
      {
        type: "ul",
        items: [
          "Blue Mountains Eye Study (Mitchell et al., 1997): among participants aged 49+, any ERM sign about 7% (CMR ~4.8%; PMF ~2.2%). Not your personal risk / not a brand comparison.",
          "Blue Mountains five-year cumulative incidence (Fraser-Bell et al., 2003): among those with no ERM in either eye at baseline, first-eye new ERM over five years about 5.3%; new ERM after cataract surgery was higher than in non-operated eyes in that study—cohort association education, not “cataract surgery always causes ERM.”",
          "Melbourne Visual Impairment Project (McCarty et al., 2005): any ERM about 6.0% in a sample aged 40+ (age-standardised CMR / PMF strata in the paper).",
          "Beaver Dam Eye Study SD-OCT (Meuer et al., 2015): in an older cohort, OCT-estimated ERM prevalence about 34.1%—clearly higher than early photography-only studies, reflecting a more sensitive tool, not a sudden “outbreak” or a personal high-risk label.",
          "MESA multi-ethnic photography study (Ng et al., 2011): any ERM about 28.9% (definition / method differ from BMES); the Chinese-ancestry group was higher in that study—ethnicity comparisons are that study’s results, not a Hong Kong personal-risk guarantee.",
          "Systematic review / meta-analysis (Xiao et al., 2017): after age standardisation, earlier ERM (CMR) about 6.5%, advanced (PMF) about 2.6%, any ERM about 9.1%; ethnicity and imaging method can explain between-study differences. Pooled figures are still not your prognosis.",
        ],
      },
      { type: "h", text: "When to seek care" },
      {
        type: "p",
        text: "Outpatient ophthalmic assessment (not usually an emergency unless warning signs): metamorphopsia, gradually falling central vision, reading difficulty.",
      },
      {
        type: "ul",
        items: [
          "A&E / 999 (see retinal detachment topic): field curtain, large field loss, sudden blindness; severe pain with vomiting, penetrating injury, chemical splash, and so on.",
          "New flashes or a clear increase in floaters: dilated exam as soon as possible (ideally same day)—to check peripheral tears / detachment; separate from the ERM topic but can coexist.",
        ],
      },
      { type: "h", text: "Tests a doctor may discuss (concepts)" },
      {
        type: "ul",
        items: [
          "Vision and metamorphopsia assessment (including Amsler grid support)",
          "Dilated fundus exam (cellophane sheen, vessel distortion, folds)",
          "OCT: membrane location and thickness, macular thickening / cystic change, pseudo-hole or coexisting full-thickness / lamellar defects—core for follow-up and surgical decision talk",
          "Fundus photos when needed; other tests if a vascular / inflammatory cause is suspected",
        ],
      },
      { type: "h", text: "Treatment classes (not a prescription · not a guarantee)" },
      {
        type: "p",
        text: "Aligned with the retinal detachment topic: when clear wrinkling affects vision (or distortion), a doctor may discuss membrane peeling; it is not surgery just because an ERM is found.",
      },
      {
        type: "ul",
        items: [
          "Observation: for asymptomatic or mildly affected eyes, periodic OCT / vision follow-up is common (pace set by the doctor).",
          "Pars plana vitrectomy + membrane peel (often with ILM handling, doctor’s choice): for clear symptoms and structural change. Goal is to improve distortion and/or vision—the amount varies with preoperative vision, duration, and macular structure; not a cure guarantee and not a clinic success-rate comparison.",
          "Public reviews (e.g. Bu et al. on idiopathic ERM; Scheerlinck et al. systematic review of postoperative vision predictors) emphasise preoperative vision, duration, OCT structure, and related factors—education only, not a personal prediction formula.",
          "In phakic eyes, cataract often accelerates after surgery (qualitative; same direction as RD / macular-hole topics).",
          "After surgery, sudden curtain, severe pain, or sharp vision drop: treat as emergency (link retinal detachment topic).",
        ],
      },
      {
        type: "note",
        text: "This page does not book, prescribe, or sell; it lists no trade names.",
      },
      { type: "h", text: "Common misconceptions" },
      {
        type: "table",
        rows: [
          ["Misconception", "Closer wording"],
          [
            "“OCT shows ERM → operate”",
            "Not surgery just because it is found; depends on symptoms and structure.",
          ],
          [
            "“ERM = macular hole”",
            "Can be related or cause a pseudo-hole, but most are not full-thickness holes.",
          ],
          [
            "“Vision always returns to normal after peeling”",
            "Many people improve in distortion / vision, to varying degrees; not guaranteed.",
          ],
          [
            "“Prevalence over 30% is terrifying”",
            "That figure is from a specific older OCT cohort; photography studies are lower; methods differ—not personal fate.",
          ],
          [
            "“Cataract surgery doomed me to ERM”",
            "Named cohorts show higher new-onset association; most people do not get blindness-level outcomes from that alone; individual risk is explained by a doctor.",
          ],
        ],
      },
      {
        type: "note",
        text: "Public education only—not personal prognosis, and not a substitute for an in-person visit with a registered ophthalmology specialist. This site does not book, prescribe, or sell. Emergencies: A&E / call 999. Cross-read: retinal detachment topic; macular hole topic.",
      },
    ],
  },
  "t-mlt": {
    title: "Micropulse laser trabeculoplasty (MLT)",
    tag: "Open-angle / OHT laser",
    meta: "Micropulse / subthreshold energy · same trabecular-laser family as SLT",
    keyPoints: [
      "Micropulse laser trabeculoplasty (MLT) delivers short pulses to the trabecular meshwork — a laser pressure-lowering class that may be discussed in open-angle glaucoma or ocular hypertension.",
      "It is in the same trabecular-laser family as selective laser trabeculoplasty (SLT), but energy delivery differs; this page does not rank which is better.",
      "Named trials such as LiGHT support SLT — those figures are not MLT numbers and not your personal prognosis.",
      "A curtain, sudden vision drop, or severe pain with a sharp vision drop: A&E now (if you cannot travel: call 999).",
    ],
    blocks: [
      h("What it is"),
      p("Micropulse laser trabeculoplasty (MLT) is an education class of laser aimed at the trabecular meshwork. Energy is sent in very short pulses, with an “off” interval so tissue can cool — a subthreshold / micropulse delivery rather than continuous-wave thermal burns. The aim is still to discuss lowering eye pressure to slow optic-nerve worsening in open-angle glaucoma or ocular hypertension — field already lost cannot be restored. Whether it fits, which laser, and how much of the angle to treat can only be decided by an ophthalmologist after examining the angle, pressure, field and nerve."),
      p("NICE Clinical Knowledge Summaries (public education) describe MLT as a relatively new trabecular-laser technique: repeated very short pulses deliver energy to the meshwork, and tissue can cool between pulses, so there is little tissue damage. AAO public education also lists MLT as a newer laser-trabeculoplasty modality, using micropulse (short on, long off) to reduce continuous thermal injury. Those are mechanism descriptions — not your personal prognosis, not a brand comparison, and not an outcome promise."),
      h("How it differs from selective laser trabeculoplasty (SLT)"),
      p("MLT and selective laser trabeculoplasty (SLT) belong to the same trabecular-laser family: both act on the meshwork when discussing open-angle / ocular-hypertension pressure lowering. The difference is how energy is delivered — SLT uses selective pulses on pigmented meshwork cells; MLT uses micropulse / subthreshold packets. Related, not the same delivery. The glaucoma overview already notes that the LiGHT randomised trial (Gazzard et al., Lancet 2019) supports SLT as one first-line option for suitable people; a later six-year field-progression analysis (Montesano et al.) also found slower average field worsening in the SLT-first group. Those figures belong to SLT trials / analyses — they are not MLT numbers, not your personal prognosis, and not a claim that MLT is better than SLT. This page does not rank them."),
      {
        type: "table",
        rows: [
          ["Education comparison (not a ranking)", "SLT", "MLT"],
          ["Target", "Trabecular meshwork (selective pulses)", "Trabecular meshwork (micropulse / subthreshold)"],
          [
            "Energy delivery",
            "Selective short pulses; more named-trial discussion (LiGHT and related)",
            "Micropulse on/off; public education lists it as a newer technique in the same family",
          ],
          [
            "This page does not say",
            "Not mandatory for everyone; not a personal guarantee",
            "Not superior to SLT; not a personal guarantee",
          ],
        ],
      },
      h("Situations a doctor may discuss"),
      ul([
        "Primary open-angle glaucoma or ocular hypertension with an open angle, when the doctor thinks trabecular laser is worth discussing",
        "Weighed together with pressure-lowering drops, SLT or other surgery classes — sequence is the specialist’s call",
        "Drops or further procedures may still be needed after laser; one session is not an endpoint",
        "Angle closure, an acute attack, or an angle unsuitable for trabecular laser follows a different path — see the glaucoma overview’s angle-closure / emergency education; do not self-label",
      ]),
      h("When it is an emergency (this page is routine education)"),
      w("A curtain, a large field cut, sudden vision drop or sudden blindness: go to A&E now. If you cannot get there: call 999. Severe eye pain with headache and vomiting, rainbows, or a sharp vision drop: A&E now (rule out acute angle closure). Do not wait for a routine clinic, and do not put in dilating drops yourself."),
      p("No red flags, only wanting to understand laser classes: routine education, follow the specialist’s review rhythm. New flashes or a clear increase in floaters without a curtain or sudden blindness: same-day dilated fundus exam if possible — see the urgent page."),
      h("Common misunderstandings"),
      {
        type: "table",
        rows: [
          ["Misunderstanding", "Closer wording"],
          [
            "“Micropulse is always better / safer than SLT”",
            "Same trabecular-laser family, different delivery. This page has no named trial proving it is better for everyone; not a brand comparison.",
          ],
          [
            "“LiGHT numbers are my odds if I have MLT”",
            "LiGHT discusses SLT. Figures are not personal risk and cannot be moved to another delivery method.",
          ],
          [
            "“After laser I can skip reviews and drops”",
            "Drops or further care may still be needed; pressure, field and nerve still need long-term monitoring.",
          ],
          [
            "“Laser cures glaucoma and restores field”",
            "Lost field does not return. The aim is to slow worsening, not to cure.",
          ],
        ],
      },
      note(
        "Not a substitute for a registered doctor. This page is education — not booking, referral, prescribing or selling, and not an outcome promise. Cross-read: glaucoma overview, glaucoma drops, glaucoma-monitoring hub, and the ELT / trabecular-bypass class MIGS page. Emergencies: urgent page.",
      ),
    ],
  },
  "t-elt-migs": {
    title: "Excimer laser trabeculostomy (ELT) and trabecular-bypass class MIGS",
    tag: "Mechanism comparison",
    meta: "Ostium vs implant bypass · not a brand comparison",
    keyPoints: [
      "This page compares two concepts only: laser openings in the trabecular meshwork, versus an ab-interno trabecular-bypass implant class (trabecular-stent class MIGS).",
      "Not a brand comparison, not personal prognosis, not an outcome promise, and not a ranking of which is better.",
      "Some trabecular-bypass class MIGS are often discussed together with cataract surgery; whether that fits is a specialist decision.",
      "A curtain, sudden vision drop, or severe pain with a sharp vision drop: A&E now (if you cannot travel: call 999).",
    ],
    blocks: [
      h("What this page compares"),
      p("People often ask how laser “openings” in the meshwork differ from placing a trabecular-bypass device. This page is mechanism education only: excimer laser trabeculostomy (ELT) versus the trabecular-stent class of minimally invasive glaucoma surgery (MIGS) — that is, ab-interno trabecular-bypass devices. It is not a product page, lists no brand names, does not rank which is better, and is not personal prognosis or an outcome promise."),
      h("Excimer laser trabeculostomy (ELT)"),
      p("ELT is a laser trabeculostomy class: from inside the front of the eye, an excimer laser makes several channels through the trabecular meshwork and the inner wall of Schlemm’s canal so aqueous can use the conventional outflow path. A public review (Durr et al., Eye and Vision 2020) describes ELT as a micro-invasive path that creates channels with an excimer laser and leaves no implant, and notes that many of those studies lacked controls and washout pressures. That is education about mechanism and study limits — not your personal risk, not a brand comparison, and not an outcome promise."),
      h("Trabecular-stent class MIGS (ab-interno trabecular-bypass devices)"),
      p("The concept of trabecular-stent class MIGS is to place a trabecular-bypass device from inside the front of the eye, creating a lasting bypass between the anterior chamber and Schlemm’s canal, with the device remaining inside the eye. It also acts on conventional trabecular / Schlemm outflow, but the method is “implant bypass” rather than “laser ostium.” Some situations are discussed together with cataract surgery — often when the lens is already cloudy and the doctor thinks treating both under one anaesthetic is worth weighing. Whether to combine, and which device class, is a specialist decision after examination. This page lists no brand names."),
      h("Concept differences (education table, not a ranking)"),
      {
        type: "table",
        rows: [
          ["Education point", "ELT (laser ostium)", "Trabecular-stent class MIGS (implant bypass)"],
          [
            "What is done",
            "Excimer laser channels through meshwork / inner wall of Schlemm’s canal",
            "An ab-interno trabecular-bypass device is placed to create a lasting bypass",
          ],
          ["Device left behind", "Usually no implant remains", "A trabecular-bypass device remains"],
          [
            "With cataract surgery",
            "Literature discusses standalone or combined with cataract surgery",
            "Some situations are often discussed together with cataract surgery",
          ],
          [
            "This page does not say",
            "Not better; not personal prognosis; not an outcome promise",
            "Not better; not personal prognosis; not an outcome promise",
          ],
        ],
      },
      p("Neither class is traditional filtering surgery (for example trabeculectomy-class) or an aqueous drainage device; those paths differ widely in indication, risk and aftercare — see the surgery education on the glaucoma overview. The aim is still to lower pressure to slow worsening; lost field does not return."),
      h("Directions a doctor may discuss"),
      ul([
        "Open-angle disease needing an extra pressure-lowering path, when the doctor thinks a micro-invasive trabecular path is worth discussing",
        "When cataract is already present and lens surgery is being considered, some trabecular-stent class MIGS or ELT may be raised together — not something everyone must combine",
        "If drops / laser are not enough or not tolerated, traditional surgery classes may still be discussed; this page does not rank them",
        "Pressure, field and nerve still need monitoring afterwards; drops or further care may still be needed after a device or ostium",
      ]),
      h("When it is an emergency (this page is routine education)"),
      w("A curtain, a large field cut, sudden vision drop or sudden blindness: go to A&E now. If you cannot get there: call 999. Severe eye pain with headache and vomiting, rainbows, or a sharp vision drop: A&E now (rule out acute angle closure). After a procedure, sudden severe pain, a sharp vision drop or clearly worse redness: treat as an emergency too — do not self-label it as “normal irritation.”"),
      p("No red flags, only comparing mechanisms: routine education, follow the specialist’s review rhythm. See the urgent page."),
      h("Common misunderstandings"),
      {
        type: "table",
        rows: [
          ["Misunderstanding", "Closer wording"],
          [
            "“A stent is always better than a laser ostium”",
            "Ostium and implant bypass are different mechanisms. This page does not rank them, and there is no “better” that fits everyone.",
          ],
          [
            "“Afterwards I can stop drops and skip reviews”",
            "Drops or further care may still be needed; long-term monitoring still matters.",
          ],
          [
            "“This is a brand / product comparison”",
            "Class language only. No brand names, no purchase pitch, no referral.",
          ],
          [
            "“Minimally invasive means no risk and field comes back”",
            "Any intraocular path has risks the doctor explains. Lost field does not return.",
          ],
        ],
      },
      note(
        "Not a substitute for a registered doctor. This page is education — not booking, referral, prescribing or selling, and not an outcome promise. Cross-read: glaucoma overview, glaucoma drops, glaucoma-monitoring hub, and the MLT page. Emergencies: urgent page.",
      ),
    ],
  },
  "t-pal-stairs": {
    title: "Hyperopia and progressive lenses: going downstairs",
    tag: "Optics illustration · not a test",
    meta: "Near zone · magnification · blur · prism",
    keyPoints: [
      "If you only look down without adjusting head posture, the line of sight often crosses the near or intermediate zone; for hyperopes near power = distance + add, so plus-lens effects are stronger.",
      "Main optical issues are magnification, blur, and base-up prism (steps look lower) — depth cues can conflict.",
      "Tuck the chin slightly so gaze uses the distance zone; on stairs, use the handrail, slow down, and keep good lighting. Adaptation varies — often days to weeks.",
      "If after about two weeks distortion still affects safety, return to the original dispenser to check — not an A&E path.",
    ],
    blocks: [
      p(
        "When a person with hyperopia wears progressive addition lenses (PAL), the main optical problem on stairs — especially going down — is that if you only look downward without adjusting head posture, the line of sight often crosses the near or intermediate zone at the bottom of the lens. That zone has the highest add; in hyperopia it is a stronger plus lens (near power = distance power + add), so the plus-lens effect is magnified.",
      ),
      h("Progressive lens zones (build the concept first)"),
      ul([
        "Top: distance zone.",
        "Corridor in the middle: intermediate transition.",
        "Bottom: near zone (for near work; highest add. In hyperopia that zone is a stronger plus lens; in myopia the near power may still be minus, only with a higher add).",
        "Sides: unavoidable peripheral aberration (blur, swim) — a design limit that cannot be fully removed.",
      ]),
      p(
        "Looking straight ahead through the distance zone is fine. Going downstairs, the eyes naturally look down at steps about 1–2 m away — far beyond the ~40 cm near design — so without adjusting head posture the line of sight often crosses the near or intermediate zone.",
      ),
      h("Three main optical problems (stronger in hyperopia)"),
      ol([
        "Magnification: plus lenses enlarge the image. A higher add in the near zone makes steps look larger and closer for hyperopes. Wrong distance cues make height and distance easy to misjudge.",
        "Blur / defocus: the near zone is focused for about 30–40 cm. Steps are farther, so the retinal image softens and edges are harder to place.",
        "Prismatic effect: looking away from the optical centre induces prism. For plus (hyperopia), looking down tends to give base-up prism, which makes objects look lower than they are. Steps can look both larger and lower — conflicting depth cues. (Myopes use minus lenses; the prism direction reverses and magnification is usually milder.)",
      ]),
      p(
        "These effects matter more going downstairs, where each riser must be judged precisely. Going up is usually milder (gaze flatter) but still affected if head posture is wrong. In a study of community-dwelling older adults (about 63–90 years), multifocal wearers (bifocal, trifocal or progressive) had a higher adjusted odds of any fall than non-multifocal wearers (OR about 2.29, 95% CI 1.06–4.92), and more falls related to stairs — population relative risk, not personal prognosis, and not a brand comparison. The main mechanisms are lower-field blur and spatial distortion.",
      ),
      p(
        "Peripheral aberration can add “swim”: as the head or body moves, floor or step edges seem to shift, which further upsets balance.",
      ),
      h("Illustration", "pal-stairs-sim"),
      p(
        "The figure marks lens zones, gaze path, and how magnification, blur and prism change the stair image. Toggle hyperope / myope and adjust power and head tilt to compare — teaching illustration only, not a vision test or dispensing assessment.",
      ),
      h("General points"),
      ul([
        "Gaze habit: tuck the chin slightly so you look through the upper distance zone at the steps, rather than dropping the eyes alone. It takes deliberate practice at first.",
        "Safety: on stairs, use the handrail when you can, slow down, and keep good lighting. Do not rush.",
        "Adaptation varies — often days to weeks. If after about two weeks steps still feel badly misplaced, dizzy or unsafe, return to the original dispenser to check. The dispenser may review fitting height, frame slip or pantoscopic tilt, prescription and lens design.",
      ]),
      p(
        "These issues are intrinsic to progressive optics — not only “a wrong pair”. Correct fitting height, frame adjustment and gaze habit may help; suitability and adjustments are for the original dispenser to assess.",
      ),
      note(
        "Not a substitute for a registered doctor. This page is optics education and illustration — not diagnosis, prescribing, booking, selling or referral, and not a personal dispensing analysis. Cross-read: presbyopia, refractive error, and spectacle Rx decode.",
      ),
    ],
  },
  ...PROCEDURE_DAY_EN,
};
