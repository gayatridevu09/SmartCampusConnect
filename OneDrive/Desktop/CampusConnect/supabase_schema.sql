-- =========================================================================
-- CampusIQ Database Schema for Supabase PostgreSQL
-- Version: 1.0
-- Includes: Profiles, Issues, Issue Timeline, Announcements, and RLS Policies
-- =========================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. User Profiles Table (Linked to Supabase Auth)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('student', 'admin', 'faculty')) DEFAULT 'student',
  roll_no TEXT,
  department TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Issues Table
CREATE TABLE IF NOT EXISTS public.issues (
  id TEXT PRIMARY KEY, -- Formatted ID e.g. 'CIQ-2026-101'
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  building TEXT NOT NULL,
  room TEXT DEFAULT 'General',
  priority TEXT NOT NULL CHECK (priority IN ('Low', 'Medium', 'High')) DEFAULT 'Medium',
  status TEXT NOT NULL CHECK (status IN ('Submitted', 'Assigned', 'In Progress', 'Resolved')) DEFAULT 'Submitted',
  assigned_department TEXT,
  student_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  student_name TEXT NOT NULL,
  student_roll TEXT,
  admin_notes TEXT,
  resolution_notes TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Issue Status Timeline / Audit Log Table
CREATE TABLE IF NOT EXISTS public.issue_timeline (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  issue_id TEXT REFERENCES public.issues(id) ON DELETE CASCADE NOT NULL,
  status TEXT NOT NULL,
  actor TEXT NOT NULL,
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Campus Announcements Table
CREATE TABLE IF NOT EXISTS public.announcements (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  category TEXT NOT NULL,
  author TEXT NOT NULL,
  important BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =========================================================================
-- INDEXES FOR FAST QUERYING & ANALYTICS
-- =========================================================================

CREATE INDEX IF NOT EXISTS idx_issues_status ON public.issues(status);
CREATE INDEX IF NOT EXISTS idx_issues_building ON public.issues(building);
CREATE INDEX IF NOT EXISTS idx_issues_category ON public.issues(category);
CREATE INDEX IF NOT EXISTS idx_issues_priority ON public.issues(priority);
CREATE INDEX IF NOT EXISTS idx_issues_created_at ON public.issues(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_issue_timeline_issue_id ON public.issue_timeline(issue_id);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

-- =========================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =========================================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.issues ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.issue_timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;

-- Helper function to check if current authenticated user is an administrator
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- --- PROFILES POLICIES ---
-- Users can view their own profile; admins can view all profiles
CREATE POLICY "Users can view own profile or admins can view all"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- --- ISSUES POLICIES ---
-- All campus members and visitors can read issues for campus transparency
CREATE POLICY "Public and authenticated users can read issues"
  ON public.issues FOR SELECT
  USING (true);

-- Authenticated students/faculty or guest submissions can report new campus issues
CREATE POLICY "Users can insert issues"
  ON public.issues FOR INSERT
  WITH CHECK (true);

-- Only administrators can update issue status, department, and notes
CREATE POLICY "Only administrators can update issues"
  ON public.issues FOR UPDATE
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Only administrators can delete issues
CREATE POLICY "Only administrators can delete issues"
  ON public.issues FOR DELETE
  USING (public.is_admin());

-- --- TIMELINE POLICIES ---
-- All campus members can read the timeline audit trail
CREATE POLICY "Anyone can read timeline"
  ON public.issue_timeline FOR SELECT
  USING (true);

-- Authenticated users or admins can record timeline events
CREATE POLICY "Users or admins can insert timeline"
  ON public.issue_timeline FOR INSERT
  WITH CHECK (true);

-- --- ANNOUNCEMENTS POLICIES ---
-- Everyone can read college announcements
CREATE POLICY "Public read announcements"
  ON public.announcements FOR SELECT
  USING (true);

-- Only admins or faculty can create announcements
CREATE POLICY "Admins or faculty can insert announcements"
  ON public.announcements FOR INSERT
  WITH CHECK (public.is_admin() OR EXISTS (
    SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'faculty'
  ));

-- =========================================================================
-- AUTOMATIC PROFILE CREATION TRIGGER ON SIGNUP (SECURITY ENFORCED)
-- =========================================================================

-- All public signups are assigned the 'student' role by default.
-- Users CANNOT elevate themselves to 'admin' or 'faculty' through signup metadata.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role, roll_no, department)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'Campus Member'),
    'student', -- STRICT SECURITY: Always defaults to 'student' regardless of client metadata
    COALESCE(NEW.raw_user_meta_data->>'roll_no', 'CS-2023-042'),
    COALESCE(NEW.raw_user_meta_data->>'department', 'General Academics')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Trigger to prevent non-admins from changing their own role on profile updates
CREATE OR REPLACE FUNCTION public.prevent_role_escalation()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.role <> OLD.role AND NOT public.is_admin() THEN
    RAISE EXCEPTION 'Unauthorized: Only administrators can modify user roles.';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_prevent_role_escalation ON public.profiles;
CREATE TRIGGER trg_prevent_role_escalation
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE PROCEDURE public.prevent_role_escalation();

-- NOTE: To promote a verified user to Administrator, run this query in Supabase SQL Editor:
-- UPDATE public.profiles SET role = 'admin' WHERE email = 'admin@yourinstitution.edu';

-- =========================================================================
-- INITIAL SEED DATA FOR DEMO PURPOSES
-- =========================================================================

INSERT INTO public.issues (id, title, description, category, building, room, priority, status, assigned_department, student_name, student_roll, created_at, updated_at)
VALUES
  ('CIQ-2026-101', 'Wi-Fi Signal Drops in Engineering Lab 3', 'The primary access point in Computer Lab 3 frequent disconnects every 10-15 minutes.', 'Wi-Fi & Networking', 'Engineering Wing Block B', 'Lab 304', 'High', 'In Progress', 'IT Support', 'Gayatri Sharma', 'CS-2023-042', NOW() - INTERVAL '1 day', NOW()),
  ('CIQ-2026-102', 'Ceiling Projector HDMI Flickering', 'Overhead ceiling projector in Lecture Hall 2 flickers green intermittently.', 'Classroom Equipment', 'Science Complex Block A', 'LH-2', 'Medium', 'Assigned', 'IT Support', 'Rohan Verma', 'EE-2023-118', NOW() - INTERVAL '1 day', NOW()),
  ('CIQ-2026-103', 'Water Cooler Leakage on 2nd Floor', 'Drinking water dispenser near Room 204 has a slow continuous leak.', 'Plumbing', 'Engineering Wing Block B', 'Corridor 204', 'High', 'Submitted', NULL, 'Gayatri Sharma', 'CS-2023-042', NOW(), NOW()),
  ('CIQ-2026-104', 'Library 3rd Floor AC Not Cooling', 'The reading zone air conditioner unit 3 is blowing warm ambient air.', 'Electrical Problems', 'Central Library', 'Quiet Study Zone 3B', 'Medium', 'In Progress', 'Electrical Maintenance', 'Aditya Mehta', 'ME-2022-094', NOW() - INTERVAL '2 days', NOW()),
  ('CIQ-2026-105', 'Broken Desk Leg in Tutorial Room 108', 'Second row wooden bench has a cracked leg joint and wobbles unsafely.', 'Cleaning & Maintenance', 'Humanities & Arts Block C', 'Room 108', 'Low', 'Resolved', 'Housekeeping', 'Sneha Rao', 'BA-2024-015', NOW() - INTERVAL '3 days', NOW()),
  ('CIQ-2026-106', 'Outdoor Pathway Streetlight Blinking', 'Post lamp near Student Activity Center walkway flashes rapidly when turned on.', 'Electrical Problems', 'Student Activity Center', 'Walkway Lamp 7', 'Low', 'Resolved', 'Electrical Maintenance', 'Kunal Sen', 'CS-2023-088', NOW() - INTERVAL '4 days', NOW()),
  ('CIQ-2026-107', 'Restroom Flush Valve Malfunction', 'Main washroom on 1st floor has a continuously running flush valve in stall 2.', 'Plumbing', 'Science Complex Block A', 'Washroom 1F-East', 'Medium', 'In Progress', 'Plumbing', 'Gayatri Sharma', 'CS-2023-042', NOW() - INTERVAL '12 hours', NOW()),
  ('CIQ-2026-108', 'Emergency Exit Door Alarm Sensor Beeping', 'Door sensor on Staircase C sounds a high-pitch warning beep intermittently.', 'Other Facilities', 'Engineering Wing Block B', 'Staircase C Fire Door', 'High', 'Submitted', NULL, 'Vikram Joshi', 'CS-2022-019', NOW() - INTERVAL '4 hours', NOW())
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.announcements (id, title, summary, category, author, important, created_at)
VALUES
  ('anc-1', 'Mid-Semester Examination Schedule Published', 'Mid-term exams commence on Nov 2nd. Hall tickets will be released on the ERP portal next Monday.', 'Academic', 'Office of Controller of Examinations', true, NOW()),
  ('anc-2', 'Campus Wi-Fi Maintenance Window Notice', 'Core router firmware updates will occur on Saturday 11:00 PM to 02:00 AM.', 'Facilities', 'Central IT Services', false, NOW()),
  ('anc-3', 'Central Library Extended Hours for Study Week', 'Quiet study reading rooms will remain open 24x7 from Oct 20 through exam week.', 'Library', 'Chief University Librarian', false, NOW())
ON CONFLICT (id) DO NOTHING;
