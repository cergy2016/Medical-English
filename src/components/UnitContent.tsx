import React, { useState, useEffect } from 'react';
import { UnitId, DialogueLine, FormCheckField, McQuestion, TrueFalseQuestion, MatchingPair } from '../types';
import {
  unitsList,
  unit1Dialogue, unit1Mcq, unit1Form,
  unit2Dialogue, unit2Mcq, unit2StaffMcq,
  unit3Dialogue, unit3Mcq, unit3Form,
  unit4Matching,
  unit5Dialogue, unit5Mcq, unit5ChartForm,
  unit6Reading, unit6Dialogue, unit6ReadingMcq, unit6Tf, unit6Form,
  unit7Reading, unit7Dialogue, unit7Mcq, unit7Tf, unit7Form,
  unit8Tf,
  unit9Reading, unit9Dialogue, unit9Mcq, unit9Tf, unit9MemoForm,
  unit10Reading, unit10Dialogue, unit10Mcq, unit10Tf, unit10ChartForm,
  unit11Reading, unit11Dialogue, unit11Mcq, unit11Tf, unit11Form,
  unit12Mcq
} from '../data/unitsData';
import { speechEngine } from '../services/speechSynthesis';
import heroBannerImg from '../assets/images/medical_hero_banner_1786390505516.jpg';
import floorPlanImg from '../assets/images/hospital_floorplan_illustration_1786390517078.jpg';
import equipmentImg from '../assets/images/medical_equipment_collection_1786390527778.jpg';
import organsImg from '../assets/images/anatomical_organs_diagram_1786390537141.jpg';
import bodyPartsRealisticImg from '../assets/images/realistic_human_body_parts_1786390798368.jpg';
import respiratoryDiagramImg from '../assets/images/respiratory_system_diagram_1786391172003.jpg';
import cardiovascularHeartImg from '../assets/images/cardiovascular_heart_diagram_1786391184077.jpg';
import abdominalDigestiveImg from '../assets/images/abdominal_digestive_diagram_1786391201015.jpg';

interface UnitContentProps {
  unitId: UnitId;
  onCompleteUnit: (unitId: string) => void;
  showToast: (msg: string) => void;
}

export const UnitContent: React.FC<UnitContentProps> = ({ unitId, onCompleteUnit, showToast }) => {
  const currentUnitInfo = unitsList.find((u) => u.id === unitId) || unitsList[0];

  // Global Audio Dialogue Player state
  const [activeDialogueIndex, setActiveDialogueIndex] = useState<number | null>(null);
  const [isPlayingDialogue, setIsPlayingDialogue] = useState(false);
  const [dialogueStopFn, setDialogueStopFn] = useState<(() => void) | null>(null);
  const [readingTextId, setReadingTextId] = useState<string | null>(null);

  // Full Screen Image Lightbox state
  const [fullScreenImage, setFullScreenImage] = useState<{ src: string; title: string } | null>(null);
  const [imageZoomLevel, setImageZoomLevel] = useState<number>(1);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullScreenImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const unsubscribe = speechEngine.subscribe((speaking) => {
      if (!speaking) {
        setIsPlayingDialogue(false);
        setActiveDialogueIndex(null);
        setReadingTextId(null);
        setDialogueStopFn(null);
      }
    });
    return () => unsubscribe();
  }, []);

  // Unit 1 Floor plan state
  const [selectedDept, setSelectedDept] = useState({
    name: 'Interactive Floor Plan',
    desc: 'Hover or click on the rooms in the floor plan to learn about each department.',
  });

  // Unit 2 Staff Directory state
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);

  // Unit 3 Flip Cards state
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  // Unit 4 Organ Map state
  const [selectedOrgan, setSelectedOrgan] = useState<{ name: string; info: string } | null>(null);
  const [selectedBodyPart, setSelectedBodyPart] = useState<{ name: string; term: string; desc: string; category: string } | null>({
    name: 'Head & Cranium',
    term: 'Cranium / Cephalic Region',
    desc: 'Encloses the brain and major sensory organs (eyes, ears, nose, tongue). Clinical term: Cephalic.',
    category: 'Head & Neck',
  });

  // Drop-Zone Fill-in-the-Blank states (selected word from word bank)
  const [selectedBankWord, setSelectedBankWord] = useState<string | null>(null);
  const [zoneValues, setZoneValues] = useState<Record<string, string>>({});
  const [zoneStatus, setZoneValuesStatus] = useState<Record<string, boolean>>({});

  // MCQ User Answers
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>({});

  // True / False User Answers
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});

  // Dropdown Answers
  const [dropdownAnswers, setDropdownAnswers] = useState<Record<string, string>>({});

  // Form Check State
  const [formInputs, setFormInputs] = useState<Record<string, string>>({});
  const [formCheckResults, setFormCheckResults] = useState<Record<string, boolean>>({});

  // Matching Pair state
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, boolean>>({});

  // TTS helper for reading passages or short text
  const handleSpeakText = (text: string, id: string = 'passage') => {
    if (readingTextId === id && speechEngine.getIsSpeaking()) {
      speechEngine.stop();
      setReadingTextId(null);
      showToast('Audio narration stopped.');
      return;
    }

    setReadingTextId(id);
    showToast('Playing audio narration...');
    speechEngine.speakText(text, 'female', () => {
      setReadingTextId(null);
    }, id);
  };

  // Dialogue Player toggle
  const handleToggleDialogue = (sequence: DialogueLine[]) => {
    if (isPlayingDialogue) {
      if (dialogueStopFn) dialogueStopFn();
      setIsPlayingDialogue(false);
      setActiveDialogueIndex(null);
      setDialogueStopFn(null);
      showToast('Dialogue stopped.');
    } else {
      setIsPlayingDialogue(true);
      showToast('Starting dual-voice audio dialogue...');
      const player = speechEngine.playDialogueSequence(
        sequence,
        (index) => setActiveDialogueIndex(index),
        () => {
          setIsPlayingDialogue(false);
          setActiveDialogueIndex(null);
          setDialogueStopFn(null);
          showToast('Dialogue finished.');
        }
      );
      setDialogueStopFn(() => player.stop);
    }
  };

  // Drop-zone word bank click
  const handleZoneClick = (zoneId: string, correctWord: string) => {
    if (!selectedBankWord) {
      showToast('Select a word from the bank below first!');
      return;
    }

    setZoneValues((prev) => ({ ...prev, [zoneId]: selectedBankWord }));
    if (selectedBankWord.toLowerCase().trim() === correctWord.toLowerCase().trim()) {
      setZoneValuesStatus((prev) => ({ ...prev, [zoneId]: true }));
      showToast('Correct! Great listening.');
    } else {
      setZoneValuesStatus((prev) => ({ ...prev, [zoneId]: false }));
      showToast('Incorrect word placement. Try another.');
      setTimeout(() => {
        setZoneValues((prev) => ({ ...prev, [zoneId]: '' }));
      }, 1000);
    }
    setSelectedBankWord(null);
  };

  // Form check helper
  const handleCheckForm = (fields: FormCheckField[], formPrefix: string) => {
    let allCorrect = true;
    const results: Record<string, boolean> = {};

    fields.forEach((f) => {
      const userVal = (formInputs[`${formPrefix}_${f.key}`] || '').toLowerCase().trim();
      const isOk = userVal.includes(f.correctValue.toLowerCase());
      results[f.key] = isOk;
      if (!isOk) allCorrect = false;
    });

    setFormCheckResults(results);

    if (allCorrect) {
      showToast('Form verified completely! Excellent clinical notes.');
      onCompleteUnit(unitId);
    } else {
      showToast('Some entries need review. Re-check the case study or dialogue.');
    }
  };

  return (
    <div className="py-8 px-4 md:px-8 max-w-5xl mx-auto space-y-10">
      {/* Unit Header Banner */}
      <div className="bg-[#264653] text-[#f4f1de] p-8 md:p-10 rounded-3xl shadow-lg relative overflow-hidden border border-white/10">
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
          <img
            src={heroBannerImg}
            alt="Medical English Practice Banner"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute right-[-20px] top-[-20px] opacity-10 text-9xl font-serif font-black select-none pointer-events-none">
          U{currentUnitInfo.number}
        </div>
        <div className="relative z-10">
          <span className="bg-[#e76f51] text-white text-xs font-extrabold tracking-widest uppercase px-3 py-1 rounded-full shadow-xs">
            Unit {currentUnitInfo.number}
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-extrabold mt-3 mb-2">
            {currentUnitInfo.title}
          </h2>
          <p className="text-[#e9c46a] font-medium text-lg mb-3">
            {currentUnitInfo.subtitle}
          </p>
          <p className="text-gray-200 text-sm md:text-base max-w-2xl leading-relaxed">
            {currentUnitInfo.description}
          </p>
        </div>
      </div>

      {/* UNIT 1: Hospital Departments */}
      {unitId === 'unit1' && (
        <div className="space-y-10">
          {/* Architectural Department Banner */}
          <div className="rounded-3xl overflow-hidden shadow-md border border-gray-200 bg-white grid md:grid-cols-12 gap-0">
            <div className="md:col-span-5 h-52 md:h-auto relative">
              <img
                src={floorPlanImg}
                alt="Hospital Department Architecture Render"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden flex items-end p-4">
                <span className="text-white text-xs font-bold bg-[#e76f51] px-2.5 py-1 rounded-md">
                  Hospital Layout Reference
                </span>
              </div>
            </div>
            <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-center space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#e76f51] bg-[#e76f51]/10 px-2.5 py-1 rounded-md w-max">
                Architectural Floor Plan
              </span>
              <h3 className="text-2xl font-serif font-bold text-[#264653]">Hospital Navigation & Layout</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Hospitals organize departments logically to streamline emergency response, diagnostic imaging, and outpatient services. Use the interactive floor plan below to master clinical directions.
              </p>
            </div>
          </div>

          {/* Floor Plan & Info */}
          <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-[#e76f51] font-bold text-xs uppercase tracking-wider">Visual Guide</span>
              <h3 className="text-2xl font-serif font-bold text-[#264653] mt-1 mb-3">Interactive Hospital Floor Plan</h3>
              <p className="text-gray-600 text-sm mb-4">Click or hover over any department on the floor plan to inspect its primary clinical functions.</p>
              
              <div className="bg-[#264653] text-white p-5 rounded-2xl">
                <h4 className="text-xl font-bold text-[#e76f51]">{selectedDept.name}</h4>
                <p className="text-sm mt-1 text-gray-200">{selectedDept.desc}</p>
              </div>
            </div>

            <div className="bg-[#f4f1de] p-4 rounded-2xl">
              <svg viewBox="0 0 400 400" className="w-full h-auto">
                <rect x="10" y="10" width="380" height="380" fill="none" stroke="#264653" strokeWidth="2" rx="10" />
                
                {[
                  { name: 'ER', full: 'Emergency Room (ER)', info: 'Immediate acute care, trauma, open 24/7.', x: 20, y: 20, w: 170, h: 80 },
                  { name: 'ICU', full: 'Intensive Care Unit (ICU)', info: 'Critical care for life-threatening conditions.', x: 210, y: 20, w: 170, h: 80 },
                  { name: 'Radiology', full: 'Radiology Department', info: 'X-rays, CT scans, and MRI imaging.', x: 20, y: 120, w: 170, h: 80 },
                  { name: 'Cardiology', full: 'Cardiology', info: 'Heart care and vascular monitoring.', x: 210, y: 120, w: 170, h: 80 },
                  { name: 'Pediatrics', full: 'Pediatrics Department', info: 'Care for infants, children, and teens.', x: 20, y: 220, w: 170, h: 80 },
                  { name: 'Orthopedics', full: 'Orthopedics', info: 'Bones, joints, and musculoskeletal system.', x: 210, y: 220, w: 170, h: 80 },
                  { name: 'Oncology', full: 'Oncology Center', info: 'Cancer diagnosis, chemotherapy, and care.', x: 20, y: 320, w: 170, h: 60 },
                  { name: 'Psychiatry', full: 'Psychiatry Ward', info: 'Mental health and psychological care.', x: 210, y: 320, w: 170, h: 60 },
                ].map((item) => (
                  <g
                    key={item.name}
                    className="cursor-pointer group"
                    onClick={() => setSelectedDept({ name: item.full, desc: item.info })}
                  >
                    <rect
                      x={item.x}
                      y={item.y}
                      width={item.w}
                      height={item.h}
                      rx="8"
                      className="fill-gray-200 stroke-[#264653] stroke-2 hover:fill-[#e76f51] transition-all"
                    />
                    <text
                      x={item.x + item.w / 2}
                      y={item.y + item.h / 2 + 5}
                      textAnchor="middle"
                      className="fill-[#264653] font-bold text-sm pointer-events-none group-hover:fill-white transition"
                    >
                      {item.name}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          {/* Listening & Role Play */}
          <div className="bg-[#f4f1de] p-6 md:p-8 rounded-3xl shadow-sm border border-gray-200 space-y-8">
            <div>
              <h3 className="text-2xl font-serif font-bold text-[#264653] mb-2">Listening: Hospital Directions</h3>
              <p className="text-gray-600 text-sm mb-4">Listen to the natural doctor-patient dialogue regarding rash treatment, dermatology, radiology, and pharmacy directions.</p>
              
              <button
                onClick={() => handleToggleDialogue(unit1Dialogue)}
                className={`px-6 py-3 rounded-2xl font-bold text-sm transition flex items-center space-x-2 shadow-sm ${
                  isPlayingDialogue ? 'bg-[#e76f51] text-white animate-pulse' : 'bg-[#264653] text-white hover:bg-[#1b323c]'
                }`}
              >
                <span>{isPlayingDialogue ? '⏹️ Stop Audio Dialogue' : '▶️ Play Doctor & Patient Dialogue'}</span>
              </button>

              {/* Dialogue script display */}
              <div className="mt-4 space-y-2 bg-white p-5 rounded-2xl border border-gray-200">
                {unit1Dialogue.map((line, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-xl text-sm transition ${
                      activeDialogueIndex === idx ? 'bg-[#e76f51]/15 font-bold border-l-4 border-[#e76f51]' : ''
                    }`}
                  >
                    <span className="font-bold text-[#264653]">{line.speaker}:</span> {line.text}
                  </div>
                ))}
              </div>
            </div>

            {/* Task 6: MCQ */}
            <div>
              <h4 className="text-lg font-bold text-[#264653] mb-3">Task 6: Multiple Choice Questions</h4>
              <div className="space-y-4">
                {unit1Mcq.map((q) => (
                  <div key={q.id} className="bg-white p-5 rounded-2xl border border-gray-200">
                    <p className="font-bold text-gray-800 text-sm mb-2">{q.prompt}</p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => {
                        const isSelected = mcqAnswers[q.id] === opt.val;
                        const isCorrect = opt.val === q.correctVal;
                        return (
                          <button
                            key={opt.val}
                            onClick={() => {
                              setMcqAnswers((prev) => ({ ...prev, [q.id]: opt.val }));
                              if (isCorrect) showToast('Correct answer!');
                              else showToast('Incorrect. Try again.');
                            }}
                            className={`p-3 rounded-xl border text-left text-xs font-semibold transition ${
                              isSelected
                                ? isCorrect
                                  ? 'bg-emerald-500 text-white border-emerald-500'
                                  : 'bg-rose-500 text-white border-rose-500'
                                : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-[#264653]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Task 7: Word Bank Fill-in-the-Blanks */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 space-y-4">
              <h4 className="text-lg font-bold text-[#264653]">Task 7: Complete the Dialogue Blanks</h4>
              
              <div className="space-y-3 text-sm text-gray-800">
                <p>Doctor: Well, Mary, other than that rash, you're <span onClick={() => handleZoneClick('u1-z1', 'healthy')} className="inline-block min-w-[100px] border-b-2 border-[#264653] px-2 py-0.5 text-center font-bold text-[#e76f51] cursor-pointer bg-gray-50 rounded-sm">{zoneValues['u1-z1'] || '[Blank 1]'}</span>.</p>
                <p>Patient: Okay, Doctor. What should I <span onClick={() => handleZoneClick('u1-z2', 'do about')} className="inline-block min-w-[100px] border-b-2 border-[#264653] px-2 py-0.5 text-center font-bold text-[#e76f51] cursor-pointer bg-gray-50 rounded-sm">{zoneValues['u1-z2'] || '[Blank 2]'}</span> it?</p>
                <p>Doctor: I want you to go to dermatology. Make an appointment for them to <span onClick={() => handleZoneClick('u1-z3', 'look at')} className="inline-block min-w-[100px] border-b-2 border-[#264653] px-2 py-0.5 text-center font-bold text-[#e76f51] cursor-pointer bg-gray-50 rounded-sm">{zoneValues['u1-z3'] || '[Blank 3]'}</span> it.</p>
                <p>Doctor: It's <span onClick={() => handleZoneClick('u1-z4', 'on the third floor')} className="inline-block min-w-[120px] border-b-2 border-[#264653] px-2 py-0.5 text-center font-bold text-[#e76f51] cursor-pointer bg-gray-50 rounded-sm">{zoneValues['u1-z4'] || '[Blank 4]'}</span>. Turn right past <span onClick={() => handleZoneClick('u1-z5', 'radiology')} className="inline-block min-w-[100px] border-b-2 border-[#264653] px-2 py-0.5 text-center font-bold text-[#e76f51] cursor-pointer bg-gray-50 rounded-sm">{zoneValues['u1-z5'] || '[Blank 5]'}</span>.</p>
                <p>Doctor: But first, refill your prescription at the <span onClick={() => handleZoneClick('u1-z6', 'pharmacy')} className="inline-block min-w-[100px] border-b-2 border-[#264653] px-2 py-0.5 text-center font-bold text-[#e76f51] cursor-pointer bg-gray-50 rounded-sm">{zoneValues['u1-z6'] || '[Blank 6]'}</span>.</p>
              </div>

              {/* Word Bank */}
              <div className="pt-4 border-t border-gray-200">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Word Bank (Click word then click blank above):</p>
                <div className="flex flex-wrap gap-2">
                  {['healthy', 'do about', 'look at', 'on the third floor', 'radiology', 'pharmacy'].map((word) => (
                    <button
                      key={word}
                      onClick={() => setSelectedBankWord(word)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                        selectedBankWord === word
                          ? 'bg-[#e76f51] text-white border-[#e76f51]'
                          : 'bg-gray-100 text-[#264653] border-gray-200 hover:bg-gray-200'
                      }`}
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Task 9: Patient Notes Checker */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 space-y-4">
              <h4 className="text-lg font-bold text-[#264653]">Task 9: Patient's Notes Verification</h4>
              <p className="text-xs text-gray-500">Fill in Mary Coburn's visit notes based on the doctor's directions:</p>

              <div className="grid sm:grid-cols-2 gap-4">
                {unit1Form.map((field) => (
                  <div key={field.key}>
                    <label className="block text-xs font-bold text-gray-700 mb-1">{field.label}</label>
                    <input
                      type="text"
                      value={formInputs[`u1_${field.key}`] || ''}
                      onChange={(e) => setFormInputs((prev) => ({ ...prev, [`u1_${field.key}`]: e.target.value }))}
                      placeholder={field.placeholder}
                      className={`w-full p-2.5 rounded-xl border text-xs transition ${
                        formCheckResults[field.key] === true
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                          : formCheckResults[field.key] === false
                          ? 'bg-rose-50 border-rose-500 text-rose-900'
                          : 'bg-gray-50 border-gray-200 text-gray-900'
                      }`}
                    />
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleCheckForm(unit1Form, 'u1')}
                className="w-full py-3 bg-[#264653] text-white rounded-xl font-bold text-sm hover:bg-[#1b323c] transition shadow-xs"
              >
                Check Patient Notes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* UNIT 2: Hospital Staff Directory */}
      {unitId === 'unit2' && (
        <div className="space-y-8">
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 grid md:grid-cols-2 gap-8 shadow-sm">
            <div>
              <span className="text-[#e76f51] font-bold text-xs uppercase tracking-wider">Directory</span>
              <h3 className="text-2xl font-serif font-bold text-[#264653] mt-1 mb-4">Hospital Staff Directory</h3>
              <div className="space-y-2">
                {[
                  { id: 'sartin', name: 'Dr. Paul Sartin', role: 'Cardiologist', dept: 'Cardiology', services: 'Heart check-ups, ECG, Echocardiograms, Cardiac monitoring.' },
                  { id: 'lin', name: 'Dr. May Lin', role: 'Pediatrician', dept: 'Pediatrics', services: 'Child vaccinations, Growth monitoring, Sick child visits, Adolescent care.' },
                  { id: 'greenwich', name: 'Dr. Lydia Greenwich', role: 'Anesthesiologist', dept: 'Anesthesiology', services: 'Surgical anesthesia, Patient sedation, Perioperative pain management.' },
                  { id: 'foster', name: 'Nurse James Foster', role: 'Head Nurse, ER', dept: 'Emergency Department', services: 'Triage assessment, IV line insertion, Wound care, Patient stabilization.' }
                ].map((doc) => (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDoc(doc.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition ${
                      selectedDoc === doc.id
                        ? 'bg-[#264653] text-white border-[#264653] shadow-sm'
                        : 'bg-gray-50 text-gray-900 border-gray-200 hover:border-[#e76f51]'
                    }`}
                  >
                    <p className="font-bold text-base">{doc.name}</p>
                    <p className="text-xs opacity-80">{doc.role} • {doc.dept}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#f4f1de] p-6 rounded-2xl flex flex-col justify-center border border-gray-300/60">
              {selectedDoc ? (
                <div>
                  <span className="bg-[#e76f51] text-white text-xs font-bold px-2.5 py-0.5 rounded-md">Staff Profile</span>
                  <h4 className="text-2xl font-bold text-[#264653] mt-2">
                    {selectedDoc === 'sartin' && 'Dr. Paul Sartin'}
                    {selectedDoc === 'lin' && 'Dr. May Lin'}
                    {selectedDoc === 'greenwich' && 'Dr. Lydia Greenwich'}
                    {selectedDoc === 'foster' && 'Nurse James Foster'}
                  </h4>
                  <p className="text-sm font-semibold text-[#e76f51] mt-1">
                    {selectedDoc === 'sartin' && 'Cardiologist • Cardiology'}
                    {selectedDoc === 'lin' && 'Pediatrician • Pediatrics'}
                    {selectedDoc === 'greenwich' && 'Anesthesiologist • Operating Room'}
                    {selectedDoc === 'foster' && 'Head Nurse • Emergency Room'}
                  </p>
                  <div className="mt-4 pt-4 border-t border-gray-300">
                    <p className="text-xs font-bold text-[#264653] uppercase tracking-wider">Clinical Services:</p>
                    <p className="text-sm text-gray-700 mt-1">
                      {selectedDoc === 'sartin' && 'Heart check-ups, ECG interpretation, Echocardiograms, Heart failure management.'}
                      {selectedDoc === 'lin' && 'Childhood vaccinations, growth charts, pediatric acute care, developmental screenings.'}
                      {selectedDoc === 'greenwich' && 'General & regional anesthesia, epidurals, intraoperative vitals monitoring.'}
                      {selectedDoc === 'foster' && 'ER triage prioritization, IV catheter insertion, trauma resuscitation, patient handoffs.'}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <span className="text-3xl block mb-2">👨‍⚕️</span>
                  <p className="text-sm font-medium">Select a staff member from the directory to view clinical credentials and services.</p>
                </div>
              )}
            </div>
          </div>

          {/* Task 4: Staff Vocabulary Choice */}
          <div className="bg-[#f4f1de] p-6 md:p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-bold text-[#264653]">Task 4: Medical Staff Vocabulary</h3>
            <div className="space-y-4">
              {unit2StaffMcq.map((q) => (
                <div key={q.id} className="bg-white p-4 rounded-2xl border border-gray-200">
                  <p className="font-bold text-gray-800 text-sm mb-2">{q.prompt}</p>
                  <div className="flex gap-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt.val}
                        onClick={() => {
                          setMcqAnswers((prev) => ({ ...prev, [q.id]: opt.val }));
                          if (opt.val === q.correctVal) showToast('Correct!');
                          else showToast('Incorrect.');
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                          mcqAnswers[q.id] === opt.val
                            ? opt.val === q.correctVal
                              ? 'bg-emerald-500 text-white border-emerald-500'
                              : 'bg-rose-500 text-white border-rose-500'
                            : 'bg-gray-50 text-gray-800 border-gray-200 hover:border-[#264653]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Audio Dialogue */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 space-y-6">
            <h3 className="text-xl font-bold text-[#264653]">Listening: Doctor & Nurse Consultation</h3>
            <button
              onClick={() => handleToggleDialogue(unit2Dialogue)}
              className={`px-6 py-3 rounded-2xl font-bold text-sm transition flex items-center space-x-2 shadow-sm ${
                isPlayingDialogue ? 'bg-[#e76f51] text-white animate-pulse' : 'bg-[#264653] text-white hover:bg-[#1b323c]'
              }`}
            >
              <span>{isPlayingDialogue ? '⏹️ Stop Audio Dialogue' : '▶️ Play Doctor & Nurse Dialogue'}</span>
            </button>

            <div className="space-y-4">
              {unit2Mcq.map((q) => (
                <div key={q.id} className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
                  <p className="font-bold text-gray-800 text-sm mb-2">{q.prompt}</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt.val}
                        onClick={() => {
                          setMcqAnswers((prev) => ({ ...prev, [q.id]: opt.val }));
                          if (opt.val === q.correctVal) showToast('Correct!');
                          else showToast('Incorrect.');
                        }}
                        className={`p-3 rounded-xl border text-left text-xs font-semibold transition ${
                          mcqAnswers[q.id] === opt.val
                            ? opt.val === q.correctVal
                              ? 'bg-emerald-500 text-white border-emerald-500'
                              : 'bg-rose-500 text-white border-rose-500'
                            : 'bg-white border-gray-200 text-gray-700 hover:border-[#264653]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* UNIT 3: Hospital Equipment */}
      {unitId === 'unit3' && (
        <div className="space-y-10">
          {/* Equipment Header Banner */}
          <div className="rounded-3xl overflow-hidden border border-gray-200 shadow-md bg-white p-6 md:p-8 grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#e76f51] bg-[#e76f51]/10 px-2.5 py-1 rounded-md">
                Clinical Equipment Suite
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#264653]">Medical Supply & Device Vocabulary</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Master essential clinical devices used daily across general wards, intensive care units, and emergency triage rooms.
              </p>
            </div>
            <div className="md:col-span-5 h-48 md:h-56 rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <img
                src={equipmentImg}
                alt="Hospital Medical Equipment Collection"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-serif font-bold text-[#264653] mb-2">Hospital Equipment 3D Cards</h3>
            <p className="text-gray-600 text-sm mb-6">Click on any card to flip and discover the clinical usage of essential hospital tools.</p>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { id: 'eq1', name: 'Oxygen Tank', desc: 'A heavy cylinder containing compressed oxygen used for patients requiring supplementary oxygen therapy.' },
                { id: 'eq2', name: 'Pressure Mattress', desc: 'A specialized bed surface designed to prevent pressure ulcers (bedsores) for bedridden patients.' },
                { id: 'eq3', name: 'Defibrillator', desc: 'A machine delivering an electric shock to restore normal cardiac rhythm during sudden cardiac arrest.' },
                { id: 'eq4', name: 'Stethoscope', desc: 'A medical acoustic device used to listen to internal heart, lung, and bowel sounds.' },
                { id: 'eq5', name: 'IV Pump', desc: 'An electronic pump administering intravenous fluids, medications, or blood products at controlled flow rates.' },
                { id: 'eq6', name: 'Sphygmomanometer', desc: 'An inflatable cuff instrument used alongside a stethoscope to measure blood pressure.' }
              ].map((card) => (
                <div
                  key={card.id}
                  onClick={() => setFlippedCards((prev) => ({ ...prev, [card.id]: !prev[card.id] }))}
                  className="h-52 cursor-pointer perspective"
                >
                  <div className={`relative w-full h-full rounded-2xl border-2 border-[#264653] p-6 text-center transition-all duration-500 shadow-md ${
                    flippedCards[card.id] ? 'bg-[#264653] text-white' : 'bg-white text-[#264653] hover:border-[#e76f51]'
                  }`}>
                    {!flippedCards[card.id] ? (
                      <div className="flex flex-col items-center justify-center h-full">
                        <span className="text-3xl mb-2">🩺</span>
                        <h4 className="text-xl font-serif font-bold">{card.name}</h4>
                        <p className="text-xs text-gray-500 mt-2">Click to flip 🔄</p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full">
                        <h4 className="text-lg font-bold text-[#e9c46a] mb-2">{card.name}</h4>
                        <p className="text-xs text-gray-200 leading-relaxed">{card.desc}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Listening & Form */}
          <div className="bg-[#f4f1de] p-6 md:p-8 rounded-3xl space-y-6">
            <h3 className="text-2xl font-serif font-bold text-[#264653]">Listening: Supply Room Checks</h3>
            <button
              onClick={() => handleToggleDialogue(unit3Dialogue)}
              className={`px-6 py-3 rounded-2xl font-bold text-sm transition flex items-center space-x-2 shadow-sm ${
                isPlayingDialogue ? 'bg-[#e76f51] text-white animate-pulse' : 'bg-[#264653] text-white hover:bg-[#1b323c]'
              }`}
            >
              <span>{isPlayingDialogue ? '⏹️ Stop Audio Dialogue' : '▶️ Play Nurse Supply Dialogue'}</span>
            </button>

            {/* Form check */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 space-y-4">
              <h4 className="text-lg font-bold text-[#264653]">Task 9: Supply Order Form</h4>
              <div className="grid sm:grid-cols-2 gap-4">
                {unit3Form.map((field) => (
                  <div key={field.key}>
                    <label className="block text-xs font-bold text-gray-700 mb-1">{field.label}</label>
                    <input
                      type="text"
                      value={formInputs[`u3_${field.key}`] || ''}
                      onChange={(e) => setFormInputs((prev) => ({ ...prev, [`u3_${field.key}`]: e.target.value }))}
                      placeholder={field.placeholder}
                      className={`w-full p-2.5 rounded-xl border text-xs transition ${
                        formCheckResults[field.key] === true
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                          : formCheckResults[field.key] === false
                          ? 'bg-rose-50 border-rose-500 text-rose-900'
                          : 'bg-gray-50 border-gray-200 text-gray-900'
                      }`}
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={() => handleCheckForm(unit3Form, 'u3')}
                className="w-full py-3 bg-[#264653] text-white rounded-xl font-bold text-sm hover:bg-[#1b323c] transition shadow-xs"
              >
                Check Supply Form
              </button>
            </div>
          </div>
        </div>
      )}

      {/* UNIT 4: Parts of the Body 1 - Anatomy */}
      {unitId === 'unit4' && (
        <div className="space-y-10">
          {/* Realistic Human Body Parts Visual Atlas */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-200 shadow-md space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#e76f51] bg-[#e76f51]/10 px-2.5 py-1 rounded-md">
                  Interactive Realistic Anatomy Guide
                </span>
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#264653] mt-2">
                  Realistic Human Body Anatomy & Named Regions
                </h3>
                <p className="text-gray-600 text-sm mt-1 max-w-2xl">
                  Explore realistic anatomical regions, organs, and extremity terms. Click any body region badge to highlight its anatomical details or listen to native English audio pronunciation.
                </p>
              </div>

              {selectedBodyPart && (
                <button
                  onClick={() => handleSpeakText(`${selectedBodyPart.name}. ${selectedBodyPart.desc}`, 'body_part')}
                  className="bg-[#264653] hover:bg-[#1d3557] text-[#f4f1de] px-4 py-2.5 rounded-xl font-bold text-xs md:text-sm flex items-center space-x-2 shadow-xs transition active:scale-95 cursor-pointer shrink-0"
                  title="Listen to selected body part audio"
                >
                  <span>🔊</span>
                  <span>Pronounce {selectedBodyPart.name}</span>
                </button>
              )}
            </div>

            {/* Visual Grid: Image + Interactive Details */}
            <div className="grid md:grid-cols-12 gap-8 items-start">
              {/* Image Container with high detail overlay & expand lightbox click */}
              <div
                onClick={() => {
                  setFullScreenImage({
                    src: bodyPartsRealisticImg,
                    title: 'Realistic Human Body Anatomy & Named Regions'
                  });
                  setImageZoomLevel(1);
                }}
                className="md:col-span-6 bg-gray-900 rounded-2xl overflow-hidden shadow-lg border border-gray-800 relative group cursor-pointer hover:ring-2 hover:ring-[#e76f51] transition"
              >
                <img
                  src={bodyPartsRealisticImg}
                  alt="Realistic Human Body Anatomy Diagram with Names"
                  referrerPolicy="no-referrer"
                  className="w-full h-[420px] md:h-[480px] object-cover object-center group-hover:scale-105 transition duration-500"
                />
                
                {/* Top status indicator */}
                <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-lg border border-white/20 font-mono flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#e76f51] animate-pulse"></span>
                  <span>Anatomical Model Reference</span>
                </div>

                {/* Bottom Click-to-Expand visual prompt */}
                <div className="absolute bottom-3 right-3 bg-[#e76f51] text-white text-xs font-bold px-3 py-2 rounded-xl shadow-lg border border-white/30 flex items-center space-x-2 group-hover:bg-[#d65a3e] group-hover:scale-105 transition">
                  <span className="text-sm">🔍</span>
                  <span>Click to Expand Full Image</span>
                </div>
              </div>

              {/* Body Part Selector & Anatomical Breakdown */}
              <div className="md:col-span-6 space-y-6">
                <div>
                  <h4 className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-3">
                    Select Body Region / System:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { name: 'Head & Cranium', term: 'Cranium / Cephalic Region', desc: 'Encloses the brain, eyes, ears, nose, and oral cavity. Essential for neurological and sensory exams.', category: 'Head & Neck' },
                      { name: 'Neck & Cervical Spine', term: 'Cervical Region', desc: 'Connects the head to the torso and houses carotid arteries, jugular veins, trachea, and larynx.', category: 'Head & Neck' },
                      { name: 'Chest & Thorax', term: 'Thorax / Pectoral Region', desc: 'Encases the lungs, heart, esophagus, and thoracic aorta inside the rib cage and sternum.', category: 'Torso & Organs' },
                      { name: 'Abdomen & GI Tract', term: 'Abdominal Cavity', desc: 'Contains stomach, liver, gallbladder, pancreas, spleen, small intestine, and colon.', category: 'Torso & Organs' },
                      { name: 'Lungs & Airways', term: 'Pulmonary System', desc: 'Dual spongy respiratory organs executing oxygenation and carbon dioxide exchange.', category: 'Torso & Organs' },
                      { name: 'Heart & Circulatory', term: 'Cardiovascular Pump', desc: 'Muscular organ propelling oxygenated blood through systemic arteries and unoxygenated blood to lungs.', category: 'Torso & Organs' },
                      { name: 'Shoulders & Arms', term: 'Brachial & Acromial', desc: 'Upper limbs consisting of humerus, biceps, triceps, and rotator cuff tendon structures.', category: 'Extremities' },
                      { name: 'Elbow, Forearm & Hand', term: 'Antebrachial & Manual', desc: 'Distal upper limb joints facilitating wrist rotation, finger dexterity, and motor grasp.', category: 'Extremities' },
                      { name: 'Hip & Thigh (Femur)', term: 'Femoral & Pelvic Region', desc: 'Largest weight-bearing bone structure surrounded by quadriceps and hamstring groups.', category: 'Extremities' },
                      { name: 'Knee, Leg & Foot', term: 'Patellar & Pedal Region', desc: 'Hinge joint protected by patella, tibia, fibula, ankle tarsals, and metatarsals.', category: 'Extremities' },
                    ].map((part) => {
                      const isSelected = selectedBodyPart?.name === part.name;
                      return (
                        <button
                          key={part.name}
                          onClick={() => setSelectedBodyPart(part)}
                          className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer border ${
                            isSelected
                              ? 'bg-[#264653] text-white border-[#264653] shadow-sm'
                              : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-[#e76f51] hover:bg-gray-100'
                          }`}
                        >
                          <span>{isSelected ? '📍' : '▫️'}</span>
                          <span>{part.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Detail Card */}
                {selectedBodyPart && (
                  <div className="bg-[#f4f1de]/60 border-l-4 border-[#e76f51] p-5 rounded-2xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#e76f51] bg-[#e76f51]/10 px-2 py-0.5 rounded-md">
                        {selectedBodyPart.category}
                      </span>
                      <span className="text-xs font-mono text-gray-500">
                        Nomenclature ID: {selectedBodyPart.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}
                      </span>
                    </div>
                    <h4 className="text-xl font-serif font-bold text-[#264653]">
                      {selectedBodyPart.name}
                    </h4>
                    <p className="text-xs font-semibold text-[#264653]/80 italic">
                      Clinical Term: {selectedBodyPart.term}
                    </p>
                    <p className="text-xs md:text-sm text-gray-700 leading-relaxed pt-1">
                      {selectedBodyPart.desc}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Anatomy Banner */}
          <div className="rounded-3xl overflow-hidden border border-gray-200 shadow-md bg-white grid md:grid-cols-12 gap-0">
            <div className="md:col-span-5 h-52 md:h-auto relative">
              <img
                src={organsImg}
                alt="3D Internal Organs Anatomical Model"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-center space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#e76f51] bg-[#e76f51]/10 px-2.5 py-1 rounded-md w-max">
                Human Anatomy & Physiology
              </span>
              <h3 className="text-2xl font-serif font-bold text-[#264653]">Internal Organs & System Anatomy</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Learn precise clinical nomenclature for internal organs and acute traumatic injuries (such as lacerations, contusions, and concussions).
              </p>
            </div>
          </div>

          <div className="bg-[#264653] text-white p-6 md:p-8 rounded-3xl grid md:grid-cols-2 gap-8 items-center shadow-lg">
            <div>
              <span className="text-[#e9c46a] font-bold text-xs uppercase tracking-wider">Internal Anatomy</span>
              <h3 className="text-3xl font-serif font-bold text-[#f4f1de] mt-1 mb-3">Organ Functions Diagram</h3>
              <p className="text-gray-300 text-sm mb-4">Click on an organ in the anatomical model to view its primary physiological purpose.</p>

              <div className="bg-white/10 p-5 rounded-2xl border border-white/10 min-h-[120px]">
                {selectedOrgan ? (
                  <div>
                    <h4 className="text-xl font-bold text-[#e9c46a]">{selectedOrgan.name}</h4>
                    <p className="text-sm text-gray-200 mt-2">{selectedOrgan.info}</p>
                  </div>
                ) : (
                  <p className="text-sm text-gray-400 italic">Click any organ in the diagram (Brain, Lungs, Heart, Liver, Stomach, Kidneys)...</p>
                )}
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl flex justify-center">
              <svg viewBox="0 0 200 320" className="w-full max-w-xs h-auto">
                <path
                  onClick={() => setSelectedOrgan({ name: 'Brain', info: 'The organ inside the skull that controls thought, memory, nervous motor function, and emotion.' })}
                  className="fill-gray-300 stroke-[#264653] stroke-2 cursor-pointer hover:fill-[#e76f51] transition"
                  d="M100 15 C75 15 65 35 75 50 C65 65 75 80 90 75 L110 75 C125 80 135 65 125 50 C135 35 125 15 100 15 Z"
                />
                <text x="100" y="50" textAnchor="middle" fill="#264653" fontSize="11" fontWeight="bold" className="pointer-events-none">Brain</text>

                <path
                  onClick={() => setSelectedOrgan({ name: 'Lungs', info: 'Pair of respiratory organs in the chest that transfer oxygen to blood and exhale carbon dioxide.' })}
                  className="fill-gray-300 stroke-[#264653] stroke-2 cursor-pointer hover:fill-[#e76f51] transition"
                  d="M65 85 C45 85 35 115 35 155 C35 195 45 225 65 225 L65 85 Z"
                />
                <path
                  onClick={() => setSelectedOrgan({ name: 'Lungs', info: 'Pair of respiratory organs in the chest that transfer oxygen to blood and exhale carbon dioxide.' })}
                  className="fill-gray-300 stroke-[#264653] stroke-2 cursor-pointer hover:fill-[#e76f51] transition"
                  d="M135 85 C155 85 165 115 165 155 C165 195 155 225 135 225 L135 85 Z"
                />
                <text x="50" y="155" textAnchor="middle" fill="#264653" fontSize="10" fontWeight="bold" className="pointer-events-none">Lung</text>
                <text x="150" y="155" textAnchor="middle" fill="#264653" fontSize="10" fontWeight="bold" className="pointer-events-none">Lung</text>

                <path
                  onClick={() => setSelectedOrgan({ name: 'Heart', info: 'The muscular organ in the chest cavity that continuously pumps blood throughout the circulatory network.' })}
                  className="fill-[#e76f51] stroke-[#264653] stroke-2 cursor-pointer hover:fill-[#d65a3e] transition"
                  d="M100 115 C85 115 75 125 75 140 C75 155 100 175 100 175 C100 175 125 155 125 140 C125 125 115 115 100 115 Z"
                />
                <text x="100" y="145" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" className="pointer-events-none">Heart</text>

                <ellipse
                  cx="60"
                  cy="235"
                  rx="16"
                  ry="24"
                  onClick={() => setSelectedOrgan({ name: 'Kidneys', info: 'Pair of bean-shaped organs filtering metabolic waste and excess fluid from blood to produce urine.' })}
                  className="fill-gray-300 stroke-[#264653] stroke-2 cursor-pointer hover:fill-[#e76f51] transition"
                />
                <ellipse
                  cx="140"
                  cy="235"
                  rx="16"
                  ry="24"
                  onClick={() => setSelectedOrgan({ name: 'Kidneys', info: 'Pair of bean-shaped organs filtering metabolic waste and excess fluid from blood to produce urine.' })}
                  className="fill-gray-300 stroke-[#264653] stroke-2 cursor-pointer hover:fill-[#e76f51] transition"
                />
                <text x="60" y="240" textAnchor="middle" fill="#264653" fontSize="9" fontWeight="bold" className="pointer-events-none">Kidney</text>
                <text x="140" y="240" textAnchor="middle" fill="#264653" fontSize="9" fontWeight="bold" className="pointer-events-none">Kidney</text>
              </svg>
            </div>
          </div>

          {/* Trauma Vocabulary Matching */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 space-y-4">
            <h3 className="text-xl font-bold text-[#264653]">Trauma Vocabulary Matching</h3>
            <p className="text-xs text-gray-500">Click a trauma word on the left, then click its corresponding clinical definition on the right.</p>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                {unit4Matching.map((pair) => (
                  <button
                    key={pair.id}
                    onClick={() => setSelectedWordId(pair.id)}
                    disabled={matchedPairs[pair.id]}
                    className={`w-full p-3 rounded-xl text-left text-xs font-bold border transition ${
                      matchedPairs[pair.id]
                        ? 'bg-gray-100 text-gray-400 line-through border-gray-200'
                        : selectedWordId === pair.id
                        ? 'bg-[#264653] text-white border-[#264653]'
                        : 'bg-gray-50 text-gray-800 border-gray-200 hover:border-[#e76f51]'
                    }`}
                  >
                    {pair.word}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                {unit4Matching.map((pair) => (
                  <button
                    key={`def_${pair.id}`}
                    onClick={() => {
                      if (!selectedWordId) {
                        showToast('Select a word on the left first!');
                        return;
                      }
                      if (selectedWordId === pair.id) {
                        setMatchedPairs((prev) => ({ ...prev, [pair.id]: true }));
                        showToast('Correct match!');
                        setSelectedWordId(null);
                      } else {
                        showToast('Incorrect pair. Try again.');
                      }
                    }}
                    disabled={matchedPairs[pair.id]}
                    className={`w-full p-3 rounded-xl text-left text-xs border transition ${
                      matchedPairs[pair.id]
                        ? 'bg-gray-100 text-gray-400 line-through border-gray-200'
                        : 'bg-gray-50 text-gray-800 border-gray-200 hover:border-[#e76f51]'
                    }`}
                  >
                    {pair.definition}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* UNIT 5: Clinic Dialogue */}
      {unitId === 'unit5' && (
        <div className="space-y-8">
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 space-y-6">
            <h3 className="text-2xl font-serif font-bold text-[#264653]">Tommy's Injury Consultation</h3>
            <button
              onClick={() => handleToggleDialogue(unit5Dialogue)}
              className={`px-6 py-3 rounded-2xl font-bold text-sm transition flex items-center space-x-2 shadow-sm ${
                isPlayingDialogue ? 'bg-[#e76f51] text-white animate-pulse' : 'bg-[#264653] text-white hover:bg-[#1b323c]'
              }`}
            >
              <span>{isPlayingDialogue ? '⏹️ Stop Audio Dialogue' : "▶️ Play Tommy's Injury Audio"}</span>
            </button>

            <div className="space-y-4">
              {unit5Mcq.map((q) => (
                <div key={q.id} className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
                  <p className="font-bold text-gray-800 text-sm mb-2">{q.prompt}</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt.val}
                        onClick={() => {
                          setMcqAnswers((prev) => ({ ...prev, [q.id]: opt.val }));
                          if (opt.val === q.correctVal) showToast('Correct!');
                          else showToast('Incorrect.');
                        }}
                        className={`p-3 rounded-xl border text-left text-xs font-semibold transition ${
                          mcqAnswers[q.id] === opt.val
                            ? opt.val === q.correctVal
                              ? 'bg-emerald-500 text-white border-emerald-500'
                              : 'bg-rose-500 text-white border-rose-500'
                            : 'bg-white border-gray-200 text-gray-700 hover:border-[#264653]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Medical Chart Form */}
            <div className="bg-[#f4f1de] p-6 rounded-2xl border border-gray-300 space-y-4">
              <h4 className="text-lg font-bold text-[#264653]">Valley Medical Clinic Chart</h4>
              <div className="grid sm:grid-cols-2 gap-4">
                {unit5ChartForm.map((field) => (
                  <div key={field.key}>
                    <label className="block text-xs font-bold text-gray-700 mb-1">{field.label}</label>
                    <input
                      type="text"
                      value={formInputs[`u5_${field.key}`] || ''}
                      onChange={(e) => setFormInputs((prev) => ({ ...prev, [`u5_${field.key}`]: e.target.value }))}
                      placeholder={field.placeholder}
                      className={`w-full p-2.5 rounded-xl border text-xs transition ${
                        formCheckResults[field.key] === true
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                          : formCheckResults[field.key] === false
                          ? 'bg-rose-50 border-rose-500 text-rose-900'
                          : 'bg-white border-gray-200 text-gray-900'
                      }`}
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={() => handleCheckForm(unit5ChartForm, 'u5')}
                className="w-full py-3 bg-[#264653] text-white rounded-xl font-bold text-sm hover:bg-[#1b323c] transition shadow-xs"
              >
                Check Medical Chart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* UNIT 6: Patient Assessment (Molly Roberts) */}
      {unitId === 'unit6' && (
        <div className="space-y-8">
          {/* Reading case study */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 space-y-4 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <span className="bg-[#264653] text-white text-xs font-bold px-2.5 py-0.5 rounded-md uppercase">Case Study</span>
                <h3 className="text-2xl font-serif font-bold text-[#264653] mt-2">Molly Roberts Clinical Assessment</h3>
              </div>
              <button
                onClick={() => handleSpeakText(unit6Reading, 'u6')}
                className={`p-2.5 rounded-full transition text-lg cursor-pointer ${
                  readingTextId === 'u6'
                    ? 'bg-rose-600 text-white animate-pulse ring-2 ring-rose-400'
                    : 'bg-gray-100 hover:bg-[#e76f51] hover:text-white text-gray-700'
                }`}
                title={readingTextId === 'u6' ? "Stop Case Study Narration" : "Read Case Study Narration"}
              >
                {readingTextId === 'u6' ? '⏹️' : '🔊'}
              </button>
            </div>
            <p className="text-xs font-mono bg-gray-50 p-4 rounded-2xl border border-gray-200 whitespace-pre-wrap text-gray-800 leading-relaxed">
              {unit6Reading}
            </p>
          </div>

          {/* Reading MCQ */}
          <div className="bg-[#f4f1de] p-6 md:p-8 rounded-3xl space-y-4">
            <h3 className="text-xl font-bold text-[#264653]">Reading Comprehension</h3>
            <div className="space-y-4">
              {unit6ReadingMcq.map((q) => (
                <div key={q.id} className="bg-white p-4 rounded-2xl border border-gray-200">
                  <p className="font-bold text-gray-800 text-sm mb-2">{q.prompt}</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt.val}
                        onClick={() => {
                          setMcqAnswers((prev) => ({ ...prev, [q.id]: opt.val }));
                          if (opt.val === q.correctVal) showToast('Correct!');
                          else showToast('Incorrect.');
                        }}
                        className={`p-3 rounded-xl border text-left text-xs font-semibold transition ${
                          mcqAnswers[q.id] === opt.val
                            ? opt.val === q.correctVal
                              ? 'bg-emerald-500 text-white border-emerald-500'
                              : 'bg-rose-500 text-white border-rose-500'
                            : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-[#264653]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* True / False */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 space-y-4">
            <h3 className="text-xl font-bold text-[#264653]">True or False Questions</h3>
            <div className="space-y-3">
              {unit6Tf.map((tf) => (
                <div key={tf.id} className="p-4 bg-gray-50 rounded-2xl flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-800">{tf.statement}</span>
                  <div className="flex space-x-2 shrink-0">
                    {[true, false].map((val) => (
                      <button
                        key={String(val)}
                        onClick={() => {
                          setTfAnswers((prev) => ({ ...prev, [tf.id]: val }));
                          if (val === tf.correctAnswer) showToast('Correct!');
                          else showToast('Incorrect.');
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                          tfAnswers[tf.id] === val
                            ? val === tf.correctAnswer
                              ? 'bg-emerald-500 text-white border-emerald-500'
                              : 'bg-rose-500 text-white border-rose-500'
                            : 'bg-white border-gray-200 text-gray-700 hover:border-[#264653]'
                        }`}
                      >
                        {val ? 'True' : 'False'}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 space-y-4">
            <h4 className="text-lg font-bold text-[#264653]">Patient Medical Form</h4>
            <div className="grid sm:grid-cols-2 gap-4">
              {unit6Form.map((field) => (
                <div key={field.key}>
                  <label className="block text-xs font-bold text-gray-700 mb-1">{field.label}</label>
                  <input
                    type="text"
                    value={formInputs[`u6_${field.key}`] || ''}
                    onChange={(e) => setFormInputs((prev) => ({ ...prev, [`u6_${field.key}`]: e.target.value }))}
                    placeholder={field.placeholder}
                    className={`w-full p-2.5 rounded-xl border text-xs transition ${
                      formCheckResults[field.key] === true
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                        : formCheckResults[field.key] === false
                        ? 'bg-rose-50 border-rose-500 text-rose-900'
                        : 'bg-gray-50 border-gray-200 text-gray-900'
                    }`}
                  />
                </div>
              ))}
            </div>
            <button
              onClick={() => handleCheckForm(unit6Form, 'u6')}
              className="w-full py-3 bg-[#264653] text-white rounded-xl font-bold text-sm hover:bg-[#1b323c] transition shadow-xs"
            >
              Verify Patient Medical Form
            </button>
          </div>
        </div>
      )}

      {/* UNIT 7: Respiratory System */}
      {unitId === 'unit7' && (
        <div className="space-y-8">
          {/* Realistic Respiratory System Visual Atlas */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-200 shadow-md space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#e76f51] bg-[#e76f51]/10 px-2.5 py-1 rounded-md">
                  Respiratory Visual Anatomy
                </span>
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#264653] mt-2">
                  Realistic Respiratory System & Pulmonary Pathology
                </h3>
                <p className="text-gray-600 text-sm mt-1 max-w-2xl">
                  Inspect the respiratory tract from the trachea to alveolar sacs. Compare healthy airway dynamics against asthmatic bronchospasm and emphysema destruction. Click the image to view in full resolution.
                </p>
              </div>

              <button
                onClick={() => {
                  setFullScreenImage({
                    src: respiratoryDiagramImg,
                    title: 'Realistic Respiratory System & Pulmonary Pathology Diagram'
                  });
                  setImageZoomLevel(1);
                }}
                className="bg-[#264653] hover:bg-[#1d3557] text-[#f4f1de] px-4 py-2.5 rounded-xl font-bold text-xs md:text-sm flex items-center space-x-2 shadow-xs transition active:scale-95 cursor-pointer shrink-0"
              >
                <span>🔍</span>
                <span>Expand Full Screen Image</span>
              </button>
            </div>

            <div className="grid md:grid-cols-12 gap-8 items-center">
              {/* Image with Click to Expand */}
              <div
                onClick={() => {
                  setFullScreenImage({
                    src: respiratoryDiagramImg,
                    title: 'Realistic Respiratory System & Pulmonary Pathology Diagram'
                  });
                  setImageZoomLevel(1);
                }}
                className="md:col-span-6 bg-gray-900 rounded-2xl overflow-hidden shadow-lg border border-gray-800 relative group cursor-pointer hover:ring-2 hover:ring-[#e76f51] transition"
              >
                <img
                  src={respiratoryDiagramImg}
                  alt="Realistic Respiratory System Anatomy Diagram with Names"
                  referrerPolicy="no-referrer"
                  className="w-full h-[360px] md:h-[420px] object-cover object-center group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-lg border border-white/20 font-mono flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                  <span>Anatomy & Pathology Map</span>
                </div>
                <div className="absolute bottom-3 right-3 bg-[#e76f51] text-white text-xs font-bold px-3 py-2 rounded-xl shadow-lg border border-white/30 flex items-center space-x-2 group-hover:bg-[#d65a3e] transition">
                  <span>🔍</span>
                  <span>Click to Expand</span>
                </div>
              </div>

              {/* Anatomical Key Highlights */}
              <div className="md:col-span-6 space-y-4">
                <h4 className="text-xs font-bold uppercase text-gray-400 tracking-wider">
                  Key Respiratory Structures & Terminology:
                </h4>
                <div className="space-y-3">
                  {[
                    { title: 'Trachea (Windpipe)', detail: 'Cartilaginous tube conducting inhaled air from larynx down to primary bronchi.' },
                    { title: 'Bronchi & Bronchioles', detail: 'Branching airway network lined with smooth muscle and ciliated epithelium.' },
                    { title: 'Alveoli (Air Sacs)', detail: 'Microscopic vascular cluster where gas exchange (O2 into capillaries, CO2 out) occurs.' },
                    { title: 'Asthma (Bronchospasm)', detail: 'Reversible hyper-reactive airway constriction, mucosal edema, and excess mucus secretions.' },
                    { title: 'Emphysema (COPD)', detail: 'Irreversible destruction of alveolar walls leading to air trapping and decreased surface area.' },
                  ].map((item, idx) => (
                    <div key={idx} className="p-3.5 bg-gray-50 hover:bg-[#f4f1de]/50 rounded-xl border border-gray-200 transition">
                      <h5 className="text-sm font-bold text-[#264653] flex items-center space-x-2">
                        <span className="text-[#e76f51] text-xs">🫁</span>
                        <span>{item.title}</span>
                      </h5>
                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#264653] text-white p-6 md:p-8 rounded-3xl space-y-4 shadow-lg">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[#e9c46a] font-bold text-xs uppercase tracking-wider">Respiratory Reference</span>
                <h3 className="text-2xl font-serif font-bold text-[#f4f1de] mt-1">Asthma vs. Emphysema</h3>
              </div>
              <button
                onClick={() => handleSpeakText(unit7Reading, 'u7')}
                className={`p-2.5 rounded-full transition text-lg cursor-pointer ${
                  readingTextId === 'u7'
                    ? 'bg-rose-600 text-white animate-pulse ring-2 ring-rose-400'
                    : 'bg-white/10 hover:bg-[#e76f51] text-white'
                }`}
                title={readingTextId === 'u7' ? "Stop Respiratory Narration" : "Read Respiratory Narration"}
              >
                {readingTextId === 'u7' ? '⏹️' : '🔊'}
              </button>
            </div>
            <p className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap bg-white/5 p-4 rounded-2xl border border-white/10">
              {unit7Reading}
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 space-y-6">
            <h3 className="text-xl font-bold text-[#264653]">Respiratory Dialogue & Chest X-Rays</h3>
            <button
              onClick={() => handleToggleDialogue(unit7Dialogue)}
              className={`px-6 py-3 rounded-2xl font-bold text-sm transition flex items-center space-x-2 shadow-sm ${
                isPlayingDialogue ? 'bg-[#e76f51] text-white animate-pulse' : 'bg-[#264653] text-white hover:bg-[#1b323c]'
              }`}
            >
              <span>{isPlayingDialogue ? '⏹️ Stop Audio Dialogue' : '▶️ Play Emphysema Audio Consultation'}</span>
            </button>

            {/* True False */}
            <div className="space-y-3">
              {unit7Tf.map((tf) => (
                <div key={tf.id} className="p-4 bg-gray-50 rounded-2xl flex items-center justify-between border border-gray-200">
                  <span className="text-sm font-medium text-gray-800">{tf.statement}</span>
                  <div className="flex space-x-2 shrink-0">
                    {[true, false].map((val) => (
                      <button
                        key={String(val)}
                        onClick={() => {
                          setTfAnswers((prev) => ({ ...prev, [tf.id]: val }));
                          if (val === tf.correctAnswer) showToast('Correct!');
                          else showToast('Incorrect.');
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                          tfAnswers[tf.id] === val
                            ? val === tf.correctAnswer
                              ? 'bg-emerald-500 text-white border-emerald-500'
                              : 'bg-rose-500 text-white border-rose-500'
                            : 'bg-white border-gray-200 text-gray-700 hover:border-[#264653]'
                        }`}
                      >
                        {val ? 'True' : 'False'}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* UNIT 8: Circulatory System */}
      {unitId === 'unit8' && (
        <div className="space-y-8">
          {/* Realistic Cardiovascular System Visual Atlas */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-200 shadow-md space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#e76f51] bg-[#e76f51]/10 px-2.5 py-1 rounded-md">
                  Cardiology Visual Anatomy
                </span>
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#264653] mt-2">
                  Realistic Cardiovascular Anatomy & Heart Chambers
                </h3>
                <p className="text-gray-600 text-sm mt-1 max-w-2xl">
                  Inspect the cardiac anatomy including the Aorta, Superior Vena Cava, Pulmonary Artery, Atria, and Ventricles. Click the image to view in full screen high definition.
                </p>
              </div>

              <button
                onClick={() => {
                  setFullScreenImage({
                    src: cardiovascularHeartImg,
                    title: 'Realistic Cardiovascular Heart & Vascular System Diagram'
                  });
                  setImageZoomLevel(1);
                }}
                className="bg-[#264653] hover:bg-[#1d3557] text-[#f4f1de] px-4 py-2.5 rounded-xl font-bold text-xs md:text-sm flex items-center space-x-2 shadow-xs transition active:scale-95 cursor-pointer shrink-0"
              >
                <span>🔍</span>
                <span>Expand Full Screen Image</span>
              </button>
            </div>

            <div className="grid md:grid-cols-12 gap-8 items-center">
              {/* Image Container with Click to Expand */}
              <div
                onClick={() => {
                  setFullScreenImage({
                    src: cardiovascularHeartImg,
                    title: 'Realistic Cardiovascular Heart & Vascular System Diagram'
                  });
                  setImageZoomLevel(1);
                }}
                className="md:col-span-6 bg-gray-900 rounded-2xl overflow-hidden shadow-lg border border-gray-800 relative group cursor-pointer hover:ring-2 hover:ring-[#e76f51] transition"
              >
                <img
                  src={cardiovascularHeartImg}
                  alt="Realistic Cardiovascular Heart Anatomy Diagram with Names"
                  referrerPolicy="no-referrer"
                  className="w-full h-[360px] md:h-[420px] object-cover object-center group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-lg border border-white/20 font-mono flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                  <span>Cardiac Vascular Map</span>
                </div>
                <div className="absolute bottom-3 right-3 bg-[#e76f51] text-white text-xs font-bold px-3 py-2 rounded-xl shadow-lg border border-white/30 flex items-center space-x-2 group-hover:bg-[#d65a3e] transition">
                  <span>🔍</span>
                  <span>Click to Expand</span>
                </div>
              </div>

              {/* Cardiac Terminology Breakdown */}
              <div className="md:col-span-6 space-y-4">
                <h4 className="text-xs font-bold uppercase text-gray-400 tracking-wider">
                  Key Cardiac Structures & Hemodynamics:
                </h4>
                <div className="space-y-3">
                  {[
                    { title: 'Aorta (Systemic Trunk)', detail: 'Largest artery delivering oxygenated blood from the left ventricle into systemic circulation.' },
                    { title: 'Vena Cava (Superior & Inferior)', detail: 'Primary systemic veins returning deoxygenated venous blood to the right atrium.' },
                    { title: 'Pulmonary Artery & Veins', detail: 'Vessels carrying deoxygenated blood to lungs and oxygen-rich blood back to left atrium.' },
                    { title: 'Right & Left Atria', detail: 'Receiving chambers receiving blood from veins before pumping into lower ventricles.' },
                    { title: 'Right & Left Ventricles', detail: 'Thick muscular pumping chambers driving pulmonary (right) and systemic (left) circulation.' },
                  ].map((item, idx) => (
                    <div key={idx} className="p-3.5 bg-gray-50 hover:bg-[#f4f1de]/50 rounded-xl border border-gray-200 transition">
                      <h5 className="text-sm font-bold text-[#264653] flex items-center space-x-2">
                        <span className="text-[#e76f51] text-xs">❤️</span>
                        <span>{item.title}</span>
                      </h5>
                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 grid md:grid-cols-2 gap-8 items-center shadow-sm">
            <div>
              <span className="text-[#e76f51] font-bold text-xs uppercase tracking-wider">Cardiology Anatomy</span>
              <h3 className="text-3xl font-serif font-bold text-[#264653] mt-1 mb-3">Heart Diagram & Vascular Flow</h3>
              <p className="text-gray-600 text-sm mb-4">
                The heart is a double-pump system. Deoxygenated blood returns via the Vena Cava, while oxygenated blood is distributed to systemic circulation through the Aorta.
              </p>
            </div>

            <div className="flex justify-center bg-[#f4f1de] p-6 rounded-2xl border border-gray-300">
              <svg width="220" height="220" viewBox="0 0 200 200">
                <path
                  className="fill-[#e76f51] stroke-[#264653] stroke-2 cursor-pointer hover:fill-[#d65a3e] transition"
                  d="M100,160 C140,120 160,90 160,60 C160,35 140,20 120,20 C105,20 100,40 100,40 C100,40 95,20 80,20 C60,20 40,35 40,60 C40,90 60,120 100,160 Z"
                  onClick={() => showToast('Heart: Central organ pumping blood throughout systemic and pulmonary circulation.')}
                />
                <path
                  d="M120,40 Q140,60 130,80"
                  fill="none"
                  stroke="#e76f51"
                  strokeWidth="8"
                  className="cursor-pointer hover:stroke-rose-700 transition"
                  onClick={() => showToast('Aorta: Main artery distributing oxygenated blood from left ventricle.')}
                />
                <path
                  d="M80,40 Q60,60 70,80"
                  fill="none"
                  stroke="#264653"
                  strokeWidth="8"
                  className="cursor-pointer hover:stroke-sky-700 transition"
                  onClick={() => showToast('Vena Cava: Primary vein bringing deoxygenated blood back to right atrium.')}
                />
              </svg>
            </div>
          </div>

          <div className="bg-[#f4f1de] p-6 md:p-8 rounded-3xl space-y-4">
            <h3 className="text-xl font-bold text-[#264653]">Circulatory True / False Quiz</h3>
            <div className="space-y-3">
              {unit8Tf.map((tf) => (
                <div key={tf.id} className="p-4 bg-white rounded-2xl flex items-center justify-between border border-gray-200">
                  <span className="text-sm font-medium text-gray-800">{tf.statement}</span>
                  <div className="flex space-x-2 shrink-0">
                    {[true, false].map((val) => (
                      <button
                        key={String(val)}
                        onClick={() => {
                          setTfAnswers((prev) => ({ ...prev, [tf.id]: val }));
                          if (val === tf.correctAnswer) showToast('Correct!');
                          else showToast('Incorrect.');
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                          tfAnswers[tf.id] === val
                            ? val === tf.correctAnswer
                              ? 'bg-emerald-500 text-white border-emerald-500'
                              : 'bg-rose-500 text-white border-rose-500'
                            : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-[#264653]'
                        }`}
                      >
                        {val ? 'True' : 'False'}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* UNIT 9: Digestive System */}
      {unitId === 'unit9' && (
        <div className="space-y-8">
          {/* Realistic Abdominal Organs & Quadrants Visual Atlas */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-200 shadow-md space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#e76f51] bg-[#e76f51]/10 px-2.5 py-1 rounded-md">
                  Gastroenterology & Abdominal Anatomy
                </span>
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#264653] mt-2">
                  Realistic Abdominal Organs & 4 Clinical Quadrants
                </h3>
                <p className="text-gray-600 text-sm mt-1 max-w-2xl">
                  Analyze organ mapping across the Right Upper Quadrant (RUQ), Left Upper Quadrant (LUQ), Right Lower Quadrant (RLQ), and Left Lower Quadrant (LLQ). Click the image to view in full resolution.
                </p>
              </div>

              <button
                onClick={() => {
                  setFullScreenImage({
                    src: abdominalDigestiveImg,
                    title: 'Realistic Abdominal Organs & 4 Clinical Quadrants Map'
                  });
                  setImageZoomLevel(1);
                }}
                className="bg-[#264653] hover:bg-[#1d3557] text-[#f4f1de] px-4 py-2.5 rounded-xl font-bold text-xs md:text-sm flex items-center space-x-2 shadow-xs transition active:scale-95 cursor-pointer shrink-0"
              >
                <span>🔍</span>
                <span>Expand Full Screen Image</span>
              </button>
            </div>

            <div className="grid md:grid-cols-12 gap-8 items-center">
              {/* Image Container with Click to Expand */}
              <div
                onClick={() => {
                  setFullScreenImage({
                    src: abdominalDigestiveImg,
                    title: 'Realistic Abdominal Organs & 4 Clinical Quadrants Map'
                  });
                  setImageZoomLevel(1);
                }}
                className="md:col-span-6 bg-gray-900 rounded-2xl overflow-hidden shadow-lg border border-gray-800 relative group cursor-pointer hover:ring-2 hover:ring-[#e76f51] transition"
              >
                <img
                  src={abdominalDigestiveImg}
                  alt="Realistic Abdominal Organs Diagram with Names and Quadrants"
                  referrerPolicy="no-referrer"
                  className="w-full h-[360px] md:h-[420px] object-cover object-center group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-lg border border-white/20 font-mono flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                  <span>4-Quadrant Organ Map</span>
                </div>
                <div className="absolute bottom-3 right-3 bg-[#e76f51] text-white text-xs font-bold px-3 py-2 rounded-xl shadow-lg border border-white/30 flex items-center space-x-2 group-hover:bg-[#d65a3e] transition">
                  <span>🔍</span>
                  <span>Click to Expand</span>
                </div>
              </div>

              {/* Quadrant & Organ Breakdown */}
              <div className="md:col-span-6 space-y-4">
                <h4 className="text-xs font-bold uppercase text-gray-400 tracking-wider">
                  Clinical Quadrants & Organ Localization:
                </h4>
                <div className="space-y-3">
                  {[
                    { title: 'RUQ (Right Upper Quadrant)', detail: 'Contains Liver, Gallbladder, Duodenum, Head of Pancreas, Right Kidney, and Hepatic Flexure.' },
                    { title: 'LUQ (Left Upper Quadrant)', detail: 'Contains Stomach, Spleen, Left Lobe of Liver, Body of Pancreas, Left Kidney, and Splenic Flexure.' },
                    { title: 'RLQ (Right Lower Quadrant)', detail: 'Contains Cecum, Appendix, Ascending Colon, Right Ovary / Spermatic Cord, and Right Ureter.' },
                    { title: 'LLQ (Left Lower Quadrant)', detail: 'Contains Sigmoid Colon, Descending Colon, Left Ovary / Spermatic Cord, and Left Ureter.' },
                    { title: 'Stomach & Small Intestine', detail: 'Primary digestive chamber executing acid breakdown and nutrient absorption via jejunum and ileum.' },
                  ].map((item, idx) => (
                    <div key={idx} className="p-3.5 bg-gray-50 hover:bg-[#f4f1de]/50 rounded-xl border border-gray-200 transition">
                      <h5 className="text-sm font-bold text-[#264653] flex items-center space-x-2">
                        <span className="text-[#e76f51] text-xs">🧭</span>
                        <span>{item.title}</span>
                      </h5>
                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 space-y-4 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <span className="bg-[#e76f51] text-white text-xs font-bold px-2.5 py-0.5 rounded-md uppercase">Advice Column</span>
                <h3 className="text-2xl font-serif font-bold text-[#264653] mt-2">Dear Dr. Diane: Abdominal Pain</h3>
              </div>
              <button
                onClick={() => handleSpeakText(unit9Reading, 'u9')}
                className={`p-2.5 rounded-full transition text-lg cursor-pointer ${
                  readingTextId === 'u9'
                    ? 'bg-rose-600 text-white animate-pulse ring-2 ring-rose-400'
                    : 'bg-gray-100 hover:bg-[#e76f51] hover:text-white text-gray-700'
                }`}
                title={readingTextId === 'u9' ? "Stop Advice Column Narration" : "Read Advice Column Narration"}
              >
                {readingTextId === 'u9' ? '⏹️' : '🔊'}
              </button>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap bg-gray-50 p-4 rounded-2xl border border-gray-200">
              {unit9Reading}
            </p>
          </div>

          <div className="bg-[#f4f1de] p-6 md:p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-bold text-[#264653]">Colonoscopy Dialogue & Doctor's Memo</h3>
            <button
              onClick={() => handleToggleDialogue(unit9Dialogue)}
              className={`px-6 py-3 rounded-2xl font-bold text-sm transition flex items-center space-x-2 shadow-sm ${
                isPlayingDialogue ? 'bg-[#e76f51] text-white animate-pulse' : 'bg-[#264653] text-white hover:bg-[#1b323c]'
              }`}
            >
              <span>{isPlayingDialogue ? '⏹️ Stop Audio Dialogue' : '▶️ Play Abdominal Pain Dialogue'}</span>
            </button>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 space-y-4">
              <h4 className="text-lg font-bold text-[#264653]">Doctor's Memo Verification</h4>
              <div className="grid sm:grid-cols-2 gap-4">
                {unit9MemoForm.map((field) => (
                  <div key={field.key}>
                    <label className="block text-xs font-bold text-gray-700 mb-1">{field.label}</label>
                    <input
                      type="text"
                      value={formInputs[`u9_${field.key}`] || ''}
                      onChange={(e) => setFormInputs((prev) => ({ ...prev, [`u9_${field.key}`]: e.target.value }))}
                      placeholder={field.placeholder}
                      className={`w-full p-2.5 rounded-xl border text-xs transition ${
                        formCheckResults[field.key] === true
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                          : formCheckResults[field.key] === false
                          ? 'bg-rose-50 border-rose-500 text-rose-900'
                          : 'bg-gray-50 border-gray-200 text-gray-900'
                      }`}
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={() => handleCheckForm(unit9MemoForm, 'u9')}
                className="w-full py-3 bg-[#264653] text-white rounded-xl font-bold text-sm hover:bg-[#1b323c] transition shadow-xs"
              >
                Verify Doctor's Memo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* UNIT 10: First Aid */}
      {unitId === 'unit10' && (
        <div className="space-y-8">
          <div className="bg-[#264653] text-white p-6 md:p-8 rounded-3xl space-y-4 shadow-lg">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[#e9c46a] font-bold text-xs uppercase tracking-wider">Emergency Response</span>
                <h3 className="text-2xl font-serif font-bold text-[#f4f1de] mt-1">Basic First Aid Techniques</h3>
              </div>
              <button
                onClick={() => handleSpeakText(unit10Reading, 'u10')}
                className={`p-2.5 rounded-full transition text-lg cursor-pointer ${
                  readingTextId === 'u10'
                    ? 'bg-rose-600 text-white animate-pulse ring-2 ring-rose-400'
                    : 'bg-white/10 hover:bg-[#e76f51] text-white'
                }`}
                title={readingTextId === 'u10' ? "Stop First Aid Narration" : "Read First Aid Narration"}
              >
                {readingTextId === 'u10' ? '⏹️' : '🔊'}
              </button>
            </div>
            <p className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap bg-white/5 p-4 rounded-2xl border border-white/10">
              {unit10Reading}
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 space-y-6">
            <h3 className="text-xl font-bold text-[#264653]">Burn Treatment Dialogue & Patient Chart</h3>
            <button
              onClick={() => handleToggleDialogue(unit10Dialogue)}
              className={`px-6 py-3 rounded-2xl font-bold text-sm transition flex items-center space-x-2 shadow-sm ${
                isPlayingDialogue ? 'bg-[#e76f51] text-white animate-pulse' : 'bg-[#264653] text-white hover:bg-[#1b323c]'
              }`}
            >
              <span>{isPlayingDialogue ? '⏹️ Stop Audio Dialogue' : '▶️ Play Burn Treatment Dialogue'}</span>
            </button>

            {/* Form */}
            <div className="bg-[#f4f1de] p-6 rounded-2xl border border-gray-300 space-y-4">
              <h4 className="text-lg font-bold text-[#264653]">First Aid Patient Chart</h4>
              <div className="grid sm:grid-cols-2 gap-4">
                {unit10ChartForm.map((field) => (
                  <div key={field.key}>
                    <label className="block text-xs font-bold text-gray-700 mb-1">{field.label}</label>
                    <input
                      type="text"
                      value={formInputs[`u10_${field.key}`] || ''}
                      onChange={(e) => setFormInputs((prev) => ({ ...prev, [`u10_${field.key}`]: e.target.value }))}
                      placeholder={field.placeholder}
                      className={`w-full p-2.5 rounded-xl border text-xs transition ${
                        formCheckResults[field.key] === true
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                          : formCheckResults[field.key] === false
                          ? 'bg-rose-50 border-rose-500 text-rose-900'
                          : 'bg-white border-gray-200 text-gray-900'
                      }`}
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={() => handleCheckForm(unit10ChartForm, 'u10')}
                className="w-full py-3 bg-[#264653] text-white rounded-xl font-bold text-sm hover:bg-[#1b323c] transition shadow-xs"
              >
                Verify First Aid Chart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* UNIT 11: Common Abbreviations */}
      {unitId === 'unit11' && (
        <div className="space-y-8">
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 space-y-4 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <span className="bg-[#264653] text-white text-xs font-bold px-2.5 py-0.5 rounded-md uppercase">Evaluation Chart</span>
                <h3 className="text-2xl font-serif font-bold text-[#264653] mt-2">Patient Evaluation & Shorthand</h3>
              </div>
              <button
                onClick={() => handleSpeakText(unit11Reading, 'u11')}
                className={`p-2.5 rounded-full transition text-lg cursor-pointer ${
                  readingTextId === 'u11'
                    ? 'bg-rose-600 text-white animate-pulse ring-2 ring-rose-400'
                    : 'bg-gray-100 hover:bg-[#e76f51] hover:text-white text-gray-700'
                }`}
                title={readingTextId === 'u11' ? "Stop Evaluation Narration" : "Read Evaluation Narration"}
              >
                {readingTextId === 'u11' ? '⏹️' : '🔊'}
              </button>
            </div>
            <p className="text-xs font-mono bg-gray-50 p-4 rounded-2xl border border-gray-200 whitespace-pre-wrap text-gray-800 leading-relaxed">
              {unit11Reading}
            </p>
          </div>

          <div className="bg-[#f4f1de] p-6 md:p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-bold text-[#264653]">Doctor's Notes Dialogue & Evaluation Form</h3>
            <button
              onClick={() => handleToggleDialogue(unit11Dialogue)}
              className={`px-6 py-3 rounded-2xl font-bold text-sm transition flex items-center space-x-2 shadow-sm ${
                isPlayingDialogue ? 'bg-[#e76f51] text-white animate-pulse' : 'bg-[#264653] text-white hover:bg-[#1b323c]'
              }`}
            >
              <span>{isPlayingDialogue ? '⏹️ Stop Audio Dialogue' : "▶️ Play Doctor's Notes Dialogue"}</span>
            </button>

            {/* Form */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 space-y-4">
              <h4 className="text-lg font-bold text-[#264653]">Patient Evaluation Form Check</h4>
              <div className="grid sm:grid-cols-2 gap-4">
                {unit11Form.map((field) => (
                  <div key={field.key}>
                    <label className="block text-xs font-bold text-gray-700 mb-1">{field.label}</label>
                    <input
                      type="text"
                      value={formInputs[`u11_${field.key}`] || ''}
                      onChange={(e) => setFormInputs((prev) => ({ ...prev, [`u11_${field.key}`]: e.target.value }))}
                      placeholder={field.placeholder}
                      className={`w-full p-2.5 rounded-xl border text-xs transition ${
                        formCheckResults[field.key] === true
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                          : formCheckResults[field.key] === false
                          ? 'bg-rose-50 border-rose-500 text-rose-900'
                          : 'bg-gray-50 border-gray-200 text-gray-900'
                      }`}
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={() => handleCheckForm(unit11Form, 'u11')}
                className="w-full py-3 bg-[#264653] text-white rounded-xl font-bold text-sm hover:bg-[#1b323c] transition shadow-xs"
              >
                Verify Evaluation Form
              </button>
            </div>
          </div>
        </div>
      )}

      {/* UNIT 12: Measurements */}
      {unitId === 'unit12' && (
        <div className="space-y-8">
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 space-y-6 shadow-sm">
            <h3 className="text-2xl font-serif font-bold text-[#264653]">Medication Measurements & Dosing</h3>
            <div className="p-4 bg-[#f4f1de] rounded-2xl border border-gray-300 text-xs font-mono space-y-2 text-gray-800">
              <p><strong>Pascale, D.:</strong> 40 mEq KCl in 100ml water P.O. b.i.d.</p>
              <p><strong>Holmes, F.:</strong> 1 drop Ophthalmic solution O.D. daily.</p>
            </div>

            <div className="space-y-4">
              {unit12Mcq.map((q) => (
                <div key={q.id} className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
                  <p className="font-bold text-gray-800 text-sm mb-2">{q.prompt}</p>
                  <div className="grid sm:grid-cols-3 gap-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt.val}
                        onClick={() => {
                          setMcqAnswers((prev) => ({ ...prev, [q.id]: opt.val }));
                          if (opt.val === q.correctVal) {
                            showToast('Correct measurement!');
                            onCompleteUnit('unit12');
                          } else showToast('Incorrect.');
                        }}
                        className={`p-3 rounded-xl border text-left text-xs font-semibold transition ${
                          mcqAnswers[q.id] === opt.val
                            ? opt.val === q.correctVal
                              ? 'bg-emerald-500 text-white border-emerald-500'
                              : 'bg-rose-500 text-white border-rose-500'
                            : 'bg-white border-gray-200 text-gray-700 hover:border-[#264653]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* UNIT 13: Administering Medication */}
      {unitId === 'unit13' && (
        <div className="space-y-8">
          <div className="bg-[#264653] text-white p-6 md:p-8 rounded-3xl space-y-6 shadow-lg">
            <span className="text-[#e9c46a] font-bold text-xs uppercase tracking-wider">Clinical Pharmacology</span>
            <h3 className="text-3xl font-serif font-bold text-[#f4f1de]">Medication Administration Routes</h3>

            <div className="bg-white text-gray-900 p-6 rounded-2xl space-y-3">
              {[
                { route: 'I.V. (Intravenous)', def: 'Injected or infused directly into a patient vein.' },
                { route: 'Subcutaneous', def: 'Injected into the fatty tissue layer right under the skin.' },
                { route: 'Sublingual', def: 'Placed under the tongue for direct mucosal absorption.' },
                { route: 'Topical', def: 'Applied directly onto the skin surface (ointments, patches).' }
              ].map((r) => (
                <div key={r.route} className="p-3 bg-gray-50 rounded-xl border border-gray-200 flex justify-between items-center">
                  <span className="font-bold text-[#264653] text-sm">{r.route}</span>
                  <span className="text-xs text-gray-600">{r.def}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                showToast('Medication routes verified!');
                onCompleteUnit('unit13');
              }}
              className="w-full py-3 bg-[#e76f51] text-white rounded-xl font-bold text-sm hover:bg-[#d65a3e] transition shadow-sm"
            >
              Complete Unit 13
            </button>
          </div>
        </div>
      )}

      {/* UNIT 14: Describing Frequency */}
      {unitId === 'unit14' && (
        <div className="space-y-8">
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 space-y-6 shadow-sm">
            <h3 className="text-2xl font-serif font-bold text-[#264653]">Dosing Frequency Dropdowns</h3>
            <p className="text-sm text-gray-600">Select the correct frequency terms for the prescription:</p>

            <div className="bg-[#f4f1de] p-6 rounded-2xl border border-gray-300 space-y-4 text-sm font-medium text-gray-800">
              <p>
                Take the yellow tablet{' '}
                <select
                  value={dropdownAnswers['u14-1'] || ''}
                  onChange={(e) => setDropdownAnswers((prev) => ({ ...prev, 'u14-1': e.target.value }))}
                  className="bg-white border border-gray-300 rounded-lg px-3 py-1 font-bold text-[#264653]"
                >
                  <option value="">...</option>
                  <option value="before meals">before meals</option>
                  <option value="after meals">after meals</option>
                  <option value="at bedtime">at bedtime</option>
                </select>{' '}
                and repeat{' '}
                <select
                  value={dropdownAnswers['u14-2'] || ''}
                  onChange={(e) => setDropdownAnswers((prev) => ({ ...prev, 'u14-2': e.target.value }))}
                  className="bg-white border border-gray-300 rounded-lg px-3 py-1 font-bold text-[#264653]"
                >
                  <option value="">...</option>
                  <option value="once">once</option>
                  <option value="twice">twice</option>
                  <option value="three times">three times</option>
                </select>{' '}
                a day.
              </p>
            </div>

            <button
              onClick={() => {
                if (dropdownAnswers['u14-1'] === 'after meals' && dropdownAnswers['u14-2'] === 'twice') {
                  showToast('Correct frequency settings!');
                  onCompleteUnit('unit14');
                } else {
                  showToast('Re-check frequency selections.');
                }
              }}
              className="w-full py-3 bg-[#264653] text-white rounded-xl font-bold text-sm hover:bg-[#1b323c] transition"
            >
              Verify Dosing Frequency
            </button>
          </div>
        </div>
      )}

      {/* UNIT 15: Maintaining Hygiene */}
      {unitId === 'unit15' && (
        <div className="space-y-8">
          <div className="bg-[#264653] text-white p-6 md:p-8 rounded-3xl space-y-6 shadow-lg">
            <span className="text-[#e9c46a] font-bold text-xs uppercase tracking-wider">Infection Control</span>
            <h3 className="text-3xl font-serif font-bold text-[#f4f1de]">4 Key Habits for Clinical Hygiene</h3>

            <div className="grid sm:grid-cols-2 gap-4 text-gray-900">
              {[
                { term: '1. Hand Sanitization', def: 'Wash hands thoroughly or use alcohol gel before & after patient contact.' },
                { term: '2. Facemask Usage', def: 'Wear protective surgical masks covering mouth & nose in respiratory wards.' },
                { term: '3. Bacterial Control', def: 'Sterilize medical equipment to kill disease-causing microscopic pathogens.' },
                { term: '4. PPE & Sterile Gloves', def: 'Don single-use latex/nitrile gloves when handling bodily fluids.' }
              ].map((item) => (
                <div key={item.term} className="bg-white p-4 rounded-2xl border border-gray-200">
                  <h4 className="font-bold text-[#264653] text-base">{item.term}</h4>
                  <p className="text-xs text-gray-600 mt-1">{item.def}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                showToast('Clinical Hygiene Unit Complete!');
                onCompleteUnit('unit15');
              }}
              className="w-full py-3 bg-[#e76f51] text-white rounded-xl font-bold text-sm hover:bg-[#d65a3e] transition shadow-sm"
            >
              Complete Hygiene Unit
            </button>
          </div>
        </div>
      )}

      {/* Full Screen Image Lightbox Modal */}
      {fullScreenImage && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 md:p-6 overflow-hidden animate-fade-in">
          {/* Lightbox Header Bar */}
          <div className="flex items-center justify-between z-10 bg-gray-900/90 text-white px-4 py-3 rounded-2xl border border-white/10 shadow-xl max-w-6xl mx-auto w-full">
            <div className="flex items-center space-x-3">
              <span className="text-[#e76f51] text-lg font-bold">🔍</span>
              <div>
                <h3 className="text-sm md:text-base font-serif font-bold text-white truncate max-w-xs sm:max-w-md md:max-w-lg">
                  {fullScreenImage.title}
                </h3>
                <p className="text-[11px] text-gray-400 hidden sm:block">
                  High Resolution Anatomical & Clinical Inspection
                </p>
              </div>
            </div>

            {/* Zoom Controls & Close */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="flex items-center bg-gray-800 rounded-xl p-1 border border-white/10 text-xs font-bold">
                <button
                  onClick={() => setImageZoomLevel((z) => Math.max(0.75, z - 0.25))}
                  className="px-2.5 py-1 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition"
                  title="Zoom Out"
                >
                  −
                </button>
                <span className="px-2.5 text-[#e9c46a] min-w-[50px] text-center font-mono">
                  {Math.round(imageZoomLevel * 100)}%
                </span>
                <button
                  onClick={() => setImageZoomLevel((z) => Math.min(3, z + 0.25))}
                  className="px-2.5 py-1 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition"
                  title="Zoom In"
                >
                  +
                </button>
                <button
                  onClick={() => setImageZoomLevel(1)}
                  className="px-2 py-1 text-[11px] text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition border-l border-white/10 ml-1"
                  title="Reset Zoom"
                >
                  Reset
                </button>
              </div>

              <button
                onClick={() => setFullScreenImage(null)}
                className="bg-[#e76f51] hover:bg-rose-700 text-white font-extrabold px-3.5 py-1.5 rounded-xl text-xs sm:text-sm transition flex items-center space-x-1.5 shadow-md active:scale-95 cursor-pointer"
                title="Close Image Viewer (Esc)"
              >
                <span>✕</span>
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>
          </div>

          {/* Interactive Scalable Image Display Area */}
          <div className="flex-1 my-3 relative overflow-auto flex items-center justify-center p-2 sm:p-6 rounded-2xl bg-gray-950/80 border border-white/5 select-none">
            <div className="transition-transform duration-200 ease-out flex items-center justify-center min-w-full min-h-full">
              <img
                src={fullScreenImage.src}
                alt={fullScreenImage.title}
                referrerPolicy="no-referrer"
                style={{ transform: `scale(${imageZoomLevel})` }}
                className="max-h-[78vh] max-w-[90vw] object-contain rounded-xl shadow-2xl transition-transform duration-200 ease-out origin-center cursor-zoom-in"
                onClick={() => setImageZoomLevel((z) => (z >= 2.5 ? 1 : z + 0.5))}
              />
            </div>
          </div>

          {/* Bottom Guidance Footer */}
          <div className="z-10 text-center text-xs text-gray-400 font-medium bg-black/60 backdrop-blur-md py-2 px-4 rounded-xl max-w-xl mx-auto w-full border border-white/10">
            💡 <span className="text-[#e9c46a] font-bold">Pro Tip:</span> Click on the image to zoom in/out, or use the zoom buttons to inspect anatomical names and clinical details clearly. Press <kbd className="bg-gray-800 text-gray-200 px-1.5 py-0.5 rounded text-[10px] font-mono">Esc</kbd> to exit.
          </div>
        </div>
      )}
    </div>
  );
};
