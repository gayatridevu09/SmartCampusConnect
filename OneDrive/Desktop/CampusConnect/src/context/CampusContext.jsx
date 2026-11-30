import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  INITIAL_ISSUES, DEPARTMENTS, BUILDINGS, CATEGORIES, 
  STUDENT_PROFILE, TODAY_CLASSES, ATTENDANCE_SUMMARY, 
  UPCOMING_ASSIGNMENTS, ANNOUNCEMENTS 
} from '../data/initialData';
import { 
  isSupabaseConfigured, 
  supabase, 
  testSupabaseConnection, 
  fetchSupabaseIssues, 
  fetchSupabaseAnnouncements 
} from '../lib/supabase';

const CampusContext = createContext(null);

const STORAGE_KEY_ISSUES = 'campusiq_issues_v1';
const STORAGE_KEY_ROLE = 'campusiq_user_role';

export const CampusProvider = ({ children }) => {
  // Load issues from localStorage or initialize with demo dataset
  const [issues, setIssues] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ISSUES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error reading issues from localStorage:', e);
    }
    return INITIAL_ISSUES;
  });

  // Announcements state (supports remote Supabase fetch or demo fallback)
  const [announcements, setAnnouncements] = useState(ANNOUNCEMENTS);

  // Current User Role: 'student' | 'admin' | 'faculty'
  const [currentRole, setCurrentRole] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ROLE);
      if (saved && ['student', 'admin', 'faculty'].includes(saved)) {
        return saved;
      }
    } catch (e) {
      console.error('Error reading role from localStorage:', e);
    }
    return 'student';
  });

  // Active Navigation Tab
  const [activeTab, setActiveTab] = useState(() => {
    return currentRole === 'admin' ? 'pulse' : 'dashboard';
  });

  // Global Toasts
  const [toasts, setToasts] = useState([]);

  // Detail Modal
  const [selectedIssue, setSelectedIssue] = useState(null);

  // Quick Report Issue Modal
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // Auth & Session State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authUser, setAuthUser] = useState(null);

  // Real Database Connection Verification State
  // 'unconfigured' | 'testing' | 'connected' | 'error'
  const [supabaseConnectionStatus, setSupabaseConnectionStatus] = useState(
    isSupabaseConfigured ? 'testing' : 'unconfigured'
  );
  const [supabaseError, setSupabaseError] = useState(null);
  const isSupabaseConnected = supabaseConnectionStatus === 'connected';

  // Real database test and data fetching
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setSupabaseConnectionStatus('unconfigured');
      return;
    }

    let isMounted = true;
    setSupabaseConnectionStatus('testing');

    // 1. Verify connection by executing an actual query against the database
    testSupabaseConnection()
      .then((result) => {
        if (!isMounted) return;

        if (result.success) {
          setSupabaseConnectionStatus('connected');
          setSupabaseError(null);

          // Fetch remote issues
          fetchSupabaseIssues().then((remoteIssues) => {
            if (isMounted && remoteIssues && remoteIssues.length > 0) {
              setIssues(remoteIssues);
            }
          }).catch((err) => console.warn('Supabase fetch issues warning:', err));

          // Fetch remote announcements
          fetchSupabaseAnnouncements().then((remoteAnnouncements) => {
            if (isMounted && remoteAnnouncements && remoteAnnouncements.length > 0) {
              setAnnouncements(remoteAnnouncements);
            }
          }).catch((err) => console.warn('Supabase fetch announcements warning:', err));
        } else {
          setSupabaseConnectionStatus('error');
          setSupabaseError(result.error);
          console.warn('Supabase real connection verification failed:', result.error);
        }
      })
      .catch((err) => {
        if (!isMounted) return;
        setSupabaseConnectionStatus('error');
        setSupabaseError(err.message || 'Connection test failed');
      });

    // 2. Check active Supabase auth session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!isMounted) return;
      if (session?.user) {
        setAuthUser(session.user);
        setIsLoggedIn(true);
        // fetch profile role
        supabase.from('profiles').select('role, full_name, roll_no').eq('id', session.user.id).single()
          .then(({ data }) => {
            if (data?.role) {
              setCurrentRole(data.role);
              if (data.role === 'admin') setActiveTab('pulse');
              else setActiveTab('dashboard');
            }
          })
          .catch((err) => console.warn('Profile read note:', err));
      }
    }).catch((err) => console.warn('Session check warning:', err));

    // 3. Listen to auth changes
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!isMounted) return;
      setAuthUser(session?.user || null);
      if (session?.user) {
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }
    });

    return () => {
      isMounted = false;
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  // Helper to re-verify live database connection
  const retryConnection = async () => {
    if (!isSupabaseConfigured || !supabase) {
      setSupabaseConnectionStatus('unconfigured');
      setSupabaseError('VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY not detected in .env');
      return { success: false, status: 'unconfigured' };
    }

    setSupabaseConnectionStatus('testing');
    setSupabaseError(null);

    try {
      const result = await testSupabaseConnection();
      if (result.success) {
        setSupabaseConnectionStatus('connected');
        setSupabaseError(null);
        addToast('Connected to Supabase PostgreSQL database!', 'success');

        const remoteIssues = await fetchSupabaseIssues();
        if (remoteIssues && remoteIssues.length > 0) setIssues(remoteIssues);

        const remoteAnnouncements = await fetchSupabaseAnnouncements();
        if (remoteAnnouncements && remoteAnnouncements.length > 0) setAnnouncements(remoteAnnouncements);
      } else {
        setSupabaseConnectionStatus('error');
        setSupabaseError(result.error);
        addToast(`Supabase check failed: ${result.error}`, 'error');
      }
      return result;
    } catch (err) {
      setSupabaseConnectionStatus('error');
      setSupabaseError(err.message || 'Connection test failed');
      return { success: false, error: err.message };
    }
  };

  // Sync issues to localStorage (fallback & instant cache)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ISSUES, JSON.stringify(issues));
    } catch (e) {
      console.error('Failed to save issues to localStorage:', e);
    }
  }, [issues]);

  // Sync role to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ROLE, currentRole);
    } catch (e) {
      console.error('Failed to save role to localStorage:', e);
    }
  }, [currentRole]);

  // Switch role helper
  const switchRole = (role) => {
    setCurrentRole(role);
    if (role === 'admin') {
      setActiveTab('pulse');
    } else if (role === 'faculty') {
      setActiveTab('dashboard');
    } else {
      setActiveTab('dashboard');
    }
    addToast(`Active Persona: ${role.toUpperCase()}`, 'info');
  };

  // Toast notification helper
  const addToast = (message, type = 'success', duration = 3500) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Create Issue
  const createIssue = ({ title, description, category, building, room, priority, imageUrl = null }) => {
    const maxNum = issues.reduce((acc, cur) => {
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
      title: title.trim(),
      description: description.trim(),
      category,
      building,
      room: room ? room.trim() : 'General',
      priority: priority || 'Medium',
      status: 'Submitted',
      assignedDepartment: '',
      createdAt: nowIso,
      updatedAt: nowIso,
      studentName: STUDENT_PROFILE.name,
      studentRoll: STUDENT_PROFILE.rollNo,
      adminNotes: '',
      resolutionNotes: '',
      imageUrl,
      timeline: [
        {
          status: 'Submitted',
          timestamp: nowIso,
          actor: `Student (${STUDENT_PROFILE.name})`,
          note: 'Issue submitted via Student Portal'
        }
      ]
    };

    setIssues((prev) => [newIssue, ...prev]);

    // If Supabase is configured, also persist remotely
    if (isSupabaseConfigured && supabase) {
      supabase.from('issues').insert({
        id: newId,
        title: newIssue.title,
        description: newIssue.description,
        category: newIssue.category,
        building: newIssue.building,
        room: newIssue.room,
        priority: newIssue.priority,
        status: 'Submitted',
        student_name: newIssue.studentName,
        student_roll: newIssue.studentRoll,
        image_url: imageUrl
      }).then(({ error }) => {
        if (error) console.warn('Supabase issue insert warning:', error);
      });

      supabase.from('issue_timeline').insert({
        issue_id: newId,
        status: 'Submitted',
        actor: `Student (${STUDENT_PROFILE.name})`,
        note: 'Issue submitted via Student Portal'
      }).then(({ error }) => {
        if (error) console.warn('Supabase timeline insert warning:', error);
      });
    }

    addToast(`Issue ${newId} logged successfully!`, 'success');
    return newIssue;
  };

  // Assign Department (Admin action)
  const assignDepartment = (issueId, department, note = '') => {
    const nowIso = new Date().toISOString();
    setIssues((prev) =>
      prev.map((issue) => {
        if (issue.id === issueId) {
          const nextStatus = issue.status === 'Submitted' ? 'Assigned' : issue.status;
          const updatedTimeline = [
            ...issue.timeline,
            {
              status: nextStatus,
              timestamp: nowIso,
              actor: 'Admin (Facilities Desk)',
              note: note || `Assigned to ${department}`
            }
          ];

          const updatedIssue = {
            ...issue,
            assignedDepartment: department,
            status: nextStatus,
            updatedAt: nowIso,
            adminNotes: note ? (issue.adminNotes ? `${issue.adminNotes} | ${note}` : note) : issue.adminNotes,
            timeline: updatedTimeline
          };

          if (selectedIssue && selectedIssue.id === issueId) {
            setSelectedIssue(updatedIssue);
          }

          // If Supabase is configured, sync remotely
          if (isSupabaseConfigured && supabase) {
            supabase.from('issues').update({
              assigned_department: department,
              status: nextStatus,
              updated_at: nowIso,
              admin_notes: updatedIssue.adminNotes
            }).eq('id', issueId).then(({ error }) => {
              if (error) console.warn('Supabase assign update error:', error);
            });

            supabase.from('issue_timeline').insert({
              issue_id: issueId,
              status: nextStatus,
              actor: 'Admin (Facilities Desk)',
              note: note || `Assigned to ${department}`
            }).then(({ error }) => {
              if (error) console.warn('Supabase timeline insert error:', error);
            });
          }

          return updatedIssue;
        }
        return issue;
      })
    );
    addToast(`Assigned ${issueId} to ${department}`, 'success');
  };

  // Update Status (Admin action)
  const updateStatus = (issueId, newStatus, adminNote = '', resolutionNote = '') => {
    const nowIso = new Date().toISOString();
    setIssues((prev) =>
      prev.map((issue) => {
        if (issue.id === issueId) {
          const updatedTimeline = [
            ...issue.timeline,
            {
              status: newStatus,
              timestamp: nowIso,
              actor: 'Admin (Facilities Desk)',
              note: resolutionNote || adminNote || `Status changed to ${newStatus}`
            }
          ];

          const updatedIssue = {
            ...issue,
            status: newStatus,
            updatedAt: nowIso,
            adminNotes: adminNote ? (issue.adminNotes ? `${issue.adminNotes} | ${adminNote}` : adminNote) : issue.adminNotes,
            resolutionNotes: resolutionNote || (newStatus === 'Resolved' && !issue.resolutionNotes ? 'Resolved by assigned department.' : issue.resolutionNotes),
            timeline: updatedTimeline
          };

          if (selectedIssue && selectedIssue.id === issueId) {
            setSelectedIssue(updatedIssue);
          }

          // If Supabase is configured, sync remotely
          if (isSupabaseConfigured && supabase) {
            supabase.from('issues').update({
              status: newStatus,
              updated_at: nowIso,
              admin_notes: updatedIssue.adminNotes,
              resolution_notes: updatedIssue.resolutionNotes
            }).eq('id', issueId).then(({ error }) => {
              if (error) console.warn('Supabase status update error:', error);
            });

            supabase.from('issue_timeline').insert({
              issue_id: issueId,
              status: newStatus,
              actor: 'Admin (Facilities Desk)',
              note: resolutionNote || adminNote || `Status changed to ${newStatus}`
            }).then(({ error }) => {
              if (error) console.warn('Supabase timeline insert error:', error);
            });
          }

          return updatedIssue;
        }
        return issue;
      })
    );
    addToast(`Issue ${issueId} moved to ${newStatus}`, 'success');
  };

  // Reset to Demo Data
  const resetToDemoData = () => {
    setIssues(INITIAL_ISSUES);
    setSelectedIssue(null);
    try {
      localStorage.setItem(STORAGE_KEY_ISSUES, JSON.stringify(INITIAL_ISSUES));
    } catch (e) {
      console.error(e);
    }
    addToast('Demo dataset reset to initial state', 'info');
  };

  // Real Supabase Login
  const loginWithSupabase = async (email, password) => {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Supabase is not configured. Please check your .env configuration.');
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: password
    });

    if (error) throw error;

    // Fetch user role securely from database profiles table
    let assignedRole = 'student';
    try {
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .single();
      if (profile?.role) {
        assignedRole = profile.role;
      }
    } catch (err) {
      console.warn('Could not read user profile role, defaulting to student:', err);
    }

    setCurrentRole(assignedRole);
    if (assignedRole === 'admin') {
      setActiveTab('pulse');
    } else {
      setActiveTab('dashboard');
    }

    setAuthUser(data.user);
    setIsLoggedIn(true);
    addToast(`Signed in successfully as ${assignedRole.toUpperCase()}`, 'success');
    return { user: data.user, role: assignedRole };
  };

  // Student Account Registration via Supabase Auth
  const signupStudent = async ({ email, password, fullName, rollNo }) => {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Supabase is not configured. Real signup requires database credentials in .env.');
    }

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password: password,
      options: {
        data: {
          full_name: fullName.trim(),
          roll_no: rollNo.trim(),
          role: 'student' // Strictly enforced on DB trigger
        }
      }
    });

    if (error) throw error;
    addToast('Student registration initiated! Please check your email or proceed to sign in.', 'success');
    return data;
  };

  // Demo Fallback Login
  const loginWithDemo = (role = 'student') => {
    setCurrentRole(role);
    if (role === 'admin') {
      setActiveTab('pulse');
    } else {
      setActiveTab('dashboard');
    }
    setAuthUser({
      id: 'demo-user-' + role,
      email: `${role}.demo@campusiq.edu`,
      role,
      isDemo: true
    });
    setIsLoggedIn(true);
    addToast(`Entered Demo Mode as ${role.toUpperCase()} (Simulated Account)`, 'info');
  };

  // Universal Logout
  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.warn('Supabase signout notice:', err);
      }
    }
    setAuthUser(null);
    setIsLoggedIn(false);
    addToast('Logged out of CampusIQ', 'info');
  };

  return (
    <CampusContext.Provider
      value={{
        issues,
        currentRole,
        activeTab,
        toasts,
        selectedIssue,
        isReportModalOpen,
        isAuthModalOpen,
        authUser,
        isLoggedIn,
        isSupabaseConfigured,
        isSupabaseConnected,
        supabaseConnectionStatus,
        supabaseError,
        testSupabaseConnection,
        retryConnection,
        studentProfile: STUDENT_PROFILE,
        todayClasses: TODAY_CLASSES,
        attendanceSummary: ATTENDANCE_SUMMARY,
        upcomingAssignments: UPCOMING_ASSIGNMENTS,
        announcements,
        departments: DEPARTMENTS,
        buildings: BUILDINGS,
        categories: CATEGORIES,
        switchRole,
        setActiveTab,
        createIssue,
        assignDepartment,
        updateStatus,
        resetToDemoData,
        addToast,
        removeToast,
        setSelectedIssue,
        setIsReportModalOpen,
        setIsAuthModalOpen,
        setIsLoggedIn,
        loginWithSupabase,
        signupStudent,
        loginWithDemo,
        logout
      }}
    >
      {children}
    </CampusContext.Provider>
  );
};

export const useCampus = () => {
  const context = useContext(CampusContext);
  if (!context) {
    throw new Error('useCampus must be used within a CampusProvider');
  }
  return context;
};
