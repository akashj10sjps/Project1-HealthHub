export const ROLES = [
  { id: 'patient', label: 'Patient' },
  { id: 'doctor', label: 'Doctor' },
  { id: 'pharmacist', label: 'Pharmacist' },
  { id: 'receptionist', label: 'Receptionist' },
  { id: 'admin', label: 'Clinic Admin' },
];

export const MOCK_USER = {
  patient: { name: 'Sarah Jenkins', id: 'PT-8492', dob: '1988-04-12', bloodGroup: 'O+', clinic: 'HealthHub Central' },
  doctor: { name: 'Dr. Marcus Chen', id: 'DR-102', specialty: 'Cardiology', clinic: 'HealthHub Central' },
  pharmacist: { name: 'Elena Rostova', id: 'PH-405', clinic: 'HealthHub Central' },
  receptionist: { name: 'David Kim', id: 'RC-201', clinic: 'HealthHub Central' },
  admin: { name: 'Sarah O\'Connor', id: 'AD-001', clinic: 'HealthHub Central' }
};

export const MOCK_APPOINTMENTS = [
  { id: 'APT-1001', patientName: 'Sarah Jenkins', patientId: 'PT-8492', doctorName: 'Dr. Marcus Chen', specialty: 'Cardiology', date: '2026-04-08T10:00:00Z', status: 'Confirmed', fee: 150, token: 24 },
  { id: 'APT-1002', patientName: 'Michael Chang', patientId: 'PT-8493', doctorName: 'Dr. Marcus Chen', specialty: 'Cardiology', date: '2026-04-08T10:30:00Z', status: 'Pending', fee: 150, token: 25 },
  { id: 'APT-1003', patientName: 'Emma Watson', patientId: 'PT-8494', doctorName: 'Dr. Sarah Smith', specialty: 'General Practice', date: '2026-04-07T09:00:00Z', status: 'Completed', fee: 100, token: 12 },
  { id: 'APT-1004', patientName: 'John Doe', patientId: 'PT-8495', doctorName: 'Dr. Marcus Chen', specialty: 'Cardiology', date: '2026-04-07T14:00:00Z', status: 'No-Show', fee: 150, token: 45 },
];

export const MOCK_PRESCRIPTIONS = [
  { id: 'RX-5001', patientName: 'Sarah Jenkins', patientId: 'PT-8492', doctorName: 'Dr. Marcus Chen', date: '2026-04-01T10:00:00Z', status: 'Pending', medications: [{ name: 'Lisinopril', dosage: '10mg', frequency: '1x daily', duration: '30 days' }] },
  { id: 'RX-5002', patientName: 'Michael Chang', patientId: 'PT-8493', doctorName: 'Dr. Marcus Chen', date: '2026-04-02T11:00:00Z', status: 'Dispensed', medications: [{ name: 'Atorvastatin', dosage: '20mg', frequency: '1x daily', duration: '60 days' }] },
];

export const MOCK_AUDIT_LOGS = [
  { id: 'LOG-1', timestamp: '2026-04-07T08:30:00Z', user: 'Dr. Marcus Chen', action: 'READ', patientId: 'PT-8492', purpose: 'Consultation' },
  { id: 'LOG-2', timestamp: '2026-04-07T08:45:00Z', user: 'Elena Rostova', action: 'DISPENSE', patientId: 'PT-8493', purpose: 'Prescription Fulfillment' },
  { id: 'LOG-3', timestamp: '2026-04-07T09:00:00Z', user: 'Sarah Jenkins', action: 'CONSENT_REVOKED', patientId: 'PT-8492', purpose: 'Privacy Update' },
];

export const MOCK_STAFF = [
  { id: 'STF-1', name: 'Dr. Marcus Chen', role: 'Doctor', status: 'Active' },
  { id: 'STF-2', name: 'Elena Rostova', role: 'Pharmacist', status: 'Active' },
  { id: 'STF-3', name: 'David Kim', role: 'Receptionist', status: 'Active' },
  { id: 'STF-4', name: 'Dr. Sarah Smith', role: 'Doctor', status: 'Inactive' },
];
