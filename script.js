const translations = {
  en: {
    brandTagline: "A bridge between clinics, NGOs and helpers for injured animals.",
    heroTitle: "Rescue. Track. Heal. Support.",
    heroText: "Fury Hopes connects the community, NGOs, and clinics to save injured animals with real-time support, reports, and adoption.",
    liveStatus: "Live Tracking Active",
    liveStatusText: "See rescue team locations and nearby hospitals instantly.",
    dashboardTitle: "Dashboard",
    card1Title: "Quick Actions",
    card2Title: "Updates",
    card3Title: "Past Records",
    trackTitle: "Live Tracking",
    trackText: "Monitor rescue teams and animal support vehicles in real time.",
    trackStatus: "Loading active teams…",
    trackNext: "Updating every 30 seconds",
    supportTitle: "Nearest Help",
    adoptTitle: "Adoption",
    adoptText: "Find animals ready for a loving forever home.",
    portalTitle: "Login to Portal",
    portalWelcome: "Welcome",
    portalRole: "Select your role to access rescue actions.",
    reportTitle: "Report a Case",
    reportText: "Submit a missing or injured animal report to connect with rescue teams.",
    labelAnimalType: "Animal Type",
    labelLocation: "Location",
    labelDescription: "Description",
    labelUsername: "Username",
    labelPassword: "Password",
    reportConfirmation: "Your report is submitted. Help is on the way!",
    loginSuccess: "Login successful. Portal actions unlocked.",
    loginError: "Invalid credentials. Try helper / ngo / clinic.",
    reportButton: "Send Report",
    loginButton: "Login",
    languageButton: "हिंदी",
    buttonReport: "Report Missing / Hurt Animal",
    buttonSupport: "Find Help Nearby",
    doctorConsult: "Doctor consult requested. A representative will contact you soon.",
  },
  hi: {
    brandTagline: "क्लिनिक, एनजीओ और मददगारों के बीच घायल जानवरों के लिए सेतु।",
    heroTitle: "बचाओ। ट्रैक करो। ठीक करो। सहायता करें।",
    heroText: "फरी होप्स समुदाय, एनजीओ और क्लिनिक को वास्तविक समय में समर्थन, रिपोर्ट और दत्तक के लिए जोड़ता है।",
    liveStatus: "लाइव ट्रैकिंग सक्रिय",
    liveStatusText: "तुरंत निकटतम बचाव टीम और अस्पतालों को देखें।",
    dashboardTitle: "डैशबोर्ड",
    card1Title: "त्वरित क्रियाएं",
    card2Title: "अपडेट",
    card3Title: "पिछले रिकॉर्ड",
    trackTitle: "लाइव ट्रैकिंग",
    trackText: "रियल टाइम में बचाव टीम और सहायता वाहनों को मॉनिटर करें।",
    trackStatus: "सक्रिय टीमों को लोड किया जा रहा है…",
    trackNext: "हर 30 सेकंड में अपडेट किया जा रहा है",
    supportTitle: "निकटतम सहायता",
    adoptTitle: "दत्तक",
    adoptText: "एक प्यारे स्थायी घर के लिए तैयार जानवर खोजें।",
    portalTitle: "पोर्टल में लॉगिन करें",
    portalWelcome: "स्वागत है",
    portalRole: "अपना रोल चुनें और बचाव कार्य एक्सेस करें।",
    reportTitle: "एक मामला रिपोर्ट करें",
    reportText: "रिपोर्ट सबमिट करें ताकि बचाव टीम से जुड़ा जा सके।",
    labelAnimalType: "जानवर का प्रकार",
    labelLocation: "स्थान",
    labelDescription: "वर्णन",
    labelUsername: "यूजरनेम",
    labelPassword: "पासवर्ड",
    reportConfirmation: "आपकी रिपोर्ट भेज दी गई है। मदद रास्ते में है!",
    loginSuccess: "लॉगिन सफल। पोर्टल कार्य सक्षम है।",
    loginError: "अमान्य क्रेडेंशियल। helper / ngo / clinic आज़माएं।",
    reportButton: "रिपोर्ट भेजें",
    loginButton: "लॉगिन",
    languageButton: "English",
    buttonReport: "गायब / घायल जानवर रिपोर्ट करें",
    buttonSupport: "नजदीकी सहायता खोजें",
    doctorConsult: "डॉक्टर सलाह का अनुरोध किया गया। जल्द ही कोई संपर्क करेगा।",
  },
};

const state = {
  lang: 'en',
  user: null,
  liveTrack: [],
  supportLocations: [],
  adoptionAnimals: [],
  updates: [],
  records: [],
};

const apiBase = '';
let map;
let mapMarkers = [];
let currentLocationMarker = null;
let currentLocationCircle = null;

async function fetchJSON(endpoint, options = {}) {
  const response = await fetch(`${apiBase}${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(body?.error || response.statusText || 'Request failed');
  }
  return body;
}

function setText(id, text) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = text;
  }
}

function translate() {
  const locale = translations[state.lang];
  setText('brand-tagline', locale.brandTagline);
  setText('hero-title', locale.heroTitle);
  setText('hero-text', locale.heroText);
  setText('live-status', locale.liveStatus);
  setText('live-status-text', locale.liveStatusText);
  setText('dashboard-title', locale.dashboardTitle);
  setText('card-1-title', locale.card1Title);
  setText('card-2-title', locale.card2Title);
  setText('card-3-title', locale.card3Title);
  setText('track-title', locale.trackTitle);
  setText('track-text', locale.trackText);
  setText('track-status', locale.trackStatus);
  setText('track-next', locale.trackNext);
  setText('support-title', locale.supportTitle);
  setText('adopt-title', locale.adoptTitle);
  setText('adopt-text', locale.adoptText);
  setText('portal-title', locale.portalTitle);
  setText('portal-welcome', locale.portalWelcome);
  setText('portal-role', locale.portalRole);
  setText('report-title', locale.reportTitle);
  setText('report-text', locale.reportText);
  setText('label-animal-type', locale.labelAnimalType);
  setText('label-location', locale.labelLocation);
  setText('label-description', locale.labelDescription);
  setText('label-username', locale.labelUsername);
  setText('label-password', locale.labelPassword);
  const reportButton = document.querySelector('#report-form button');
  if (reportButton) reportButton.textContent = locale.reportButton;
  const loginButton = document.querySelector('#login-form button');
  if (loginButton) loginButton.textContent = locale.loginButton;
  setText('report-confirmation', locale.reportConfirmation);
  const languageToggle = document.getElementById('language-toggle');
  if (languageToggle) languageToggle.textContent = locale.languageButton;
  document.querySelectorAll('button[data-target="report"]').forEach(button => button.textContent = locale.buttonReport);
  document.querySelectorAll('button[data-target="support"]').forEach(button => button.textContent = locale.buttonSupport);
}

function renderUpdates() {
  const list = document.getElementById('updates-list');
  if (!list) return;
  list.innerHTML = state.updates.map(item => `<li>${item}</li>`).join('');
}

function renderRecords() {
  const list = document.getElementById('records-list');
  if (!list) return;
  list.innerHTML = state.records.map(item => `<li>${item}</li>`).join('');
}

function renderSupport() {
  const container = document.getElementById('support-list');
  if (!container) return;
  if (!state.supportLocations.length) {
    container.innerHTML = '<p class="muted">No nearby help available.</p>';
    return;
  }
  container.innerHTML = state.supportLocations.map(item => `
    <article class="card">
      <h3>${item.name}</h3>
      <p>${item.type}</p>
      <p>${item.address}</p>
      <p>${item.distance}</p>
      <p>${item.phone}</p>
    </article>
  `).join('');
}

function renderAdoption() {
  const container = document.getElementById('adoption-list');
  if (!container) return;
  container.innerHTML = state.adoptionAnimals.map(item => {
    const imageUrl = item.image || `https://source.unsplash.com/featured/400x300?${encodeURIComponent(item.type)}`;
    return `
      <article class="adoption-card">
        <img src="${imageUrl}" alt="${item.name}" />
        <div class="adoption-content">
          <h3>${item.name}</h3>
          <p><strong>${item.type}</strong> • ${item.age}</p>
          <p>${item.note}</p>
          <p>Status: ${item.status}</p>
          <span class="status-pill">Available</span>
        </div>
      </article>
    `;
  }).join('');
}

function appendChatMessage(role, message) {
  const conversation = document.getElementById('chat-conversation');
  if (!conversation) return;
  const messageEl = document.createElement('div');
  messageEl.className = `chat-message ${role}`;
  messageEl.textContent = message;
  conversation.appendChild(messageEl);
  conversation.scrollTop = conversation.scrollHeight;
}

function getChatbotResponse(text) {
  const lower = text.toLowerCase();
  if (lower.includes('doctor') || lower.includes('consult')) {
    return 'Need help from a vet? Use the portal to connect with clinics or share your location in a report.';
  }
  if (lower.includes('adopt') || lower.includes('home') || lower.includes('animal')) {
    return 'Browse the adoption page to find animals waiting for a loving home. You can also contact our partner NGOs through the portal.';
  }
  if (lower.includes('report') || lower.includes('missing') || lower.includes('injured')) {
    return 'Please fill the report form with the animal type, location and description so our rescue team can respond quickly.';
  }
  if (lower.includes('help') || lower.includes('support') || lower.includes('nearby')) {
    return 'Use the nearest help section to locate NGOs, clinics and rescue teams active in your area.';
  }
  return 'Fury Hopes is here to help! Ask about adoption, reporting or rescue support.';
}

function updateMapMarkers(teams) {
  if (!map) return;
  mapMarkers.forEach(marker => map.removeLayer(marker));
  mapMarkers = teams.map(team => {
    const marker = L.marker([team.lat, team.lng], { icon: L.icon({ iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png', iconSize: [24, 41], iconAnchor: [12, 41] }) });
    marker.addTo(map).bindPopup(`<strong>${team.name}</strong><br>${team.type}<br>${team.status}<br>ETA ${team.eta}`);
    return marker;
  });
}

function locateUser() {
  if (!navigator.geolocation || !map) return;
  navigator.geolocation.getCurrentPosition(
    position => {
      const { latitude, longitude, accuracy } = position.coords;
      if (currentLocationMarker) {
        currentLocationMarker.setLatLng([latitude, longitude]);
      } else {
        currentLocationMarker = L.circleMarker([latitude, longitude], {
          radius: 10,
          fillColor: '#ff7a18',
          color: '#fff',
          weight: 2,
          fillOpacity: 1,
        }).addTo(map).bindPopup('You are here');
      }
      if (currentLocationCircle) {
        currentLocationCircle.setLatLng([latitude, longitude]);
        currentLocationCircle.setRadius(accuracy);
      } else {
        currentLocationCircle = L.circle([latitude, longitude], {
          radius: accuracy,
          color: '#ff7a18',
          opacity: 0.2,
          fillColor: '#ff7a18',
          fillOpacity: 0.08,
        }).addTo(map);
      }
      map.setView([latitude, longitude], 14, { animate: true });
      const statusElement = document.getElementById('track-status');
      if (statusElement) {
        statusElement.textContent = 'Real-time location enabled. Showing your position.';
      }
    },
    () => {
      const statusElement = document.getElementById('track-status');
      if (statusElement) {
        statusElement.textContent = 'Unable to access location. Showing rescue map.';
      }
    },
    { enableHighAccuracy: true, maximumAge: 10000, timeout: 10000 }
  );
}

function initMap() {
  const mapElement = document.getElementById('map');
  if (!mapElement) return;
  map = L.map('map').setView([28.7075, 77.1165], 14);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(map);
  locateUser();
}

async function refreshLiveTrack() {
  try {
    const data = await fetchJSON('/api/track');
    state.liveTrack = data.teams || [];
    if (map) updateMapMarkers(state.liveTrack);
    const statusElement = document.getElementById('track-status');
    if (statusElement) {
      statusElement.textContent = `${state.liveTrack.length} active teams nearby`;
    }
  } catch (error) {
    const statusElement = document.getElementById('track-status');
    if (statusElement) {
      statusElement.textContent = 'Unable to load live tracking.';
    }
  }
}

async function loadData() {
  try {
    const [updatesData, recordsData, supportData, adoptData] = await Promise.all([
      fetchJSON('/api/updates'),
      fetchJSON('/api/records'),
      fetchJSON('/api/support'),
      fetchJSON('/api/adoptions'),
    ]);

    state.updates = updatesData.updates || [];
    state.records = recordsData.records || [];
    state.supportLocations = supportData.locations || [];
    state.adoptionAnimals = adoptData.animals || [];

    renderUpdates();
    renderRecords();
    renderSupport();
    renderAdoption();
  } catch (error) {
    console.error('Unable to load platform data', error);
  }
}

function showPortalActions(role) {
  const actions = document.getElementById('portal-actions-list');
  const message = document.getElementById('login-message');
  actions.innerHTML = '';
  const items = {
    volunteer: ['View rescue team status', 'Update animal recovery record'],
    ngo: ['Accept rescue requests', 'Share shelter availability'],
    clinic: ['Schedule vet consult', 'Update treatment status'],
  }[role] || [];
  items.forEach(text => {
    const button = document.createElement('button');
    button.textContent = text;
    button.addEventListener('click', () => alert(text));
    actions.appendChild(button);
  });
  document.getElementById('portal-card').classList.remove('hidden');
  message.textContent = translations[state.lang].loginSuccess;
  message.classList.remove('hidden');
}

function handleDoctorConsult() {
  const message = translations[state.lang].doctorConsult;
  alert(message);
}

function initEvents() {
  document.getElementById('language-toggle').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'hi' : 'en';
    translate();
  });

  document.querySelectorAll('[data-target]').forEach(button => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('data-target');
      const targetEl = document.getElementById(targetId);
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const doctorButton = document.getElementById('doctor-consult-btn');
  if (doctorButton) {
    doctorButton.addEventListener('click', handleDoctorConsult);
  }

  const reportForm = document.getElementById('report-form');
  if (reportForm) {
    reportForm.addEventListener('submit', async event => {
      event.preventDefault();
      const payload = {
        animalType: document.getElementById('animal-type').value,
        location: document.getElementById('location').value,
        description: document.getElementById('description').value,
        language: state.lang,
        reportedAt: new Date().toISOString(),
      };
      const result = await fetchJSON('/api/reports', { method: 'POST', body: JSON.stringify(payload) });
      const confirmation = document.getElementById('report-confirmation');
      if (confirmation) {
        confirmation.textContent = result.message || translations[state.lang].reportConfirmation;
        confirmation.classList.remove('hidden');
        setTimeout(() => confirmation.classList.add('hidden'), 4000);
      }
      event.target.reset();
    });
  }

  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async event => {
      event.preventDefault();
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      const message = document.getElementById('login-message');
      try {
        const result = await fetchJSON('/api/login', { method: 'POST', body: JSON.stringify({ username, password }) });
        state.user = result;
        showPortalActions(result.role);
        if (message) {
          message.classList.remove('hidden');
          message.style.color = 'var(--success)';
          message.textContent = translations[state.lang].loginSuccess;
        }
      } catch (error) {
        if (message) {
          message.classList.remove('hidden');
          message.style.color = '#ff6b6b';
          message.textContent = translations[state.lang].loginError;
        }
      }
    });
  }

  const loginOpen = document.getElementById('login-open');
  if (loginOpen) {
    loginOpen.addEventListener('click', () => {
      const portalSection = document.getElementById('portal');
      if (portalSection) portalSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  const locateButton = document.getElementById('locate-me');
  if (locateButton) {
    locateButton.addEventListener('click', locateUser);
  }

  const chatToggle = document.getElementById('chat-toggle');
  const chatPanel = document.getElementById('chat-panel');
  const chatClose = document.getElementById('chat-close');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');

  if (chatToggle && chatPanel && chatClose && chatForm && chatInput) {
    chatToggle.addEventListener('click', () => {
      chatPanel.classList.toggle('hidden');
      if (!chatPanel.classList.contains('hidden') && !document.querySelector('.chat-message.bot')) {
        appendChatMessage('bot', 'Hi! I can help with rescue, adoption, support and reports.');
      }
    });

    chatClose.addEventListener('click', () => {
      chatPanel.classList.add('hidden');
    });

    chatForm.addEventListener('submit', event => {
      event.preventDefault();
      const userMessage = chatInput.value.trim();
      if (!userMessage) return;
      appendChatMessage('user', userMessage);
      appendChatMessage('bot', getChatbotResponse(userMessage));
      chatInput.value = '';
    });
  }
}

async function init() {
  translate();
  initMap();
  await loadData();
  await refreshLiveTrack();
  setInterval(refreshLiveTrack, 30000);
  initEvents();
}

init();
