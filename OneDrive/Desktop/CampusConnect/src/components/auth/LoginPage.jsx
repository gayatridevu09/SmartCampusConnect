import React, { useState } from 'react';
import { 
  Building2, Mail, Lock, Eye, EyeOff, User, 
  GraduationCap, ShieldCheck, Users, AlertCircle, 
  CheckCircle2, Sparkles, Database, ArrowRight, 
  Loader2, KeyRound, RefreshCw 
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import { Campus3DIsometricHero } from '../common/CampusIllustrations';

export const LoginPage = () => {
  const { 
    isSupabaseConfigured, 
    isSupabaseConnected,
    supabaseConnectionStatus,
    supabaseError,
    retryConnection,
    loginWithSupabase, 
    signupStudent, 
    loginWithDemo 
  } = useCampus();

  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  
  // Sign in form state
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [showSignInPassword, setShowSignInPassword] = useState(false);
  
  // Student signup form state
  const [signUpFullName, setSignUpFullName] = useState('');
  const [signUpRollNo, setSignUpRollNo] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState('');
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);

  // Status & feedback
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Handle Sign In submission
  const handleSignIn = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!signInEmail.trim() || !signInPassword) {
      setErrorMsg('Please enter both your email address and password.');
      return;
    }

    if (!isSupabaseConnected) {
      setErrorMsg(
        supabaseConnectionStatus === 'error'
          ? `Supabase database is not connected (${supabaseError || 'Verification failed'}). Please use one of the Demo Accounts below.`
          : 'Supabase is not configured in .env. Please use one of the Demo Accounts below to log in.'
      );
      return;
    }

    setIsLoading(true);
    try {
      await loginWithSupabase(signInEmail, signInPassword);
    } catch (err) {
      setErrorMsg(err.message || 'Login failed. Please verify your email and password.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Student Sign Up submission
  const handleSignUp = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!signUpFullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!signUpRollNo.trim()) {
      setErrorMsg('Please enter your college roll number.');
      return;
    }
    if (!signUpEmail.trim()) {
      setErrorMsg('Please enter your student email address.');
      return;
    }
    if (signUpPassword.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }
    if (signUpPassword !== signUpConfirmPassword) {
      setErrorMsg('Passwords do not match. Please re-enter.');
      return;
    }

    if (!isSupabaseConfigured) {
      setErrorMsg('Supabase credentials are not configured in .env. Add your Supabase project keys to enable real registration, or evaluate using Demo Mode.');
      return;
    }

    setIsLoading(true);
    try {
      await signupStudent({
        email: signUpEmail,
        password: signUpPassword,
        fullName: signUpFullName,
        rollNo: signUpRollNo
      });
      setSuccessMsg('Account registered successfully! You can now sign in.');
      setMode('signin');
      setSignInEmail(signUpEmail);
      setSignInPassword('');
    } catch (err) {
      setErrorMsg(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 flex flex-col justify-center items-center p-4 sm:p-6 lg:p-10 relative overflow-hidden selection:bg-purple-500/30 selection:text-cyan-200">
      
      {/* Background Decorative Glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-950/20 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Campus Branding & 3D Artwork */}
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
          
          {/* Logo Pill */}
          <div className="inline-flex items-center gap-3 bg-slate-900/90 border border-purple-500/30 px-3.5 py-1.5 rounded-2xl shadow-lg">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-purple-900/40">
              <Building2 className="w-4 h-4 text-cyan-200" />
            </div>
            <div className="text-left">
              <span className="text-base font-extrabold tracking-tight text-white block leading-none">
                Campus<span className="text-cyan-400">IQ</span>
              </span>
              <span className="text-[10px] text-slate-400 font-medium">Smart Campus Management</span>
            </div>
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              One Campus.<br />
              <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
                One Intelligent System.
              </span>
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Connect students, faculty, and facilities operations in one digital ecosystem. Report maintenance issues, monitor ticket resolutions, and query predefined campus intelligence.
            </p>
          </div>

          {/* 3D Isometric Illustration */}
          <div className="relative max-w-md mx-auto lg:mx-0 p-4 bg-slate-900/60 rounded-3xl border border-indigo-950 shadow-2xl backdrop-blur-sm">
            <Campus3DIsometricHero />
          </div>

          {/* System Highlights */}
          <div className="grid grid-cols-3 gap-2.5 max-w-md mx-auto lg:mx-0 text-center">
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-indigo-950/80">
              <GraduationCap className="w-4 h-4 text-purple-400 mx-auto mb-1" />
              <span className="text-[11px] font-bold text-slate-200 block">Student Portal</span>
              <span className="text-[9px] text-slate-400">Track & Report</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-indigo-950/80">
              <Users className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
              <span className="text-[11px] font-bold text-slate-200 block">Faculty Hub</span>
              <span className="text-[9px] text-slate-400">Classrooms & Labs</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-indigo-950/80">
              <ShieldCheck className="w-4 h-4 text-teal-400 mx-auto mb-1" />
              <span className="text-[11px] font-bold text-slate-200 block">Admin Pulse</span>
              <span className="text-[9px] text-slate-400">Analytics & Triage</span>
            </div>
          </div>

        </div>

        {/* Right Column: Authentication Card */}
        <div className="lg:col-span-6">
          <div className="bg-slate-900/95 border border-indigo-950 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl relative">
            
            {/* Top Status Indicator */}
            <div className="flex items-center justify-between mb-5">
              {isSupabaseConnected ? (
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full border flex items-center gap-1.5 bg-emerald-500/15 text-emerald-300 border-emerald-500/40 shadow-xs shadow-emerald-950">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <Database className="w-3 h-3 text-emerald-400" />
                  <span>Supabase Connected</span>
                </span>
              ) : supabaseConnectionStatus === 'testing' ? (
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full border flex items-center gap-1.5 bg-cyan-500/15 text-cyan-300 border-cyan-500/40">
                  <Loader2 className="w-3 h-3 text-cyan-400 animate-spin" />
                  <span>Verifying Connection...</span>
                </span>
              ) : supabaseConnectionStatus === 'error' ? (
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full border flex items-center gap-1.5 bg-rose-500/15 text-rose-300 border-rose-500/40" title={supabaseError || ''}>
                    <AlertCircle className="w-3 h-3 text-rose-400 shrink-0" />
                    <span>Connection Failed (Demo Active)</span>
                  </span>
                  <button 
                    type="button" 
                    onClick={retryConnection}
                    title="Retry live Supabase verification"
                    className="text-[10px] px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-2.5 h-2.5" />
                    <span>Retry</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full border flex items-center gap-1.5 bg-amber-500/15 text-amber-300 border-amber-500/40">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    <span>Demo Fallback Mode</span>
                  </span>
                  {isSupabaseConfigured && (
                    <button 
                      type="button" 
                      onClick={retryConnection}
                      title="Test Supabase connection now"
                      className="text-[10px] px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 hover:text-white border border-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCw className="w-2.5 h-2.5" />
                      <span>Connect</span>
                    </button>
                  )}
                </div>
              )}

              <span className="text-[11px] font-semibold text-slate-400">
                v1.2 Pro
              </span>
            </div>

            {/* Mode Switch Tabs */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950/80 rounded-2xl border border-slate-800 mb-6">
              <button
                type="button"
                onClick={() => { setMode('signin'); setErrorMsg(''); }}
                className={`py-2 px-3 text-xs font-bold rounded-xl transition-all ${
                  mode === 'signin'
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-900/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setMode('signup'); setErrorMsg(''); }}
                className={`py-2 px-3 text-xs font-bold rounded-xl transition-all ${
                  mode === 'signup'
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-900/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Student Sign Up
              </button>
            </div>

            {/* Error & Success Alerts */}
            {errorMsg && (
              <div className="p-3 mb-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{errorMsg}</span>
              </div>
            )}
            {successMsg && (
              <div className="p-3 mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* SIGN IN FORM */}
            {mode === 'signin' && (
              <form onSubmit={handleSignIn} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="e.g. gayatri.student@campusiq.edu"
                      value={signInEmail}
                      onChange={(e) => setSignInEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                      Password
                    </label>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showSignInPassword ? 'text' : 'password'}
                      required
                      placeholder="Enter your password"
                      value={signInPassword}
                      onChange={(e) => setSignInPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignInPassword(!showSignInPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                      aria-label={showSignInPassword ? 'Hide password' : 'Show password'}
                    >
                      {showSignInPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-xs sm:text-sm shadow-md shadow-purple-900/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-cyan-200" />
                      <span>Authenticating with Supabase...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In to Portal</span>
                      <ArrowRight className="w-4 h-4 text-cyan-200" />
                    </>
                  )}
                </button>

                {/* DEMO EVALUATION SECTION */}
                <div className="mt-6 pt-5 border-t border-indigo-950/80">
                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                      <span className="text-xs font-bold text-amber-300">
                        {isSupabaseConnected ? 'Demo Persona Shortcuts (Fast Preview)' : 'Instant Demo Evaluation (No Database Setup Needed)'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      {isSupabaseConnected
                        ? 'Quickly switch roles to test Student, Faculty, or Admin interfaces without logging out:'
                        : 'Supabase is not configured or offline. Click any role below to launch the full interactive app immediately:'}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => loginWithDemo('student')}
                      className="w-full p-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-800 border border-purple-500/30 text-left transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-300 flex items-center justify-center">
                          <GraduationCap className="w-4 h-4" />
                        </span>
                        <div>
                          <span className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors block">
                            Demo Student
                          </span>
                          <span className="text-[10px] text-slate-400">Gayatri Sharma • CS-2023-042</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold text-cyan-400">Launch ➔</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => loginWithDemo('faculty')}
                      className="w-full p-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-800 border border-cyan-500/30 text-left transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-300 flex items-center justify-center">
                          <Users className="w-4 h-4" />
                        </span>
                        <div>
                          <span className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors block">
                            Demo Faculty
                          </span>
                          <span className="text-[10px] text-slate-400">Prof. Sandeep Roy • Computer Science</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold text-cyan-400">Launch ➔</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => loginWithDemo('admin')}
                      className="w-full p-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-800 border border-teal-500/30 text-left transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center">
                          <ShieldCheck className="w-4 h-4" />
                        </span>
                        <div>
                          <span className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors block">
                            Demo Administrator
                          </span>
                          <span className="text-[10px] text-slate-400">Facilities Ops • Triage & Analytics</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold text-cyan-400">Launch ➔</span>
                    </button>
                  </div>

                  <p className="text-[10px] text-slate-500 mt-2.5 text-center italic">
                    Note: Demo logins simulate UI roles for evaluation and are not secure database credentials.
                  </p>
                </div>
              </form>
            )}

            {/* STUDENT SIGN UP FORM */}
            {mode === 'signup' && (
              <form onSubmit={handleSignUp} className="space-y-3.5">
                <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-[11px] text-purple-200">
                  <span className="font-bold">Student Registration Notice:</span> Accounts created here are automatically assigned the <strong>Student</strong> role. Administrator and Faculty credentials must be provisioned securely in Supabase.
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Gayatri Sharma"
                      value={signUpFullName}
                      onChange={(e) => setSignUpFullName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                      Roll Number
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. CS-2024-042"
                      value={signUpRollNo}
                      onChange={(e) => setSignUpRollNo(e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                      College Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="student@college.edu"
                      value={signUpEmail}
                      onChange={(e) => setSignUpEmail(e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Password (Min. 6 chars)
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showSignUpPassword ? 'text' : 'password'}
                      required
                      placeholder="Create a password"
                      value={signUpPassword}
                      onChange={(e) => setSignUpPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignUpPassword(!showSignUpPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                      aria-label={showSignUpPassword ? 'Hide password' : 'Show password'}
                    >
                      {showSignUpPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="Re-enter password"
                    value={signUpConfirmPassword}
                    onChange={(e) => setSignUpConfirmPassword(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-xs sm:text-sm shadow-md shadow-purple-900/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-cyan-200" />
                      <span>Creating Account in Supabase...</span>
                    </>
                  ) : (
                    <>
                      <span>Register Student Account</span>
                      <ArrowRight className="w-4 h-4 text-cyan-200" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-slate-400 pt-1">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => { setMode('signin'); setErrorMsg(''); }}
                    className="text-cyan-400 hover:underline font-semibold"
                  >
                    Sign In here
                  </button>
                </p>
              </form>
            )}

          </div>
        </div>

      </div>

    </div>
  );
};
