/* =========================================================
   MOCK DATA STORE
   ========================================================= */

const DOCTORS = [
  { id: 'd1', username: 'anjali', password: 'doctor123', name: 'Dr. Anjali Rao', specialty: 'General Physician', info: 'MBBS, MD — 12 years experience', age: 41, position: 'Senior Consultant', hospital: 'CareLink General Hospital', location: 'Bengaluru, Karnataka' },
  { id: 'd2', username: 'vikram', password: 'doctor123', name: 'Dr. Vikram Shah', specialty: 'Cardiologist', info: 'MBBS, DM Cardiology — 15 years experience', age: 46, position: 'Head of Cardiology', hospital: 'CareLink Heart Institute', location: 'Mumbai, Maharashtra' },
  { id: 'd3', username: 'meera', password: 'doctor123', name: 'Dr. Meera Iyer', specialty: 'Dermatologist', info: 'MBBS, MD Dermatology — 9 years experience', age: 36, position: 'Consultant Dermatologist', hospital: 'CareLink Skin & Wellness Clinic', location: 'Chennai, Tamil Nadu' },
  { id: 'd4', username: 'karan', password: 'doctor123', name: 'Dr. Karan Mehta', specialty: 'Neurologist', info: 'MBBS, DM Neurology — 11 years experience', age: 39, position: 'Consultant Neurologist', hospital: 'CareLink Neuro Sciences Centre', location: 'Delhi NCR' },
  { id: 'd5', username: 'priya', password: 'doctor123', name: 'Dr. Priya Nair', specialty: 'Orthopedic Specialist', info: 'MBBS, MS Orthopedics — 8 years experience', age: 34, position: 'Consultant Orthopedic Surgeon', hospital: 'CareLink Bone & Joint Hospital', location: 'Kochi, Kerala' }
];

const REPORT_TYPES = ['Blood Test Report', 'X-Ray', 'MRI', 'CT Scan', 'Prescription', 'Discharge Summary', 'Lab Report', 'Other'];

const MOCK_EXTRACTIONS = {
  'Blood Test Report': [
    ['Hemoglobin', '13.2 g/dL'],
    ['Glucose (Fasting)', '126 mg/dL'],
    ['Total Cholesterol', '182 mg/dL'],
    ['WBC Count', '7,200 /µL']
  ],
  'X-Ray': [
    ['Region', 'Chest'],
    ['Findings', 'No acute abnormality detected'],
    ['Impression', 'Normal study']
  ],
  'MRI': [
    ['Region', 'Lumbar spine'],
    ['Findings', 'Mild disc bulge at L4-L5'],
    ['Impression', 'No significant nerve compression']
  ],
  'CT Scan': [
    ['Region', 'Abdomen'],
    ['Findings', 'No focal lesion identified'],
    ['Impression', 'Unremarkable study']
  ],
  'Prescription': [
    ['Prescribed On', '12 August 2026'],
    ['Medicine', 'Amoxicillin 500mg'],
    ['Instructions', '1 capsule, 3 times daily for 5 days']
  ],
  'Discharge Summary': [
    ['Admission Date', '02 July 2026'],
    ['Discharge Date', '06 July 2026'],
    ['Diagnosis', 'Acute gastroenteritis'],
    ['Condition at Discharge', 'Stable']
  ],
  'Lab Report': [
    ['Test', 'Urine Routine'],
    ['Result', 'Within normal limits']
  ],
  'Other': [
    ['Document Type', 'General medical document'],
    ['Note', 'Manual review recommended']
  ]
};

const PATIENTS = [
  {
    id: 'p1',
    abhaId: '14-2233-4455-6677',
    password: 'patient123',
    name: 'Ramesh Kumar',
    age: 45,
    gender: 'Male',
    heightCm: 170,
    weightKg: 72,
    bmi: '24.9',
    profileStatus: 'Verified (Prototype)',

    ongoingTreatments: ['Type 2 Diabetes — under management'],
    previousTreatments: ['Managed Type 2 Diabetes since 2023 (Metformin)'],

    pastMedicalHistory: { diabetes: true, hypertension: false, asthma: false, heartDisease: false, kidneyDisease: false, other: '' },
    pastSurgicalHistory: [ { surgery: 'Appendectomy', year: '2014' } ],
    drugHistory: [ { name: 'Metformin', dosage: '500mg', frequency: 'Twice daily' } ],
    allergyHistory: [ { allergy: 'Penicillin', type: 'Drug', reaction: 'Skin rash' } ],
    familyHistory: { diabetes: true, hypertension: true, heartDisease: false, cancer: false, other: '' },
    personalHistory: { smoking: 'Non-smoker', alcohol: 'Occasional', diet: 'Vegetarian', activity: 'Light', sleep: '6-7 hrs/night' },

    upcomingAppointment: { doctor: 'Dr. Vikram Shah', specialty: 'Cardiologist', date: '10 September 2026', time: '11:30 AM', status: 'Confirmed' },

    reports: [
      { id: 'r1', fileName: 'blood_test_aug2026.pdf', type: 'Blood Test Report', uploadDate: '28 August 2026', status: 'Reviewed', extracted: MOCK_EXTRACTIONS['Blood Test Report'] },
      { id: 'r2', fileName: 'chest_xray_2025.jpg', type: 'X-Ray', uploadDate: '02 March 2025', status: 'Reviewed', extracted: MOCK_EXTRACTIONS['X-Ray'] }
    ],

    consultationHistory: [
      {
        date: '15/03/2026',
        doctor: 'Dr. Anjali Rao',
        specialty: 'General Physician',
        diagnosis: 'Seasonal viral fever',
        treatment: 'Rest, fluids, symptomatic care',
        prescription: [ { name: 'Paracetamol', dosage: '500mg', frequency: '3x/day', duration: '5 days' } ]
      }
    ]
  },
  {
    id: 'p2',
    abhaId: '22-9988-7766-5544',
    password: 'patient123',
    name: 'Sunita Devi',
    age: 32,
    gender: 'Female',
    heightCm: 160,
    weightKg: 58,
    bmi: '22.7',
    profileStatus: 'Verified (Prototype)',

    ongoingTreatments: [],
    previousTreatments: ['Physiotherapy after wrist fracture (2021)'],

    pastMedicalHistory: { diabetes: false, hypertension: false, asthma: false, heartDisease: false, kidneyDisease: false, other: '' },
    pastSurgicalHistory: [ { surgery: 'Wrist fracture fixation', year: '2021' } ],
    drugHistory: [],
    allergyHistory: [],
    familyHistory: { diabetes: false, hypertension: false, heartDisease: false, cancer: false, other: '' },
    personalHistory: { smoking: 'Non-smoker', alcohol: 'None', diet: 'Mixed', activity: 'Moderate', sleep: '7-8 hrs/night' },

    upcomingAppointment: null,

    reports: [
      { id: 'r3', fileName: 'prescription_may2026.pdf', type: 'Prescription', uploadDate: '14 May 2026', status: 'Uploaded', extracted: null }
    ],

    consultationHistory: []
  }
];


/* =========================================================
   DOCTOR QUEUES
   ========================================================= */

const QUEUES = { d1: [], d2: [], d3: [], d4: [], d5: [] };


/* =========================================================
   RED-FLAG DETECTION (rule-based, prototype)
   ========================================================= */

const RED_FLAG_PATTERNS = [
  { re: /severe chest pain|crushing (chest|pain)|chest pain.*(breath|sweat)/, reason: 'Severe chest pain' },
  { re: /can.?t breathe|severe (difficulty breathing|shortness of breath)|breathless(ness)?/, reason: 'Severe breathing difficulty' },
  { re: /stroke|slurred speech|face droop|one side.*(weak|numb)|sudden weakness|drooping face/, reason: 'Stroke-like symptoms / sudden weakness' },
  { re: /unconscious|passed out|loss of consciousness|fainted|fainting/, reason: 'Loss of consciousness' },
  { re: /coughing blood|vomiting blood|severe bleeding|heavy bleeding/, reason: 'Severe bleeding' }
];

function detectRedFlags(text) {
  const t = (text || '').toLowerCase();
  const matches = [];
  RED_FLAG_PATTERNS.forEach(p => {
    if (p.re.test(t)) matches.push(p.reason);
  });
  return matches;
}


/* =========================================================
   SPECIALIST SUGGESTION / COMPLAINT CLASSIFICATION
   ========================================================= */

function classifyComplaint(chiefComplaint) {
  const t = (chiefComplaint || '').toLowerCase();
  if (/chest|heart|palpit|breath|blood pressure/.test(t)) return 'cardiac';
  if (/skin|rash|itch|acne|hive/.test(t)) return 'dermatology';
  if (/head|migraine|vision|dizz|numb/.test(t)) return 'neuro';
  if (/stomach|abdomen|abdominal|nausea|vomit|diarrhea|belly/.test(t)) return 'gi';
  if (/cough|cold|flu|throat|breath|congestion/.test(t)) return 'respiratory';
  if (/joint|bone|back|knee|fracture|sprain|muscle/.test(t)) return 'orthopedic';
  return 'general';
}

function suggestSpecialist(chiefComplaint) {
  const category = classifyComplaint(chiefComplaint);
  const map = {
    cardiac: 'Cardiologist',
    dermatology: 'Dermatologist',
    neuro: 'Neurologist',
    gi: 'General Physician',
    respiratory: 'General Physician',
    orthopedic: 'Orthopedic Specialist',
    general: 'General Physician'
  };
  return map[category] || 'General Physician';
}


/* =========================================================
   ADAPTIVE CLINICAL QUESTION BANKS (rule-based branching)
   Each question: { field, prompt, type: text|scale|yesno|buttons|checkbox, options? }
   ========================================================= */

const CLINICAL_QUESTION_BANKS = {

  cardiac: [
    { field: 'onset', prompt: 'When did the chest pain begin?', type: 'text' },
    { field: 'character', prompt: 'Is it continuous or intermittent?', type: 'buttons', options: ['Continuous', 'Intermittent'] },
    { field: 'severity', prompt: 'On a scale of 1 to 10, how severe is the pain?', type: 'scale' },
    { field: 'associatedSymptoms', prompt: 'Do you have difficulty breathing along with it?', type: 'yesno-tag', tag: 'Difficulty breathing' },
    { field: 'associatedSymptoms', prompt: 'Do you have sweating or dizziness?', type: 'yesno-tag', tag: 'Sweating / dizziness' },
    { field: 'extra.radiatesTo', prompt: 'Does the pain radiate to your arm, jaw, back, or shoulder?', type: 'buttons', options: ['Arm', 'Jaw', 'Back', 'Shoulder', 'No radiation'] }
  ],

  dermatology: [
    { field: 'onset', prompt: 'When did the skin rash first appear?', type: 'text' },
    { field: 'character', prompt: 'What does the rash look like (e.g. red, itchy, raised, blistering)?', type: 'text' },
    { field: 'location', prompt: 'Where on the body is the rash located?', type: 'text' },
    { field: 'severity', prompt: 'On a scale of 1 to 10, how severe is the itching or discomfort?', type: 'scale' },
    { field: 'associatedSymptoms', prompt: 'Do you have any fever along with the rash?', type: 'yesno-tag', tag: 'Fever with rash' },
    { field: 'aggravating', prompt: 'Does anything seem to make it worse (heat, certain fabrics, foods)?', type: 'text' }
  ],

  neuro: [
    { field: 'onset', prompt: 'When did this start?', type: 'text' },
    { field: 'character', prompt: 'How would you describe it — throbbing, dull, or a pressure-like feeling?', type: 'buttons', options: ['Throbbing', 'Dull', 'Pressure-like', 'Other'] },
    { field: 'severity', prompt: 'On a scale of 1 to 10, how severe is it?', type: 'scale' },
    { field: 'associatedSymptoms', prompt: 'Any visual disturbances or nausea along with it?', type: 'yesno-tag', tag: 'Visual disturbance / nausea' },
    { field: 'aggravating', prompt: 'Does anything make it worse (light, noise, movement)?', type: 'text' },
    { field: 'previousEpisodes', prompt: 'Have you had similar episodes before?', type: 'yesno' }
  ],

  gi: [
    { field: 'onset', prompt: 'When did the discomfort start?', type: 'text' },
    { field: 'location', prompt: 'Where exactly is the discomfort located?', type: 'text' },
    { field: 'character', prompt: 'Would you describe it as cramping, sharp, or a dull ache?', type: 'buttons', options: ['Cramping', 'Sharp', 'Dull ache', 'Other'] },
    { field: 'severity', prompt: 'On a scale of 1 to 10, how severe is it?', type: 'scale' },
    { field: 'associatedSymptoms', prompt: 'Any vomiting or loose motions along with it?', type: 'yesno-tag', tag: 'Vomiting / loose motions' },
    { field: 'aggravating', prompt: 'Does eating make it better or worse?', type: 'text' }
  ],

  respiratory: [
    { field: 'onset', prompt: 'When did this start?', type: 'text' },
    { field: 'character', prompt: 'Is the cough dry or productive (with phlegm)?', type: 'buttons', options: ['Dry', 'Productive', 'Not applicable'] },
    { field: 'severity', prompt: 'On a scale of 1 to 10, how much is it affecting you?', type: 'scale' },
    { field: 'associatedSymptoms', prompt: 'Any fever or breathlessness along with it?', type: 'yesno-tag', tag: 'Fever / breathlessness' },
    { field: 'duration', prompt: 'How many days has this been going on?', type: 'text' },
    { field: 'progression', prompt: 'Has it been getting better, worse, or staying the same?', type: 'buttons', options: ['Better', 'Worse', 'Same'] }
  ],

  orthopedic: [
    { field: 'onset', prompt: 'When did the pain start?', type: 'text' },
    { field: 'location', prompt: 'Which joint or area is affected?', type: 'text' },
    { field: 'character', prompt: 'Is the pain sharp, dull, or stiff?', type: 'buttons', options: ['Sharp', 'Dull', 'Stiff', 'Other'] },
    { field: 'severity', prompt: 'On a scale of 1 to 10, how severe is the pain?', type: 'scale' },
    { field: 'aggravating', prompt: 'Does movement or a specific activity make it worse?', type: 'text' },
    { field: 'previousEpisodes', prompt: 'Have you injured or had trouble with this area before?', type: 'yesno' }
  ],

  general: [
    { field: 'onset', prompt: 'When did this begin?', type: 'text' },
    { field: 'duration', prompt: 'How long has it been going on?', type: 'text' },
    { field: 'severity', prompt: 'On a scale of 1 to 10, how severe is it?', type: 'scale' },
    { field: 'associatedSymptoms', prompt: 'Are you experiencing any of the following along with it?', type: 'checkbox', options: ['Fever', 'Fatigue', 'Weight loss', 'None'] },
    { field: 'aggravating', prompt: 'Does anything make it worse?', type: 'text' },
    { field: 'relieving', prompt: 'Does anything make it better?', type: 'text' }
  ]

};

const REVIEW_OF_SYSTEMS_OPTIONS = [
  'Fever', 'Headache', 'Cough', 'Chest pain', 'Shortness of breath',
  'Nausea', 'Vomiting', 'Abdominal pain', 'Dizziness', 'Weakness', 'Other'
];


/* =========================================================
   APP STATE
   ========================================================= */

const state = {

  route: 'roleSelect',
  loginRole: 'patient',
  loginError: '',
  darkMode: localStorage.getItem('carelink-theme') === 'dark',

  currentPatient: null,
  currentDoctor: null,

  // Clinical History (patient side) — see initClinicalState()
  clinical: null,

  // Doctor side
  activePatientId: null,
  consultDraft: { diagnosis: '', treatment: '', prescription: [] },

  // My Medical Reports / Upload
  expandedReportId: null,
  uploadDraft: { file: null, type: REPORT_TYPES[0], analyzed: false, savedReportId: null }

};


/* =========================================================
   HELPERS
   ========================================================= */

function findPatient(id) { return PATIENTS.find(p => p.id === id); }
function findDoctor(id) { return DOCTORS.find(d => d.id === id); }
function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

function todayFormatted() {
  const d = new Date();
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function todayShort() {
  const d = new Date();
  return String(d.getDate()).padStart(2,'0') + '/' + String(d.getMonth()+1).padStart(2,'0') + '/' + d.getFullYear();
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function escapeAttr(str) { return escapeHtml(str); }


/* =========================================================
   CLINICAL HISTORY STATE INIT
   ========================================================= */

function initClinicalState(p) {

  state.clinical = {

    stepIndex: 0,
    consultationType: 'allopathy',

    chat: {
      log: [ { role: 'ai', text: "Hello, I'm CareLink's clinical history assistant. I'll ask you a few questions about your concern before your consultation. What is the main health issue you'd like to discuss today?" } ],
      stage: 'chiefComplaint',
      queue: [],
      currentQuestion: null,
      checklistSelection: [],
      draft: '',
      voiceChatEnabled: false,
      voiceChatPromptSpoken: ''
    },

    answers: {
      chiefComplaint: '',
      hpi: { onset: '', duration: '', location: '', character: '', severity: '', aggravating: '', relieving: '', progression: '', previousEpisodes: '', associatedSymptoms: [] },
      hpiExtra: {},
      pastMedical: clone(p.pastMedicalHistory),
      pastSurgical: clone(p.pastSurgicalHistory),
      drugHistory: clone(p.drugHistory),
      allergyHistory: clone(p.allergyHistory),
      familyHistory: clone(p.familyHistory),
      personalHistory: clone(p.personalHistory),
      reviewOfSystems: [],
      reviewOfSystemsOther: '',
      ayush: { prakriti: '', vikriti: '', sara: '', samhanana: '', pramana: '', satmya: '', sattva: '', aharaShakti: '', vyayamaShakti: '', vaya: '' }
    },

    category: 'general',
    redFlag: false,
    redFlagReasons: [],

    screen: 'form', // summary step sub-screen: form | review | doctorSelect | doctorConfirm | registered
    selectedDoctorId: null

  };

}

function getClinicalSteps() {
  // Only the current issue is asked of the patient directly. Past medical,
  // surgical, drug, allergy, family, and personal history are pulled straight
  // from the patient's existing profile (see initClinicalState) and are shown
  // to the doctor without re-asking the patient for them.
  const steps = ['consultType', 'chat'];
  if (state.clinical.consultationType === 'ayush') steps.push('ayush');
  steps.push('summary');
  return steps;
}

function currentClinicalStepKey() {
  return getClinicalSteps()[state.clinical.stepIndex];
}

function goNextClinicalStep() {
  state.clinical.stepIndex++;
  render();
}

function goBackClinicalStep() {
  if (state.clinical.stepIndex > 0) {
    state.clinical.stepIndex--;
    render();
  }
}

const STEP_LABELS = {
  consultType: 'Consultation Type',
  chat: 'Your Health Issue',
  pastMedical: 'Past Medical History',
  pastSurgical: 'Past Surgical History',
  drugHistory: 'Drug History',
  allergyHistory: 'Allergy History',
  familyHistory: 'Family History',
  personalHistory: 'Personal History',
  reviewOfSystems: 'Review of Systems',
  ayush: 'AYUSH Assessment',
  summary: 'Physician-Ready Summary'
};

function renderWizardProgress() {
  const steps = getClinicalSteps();
  const cur = state.clinical.stepIndex;
  return `
    <div class="wizard-progress">
      ${steps.map((s, i) => `
        <span class="step-dot ${i === cur ? 'current' : (i < cur ? 'done' : '')}">${i+1}. ${STEP_LABELS[s]}</span>
      `).join('')}
    </div>
  `;
}


/* =========================================================
   APP ROOT + MAIN RENDER
   ========================================================= */

const app = document.getElementById('app');

function render() {
  document.body.classList.toggle('dark-mode', state.darkMode);
  if (state.route === 'roleSelect') return renderRoleSelect();
  if (state.route === 'patientLogin') return renderLogin('patient');
  if (state.route === 'doctorLogin') return renderLogin('doctor');
  if (state.route.startsWith('patient')) return renderPatientShell();
  if (state.route.startsWith('doctor')) return renderDoctorShell();
}

function toggleTheme() {
  state.darkMode = !state.darkMode;
  localStorage.setItem('carelink-theme', state.darkMode ? 'dark' : 'light');
  render();
}

function renderLogo() {
  return `
    <div class="brand-lockup">
      <div class="brand-mark">♡</div>
      <div>
        <div class="brand-name">CareLink</div>
        <div class="brand-tagline">Healthcare for Everyone</div>
      </div>
    </div>
  `;
}

function renderThemeToggle() {
  return `
    <button class="theme-toggle" onclick="toggleTheme()" title="${state.darkMode ? 'Switch to light mode' : 'Switch to dark mode'}">
      <span>${state.darkMode ? '☀' : '☾'}</span>
      ${state.darkMode ? 'Light' : 'Dark'}
    </button>
  `;
}

function iconFor(key) {
  const icons = {
    patientDashboard: '⌂',
    patientConsult: '⚕',
    patientHistory: '▤',
    patientReports: '▣',
    patientUpload: '⇧',
    doctorProfile: '◎',
    doctorQueue: '☷'
  };
  return icons[key] || '•';
}

function renderAppShell({ role, person, tabs, body }) {
  const navHtml = tabs.map(t => `
    <button class="${state.route === t.key ? 'active' : ''}" onclick="${role === 'Patient' ? `switchPatientTab('${t.key}')` : `switchDoctorTab('${t.key}')`}">
      <span class="nav-icon">${iconFor(t.key)}</span>
      <span>${t.label}</span>
    </button>
  `).join('');

  return `
    <div class="app-shell">
      <aside class="sidebar">
        ${renderLogo()}
        <nav class="nav">${navHtml}</nav>
        <div class="sidebar-footer">
          ${renderThemeToggle()}
          <button class="support-button" onclick="alert('Prototype help and support desk.')"><span class="nav-icon">?</span> Help & Support</button>
          <button class="logout-button" onclick="logout()"><span class="nav-icon">↪</span> Logout</button>
        </div>
      </aside>
      <main class="main-panel">
        <div class="mobile-topbar">
          ${renderLogo()}
          ${renderThemeToggle()}
        </div>
        <div class="page-strip">
          <div>
            <div class="page-kicker">${role} Workspace</div>
            <h1>${role === 'Patient' ? 'Welcome back, ' + person.name : person.name}</h1>
          </div>
          <span class="tag">${role === 'Patient' ? 'Profile Active' : person.specialty}</span>
        </div>
        <div class="container">${body}</div>
      </main>
    </div>
  `;
}


/* =========================================================
   ROLE SELECT
   ========================================================= */

function renderRoleSelect() {
  app.innerHTML = `
    <div class="center-screen">
      <div class="role-page">
        <div class="role-topline">
          ${renderLogo()}
          ${renderThemeToggle()}
        </div>
        <div class="role-hero">
          <div>
            <h1>Welcome to CareLink</h1>
            <p>Bridging the gap between patients and healthcare with structured history, reports, and consultation workflows.</p>
          </div>
          <div class="quote-note">“Good healthcare creates brighter days.”</div>
        </div>
        <div class="role-choice-grid">
          <button class="role-choice-card" onclick="state.route='patientLogin';render()">
            <span class="role-avatar patient-avatar"></span>
            <strong>Continue as Patient</strong>
            <span>Access consultation, upload reports, and manage your health record.</span>
            <span class="role-cta">Continue as Patient →</span>
          </button>
          <button class="role-choice-card doctor-card-select" onclick="state.route='doctorLogin';render()">
            <span class="role-avatar doctor-avatar"></span>
            <strong>Continue as Doctor</strong>
            <span>View patient cases, respond to consultations, and manage records.</span>
            <span class="role-cta">Continue as Doctor →</span>
          </button>
        </div>
        <div class="role-benefits">
          <span>Secure & Private</span>
          <span>Accessible Healthcare</span>
          <span>For a Healthier Tomorrow</span>
        </div>
      </div>
    </div>
  `;
}


/* =========================================================
   LOGIN
   ========================================================= */

function renderLogin(role) {
  const isPatient = role === 'patient';
  app.innerHTML = `
    <div class="center-screen">
      <div class="login-card">
        ${renderLogo()}
        <div class="login-head">
          <div>
            <h1>${isPatient ? 'Patient Login' : 'Doctor Login'}</h1>
            <div class="sub">${isPatient ? 'Sign in with your ABHA ID (mock).' : 'Sign in with your provider credentials (mock).'}</div>
          </div>
          ${renderThemeToggle()}
        </div>
        ${isPatient ? `
          <label>ABHA ID</label>
          <input type="text" id="loginId" placeholder="e.g. 14-2233-4455-6677" value="14-2233-4455-6677">
          <label>Password</label>
          <input type="password" id="loginPass" placeholder="password" value="patient123">
          <div class="hint">Demo login — ABHA ID: 14-2233-4455-6677 · Password: patient123</div>
        ` : `
          <label>Username</label>
          <input type="text" id="loginId" placeholder="e.g. anjali" value="anjali">
          <label>Password</label>
          <input type="password" id="loginPass" placeholder="password" value="doctor123">
          <div class="hint">Demo login — Username: anjali · Password: doctor123<br>(others: vikram, meera, karan, priya — same password)</div>
        `}
        <button class="btn" style="width:100%;margin-top:14px;" onclick="doLogin('${role}')">Sign In</button>
        <button class="btn secondary" style="width:100%;margin-top:8px;" onclick="state.route='roleSelect';render()">Back</button>
        <div id="loginErr" class="error-text">${state.loginError || ''}</div>
      </div>
    </div>
  `;
}

function doLogin(role) {
  const id = document.getElementById('loginId').value.trim();
  const pass = document.getElementById('loginPass').value.trim();

  if (role === 'patient') {
    const p = PATIENTS.find(x => x.abhaId === id && x.password === pass);
    if (!p) { state.loginError = 'Invalid ABHA ID or password.'; render(); return; }
    state.currentPatient = p;
    state.loginError = '';
    state.route = 'patientDashboard';
    render();
  } else {
    const d = DOCTORS.find(x => x.username === id && x.password === pass);
    if (!d) { state.loginError = 'Invalid username or password.'; render(); return; }
    state.currentDoctor = d;
    state.loginError = '';
    state.route = 'doctorProfile';
    render();
  }
}

function logout() {
  state.currentPatient = null;
  state.currentDoctor = null;
  state.activePatientId = null;
  state.route = 'roleSelect';
  render();
}


/* =========================================================
   PATIENT SHELL / NAVIGATION
   ========================================================= */

function renderPatientShell() {
  const p = state.currentPatient;

  const tabs = [
    { key: 'patientDashboard', label: 'Dashboard' },
    { key: 'patientConsult', label: 'Start Consultation' },
    { key: 'patientHistory', label: 'Medical History' },
    { key: 'patientReports', label: 'My Medical Reports' },
    { key: 'patientUpload', label: 'Upload Report' }
  ];

  let body = '';
  if (state.route === 'patientDashboard') body = renderPatientDashboardBody(p);
  else if (state.route === 'patientHistory') body = renderPatientHistoryBody(p);
  else if (state.route === 'patientReports') body = renderPatientReportsBody(p);
  else if (state.route === 'patientUpload') body = renderPatientUploadBody(p);
  else if (state.route === 'patientConsult') body = renderPatientConsultFlow(p);

  app.innerHTML = renderAppShell({ role: 'Patient', person: p, tabs, body });

  if (state.route === 'patientConsult' && currentClinicalStepKey() === 'chat') {
    syncVoiceChat();
  }
}

function switchPatientTab(tab) {
  if (tab === 'patientConsult') {
    initClinicalState(state.currentPatient);
  }
  state.route = tab;
  render();
}


/* =========================================================
   INTEGRATION STATUS (prototype-only, reusable card)
   ========================================================= */

function renderIntegrationStatusCard() {
  return `
    <div class="card">
      <h2>Integration Status</h2>
      <div class="muted" style="margin-bottom:12px;">
        This demonstrates the intended future integration. No real ABDM or hospital-system connection exists in this prototype.
      </div>
      <div class="integration-list">
        <div class="integration-row"><span>ABDM</span><span class="status-mock">Prototype / Mock</span></div>
        <div class="integration-row"><span>Hospital Information System</span><span class="status-mock">Prototype / Mock</span></div>
        <div class="integration-row"><span>Clinical History</span><span class="status-ready">Structured ✓</span></div>
        <div class="integration-row"><span>Medical Reports</span><span class="status-ready">Digitized ✓</span></div>
        <div class="integration-row"><span>Physician Summary</span><span class="status-ready">Ready ✓</span></div>
      </div>
    </div>
  `;
}


/* =========================================================
   PATIENT DASHBOARD
   ========================================================= */

function renderPatientDashboardBody(p) {

  const lastConsultation = p.consultationHistory.length
    ? p.consultationHistory[p.consultationHistory.length - 1]
    : null;

  return `

    <div class="card dashboard-welcome">
      <div class="dashboard-profile-header">
        <div>
          <div class="dashboard-eyebrow">PATIENT DASHBOARD</div>
          <h2>Welcome, ${p.name} 👋</h2>
          <div class="muted">Your personal health information and consultation services in one place.</div>
        </div>
        <span class="tag">Profile Active</span>
      </div>

      <h3 style="margin-top:6px;">Patient Details</h3>
      <div class="patient-details-grid">
        <div><span class="detail-label">Full Name</span><strong>${p.name}</strong></div>
        <div><span class="detail-label">Age</span><strong>${p.age} years</strong></div>
        <div><span class="detail-label">Gender</span><strong>${p.gender}</strong></div>
        <div><span class="detail-label">ABHA ID</span><strong>${p.abhaId}</strong></div>
        <div><span class="detail-label">Height</span><strong>${p.heightCm} cm</strong></div>
        <div><span class="detail-label">Weight</span><strong>${p.weightKg} kg</strong></div>
        <div><span class="detail-label">BMI</span><strong>${p.bmi}</strong></div>
        <div><span class="detail-label">Profile Status</span><strong>${p.profileStatus}</strong></div>
      </div>
    </div>


    <div class="card">
      <h2>What would you like to do?</h2>
      <div class="dashboard-actions-grid four-actions">

        <div class="dashboard-action-card primary-action">
          <div class="action-icon">🩺</div>
          <h3>Start Clinical History</h3>
          <p class="muted">Begin a structured clinical history-taking session before meeting a doctor.</p>
          <button class="btn" onclick="switchPatientTab('patientConsult')">Start Clinical History</button>
        </div>

        <div class="dashboard-action-card">
          <div class="action-icon">📄</div>
          <h3>Upload New Medical Report</h3>
          <p class="muted">Digitize a lab report, scan, or prescription into your record.</p>
          <button class="btn secondary" onclick="switchPatientTab('patientUpload')">Upload New Medical Report</button>
        </div>

        <div class="dashboard-action-card">
          <div class="action-icon">📋</div>
          <h3>Medical History</h3>
          <p class="muted">Review your past conditions, surgeries, medicines, and allergies.</p>
          <button class="btn secondary" onclick="switchPatientTab('patientHistory')">View Medical History</button>
        </div>

        <div class="dashboard-action-card">
          <div class="action-icon">🧾</div>
          <h3>My Medical Reports</h3>
          <p class="muted">Browse previously uploaded documents and reports.</p>
          <button class="btn secondary" onclick="switchPatientTab('patientReports')">View My Reports</button>
        </div>

      </div>
    </div>


    <div class="card">
      <h2>Health Snapshot</h2>
      <div class="dashboard-stats five-stats">
        <div class="dashboard-stat"><div class="stat-number">${p.ongoingTreatments.length}</div><div class="stat-label">Ongoing Conditions</div></div>
        <div class="dashboard-stat"><div class="stat-number">${p.drugHistory.length}</div><div class="stat-label">Current Medicines</div></div>
        <div class="dashboard-stat"><div class="stat-number">${p.allergyHistory.length}</div><div class="stat-label">Known Allergies</div></div>
        <div class="dashboard-stat"><div class="stat-number">${p.consultationHistory.length}</div><div class="stat-label">Past Consultations</div></div>
        <div class="dashboard-stat"><div class="stat-number">${p.bmi}</div><div class="stat-label">BMI</div></div>
      </div>
    </div>


    <div class="card">
      <h2>Next Step</h2>
      ${
        p.upcomingAppointment
          ? `
            <div class="next-step-card">
              <strong>Upcoming Appointment</strong>
              <div class="appt-grid">
                <div><span class="detail-label">Doctor</span><strong>${p.upcomingAppointment.doctor}</strong></div>
                <div><span class="detail-label">Specialty</span><strong>${p.upcomingAppointment.specialty}</strong></div>
                <div><span class="detail-label">Date</span><strong>${p.upcomingAppointment.date}</strong></div>
                <div><span class="detail-label">Time</span><strong>${p.upcomingAppointment.time}</strong></div>
              </div>
              <div style="margin-top:10px;"><span class="tag">${p.upcomingAppointment.status}</span></div>
            </div>
          `
          : `
            <div class="next-step-empty">
              <div>No upcoming appointments.</div>
              <div class="muted" style="margin-top:6px;">Start a clinical history whenever you need medical assistance.</div>
              <button class="btn" onclick="switchPatientTab('patientConsult')">Start Clinical History</button>
            </div>
          `
      }
    </div>


    <div class="card">
      <h3>Recent Consultation</h3>
      ${
        lastConsultation
          ? `
            <div class="dashboard-info"><strong>Date</strong><span>${lastConsultation.date}</span></div>
            <div class="dashboard-info"><strong>Doctor</strong><span>${lastConsultation.doctor}</span></div>
            <div class="dashboard-info"><strong>Specialty</strong><span>${lastConsultation.specialty}</span></div>
            <div class="dashboard-info"><strong>Diagnosis</strong><span>${lastConsultation.diagnosis}</span></div>
            <div class="dashboard-info"><strong>Treatment</strong><span>${lastConsultation.treatment}</span></div>
            <div class="dashboard-info"><strong>Prescription Status</strong><span>${lastConsultation.prescription.length ? 'Prescribed' : 'No medication prescribed'}</span></div>
            <button class="btn secondary" style="margin-top:10px;" onclick="switchPatientTab('patientHistory')">View Medical History</button>
          `
          : `<div class="muted">No previous consultations available.</div>`
      }
    </div>

    ${renderIntegrationStatusCard()}

  `;
}


/* =========================================================
   MEDICAL HISTORY (separate page — past clinical info)
   ========================================================= */

function renderPatientHistoryBody(p) {

  const pmh = p.pastMedicalHistory;
  const pmhList = [];
  if (pmh.diabetes) pmhList.push('Diabetes');
  if (pmh.hypertension) pmhList.push('Hypertension');
  if (pmh.asthma) pmhList.push('Asthma');
  if (pmh.heartDisease) pmhList.push('Heart disease');
  if (pmh.kidneyDisease) pmhList.push('Kidney disease');
  if (pmh.other) pmhList.push(pmh.other);

  const fh = p.familyHistory;
  const fhList = [];
  if (fh.diabetes) fhList.push('Diabetes');
  if (fh.hypertension) fhList.push('Hypertension');
  if (fh.heartDisease) fhList.push('Heart disease');
  if (fh.cancer) fhList.push('Cancer');
  if (fh.other) fhList.push(fh.other);

  return `

    <div class="card">
      <h2>Medical History</h2>
      <div class="muted" style="margin-bottom:14px;">Historical clinical information. For current identity and profile details, see the Dashboard.</div>

      <h3>Previous Treatments</h3>
      <ul class="plain">
        ${p.previousTreatments.map(t => `<li>${escapeHtml(t)}</li>`).join('') || '<li class="muted">None</li>'}
      </ul>

      <h3 style="margin-top:16px;">Past Medical History</h3>
      <ul class="plain">
        ${pmhList.length ? pmhList.map(x => `<li>${escapeHtml(x)}</li>`).join('') : '<li class="muted">No known chronic conditions recorded</li>'}
      </ul>

      <h3 style="margin-top:16px;">Past Surgical History</h3>
      <ul class="plain">
        ${p.pastSurgicalHistory.length
          ? p.pastSurgicalHistory.map(s => `<li>${escapeHtml(s.surgery)} — ${escapeHtml(s.year)}</li>`).join('')
          : '<li class="muted">None recorded</li>'}
      </ul>

      <h3 style="margin-top:16px;">Drug History</h3>
      <ul class="plain">
        ${p.drugHistory.length
          ? p.drugHistory.map(d => `<li>${escapeHtml(d.name)} — ${escapeHtml(d.dosage)}, ${escapeHtml(d.frequency)}</li>`).join('')
          : '<li class="muted">None</li>'}
      </ul>

      <h3 style="margin-top:16px;">Allergy History</h3>
      <ul class="plain">
        ${p.allergyHistory.length
          ? p.allergyHistory.map(a => `<li>${escapeHtml(a.allergy)} (${escapeHtml(a.type)}) — Reaction: ${escapeHtml(a.reaction)}</li>`).join('')
          : '<li class="muted">None recorded</li>'}
      </ul>

      <h3 style="margin-top:16px;">Family History</h3>
      <ul class="plain">
        ${fhList.length ? fhList.map(x => `<li>${escapeHtml(x)}</li>`).join('') : '<li class="muted">No significant family history recorded</li>'}
      </ul>

      <h3 style="margin-top:16px;">Personal History</h3>
      <ul class="plain">
        <li>Smoking: ${escapeHtml(p.personalHistory.smoking)}</li>
        <li>Alcohol: ${escapeHtml(p.personalHistory.alcohol)}</li>
        <li>Diet: ${escapeHtml(p.personalHistory.diet)}</li>
        <li>Physical Activity: ${escapeHtml(p.personalHistory.activity)}</li>
        <li>Sleep: ${escapeHtml(p.personalHistory.sleep)}</li>
      </ul>
    </div>


    <div class="card">
      <h2>Consultation History</h2>
      ${
        p.consultationHistory.length === 0
          ? `<div class="muted">No previous consultations.</div>`
          : p.consultationHistory.slice().reverse().map(c => `
            <div style="border-bottom:1px solid #f0f2f4;padding:12px 0;">
              <div><strong>${c.date}</strong> — ${c.doctor} <span class="tag">${c.specialty}</span></div>
              <div class="muted" style="margin-top:4px;">Diagnosis: ${escapeHtml(c.diagnosis)}</div>
              <div class="muted">Treatment: ${escapeHtml(c.treatment)}</div>
              ${c.prescription.length ? `<div class="muted">Prescription: ${c.prescription.map(rx => `${escapeHtml(rx.name)} (${escapeHtml(rx.dosage)}, ${escapeHtml(rx.frequency)}, ${escapeHtml(rx.duration)})`).join('; ')}</div>` : ''}
            </div>
          `).join('')
      }
    </div>

  `;
}


/* =========================================================
   MY MEDICAL REPORTS
   ========================================================= */

function renderPatientReportsBody(p) {
  return `
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <h2 style="margin:0;">My Medical Reports</h2>
        <button class="btn" onclick="switchPatientTab('patientUpload')">+ Upload New Report</button>
      </div>
      <div class="muted" style="margin:8px 0 16px;">Previously uploaded documents, kept separate from your Medical History.</div>

      <div class="report-grid">
        ${p.reports.map(r => renderReportCard(r)).join('') || '<div class="muted">No reports uploaded yet.</div>'}
      </div>
    </div>
  `;
}

function renderReportCard(r) {
  const expanded = state.expandedReportId === r.id;
  return `
    <div class="report-card">
      <div class="report-type">${escapeHtml(r.type)}</div>
      <h4>${escapeHtml(r.fileName)}</h4>
      <div class="report-meta">Uploaded: ${escapeHtml(r.uploadDate)} · <span class="tag">${escapeHtml(r.status)}</span></div>
      <div class="row">
        <button class="btn secondary" onclick="toggleReportView('${r.id}')">${expanded ? 'Hide' : 'View'}</button>
        <button class="btn secondary" onclick="analyzeExistingReport('${r.id}')">Analyze</button>
      </div>
      ${expanded ? renderExtractedBox(r.extracted, r.type) : ''}
    </div>
  `;
}

function renderExtractedBox(extracted, type) {
  const data = extracted || MOCK_EXTRACTIONS[type] || MOCK_EXTRACTIONS['Other'];
  return `
    <div class="extracted-box">
      <div class="muted" style="margin-bottom:6px;">Simulated document analysis (prototype — not real OCR)</div>
      <table>
        ${data.map(([k, v]) => `<tr><td>${escapeHtml(k)}</td><td>${escapeHtml(v)}</td></tr>`).join('')}
      </table>
    </div>
  `;
}

function toggleReportView(reportId) {
  state.expandedReportId = state.expandedReportId === reportId ? null : reportId;
  render();
}

function analyzeExistingReport(reportId) {
  const p = state.currentPatient;
  const r = p.reports.find(x => x.id === reportId);
  if (!r) return;
  if (!r.extracted) {
    r.extracted = MOCK_EXTRACTIONS[r.type] || MOCK_EXTRACTIONS['Other'];
  }
  r.status = 'Reviewed';
  state.expandedReportId = reportId;
  render();
}


/* =========================================================
   UPLOAD NEW MEDICAL REPORT
   ========================================================= */

function renderPatientUploadBody(p) {
  const draft = state.uploadDraft;

  return `
    <div class="card">
      <h2>Upload New Medical Report</h2>
      <div class="muted" style="margin-bottom:14px;">Prototype simulation — accepted formats: PDF, JPG, JPEG, PNG.</div>

      <div class="digitization-flow">
        <span class="step ${draft.file ? 'done' : ''}">1. Upload</span><span class="arrow">→</span>
        <span class="step ${draft.file ? 'done' : ''}">2. Document Selected</span><span class="arrow">→</span>
        <span class="step ${draft.analyzed ? 'done' : ''}">3. Analysis</span><span class="arrow">→</span>
        <span class="step ${draft.analyzed ? 'done' : ''}">4. Structured Data</span><span class="arrow">→</span>
        <span class="step ${draft.savedReportId ? 'done' : ''}">5. Added to Record</span>
      </div>

      <div class="upload-dropzone">
        <input type="file" id="reportFileInput" accept=".pdf,.jpg,.jpeg,.png" style="display:none" onchange="handleReportFileSelected(this)">
        <button class="btn secondary" onclick="document.getElementById('reportFileInput').click()">Choose File</button>
        <div class="muted">${draft.file ? `Selected: ${escapeHtml(draft.file.name)}` : 'No file selected yet.'}</div>
      </div>

      <label>Document Type</label>
      <select id="reportTypeSelect" onchange="state.uploadDraft.type=this.value">
        ${REPORT_TYPES.map(t => `<option value="${t}" ${draft.type === t ? 'selected' : ''}>${t}</option>`).join('')}
      </select>

      <label>Upload Date</label>
      <input type="text" value="${todayFormatted()}" disabled>

      <label>Upload Status</label>
      <input type="text" value="${draft.savedReportId ? 'Saved to My Medical Reports' : (draft.analyzed ? 'Analyzed' : (draft.file ? 'Ready to analyze' : 'Awaiting file'))}" disabled>

      <div class="row" style="margin-top:14px;">
        <button class="btn" ${draft.file ? '' : 'disabled'} onclick="simulateDocumentAnalysis()">Analyze Document</button>
        <button class="btn secondary" onclick="switchPatientTab('patientReports')">Cancel / Back to Reports</button>
      </div>

      ${draft.analyzed ? `
        <div class="card" style="margin-top:20px;background:#fbfcfd;">
          <h3>Document Analysis</h3>
          <div class="muted" style="margin-bottom:10px;">This is a prototype simulation. No real OCR engine is used.</div>
          <div><strong>Document Type:</strong> ${escapeHtml(draft.type)}</div>
          <div class="extracted-box">
            <div class="muted" style="margin-bottom:6px;">Extracted Information</div>
            <table>
              ${(MOCK_EXTRACTIONS[draft.type] || MOCK_EXTRACTIONS['Other']).map(([k,v]) => `<tr><td>${escapeHtml(k)}</td><td>${escapeHtml(v)}</td></tr>`).join('')}
            </table>
          </div>
          <div class="row" style="margin-top:12px;">
            <button class="btn" onclick="addReportToMedicalHistory()">Add to Medical History</button>
            <button class="btn secondary" onclick="saveUploadedReport()">Save Report</button>
          </div>
        </div>
      ` : ''}

    </div>
  `;
}

function handleReportFileSelected(input) {
  if (input.files && input.files.length) {
    state.uploadDraft.file = { name: input.files[0].name };
    state.uploadDraft.analyzed = false;
    state.uploadDraft.savedReportId = null;
  }
  render();
}

function simulateDocumentAnalysis() {
  if (!state.uploadDraft.file) return;
  state.uploadDraft.analyzed = true;
  render();
}

function saveUploadedReport() {
  const p = state.currentPatient;
  const draft = state.uploadDraft;
  if (!draft.file) return;

  const newReport = {
    id: 'r' + Date.now(),
    fileName: draft.file.name,
    type: draft.type,
    uploadDate: todayFormatted(),
    status: 'Uploaded',
    extracted: draft.analyzed ? (MOCK_EXTRACTIONS[draft.type] || MOCK_EXTRACTIONS['Other']) : null
  };

  p.reports.push(newReport);
  state.uploadDraft.savedReportId = newReport.id;
  render();
}

function addReportToMedicalHistory() {
  const p = state.currentPatient;
  const draft = state.uploadDraft;
  if (!draft.analyzed) return;

  if (!draft.savedReportId) {
    saveUploadedReport();
  }

  p.previousTreatments.push(`${draft.type} reviewed (${todayFormatted()}) — added from uploaded report`);
  render();
}


/* =========================================================
   CLINICAL HISTORY FLOW — DISPATCHER
   ========================================================= */

function renderPatientConsultFlow(p) {
  if (!state.clinical) initClinicalState(p);

  const stepKey = currentClinicalStepKey();

  if (stepKey === 'consultType') return renderConsultTypeStep();
  if (stepKey === 'chat') return renderClinicalChatStep();
  if (stepKey === 'pastMedical') return renderPastMedicalStep();
  if (stepKey === 'pastSurgical') return renderPastSurgicalStep();
  if (stepKey === 'drugHistory') return renderDrugHistoryStep();
  if (stepKey === 'allergyHistory') return renderAllergyHistoryStep();
  if (stepKey === 'familyHistory') return renderFamilyHistoryStep();
  if (stepKey === 'personalHistory') return renderPersonalHistoryStep();
  if (stepKey === 'reviewOfSystems') return renderReviewOfSystemsStep();
  if (stepKey === 'ayush') return renderAyushStep();
  if (stepKey === 'summary') return renderSummaryStepDispatcher(p);

  return '<div class="card">Unknown step.</div>';
}

function renderRedFlagBanner() {
  if (!state.clinical.redFlag) return '';
  return `
    <div class="redflag-banner">
      <h4>⚠ Possible Red-Flag Symptoms Detected</h4>
      <p>This response may require urgent clinical attention. The system will prioritize clinical review rather than routine queueing.</p>
      <div class="muted" style="margin-bottom:10px;">Detected: ${state.clinical.redFlagReasons.map(escapeHtml).join('; ')}</div>
      <button class="btn danger" onclick="alert('This is a prototype. In a real deployment this would connect you to urgent care.')">Seek Immediate Medical Assistance</button>
    </div>
  `;
}


/* =========================================================
   STEP 1 — CONSULTATION TYPE
   ========================================================= */

function renderConsultTypeStep() {
  const type = state.clinical.consultationType;
  return `
    <div class="card">
      ${renderWizardProgress()}
      <h2>Consultation Type</h2>
      <div class="muted">Choose the kind of consultation for this clinical history session.</div>

      <div class="consult-type-grid">
        <div class="consult-type-card ${type === 'allopathy' ? 'selected' : ''}" onclick="selectConsultationType('allopathy')">
          <div class="action-icon">💊</div>
          <h3>Modern Medicine / Allopathy</h3>
          <p class="muted">Standard clinical history-taking workflow.</p>
        </div>
        <div class="consult-type-card ${type === 'ayush' ? 'selected' : ''}" onclick="selectConsultationType('ayush')">
          <div class="action-icon">🌿</div>
          <h3>AYUSH</h3>
          <p class="muted">Includes an additional prototype AYUSH assessment.</p>
        </div>
      </div>

      <div class="wizard-nav-row">
        <span></span>
        <button class="btn" onclick="goNextClinicalStep()">Continue</button>
      </div>
    </div>
  `;
}

function selectConsultationType(type) {
  state.clinical.consultationType = type;
  render();
}


/* =========================================================
   STEP 2 — CHAT (CHIEF COMPLAINT + ADAPTIVE HPI)
   ========================================================= */

function renderClinicalChatStep() {
  const chat = state.clinical.chat;

  const logHtml = chat.log.map(m => `
    <div class="msg ${m.role === 'ai' ? 'ai' : (m.role === 'redflag' ? 'ai chat-redflag-msg' : 'patient')}">${escapeHtml(m.text)}</div>
  `).join('');

  let controlHtml = '';
  const currentPrompt = chat.currentQuestion ? chat.currentQuestion.prompt : chat.log.slice().reverse().find(m => m.role === 'ai')?.text;
  const speechControls = currentPrompt ? `
    <div class="speech-controls">
      <button class="btn secondary speech-button" onclick="toggleVoiceChat()">${chat.voiceChatEnabled ? 'Disable Voice Chat' : 'Enable Voice Chat'}</button>
    </div>
  ` : '';

  if (chat.stage === 'chiefComplaint' || (chat.stage === 'followups' && chat.currentQuestion && chat.currentQuestion.type === 'text')) {
    controlHtml = `
      <div class="chat-input-row">
        <input type="text" id="chatInput" placeholder="Type your answer..." value="${escapeAttr(chat.draft)}"
          onkeydown="if(event.key==='Enter'){handleChatSend();}">
        <button class="btn voice-button" onclick="toggleVoiceInput('chatInput', handleChatSend)" title="Speak your answer">🎙</button>
        <button class="btn" onclick="handleChatSend()">Send</button>
      </div>
    `;
  } else if (chat.stage === 'followups' && chat.currentQuestion) {
    const q = chat.currentQuestion;
    if (q.type === 'scale') {
      controlHtml = `<div class="scale-buttons">${[1,2,3,4,5,6,7,8,9,10].map(n => `<button onclick="handleChatOptionAnswer('${n}/10', '${n}')">${n}</button>`).join('')}</div>`;
    } else if (q.type === 'yesno') {
      controlHtml = `<div class="option-buttons"><button onclick="handleChatOptionAnswer('Yes','Yes')">Yes</button><button onclick="handleChatOptionAnswer('No','No')">No</button></div>`;
    } else if (q.type === 'yesno-tag') {
      controlHtml = `<div class="option-buttons">
        <button onclick="handleChatYesNoTag(true)">Yes</button>
        <button onclick="handleChatYesNoTag(false)">No</button>
      </div>`;
    } else if (q.type === 'buttons') {
      controlHtml = `<div class="option-buttons">${q.options.map(o => `<button onclick="handleChatOptionAnswer('${escapeAttr(o)}', '${escapeAttr(o)}')">${escapeHtml(o)}</button>`).join('')}</div>`;
    } else if (q.type === 'checkbox') {
      controlHtml = `
        <div class="checkbox-grid">
          ${q.options.map(o => `
            <label class="checkbox-chip ${chat.checklistSelection.includes(o) ? 'checked' : ''}">
              <input type="checkbox" ${chat.checklistSelection.includes(o) ? 'checked' : ''} onchange="toggleChatChecklistItem('${escapeAttr(o)}')">
              ${escapeHtml(o)}
            </label>
          `).join('')}
        </div>
        <button class="btn" onclick="confirmChatChecklist()">Continue</button>
      `;
    }
  } else if (chat.stage === 'done') {
    controlHtml = `<button class="btn" onclick="goNextClinicalStep()">Continue</button>`;
  }

  return `
    <div class="card">
      ${renderWizardProgress()}
      <h2>What issue are you experiencing?</h2>
      <div class="progress-note">We'll only ask about your current issue — your existing medical history is pulled from your profile automatically.</div>

      ${renderRedFlagBanner()}

      <div class="chat-window" id="chatWindow">${logHtml}</div>
      ${speechControls}
      ${controlHtml}
      <div id="voiceStatus" class="hint" style="display:none;"></div>

      <div class="hint">This assistant only collects information — it does not diagnose or give medical advice.</div>

      <div class="wizard-nav-row">
        <button class="btn secondary" onclick="goBackClinicalStep()">Back</button>
        <span></span>
      </div>
    </div>
  `;
}

function scrollChatToBottom() {
  const cw = document.getElementById('chatWindow');
  if (cw) cw.scrollTop = cw.scrollHeight;
}

function handleChatSend() {
  const inputEl = document.getElementById('chatInput');
  if (!inputEl) return;
  const text = inputEl.value.trim();
  if (!text) return;

  const chat = state.clinical.chat;
  chat.log.push({ role: 'patient', text });
  chat.draft = '';

  if (chat.stage === 'chiefComplaint') {
    state.clinical.answers.chiefComplaint = text;
    checkRedFlagForText(text);
    const category = classifyComplaint(text);
    state.clinical.category = category;
    chat.queue = (CLINICAL_QUESTION_BANKS[category] || CLINICAL_QUESTION_BANKS.general).slice();
    chat.stage = 'followups';
    askNextChatQuestion();
  } else if (chat.stage === 'followups' && chat.currentQuestion) {
    saveHpiAnswer(chat.currentQuestion, text);
    checkRedFlagForText(text);
    askNextChatQuestion();
  }

  render();
  scrollChatToBottom();
}

function handleChatOptionAnswer(labelText, storeValue) {
  const chat = state.clinical.chat;
  if (!chat.currentQuestion) return;
  chat.log.push({ role: 'patient', text: labelText });
  saveHpiAnswer(chat.currentQuestion, storeValue);
  checkRedFlagForText(labelText);
  askNextChatQuestion();
  render();
  scrollChatToBottom();
}

function handleChatYesNoTag(isYes) {
  const chat = state.clinical.chat;
  const q = chat.currentQuestion;
  if (!q) return;
  chat.log.push({ role: 'patient', text: isYes ? 'Yes' : 'No' });
  if (isYes) {
    state.clinical.answers.hpi.associatedSymptoms.push(q.tag);
    checkRedFlagForText(q.tag);
  }
  askNextChatQuestion();
  render();
  scrollChatToBottom();
}

function toggleChatChecklistItem(item) {
  const chat = state.clinical.chat;
  const idx = chat.checklistSelection.indexOf(item);
  if (idx === -1) chat.checklistSelection.push(item);
  else chat.checklistSelection.splice(idx, 1);
  render();
}

function confirmChatChecklist() {
  const chat = state.clinical.chat;
  const selection = chat.checklistSelection.slice();
  chat.log.push({ role: 'patient', text: selection.length ? selection.join(', ') : 'None' });
  if (selection.length && !selection.includes('None')) {
    state.clinical.answers.hpi.associatedSymptoms = state.clinical.answers.hpi.associatedSymptoms.concat(selection);
    checkRedFlagForText(selection.join(', '));
  }
  chat.checklistSelection = [];
  askNextChatQuestion();
  render();
  scrollChatToBottom();
}

function saveHpiAnswer(q, value) {
  if (q.field.startsWith('extra.')) {
    const key = q.field.split('.')[1];
    state.clinical.answers.hpiExtra[key] = value;
  } else if (q.field === 'associatedSymptoms') {
    state.clinical.answers.hpi.associatedSymptoms.push(value);
  } else {
    state.clinical.answers.hpi[q.field] = value;
  }
}

function checkRedFlagForText(text) {
  const reasons = detectRedFlags(text);
  if (reasons.length) {
    state.clinical.redFlag = true;
    const combined = Array.from(new Set(state.clinical.redFlagReasons.concat(reasons)));
    state.clinical.redFlagReasons = combined;
    state.clinical.chat.log.push({ role: 'redflag', text: 'Possible red-flag symptoms detected: ' + reasons.join('; ') });
  }
}

function askNextChatQuestion() {
  const chat = state.clinical.chat;
  if (chat.queue.length === 0) {
    chat.currentQuestion = null;
    chat.stage = 'done';
    chat.log.push({ role: 'ai', text: "Thank you — that's everything I need about your current issue. Your existing medical history will be pulled from your profile for the doctor." });
    return;
  }
  const q = chat.queue.shift();
  chat.currentQuestion = q;
  chat.log.push({ role: 'ai', text: q.prompt });
}


/* =========================================================
   STEP — PAST MEDICAL HISTORY
   ========================================================= */

function renderPastMedicalStep() {
  const pm = state.clinical.answers.pastMedical;
  const items = [ ['diabetes','Diabetes'], ['hypertension','Hypertension'], ['asthma','Asthma'], ['heartDisease','Heart disease'], ['kidneyDisease','Kidney disease'] ];
  return `
    <div class="card">
      ${renderWizardProgress()}
      ${renderRedFlagBanner()}
      <h2>Past Medical History</h2>
      <div class="checkbox-grid">
        ${items.map(([key,label]) => `
          <label class="checkbox-chip ${pm[key] ? 'checked' : ''}">
            <input type="checkbox" ${pm[key] ? 'checked' : ''} onchange="togglePastMedical('${key}')"> ${label}
          </label>
        `).join('')}
      </div>
      <label>Other</label>
      <div class="field-with-voice">
        <input type="text" id="pmOther" value="${escapeAttr(pm.other)}" placeholder="Any other known condition" onchange="state.clinical.answers.pastMedical.other=this.value">
        <button class="mini-voice-btn" onclick="toggleVoiceInput('pmOther', null)">🎙</button>
      </div>
      ${renderWizardNav()}
    </div>
  `;
}
function togglePastMedical(key) {
  state.clinical.answers.pastMedical[key] = !state.clinical.answers.pastMedical[key];
  render();
}

function renderWizardNav() {
  return `
    <div class="wizard-nav-row">
      <button class="btn secondary" onclick="goBackClinicalStep()">Back</button>
      <button class="btn" onclick="goNextClinicalStep()">Next</button>
    </div>
  `;
}


/* =========================================================
   STEP — PAST SURGICAL HISTORY
   ========================================================= */

function renderPastSurgicalStep() {
  const list = state.clinical.answers.pastSurgical;
  return `
    <div class="card">
      ${renderWizardProgress()}
      ${renderRedFlagBanner()}
      <h2>Past Surgical History</h2>
      ${list.length === 0 ? '<div class="empty-list-note">No surgeries recorded yet.</div>' : ''}
      ${list.map((s,i) => `
        <div class="list-row">
          <input type="text" placeholder="Surgery" value="${escapeAttr(s.surgery)}" onchange="updateSurgicalRow(${i},'surgery',this.value)">
          <input type="text" placeholder="Year" value="${escapeAttr(s.year)}" onchange="updateSurgicalRow(${i},'year',this.value)">
          <button class="btn danger" onclick="removeSurgicalRow(${i})">✕</button>
        </div>
      `).join('')}
      <button class="btn secondary" onclick="addSurgicalRow()">+ Add Surgery</button>
      ${renderWizardNav()}
    </div>
  `;
}
function addSurgicalRow() { state.clinical.answers.pastSurgical.push({ surgery: '', year: '' }); render(); }
function removeSurgicalRow(i) { state.clinical.answers.pastSurgical.splice(i,1); render(); }
function updateSurgicalRow(i, field, val) { state.clinical.answers.pastSurgical[i][field] = val; }


/* =========================================================
   STEP — DRUG HISTORY
   ========================================================= */

function renderDrugHistoryStep() {
  const list = state.clinical.answers.drugHistory;
  return `
    <div class="card">
      ${renderWizardProgress()}
      ${renderRedFlagBanner()}
      <h2>Drug History</h2>
      ${list.length === 0 ? '<div class="empty-list-note">No current/previous medicines recorded yet.</div>' : ''}
      ${list.map((d,i) => `
        <div class="list-row">
          <input type="text" placeholder="Medicine" value="${escapeAttr(d.name)}" onchange="updateDrugRow(${i},'name',this.value)">
          <input type="text" placeholder="Dosage" value="${escapeAttr(d.dosage)}" onchange="updateDrugRow(${i},'dosage',this.value)">
          <input type="text" placeholder="Frequency" value="${escapeAttr(d.frequency)}" onchange="updateDrugRow(${i},'frequency',this.value)">
          <button class="btn danger" onclick="removeDrugRow(${i})">✕</button>
        </div>
      `).join('')}
      <button class="btn secondary" onclick="addDrugRow()">+ Add Medicine</button>
      ${renderWizardNav()}
    </div>
  `;
}
function addDrugRow() { state.clinical.answers.drugHistory.push({ name: '', dosage: '', frequency: '' }); render(); }
function removeDrugRow(i) { state.clinical.answers.drugHistory.splice(i,1); render(); }
function updateDrugRow(i, field, val) { state.clinical.answers.drugHistory[i][field] = val; }


/* =========================================================
   STEP — ALLERGY HISTORY
   ========================================================= */

function renderAllergyHistoryStep() {
  const list = state.clinical.answers.allergyHistory;
  return `
    <div class="card">
      ${renderWizardProgress()}
      ${renderRedFlagBanner()}
      <h2>Allergy History</h2>
      ${list.length === 0 ? '<div class="empty-list-note">No known allergies recorded yet.</div>' : ''}
      ${list.map((a,i) => `
        <div class="list-row">
          <input type="text" placeholder="Allergy" value="${escapeAttr(a.allergy)}" onchange="updateAllergyRow(${i},'allergy',this.value)">
          <select onchange="updateAllergyRow(${i},'type',this.value)">
            ${['Drug','Food','Environmental','Other'].map(t => `<option value="${t}" ${a.type===t?'selected':''}>${t}</option>`).join('')}
          </select>
          <input type="text" placeholder="Reaction" value="${escapeAttr(a.reaction)}" onchange="updateAllergyRow(${i},'reaction',this.value)">
          <button class="btn danger" onclick="removeAllergyRow(${i})">✕</button>
        </div>
      `).join('')}
      <button class="btn secondary" onclick="addAllergyRow()">+ Add Allergy</button>
      ${renderWizardNav()}
    </div>
  `;
}
function addAllergyRow() { state.clinical.answers.allergyHistory.push({ allergy: '', type: 'Drug', reaction: '' }); render(); }
function removeAllergyRow(i) { state.clinical.answers.allergyHistory.splice(i,1); render(); }
function updateAllergyRow(i, field, val) { state.clinical.answers.allergyHistory[i][field] = val; }


/* =========================================================
   STEP — FAMILY HISTORY
   ========================================================= */

function renderFamilyHistoryStep() {
  const fh = state.clinical.answers.familyHistory;
  const items = [ ['diabetes','Diabetes'], ['hypertension','Hypertension'], ['heartDisease','Heart disease'], ['cancer','Cancer'] ];
  return `
    <div class="card">
      ${renderWizardProgress()}
      ${renderRedFlagBanner()}
      <h2>Family History</h2>
      <div class="checkbox-grid">
        ${items.map(([key,label]) => `
          <label class="checkbox-chip ${fh[key] ? 'checked' : ''}">
            <input type="checkbox" ${fh[key] ? 'checked' : ''} onchange="toggleFamilyHistory('${key}')"> ${label}
          </label>
        `).join('')}
      </div>
      <label>Other relevant conditions</label>
      <div class="field-with-voice">
        <input type="text" id="fhOther" value="${escapeAttr(fh.other)}" onchange="state.clinical.answers.familyHistory.other=this.value">
        <button class="mini-voice-btn" onclick="toggleVoiceInput('fhOther', null)">🎙</button>
      </div>
      ${renderWizardNav()}
    </div>
  `;
}
function toggleFamilyHistory(key) { state.clinical.answers.familyHistory[key] = !state.clinical.answers.familyHistory[key]; render(); }


/* =========================================================
   STEP — PERSONAL HISTORY
   ========================================================= */

function renderPersonalHistoryStep() {
  const ph = state.clinical.answers.personalHistory;
  return `
    <div class="card">
      ${renderWizardProgress()}
      ${renderRedFlagBanner()}
      <h2>Personal History</h2>

      <label>Smoking</label>
      <div class="option-buttons">
        ${['Non-smoker','Occasional','Regular'].map(o => `<button class="${ph.smoking===o?'selected':''}" onclick="setPersonalHistory('smoking','${o}')">${o}</button>`).join('')}
      </div>

      <label>Alcohol</label>
      <div class="option-buttons">
        ${['None','Occasional','Regular'].map(o => `<button class="${ph.alcohol===o?'selected':''}" onclick="setPersonalHistory('alcohol','${o}')">${o}</button>`).join('')}
      </div>

      <label>Diet</label>
      <div class="option-buttons">
        ${['Vegetarian','Non-vegetarian','Mixed','Vegan'].map(o => `<button class="${ph.diet===o?'selected':''}" onclick="setPersonalHistory('diet','${o}')">${o}</button>`).join('')}
      </div>

      <label>Physical Activity</label>
      <div class="option-buttons">
        ${['Sedentary','Light','Moderate','Active'].map(o => `<button class="${ph.activity===o?'selected':''}" onclick="setPersonalHistory('activity','${o}')">${o}</button>`).join('')}
      </div>

      <label>Sleep</label>
      <div class="field-with-voice">
        <input type="text" id="phSleep" value="${escapeAttr(ph.sleep)}" placeholder="e.g. 6-7 hrs/night" onchange="state.clinical.answers.personalHistory.sleep=this.value">
        <button class="mini-voice-btn" onclick="toggleVoiceInput('phSleep', null)">🎙</button>
      </div>

      ${renderWizardNav()}
    </div>
  `;
}
function setPersonalHistory(field, val) { state.clinical.answers.personalHistory[field] = val; render(); }


/* =========================================================
   STEP — REVIEW OF SYSTEMS
   ========================================================= */

function renderReviewOfSystemsStep() {
  const ros = state.clinical.answers.reviewOfSystems;
  return `
    <div class="card">
      ${renderWizardProgress()}
      ${renderRedFlagBanner()}
      <h2>Review of Systems</h2>
      <div class="muted" style="margin-bottom:8px;">Select any symptoms the patient is currently experiencing, beyond the chief complaint.</div>
      <div class="checkbox-grid">
        ${REVIEW_OF_SYSTEMS_OPTIONS.map(o => `
          <label class="checkbox-chip ${ros.includes(o) ? 'checked' : ''}">
            <input type="checkbox" ${ros.includes(o) ? 'checked' : ''} onchange="toggleReviewOfSystems('${escapeAttr(o)}')"> ${o}
          </label>
        `).join('')}
      </div>
      ${ros.includes('Other') ? `
        <label>Please specify</label>
        <div class="field-with-voice">
          <input type="text" id="rosOther" value="${escapeAttr(state.clinical.answers.reviewOfSystemsOther)}" onchange="state.clinical.answers.reviewOfSystemsOther=this.value">
          <button class="mini-voice-btn" onclick="toggleVoiceInput('rosOther', null)">🎙</button>
        </div>
      ` : ''}
      ${renderWizardNav()}
    </div>
  `;
}
function toggleReviewOfSystems(item) {
  const ros = state.clinical.answers.reviewOfSystems;
  const idx = ros.indexOf(item);
  if (idx === -1) ros.push(item); else ros.splice(idx,1);
  render();
}


/* =========================================================
   STEP — AYUSH ASSESSMENT (prototype)
   ========================================================= */

const AYUSH_FIELDS = [
  ['prakriti', 'Prakriti (constitution)', ['Vata','Pitta','Kapha','Vata-Pitta','Pitta-Kapha','Vata-Kapha','Tridosha']],
  ['vikriti', 'Vikriti (current imbalance)', ['Vata','Pitta','Kapha','Vata-Pitta','Pitta-Kapha','Vata-Kapha','Tridosha']],
  ['sara', 'Sara (tissue quality)', ['Poor','Average','Good','Excellent']],
  ['samhanana', 'Samhanana (body compactness)', ['Poor','Moderate','Good']],
  ['pramana', 'Pramana (body proportion)', ['Below Average','Average','Above Average']],
  ['satmya', 'Satmya (suitability/tolerance)', ['Low','Moderate','High']],
  ['sattva', 'Sattva (mental strength)', ['Low','Moderate','High']],
  ['aharaShakti', 'Ahara Shakti (digestive capacity)', ['Weak','Moderate','Strong']],
  ['vyayamaShakti', 'Vyayama Shakti (exercise capacity)', ['Weak','Moderate','Strong']],
  ['vaya', 'Vaya (age category)', ['Bala (child)','Madhyama (adult)','Vriddha (elderly)']]
];

function renderAyushStep() {
  const a = state.clinical.answers.ayush;
  return `
    <div class="card">
      ${renderWizardProgress()}
      ${renderRedFlagBanner()}
      <h2>AYUSH Assessment</h2>
      <div class="muted" style="margin-bottom:10px;">Prototype structured form — not a validated clinical assessment.</div>
      <div class="ayush-grid">
        ${AYUSH_FIELDS.map(([key,label,options]) => `
          <div>
            <label>${label}</label>
            <select onchange="setAyushField('${key}',this.value)">
              <option value="">Select</option>
              ${options.map(o => `<option value="${o}" ${a[key]===o?'selected':''}>${o}</option>`).join('')}
            </select>
          </div>
        `).join('')}
      </div>
      ${renderWizardNav()}
    </div>
  `;
}
function setAyushField(key, val) { state.clinical.answers.ayush[key] = val; }


/* =========================================================
   STEP — PHYSICIAN-READY SUMMARY
   ========================================================= */

function renderSummaryStepDispatcher(p) {
  const screen = state.clinical.screen;
  if (screen === 'form') return renderSummaryFormScreen(p);
  if (screen === 'review') return renderSummaryReviewScreen(p);
  if (screen === 'doctorSelect') return renderDoctorSelectScreen(p);
  if (screen === 'doctorConfirm') return renderDoctorConfirmScreen(p);
  if (screen === 'registered') return renderRegistrationDoneScreen();
  return renderSummaryFormScreen(p);
}

function renderSummaryFormScreen(p) {
  const a = state.clinical.answers;
  const hpi = a.hpi;
  return `
    <div class="card">
      ${renderWizardProgress()}
      ${renderRedFlagBanner()}
      <h2>Physician-Ready Clinical History</h2>
      <div class="muted" style="margin-bottom:14px;">Please review and correct any details before submitting. This assistant does not provide a diagnosis.</div>

      <div class="summary-field"><label>Chief Complaint</label><input type="text" id="sf_chief" value="${escapeAttr(a.chiefComplaint)}"></div>
      <div class="summary-field"><label>Onset</label><input type="text" id="sf_onset" value="${escapeAttr(hpi.onset)}"></div>
      <div class="summary-field"><label>Duration</label><input type="text" id="sf_duration" value="${escapeAttr(hpi.duration)}"></div>
      <div class="summary-field"><label>Location</label><input type="text" id="sf_location" value="${escapeAttr(hpi.location)}"></div>
      <div class="summary-field"><label>Character</label><input type="text" id="sf_character" value="${escapeAttr(hpi.character)}"></div>
      <div class="summary-field"><label>Severity</label><input type="text" id="sf_severity" value="${escapeAttr(hpi.severity)}"></div>
      <div class="summary-field"><label>Aggravating Factors</label><input type="text" id="sf_aggravating" value="${escapeAttr(hpi.aggravating)}"></div>
      <div class="summary-field"><label>Relieving Factors</label><input type="text" id="sf_relieving" value="${escapeAttr(hpi.relieving)}"></div>
      <div class="summary-field"><label>Progression</label><input type="text" id="sf_progression" value="${escapeAttr(hpi.progression)}"></div>
      <div class="summary-field"><label>Previous Episodes</label><input type="text" id="sf_previousEpisodes" value="${escapeAttr(hpi.previousEpisodes)}"></div>
      <div class="summary-field"><label>Associated Symptoms</label><textarea id="sf_associated">${escapeHtml(hpi.associatedSymptoms.join(', '))}</textarea></div>

      <div class="wizard-nav-row">
        <button class="btn secondary" onclick="goBackClinicalStep()">Back</button>
        <button class="btn" onclick="confirmSummaryForm()">Confirm</button>
      </div>
    </div>
  `;
}

function confirmSummaryForm() {
  const a = state.clinical.answers;
  a.chiefComplaint = document.getElementById('sf_chief').value.trim();
  a.hpi.onset = document.getElementById('sf_onset').value.trim();
  a.hpi.duration = document.getElementById('sf_duration').value.trim();
  a.hpi.location = document.getElementById('sf_location').value.trim();
  a.hpi.character = document.getElementById('sf_character').value.trim();
  a.hpi.severity = document.getElementById('sf_severity').value.trim();
  a.hpi.aggravating = document.getElementById('sf_aggravating').value.trim();
  a.hpi.relieving = document.getElementById('sf_relieving').value.trim();
  a.hpi.progression = document.getElementById('sf_progression').value.trim();
  a.hpi.previousEpisodes = document.getElementById('sf_previousEpisodes').value.trim();
  a.hpi.associatedSymptoms = document.getElementById('sf_associated').value.split(',').map(s => s.trim()).filter(Boolean);

  state.clinical.screen = 'review';
  render();
}

function buildSummaryKv(pairs) {
  return pairs.filter(([,v]) => v !== undefined && v !== null && String(v).trim() !== '')
    .map(([k,v]) => `<div class="summary-kv"><span class="k">${escapeHtml(k)}</span><span class="v">${escapeHtml(String(v))}</span></div>`)
    .join('') || '<div class="muted">None recorded</div>';
}

function renderSummaryReviewScreen(p) {
  const a = state.clinical.answers;
  const pmhList = Object.entries(a.pastMedical).filter(([k,v]) => k !== 'other' && v).map(([k]) => k);
  const fhList = Object.entries(a.familyHistory).filter(([k,v]) => k !== 'other' && v).map(([k]) => k);

  return `
    <div class="card">
      ${renderWizardProgress()}
      ${renderRedFlagBanner()}
      <h2>Physician-Ready Clinical History</h2>
      <span class="tag">Consultation Type: ${state.clinical.consultationType === 'ayush' ? 'AYUSH' : 'Modern Medicine / Allopathy'}</span>

      <div class="summary-section">
        <h4>Patient Details</h4>
        ${buildSummaryKv([['Name', p.name],['Age', p.age],['Gender', p.gender],['ABHA ID', p.abhaId],['BMI', p.bmi]])}
      </div>

      <div class="summary-section">
        <h4>Chief Complaint</h4>
        ${buildSummaryKv([['Complaint', a.chiefComplaint]])}
      </div>

      <div class="summary-section">
        <h4>History of Present Illness</h4>
        ${buildSummaryKv([
          ['Onset', a.hpi.onset], ['Duration', a.hpi.duration], ['Location', a.hpi.location],
          ['Character', a.hpi.character], ['Severity', a.hpi.severity], ['Aggravating Factors', a.hpi.aggravating],
          ['Relieving Factors', a.hpi.relieving], ['Progression', a.hpi.progression], ['Previous Episodes', a.hpi.previousEpisodes],
          ['Associated Symptoms', a.hpi.associatedSymptoms.join(', ')],
          ...Object.entries(a.hpiExtra).map(([k,v]) => [k, v])
        ])}
      </div>

      <div class="summary-section">
        <h4>Past Medical History</h4>
        ${buildSummaryKv([['Conditions', pmhList.join(', ')],['Other', a.pastMedical.other]])}
      </div>

      <div class="summary-section">
        <h4>Past Surgical History</h4>
        ${a.pastSurgical.length ? buildSummaryKv(a.pastSurgical.map(s => [s.surgery, s.year])) : '<div class="muted">None recorded</div>'}
      </div>

      <div class="summary-section">
        <h4>Drug History</h4>
        ${a.drugHistory.length ? buildSummaryKv(a.drugHistory.map(d => [d.name, `${d.dosage}, ${d.frequency}`])) : '<div class="muted">None recorded</div>'}
      </div>

      <div class="summary-section">
        <h4>Allergy History</h4>
        ${a.allergyHistory.length ? buildSummaryKv(a.allergyHistory.map(al => [al.allergy, `${al.type} — ${al.reaction}`])) : '<div class="muted">None recorded</div>'}
      </div>

      <div class="summary-section">
        <h4>Family History</h4>
        ${buildSummaryKv([['Conditions', fhList.join(', ')],['Other', a.familyHistory.other]])}
      </div>

      <div class="summary-section">
        <h4>Personal History</h4>
        ${buildSummaryKv([['Smoking', a.personalHistory.smoking],['Alcohol', a.personalHistory.alcohol],['Diet', a.personalHistory.diet],['Activity', a.personalHistory.activity],['Sleep', a.personalHistory.sleep]])}
      </div>

      <div class="summary-section">
        <h4>Review of Systems</h4>
        ${buildSummaryKv([['Symptoms', a.reviewOfSystems.join(', ')],['Other', a.reviewOfSystemsOther]])}
      </div>

      ${state.clinical.consultationType === 'ayush' ? `
        <div class="summary-section">
          <h4>AYUSH Assessment</h4>
          ${buildSummaryKv(AYUSH_FIELDS.map(([key,label]) => [label, a.ayush[key]]))}
        </div>
      ` : ''}

      <div class="summary-section">
        <h4>Uploaded Medical Reports</h4>
        ${p.reports.length ? buildSummaryKv(p.reports.map(r => [r.fileName, r.type])) : '<div class="muted">None uploaded</div>'}
      </div>

      <div class="summary-section">
        <h4>Red-Flag Status</h4>
        ${state.clinical.redFlag
          ? `<div class="muted"><span class="badge-redflag">RED FLAG</span> ${escapeHtml(state.clinical.redFlagReasons.join('; '))}</div>`
          : '<div class="muted">No red-flag symptoms detected.</div>'}
      </div>

      <div class="wizard-nav-row">
        <button class="btn secondary" onclick="state.clinical.screen='form';render()">Edit</button>
        <button class="btn" onclick="proceedToDoctorSelect()">Send to Doctor</button>
      </div>
    </div>
  `;
}

function proceedToDoctorSelect() {
  state.clinical.screen = 'doctorSelect';
  render();
}


/* =========================================================
   DOCTOR SELECTION
   ========================================================= */

function renderDoctorSelectScreen(p) {
  const suggested = suggestSpecialist(state.clinical.answers.chiefComplaint);
  return `
    <div class="card">
      ${renderRedFlagBanner()}
      <h2>Find an Appropriate Doctor</h2>
      <div class="muted" style="margin-bottom:14px;">Based on your stated concern, a specialist is suggested below. This is a matching suggestion only — not a diagnosis.</div>
      <div class="tag" style="margin-bottom:14px;">Suggested specialist: ${suggested}</div>
      ${DOCTORS.map(d => `
        <div class="doctor-card ${d.specialty === suggested ? 'suggested' : ''}">
          <div>
            <strong>${d.name}</strong>
            <span class="tag">${d.specialty}</span>
            <div class="muted">${d.info}</div>
            <div class="muted">${d.position} · ${d.hospital} · ${d.location}</div>
          </div>
          <button class="btn" onclick="selectDoctor('${d.id}')">Select</button>
        </div>
      `).join('')}
      <div class="wizard-nav-row">
        <button class="btn secondary" onclick="state.clinical.screen='review';render()">Back to Summary</button>
        <span></span>
      </div>
    </div>
  `;
}

function selectDoctor(doctorId) {
  state.clinical.selectedDoctorId = doctorId;
  state.clinical.screen = 'doctorConfirm';
  render();
}

function renderDoctorConfirmScreen() {
  const d = findDoctor(state.clinical.selectedDoctorId);
  return `
    <div class="card">
      <h2>Confirm Registration</h2>
      <p>Register for a consultation with <strong>${d.name}</strong> (${d.specialty})?</p>
      <p class="muted">${d.position} · ${d.hospital} · ${d.location}</p>
      <div class="row">
        <button class="btn secondary" onclick="state.clinical.screen='doctorSelect';render()">Back</button>
        <button class="btn" onclick="registerConsultation()">Register</button>
      </div>
    </div>
  `;
}

function registerConsultation() {
  const p = state.currentPatient;
  const a = state.clinical.answers;

  QUEUES[state.clinical.selectedDoctorId].push({
    patientId: p.id,
    consultationType: state.clinical.consultationType,
    chiefComplaint: a.chiefComplaint,
    redFlag: state.clinical.redFlag,
    redFlagReasons: state.clinical.redFlagReasons.slice(),
    hpi: clone(a.hpi),
    hpiExtra: clone(a.hpiExtra),
    pastMedical: clone(a.pastMedical),
    pastSurgical: clone(a.pastSurgical),
    drugHistory: clone(a.drugHistory),
    allergyHistory: clone(a.allergyHistory),
    familyHistory: clone(a.familyHistory),
    personalHistory: clone(a.personalHistory),
    reviewOfSystems: a.reviewOfSystems.slice(),
    reviewOfSystemsOther: a.reviewOfSystemsOther,
    ayush: state.clinical.consultationType === 'ayush' ? clone(a.ayush) : null,
    reportsSnapshot: p.reports.map(r => ({ fileName: r.fileName, type: r.type })),
    status: 'waiting'
  });

  const d = findDoctor(state.clinical.selectedDoctorId);
  p.upcomingAppointment = {
    doctor: d.name,
    specialty: d.specialty,
    date: todayFormatted(),
    time: 'To be confirmed by clinic',
    status: 'Waiting for consultation'
  };

  state.clinical.screen = 'registered';
  render();
}

function renderRegistrationDoneScreen() {
  return `
    <div class="card">
      <h2>Clinical history submitted successfully.</h2>
      <p class="muted">You have been added to the doctor's patient queue. You can check your consultation status by logging in again later.</p>
      <button class="btn" onclick="backToDashboardAfterRegister()">Back to Dashboard</button>
    </div>
  `;
}

function backToDashboardAfterRegister() {
  initClinicalState(state.currentPatient);
  state.route = 'patientDashboard';
  render();
}


/* =========================================================
   VOICE INPUT (generalized — works for chat + any wizard field)
   ========================================================= */

let recognition = null;
let isListening = false;
let voiceActiveInputId = null;
let voiceAutoSubmit = null;
let isSpeaking = false;
let voiceChatStartTimer = null;

function speakText(text, onComplete) {
  if (!('speechSynthesis' in window)) {
    showVoiceStatus('Text-to-speech is not supported in this browser.');
    return;
  }

  stopSpeaking();
  const utterance = new SpeechSynthesisUtterance(String(text || ''));
  utterance.lang = 'en-IN';
  utterance.rate = 0.95;
  utterance.pitch = 1;
  utterance.onstart = function () {
    isSpeaking = true;
    showVoiceStatus('Reading question aloud...');
  };
  utterance.onend = function () {
    isSpeaking = false;
    showVoiceStatus('Finished reading question.');
    if (onComplete) onComplete();
  };
  utterance.onerror = function () {
    isSpeaking = false;
    showVoiceStatus('Text-to-speech could not read the question.');
  };
  window.speechSynthesis.speak(utterance);
}

function stopSpeaking() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  isSpeaking = false;
}

function toggleVoiceChat() {
  const chat = state.clinical && state.clinical.chat;
  if (!chat) return;

  chat.voiceChatEnabled = !chat.voiceChatEnabled;
  if (!chat.voiceChatEnabled) {
    stopSpeaking();
    if (voiceChatStartTimer) clearTimeout(voiceChatStartTimer);
    if (isListening && recognition) recognition.stop();
    render();
    return;
  }

  render();
}

function syncVoiceChat() {
  const chat = state.clinical && state.clinical.chat;
  if (!chat || !chat.voiceChatEnabled) return;

  const prompt = chat.currentQuestion ? chat.currentQuestion.prompt : chat.log.slice().reverse().find(m => m.role === 'ai')?.text;
  if (!prompt || chat.voiceChatPromptSpoken === prompt || isSpeaking) return;

  chat.voiceChatPromptSpoken = prompt;
  speakText(prompt, function () {
    if (!chat.voiceChatEnabled || !state.clinical || state.clinical.chat !== chat) return;
    if (chat.stage === 'chiefComplaint' || (chat.stage === 'followups' && chat.currentQuestion && chat.currentQuestion.type === 'text')) {
      voiceChatStartTimer = setTimeout(() => {
        voiceChatStartTimer = null;
        if (chat.voiceChatEnabled && !isListening) toggleVoiceInput('chatInput', handleChatSend);
      }, 200);
    }
  });
}

function initializeSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    console.warn('Speech Recognition is not supported in this browser.');
    return false;
  }

  recognition = new SpeechRecognition();
  recognition.lang = 'en-IN';
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.onstart = function () {
    isListening = true;
    updateVoiceButtonUI(true);
    showVoiceStatus('Listening... Speak now.');
  };

  recognition.onresult = function (event) {
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    transcript = transcript.trim();

    const input = voiceActiveInputId ? document.getElementById(voiceActiveInputId) : null;
    if (input) input.value = transcript;
    if (voiceActiveInputId === 'chatInput') state.clinical.chat.draft = transcript;

    const latestResult = event.results[event.results.length - 1];
    if (latestResult && latestResult.isFinal) {
      showVoiceStatus('Voice captured.');
      if (voiceAutoSubmit) {
        setTimeout(() => { voiceAutoSubmit(); }, 150);
      }
    }
  };

  recognition.onerror = function (event) {
    isListening = false;
    updateVoiceButtonUI(false);
    if (event.error === 'not-allowed') {
      showVoiceStatus('Microphone permission was denied. Please allow microphone access.');
    } else if (event.error === 'no-speech') {
      showVoiceStatus('I did not hear anything. Please try again.');
    } else {
      showVoiceStatus(`Voice input error: ${event.error}`);
    }
  };

  recognition.onend = function () {
    isListening = false;
    updateVoiceButtonUI(false);
  };

  return true;
}

function toggleVoiceInput(inputId, autoSubmitFn) {
  voiceActiveInputId = inputId;
  voiceAutoSubmit = autoSubmitFn || null;

  if (!recognition) {
    const initialized = initializeSpeechRecognition();
    if (!initialized) {
      alert('Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge, or type your answer instead.');
      return;
    }
  }

  if (isListening) {
    recognition.stop();
    return;
  }

  stopSpeaking();

  try {
    recognition.start();
  } catch (error) {
    console.error('Could not start speech recognition:', error);
  }
}

function updateVoiceButtonUI(listening) {
  document.querySelectorAll('.voice-button, .mini-voice-btn').forEach(btn => {
    if (listening) {
      btn.classList.add('recording');
    } else {
      btn.classList.remove('recording');
    }
  });
}

function showVoiceStatus(message) {
  const status = document.getElementById('voiceStatus');
  if (!status) return;
  status.style.display = 'block';
  status.textContent = message;
  setTimeout(() => { if (status) status.style.display = 'none'; }, 4000);
}


/* =========================================================
   DOCTOR SHELL
   ========================================================= */

function renderDoctorShell() {
  const d = state.currentDoctor;
  const tabs = [ { key: 'doctorProfile', label: 'Profile' }, { key: 'doctorQueue', label: 'Patient Queue' } ];

  let body = '';
  if (state.route === 'doctorProfile') body = renderDoctorProfileBody(d);
  else if (state.route === 'doctorQueue') body = renderDoctorQueueBody(d);
  else if (state.route === 'doctorConsultation') body = renderDoctorConsultationBody(d);

  app.innerHTML = renderAppShell({ role: 'Doctor', person: d, tabs, body });
}

function switchDoctorTab(tab) {
  state.route = tab;
  state.activePatientId = null;
  render();
}

function renderDoctorProfileBody(d) {
  const waitingCount = QUEUES[d.id].filter(q => q.status === 'waiting').length;
  const completedCount = QUEUES[d.id].filter(q => q.status === 'completed').length;

  return `
    <div class="card">
      <div class="dashboard-profile-header">
        <div>
          <div class="dashboard-eyebrow">DOCTOR DASHBOARD</div>
          <h2>${d.name}</h2>
          <div class="muted">${d.info}</div>
        </div>
        <span class="tag">${d.specialty}</span>
      </div>

      <h3 style="margin-top:6px;">Provider Details</h3>
      <div class="patient-details-grid">
        <div><span class="detail-label">Age</span><strong>${d.age} years</strong></div>
        <div><span class="detail-label">Position</span><strong>${d.position}</strong></div>
        <div><span class="detail-label">Hospital</span><strong>${d.hospital}</strong></div>
        <div><span class="detail-label">Location</span><strong>${d.location}</strong></div>
      </div>
    </div>

    <div class="card">
      <h2>Today's Snapshot</h2>
      <div class="dashboard-stats" style="grid-template-columns:repeat(2,1fr);">
        <div class="dashboard-stat"><div class="stat-number">${waitingCount}</div><div class="stat-label">Waiting Patients</div></div>
        <div class="dashboard-stat"><div class="stat-number">${completedCount}</div><div class="stat-label">Completed Today</div></div>
      </div>
      <button class="btn" style="margin-top:14px;" onclick="switchDoctorTab('doctorQueue')">Go to Patient Queue</button>
    </div>
  `;
}


/* =========================================================
   DOCTOR QUEUE
   ========================================================= */

function renderDoctorQueueBody(d) {
  const queue = QUEUES[d.id];
  const waiting = queue.filter(q => q.status === 'waiting');
  const completed = queue.filter(q => q.status === 'completed');

  return `
    <div class="card">
      <h2>Today's Patient Queue</h2>
      ${waiting.length === 0 ? '<div class="muted">No patients waiting.</div>' : waiting.map((q, i) => {
        const p = findPatient(q.patientId);
        return `
          <div class="queue-item" onclick="openQueuePatient('${q.patientId}')">
            <div class="queue-top">
              <div>${i + 1}. ${p.name} ${q.redFlag ? '<span class="badge-redflag">⚠ Red Flag</span>' : ''}</div>
              <span class="tag">Waiting</span>
            </div>
            <div class="queue-meta">
              <span>${escapeHtml(q.chiefComplaint)}</span>
              <span class="tag">AI History Completed</span>
              <span>Reports: ${q.reportsSnapshot.length}</span>
              <span class="tag consultation-type-tag">${q.consultationType === 'ayush' ? 'AYUSH' : 'Allopathy'}</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    ${completed.length ? `
      <div class="card">
        <h3>Completed Today</h3>
        ${completed.map(q => {
          const p = findPatient(q.patientId);
          return `<div class="queue-item completed"><div>${p.name}</div><span class="tag">Completed</span></div>`;
        }).join('')}
        <div class="hint">Completed consultations are closed — full records are only accessible during an active, authorized consultation.</div>
      </div>
    ` : ''}
  `;
}

function openQueuePatient(patientId) {
  state.activePatientId = patientId;
  state.consultDraft = { diagnosis: '', treatment: '', prescription: [] };
  state.route = 'doctorConsultation';
  render();
}


/* =========================================================
   DOCTOR CONSULTATION VIEW
   ========================================================= */

function buildNarrativeSummary(q, p) {
  const hpi = q.hpi;
  let parts = [];
  parts.push(`${p.name}, ${p.age}-year-old ${p.gender.toLowerCase()}, presents with ${q.chiefComplaint || 'an unspecified complaint'}.`);
  if (hpi.onset) parts.push(`Onset: ${hpi.onset}.`);
  if (hpi.duration) parts.push(`Duration: ${hpi.duration}.`);
  if (hpi.severity) parts.push(`Severity: ${hpi.severity}.`);
  if (hpi.associatedSymptoms && hpi.associatedSymptoms.length) parts.push(`Associated symptoms: ${hpi.associatedSymptoms.join(', ')}.`);
  if (q.redFlag) parts.push(`Red-flag symptoms flagged: ${q.redFlagReasons.join('; ')}.`);
  return parts.join(' ');
}

function renderDoctorConsultationBody(d) {
  const p = findPatient(state.activePatientId);
  const queueEntry = QUEUES[d.id].find(q => q.patientId === p.id && q.status === 'waiting');

  if (!queueEntry) {
    return `
      <div class="card">
        <div class="muted">This patient is not in your active queue.</div>
        <button class="btn secondary" onclick="switchDoctorTab('doctorQueue')">Back to Queue</button>
      </div>
    `;
  }

  const q = queueEntry;
  const pmhList = Object.entries(q.pastMedical).filter(([k,v]) => k !== 'other' && v).map(([k]) => k);
  const fhList = Object.entries(q.familyHistory).filter(([k,v]) => k !== 'other' && v).map(([k]) => k);

  return `

    <div class="card">
      <h2>${p.name} ${q.redFlag ? '<span class="badge-redflag">⚠ Red Flag</span>' : ''}</h2>
      <div class="muted">Patient Profile — ${p.age} yrs · ${p.gender} · BMI ${p.bmi}</div>
      <div style="margin-top:8px;"><span class="tag consultation-type-tag">${q.consultationType === 'ayush' ? 'AYUSH' : 'Modern Medicine / Allopathy'}</span></div>
    </div>

    ${q.redFlag ? `
      <div class="redflag-banner">
        <h4>⚠ Red-Flag Alert</h4>
        <p>This response may require urgent clinical attention. Prioritize clinical review rather than routine queueing.</p>
        <div class="muted">${escapeHtml(q.redFlagReasons.join('; '))}</div>
      </div>
    ` : ''}

    <div class="card">
      <h3>Clinical History</h3>

      <div class="summary-section">
        <h4>Chief Complaint</h4>
        <div class="muted">${escapeHtml(q.chiefComplaint)}</div>
      </div>

      <div class="summary-section">
        <h4>History of Present Illness</h4>
        ${buildSummaryKv([
          ['Onset', q.hpi.onset], ['Duration', q.hpi.duration], ['Location', q.hpi.location],
          ['Character', q.hpi.character], ['Severity', q.hpi.severity], ['Aggravating Factors', q.hpi.aggravating],
          ['Relieving Factors', q.hpi.relieving], ['Progression', q.hpi.progression], ['Previous Episodes', q.hpi.previousEpisodes],
          ['Associated Symptoms', q.hpi.associatedSymptoms.join(', ')],
          ...Object.entries(q.hpiExtra || {})
        ])}
      </div>

      <div class="summary-section">
        <h4>Past Medical History</h4>
        ${buildSummaryKv([['Conditions', pmhList.join(', ')],['Other', q.pastMedical.other]])}
      </div>

      <div class="summary-section">
        <h4>Past Surgical History</h4>
        ${q.pastSurgical.length ? buildSummaryKv(q.pastSurgical.map(s => [s.surgery, s.year])) : '<div class="muted">None recorded</div>'}
      </div>

      <div class="summary-section">
        <h4>Drug History</h4>
        ${q.drugHistory.length ? buildSummaryKv(q.drugHistory.map(x => [x.name, `${x.dosage}, ${x.frequency}`])) : '<div class="muted">None recorded</div>'}
      </div>

      <div class="summary-section">
        <h4>Allergy History</h4>
        ${q.allergyHistory.length ? buildSummaryKv(q.allergyHistory.map(x => [x.allergy, `${x.type} — ${x.reaction}`])) : '<div class="muted">None recorded</div>'}
      </div>

      <div class="summary-section">
        <h4>Family History</h4>
        ${buildSummaryKv([['Conditions', fhList.join(', ')],['Other', q.familyHistory.other]])}
      </div>

      <div class="summary-section">
        <h4>Personal History</h4>
        ${buildSummaryKv([['Smoking', q.personalHistory.smoking],['Alcohol', q.personalHistory.alcohol],['Diet', q.personalHistory.diet],['Activity', q.personalHistory.activity],['Sleep', q.personalHistory.sleep]])}
      </div>

      <div class="summary-section">
        <h4>Review of Systems</h4>
        ${buildSummaryKv([['Symptoms', q.reviewOfSystems.join(', ')],['Other', q.reviewOfSystemsOther]])}
      </div>

      ${q.ayush ? `
        <div class="summary-section">
          <h4>AYUSH Assessment</h4>
          ${buildSummaryKv(AYUSH_FIELDS.map(([key,label]) => [label, q.ayush[key]]))}
        </div>
      ` : ''}
    </div>

    <div class="card">
      <h3>Physician-Ready Summary</h3>
      <div class="muted">${escapeHtml(buildNarrativeSummary(q, p))}</div>
    </div>

    <div class="card">
      <h3>Medical History (Longitudinal Record)</h3>
      <div class="muted" style="margin-bottom:6px;"><strong>Previous Treatments:</strong> ${p.previousTreatments.join('; ') || 'None'}</div>
      <div class="muted" style="margin-bottom:6px;"><strong>Allergies:</strong> ${p.allergyHistory.map(a => a.allergy).join('; ') || 'None recorded'}</div>
      <div class="muted" style="margin-bottom:6px;"><strong>Current Medications:</strong> ${p.drugHistory.map(x => x.name).join('; ') || 'None'}</div>
      <div class="muted"><strong>Ongoing Treatments:</strong> ${p.ongoingTreatments.join('; ') || 'None'}</div>
    </div>

    <div class="card">
      <h3>Medical Reports</h3>
      ${q.reportsSnapshot.length
        ? `<ul class="plain">${q.reportsSnapshot.map(r => `<li>${escapeHtml(r.fileName)} — ${escapeHtml(r.type)}</li>`).join('')}</ul>`
        : '<div class="muted">No reports uploaded.</div>'}
    </div>

    ${renderIntegrationStatusCard()}

    <div class="card">
      <h3>Consultation</h3>
      <label>Diagnosis</label>
      <textarea id="dxField">${escapeHtml(state.consultDraft.diagnosis)}</textarea>
      <label>Treatment Plan</label>
      <textarea id="txField">${escapeHtml(state.consultDraft.treatment)}</textarea>
      <label>Prescription</label>
      <div id="rxList">${renderRxRows()}</div>
      <button class="btn secondary" onclick="addRxRow()">+ Add Medication</button>
      <div class="row" style="margin-top:16px;">
        <button class="btn secondary" onclick="switchDoctorTab('doctorQueue')">Back to Queue</button>
        <button class="btn" onclick="saveConsultation()">Save Consultation</button>
      </div>
    </div>

  `;
}


/* =========================================================
   PRESCRIPTION ROWS
   ========================================================= */

function renderRxRows() {
  if (state.consultDraft.prescription.length === 0) {
    return `<div class="muted" style="margin-bottom:8px;">No medications added yet.</div>`;
  }
  return state.consultDraft.prescription.map((rx, i) => `
    <div class="rx-row">
      <input type="text" placeholder="Medicine name" value="${escapeAttr(rx.name)}" onchange="updateRx(${i},'name',this.value)">
      <input type="text" placeholder="Dosage" value="${escapeAttr(rx.dosage)}" onchange="updateRx(${i},'dosage',this.value)">
      <input type="text" placeholder="Frequency" value="${escapeAttr(rx.frequency)}" onchange="updateRx(${i},'frequency',this.value)">
      <input type="text" placeholder="Duration" value="${escapeAttr(rx.duration)}" onchange="updateRx(${i},'duration',this.value)">
      <button class="btn danger" onclick="removeRx(${i})">✕</button>
    </div>
  `).join('');
}

function addRxRow() {
  captureConsultFields();
  state.consultDraft.prescription.push({ name: '', dosage: '', frequency: '', duration: '' });
  render();
}

function removeRx(i) {
  captureConsultFields();
  state.consultDraft.prescription.splice(i, 1);
  render();
}

function updateRx(i, field, val) {
  state.consultDraft.prescription[i][field] = val;
}

function captureConsultFields() {
  const dx = document.getElementById('dxField');
  const tx = document.getElementById('txField');
  if (dx) state.consultDraft.diagnosis = dx.value;
  if (tx) state.consultDraft.treatment = tx.value;
}


/* =========================================================
   SAVE CONSULTATION
   ========================================================= */

function saveConsultation() {
  captureConsultFields();

  const d = state.currentDoctor;
  const p = findPatient(state.activePatientId);
  const queueEntry = QUEUES[d.id].find(q => q.patientId === p.id && q.status === 'waiting');
  if (!queueEntry) return;

  p.consultationHistory.push({
    date: todayShort(),
    doctor: d.name,
    specialty: d.specialty,
    diagnosis: state.consultDraft.diagnosis || '(not specified)',
    treatment: state.consultDraft.treatment || '(not specified)',
    prescription: state.consultDraft.prescription.filter(rx => rx.name.trim() !== '')
  });

  queueEntry.status = 'completed';

  if (p.upcomingAppointment && p.upcomingAppointment.doctor === d.name) {
    p.upcomingAppointment = null;
  }

  state.activePatientId = null;
  state.route = 'doctorQueue';
  render();
}


/* =========================================================
   BOOT
   ========================================================= */

render();
