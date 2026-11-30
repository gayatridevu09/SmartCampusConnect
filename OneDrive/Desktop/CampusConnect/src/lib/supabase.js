import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Check if credentials are valid format and not default placeholder strings
export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl.startsWith('https://') &&
  !supabaseUrl.includes('your-project-id') &&
  !supabaseAnonKey.includes('your-anon')
);

// Client instance using public anonymous key only (never service_role in frontend)
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Perform a real database request to verify active connection
 * Only when this succeeds should "Supabase Connected" be displayed.
 */
export async function testSupabaseConnection() {
  if (!isSupabaseConfigured || !supabase) {
    return {
      success: false,
      status: 'unconfigured',
      error: 'VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY not configured in .env'
    };
  }

  const startTime = Date.now();
  try {
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Connection timed out after 6 seconds. Please check your network or Supabase status.')), 6000)
    );

    // Real query against public.issues table
    const queryPromise = supabase
      .from('issues')
      .select('id')
      .limit(1);

    const { data, error } = await Promise.race([queryPromise, timeoutPromise]);

    const latencyMs = Date.now() - startTime;

    if (error) {
      return {
        success: false,
        status: 'error',
        error: error.message || 'Database query rejected by Supabase',
        latencyMs
      };
    }

    return {
      success: true,
      status: 'connected',
      error: null,
      latencyMs,
      verifiedAt: new Date().toISOString()
    };
  } catch (err) {
    return {
      success: false,
      status: 'error',
      error: err.message || 'Network error reaching Supabase endpoint',
      latencyMs: Date.now() - startTime
    };
  }
}

/**
 * Fetch issues and timelines from Supabase if configured and verified
 */
export async function fetchSupabaseIssues() {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data: issuesData, error: issuesError } = await supabase
      .from('issues')
      .select('*')
      .order('created_at', { ascending: false });

    if (issuesError) throw issuesError;

    // Fetch timelines for all issues
    const { data: timelineData, error: timelineError } = await supabase
      .from('issue_timeline')
      .select('*')
      .order('created_at', { ascending: true });

    if (timelineError) console.warn('Could not fetch timeline:', timelineError);

    // Map database snake_case columns to application camelCase
    return (issuesData || []).map((row) => ({
      id: row.id,
      title: row.title,
      description: row.description,
      category: row.category,
      building: row.building,
      room: row.room || 'General',
      priority: row.priority,
      status: row.status,
      assignedDepartment: row.assigned_department || '',
      studentName: row.student_name,
      studentRoll: row.student_roll || '',
      adminNotes: row.admin_notes || '',
      resolutionNotes: row.resolution_notes || '',
      imageUrl: row.image_url || null,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      timeline: (timelineData || [])
        .filter((t) => t.issue_id === row.id)
        .map((t) => ({
          status: t.status,
          timestamp: t.created_at,
          actor: t.actor,
          note: t.note || ''
        }))
    }));
  } catch (err) {
    console.error('Supabase fetch failed, using fallback:', err);
    return null;
  }
}

/**
 * Fetch campus announcements from Supabase
 */
export async function fetchSupabaseAnnouncements() {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data, error } = await supabase
      .from('announcements')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return (data || []).map((row) => ({
      id: row.id,
      title: row.title,
      summary: row.summary,
      category: row.category,
      author: row.author,
      important: Boolean(row.important),
      date: new Date(row.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })
    }));
  } catch (err) {
    console.warn('Could not fetch remote announcements, using fallback:', err);
    return null;
  }
}
