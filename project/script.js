// API Configuration
const API_URL = 'https://coalitiontechnologies.com/api/patients';
const TARGET_PATIENT = 'Jessica Taylor';

let allPatients = [];
let currentPatient = null;
let bpChart = null;

// DOM Selectors
const selectors = {
  patientList: document.getElementById('patientList'),
  diagnosticsTableBody: document.getElementById('diagnosticsTableBody'),
  systolicValue: document.getElementById('systolicValue'),
  diastolicValue: document.getElementById('diastolicValue'),
  profileDob: document.getElementById('profileDob'),
  profileGender: document.getElementById('profileGender'),
  profileContact: document.getElementById('profileContact'),
  profileEmergency: document.getElementById('profileEmergency'),
  profileInsurance: document.getElementById('profileInsurance'),
  loadingOverlay: document.getElementById('loadingOverlay'),
  navTabs: document.querySelectorAll('.nav-tab'),
  downloadBtns: document.querySelectorAll('.download-btn'),
  showAllBtn: document.querySelector('.show-all-btn'),
};

// Initialize
document.addEventListener('DOMContentLoaded', init);

async function init() {
  showLoading(true);
  await fetchPatients();
  setupEventListeners();
  showLoading(false);
}

async function fetchPatients() {
  try {
    const response = await fetch(API_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error(`API Error: ${response.status}`);
    
    let data = await response.json();
    allPatients = Array.isArray(data.patients) ? data.patients : data;
    
    const target = allPatients.find(p => {
      const fullName = `${p.firstName || ''} ${p.lastName || ''}`.trim();
      return fullName.toLowerCase() === TARGET_PATIENT.toLowerCase();
    });
    
    currentPatient = target || allPatients[0];
    if (!currentPatient) throw new Error('No patients found');
    
  } catch (error) {
    console.error('Fetch failed:', error);
    allPatients = getFallbackPatients();
    currentPatient = allPatients.find(p => 
      `${p.firstName} ${p.lastName}`.toLowerCase() === TARGET_PATIENT.toLowerCase()
    ) || allPatients[0];
  }
  
  renderPatientList();
  renderDashboard();
}

function getFallbackPatients() {
  return [
    {
      id: 1,
      firstName: 'Jessica',
      lastName: 'Taylor',
      dateOfBirth: '1996-08-23',
      gender: 'Female',
      contactNumber: '(415) 555-1234',
      emergencyContact: '(415) 555-5678',
      insuranceProvider: 'Sunrise Health Assurance',
      vitals: [
        { respiratoryRate: 20, temperature: 98.6, heartRate: 78 }
      ],
      bloodPressureHistory: [
        { month: 'Oct 2025', systolic: 110, diastolic: 65 },
        { month: 'Nov 2025', systolic: 118, diastolic: 76 },
        { month: 'Dec 2025', systolic: 121, diastolic: 78 },
        { month: 'Jan 2026', systolic: 120, diastolic: 77 },
        { month: 'Feb 2026', systolic: 123, diastolic: 79 },
        { month: 'Mar 2026', systolic: 117, diastolic: 75 }
      ],
      diagnosticList: [
        {
          problem: 'Hypertension',
          description: 'Chronic high blood pressure',
          status: 'Under Observation'
        },
        {
          problem: 'Type 2 Diabetes',
          description: 'Insulin resistance and elevated blood sugar',
          status: 'Cured'
        },
        {
          problem: 'Asthma',
          description: 'Recurrent episodes of bronchial constriction',
          status: 'Inactive'
        }
      ]
    },
    {
      id: 2,
      firstName: 'Emily',
      lastName: 'Williams',
      dateOfBirth: '1995-05-14',
      gender: 'Female',
      contactNumber: '(415) 555-2101',
      emergencyContact: '(415) 555-2102',
      insuranceProvider: 'Mercy Health Plus'
    },
    {
      id: 3,
      firstName: 'Ryan',
      lastName: 'Johnson',
      dateOfBirth: '1988-11-20',
      gender: 'Male',
      contactNumber: '(415) 555-2103',
      emergencyContact: '(415) 555-2104',
      insuranceProvider: 'United Healthcare'
    },
    {
      id: 4,
      firstName: 'Brandon',
      lastName: 'Mitchell',
      dateOfBirth: '1992-03-15',
      gender: 'Male',
      contactNumber: '(415) 555-2105',
      emergencyContact: '(415) 555-2106',
      insuranceProvider: 'Cigna Health'
    },
    {
      id: 5,
      firstName: 'Samantha',
      lastName: 'Johnson',
      dateOfBirth: '1989-07-22',
      gender: 'Female',
      contactNumber: '(415) 555-2107',
      emergencyContact: '(415) 555-2108',
      insuranceProvider: 'Aetna'
    },
    {
      id: 6,
      firstName: 'Ashley',
      lastName: 'Martinez',
      dateOfBirth: '1994-01-30',
      gender: 'Female',
      contactNumber: '(415) 555-2109',
      emergencyContact: '(415) 555-2110',
      insuranceProvider: 'Blue Shield'
    },
    {
      id: 7,
      firstName: 'Olivia',
      lastName: 'Brown',
      dateOfBirth: '1991-09-12',
      gender: 'Female',
      contactNumber: '(415) 555-2111',
      emergencyContact: '(415) 555-2112',
      insuranceProvider: 'Kaiser'
    },
    {
      id: 8,
      firstName: 'Tyler',
      lastName: 'Davis',
      dateOfBirth: '1993-06-08',
      gender: 'Male',
      contactNumber: '(415) 555-2113',
      emergencyContact: '(415) 555-2114',
      insuranceProvider: 'Humana'
    },
    {
      id: 9,
      firstName: 'Kevin',
      lastName: 'Anderson',
      dateOfBirth: '1986-02-25',
      gender: 'Male',
      contactNumber: '(415) 555-2115',
      emergencyContact: '(415) 555-2116',
      insuranceProvider: 'Anthem'
    },
    {
      id: 10,
      firstName: 'Dylan',
      lastName: 'Thompson',
      dateOfBirth: '1990-10-18',
      gender: 'Male',
      contactNumber: '(415) 555-2117',
      emergencyContact: '(415) 555-2118',
      insuranceProvider: 'Beacon'
    }
  ];
}

function renderPatientList() {
  selectors.patientList.innerHTML = '';
  
  const avatarMap = {
    'Jessica': 'assets/images/profile.svg',
    'Emily': 'assets/images/avatar-emily.svg',
    'Ryan': 'assets/images/avatar-ryan.svg',
    'Brandon': 'assets/images/avatar-brandon.svg',
    'Samantha': 'assets/images/avatar-samantha.svg',
    'Ashley': 'assets/images/avatar-ashley.svg',
    'Olivia': 'assets/images/avatar-emily.svg',
    'Tyler': 'assets/images/avatar-ryan.svg',
    'Kevin': 'assets/images/avatar-brandon.svg',
    'Dylan': 'assets/images/avatar-ryan.svg'
  };
  
  allPatients.forEach(patient => {
    const fullName = `${patient.firstName} ${patient.lastName}`;
    const isActive = currentPatient && 
                     `${currentPatient.firstName} ${currentPatient.lastName}` === fullName;
    
    const li = document.createElement('li');
    li.className = `patient-item ${isActive ? 'active' : ''}`;
    
    const avatarPath = avatarMap[patient.firstName] || 'assets/images/profile.svg';
    
    li.innerHTML = `
      <img src="${avatarPath}" alt="${fullName}" class="patient-avatar-img" />
      <div class="patient-info">
        <div class="patient-name">${fullName}</div>
        <div class="patient-details">${patient.gender || 'Unknown'}, ${getAge(patient.dateOfBirth)} yrs</div>
      </div>
      <button class="patient-menu">⋮</button>
    `;
    
    li.addEventListener('click', () => {
      currentPatient = patient;
      renderPatientList();
      renderDashboard();
    });
    
    selectors.patientList.appendChild(li);
  });
}

function renderDashboard() {
  if (!currentPatient) return;
  
  const fullName = `${currentPatient.firstName} ${currentPatient.lastName}`;
  
  // Update profile section
  selectors.profileDob.textContent = formatDate(currentPatient.dateOfBirth);
  selectors.profileGender.textContent = currentPatient.gender || 'Not specified';
  selectors.profileContact.textContent = currentPatient.contactNumber || 'Not available';
  selectors.profileEmergency.textContent = currentPatient.emergencyContact || 'Not available';
  selectors.profileInsurance.textContent = currentPatient.insuranceProvider || 'Not listed';
  
  // Update diagnostics
  renderDiagnosticsTable();
  
  // Update blood pressure chart
  renderBloodPressureChart();
  
  // Update vitals
  updateVitalsMetrics();
}

function renderDiagnosticsTable() {
  selectors.diagnosticsTableBody.innerHTML = '';
  
  const diagnostics = currentPatient.diagnosticList || [];
  if (!diagnostics.length) {
    const row = document.createElement('tr');
    row.innerHTML = '<td colspan="3">No diagnostic data available</td>';
    selectors.diagnosticsTableBody.appendChild(row);
    return;
  }
  
  diagnostics.forEach(diag => {
    const row = document.createElement('tr');
    let statusClass = 'active';
    if (diag.status.toLowerCase().includes('inactive')) statusClass = 'inactive';
    if (diag.status.toLowerCase().includes('observation')) statusClass = 'pending';
    
    row.innerHTML = `
      <td>${diag.problem}</td>
      <td>${diag.description}</td>
      <td><span class="status-badge ${statusClass}">${diag.status}</span></td>
    `;
    selectors.diagnosticsTableBody.appendChild(row);
  });
}

function renderBloodPressureChart() {
  const history = currentPatient.bloodPressureHistory || [];
  if (!history.length) return;
  
  const labels = history.map(h => h.month);
  const systolic = history.map(h => h.systolic);
  const diastolic = history.map(h => h.diastolic);
  
  // Update values
  selectors.systolicValue.textContent = systolic[systolic.length - 1];
  selectors.diastolicValue.textContent = diastolic[diastolic.length - 1];
  
  const ctx = document.getElementById('bpChart')?.getContext('2d');
  if (!ctx) return;
  
  if (bpChart) bpChart.destroy();
  
  bpChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Systolic',
          data: systolic,
          borderColor: '#7d6ef5',
          backgroundColor: 'rgba(125, 110, 245, 0.1)',
          tension: 0.4,
          pointRadius: 5,
          pointBackgroundColor: '#7d6ef5',
          pointBorderWidth: 0,
          fill: true
        },
        {
          label: 'Diastolic',
          data: diastolic,
          borderColor: '#29bdf7',
          backgroundColor: 'rgba(41, 189, 247, 0.1)',
          tension: 0.4,
          pointRadius: 5,
          pointBackgroundColor: '#29bdf7',
          pointBorderWidth: 0,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: { padding: 20, font: { size: 11 } }
        },
        tooltip: { backgroundColor: 'rgba(0, 0, 0, 0.7)', padding: 12 }
      },
      scales: {
        y: {
          beginAtZero: false,
          grid: { color: 'rgba(0, 0, 0, 0.05)' },
          ticks: { font: { size: 10 } }
        },
        x: {
          grid: { display: false },
          ticks: { font: { size: 10 } }
        }
      }
    }
  });
}

function updateVitalsMetrics() {
  const vitals = currentPatient.vitals?.[0] || {};
  const respRate = vitals.respiratoryRate || 20;
  const temp = vitals.temperature || 98.6;
  const heartRate = vitals.heartRate || 78;
  
  document.querySelectorAll('.metric-value')[0].textContent = `${respRate} bpm`;
  document.querySelectorAll('.metric-value')[1].textContent = `${temp}°F`;
  document.querySelectorAll('.metric-value')[2].textContent = `${heartRate} bpm`;
}

function setupEventListeners() {
  // Nav tabs
  selectors.navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      selectors.navTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
  
  // Download buttons
  selectors.downloadBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      alert('File download would be initiated');
    });
  });
  
  // Show All button
  if (selectors.showAllBtn) {
    selectors.showAllBtn.addEventListener('click', () => {
      alert('Full patient information modal would open here');
    });
  }
  
  // Dropdown
  document.querySelector('.dropdown-btn')?.addEventListener('click', () => {
    alert('Date range selector would open here');
  });
}

function getAge(dob) {
  if (!dob) return 'N/A';
  const today = new Date();
  const birth = new Date(dob);
  let age = today.getFullYear() - birth.getFullYear();
  const month = today.getMonth() - birth.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

function formatDate(dateString) {
  if (!dateString) return 'Not available';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function showLoading(show) {
  if (show) {
    selectors.loadingOverlay.classList.add('active');
  } else {
    selectors.loadingOverlay.classList.remove('active');
  }
}
