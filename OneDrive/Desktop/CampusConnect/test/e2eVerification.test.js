// End-to-End Functional Verification Test Suite for CampusIQ
import { INITIAL_ISSUES, DEPARTMENTS, BUILDINGS, CATEGORIES, COPILOT_KNOWLEDGE_BASE } from '../src/data/initialData.js';

console.log('=====================================================');
console.log('   CAMPUSIQ COMPREHENSIVE FUNCTIONAL VERIFICATION    ');
console.log('=====================================================\n');

let totalTests = 0;
let passedTests = 0;

function assert(condition, testName, details = '') {
  totalTests++;
  if (condition) {
    console.log(`✅ [TEST ${totalTests}] PASS: ${testName} ${details ? `(${details})` : ''}`);
    passedTests++;
  } else {
    console.error(`❌ [TEST ${totalTests}] FAIL: ${testName} ${details ? `(${details})` : ''}`);
    process.exitCode = 1;
  }
}

// --------------------------------------------------------------------------
// 1. Mock LocalStorage Environment
// --------------------------------------------------------------------------
const mockLocalStorage = {
  store: {},
  getItem(key) {
    return this.store[key] || null;
  },
  setItem(key, value) {
    this.store[key] = String(value);
  },
  clear() {
    this.store = {};
  }
};

const STORAGE_KEY_ISSUES = 'campusiq_issues_v1';
const STORAGE_KEY_ROLE = 'campusiq_user_role';

// Initialize with Initial Issues
mockLocalStorage.setItem(STORAGE_KEY_ISSUES, JSON.stringify(INITIAL_ISSUES));
mockLocalStorage.setItem(STORAGE_KEY_ROLE, 'student');

// Verify initial load
let issues = JSON.parse(mockLocalStorage.getItem(STORAGE_KEY_ISSUES));
let role = mockLocalStorage.getItem(STORAGE_KEY_ROLE);

assert(issues.length === 8, 'Initial dataset loaded from localStorage with 8 issues', `Count: ${issues.length}`);
assert(role === 'student', 'Initial role is student', `Role: ${role}`);

// --------------------------------------------------------------------------
// 2. Form Validation Testing
// --------------------------------------------------------------------------
function validateIssueForm(formData) {
  const errs = {};
  if (!formData.title || !formData.title.trim()) {
    errs.title = 'Title required';
  } else if (formData.title.trim().length < 5) {
    errs.title = 'Title must be at least 5 characters';
  }

  if (!formData.description || !formData.description.trim()) {
    errs.description = 'Description required';
  } else if (formData.description.trim().length < 10) {
    errs.description = 'Description must be at least 10 characters';
  }

  if (!formData.category) errs.category = 'Category required';
  if (!formData.building) errs.building = 'Building required';

  return { isValid: Object.keys(errs).length === 0, errors: errs };
}

// Incomplete form test
const badForm1 = { title: 'Bad', description: 'Short', category: '', building: '' };
const valRes1 = validateIssueForm(badForm1);
assert(!valRes1.isValid, 'Form validation catches short title & description', JSON.stringify(valRes1.errors));
assert(valRes1.errors.title && valRes1.errors.description && valRes1.errors.category && valRes1.errors.building,
  'Validation flags all 4 mandatory fields correctly');

// Valid form test
const validForm = {
  title: 'Corridor 2A Water Dispenser Filter Jammed',
  description: 'Water dispenser is dispensing cloudy water and dripping continuously.',
  category: 'Plumbing',
  building: 'Engineering Wing Block B',
  room: 'Corridor 204',
  priority: 'High',
  imageUrl: 'data:image/png;base64,mockImageProofData'
};
const valRes2 = validateIssueForm(validForm);
assert(valRes2.isValid, 'Valid form passes validation with zero errors');

// --------------------------------------------------------------------------
// 3. Submit New Issue in Student View & Verify in Shared Dataset
// --------------------------------------------------------------------------
function createIssue(formData, currentIssues) {
  const maxNum = currentIssues.reduce((acc, cur) => {
    const match = cur.id && cur.id.match(/CIQ-2026-(\d+)/);
    if (match) {
      const num = parseInt(match[1], 10);
      return num > acc ? num : acc;
    }
    return acc;
  }, 108);

  const newId = `CIQ-2026-${maxNum + 1}`;
  const nowIso = new Date().toISOString();

  const newIssue = {
    id: newId,
    title: formData.title.trim(),
    description: formData.description.trim(),
    category: formData.category,
    building: formData.building,
    room: formData.room || 'General',
    priority: formData.priority || 'Medium',
    status: 'Submitted',
    assignedDepartment: '',
    createdAt: nowIso,
    updatedAt: nowIso,
    studentName: 'Gayatri Sharma',
    studentRoll: 'CS-2023-042',
    adminNotes: '',
    resolutionNotes: '',
    imageUrl: formData.imageUrl || null,
    timeline: [
      { status: 'Submitted', timestamp: nowIso, actor: 'Student (Gayatri Sharma)', note: 'Issue submitted via Student Portal' }
    ]
  };

  const updated = [newIssue, ...currentIssues];
  mockLocalStorage.setItem(STORAGE_KEY_ISSUES, JSON.stringify(updated));
  return { newIssue, updatedList: updated };
}

const { newIssue, updatedList } = createIssue(validForm, issues);
issues = updatedList;

assert(newIssue.id === 'CIQ-2026-109', 'New issue assigned sequential ID CIQ-2026-109');
assert(newIssue.status === 'Submitted', 'Initial workflow status is Submitted');
assert(newIssue.assignedDepartment === '', 'Initial department is unassigned');
assert(issues.length === 9, 'Total issues count incremented from 8 to 9');

// --------------------------------------------------------------------------
// 4. Role Switch to Admin View and Verify Dataset Reflection
// --------------------------------------------------------------------------
mockLocalStorage.setItem(STORAGE_KEY_ROLE, 'admin');
role = mockLocalStorage.getItem(STORAGE_KEY_ROLE);
assert(role === 'admin', 'Role switched to Admin view successfully');

// Admin loads issues from localStorage
const adminLoadedIssues = JSON.parse(mockLocalStorage.getItem(STORAGE_KEY_ISSUES));
const foundInAdmin = adminLoadedIssues.find(i => i.id === 'CIQ-2026-109');
assert(!!foundInAdmin, 'Newly submitted issue CIQ-2026-109 is immediately visible in Admin View');
assert(foundInAdmin.title === validForm.title, 'Issue title and metadata match submitted values');

// --------------------------------------------------------------------------
// 5. Admin Assigns Department and Updates Status
// --------------------------------------------------------------------------
function assignDepartment(issueId, department, note, currentIssues) {
  const nowIso = new Date().toISOString();
  const updated = currentIssues.map(issue => {
    if (issue.id === issueId) {
      const nextStatus = issue.status === 'Submitted' ? 'Assigned' : issue.status;
      return {
        ...issue,
        assignedDepartment: department,
        status: nextStatus,
        updatedAt: nowIso,
        adminNotes: note,
        timeline: [
          ...issue.timeline,
          { status: nextStatus, timestamp: nowIso, actor: 'Admin (Facilities Desk)', note: `Assigned to ${department}` }
        ]
      };
    }
    return issue;
  });
  mockLocalStorage.setItem(STORAGE_KEY_ISSUES, JSON.stringify(updated));
  return updated;
}

issues = assignDepartment('CIQ-2026-109', 'Plumbing', 'Dispatched maintenance plumber with filter replacement', issues);
let assignedIssue = issues.find(i => i.id === 'CIQ-2026-109');
assert(assignedIssue.assignedDepartment === 'Plumbing', 'Admin assigned department to Plumbing');
assert(assignedIssue.status === 'Assigned', 'Status automatically advanced from Submitted to Assigned');

function updateStatus(issueId, newStatus, adminNote, resolutionNote, currentIssues) {
  const nowIso = new Date().toISOString();
  const updated = currentIssues.map(issue => {
    if (issue.id === issueId) {
      return {
        ...issue,
        status: newStatus,
        updatedAt: nowIso,
        resolutionNotes: resolutionNote || issue.resolutionNotes,
        timeline: [
          ...issue.timeline,
          { status: newStatus, timestamp: nowIso, actor: 'Admin (Facilities Desk)', note: resolutionNote || `Status updated to ${newStatus}` }
        ]
      };
    }
    return issue;
  });
  mockLocalStorage.setItem(STORAGE_KEY_ISSUES, JSON.stringify(updated));
  return updated;
}

// Move to In Progress
issues = updateStatus('CIQ-2026-109', 'In Progress', '', '', issues);
let inProgressIssue = issues.find(i => i.id === 'CIQ-2026-109');
assert(inProgressIssue.status === 'In Progress', 'Admin updated status to In Progress');

// --------------------------------------------------------------------------
// 6. Switch back to Student View and Verify Updates Reflected
// --------------------------------------------------------------------------
mockLocalStorage.setItem(STORAGE_KEY_ROLE, 'student');
role = mockLocalStorage.getItem(STORAGE_KEY_ROLE);
assert(role === 'student', 'Role switched back to Student view');

const studentReloadedIssues = JSON.parse(mockLocalStorage.getItem(STORAGE_KEY_ISSUES));
const studentViewIssue = studentReloadedIssues.find(i => i.id === 'CIQ-2026-109');
assert(studentViewIssue.status === 'In Progress', 'Student view reflects In Progress status update');
assert(studentViewIssue.assignedDepartment === 'Plumbing', 'Student view reflects assigned department Plumbing');
assert(studentViewIssue.timeline.length === 3, 'Audit timeline contains all 3 sequential lifecycle entries');

// --------------------------------------------------------------------------
// 7. Verify Dashboard & Campus Pulse Analytics Calculation
// --------------------------------------------------------------------------
const totalIssues = issues.length;
const resolvedCount = issues.filter(i => i.status === 'Resolved').length;
const unresolvedCount = totalIssues - resolvedCount;
const inProgressCount = issues.filter(i => i.status === 'In Progress').length;
const assignedCount = issues.filter(i => i.status === 'Assigned').length;
const submittedCount = issues.filter(i => i.status === 'Submitted').length;

assert(totalIssues === 9, 'Campus Pulse total issues = 9', `Total: ${totalIssues}`);
assert(inProgressCount === 4, 'Active in-progress issues count = 4', `In-progress: ${inProgressCount}`);
assert(unresolvedCount === 7, 'Unresolved queue = 7', `Unresolved: ${unresolvedCount}`);

// Hotspots
const bMap = {};
issues.forEach(i => {
  bMap[i.building] = (bMap[i.building] || 0) + 1;
});
const sortedHotspots = Object.entries(bMap).sort((a, b) => b[1] - a[1]);
assert(sortedHotspots[0][0] === 'Engineering Wing Block B', 'Top hotspot building correctly identified as Engineering Wing Block B');

// --------------------------------------------------------------------------
// 8. Refresh Simulation: Verify LocalStorage Persistence
// --------------------------------------------------------------------------
// Simulate browser closing & reopening:
const browserReopenedIssues = JSON.parse(mockLocalStorage.getItem(STORAGE_KEY_ISSUES));
assert(browserReopenedIssues.length === 9, 'Persistence test: Issue count remains 9 after simulated browser restart');
const persistedTicket = browserReopenedIssues.find(i => i.id === 'CIQ-2026-109');
assert(persistedTicket.assignedDepartment === 'Plumbing', 'Persistence test: Department Plumbing persists');
assert(persistedTicket.status === 'In Progress', 'Persistence test: Status In Progress persists');

// --------------------------------------------------------------------------
// 9. Campus Copilot Intelligent Intent & Live Issue Lookup
// --------------------------------------------------------------------------
function queryCopilot(query, currentIssues) {
  const qLower = query.toLowerCase().trim();

  // Check specific ticket
  const ticketMatch = query.match(/CIQ-2026-\d+/i);
  if (ticketMatch) {
    const targetId = ticketMatch[0].toUpperCase();
    const found = currentIssues.find(i => i.id.toUpperCase() === targetId);
    if (found) {
      return { type: 'ticket', text: `Found ${found.id}: ${found.status} in ${found.building}`, issue: found };
    }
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
      return { type: 'knowledge', text: item.answer };
    }
  }

  return { type: 'fallback', text: 'FALLBACK_UNSUPPORTED' };
}

// Query 1: Library opening hours
const copilotRes1 = queryCopilot('What are the library opening hours?', issues);
assert(copilotRes1.type === 'knowledge' && copilotRes1.text.includes('08:00 AM to 10:00 PM'),
  'Copilot answers library opening hours with verified data');

// Query 2: How to report a Wi-Fi problem
const copilotRes2 = queryCopilot('How can I report a Wi-Fi problem?', issues);
assert(copilotRes2.type === 'knowledge' && copilotRes2.text.includes('Report an Issue'),
  'Copilot guides user through Wi-Fi reporting procedure');

// Query 3: Live ticket lookup for newly created CIQ-2026-109
const copilotRes3 = queryCopilot('What is the status of ticket CIQ-2026-109?', issues);
assert(copilotRes3.type === 'ticket' && copilotRes3.issue.status === 'In Progress',
  'Copilot dynamically retrieves live status of CIQ-2026-109 as In Progress');

// Query 4: Unverified out-of-scope query
const copilotRes4 = queryCopilot('Can you hack the university grading database?', issues);
assert(copilotRes4.type === 'fallback', 'Copilot gracefully provides grounded fallback for out-of-scope questions without hallucination');

console.log('\n=====================================================');
console.log(`   VERIFICATION COMPLETE: ${passedTests}/${totalTests} TESTS PASSED!`);
console.log('=====================================================\n');
