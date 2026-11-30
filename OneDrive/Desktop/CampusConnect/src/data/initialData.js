// CampusIQ Initial Fictional Demo Dataset

export const DEPARTMENTS = [
  'IT Support',
  'Electrical Maintenance',
  'Plumbing',
  'Housekeeping',
  'General Administration',
  'Security & Safety'
];

export const CATEGORIES = [
  { id: 'wifi', name: 'Wi-Fi & Networking', icon: 'Wifi', color: 'blue' },
  { id: 'equipment', name: 'Classroom Equipment', icon: 'Monitor', color: 'indigo' },
  { id: 'electrical', name: 'Electrical Problems', icon: 'Zap', color: 'amber' },
  { id: 'plumbing', name: 'Plumbing', icon: 'Droplets', color: 'cyan' },
  { id: 'cleaning', name: 'Cleaning & Maintenance', icon: 'Sparkles', color: 'emerald' },
  { id: 'other', name: 'Other Facilities', icon: 'AlertCircle', color: 'purple' }
];

export const BUILDINGS = [
  { id: 'block-a', name: 'Science Complex Block A', code: 'SCA', floors: 4, zone: 'North Campus' },
  { id: 'block-b', name: 'Engineering Wing Block B', code: 'ENB', floors: 5, zone: 'West Campus' },
  { id: 'block-c', name: 'Humanities & Arts Block C', code: 'HAC', floors: 3, zone: 'East Campus' },
  { id: 'library', name: 'Central Library', code: 'LIB', floors: 3, zone: 'Central' },
  { id: 'student-center', name: 'Student Activity Center', code: 'SAC', floors: 2, zone: 'South Campus' },
  { id: 'hostel-1', name: 'Hostel Block 1 (Boys)', code: 'HB1', floors: 6, zone: 'Residential' },
  { id: 'hostel-2', name: 'Hostel Block 2 (Girls)', code: 'HB2', floors: 6, zone: 'Residential' },
  { id: 'admin-block', name: 'Main Administrative Block', code: 'ADM', floors: 3, zone: 'Central' }
];

export const INITIAL_ISSUES = [
  {
    id: 'CIQ-2026-101',
    title: 'Wi-Fi Signal Drops in Engineering Lab 3',
    description: 'The primary access point in Computer Lab 3 frequent disconnects every 10-15 minutes during practical sessions, affecting 45 workstations.',
    category: 'Wi-Fi & Networking',
    building: 'Engineering Wing Block B',
    room: 'Lab 304',
    priority: 'High',
    status: 'In Progress',
    assignedDepartment: 'IT Support',
    createdAt: '2026-10-09T09:30:00Z',
    updatedAt: '2026-10-09T14:15:00Z',
    studentName: 'Gayatri Sharma',
    studentRoll: 'CS-2023-042',
    adminNotes: 'Network technician dispatched with replacement Cisco Access Point. Firmware diagnostic ongoing.',
    resolutionNotes: '',
    imageUrl: null,
    timeline: [
      { status: 'Submitted', timestamp: '2026-10-09T09:30:00Z', actor: 'Student (Gayatri S.)', note: 'Issue submitted via Student Portal' },
      { status: 'Assigned', timestamp: '2026-10-09T11:00:00Z', actor: 'Admin (Facilities Desk)', note: 'Routed to IT Support department' },
      { status: 'In Progress', timestamp: '2026-10-09T14:15:00Z', actor: 'IT Support', note: 'Hardware technician assigned, replacement AP brought on site' }
    ]
  },
  {
    id: 'CIQ-2026-102',
    title: 'Ceiling Projector HDMI Flickering',
    description: 'Overhead ceiling projector in Lecture Hall 2 flickers green intermittently when connected via laptop HDMI port.',
    category: 'Classroom Equipment',
    building: 'Science Complex Block A',
    room: 'LH-2',
    priority: 'Medium',
    status: 'Assigned',
    assignedDepartment: 'IT Support',
    createdAt: '2026-10-09T11:45:00Z',
    updatedAt: '2026-10-09T15:20:00Z',
    studentName: 'Rohan Verma',
    studentRoll: 'EE-2023-118',
    adminNotes: 'Assigned to AV Equipment sub-team. Testing HDMI cable and port splitter.',
    resolutionNotes: '',
    imageUrl: null,
    timeline: [
      { status: 'Submitted', timestamp: '2026-10-09T11:45:00Z', actor: 'Student (Rohan V.)', note: 'Issue submitted' },
      { status: 'Assigned', timestamp: '2026-10-09T15:20:00Z', actor: 'Admin (Facilities Desk)', note: 'Assigned to IT Support (AV division)' }
    ]
  },
  {
    id: 'CIQ-2026-103',
    title: 'Water Cooler Leakage on 2nd Floor',
    description: 'Drinking water dispenser near Room 204 has a slow continuous leak causing water accumulation on the corridor tiles.',
    category: 'Plumbing',
    building: 'Engineering Wing Block B',
    room: 'Corridor 204',
    priority: 'High',
    status: 'Submitted',
    assignedDepartment: '',
    createdAt: '2026-10-10T08:15:00Z',
    updatedAt: '2026-10-10T08:15:00Z',
    studentName: 'Gayatri Sharma',
    studentRoll: 'CS-2023-042',
    adminNotes: '',
    resolutionNotes: '',
    imageUrl: null,
    timeline: [
      { status: 'Submitted', timestamp: '2026-10-10T08:15:00Z', actor: 'Student (Gayatri S.)', note: 'Issue submitted awaiting admin triage' }
    ]
  },
  {
    id: 'CIQ-2026-104',
    title: 'Library 3rd Floor AC Not Cooling',
    description: 'The reading zone air conditioner unit 3 is blowing warm ambient air. Room temperature is uncomfortably high for study.',
    category: 'Electrical Problems',
    building: 'Central Library',
    room: 'Quiet Study Zone 3B',
    priority: 'Medium',
    status: 'In Progress',
    assignedDepartment: 'Electrical Maintenance',
    createdAt: '2026-10-08T14:10:00Z',
    updatedAt: '2026-10-09T10:30:00Z',
    studentName: 'Aditya Mehta',
    studentRoll: 'ME-2022-094',
    adminNotes: 'Compressor coolant recharge scheduled with external vendor.',
    resolutionNotes: '',
    imageUrl: null,
    timeline: [
      { status: 'Submitted', timestamp: '2026-10-08T14:10:00Z', actor: 'Student (Aditya M.)', note: 'Submitted' },
      { status: 'Assigned', timestamp: '2026-10-08T16:00:00Z', actor: 'Admin', note: 'Assigned to Electrical Maintenance' },
      { status: 'In Progress', timestamp: '2026-10-09T10:30:00Z', actor: 'Electrical Team', note: 'Technician inspected unit; compressor part being serviced' }
    ]
  },
  {
    id: 'CIQ-2026-105',
    title: 'Broken Desk Leg in Tutorial Room 108',
    description: 'Second row wooden bench has a cracked leg joint and wobbles unsafely.',
    category: 'Cleaning & Maintenance',
    building: 'Humanities & Arts Block C',
    room: 'Room 108',
    priority: 'Low',
    status: 'Resolved',
    assignedDepartment: 'Housekeeping',
    createdAt: '2026-10-07T10:00:00Z',
    updatedAt: '2026-10-08T16:45:00Z',
    studentName: 'Sneha Rao',
    studentRoll: 'BA-2024-015',
    adminNotes: 'Carpentry repair completed.',
    resolutionNotes: 'Carpentry staff reinforced leg joint and re-screwed base. Desk safe for student use.',
    imageUrl: null,
    timeline: [
      { status: 'Submitted', timestamp: '2026-10-07T10:00:00Z', actor: 'Student (Sneha R.)', note: 'Reported' },
      { status: 'Assigned', timestamp: '2026-10-07T12:00:00Z', actor: 'Admin', note: 'Assigned to Housekeeping / Carpentry' },
      { status: 'In Progress', timestamp: '2026-10-08T09:30:00Z', actor: 'Housekeeping', note: 'Repair work under way' },
      { status: 'Resolved', timestamp: '2026-10-08T16:45:00Z', actor: 'Housekeeping', note: 'Completed and verified by floor supervisor' }
    ]
  },
  {
    id: 'CIQ-2026-106',
    title: 'Outdoor Pathway Streetlight Blinking',
    description: 'Post lamp near Student Activity Center walkway flashes rapidly when turned on in the evening.',
    category: 'Electrical Problems',
    building: 'Student Activity Center',
    room: 'North Walkway Lamp #7',
    priority: 'Low',
    status: 'Resolved',
    assignedDepartment: 'Electrical Maintenance',
    createdAt: '2026-10-06T19:00:00Z',
    updatedAt: '2026-10-07T14:30:00Z',
    studentName: 'Kunal Sen',
    studentRoll: 'CS-2023-088',
    adminNotes: 'Replaced faulty LED starter driver.',
    resolutionNotes: 'Driver replaced with Philips 40W outdoor LED unit. Tested and operational.',
    imageUrl: null,
    timeline: [
      { status: 'Submitted', timestamp: '2026-10-06T19:00:00Z', actor: 'Student (Kunal S.)', note: 'Reported' },
      { status: 'Assigned', timestamp: '2026-10-07T08:30:00Z', actor: 'Admin', note: 'Assigned to Electrical' },
      { status: 'In Progress', timestamp: '2026-10-07T11:00:00Z', actor: 'Electrical', note: 'Stock driver fetched' },
      { status: 'Resolved', timestamp: '2026-10-07T14:30:00Z', actor: 'Electrical', note: 'Replaced and verified' }
    ]
  },
  {
    id: 'CIQ-2026-107',
    title: 'Restroom Flush Valve Malfunction',
    description: 'Main washroom on 1st floor has a continuously running flush valve in stall 2.',
    category: 'Plumbing',
    building: 'Science Complex Block A',
    room: 'Washroom 1F-East',
    priority: 'Medium',
    status: 'In Progress',
    assignedDepartment: 'Plumbing',
    createdAt: '2026-10-09T16:20:00Z',
    updatedAt: '2026-10-10T09:10:00Z',
    studentName: 'Gayatri Sharma',
    studentRoll: 'CS-2023-042',
    adminNotes: 'Plumbing contractor on campus.',
    resolutionNotes: '',
    imageUrl: null,
    timeline: [
      { status: 'Submitted', timestamp: '2026-10-09T16:20:00Z', actor: 'Student (Gayatri S.)', note: 'Reported' },
      { status: 'Assigned', timestamp: '2026-10-09T17:30:00Z', actor: 'Admin', note: 'Assigned to Plumbing' },
      { status: 'In Progress', timestamp: '2026-10-10T09:10:00Z', actor: 'Plumbing', note: 'Washer valve replacement in progress' }
    ]
  },
  {
    id: 'CIQ-2026-108',
    title: 'Emergency Exit Door Alarm Sensor Beeping',
    description: 'Door sensor on Staircase C sounds a high-pitch warning beep intermittently even when door is fully latched.',
    category: 'Other Facilities',
    building: 'Engineering Wing Block B',
    room: 'Staircase C Fire Door',
    priority: 'High',
    status: 'Submitted',
    assignedDepartment: '',
    createdAt: '2026-10-10T07:40:00Z',
    updatedAt: '2026-10-10T07:40:00Z',
    studentName: 'Vikram Joshi',
    studentRoll: 'CS-2022-019',
    adminNotes: '',
    resolutionNotes: '',
    imageUrl: null,
    timeline: [
      { status: 'Submitted', timestamp: '2026-10-10T07:40:00Z', actor: 'Student (Vikram J.)', note: 'Submitted via portal' }
    ]
  }
];

export const STUDENT_PROFILE = {
  name: 'Gayatri Sharma',
  rollNo: 'CS-2023-042',
  program: 'B.Tech Computer Science & Engineering',
  semester: 'Semester 5 (Year 3)',
  email: 'gayatri.sharma@campus.edu',
  avatar: 'GS',
  advisor: 'Dr. Ramesh Nair',
  overallAttendance: 88.4,
  cgpa: 8.92
};

export const TODAY_CLASSES = [
  {
    id: 'c1',
    code: 'CS-301',
    title: 'Database Management Systems',
    time: '09:00 AM - 10:15 AM',
    room: 'Room 204 (Block B)',
    instructor: 'Dr. Anita Desai',
    status: 'Completed',
    attendance: 'Present',
    type: 'Lecture'
  },
  {
    id: 'c2',
    code: 'CS-304',
    title: 'Computer Networks & Protocols',
    time: '10:30 AM - 11:45 AM',
    room: 'Lecture Hall 2 (Block A)',
    instructor: 'Prof. Sandeep Roy',
    status: 'In Session',
    attendance: 'Pending',
    type: 'Lecture'
  },
  {
    id: 'c3',
    code: 'CS-308',
    title: 'Software Engineering Lab',
    time: '01:30 PM - 03:30 PM',
    room: 'Computer Lab 3 (Block B)',
    instructor: 'Dr. Ramesh Nair',
    status: 'Upcoming',
    attendance: 'Upcoming',
    type: 'Lab'
  },
  {
    id: 'c4',
    code: 'HS-201',
    title: 'Professional Ethics & IP Rights',
    time: '03:45 PM - 05:00 PM',
    room: 'Room 108 (Block C)',
    instructor: 'Dr. Meera Iyer',
    status: 'Upcoming',
    attendance: 'Upcoming',
    type: 'Tutorial'
  }
];

export const ATTENDANCE_SUMMARY = [
  { subject: 'Database Management Systems', code: 'CS-301', attended: 26, total: 28, percentage: 92.8, status: 'Safe' },
  { subject: 'Computer Networks', code: 'CS-304', attended: 24, total: 29, percentage: 82.7, status: 'Safe' },
  { subject: 'Software Engineering Lab', code: 'CS-308', attended: 14, total: 15, percentage: 93.3, status: 'Safe' },
  { subject: 'Professional Ethics', code: 'HS-201', attended: 19, total: 22, percentage: 86.3, status: 'Safe' },
  { subject: 'Design & Analysis of Algorithms', code: 'CS-302', attended: 22, total: 27, percentage: 81.5, status: 'Safe' }
];

export const UPCOMING_ASSIGNMENTS = [
  {
    id: 'a1',
    title: 'SQL Normalization & B-Tree Indexing Project',
    subject: 'Database Systems (CS-301)',
    dueDate: '2026-10-14T23:59:00',
    daysLeft: 4,
    status: 'Pending',
    badge: 'Due in 4 days',
    priority: 'High'
  },
  {
    id: 'a2',
    title: 'Packet Tracer Router Simulation Report',
    subject: 'Computer Networks (CS-304)',
    dueDate: '2026-10-18T18:00:00',
    daysLeft: 8,
    status: 'In Progress',
    badge: 'Due in 8 days',
    priority: 'Medium'
  },
  {
    id: 'a3',
    title: 'Ethics Case Study Analysis on AI Bias',
    subject: 'Professional Ethics (HS-201)',
    dueDate: '2026-10-22T23:59:00',
    daysLeft: 12,
    status: 'Not Started',
    badge: 'Due in 12 days',
    priority: 'Low'
  }
];

export const ANNOUNCEMENTS = [
  {
    id: 'anc-1',
    title: 'Mid-Semester Examination Schedule Published',
    category: 'Academic',
    date: 'Oct 09, 2026',
    author: 'Office of the Controller of Examinations',
    summary: 'Mid-term exams commence on Nov 2nd. Hall tickets will be released on the ERP portal next Monday.',
    important: true
  },
  {
    id: 'anc-2',
    title: 'Campus Wi-Fi Maintenance Window Notice',
    category: 'Facilities',
    date: 'Oct 08, 2026',
    author: 'Central IT Services',
    summary: 'Core router firmware updates will occur on Saturday 11:00 PM to 02:00 AM. Expect temporary outages.',
    important: false
  },
  {
    id: 'anc-3',
    title: 'Central Library Extended Hours for Study Week',
    category: 'Library',
    date: 'Oct 07, 2026',
    author: 'Chief University Librarian',
    summary: 'Quiet study reading rooms will remain open 24x7 from Oct 20 through exam week with active RFID access.',
    important: false
  }
];

// Campus Copilot Grounded Knowledge Base
export const COPILOT_KNOWLEDGE_BASE = [
  {
    intents: ['library', 'library timing', 'library hours', 'library open', 'book return'],
    title: 'Library Hours & Access',
    answer: `The Central Library is open **Monday to Saturday from 08:00 AM to 10:00 PM**, and **Sundays from 09:00 AM to 05:00 PM**.\n\nDuring exam preparation periods, the 3rd Floor Quiet Reading Hall operates **24x7** with valid student ID card scan. Digital library access is available anytime via the campus intranet.`
  },
  {
    intents: ['next class', 'schedule', 'timetable', 'class today', 'when is class'],
    title: 'Next Class Schedule',
    answer: `Based on your timetable today:\n- **Current / Just Finished:** CS-304 Computer Networks (LH-2, Block A)\n- **Next Class:** **CS-308 Software Engineering Lab** at **01:30 PM - 03:30 PM** in **Computer Lab 3 (Engineering Block B)** with Dr. Ramesh Nair.\n\nYou have 4 classes scheduled in total today.`
  },
  {
    intents: ['report wifi', 'wifi problem', 'internet slow', 'wifi issue', 'how to report wifi', 'wifi complaint', 'report wi-fi', 'wi-fi problem', 'wi-fi issue', 'how to report wi-fi', 'wi-fi complaint'],
    title: 'How to Report a Wi-Fi Issue',
    answer: `To report a Wi-Fi or network issue:\n1. Click the **'Report an Issue'** button in the sidebar or top banner.\n2. Choose **Category:** *Wi-Fi & Networking*.\n3. Select your **Building** (e.g. Block B, Central Library) and enter the specific Room or Lab number.\n4. Provide a brief description of the issue (e.g. signal drop, high latency, authentication failure).\n5. Click **Submit Issue**. CampusIQ will assign an issue ID (e.g. CIQ-2026-...) and route it directly to **IT Support**!`
  },
  {
    intents: ['department handles classroom', 'department', 'equipment issue', 'who fixes projector', 'department handles'],
    title: 'Department Responsibilities',
    answer: `Campus infrastructure is handled by the following specialized teams:\n- **Classroom Equipment & Projectors / Audio:** Handled by **IT Support (AV Services Division)**.\n- **Network / Wi-Fi / Systems:** Handled by **IT Support**.\n- **Fans, AC, Power & Lighting:** Handled by **Electrical Maintenance**.\n- **Water Dispensers & Restrooms:** Handled by **Plumbing**.\n- **Desks, Cleaning, Waste Management:** Handled by **Housekeeping**.\n- **Campus Access & Safety:** Handled by **Security & Safety**.`
  },
  {
    intents: ['status', 'my complaint', 'track issue', 'complaint status', 'check issue', 'status of complaint'],
    title: 'Checking Complaint Status',
    answer: `You can track all your submitted complaints under the **'My Issues'** tab.\n\nYour active complaints:\n- **CIQ-2026-101** (Wi-Fi in Lab 304) is currently **In Progress** with IT Support.\n- **CIQ-2026-103** (Water Cooler in Block B) is **Submitted** awaiting assignment.\n- **CIQ-2026-107** (Restroom flush in Block A) is **In Progress** with Plumbing.\n\nYou can also enter any specific Issue ID (e.g., *CIQ-2026-101*) to get its live timeline!`
  },
  {
    intents: ['canteen', 'cafeteria', 'food', 'mess hours', 'dining', 'lunch'],
    title: 'Cafeteria & Dining Hall Hours',
    answer: `Campus dining services operating hours:\n- **Central Cafeteria (SAC):** 07:30 AM to 09:30 PM daily.\n- **Nescafe & Juice Kiosk (Block B):** 08:30 AM to 07:00 PM.\n- **Hostel Mess:** Breakfast (07:30 - 09:30 AM), Lunch (12:30 - 02:30 PM), Snacks (04:30 - 05:30 PM), Dinner (07:30 - 09:30 PM).`
  },
  {
    intents: ['emergency', 'security', 'helpline', 'medical', 'ambulance', 'health center'],
    title: 'Emergency Contacts & Health Center',
    answer: `For urgent campus assistance:\n- **Campus Security Control Room:** +91-11-2600-9911 (Ext. 100)\n- **24/7 Medical Health Center:** Student Center Ground Floor | Ext. 108 / Mobile: +91-98765-43210\n- **Ambulance On-Call:** Ext. 102\n- **Women's Safety Helpline:** Ext. 109`
  },
  {
    intents: ['attendance', 'my attendance', 'attendance percentage', 'shortage'],
    title: 'Attendance Overview',
    answer: `Your overall attendance is currently **88.4%**, which is well above the mandatory 75% university requirement. Your highest attendance is in *Software Engineering Lab* (93.3%) and lowest is in *Algorithms* (81.5%). You have safe margin across all subjects.`
  },
  {
    intents: ['hostel', 'curfew', 'gate timing', 'in time', 'out pass'],
    title: 'Hostel Regulations & Timings',
    answer: `Hostel entry gates close at **10:00 PM** on weekdays and **10:30 PM** on Saturdays/Sundays. Late entry requires approval from the Hall Warden or a valid digital out-pass through the Student Affairs portal.`
  }
];

export const COPILOT_SUGGESTED_QUESTIONS = [
  'What are the library opening hours?',
  'When is my next class?',
  'How can I report a Wi-Fi problem?',
  'What is the status of my complaint?',
  'Which department handles classroom equipment issues?',
  'What are the cafeteria hours?',
  'Who do I contact for emergency security?'
];
