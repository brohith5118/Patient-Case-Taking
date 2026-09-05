/* =========================================================
   MOCK DATA STORE
   ========================================================= */

const DOCTORS = [
  {
    id: 'd1',
    username: 'anjali',
    password: 'doctor123',
    name: 'Dr. Anjali Rao',
    specialty: 'General Physician',
    info: 'MBBS, MD — 12 years experience'
  },
  {
    id: 'd2',
    username: 'vikram',
    password: 'doctor123',
    name: 'Dr. Vikram Shah',
    specialty: 'Cardiologist',
    info: 'MBBS, DM Cardiology — 15 years experience'
  },
  {
    id: 'd3',
    username: 'meera',
    password: 'doctor123',
    name: 'Dr. Meera Iyer',
    specialty: 'Dermatologist',
    info: 'MBBS, MD Dermatology — 9 years experience'
  },
  {
    id: 'd4',
    username: 'karan',
    password: 'doctor123',
    name: 'Dr. Karan Mehta',
    specialty: 'Neurologist',
    info: 'MBBS, DM Neurology — 11 years experience'
  },
  {
    id: 'd5',
    username: 'priya',
    password: 'doctor123',
    name: 'Dr. Priya Nair',
    specialty: 'Orthopedic Specialist',
    info: 'MBBS, MS Orthopedics — 8 years experience'
  }
];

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
    allergies: ['Penicillin'],
    medications: ['Metformin 500mg — twice daily'],
    ongoingTreatments: ['Type 2 Diabetes — under management'],
    previousTreatments: ['Appendectomy (2014)'],
    consultationHistory: [
      {
        date: '15/03/2026',
        doctor: 'Dr. Anjali Rao',
        specialty: 'General Physician',
        diagnosis: 'Seasonal viral fever',
        treatment: 'Rest, fluids, symptomatic care',
        prescription: [
          {
            name: 'Paracetamol',
            dosage: '500mg',
            frequency: '3x/day',
            duration: '5 days'
          }
        ]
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
    allergies: ['None known'],
    medications: [],
    ongoingTreatments: [],
    previousTreatments: ['Fractured wrist (2021), healed'],
    consultationHistory: []
  }
];


/* =========================================================
   DOCTOR QUEUES
   ========================================================= */

const QUEUES = {
  d1: [],
  d2: [],
  d3: [],
  d4: [],
  d5: []
};


/* =========================================================
   GEMINI AI INTAKE ASSISTANT
   ========================================================= */

// IMPORTANT:
// For a real deployed application, NEVER expose your Gemini
// API key in frontend JavaScript.
// Use a backend/server instead.
//
// For this prototype, you can temporarily place your key here.

const GEMINI_API_KEY = "";

const GEMINI_MODEL = "gemini-3.7-flash";


const GEMINI_SYSTEM_PROMPT = `
You are CareLink's preliminary medical intake assistant.

Your ONLY job is to collect information from a patient before they
speak with a doctor.

You must NOT:
- Diagnose the patient
- Recommend medicines
- Recommend treatment
- Give medical advice
- Claim that a condition is present

Ask ONE simple question at a time.

Collect these important pieces of information naturally through the
conversation:

1. chiefComplaint - What is the main health problem?
2. duration - How long has it been happening?
3. severity - How severe is it?
4. associatedSymptoms - Other symptoms
5. concern - What concerns the patient or anything else the doctor
   should know

You may ask additional natural follow-up questions if the patient's
answer is unclear or important information is missing.

Once all five required areas have enough information, finish the intake.

Your response MUST be valid JSON in exactly this format:

{
  "done": false,
  "question": "The next question to ask the patient",
  "field": "chiefComplaint",
  "extracted": {
    "chiefComplaint": "",
    "duration": "",
    "severity": "",
    "associatedSymptoms": "",
    "concern": ""
  }
}

When the intake is complete, return:

{
  "done": true,
  "question": "Thank you. I've collected the information needed for your preliminary consultation summary.",
  "field": "",
  "extracted": {
    "chiefComplaint": "...",
    "duration": "...",
    "severity": "...",
    "associatedSymptoms": "...",
    "concern": "..."
  }
}

Keep questions short, friendly and easy for a patient to understand.

If the patient mentions potentially serious symptoms such as severe
chest pain, severe difficulty breathing, unconsciousness, stroke-like
symptoms, or another apparent emergency, do not diagnose them.
Instead, clearly tell them that they should seek urgent medical care
while still keeping the response appropriate for an intake assistant.
`;


/* =========================================================
   SPECIALIST SUGGESTION
   ========================================================= */

function suggestSpecialist(chiefComplaint) {

  const t = (chiefComplaint || '').toLowerCase();

  if (/head|migraine|vision|dizz|numb/.test(t)) {
    return 'Neurologist';
  }

  if (/chest|heart|palpit|breath|blood pressure/.test(t)) {
    return 'Cardiologist';
  }

  if (/skin|rash|itch|acne|hive/.test(t)) {
    return 'Dermatologist';
  }

  if (/joint|bone|back|knee|fracture|sprain|muscle/.test(t)) {
    return 'Orthopedic Specialist';
  }

  return 'General Physician';
}


/* =========================================================
   APP STATE
   ========================================================= */

const state = {

  route: 'roleSelect',

  loginRole: 'patient',

  loginError: '',

  currentPatient: null,

  currentDoctor: null,


  // Patient consultation

  intakeStep: 0,

  intakeAnswers: {},

  chatLog: [],

  chatDraft: '',

  editableSummary: null,

  selectedDoctorId: null,


  // Doctor side

  activePatientId: null,

  consultDraft: {
    diagnosis: '',
    treatment: '',
    prescription: []
  }

};


/* =========================================================
   CONSULTATION RESET
   ========================================================= */

function resetConsultationFlow() {

  state.intakeStep = 0;

  state.intakeAnswers = {};

  state.chatLog = [
    {
      role: 'ai',
      text:
        "Hello, I'm CareLink's preliminary assistant. I'll ask you a few questions about your concern before your consultation. What is the main health issue you'd like to discuss today?"
    }
  ];

  state.chatDraft = '';

  state.editableSummary = null;

  state.selectedDoctorId = null;

}


/* =========================================================
   HELPERS
   ========================================================= */

function findPatient(id) {

  return PATIENTS.find(p => p.id === id);

}


function findDoctor(id) {

  return DOCTORS.find(d => d.id === id);

}


/* =========================================================
   APP
   ========================================================= */

const app = document.getElementById('app');


function h(html) {

  return html;

}


/* =========================================================
   MAIN RENDER
   ========================================================= */

function render() {

  if (state.route === 'roleSelect') {
    return renderRoleSelect();
  }

  if (state.route === 'patientLogin') {
    return renderLogin('patient');
  }

  if (state.route === 'doctorLogin') {
    return renderLogin('doctor');
  }

  if (state.route.startsWith('patient')) {
    return renderPatientShell();
  }

  if (state.route.startsWith('doctor')) {
    return renderDoctorShell();
  }

}


/* =========================================================
   ROLE SELECT
   ========================================================= */

function renderRoleSelect() {

  app.innerHTML = `

    <div class="center-screen">

      <div class="login-card">

        <h1>CareLink</h1>

        <div class="sub">
          Consultation platform prototype
        </div>

        <button
          class="btn"
          style="width:100%;margin-bottom:10px;"
          onclick="state.route='patientLogin';render()"
        >
          Continue as Patient
        </button>

        <button
          class="btn secondary"
          style="width:100%;"
          onclick="state.route='doctorLogin';render()"
        >
          Continue as Doctor
        </button>

        <div class="disclaimer">
          Prototype only — mock data, no real medical or ABHA integration.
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

        <h1>
          ${isPatient ? 'Patient Login' : 'Doctor Login'}
        </h1>

        <div class="sub">
          ${
            isPatient
              ? 'Sign in with your ABHA ID (mock).'
              : 'Sign in with your provider credentials (mock).'
          }
        </div>

        ${
          isPatient
            ? `

              <label>ABHA ID</label>

              <input
                type="text"
                id="loginId"
                placeholder="e.g. 14-2233-4455-6677"
                value="14-2233-4455-6677"
              >

              <label>Password</label>

              <input
                type="password"
                id="loginPass"
                placeholder="password"
                value="patient123"
              >

              <div class="hint">
                Demo login — ABHA ID:
                14-2233-4455-6677 · Password: patient123
              </div>

            `
            : `

              <label>Username</label>

              <input
                type="text"
                id="loginId"
                placeholder="e.g. anjali"
                value="anjali"
              >

              <label>Password</label>

              <input
                type="password"
                id="loginPass"
                placeholder="password"
                value="doctor123"
              >

              <div class="hint">
                Demo login — Username: anjali · Password: doctor123
                <br>
                (others: vikram, meera, karan, priya — same password)
              </div>

            `
        }

        <button
          class="btn"
          style="width:100%;margin-top:14px;"
          onclick="doLogin('${role}')"
        >
          Sign In
        </button>

        <button
          class="btn secondary"
          style="width:100%;margin-top:8px;"
          onclick="state.route='roleSelect';render()"
        >
          Back
        </button>

        <div id="loginErr" class="error-text">
          ${state.loginError || ''}
        </div>

      </div>

    </div>

  `;

}


/* =========================================================
   LOGIN ACTION
   ========================================================= */

function doLogin(role) {

  const id = document.getElementById('loginId').value.trim();

  const pass = document.getElementById('loginPass').value.trim();


  if (role === 'patient') {

    const p = PATIENTS.find(
      x => x.abhaId === id && x.password === pass
    );

    if (!p) {

      state.loginError = 'Invalid ABHA ID or password.';

      render();

      return;

    }

    state.currentPatient = p;

    state.loginError = '';

    state.route = 'patientDashboard';

    render();

  }

  else {

    const d = DOCTORS.find(
      x => x.username === id && x.password === pass
    );

    if (!d) {

      state.loginError = 'Invalid username or password.';

      render();

      return;

    }

    state.currentDoctor = d;

    state.loginError = '';

    state.route = 'doctorProfile';

    render();

  }

}


/* =========================================================
   LOGOUT
   ========================================================= */

function logout() {

  state.currentPatient = null;

  state.currentDoctor = null;

  state.activePatientId = null;

  state.route = 'roleSelect';

  render();

}


/* =========================================================
   PATIENT SHELL
   ========================================================= */

function renderPatientShell() {

  const p = state.currentPatient;

  const tabs = [

    {
      key: 'patientDashboard',
      label: 'Dashboard'
    },

    {
      key: 'patientHistory',
      label: 'Medical History'
    },

    {
      key: 'patientConsult',
      label: 'Start Consultation'
    }

  ];


  const navHtml = tabs
    .map(t => `

      <button
        class="${state.route === t.key ? 'active' : ''}"
        onclick="switchPatientTab('${t.key}')"
      >
        ${t.label}
      </button>

    `)
    .join('');


  let body = '';


  if (state.route === 'patientDashboard') {

    body = renderPatientDashboardBody(p);

  }

  else if (state.route === 'patientHistory') {

    body = renderPatientHistoryBody(p);

  }

  else if (state.route === 'patientConsult') {

    body = renderPatientConsultFlow(p);

  }


  app.innerHTML = `

    <div class="topbar">

      <div class="brand">
        CareLink — Patient
      </div>

      <div class="userinfo">

        ${p.name}
        (ABHA: ${p.abhaId})

        <button onclick="logout()">
          Log out
        </button>

      </div>

    </div>


    <div class="nav">

      ${navHtml}

    </div>


    <div class="container">

      ${body}

    </div>

  `;

}


/* =========================================================
   PATIENT TAB
   ========================================================= */

function switchPatientTab(tab) {

  if (tab === 'patientConsult') {

    resetConsultationFlow();

  }

  state.route = tab;

  render();

}


/* =========================================================
   PATIENT DASHBOARD
   ========================================================= */

function renderPatientDashboardBody(p) {

  const lastConsultation =
    p.consultationHistory.length
      ? p.consultationHistory[p.consultationHistory.length - 1]
      : null;


  return `

    <div class="card dashboard-welcome">

      <div class="dashboard-profile-header">

        <div>

          <div class="dashboard-eyebrow">
            PATIENT DASHBOARD
          </div>

          <h2>
            Welcome, ${p.name} 👋
          </h2>

          <div class="muted">
            Your personal health information and consultation services in one place.
          </div>

        </div>

        <span class="tag">
          Profile Active
        </span>

      </div>


      <div class="patient-details-grid">

        <div>
          <span class="detail-label">Full Name</span>
          <strong>${p.name}</strong>
        </div>

        <div>
          <span class="detail-label">Age</span>
          <strong>${p.age} years</strong>
        </div>

        <div>
          <span class="detail-label">Gender</span>
          <strong>${p.gender}</strong>
        </div>

        <div>
          <span class="detail-label">ABHA ID</span>
          <strong>${p.abhaId}</strong>
        </div>

        <div>
          <span class="detail-label">Height</span>
          <strong>${p.heightCm} cm</strong>
        </div>

        <div>
          <span class="detail-label">Weight</span>
          <strong>${p.weightKg} kg</strong>
        </div>

        <div>
          <span class="detail-label">BMI</span>
          <strong>${p.bmi}</strong>
        </div>

      </div>

    </div>


    <div class="card">

      <h2>
        How can we help you today?
      </h2>


      <div class="dashboard-actions-grid three-actions">


        <div class="dashboard-action-card primary-action">

          <div class="action-icon">
            🩺
          </div>

          <h3>
            Start Consultation
          </h3>

          <p class="muted">
            Begin a preliminary case-taking session before meeting a doctor.
          </p>

          <button
            class="btn"
            onclick="switchPatientTab('patientConsult')"
          >
            Start Consultation
          </button>

        </div>


        <div class="dashboard-action-card">

          <div class="action-icon">
            📄
          </div>

          <h3>
            Upload New Report
          </h3>

          <p class="muted">
            Add a recent medical report or certificate to keep it ready for your consultation.
          </p>

          <input
            type="file"
            id="reportUpload"
            accept=".pdf,.jpg,.jpeg,.png"
            style="display:none"
            onchange="showNewReportName(this)"
          >

          <button
            class="btn secondary"
            onclick="document.getElementById('reportUpload').click()"
          >
            Upload New Report
          </button>

          <div
            id="reportName"
            class="muted"
            style="margin-top:8px;"
          ></div>

        </div>


        <div class="dashboard-action-card">

          <div class="action-icon">
            📋
          </div>

          <h3>
            Medical History
          </h3>

          <p class="muted">
            Review your previous treatments, medications, and completed consultations.
          </p>

          <button
            class="btn secondary"
            onclick="switchPatientTab('patientHistory')"
          >
            View Medical History
          </button>

        </div>


      </div>

    </div>


    <div class="card">

      <h2>
        Health Snapshot
      </h2>

      <div class="dashboard-stats">


        <div class="dashboard-stat">

          <div class="stat-number">
            ${p.ongoingTreatments.length}
          </div>

          <div class="stat-label">
            Ongoing Conditions
          </div>

        </div>


        <div class="dashboard-stat">

          <div class="stat-number">
            ${p.medications.length}
          </div>

          <div class="stat-label">
            Current Medicines
          </div>

        </div>


        <div class="dashboard-stat">

          <div class="stat-number">
            ${p.allergies.length}
          </div>

          <div class="stat-label">
            Known Allergies
          </div>

        </div>


        <div class="dashboard-stat">

          <div class="stat-number">
            ${p.consultationHistory.length}
          </div>

          <div class="stat-label">
            Past Consultations
          </div>

        </div>


      </div>

    </div>


    <div class="dashboard-two-column">


      <div class="card">

        <h3>
          Current Health Status
        </h3>

        <div class="dashboard-info">

          <strong>
            Ongoing Conditions
          </strong>

          <span>
            ${
              p.ongoingTreatments.length
                ? p.ongoingTreatments.join(', ')
                : 'None recorded'
            }
          </span>

        </div>


        <div class="dashboard-info">

          <strong>
            Current Medicines
          </strong>

          <span>
            ${
              p.medications.length
                ? p.medications.join(', ')
                : 'None recorded'
            }
          </span>

        </div>


        <div class="dashboard-info">

          <strong>
            Allergies
          </strong>

          <span>
            ${
              p.allergies.length
                ? p.allergies.join(', ')
                : 'None recorded'
            }
          </span>

        </div>


        <div class="dashboard-info">

          <strong>
            BMI
          </strong>

          <span>
            ${p.bmi}
          </span>

        </div>

      </div>


      <div class="card">

        <h3>
          Recent Consultation
        </h3>

        ${
          lastConsultation
            ? `

              <div class="dashboard-info">
                <strong>Date</strong>
                <span>${lastConsultation.date}</span>
              </div>

              <div class="dashboard-info">
                <strong>Doctor</strong>
                <span>${lastConsultation.doctor}</span>
              </div>

              <div class="dashboard-info">
                <strong>Specialty</strong>
                <span>${lastConsultation.specialty}</span>
              </div>

              <div class="dashboard-info">
                <strong>Diagnosis</strong>
                <span>${lastConsultation.diagnosis}</span>
              </div>

            `
            : `
              <div class="muted">
                No previous consultations available.
              </div>
            `
        }

      </div>


    </div>

  `;

}


/* =========================================================
   REPORT UPLOAD
   ========================================================= */

function showNewReportName(input) {

  const el = document.getElementById('reportName');

  if (!el) {
    return;
  }

  el.textContent =
    input.files && input.files.length
      ? `Selected: ${input.files[0].name}`
      : '';

}


/* =========================================================
   PATIENT HISTORY
   ========================================================= */

function renderPatientHistoryBody(p) {

  return `

    <div class="card">

      <h2>
        Medical History
      </h2>

      <h3>
        Previous Treatments
      </h3>

      <ul class="plain">

        ${
          p.previousTreatments
            .map(t => `<li>${t}</li>`)
            .join('')
          ||
          '<li class="muted">None</li>'
        }

      </ul>


      <h3 style="margin-top:16px;">
        Allergies
      </h3>

      <ul class="plain">

        ${
          p.allergies
            .map(a => `<li>${a}</li>`)
            .join('')
          ||
          '<li class="muted">None recorded</li>'
        }

      </ul>


      <h3 style="margin-top:16px;">
        Current Medications
      </h3>

      <ul class="plain">

        ${
          p.medications
            .map(m => `<li>${m}</li>`)
            .join('')
          ||
          '<li class="muted">None</li>'
        }

      </ul>

    </div>


    <div class="card">

      <h2>
        Consultation History
      </h2>

      ${
        p.consultationHistory.length === 0

          ? `
            <div class="muted">
              No previous consultations.
            </div>
          `

          :

          p.consultationHistory
            .slice()
            .reverse()
            .map(c => `

              <div
                style="
                  border-bottom:1px solid #f0f2f4;
                  padding:12px 0;
                "
              >

                <div>

                  <strong>
                    ${c.date}
                  </strong>

                  —
                  ${c.doctor}

                  <span class="tag">
                    ${c.specialty}
                  </span>

                </div>

                <div class="muted" style="margin-top:4px;">
                  Diagnosis: ${c.diagnosis}
                </div>

                <div class="muted">
                  Treatment: ${c.treatment}
                </div>

                ${
                  c.prescription.length
                    ? `
                      <div class="muted">
                        Prescription:
                        ${
                          c.prescription
                            .map(
                              rx =>
                                `${rx.name} (${rx.dosage}, ${rx.frequency}, ${rx.duration})`
                            )
                            .join('; ')
                        }
                      </div>
                    `
                    : ''
                }

              </div>

            `)
            .join('')
      }

    </div>

  `;

}


/* =========================================================
   PATIENT CONSULTATION FLOW
   ========================================================= */

function renderPatientConsultFlow(p) {

  if (state.editableSummary && !state.selectedDoctorId) {

    return renderSummaryReview();

  }


  if (state.selectedDoctorId === 'REGISTERED') {

    return renderRegistrationDone();

  }


  if (state.editableSummary && state.selectedDoctorId) {

    return renderDoctorConfirm();

  }


  return renderChat();

}


/* =========================================================
   CHAT UI
   ========================================================= */

function renderChat() {

  return `

    <div class="card">

      <h2>
        AI Preliminary Assistant
      </h2>

      <div class="progress-note">
        AI-powered conversational intake
      </div>


      <div
        class="chat-window"
        id="chatWindow"
      >

        ${
          state.chatLog
            .map(
              m => `
                <div
                  class="msg ${m.role === 'ai' ? 'ai' : 'patient'}"
                >
                  ${escapeHtml(m.text)}
                </div>
              `
            )
            .join('')
        }

      </div>


      <div class="chat-input-row">

        <input
          type="text"
          id="chatInput"
          placeholder="Type your answer..."
          value="${escapeAttr(state.chatDraft)}"
          onkeydown="
            if(event.key === 'Enter'){
              sendChatAnswer();
            }
          "
        >


        <button
          class="btn voice-button"
          id="voiceButton"
          onclick="toggleVoiceInput()"
          title="Speak your answer"
        >
          🎤
        </button>


        <button
          class="btn"
          id="sendChatBtn"
          onclick="sendChatAnswer()"
        >
          Send
        </button>

      </div>


      <div
        id="voiceStatus"
        class="hint"
        style="display:none;"
      ></div>


      <div class="hint">

        This assistant only collects information —
        it does not diagnose or give medical advice.

      </div>

    </div>

  `;

}


/* =========================================================
   VOICE INPUT
   ========================================================= */

let recognition = null;

let isListening = false;


function initializeSpeechRecognition() {

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


  if (!SpeechRecognition) {

    console.warn(
      'Speech Recognition is not supported in this browser.'
    );

    return false;

  }


  recognition = new SpeechRecognition();


  recognition.lang = 'en-IN';

  recognition.continuous = false;

  recognition.interimResults = true;

  recognition.maxAlternatives = 1;


  recognition.onstart = function () {

    isListening = true;

    updateVoiceButton(true);

    showVoiceStatus('Listening... Speak now.');

  };


  recognition.onresult = function (event) {

    let transcript = '';

    for (
      let i = event.resultIndex;
      i < event.results.length;
      i++
    ) {

      transcript +=
        event.results[i][0].transcript;

    }


    transcript = transcript.trim();


    const input = document.getElementById('chatInput');


    if (input) {

      input.value = transcript;

      state.chatDraft = transcript;

    }


    const latestResult =
      event.results[event.results.length - 1];


    if (
      latestResult &&
      latestResult.isFinal
    ) {

      console.log(
        'Voice recognition final transcript:',
        transcript
      );

      showVoiceStatus(
        'Voice captured. Sending to AI...'
      );


      // Automatically send the recognized answer.
      setTimeout(() => {

        sendChatAnswer();

      }, 150);

    }

  };


  recognition.onerror = function (event) {

    console.error(
      'Speech recognition error:',
      event.error
    );


    isListening = false;

    updateVoiceButton(false);


    if (event.error === 'not-allowed') {

      showVoiceStatus(
        'Microphone permission was denied. Please allow microphone access.'
      );

    }

    else if (event.error === 'no-speech') {

      showVoiceStatus(
        'I did not hear anything. Please try again.'
      );

    }

    else {

      showVoiceStatus(
        `Voice input error: ${event.error}`
      );

    }

  };


  recognition.onend = function () {

    isListening = false;

    updateVoiceButton(false);

  };


  return true;

}


/* =========================================================
   START / STOP VOICE
   ========================================================= */

function toggleVoiceInput() {

  if (!recognition) {

    const initialized =
      initializeSpeechRecognition();


    if (!initialized) {

      alert(
        'Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.'
      );

      return;

    }

  }


  if (isListening) {

    recognition.stop();

    return;

  }


  try {

    recognition.start();

  }

  catch (error) {

    console.error(
      'Could not start speech recognition:',
      error
    );

  }

}


/* =========================================================
   VOICE BUTTON UI
   ========================================================= */

function updateVoiceButton(listening) {

  const button =
    document.getElementById('voiceButton');


  if (!button) {
    return;
  }


  if (listening) {

    button.classList.add('recording');

    button.innerHTML = '⏹️';

    button.title = 'Stop listening';

  }

  else {

    button.classList.remove('recording');

    button.innerHTML = '🎤';

    button.title = 'Speak your answer';

  }

}


/* =========================================================
   VOICE STATUS
   ========================================================= */

function showVoiceStatus(message) {

  const status =
    document.getElementById('voiceStatus');


  if (!status) {
    return;
  }


  status.style.display = 'block';

  status.textContent = message;


  setTimeout(() => {

    if (status) {

      status.style.display = 'none';

    }

  }, 4000);

}


/* =========================================================
   TEXT TO SPEECH
   ========================================================= */

function speakAIResponse(text) {

  if (!('speechSynthesis' in window)) {

    console.warn(
      'Speech synthesis is not supported in this browser.'
    );

    return;

  }


  if (!text) {
    return;
  }


  window.speechSynthesis.cancel();


  const utterance =
    new SpeechSynthesisUtterance(text);


  utterance.lang = 'en-IN';

  utterance.rate = 0.95;

  utterance.pitch = 1;

  utterance.volume = 1;


  utterance.onstart = function () {

    console.log(
      'AI speech started.'
    );

  };


  utterance.onend = function () {

    console.log(
      'AI speech finished.'
    );

  };


  utterance.onerror = function (event) {

    console.error(
      'Speech synthesis error:',
      event
    );

  };


  window.speechSynthesis.speak(
    utterance
  );

}


/* =========================================================
   SEND CHAT ANSWER + GEMINI
   ========================================================= */

async function sendChatAnswer() {

  const inputEl =
    document.getElementById('chatInput');


  if (!inputEl) {
    return;
  }


  const text =
    inputEl.value.trim();


  if (!text) {
    return;
  }


  // Prevent duplicate submissions.
  const sendButton =
    document.getElementById('sendChatBtn');


  if (
    sendButton &&
    sendButton.disabled
  ) {

    return;

  }


  if (sendButton) {

    sendButton.disabled = true;

  }


  // Stop voice recognition if active.
  if (
    recognition &&
    isListening
  ) {

    try {

      recognition.stop();

    }

    catch (e) {

      console.warn(
        'Could not stop recognition:',
        e
      );

    }

  }


  // Add patient message.
  state.chatLog.push({

    role: 'patient',

    text: text

  });


  state.chatDraft = '';


  render();


  // Add Thinking...
  state.chatLog.push({

    role: 'ai',

    text: 'Thinking...'

  });


  render();


  const chatWindow =
    document.getElementById('chatWindow');


  if (chatWindow) {

    chatWindow.scrollTop =
      chatWindow.scrollHeight;

  }


  try {

    /* -----------------------------------------------------
       BUILD CONVERSATION
       ----------------------------------------------------- */

    const conversation =
      state.chatLog

        .filter(
          m => m.text !== 'Thinking...'
        )

        .map(m => {

          return `${
            m.role === 'ai'
              ? 'Assistant'
              : 'Patient'
          }: ${m.text}`;

        })

        .join('\n');


    const prompt = `

${GEMINI_SYSTEM_PROMPT}

Here is the conversation so far:

${conversation}

The patient has just provided the latest answer.

Analyze the conversation and decide what information is still missing.

Return ONLY valid JSON matching the requested format.

Do not use markdown.

`;


    /* -----------------------------------------------------
       DEBUG LOGS
       ----------------------------------------------------- */

    console.log(
      '======================================'
    );

    console.log(
      'Sending request to Gemini...'
    );

    console.log(
      'Model:',
      GEMINI_MODEL
    );

    console.log(
      'API key exists:',
      GEMINI_API_KEY.length > 0
    );

    console.log(
      'API key length:',
      GEMINI_API_KEY.length
    );

    console.log(
      'Prompt:',
      prompt
    );

    console.log(
      '======================================'
    );


    /* -----------------------------------------------------
       API KEY CHECK
       ----------------------------------------------------- */

    if (
      !GEMINI_API_KEY ||
      GEMINI_API_KEY === 'YOUR_API_KEY_HERE'
    ) {

      throw new Error(
        'Gemini API key is missing. Add your API key to GEMINI_API_KEY.'
      );

    }


    /* -----------------------------------------------------
       TIMEOUT CONTROLLER
       ----------------------------------------------------- */

    const controller =
      new AbortController();


    const timeoutId =
      setTimeout(() => {

        console.error(
          'Gemini request timed out after 30 seconds.'
        );

        controller.abort();

      }, 30000);


    /* -----------------------------------------------------
       GEMINI REQUEST
       ----------------------------------------------------- */

    const response =
      await fetch(

        `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,

        {

          method: 'POST',


          headers: {

            'Content-Type':
              'application/json',

            'x-goog-api-key':
              GEMINI_API_KEY

          },


          body: JSON.stringify({

            contents: [

              {

                role: 'user',

                parts: [

                  {

                    text: prompt

                  }

                ]

              }

            ],


            generationConfig: {

              responseMimeType:
                'application/json'

            }

          }),


          signal: controller.signal

        }

      );


    clearTimeout(timeoutId);


    /* -----------------------------------------------------
       RESPONSE DEBUG
       ----------------------------------------------------- */

    console.log(
      'Gemini response received!'
    );

    console.log(
      'Status:',
      response.status
    );

    console.log(
      'Status text:',
      response.statusText
    );


    /* -----------------------------------------------------
       READ RESPONSE AS TEXT FIRST
       ----------------------------------------------------- */

    const rawResponse =
      await response.text();


    console.log(
      'Raw Gemini response:',
      rawResponse
    );


    /* -----------------------------------------------------
       HTTP ERROR
       ----------------------------------------------------- */

    if (!response.ok) {

      let errorMessage =
        `Gemini API request failed (${response.status})`;


      try {

        const errorData =
          JSON.parse(rawResponse);


        console.error(
          'Gemini API Error:',
          errorData
        );


        errorMessage =
          errorData?.error?.message ||
          errorMessage;

      }

      catch (parseError) {

        console.error(
          'Could not parse Gemini error:',
          parseError
        );

      }


      throw new Error(
        errorMessage
      );

    }


    /* -----------------------------------------------------
       PARSE HTTP JSON
       ----------------------------------------------------- */

    let data;


    try {

      data =
        JSON.parse(rawResponse);

    }

    catch (parseError) {

      console.error(
        'Failed to parse Gemini HTTP response:',
        parseError
      );

      throw new Error(
        'Gemini returned an invalid HTTP response.'
      );

    }


    console.log(
      'Gemini data:',
      data
    );


    /* -----------------------------------------------------
       EXTRACT GENERATED TEXT
       ----------------------------------------------------- */

    const responseText =
      data
        ?.candidates
        ?.[0]
        ?.content
        ?.parts
        ?.[0]
        ?.text;


    console.log(
      'Gemini generated text:',
      responseText
    );


    if (!responseText) {

      console.error(
        'Unexpected Gemini response:',
        data
      );

      throw new Error(
        'Gemini returned no text response.'
      );

    }


    /* -----------------------------------------------------
       PARSE MODEL JSON
       ----------------------------------------------------- */

    let result;


    try {

      result =
        JSON.parse(responseText);

    }

    catch (parseError) {

      console.error(
        'Gemini output was not valid JSON:',
        responseText
      );

      throw new Error(
        'Gemini response was not valid JSON.'
      );

    }


    console.log(
      'Parsed AI response:',
      result
    );


    /* -----------------------------------------------------
       REMOVE THINKING
       ----------------------------------------------------- */

    state.chatLog =
      state.chatLog.filter(
        m => m.text !== 'Thinking...'
      );


    /* -----------------------------------------------------
       SAVE EXTRACTED INFORMATION
       ----------------------------------------------------- */

    if (result.extracted) {

      Object.keys(
        result.extracted
      ).forEach(key => {

        const value =
          result.extracted[key];


        if (

          value !== undefined &&

          value !== null &&

          String(value).trim() !== ''

        ) {

          state.intakeAnswers[key] =
            String(value).trim();

        }

      });

    }


    /* -----------------------------------------------------
       INTAKE COMPLETE
       ----------------------------------------------------- */

    if (result.done === true) {

      state.intakeStep = 999;


      const aiQuestion =
        result.question ||
        "Thank you. I've collected the information needed for your preliminary consultation summary.";


      state.chatLog.push({

        role: 'ai',

        text: aiQuestion

      });


      state.editableSummary = {

        chiefComplaint:
          state.intakeAnswers.chiefComplaint ||
          '',

        duration:
          state.intakeAnswers.duration ||
          '',

        severity:
          state.intakeAnswers.severity ||
          '',

        associatedSymptoms:
          state.intakeAnswers.associatedSymptoms ||
          '',

        concern:
          state.intakeAnswers.concern ||
          ''

      };


      render();


      // Speak AI response.
      speakAIResponse(
        aiQuestion
      );


      return;

    }


    /* -----------------------------------------------------
       GEMINI WANTS ANOTHER QUESTION
       ----------------------------------------------------- */

    if (result.question) {

      state.intakeStep++;


      state.chatLog.push({

        role: 'ai',

        text: result.question

      });

    }


    /* -----------------------------------------------------
       RENDER
       ----------------------------------------------------- */

    render();


    const cw =
      document.getElementById(
        'chatWindow'
      );


    if (cw) {

      cw.scrollTop =
        cw.scrollHeight;

    }


    /* -----------------------------------------------------
       SPEAK AI RESPONSE
       ----------------------------------------------------- */

    if (result.question) {

      speakAIResponse(
        result.question
      );

    }

  }

  catch (error) {

    console.error(
      '======================================'
    );

    console.error(
      'Gemini request failed:',
      error
    );

    console.error(
      'Error name:',
      error?.name
    );

    console.error(
      'Error message:',
      error?.message
    );

    console.error(
      '======================================'
    );


    /* -----------------------------------------------------
       REMOVE THINKING
       ----------------------------------------------------- */

    state.chatLog =
      state.chatLog.filter(
        m => m.text !== 'Thinking...'
      );


    let errorMessage;


    if (
      error?.name === 'AbortError'
    ) {

      errorMessage =
        'The AI request timed out after 30 seconds. Please check your internet connection or Gemini API access.';

    }

    else if (
      error?.message?.includes(
        'Failed to fetch'
      )
    ) {

      errorMessage =
        'The browser could not connect to Gemini. Please check your internet connection, API access, or browser network restrictions.';

    }

    else {

      errorMessage =
        `I'm having trouble connecting to the AI assistant right now. Please try again.`;

    }


    state.chatLog.push({

      role: 'ai',

      text: errorMessage

    });


    render();


    const cw =
      document.getElementById(
        'chatWindow'
      );


    if (cw) {

      cw.scrollTop =
        cw.scrollHeight;

    }

  }

  finally {

    const button =
      document.getElementById(
        'sendChatBtn'
      );


    if (button) {

      button.disabled = false;

    }

  }

}


/* =========================================================
   SUMMARY
   ========================================================= */

function buildSummaryFromAnswers() {

  const a =
    state.intakeAnswers;


  state.editableSummary = {

    chiefComplaint:
      a.chiefComplaint || '',

    duration:
      a.duration || '',

    severity:
      a.severity || '',

    associatedSymptoms:
      a.associatedSymptoms || '',

    concern:
      a.concern || ''

  };

}


/* =========================================================
   SUMMARY REVIEW
   ========================================================= */

function renderSummaryReview() {

  const s =
    state.editableSummary;


  return `

    <div class="card">

      <h2>
        Preliminary Consultation Summary
      </h2>

      <div
        class="muted"
        style="margin-bottom:12px;"
      >
        Please review and correct any details before submitting.
        The assistant does not provide a diagnosis.
      </div>


      <div class="summary-field">

        <label>
          Chief Complaint
        </label>

        <input
          type="text"
          id="s_chief"
          value="${escapeAttr(s.chiefComplaint)}"
        >

      </div>


      <div class="summary-field">

        <label>
          Duration
        </label>

        <input
          type="text"
          id="s_duration"
          value="${escapeAttr(s.duration)}"
        >

      </div>


      <div class="summary-field">

        <label>
          Severity
        </label>

        <input
          type="text"
          id="s_severity"
          value="${escapeAttr(s.severity)}"
        >

      </div>


      <div class="summary-field">

        <label>
          Associated Symptoms
        </label>

        <input
          type="text"
          id="s_assoc"
          value="${escapeAttr(s.associatedSymptoms)}"
        >

      </div>


      <div class="summary-field">

        <label>
          Patient's Concern
        </label>

        <textarea id="s_concern">${escapeHtml(
          s.concern
        )}</textarea>

      </div>


      <div class="row">

        <button
          class="btn secondary"
          onclick="editSummaryBack()"
        >
          Restart Chat
        </button>


        <button
          class="btn"
          onclick="confirmSummary()"
        >
          Confirm &amp; Find Doctor
        </button>

      </div>

    </div>

  `;

}


/* =========================================================
   SUMMARY BACK
   ========================================================= */

function editSummaryBack() {

  resetConsultationFlow();

  render();

}


/* =========================================================
   SUMMARY CONFIRM
   ========================================================= */

function confirmSummary() {

  state.editableSummary = {

    chiefComplaint:
      document.getElementById(
        's_chief'
      ).value.trim(),

    duration:
      document.getElementById(
        's_duration'
      ).value.trim(),

    severity:
      document.getElementById(
        's_severity'
      ).value.trim(),

    associatedSymptoms:
      document.getElementById(
        's_assoc'
      ).value.trim(),

    concern:
      document.getElementById(
        's_concern'
      ).value.trim()

  };


  render();


  renderDoctorSelectView();

}


/* =========================================================
   DOCTOR SELECTION
   ========================================================= */

let summaryConfirmed = false;


function renderDoctorSelectView() {

  summaryConfirmed = true;


  const suggested =
    suggestSpecialist(
      state.editableSummary.chiefComplaint
    );


  const container =
    document.querySelector(
      '.container'
    );


  container.innerHTML = `

    <div class="card">

      <h2>
        Find an Appropriate Doctor
      </h2>

      <div
        class="muted"
        style="margin-bottom:14px;"
      >
        Based on your stated concern, a specialist is suggested below.
        This is a matching suggestion only — not a diagnosis.
      </div>


      <div
        class="tag"
        style="margin-bottom:14px;"
      >
        Suggested specialist:
        ${suggested}
      </div>


      ${

        DOCTORS
          .map(d => `

            <div
              class="doctor-card ${
                d.specialty === suggested
                  ? 'suggested'
                  : ''
              }"
            >

              <div>

                <strong>
                  ${d.name}
                </strong>

                <span class="tag">
                  ${d.specialty}
                </span>

                <div class="muted">
                  ${d.info}
                </div>

              </div>


              <button
                class="btn"
                onclick="selectDoctor('${d.id}')"
              >
                Select
              </button>

            </div>

          `)
          .join('')

      }

    </div>

  `;

}


/* =========================================================
   SELECT DOCTOR
   ========================================================= */

function selectDoctor(doctorId) {

  state.selectedDoctorId =
    doctorId;

  render();

}


/* =========================================================
   DOCTOR CONFIRM
   ========================================================= */

function renderDoctorConfirm() {

  const d =
    findDoctor(
      state.selectedDoctorId
    );


  return `

    <div class="card">

      <h2>
        Confirm Registration
      </h2>

      <p>
        Register for a consultation with
        <strong>${d.name}</strong>
        (${d.specialty})?
      </p>


      <div class="row">

        <button
          class="btn secondary"
          onclick="
            state.selectedDoctorId=null;
            renderDoctorSelectView()
          "
        >
          Back
        </button>


        <button
          class="btn"
          onclick="registerConsultation()"
        >
          Register
        </button>

      </div>

    </div>

  `;

}


/* =========================================================
   REGISTER CONSULTATION
   ========================================================= */

function registerConsultation() {

  const p =
    state.currentPatient;


  QUEUES[
    state.selectedDoctorId
  ].push({

    patientId:
      p.id,

    summary:
      {
        ...state.editableSummary
      },

    status:
      'waiting'

  });


  state.selectedDoctorId =
    'REGISTERED';


  render();

}


/* =========================================================
   REGISTRATION COMPLETE
   ========================================================= */

function renderRegistrationDone() {

  return `

    <div class="card">

      <h2>
        Consultation registered successfully.
      </h2>

      <p class="muted">
        You have been added to the doctor's patient queue.
        You can check your consultation status by logging in again later.
      </p>


      <button
        class="btn"
        onclick="backToDashboardAfterRegister()"
      >
        Back to Dashboard
      </button>

    </div>

  `;

}


/* =========================================================
   BACK TO DASHBOARD
   ========================================================= */

function backToDashboardAfterRegister() {

  resetConsultationFlow();

  state.route =
    'patientDashboard';

  render();

}


/* =========================================================
   DOCTOR SHELL
   ========================================================= */

function renderDoctorShell() {

  const d =
    state.currentDoctor;


  const tabs = [

    {
      key: 'doctorProfile',
      label: 'Profile'
    },

    {
      key: 'doctorQueue',
      label: 'Patient Queue'
    }

  ];


  const navHtml =
    tabs
      .map(t => `

        <button
          class="${
            state.route === t.key
              ? 'active'
              : ''
          }"
          onclick="switchDoctorTab('${t.key}')"
        >
          ${t.label}
        </button>

      `)
      .join('');


  let body = '';


  if (
    state.route ===
    'doctorProfile'
  ) {

    body =
      renderDoctorProfileBody(d);

  }

  else if (
    state.route ===
    'doctorQueue'
  ) {

    body =
      renderDoctorQueueBody(d);

  }

  else if (
    state.route ===
    'doctorConsultation'
  ) {

    body =
      renderDoctorConsultationBody(d);

  }


  app.innerHTML = `

    <div class="topbar">

      <div class="brand">
        CareLink — Doctor
      </div>

      <div class="userinfo">

        ${d.name}
        ·
        ${d.specialty}

        <button onclick="logout()">
          Log out
        </button>

      </div>

    </div>


    <div class="nav">

      ${navHtml}

    </div>


    <div class="container">

      ${body}

    </div>

  `;

}


/* =========================================================
   DOCTOR TAB
   ========================================================= */

function switchDoctorTab(tab) {

  state.route =
    tab;

  state.activePatientId =
    null;

  render();

}


/* =========================================================
   DOCTOR PROFILE
   ========================================================= */

function renderDoctorProfileBody(d) {

  return `

    <div class="card">

      <h2>
        ${d.name}
      </h2>

      <div
        class="tag"
        style="margin-bottom:10px;"
      >
        ${d.specialty}
      </div>

      <div class="muted">
        ${d.info}
      </div>

    </div>

  `;

}


/* =========================================================
   DOCTOR QUEUE
   ========================================================= */

function renderDoctorQueueBody(d) {

  const queue =
    QUEUES[d.id];


  const waiting =
    queue.filter(
      q => q.status === 'waiting'
    );


  const completed =
    queue.filter(
      q => q.status === 'completed'
    );


  return `

    <div class="card">

      <h2>
        Today's Patient Queue
      </h2>


      ${
        waiting.length === 0

          ? `
            <div class="muted">
              No patients waiting.
            </div>
          `

          :

          waiting
            .map((q, i) => {

              const p =
                findPatient(
                  q.patientId
                );


              return `

                <div
                  class="queue-item"
                  onclick="openQueuePatient('${q.patientId}')"
                >

                  <div>

                    ${i + 1}.
                    ${p.name}

                    <span class="muted">
                      —
                      ${q.summary.chiefComplaint}
                    </span>

                  </div>

                  <span class="tag">
                    Waiting
                  </span>

                </div>

              `;

            })
            .join('')
      }

    </div>


    ${
      completed.length

        ? `

          <div class="card">

            <h3>
              Completed Today
            </h3>


            ${
              completed
                .map(q => {

                  const p =
                    findPatient(
                      q.patientId
                    );


                  return `

                    <div
                      class="queue-item completed"
                    >

                      <div>
                        ${p.name}
                      </div>

                      <span class="tag">
                        Completed
                      </span>

                    </div>

                  `;

                })
                .join('')
            }


            <div class="hint">

              Completed consultations are closed —
              full records are only accessible during
              an active, authorized consultation.

            </div>

          </div>

        `

        : ''
    }

  `;

}


/* =========================================================
   OPEN QUEUE PATIENT
   ========================================================= */

function openQueuePatient(patientId) {

  state.activePatientId =
    patientId;


  state.consultDraft = {

    diagnosis: '',

    treatment: '',

    prescription: []

  };


  state.route =
    'doctorConsultation';


  render();

}


/* =========================================================
   DOCTOR CONSULTATION
   ========================================================= */

function renderDoctorConsultationBody(d) {

  const p =
    findPatient(
      state.activePatientId
    );


  const queueEntry =
    QUEUES[d.id].find(

      q =>
        q.patientId === p.id &&
        q.status === 'waiting'

    );


  if (!queueEntry) {

    return `

      <div class="card">

        <div class="muted">
          This patient is not in your active queue.
        </div>

        <button
          class="btn secondary"
          onclick="switchDoctorTab('doctorQueue')"
        >
          Back to Queue
        </button>

      </div>

    `;

  }


  const s =
    queueEntry.summary;


  return `

    <div class="card">

      <h2>
        ${p.name}
      </h2>

      <div class="muted">
        ${p.age} yrs · ${p.gender}
      </div>

    </div>


    <div class="card">

      <h3>
        Medical History
      </h3>


      <div
        class="muted"
        style="margin-bottom:6px;"
      >

        <strong>
          Previous Treatments:
        </strong>

        ${
          p.previousTreatments.join('; ')
          || 'None'
        }

      </div>


      <div
        class="muted"
        style="margin-bottom:6px;"
      >

        <strong>
          Allergies:
        </strong>

        ${
          p.allergies.join('; ')
          || 'None recorded'
        }

      </div>


      <div
        class="muted"
        style="margin-bottom:6px;"
      >

        <strong>
          Current Medications:
        </strong>

        ${
          p.medications.join('; ')
          || 'None'
        }

      </div>


      <div class="muted">

        <strong>
          Ongoing Treatments:
        </strong>

        ${
          p.ongoingTreatments.join('; ')
          || 'None'
        }

      </div>

    </div>


    <div class="card">

      <h3>
        AI Preliminary Summary
      </h3>


      <div class="muted">

        <strong>
          Chief Complaint:
        </strong>

        ${s.chiefComplaint}

      </div>


      <div class="muted">

        <strong>
          Duration:
        </strong>

        ${s.duration}

      </div>


      <div class="muted">

        <strong>
          Severity:
        </strong>

        ${s.severity}

      </div>


      <div class="muted">

        <strong>
          Associated Symptoms:
        </strong>

        ${s.associatedSymptoms}

      </div>


      <div class="muted">

        <strong>
          Patient's Concern:
        </strong>

        ${s.concern}

      </div>

    </div>


    <div class="card">

      <h3>
        Consultation
      </h3>


      <label>
        Diagnosis
      </label>

      <textarea id="dxField">${escapeHtml(
        state.consultDraft.diagnosis
      )}</textarea>


      <label>
        Treatment Plan
      </label>

      <textarea id="txField">${escapeHtml(
        state.consultDraft.treatment
      )}</textarea>


      <label>
        Prescription
      </label>


      <div id="rxList">

        ${renderRxRows()}

      </div>


      <button
        class="btn secondary"
        onclick="addRxRow()"
      >
        + Add Medication
      </button>


      <div
        class="row"
        style="margin-top:16px;"
      >

        <button
          class="btn secondary"
          onclick="switchDoctorTab('doctorQueue')"
        >
          Back to Queue
        </button>


        <button
          class="btn"
          onclick="saveConsultation()"
        >
          Save Consultation
        </button>

      </div>

    </div>

  `;

}


/* =========================================================
   PRESCRIPTION ROWS
   ========================================================= */

function renderRxRows() {

  if (
    state.consultDraft.prescription.length === 0
  ) {

    return `

      <div
        class="muted"
        style="margin-bottom:8px;"
      >
        No medications added yet.
      </div>

    `;

  }


  return state.consultDraft.prescription
    .map(
      (rx, i) => `

        <div class="rx-row">

          <input
            type="text"
            placeholder="Medicine name"
            value="${escapeAttr(rx.name)}"
            onchange="updateRx(${i},'name',this.value)"
          >


          <input
            type="text"
            placeholder="Dosage"
            value="${escapeAttr(rx.dosage)}"
            onchange="updateRx(${i},'dosage',this.value)"
          >


          <input
            type="text"
            placeholder="Frequency"
            value="${escapeAttr(rx.frequency)}"
            onchange="updateRx(${i},'frequency',this.value)"
          >


          <input
            type="text"
            placeholder="Duration"
            value="${escapeAttr(rx.duration)}"
            onchange="updateRx(${i},'duration',this.value)"
          >


          <button
            class="btn danger"
            onclick="removeRx(${i})"
          >
            ✕
          </button>

        </div>

      `
    )
    .join('');

}


/* =========================================================
   ADD PRESCRIPTION
   ========================================================= */

function addRxRow() {

  captureConsultFields();


  state.consultDraft.prescription.push({

    name: '',

    dosage: '',

    frequency: '',

    duration: ''

  });


  render();

}


/* =========================================================
   REMOVE PRESCRIPTION
   ========================================================= */

function removeRx(i) {

  captureConsultFields();


  state.consultDraft.prescription.splice(
    i,
    1
  );


  render();

}


/* =========================================================
   UPDATE PRESCRIPTION
   ========================================================= */

function updateRx(
  i,
  field,
  val
) {

  state.consultDraft.prescription[i][field] =
    val;

}


/* =========================================================
   CAPTURE DOCTOR CONSULTATION
   ========================================================= */

function captureConsultFields() {

  const dx =
    document.getElementById(
      'dxField'
    );


  const tx =
    document.getElementById(
      'txField'
    );


  if (dx) {

    state.consultDraft.diagnosis =
      dx.value;

  }


  if (tx) {

    state.consultDraft.treatment =
      tx.value;

  }

}


/* =========================================================
   SAVE CONSULTATION
   ========================================================= */

function saveConsultation() {

  captureConsultFields();


  const d =
    state.currentDoctor;


  const p =
    findPatient(
      state.activePatientId
    );


  const queueEntry =
    QUEUES[d.id].find(

      q =>
        q.patientId === p.id &&
        q.status === 'waiting'

    );


  if (!queueEntry) {
    return;
  }


  const today =
    new Date();


  const dateStr =

    String(
      today.getDate()
    ).padStart(2, '0')

    +

    '/' +

    String(
      today.getMonth() + 1
    ).padStart(2, '0')

    +

    '/' +

    today.getFullYear();


  p.consultationHistory.push({

    date:
      dateStr,

    doctor:
      d.name,

    specialty:
      d.specialty,

    diagnosis:
      state.consultDraft.diagnosis ||
      '(not specified)',

    treatment:
      state.consultDraft.treatment ||
      '(not specified)',

    prescription:
      state.consultDraft.prescription
        .filter(
          rx =>
            rx.name.trim() !== ''
        )

  });


  queueEntry.status =
    'completed';


  state.activePatientId =
    null;


  state.route =
    'doctorQueue';


  render();

}


/* =========================================================
   HTML ESCAPING
   ========================================================= */

function escapeHtml(str) {

  return String(str || '')
    .replace(
      /[&<>"']/g,
      c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c])
    );

}


function escapeAttr(str) {

  return escapeHtml(str);

}


/* =========================================================
   BOOT
   ========================================================= */

render();