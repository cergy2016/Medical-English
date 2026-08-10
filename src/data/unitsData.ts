import { UnitInfo, DialogueLine, McQuestion, TrueFalseQuestion, DropdownQuestion, FormCheckField, MatchingPair } from '../types';

export const unitsList: UnitInfo[] = [
  { id: 'unit1', number: 1, title: 'Hospital Departments', subtitle: 'Layout, Floor Plans & Directions', description: 'Master hospital departments like ER, ICU, Radiology, Cardiology, Pediatrics, and practice giving directions to patients.' },
  { id: 'unit2', number: 2, title: 'Hospital Staff Directory', subtitle: 'Roles & Specialties', description: 'Identify clinical roles like Cardiologist, Pediatrician, Anesthesiologist, Radiologist, and ER Nurse.' },
  { id: 'unit3', number: 3, title: 'Hospital Equipment', subtitle: 'Devices & Supply Checks', description: 'Learn key medical equipment including Oxygen Tanks, Pressure Mattresses, Defibrillators, Stethoscopes, IV Pumps, and Sphygmomanometers.' },
  { id: 'unit4', number: 4, title: 'Parts of the Body 1: Anatomy', subtitle: 'Internal Organs & Trauma', description: 'Explore internal organ anatomy (Brain, Lungs, Heart, Liver, Stomach, Kidneys) and trauma terms like Laceration, Contusion, and Concussion.' },
  { id: 'unit5', number: 5, title: 'Parts of the Body 2: Clinic Dialogue', subtitle: 'Injury Assessment & Consultation', description: 'Practice doctor-patient dialogues regarding localized pain, joint sprains, and medical charting.' },
  { id: 'unit6', number: 6, title: 'Parts of the Body 3: Patient Assessment', subtitle: 'Facial Trauma Case Study', description: 'Evaluate facial injuries (lips, cheeks, forehead, jaw, ears), read patient charts, and determine stitch requirements.' },
  { id: 'unit7', number: 7, title: 'Respiratory System', subtitle: 'Asthma & Emphysema', description: 'Study respiratory conditions, bronchial tubes, alveoli, inhalation/exhalation, and chest X-ray consultations.' },
  { id: 'unit8', number: 8, title: 'Circulatory System', subtitle: 'Heart Anatomy & Blood Flow', description: 'Understand cardiac chambers, the Aorta, Vena Cava, oxygenated blood flow, and blood pressure.' },
  { id: 'unit9', number: 9, title: 'Digestive System', subtitle: 'Abdominal Pain & Colonoscopy', description: 'Analyze digestive organs (esophagus, stomach, small/large intestine, colon, appendix) and colonoscopy procedures.' },
  { id: 'unit10', number: 10, title: 'First Aid', subtitle: 'Emergency Response & Burns', description: 'Practice basic first aid steps, CPR, rescue breathing, shock prevention, and burn care.' },
  { id: 'unit11', number: 11, title: 'Common Abbreviations', subtitle: 'Clinical Shorthand & Vitals', description: 'Decode essential medical abbreviations: BP, HR, T, c/o, SOB, WNL, o/e, Dx, HTN, Rx, and XR.' },
  { id: 'unit12', number: 12, title: 'Measurements', subtitle: 'Dosage Units & Prescriptions', description: 'Read medication lists and understand units like mEq, ml, drops (gtt), and daily frequencies.' },
  { id: 'unit13', number: 13, title: 'Administering Medication', subtitle: 'Medication Routes & 5 Rights', description: 'Distinguish routes: I.V. (intravenous), Subcutaneous, Sublingual, and Topical applications.' },
  { id: 'unit14', number: 14, title: 'Describing Frequency', subtitle: 'Dosing Schedules', description: 'Master dosage timing: before/after meals, at bedtime, once/twice/three times daily.' },
  { id: 'unit15', number: 15, title: 'Maintaining Hygiene', subtitle: 'Infection Control & Sanitize', description: 'Follow 4 key habits for clinical hygiene: hand sanitization, facemasks, bacteria control, and sterile technique.' }
];

// Unit 1 Data
export const unit1Dialogue: DialogueLine[] = [
  { speaker: "Doctor", text: "Well, Mary, other than that rash, you're healthy.", gender: 'male' },
  { speaker: "Patient", text: "Okay, Doctor. What should I do about it?", gender: 'female' },
  { speaker: "Doctor", text: "I want you to go to dermatology. Make an appointment for them to look at it.", gender: 'male' },
  { speaker: "Patient", text: "Where's that department?", gender: 'female' },
  { speaker: "Doctor", text: "It's on the third floor. Turn right when you pass the radiology department.", gender: 'male' },
  { speaker: "Patient", text: "Great, I'll head up there now.", gender: 'female' },
  { speaker: "Doctor", text: "But first, you should refill your prescription at the pharmacy.", gender: 'male' },
  { speaker: "Patient", text: "The pharmacy is downstairs, right?", gender: 'female' },
  { speaker: "Doctor", text: "Yes, next to the emergency room.", gender: 'male' }
];

export const unit1Mcq: McQuestion[] = [
  {
    id: 'u1-1',
    prompt: '1. Where is the dermatology department?',
    options: [
      { val: 'A', label: 'A. downstairs' },
      { val: 'B', label: 'B. on the third floor' },
      { val: 'C', label: 'C. past the pharmacy' },
      { val: 'D', label: 'D. next to the emergency room' }
    ],
    correctVal: 'B'
  },
  {
    id: 'u1-2',
    prompt: '2. What will the woman likely do next?',
    options: [
      { val: 'A', label: 'A. visit the pharmacy' },
      { val: 'B', label: 'B. go to the emergency room' },
      { val: 'C', label: 'C. make a radiology appointment' },
      { val: 'D', label: 'D. go to the dermatology department' }
    ],
    correctVal: 'A'
  }
];

export const unit1Form: FormCheckField[] = [
  { key: 'firstStop', label: 'First stop:', correctValue: 'pharmacy', placeholder: 'Where to go first?' },
  { key: 'location1', label: 'Location:', correctValue: 'downstairs', placeholder: 'Where is it?' },
  { key: 'reason1', label: 'Reason:', correctValue: 'prescription', placeholder: 'Why go there?' },
  { key: 'secondStop', label: 'Second stop:', correctValue: 'dermatology', placeholder: 'Where to go second?' },
  { key: 'location2', label: 'Location:', correctValue: 'third floor', placeholder: 'Where is it?' },
  { key: 'reason2', label: 'Reason:', correctValue: 'rash', placeholder: 'Why go there?' }
];

// Unit 2 Data
export const unit2Dialogue: DialogueLine[] = [
  { speaker: "Nurse", text: "Dr. McNeil, could you come over here please?", gender: 'female' },
  { speaker: "Doctor", text: "Sure, Carol. What do you need?", gender: 'male' },
  { speaker: "Nurse", text: "I just took Ms. Greyson's blood pressure. It's one fifty over ninety-two.", gender: 'female' },
  { speaker: "Doctor", text: "Hmm. That's high too.", gender: 'male' },
  { speaker: "Nurse", text: "Yes, I noticed.", gender: 'female' },
  { speaker: "Doctor", text: "Who's her cardiologist?", gender: 'male' },
  { speaker: "Nurse", text: "Her chart says it's Dr. Sartin.", gender: 'female' },
  { speaker: "Doctor", text: "He'll want to see this.", gender: 'male' },
  { speaker: "Nurse", text: "I'll let his office know to set up an appointment.", gender: 'female' },
  { speaker: "Doctor", text: "Good idea. Thanks for consulting me.", gender: 'male' }
];

export const unit2Mcq: McQuestion[] = [
  {
    id: 'u2-1',
    prompt: '1. What is the main idea of the conversation?',
    options: [
      { val: 'A', label: "A. a patient's appointment" },
      { val: 'B', label: "B. a patient's missing chart" },
      { val: 'C', label: "C. a patient's blood pressure" },
      { val: 'D', label: "D. a patient's general practitioner" }
    ],
    correctVal: 'C'
  },
  {
    id: 'u2-2',
    prompt: '2. What will the woman likely do next?',
    options: [
      { val: 'A', label: 'A. examine the patient' },
      { val: 'B', label: "B. call the cardiologist's office" },
      { val: 'C', label: "C. take the patient's blood pressure" },
      { val: 'D', label: "D. lead the man to the patient's room" }
    ],
    correctVal: 'B'
  }
];

export const unit2StaffMcq: McQuestion[] = [
  {
    id: 'u2s-1',
    prompt: '1. The radiologist / pharmacist has prepared the X-rays.',
    options: [{ val: 'A', label: 'A. radiologist' }, { val: 'B', label: 'B. pharmacist' }],
    correctVal: 'A'
  },
  {
    id: 'u2s-2',
    prompt: '2. The lab technician / pediatrician is checking on the three-year-old.',
    options: [{ val: 'A', label: 'A. lab technician' }, { val: 'B', label: 'B. pediatrician' }],
    correctVal: 'B'
  },
  {
    id: 'u2s-3',
    prompt: '3. A great obstetrician / cardiologist treated me after my heart attack.',
    options: [{ val: 'A', label: 'A. obstetrician' }, { val: 'B', label: 'B. cardiologist' }],
    correctVal: 'B'
  },
  {
    id: 'u2s-4',
    prompt: '4. The anesthesiologist / obstetrician says the baby is doing fine.',
    options: [{ val: 'A', label: 'A. anesthesiologist' }, { val: 'B', label: 'B. obstetrician' }],
    correctVal: 'B'
  },
  {
    id: 'u2s-5',
    prompt: '5. Dr. Brown is a famous transplant surgeon / nurse.',
    options: [{ val: 'A', label: 'A. transplant surgeon' }, { val: 'B', label: 'B. nurse' }],
    correctVal: 'A'
  }
];

// Unit 3 Data
export const unit3Dialogue: DialogueLine[] = [
  { speaker: "Nurse 1", text: "Gary, have you done your supply checks for the day?", gender: 'female' },
  { speaker: "Nurse 2", text: "Yes, I just finished them up.", gender: 'male' },
  { speaker: "Nurse 1", text: "Are we out of latex gloves?", gender: 'female' },
  { speaker: "Nurse 2", text: "Yes, we need more in exam rooms 1 and 3.", gender: 'male' },
  { speaker: "Nurse 1", text: "Okay. What about syringes?", gender: 'female' },
  { speaker: "Nurse 2", text: "There are no syringes left in the storage closet.", gender: 'male' },
  { speaker: "Nurse 1", text: "Okay, I'll have to order some of those. That reminds me, don't forget to empty the sharps containers before you leave.", gender: 'female' },
  { speaker: "Nurse 2", text: "Will do.", gender: 'male' }
];

export const unit3Mcq: McQuestion[] = [
  {
    id: 'u3-1',
    prompt: '1. What are the speakers mainly talking about?',
    options: [
      { val: 'A', label: 'A. ways to use less supplies' },
      { val: 'B', label: 'B. how to organize the storage closet' },
      { val: 'C', label: 'C. supplies that need to be replaced' },
      { val: 'D', label: 'D. how to properly dispose of syringes' }
    ],
    correctVal: 'C'
  },
  {
    id: 'u3-2',
    prompt: '2. What will the man likely do next?',
    options: [
      { val: 'A', label: 'A. empty the sharps containers' },
      { val: 'B', label: 'B. check the exam rooms' },
      { val: 'C', label: 'C. find new latex gloves' },
      { val: 'D', label: 'D. order more syringes' }
    ],
    correctVal: 'A'
  }
];

export const unit3Form: FormCheckField[] = [
  { key: 'rooms', label: 'Exam Rooms (Gloves):', correctValue: '1 and 3', placeholder: 'Which rooms?' },
  { key: 'item1', label: 'Item 1:', correctValue: 'latex gloves', placeholder: 'What to order?' },
  { key: 'item2', label: 'Item 2:', correctValue: 'syringes', placeholder: 'What to order?' },
  { key: 'notes', label: 'Notes / Reminders:', correctValue: 'sharps containers', placeholder: 'What to empty?' }
];

// Unit 4 Data
export const unit4Matching: MatchingPair[] = [
  { id: 'u4-1', word: '1. Trauma', definition: 'C. Severe physical injury' },
  { id: 'u4-2', word: '2. Laceration', definition: 'D. Deep cut on the arm' },
  { id: 'u4-3', word: '3. Contusion', definition: 'A. Bruise on the chest' },
  { id: 'u4-4', word: '4. Concussion', definition: 'B. Brain injury from impact' }
];

// Unit 5 Data
export const unit5Dialogue: DialogueLine[] = [
  { speaker: "Doctor", text: "What's the problem, Tommy?", gender: 'female' },
  { speaker: "Patient", text: "My arm really hurts.", gender: 'male' },
  { speaker: "Doctor", text: "I see. Where exactly does it hurt?", gender: 'female' },
  { speaker: "Patient", text: "Everywhere, but especially the elbow.", gender: 'male' },
  { speaker: "Doctor", text: "Okay. Do you know what happened to make it hurt?", gender: 'female' },
  { speaker: "Patient", text: "I was playing soccer and fell.", gender: 'male' },
  { speaker: "Doctor", text: "Yeah, that's likely the problem. Does it hurt anywhere else?", gender: 'female' },
  { speaker: "Patient", text: "No, just my arm.", gender: 'male' },
  { speaker: "Doctor", text: "Okay. I think it's just an elbow sprain, but we'll take some X-rays to make sure.", gender: 'female' }
];

export const unit5Mcq: McQuestion[] = [
  {
    id: 'u5-1',
    prompt: '1. What injury does the man likely have?',
    options: [
      { val: 'A', label: 'A. broken wrist' },
      { val: 'B', label: 'B. knee sprain' },
      { val: 'C', label: 'C. broken arm' },
      { val: 'D', label: 'D. elbow sprain' }
    ],
    correctVal: 'D'
  },
  {
    id: 'u5-2',
    prompt: '2. What does the doctor suggest happens next?',
    options: [
      { val: 'A', label: 'A. wrap the injured area' },
      { val: 'B', label: 'B. give the man some medicine' },
      { val: 'C', label: 'C. have the man get an X-ray' },
      { val: 'D', label: 'D. ask how the man was injured' }
    ],
    correctVal: 'C'
  }
];

export const unit5ChartForm: FormCheckField[] = [
  { key: 'patient', label: 'Patient:', correctValue: 'Tommy Jones', placeholder: 'Patient Name' },
  { key: 'symptoms', label: 'Symptoms:', correctValue: 'arm hurts', placeholder: 'What are the symptoms?' },
  { key: 'cause', label: 'Injury Cause:', correctValue: 'playing soccer', placeholder: 'How did it happen?' },
  { key: 'nextStep', label: 'Next Step:', correctValue: 'X-rays', placeholder: 'What is the next step?' }
];

// Unit 6 Data
export const unit6Reading = `Patient Name: Molly Roberts | Sex: Female | Age: 14
Primary Physician: Dr. Joseph Nelson
Parent/Guardian Signature: Pamela Roberts | Home Phone: 555-8889
How did injuries occur? Bicycle accident

Describe injuries: The patient has no severe head trauma. There are minor scrapes on the face and a small bruise on her jaw. The patient has one deep cut on the forehead. There are two minor cuts between the right eye and eyebrow. The nose appears bruised and the upper lip is bloody and swollen. There are scrapes on her left cheek near the left ear.`;

export const unit6Dialogue: DialogueLine[] = [
  { speaker: "Nurse", text: "Hi, Dr. Stevens. I just saw the patient in room seven.", gender: 'male' },
  { speaker: "Doctor", text: "Ah, yes. How is she doing?", gender: 'female' },
  { speaker: "Nurse", text: "She has several injuries. Most are just scrapes.", gender: 'male' },
  { speaker: "Doctor", text: "Okay. Where are the scrapes exactly?", gender: 'female' },
  { speaker: "Nurse", text: "There are a few above the lips.", gender: 'male' },
  { speaker: "Doctor", text: "Above the eyebrow?", gender: 'female' },
  { speaker: "Nurse", text: "Above the eyebrow. On the forehead.", gender: 'male' },
  { speaker: "Doctor", text: "I see. Is that all?", gender: 'female' },
  { speaker: "Nurse", text: "No. There is a deep wound near her ear that looks serious. She may need stitches.", gender: 'male' },
  { speaker: "Doctor", text: "Thanks, Ben. I'll take a look.", gender: 'female' }
];

export const unit6ReadingMcq: McQuestion[] = [
  {
    id: 'u6r-1',
    prompt: '1. What is the purpose of the document?',
    options: [
      { val: 'A', label: "A. to list the patient's medical history" },
      { val: 'B', label: "B. to report where facial injuries are located" },
      { val: 'C', label: "C. to explain how to treat the patient's injuries" },
      { val: 'D', label: "D. to describe how the patient's injuries have healed" }
    ],
    correctVal: 'B'
  },
  {
    id: 'u6r-2',
    prompt: '2. The patient has injuries in all of the following areas except',
    options: [
      { val: 'A', label: 'A. her cheek.' },
      { val: 'B', label: 'B. her jaw.' },
      { val: 'C', label: 'C. her head.' },
      { val: 'D', label: 'D. her lips.' }
    ],
    correctVal: 'C'
  },
  {
    id: 'u6r-3',
    prompt: '3. Which body parts are bruised?',
    options: [
      { val: 'A', label: 'A. eyebrow and jaw' },
      { val: 'B', label: 'B. nose and jaw' },
      { val: 'C', label: 'C. cheek and nose' },
      { val: 'D', label: 'D. cheek and ear' }
    ],
    correctVal: 'B'
  }
];

export const unit6Tf: TrueFalseQuestion[] = [
  { id: 'q5', statement: '1. The patient has scrapes below the lips.', correctAnswer: false },
  { id: 'q6', statement: '2. The patient has no injuries on her forehead.', correctAnswer: false },
  { id: 'q7', statement: "3. The wound near the patient's ear may be a serious injury.", correctAnswer: true }
];

export const unit6Form: FormCheckField[] = [
  { key: 'head', label: 'Head:', correctValue: 'no severe', placeholder: 'Condition?' },
  { key: 'face', label: 'Face:', correctValue: 'scrapes', placeholder: 'Condition?' },
  { key: 'forehead', label: 'Forehead:', correctValue: 'deep cut', placeholder: 'Condition?' },
  { key: 'ears', label: 'Ears:', correctValue: 'deep wound', placeholder: 'Condition?' },
  { key: 'mouth', label: 'Mouth:', correctValue: 'bloody', placeholder: 'Condition?' }
];

// Unit 7 Data
export const unit7Reading = `Illnesses of the Respiratory System:
Asthma - Asthma is a chronic disease of the lungs. It involves inflammation of the bronchial tubes and other airways. This causes wheezing, coughing, and difficulty breathing. One way to treat asthma is to inhale medicine using an inhaler.

Emphysema - Emphysema is a progressive respiratory disease. It is the result of bronchial tube damage. In emphysema, the alveoli lose their shape and functionality when the person exhales. As a result, less oxygen is allowed to enter the bloodstream. Smoking tobacco is one of the most common causes of emphysema.`;

export const unit7Dialogue: DialogueLine[] = [
  { speaker: "Doctor", text: "Good morning, Mrs. Simmons. I've taken a look at your chest x-rays.", gender: 'male' },
  { speaker: "Patient", text: "Yes. And what did you find?", gender: 'female' },
  { speaker: "Doctor", text: "I'm afraid it appears to be emphysema.", gender: 'male' },
  { speaker: "Patient", text: "Oh really? I thought it was just my asthma acting up.", gender: 'female' },
  { speaker: "Doctor", text: "Well, you've had asthma for years. But this is an entirely new illness.", gender: 'male' },
  { speaker: "Patient", text: "Can it be cured?", gender: 'female' },
  { speaker: "Doctor", text: "Unfortunately, emphysema is incurable. But there are treatments that can slow its progression.", gender: 'male' },
  { speaker: "Patient", text: "I hope they work. I just want to be able to breathe well.", gender: 'female' }
];

export const unit7Mcq: McQuestion[] = [
  {
    id: 'u7-1',
    prompt: '1. What is the main topic of the passage?',
    options: [
      { val: 'A', label: 'A. comparing treatments of respiratory illnesses' },
      { val: 'B', label: 'B. defining two types of respiratory illnesses' },
      { val: 'C', label: 'C. categorizing parts of the respiratory system' },
      { val: 'D', label: 'D. explaining how oxygen enters the blood' }
    ],
    correctVal: 'B'
  },
  {
    id: 'u7-2',
    prompt: '2. Which of the following is NOT a symptom of asthma?',
    options: [
      { val: 'A', label: 'A. wheezing' },
      { val: 'B', label: 'B. coughing' },
      { val: 'C', label: 'C. inflamed bronchial tubes' },
      { val: 'D', label: 'D. excessive oxygen entering the blood' }
    ],
    correctVal: 'D'
  },
  {
    id: 'u7-3',
    prompt: '3. When do alveoli lose their shape in a person with emphysema?',
    options: [
      { val: 'A', label: 'A. when the person exhales' },
      { val: 'B', label: 'B. when the person inhales' },
      { val: 'C', label: 'C. when bronchial tubes become inflamed' },
      { val: 'D', label: 'D. when the person takes medicine' }
    ],
    correctVal: 'A'
  }
];

export const unit7Tf: TrueFalseQuestion[] = [
  { id: 'q8', statement: '1. The woman has had asthma for years.', correctAnswer: true },
  { id: 'q9', statement: "2. The woman's new illness is curable.", correctAnswer: false },
  { id: 'q10', statement: '3. The man writes the woman a prescription.', correctAnswer: true }
];

export const unit7Form: FormCheckField[] = [
  { key: 'doctor', label: 'Doctor:', correctValue: 'Dr. McNeil', placeholder: 'Doctor Name' },
  { key: 'patient', label: 'Patient Name:', correctValue: 'Mrs. Simmons', placeholder: 'Patient Name' },
  { key: 'dx', label: 'Diagnosis:', correctValue: 'emphysema', placeholder: 'What is the diagnosis?' },
  { key: 'rx', label: 'Prescription:', correctValue: 'treatments', placeholder: 'What is prescribed?' }
];

// Unit 8 Data
export const unit8Tf: TrueFalseQuestion[] = [
  { id: 'q3', statement: '1. The Aorta pumps oxygenated blood to the rest of the body.', correctAnswer: true },
  { id: 'q4', statement: '2. The Vena Cava carries blood away from the heart.', correctAnswer: false }
];

// Unit 9 Data
export const unit9Reading = `Dear Dr. Diane:
I've had persistent pains for two days. At first there was a dull stomach pain. Lately the pain has become sharper. I'm a little stressed out because of family and work. Friends say it might be an ulcer. Is it that serious?
- Painful in PA

Dear Painful in PA:
Always take persistent pains seriously. Persistent pain could mean an ulcer. Pain between the heart and stomach might mean an esophagus problem. Pain lower in the abdomen could mean appendicitis. The appendix is between the small intestine and large intestine. It sometimes becomes inflamed, and causes real problems. It's part of the digestive system. But its function is unknown and it can be removed without any consequences. Your doctor may want to perform a colonoscopy. That will check your colon and intestines for any serious problems.
- Dr. Diane`;

export const unit9Dialogue: DialogueLine[] = [
  { speaker: "Doctor", text: "Hi Mr. Harvey. You're here because of the stomach pain. Is that right?", gender: 'female' },
  { speaker: "Patient", text: "Yeah. It's the same pain as a week ago.", gender: 'male' },
  { speaker: "Doctor", text: "All right. You know, we're probably going to schedule a colonoscopy.", gender: 'female' },
  { speaker: "Patient", text: "Really? Do you think it's necessary?", gender: 'male' },
  { speaker: "Doctor", text: "It's a standard procedure if you're having persistent lower abdominal pains. We should check for any problems.", gender: 'female' },
  { speaker: "Patient", text: "Okay. You have me convinced. What needs to be done?", gender: 'male' },
  { speaker: "Doctor", text: "Briefly, we'll insert a fiber-optic camera into the rectum. While the camera is being withdrawn, we'll find the problem.", gender: 'female' },
  { speaker: "Patient", text: "All right. Better safe than sorry.", gender: 'male' }
];

export const unit9Mcq: McQuestion[] = [
  {
    id: 'u9-1',
    prompt: '1. What does the man write to the doctor about?',
    options: [
      { val: 'A', label: 'A. His ulcer will not heal.' },
      { val: 'B', label: 'B. His esophagus is burning.' },
      { val: 'C', label: 'C. He has increasing stomach pain.' },
      { val: 'D', label: 'D. He is concerned about a colonoscopy.' }
    ],
    correctVal: 'C'
  },
  {
    id: 'u9-2',
    prompt: '2. Which of the following is NOT a possible cause of the problem?',
    options: [
      { val: 'A', label: 'A. an ulcer' },
      { val: 'B', label: 'B. appendicitis' },
      { val: 'C', label: 'C. an irritated colon' },
      { val: 'D', label: 'D. an inflamed small intestine' }
    ],
    correctVal: 'D'
  },
  {
    id: 'u9-3',
    prompt: '3. Why does the doctor say pain in the stomach should be taken seriously?',
    options: [
      { val: 'A', label: 'A. The problem could spread.' },
      { val: 'B', label: 'B. The pain could have several causes.' },
      { val: 'C', label: 'C. The man could die from the condition.' },
      { val: 'D', label: 'D. The treatment could take weeks to work.' }
    ],
    correctVal: 'B'
  }
];

export const unit9Tf: TrueFalseQuestion[] = [
  { id: 'q11', statement: '1. The man is experiencing a new pain.', correctAnswer: false },
  { id: 'q12', statement: '2. The woman suggests that the man get a colonoscopy.', correctAnswer: true },
  { id: 'q13', statement: '3. The man asks to delay the next procedure.', correctAnswer: false }
];

export const unit9MemoForm: FormCheckField[] = [
  { key: 'patient', label: 'Patient Name:', correctValue: 'Mr. Harvey', placeholder: 'Patient Name' },
  { key: 'date', label: 'Date:', correctValue: '10/24', placeholder: 'Date' },
  { key: 'problem', label: 'Description of problem:', correctValue: 'stomach pain', placeholder: 'What is the problem?' },
  { key: 'suggestions', label: 'Suggestions:', correctValue: 'colonoscopy', placeholder: 'What is suggested?' }
];

// Unit 10 Data
export const unit10Reading = `Basic FIRST AID Techniques:
In a medical emergency, always call for assistance first. The following are basic steps to take to help an injury victim before medical help arrives.
Assess the victim's condition. Give him or her plenty of space. Prevent shock by elevating the legs and covering the victim.
Apply pressure to lacerations or other open wounds to stop bleeding. If bleeding has stopped, wounds should be cleaned and wrapped in a bandage. Cool minor burns with running water.
If the victim's pulse or breathing has stopped, CPR or rescue breathing can be performed. Be sure to clear the victim's airway before rescue breathing is carried out.`;

export const unit10Dialogue: DialogueLine[] = [
  { speaker: "Doctor", text: "Hello, Bill. What brings you in today?", gender: 'female' },
  { speaker: "Patient", text: "My finger really hurts.", gender: 'male' },
  { speaker: "Doctor", text: "Let me take a look. Yes, it's all red with a blister. What happened?", gender: 'female' },
  { speaker: "Patient", text: "I touched a hot stove.", gender: 'male' },
  { speaker: "Doctor", text: "I see. Did anyone provide first aid?", gender: 'female' },
  { speaker: "Patient", text: "Yeah, I ran cold water over it.", gender: 'male' },
  { speaker: "Doctor", text: "Well, it probably helped. It will heal in a few days. Just put aloe vera on it.", gender: 'female' },
  { speaker: "Patient", text: "Thank you, Doctor. I'll try to be more careful.", gender: 'male' }
];

export const unit10Mcq: McQuestion[] = [
  {
    id: 'u10-1',
    prompt: '1. What is the conversation mainly about?',
    options: [
      { val: 'A', label: 'A. treating a burn' },
      { val: 'B', label: 'B. teaching first aid' },
      { val: 'C', label: 'C. healing a cut finger' },
      { val: 'D', label: 'D. removing a bandage' }
    ],
    correctVal: 'A'
  },
  {
    id: 'u10-2',
    prompt: '2. What will the woman likely do next?',
    options: [
      { val: 'A', label: 'A. cover the injury' },
      { val: 'B', label: 'B. clean the laceration' },
      { val: 'C', label: 'C. remove the bandage' },
      { val: 'D', label: 'D. apply pressure to the cut' }
    ],
    correctVal: 'A'
  }
];

export const unit10Tf: TrueFalseQuestion[] = [
  { id: 'q14', statement: '1. Bleeding wounds should be wrapped with a bandage immediately without cleaning.', correctAnswer: false },
  { id: 'q15', statement: '2. Use running water to cool burns.', correctAnswer: true },
  { id: 'q16', statement: "3. Rescue breathing can clear a victim's airway automatically.", correctAnswer: false }
];

export const unit10ChartForm: FormCheckField[] = [
  { key: 'patient', label: 'Patient:', correctValue: 'Bill', placeholder: 'Patient Name' },
  { key: 'symptoms', label: 'Symptoms:', correctValue: 'red', placeholder: 'What are the symptoms?' },
  { key: 'cause', label: 'Cause:', correctValue: 'hot stove', placeholder: 'What caused it?' },
  { key: 'treatment', label: 'Treatment:', correctValue: 'aloe vera', placeholder: 'What is the treatment?' }
];

// Unit 11 Data
export const unit11Reading = `PATIENT EVALUATION
Date: April 12 | Patient Name: Christine Gordon
ID Number: 6612431 | Sex: Female
Physician: Harold Downs MD | Attending Nurse: Susan Smith, RN
Time: 23:15 | Patient Condition: Stable

Patient Vital Signs:
T: 100.6 degrees Fahrenheit, as taken by oral thermometer
HR: 81 beats per minute
BP: 140/90
Respiration: Patient c/o SOB.

Notes:
XR shows no acute lung disease. Blood sugar levels are WNL. O/e patient appears to have high levels of anxiety. The patient is a smoker and has a high stress profession/lifestyle.

Dx: The patient likely has HTN. But further testing and lifestyle analysis will be required. Rx options will include diet/lifestyle adjustment and medicine.`;

export const unit11Dialogue: DialogueLine[] = [
  { speaker: "Nurse 1", text: "Hey, Susan. Can you take a look at these notes from Dr. Downing? I just can't make them out.", gender: 'male' },
  { speaker: "Nurse 2", text: "It is pretty messy sometimes. Let me see.", gender: 'female' },
  { speaker: "Nurse 1", text: "Look. Is this SOB or o/e?", gender: 'male' },
  { speaker: "Nurse 2", text: "It's hard to tell. But I think it says, 'patient c/o shortness of breath.'", gender: 'female' },
  { speaker: "Nurse 1", text: "Ah. That makes sense. I can see it now. And this is the Dx here?", gender: 'male' },
  { speaker: "Nurse 2", text: "Yes. It says, Dx HTN.", gender: 'female' },
  { speaker: "Nurse 1", text: "So the patient has hypertension?", gender: 'male' },
  { speaker: "Nurse 2", text: "That's right.", gender: 'female' }
];

export const unit11Mcq: McQuestion[] = [
  {
    id: 'u11-1',
    prompt: '1. Why does the man ask the woman for help?',
    options: [
      { val: 'A', label: "A. He cannot read the doctor's writing." },
      { val: 'B', label: "B. He does not know the patient's condition." },
      { val: 'C', label: 'C. He needs her authorization for a prescription.' },
      { val: 'D', label: 'D. He had not seen one of the abbreviations before.' }
    ],
    correctVal: 'A'
  },
  {
    id: 'u11-2',
    prompt: '2. What does the note say?',
    options: [
      { val: 'A', label: "A. the patient's hypertension has gone away" },
      { val: 'B', label: 'B. the patient complains of muscle pain' },
      { val: 'C', label: 'C. the patient complains of shortness of breath' },
      { val: 'D', label: 'D. the patient is diagnosed with asthma' }
    ],
    correctVal: 'C'
  }
];

export const unit11Tf: TrueFalseQuestion[] = [
  { id: 'q17', statement: '1. The patient shows signs of acute lung disease.', correctAnswer: false },
  { id: 'q18', statement: '2. The doctor doubts that the patient has HTN.', correctAnswer: false },
  { id: 'q19', statement: '3. The patient complains of high anxiety.', correctAnswer: false }
];

export const unit11Form: FormCheckField[] = [
  { key: 'dr', label: 'Dr.:', correctValue: 'Dr. Downing', placeholder: 'Doctor Name' },
  { key: 'patient', label: 'Patient Name:', correctValue: 'Christine Gordon', placeholder: 'Patient Name' },
  { key: 'date', label: 'Date:', correctValue: 'April 12', placeholder: 'Date' },
  { key: 'temp', label: 'T:', correctValue: '100.6', placeholder: 'Temperature' },
  { key: 'hr', label: 'HR:', correctValue: '81', placeholder: 'Heart Rate' },
  { key: 'bp', label: 'BP:', correctValue: '140/90', placeholder: 'Blood Pressure' },
  { key: 'resp', label: 'Respiration:', correctValue: 'SOB', placeholder: 'Respiration' },
  { key: 'dx', label: 'Dx:', correctValue: 'HTN', placeholder: 'Diagnosis' }
];

// Unit 12 Data
export const unit12Mcq: McQuestion[] = [
  {
    id: 'u12-1',
    prompt: '1. How much KCl does Pascale, D. take?',
    options: [
      { val: 'A', label: 'A. 40 mEq' },
      { val: 'B', label: 'B. 1 drop' },
      { val: 'C', label: 'C. 100 ml' }
    ],
    correctVal: 'A'
  },
  {
    id: 'u12-2',
    prompt: "2. What measurement is used for Holmes, F.'s medication?",
    options: [
      { val: 'A', label: 'A. milliequivalents (mEq)' },
      { val: 'B', label: 'B. milliliters (ml)' },
      { val: 'C', label: 'C. drops' }
    ],
    correctVal: 'C'
  }
];
