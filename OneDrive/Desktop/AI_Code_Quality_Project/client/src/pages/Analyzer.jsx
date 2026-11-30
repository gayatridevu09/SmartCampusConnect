import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

const API_URL = "http://localhost:5000";

function Analyzer() {
  const navigate = useNavigate();
  const { token, user, logout } = useAuth();

  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("JavaScript");

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ============================================================
  // ANALYZE CODE
  // ============================================================

  const handleAnalyze = async () => {
    setError("");
    setResult(null);

    if (!code.trim()) {
      setError("Please enter some code before analyzing.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/analyze`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",

          ...(token
            ? {
                Authorization: `Bearer ${token}`,
              }
            : {}),
        },

        body: JSON.stringify({
          code,
          language,
        }),
      });

      const data = await response.json();

      console.log("Analysis result:", data);

      if (!response.ok) {
        throw new Error(
          data.error || "Code analysis failed."
        );
      }

      /*
       * IMPORTANT:
       * Backend should return code.
       * But if backend does not return it,
       * we keep the original textarea code as fallback.
       */
      const completeResult = {
        ...data,

        code:
          data.code ||
          code,
      };

      setResult(completeResult);

    } catch (err) {
      console.error("Analyzer error:", err);

      setError(
        err.message ||
          "Unable to analyze the code. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // LOGOUT
  // ============================================================

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // ============================================================
  // QUALITY SCORE
  // ============================================================

  const qualityScore = result
    ? Math.max(
        0,
        Math.min(
          100,
          Number(result.qualityScore) || 0
        )
      )
    : 0;

  const getQualityLabel = (score) => {
    if (score >= 90) return "Excellent";
    if (score >= 80) return "Good";
    if (score >= 70) return "Fair";
    if (score >= 50) return "Needs Improvement";

    return "Poor";
  };

  // ============================================================
  // PAGE
  // ============================================================

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* ======================================================
          NAVBAR
      ====================================================== */}

      <nav className="border-b border-slate-800 bg-slate-950/95">

        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          {/* Logo */}

          <button
            onClick={() => navigate("/analyzer")}
            className="text-2xl font-bold text-blue-400"
          >
            AI Code Quality Platform
          </button>

          {/* Navigation */}

          <div className="flex flex-wrap items-center gap-5">

            <button
              onClick={() => navigate("/analyzer")}
              className="text-blue-400 font-semibold"
            >
              Analyzer
            </button>

            <button
              onClick={() => navigate("/dashboard")}
              className="text-gray-300 hover:text-white transition"
            >
              Dashboard
            </button>

            <button
              onClick={() => navigate("/history")}
              className="text-gray-300 hover:text-white transition"
            >
              History
            </button>

            {user && (
              <span className="text-gray-500 text-sm">
                {user.name || user.email}
              </span>
            )}

            <button
              onClick={handleLogout}
              className="text-red-400 hover:text-red-300 transition"
            >
              Logout
            </button>

          </div>

        </div>

      </nav>

      {/* ======================================================
          MAIN
      ====================================================== */}

      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* ====================================================
            HEADER
        ==================================================== */}

        <div className="mb-8">

          <h1 className="text-4xl md:text-5xl font-bold">
            Code Analyzer
          </h1>

          <p className="text-gray-400 text-lg mt-3">
            Analyze your code for bugs, security issues,
            quality problems, and improvements.
          </p>

        </div>

        {/* ====================================================
            INPUT CARD
        ==================================================== */}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">

            <div>

              <h2 className="text-xl font-bold">
                Enter Your Code
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Paste your source code below.
              </p>

            </div>

            {/* Language */}

            <div className="flex items-center gap-3">

              <label className="text-gray-400 text-sm">
                Language
              </label>

              <select
                value={language}
                onChange={(e) =>
                  setLanguage(e.target.value)
                }
                disabled={loading}
                className="bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white outline-none focus:border-blue-500"
              >
                <option>JavaScript</option>
                <option>TypeScript</option>
                <option>Python</option>
                <option>Java</option>
                <option>C++</option>
                <option>C</option>
                <option>PHP</option>
                <option>Go</option>
              </select>

            </div>

          </div>

          {/* CODE TEXTAREA */}

          <textarea
            value={code}
            onChange={(e) =>
              setCode(e.target.value)
            }
            placeholder={`Paste your ${language} code here...`}
            disabled={loading}
            spellCheck={false}
            className="w-full h-80 bg-slate-950 border border-slate-700 rounded-xl p-5 text-gray-200 font-mono text-sm leading-6 outline-none resize-y focus:border-blue-500"
          />

          {/* ERROR */}

          {error && (
            <div className="mt-5 bg-red-950/40 border border-red-800 rounded-lg p-4">

              <p className="text-red-400">
                Warning: {error}
              </p>

            </div>
          )}

          {/* ANALYZE BUTTON */}

          <div className="flex justify-end mt-5">

            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900 disabled:cursor-not-allowed px-7 py-3 rounded-xl font-semibold transition"
            >
              {loading
                ? "Analyzing..."
                : "Analyze Code"}
            </button>

          </div>

        </div>

        {/* ====================================================
            LOADING
        ==================================================== */}

        {loading && (

          <div className="mt-8 bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center">

            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />

            <h2 className="text-2xl font-bold mt-5">
              Analyzing Your Code
            </h2>

            <p className="text-gray-500 mt-2">
              AI is reviewing your code. This may take a few seconds.
            </p>

          </div>

        )}

        {/* ====================================================
            RESULTS
        ==================================================== */}

        {result && !loading && (

          <div className="mt-10 space-y-7">

            {/* ==================================================
                RESULT HEADER
            ================================================== */}

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

              <div>

                <h2 className="text-3xl font-bold">
                  Analysis Results
                </h2>

                <p className="text-gray-500 mt-1">
                  {result.language || language} code analysis completed.
                </p>

              </div>

              <button
                onClick={() =>
                  navigate(`/analysis/${result.id}`)
                }
                className="bg-slate-800 hover:bg-slate-700 px-5 py-3 rounded-xl font-semibold"
              >
                View Full Analysis
              </button>

            </div>

            {/* ==================================================
                SCORE + STATS
            ================================================== */}

            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

              {/* QUALITY */}

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

                <p className="text-gray-500 text-sm">
                  Quality Score
                </p>

                <p className="text-5xl font-bold text-blue-400 mt-3">
                  {qualityScore}

                  <span className="text-xl text-gray-500">
                    /100
                  </span>
                </p>

                <p className="text-gray-400 mt-2">
                  {getQualityLabel(qualityScore)}
                </p>

              </div>

              {/* BUGS */}

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

                <p className="text-gray-500 text-sm">
                  Bugs Detected
                </p>

                <p className="text-5xl font-bold text-red-400 mt-3">
                  {Number(result.bugsDetected) || 0}
                </p>

                <p className="text-gray-500 mt-2">
                  Potential code problems
                </p>

              </div>

              {/* SECURITY */}

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

                <p className="text-gray-500 text-sm">
                  Security Issues
                </p>

                <p className="text-5xl font-bold text-yellow-400 mt-3">
                  {Number(result.securityIssues) || 0}
                </p>

                <p className="text-gray-500 mt-2">
                  Vulnerabilities detected
                </p>

              </div>

              {/* LINES */}

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

                <p className="text-gray-500 text-sm">
                  Lines of Code
                </p>

                <p className="text-5xl font-bold text-emerald-400 mt-3">
                  {Number(result.totalLines) || 0}
                </p>

                <p className="text-gray-500 mt-2">
                  Source code lines
                </p>

              </div>

            </div>

            {/* ==================================================
                AI REVIEW
            ================================================== */}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7">

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">

                <div>

                  <h2 className="text-2xl font-bold">
                    AI Code Review
                  </h2>

                  <p className="text-gray-500 mt-1">
                    AI-powered analysis of your code.
                  </p>

                </div>

                <span
                  className={`px-3 py-1 rounded-full text-sm w-fit ${
                    result.aiStatus === "success"
                      ? "bg-emerald-950 text-emerald-400 border border-emerald-800"
                      : "bg-yellow-950 text-yellow-400 border border-yellow-800"
                  }`}
                >
                  {result.aiStatus === "success"
                    ? "AI Analysis"
                    : "Local Analysis"}
                </span>

              </div>

              {/* SUMMARY */}

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 mb-5">

                <h3 className="font-semibold text-blue-400 mb-2">
                  Summary
                </h3>

                <p className="text-gray-300 leading-7 whitespace-pre-line">
                  {result.aiSummary ||
                    "Analysis completed successfully."}
                </p>

              </div>

              {/* DETAILED REVIEW */}

              {result.aiAnalysis && (

                <div>

                  <h3 className="font-semibold text-gray-300 mb-3">
                    Detailed Review
                  </h3>

                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 overflow-x-auto">

                    <pre className="text-gray-300 whitespace-pre-wrap font-sans leading-7 text-sm">
                      {result.aiAnalysis}
                    </pre>

                  </div>

                </div>

              )}

            </div>

            {/* ==================================================
                ISSUES
            ================================================== */}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7">

              <h2 className="text-2xl font-bold">
                Issues Detected
              </h2>

              <p className="text-gray-500 mt-1 mb-5">
                Problems identified during code analysis.
              </p>

              {!result.issues ||
              result.issues.length === 0 ? (

                <div className="bg-emerald-950/30 border border-emerald-900 rounded-xl p-5">

                  <p className="text-emerald-400">
                    No major issues found.
                  </p>

                </div>

              ) : (

                <div className="space-y-3">

                  {result.issues.map(
                    (issue, index) => (

                      <div
                        key={index}
                        className="bg-slate-950 border border-slate-800 rounded-xl p-4"
                      >

                        <div className="flex gap-3">

                          <span className="text-red-400 font-bold">
                            {index + 1}.
                          </span>

                          <p className="text-gray-300 leading-6">
                            {issue}
                          </p>

                        </div>

                      </div>

                    )
                  )}

                </div>

              )}

            </div>

            {/* ==================================================
                SUGGESTIONS
            ================================================== */}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7">

              <h2 className="text-2xl font-bold">
                Improvement Suggestions
              </h2>

              <p className="text-gray-500 mt-1 mb-5">
                Recommended improvements for better code quality.
              </p>

              {!result.suggestions ||
              result.suggestions.length === 0 ? (

                <p className="text-gray-500">
                  No suggestions available.
                </p>

              ) : (

                <div className="grid md:grid-cols-2 gap-4">

                  {result.suggestions.map(
                    (suggestion, index) => (

                      <div
                        key={index}
                        className="bg-slate-950 border border-slate-800 rounded-xl p-5"
                      >

                        <div className="flex gap-3">

                          <span className="text-blue-400 font-bold">
                            {index + 1}.
                          </span>

                          <p className="text-gray-300 leading-6">
                            {suggestion}
                          </p>

                        </div>

                      </div>

                    )
                  )}

                </div>

              )}

            </div>

            {/* ==================================================
                TEST CASES
            ================================================== */}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7">

              <h2 className="text-2xl font-bold">
                Generated Test Cases
              </h2>

              <p className="text-gray-500 mt-1 mb-5">
                Suggested tests generated from your code.
              </p>

              {!result.testCases ||
              result.testCases.length === 0 ? (

                <p className="text-gray-500">
                  No test cases available.
                </p>

              ) : (

                <div className="space-y-3">

                  {result.testCases.map(
                    (testCase, index) => (

                      <div
                        key={index}
                        className="bg-slate-950 border border-slate-800 rounded-xl p-4"
                      >

                        <div className="flex gap-3">

                          <span className="text-purple-400 font-bold">
                            Test {index + 1}
                          </span>

                          <p className="text-gray-300 leading-6">
                            {testCase}
                          </p>

                        </div>

                      </div>

                    )
                  )}

                </div>

              )}

            </div>

            {/* ==================================================
                CODE INFORMATION
            ================================================== */}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7">

              <h2 className="text-2xl font-bold mb-5">
                Code Information
              </h2>

              <div className="grid md:grid-cols-3 gap-4">

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">

                  <p className="text-gray-500 text-sm">
                    Language
                  </p>

                  <p className="text-lg font-semibold mt-1 text-blue-400">
                    {result.language || language}
                  </p>

                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">

                  <p className="text-gray-500 text-sm">
                    Lines
                  </p>

                  <p className="text-lg font-semibold mt-1">
                    {Number(result.totalLines) || 0}
                  </p>

                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">

                  <p className="text-gray-500 text-sm">
                    Characters
                  </p>

                  <p className="text-lg font-semibold mt-1">
                    {Number(result.totalCharacters) || 0}
                  </p>

                </div>

              </div>

            </div>

            {/* ==================================================
                SOURCE CODE
            ================================================== */}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7">

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">

                <div>

                  <h2 className="text-2xl font-bold">
                    Analyzed Source Code
                  </h2>

                  <p className="text-gray-500 mt-1">
                    Source code submitted for this analysis.
                  </p>

                </div>

                <span className="text-sm text-gray-500">
                  {result.language || language}
                </span>

              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">

                <pre className="p-6 overflow-x-auto text-gray-300 text-sm leading-7 font-mono whitespace-pre-wrap">
                  <code>
                    {result.code || code || "Source code unavailable."}
                  </code>
                </pre>

              </div>

            </div>

            {/* ==================================================
                BOTTOM ACTIONS
            ================================================== */}

            <div className="flex flex-col sm:flex-row justify-center gap-4 py-12">

              <button
                onClick={() => {
                  setResult(null);
                  setCode("");
                  setError("");
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }}
                className="bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-xl font-semibold transition"
              >
                Analyze New Code
              </button>

              <button
                onClick={() =>
                  navigate("/dashboard")
                }
                className="bg-slate-800 hover:bg-slate-700 px-7 py-3 rounded-xl font-semibold transition"
              >
                Dashboard
              </button>

              <button
                onClick={() =>
                  navigate("/history")
                }
                className="bg-slate-800 hover:bg-slate-700 px-7 py-3 rounded-xl font-semibold transition"
              >
                History
              </button>

            </div>

          </div>

        )}

      </main>

    </div>
  );
}

export default Analyzer;