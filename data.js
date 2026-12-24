// Tottington High School MIS — Client-Side Data Store (localStorage)
const STORAGE_KEY = 'ths_arbor_mis_v1';

const DEFAULT_DATA = {
  school: {
    name: 'Tottington High School',
    urn: '146210',
    address: 'Laurel Street, Tottington, Bury, BL8 3LY'
  },
  users: [
    {
      email: 'admin@ths.set.org',
      password: 'AdminPass-2027',
      role: 'SLT',
      firstName: 'Sarah',
      lastName: 'Jenkins',
      jobTitle: 'Assistant Headteacher (DSL)'
    },
    {
      email: 'thssupply01@ths.set.org',
      password: 'THSSupply01-2027',
      role: 'TEACHER',
      firstName: 'David',
      lastName: 'Miller',
      jobTitle: 'Supply Teacher — Science'
    },
    {
      email: 'claire.evans@example.co.uk',
      password: 'ParentPass-2027',
      role: 'PARENT',
      firstName: 'Claire',
      lastName: 'Evans',
      jobTitle: 'Parent / Carer',
      childIds: ['stu-1']
    }
  ],
  attendanceCodes: [
    { code: '/', label: 'Present (AM)', isPresent: true, isAuthorised: true },
    { code: '\\', label: 'Present (PM)', isPresent: true, isAuthorised: true },
    { code: 'L', label: 'Late (before close)', isPresent: true, isAuthorised: true },
    { code: 'I', label: 'Illness', isPresent: false, isAuthorised: true },
    { code: 'M', label: 'Medical / Dental', isPresent: false, isAuthorised: true },
    { code: 'N', label: 'No Reason Yet', isPresent: false, isAuthorised: false },
    { code: 'O', label: 'Unauthorised', isPresent: false, isAuthorised: false }
  ],
  students: [
    {
      id: 'stu-1',
      upn: 'H801200019001',
      firstName: 'Oliver',
      lastName: 'Evans',
      yearGroup: 'Year 9',
      formGroup: '9A',
      house: 'Oak',
      senStatus: null,
      pupilPremium: false,
      medicalNotes: 'Mild asthma — carries blue inhaler',
      emergencyContact: 'Claire Evans (Mother) · 07700 900123',
      mealBalancePence: 1450,
      targetGrade: 'Expected'
    },
    {
      id: 'stu-2',
      upn: 'H801200019002',
      firstName: 'Amelia',
      lastName: 'Patel',
      yearGroup: 'Year 9',
      formGroup: '9A',
      house: 'Oak',
      senStatus: 'K',
      pupilPremium: true,
      medicalNotes: 'None recorded',
      emergencyContact: 'Priya Patel (Mother) · 07700 900456',
      mealBalancePence: 260,
      targetGrade: 'Expected'
    }
  ],
  classes: [
    {
      id: 'cls-1',
      name: '9A/Sc1',
      subject: 'Science',
      room: 'S12',
      period: 1,
      time: '09:00 - 10:00',
      teacherEmail: 'thssupply01@ths.set.org',
      studentIds: ['stu-1', 'stu-2']
    }
  ],
  attendanceRecords: [],
  behaviourLogs: [],
  detentions: [],
  safeguardingNotes: [],
  markbook: [
    {
      id: 'mb-1',
      classId: 'cls-1',
      title: 'Autumn Term Physics Test',
      maxScore: 60,
      scores: {
        'stu-1': { score: 48, status: 'GREATER_DEPTH' },
        'stu-2': { score: 34, status: 'EXPECTED' }
      }
    }
  ],
  announcements: [],
  ledger: [
    {
      id: 'led-1',
      studentId: 'stu-1',
      type: 'CREDIT',
      amountPence: 2000,
      description: 'ParentPay Meal Top-up',
      date: '2026-12-20'
    },
    {
      id: 'led-2',
      studentId: 'stu-1',
      type: 'DEBIT',
      amountPence: -550,
      description: 'Canteen Lunch — Hot Meal Deal',
      date: '2026-12-22'
    }
  ]
};

function loadDB() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
    return structuredClone(DEFAULT_DATA);
  }
  return JSON.parse(raw);
}

function saveDB(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function resetDB() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
  return structuredClone(DEFAULT_DATA);
}

function formatGBP(pence) {
  return '£' + (pence / 100).toFixed(2);
}

function hasPermission(role, allowedRoles) {
  return allowedRoles.includes(role);
}
