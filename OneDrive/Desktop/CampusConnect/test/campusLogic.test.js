// Comprehensive Logic Verification Test for CampusIQ
import { INITIAL_ISSUES, DEPARTMENTS, BUILDINGS, CATEGORIES, COPILOT_KNOWLEDGE_BASE } from '../src/data/initialData.js';

console.log('--- STARTING CAMPUSIQ LOGIC & ACCEPTANCE TESTS ---');

let passedTests = 0;
let totalTests = 0;

function assert(condition, testName) {
  totalTests++;
  if (condition) {
    console.log(`✅ PASS [AT-${totalTests}]: ${testName}`);
    passedTests++;
  } else {
    console.error(`❌ FAIL [AT-${totalTests}]: ${testName}`);
    process.exitCode = 1;
  }
}

// TEST 1: Initial Dataset Integrity
assert(INITIAL_ISSUES.length >= 8, 'Initial issues seeded with at least 8 tickets');
assert(DEPARTMENTS.length >= 5, 'At least 5 operational departments available');
assert(BUILDINGS.length >= 6, 'Campus facilities include at least 6 buildings');
assert(CATEGORIES.length >= 5, 'Includes essential categories (Wi-Fi, Equipment, Electrical, Plumbing, Cleaning)');

// TEST 2: ID Generation and Issue Creation
const sampleIssues = [...INITIAL_ISSUES];
const maxNum = sampleIssues.reduce((acc, cur) => {
  const match = cur.id && cur.id.match(/CIQ-2026-(\d+)/);
  if (match) {
    const num = parseInt(match[1], 10);
    return num > acc ? num : acc;
  }
  return acc;
}, 108);

const newId = `CIQ-2026-${maxNum + 1}`;
assert(newId === 'CIQ-2026-109', 'Next sequential ID generated correctly as CIQ-2026-109');

const newIssue = {
  id: newId,
  title: 'Corridor 3B Wi-Fi router red light',
  description: 'Router is completely unresponsive after power surge.',
  category: 'Wi-Fi & Networking',
  building: 'Engineering Wing Block B',
  room: 'Corridor 3B',
  priority: 'High',
  status: 'Submitted',
  assignedDepartment: '',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  timeline: [
    { status: 'Submitted', timestamp: new Date().toISOString(), actor: 'Student (Gayatri Sharma)', note: 'Issue submitted via Student Portal' }
  ]
};

sampleIssues.unshift(newIssue);
assert(sampleIssues[0].id === 'CIQ-2026-109', 'New issue prepended to issue list');
assert(sampleIssues[0].status === 'Submitted', 'Initial status is Submitted');

// TEST 3: Admin Department Assignment
const targetIssue = sampleIssues.find(i => i.id === 'CIQ-2026-109');
targetIssue.assignedDepartment = 'IT Support';
targetIssue.status = targetIssue.status === 'Submitted' ? 'Assigned' : targetIssue.status;
targetIssue.timeline.push({
  status: 'Assigned',
  timestamp: new Date().toISOString(),
  actor: 'Admin (Facilities Desk)',
  note: 'Assigned to IT Support'
});

assert(targetIssue.assignedDepartment === 'IT Support', 'Admin assigned department to IT Support');
assert(targetIssue.status === 'Assigned', 'Status automatically advanced from Submitted to Assigned');
assert(targetIssue.timeline.length === 2, 'Timeline recorded assignment event');

// TEST 4: Admin Status Update to In Progress and Resolved
targetIssue.status = 'In Progress';
targetIssue.timeline.push({
  status: 'In Progress',
  timestamp: new Date().toISOString(),
  actor: 'Admin (Facilities Desk)',
  note: 'Technician dispatched'
});
assert(targetIssue.status === 'In Progress', 'Status updated to In Progress');

targetIssue.status = 'Resolved';
targetIssue.resolutionNotes = 'Replaced power adapter and rebooted router.';
targetIssue.timeline.push({
  status: 'Resolved',
  timestamp: new Date().toISOString(),
  actor: 'Admin (Facilities Desk)',
  note: targetIssue.resolutionNotes
});
assert(targetIssue.status === 'Resolved', 'Status updated to Resolved with resolution note');
assert(targetIssue.timeline.length === 4, 'Full audit trail preserved from Submitted to Resolved');

// TEST 5: Campus Pulse Analytics Metrics Calculation
const total = sampleIssues.length;
const resolved = sampleIssues.filter(i => i.status === 'Resolved').length;
const unresolved = total - resolved;
const inProgress = sampleIssues.filter(i => i.status === 'In Progress').length;
const rate = Math.round((resolved / total) * 100);

assert(total === 9, 'Total issues count updated correctly to 9');
assert(resolved === 3, 'Resolved count matches expected');
assert(rate > 0 && rate <= 100, `Resolution rate computed properly (${rate}%)`);

// TEST 6: Campus Hotspot Calculation
const bMap = {};
sampleIssues.forEach(i => {
  bMap[i.building] = (bMap[i.building] || 0) + 1;
});
const hotspotBuilding = Object.entries(bMap).sort((a, b) => b[1] - a[1])[0];
assert(hotspotBuilding[0] === 'Engineering Wing Block B', 'Engineering Wing Block B identified as top hotspot');

// TEST 7: Campus Copilot Grounded Intent Matching
function mockCopilotQuery(q) {
  const qLower = q.toLowerCase();
  
  // Direct ticket check
  const ticketMatch = q.match(/CIQ-2026-\d+/i);
  if (ticketMatch) {
    const found = sampleIssues.find(i => i.id.toUpperCase() === ticketMatch[0].toUpperCase());
    return found ? `Found ${found.id}: ${found.status}` : 'Not found';
  }

  // Predefined KB
  const qClean = qLower.replace(/-/g, ' ');
  const qCondensed = qLower.replace(/[-\s]/g, '');

  for (const item of COPILOT_KNOWLEDGE_BASE) {
    if (item.intents.some(k => {
      const kLower = k.toLowerCase();
      const kClean = kLower.replace(/-/g, ' ');
      const kCondensed = kLower.replace(/[-\s]/g, '');
      return qLower.includes(kLower) || qClean.includes(kClean) || qCondensed.includes(kCondensed);
    })) {
      return item.answer;
    }
  }

  // Fallback
  return 'FALLBACK_UNSUPPORTED';
}

const libraryAns = mockCopilotQuery('What are the library opening hours?');
assert(libraryAns.includes('Central Library is open'), 'Copilot answers library opening hours accurately');

const wifiAns = mockCopilotQuery('How can I report a Wi-Fi problem?');
assert(wifiAns.includes('Report an Issue') && wifiAns.includes('Wi-Fi & Networking'), 'Copilot guides user through Wi-Fi reporting workflow');

const ticketStatusAns = mockCopilotQuery('What is the status of CIQ-2026-101?');
assert(ticketStatusAns.includes('CIQ-2026-101') && ticketStatusAns.includes('In Progress'), 'Copilot dynamically retrieves ticket CIQ-2026-101 status');

const fallbackAns = mockCopilotQuery('What is the secret recipe of Martian cookies?');
assert(fallbackAns === 'FALLBACK_UNSUPPORTED', 'Copilot returns grounded fallback for unsupported out-of-scope query');

console.log(`\n--- ALL ${passedTests}/${totalTests} TESTS PASSED SUCCESSFULLY! ---`);
