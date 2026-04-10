const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const liveTrack = [
  { id: 1, name: 'Rescue Team Alpha', type: 'Clinic', lat: 28.7070, lng: 77.1165, status: 'En route', eta: '8 min' },
  { id: 2, name: 'NGO Rapid Response', type: 'NGO', lat: 28.7082, lng: 77.1188, status: 'On site', eta: '2 min' },
  { id: 3, name: 'City Vet Ambulance', type: 'Hospital', lat: 28.7055, lng: 77.1139, status: 'Available', eta: '12 min' },
];

const supportLocations = [
  { id: 101, name: 'Hope Animal Clinic', type: 'Clinic', distance: '1.2 km', address: 'Sector 22A', phone: '+91 98765 43210' },
  { id: 102, name: 'Compassion NGO', type: 'NGO', distance: '2.4 km', address: 'Market Road', phone: '+91 91234 56789' },
  { id: 103, name: 'City Veterinary Hospital', type: 'Hospital', distance: '3.1 km', address: 'Ring Road', phone: '+91 99887 77665' },
];

const adoptionAnimals = [
  { id: 'A1', name: 'Maya', type: 'Dog', age: '2 years', note: 'Friendly and playful.', status: 'Available' },
  { id: 'A2', name: 'Kittu', type: 'Cat', age: '1 year', note: 'Loves cuddles.', status: 'Available' },
  { id: 'A3', name: 'Chirpy', type: 'Parrot', age: '6 months', note: 'Very talkative.', status: 'Available' },
];

const updates = [
  'Rescue team reached a wounded stray dog in Sector 12.',
  'Donation drive started for the local animal shelter.',
  'Missing parrot located and safely returned home.',
];

const pastRecords = [
  '12 successful rescues this month.',
  '10 adoption matches completed.',
  '3 urgent hospital transfers arranged.',
];

const users = [
  { username: 'helper', password: 'hope123', role: 'volunteer' },
  { username: 'ngo', password: 'furyngo', role: 'ngo' },
  { username: 'clinic', password: 'furyclinic', role: 'clinic' },
];

app.get('/api/track', (req, res) => {
  return res.json({ teams: liveTrack });
});

app.get('/api/support', (req, res) => {
  return res.json({ locations: supportLocations });
});

app.get('/api/adoptions', (req, res) => {
  return res.json({ animals: adoptionAnimals });
});

app.get('/api/updates', (req, res) => {
  return res.json({ updates });
});

app.get('/api/records', (req, res) => {
  return res.json({ records: pastRecords });
});

app.post('/api/reports', (req, res) => {
  const report = req.body;
  if (!report.animalType || !report.location) {
    return res.status(400).json({ error: 'animalType and location are required' });
  }
  console.log('New report received:', report);
  return res.status(201).json({ message: 'Report received successfully', reportId: Date.now() });
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  return res.json({ username: user.username, role: user.role, token: 'mock-token-' + user.username });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Fury Hopes server running on http://localhost:${PORT}`);
});
