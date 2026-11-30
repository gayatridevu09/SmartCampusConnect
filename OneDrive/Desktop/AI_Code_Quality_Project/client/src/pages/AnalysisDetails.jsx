import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const API_URL = "http://localhost:5000";

function AnalysisDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        const response = await fetch(
          `${API_URL}/history/${id}`,
          {
            headers: token
              ? {
                  Authorization: `Bearer ${token}`,
                }
              : {},
          }
        );

        const data = await response.json();

        console.log("Analysis response:", data);

        if (!response.ok) {
          throw new Error(
            data.error || "Failed to load analysis"
          );
        }

        setAnalysis(data);
      } catch (err) {
        console.error("Analysis details error:", err);

        setError(
          err.message || "Failed to load analysis"
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchAnalysis();
    } else {
      setError("Analysis ID is missing.");
      setLoading(false);
    }
  }, [id]);

  // ------------------------------------------------------------
  // HELPERS
  // ------------------------------------------------------------

  const getQualityLabel = (score) => {
    if (score >= 90) return "Excellent";
    if (score >= 80) return "Good";
    if (score >= 70) return "Fair";
    if (score >= 50) return "Needs Improvement";
    return "Poor";
  };

  const getQualityColor = (score) => {
    if (score >= 80) return "text-emerald-400";
    if (score >= 60) return "text-yellow-400";
    return "text-red-400";
  };

  const getStatusColor = (status) => {
    if (status === "success") {
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
    }

    return "bg-yellow-500/10 text-yellow-400 border-yellow-500/30";
  };

  const cleanList = (value) => {
    if (Array.isArray(value)) {
      return value.filter(
        (item) =>
          item !== null &&
          item !== undefined &&
          String(item).trim() !== ""
      );
    }

    if (typeof value === "string") {
      return value
        .split("\n")
        .map((item) =>
          item
            .replace(/^[-*•]\s*/, "")
            .replace(/^\d+[.)]\s*/, "")
            .trim()
        )
        .filter(Boolean);
    }

    return [];
  };

  // ------------------------------------------------------------
  // LOADING
  // ------------------------------------------------------------

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />

          <h2 className="text-xl font-semibold mt-5">
            Loading Analysis
          </h2>

          <p className="text-gray-400 mt-2">
            Fetching your complete analysis results...
          </p>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------
  // ERROR
  // ------------------------------------------------------------

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <nav className="border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
            <Link
              to="/"
              className="text-2xl font-bold text-blue-400"
            >
              AI Code Quality
            </Link>

            <div className="flex gap-5">
              <Link
                to="/analyzer"
                className="text-gray-300 hover:text-white"
              >
                Analyzer
              </Link>

              <Link
                to="/dashboard"
                className="text-gray-300 hover:text-white"
              >
                Dashboard
              </Link>

              <Link
                to="/history"
                className="text-gray-300 hover:text-white"
              >
                History
              </Link>
            </div>
          </div>
        </nav>

        <main className="max-w-4xl mx-auto px-6 py-20">
          <div className="bg-slate-900 border border-red-800 rounded-2xl p-10 text-center">
            <div className="text-5xl mb-5">
              ⚠️
            </div>

            <h1 className="text-3xl font-bold text-red-400">
              Failed to Load Analysis
            </h1>

            <p className="text-gray-400 mt-4">
              {error}
            </p>

            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={() => window.location.reload()}
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
              >
                🔄 Try Again
              </button>

              <button
                onClick={() => navigate("/history")}
                className="bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-lg font-semibold"
              >
                ← History
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!analysis) {
    return null;
  }

  // ------------------------------------------------------------
  // DATA
  // ------------------------------------------------------------

  const qualityScore = Math.max(
    0,
    Math.min(
      100,
      Number(analysis.qualityScore) || 0
    )
  );

  const bugsDetected =
    Number(analysis.bugsDetected) || 0;

  const securityIssues =
    Number(analysis.securityIssues) || 0;

  const totalLines =
    Number(analysis.totalLines) || 0;

  const totalCharacters =
    Number(analysis.totalCharacters) || 0;

  const issues = cleanList(analysis.issues);
  const suggestions = cleanList(
    analysis.suggestions
  );
  const testCases = cleanList(
    analysis.testCases
  );

  const aiSummary =
    analysis.aiSummary ||
    "AI analysis summary is not available.";

  const aiAnalysis =
    analysis.aiAnalysis ||
    "Detailed AI analysis is not available.";

  // ------------------------------------------------------------
  // PAGE
  // ------------------------------------------------------------

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* ======================================================
          NAVBAR
      ====================================================== */}

      <nav className="border-b border-slate-800 bg-slate-950/95">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <Link
            to="/"
            className="text-2xl font-bold text-blue-400"
          >
            AI Code Quality
          </Link>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/analyzer"
              className="text-gray-300 hover:text-white transition"
            >
              Analyzer
            </Link>

            <Link
              to="/dashboard"
              className="text-gray-300 hover:text-white transition"
            >
              Dashboard
            </Link>

            <Link
              to="/history"
              className="text-gray-300 hover:text-white transition"
            >
              History
            </Link>
          </div>
        </div>
      </nav>

      {/* ======================================================
          MAIN
      ====================================================== */}

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">
          <div>
            <p className="text-blue-400 font-semibold mb-2">
              Analysis Results
            </p>

            <h1 className="text-4xl md:text-5xl font-bold">
              Code Analysis
            </h1>

            <p className="text-gray-400 mt-3">
              {analysis.language || "Code"} analysis completed.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate("/analyzer")}
              className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl font-semibold transition"
            >
              ← Analyze More Code
            </button>

            <button
              onClick={() => navigate("/history")}
              className="bg-slate-800 hover:bg-slate-700 px-5 py-3 rounded-xl font-semibold transition"
            >
              View History →
            </button>
          </div>
        </div>

        {/* ====================================================
            STATISTICS
        ==================================================== */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {/* Quality */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7">
            <p className="text-gray-400">
              Quality Score
            </p>

            <div className="flex items-end gap-1 mt-4">
              <span
                className={`text-5xl font-bold ${getQualityColor(
                  qualityScore
                )}`}
              >
                {qualityScore}
              </span>

              <span className="text-gray-500 text-xl mb-1">
                /100
              </span>
            </div>

            <p className="text-gray-500 mt-3">
              {getQualityLabel(qualityScore)}
            </p>
          </div>

          {/* Bugs */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7">
            <p className="text-gray-400">
              Bugs Detected
            </p>

            <p className="text-5xl font-bold text-red-400 mt-4">
              {bugsDetected}
            </p>

            <p className="text-gray-500 mt-3">
              Potential code problems
            </p>
          </div>

          {/* Security */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7">
            <p className="text-gray-400">
              Security Issues
            </p>

            <p className="text-5xl font-bold text-yellow-400 mt-4">
              {securityIssues}
            </p>

            <p className="text-gray-500 mt-3">
              Vulnerabilities detected
            </p>
          </div>

          {/* Lines */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7">
            <p className="text-gray-400">
              Lines of Code
            </p>

            <p className="text-5xl font-bold text-emerald-400 mt-4">
              {totalLines}
            </p>

            <p className="text-gray-500 mt-3">
              Source code lines
            </p>
          </div>
        </div>

        {/* ====================================================
            AI REVIEW
        ==================================================== */}

        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-7 mt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">
                🧠 AI Code Review
              </h2>

              <p className="text-gray-500 mt-2">
                AI-powered analysis of your code.
              </p>
            </div>

            <span
              className={`inline-flex items-center w-fit px-4 py-2 rounded-full border text-sm font-semibold ${getStatusColor(
                analysis.aiStatus
              )}`}
            >
              {analysis.aiStatus === "success"
                ? "AI Analysis"
                : "Local Analysis"}
            </span>
          </div>

          {/* Summary */}

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 mt-7">
            <h3 className="text-blue-400 font-semibold text-lg mb-3">
              Summary
            </h3>

            <p className="text-gray-300 leading-8 whitespace-pre-line">
              {aiSummary}
            </p>
          </div>

          {/* Detailed Review */}

          <div className="mt-7">
            <h3 className="text-xl font-semibold mb-4">
              Detailed Review
            </h3>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 overflow-x-auto">
              <pre className="whitespace-pre-wrap text-gray-300 leading-7 font-mono text-sm">
                {aiAnalysis}
              </pre>
            </div>
          </div>
        </section>

        {/* ====================================================
            ISSUES
        ==================================================== */}

        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-7 mt-8">
          <h2 className="text-2xl font-bold">
            🐛 Issues Detected
          </h2>

          <p className="text-gray-500 mt-2 mb-6">
            Problems identified during code analysis.
          </p>

          {issues.length === 0 ? (
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6">
              <p className="text-emerald-400 font-semibold">
                ✓ No major issues found
              </p>

              <p className="text-gray-400 mt-2">
                Your code passed the issue checks.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {issues.map((issue, index) => (
                <div
                  key={index}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-5"
                >
                  <div className="flex gap-4">
                    <span className="w-8 h-8 flex-shrink-0 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center font-bold">
                      {index + 1}
                    </span>

                    <p className="text-gray-300 leading-7">
                      {issue}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ====================================================
            SECURITY
        ==================================================== */}

        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-7 mt-8">
          <h2 className="text-2xl font-bold">
            🛡️ Security Analysis
          </h2>

          <p className="text-gray-500 mt-2 mb-6">
            Security vulnerabilities identified in your code.
          </p>

          {securityIssues === 0 ? (
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6">
              <p className="text-emerald-400 font-semibold">
                ✓ No security vulnerabilities detected
              </p>

              <p className="text-gray-400 mt-2">
                Your code passed the available security checks.
              </p>
            </div>
          ) : (
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-6">
              <p className="text-yellow-400 font-semibold">
                ⚠️ {securityIssues} security issue
                {securityIssues !== 1 ? "s" : ""} detected
              </p>

              <p className="text-gray-400 mt-2">
                Review the detailed AI analysis above for more information.
              </p>
            </div>
          )}
        </section>

        {/* ====================================================
            SUGGESTIONS
        ==================================================== */}

        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-7 mt-8">
          <h2 className="text-2xl font-bold">
            💡 Suggestions
          </h2>

          <p className="text-gray-500 mt-2 mb-6">
            Recommended improvements for your code.
          </p>

          {suggestions.length === 0 ? (
            <p className="text-gray-500">
              No suggestions available.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-5"
                >
                  <div className="flex gap-4">
                    <span className="text-blue-400 text-xl">
                      ✓
                    </span>

                    <p className="text-gray-300 leading-7">
                      {suggestion}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ====================================================
            TEST CASES
        ==================================================== */}

        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-7 mt-8">
          <h2 className="text-2xl font-bold">
            🧪 Generated Test Cases
          </h2>

          <p className="text-gray-500 mt-2 mb-6">
            Test scenarios generated from your code analysis.
          </p>

          {testCases.length === 0 ? (
            <p className="text-gray-500">
              No test cases available.
            </p>
          ) : (
            <div className="space-y-4">
              {testCases.map((testCase, index) => (
                <div
                  key={index}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-5"
                >
                  <div className="flex gap-4">
                    <span className="w-9 h-9 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold flex-shrink-0">
                      {index + 1}
                    </span>

                    <p className="text-gray-300 leading-7">
                      {testCase}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ====================================================
            CODE INFORMATION
        ==================================================== */}

        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-7 mt-8">
          <h2 className="text-2xl font-bold">
            📋 Code Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
              <p className="text-gray-500 text-sm">
                Programming Language
              </p>

              <p className="text-blue-400 text-xl font-semibold mt-2">
                {analysis.language || "Unknown"}
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
              <p className="text-gray-500 text-sm">
                Total Lines
              </p>

              <p className="text-white text-xl font-semibold mt-2">
                {totalLines}
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
              <p className="text-gray-500 text-sm">
                Total Characters
              </p>

              <p className="text-white text-xl font-semibold mt-2">
                {totalCharacters}
              </p>
            </div>
          </div>
        </section>

        {/* ====================================================
            SOURCE CODE
        ==================================================== */}

        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-7 mt-8">
          <h2 className="text-2xl font-bold">
            💻 Analyzed Code
          </h2>

          <p className="text-gray-500 mt-2 mb-6">
            Source code used for this analysis.
          </p>

          <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
            <pre className="p-6 overflow-x-auto text-gray-300 text-sm leading-7">
              <code>
                {analysis.code || "Source code unavailable."}
              </code>
            </pre>
          </div>
        </section>

        {/* ====================================================
            BOTTOM ACTIONS
        ==================================================== */}

        <div className="flex flex-col sm:flex-row justify-center gap-4 py-12">
          <button
            onClick={() => navigate("/analyzer")}
            className="bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-xl font-semibold transition"
          >
            🔍 Analyze New Code
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className="bg-slate-800 hover:bg-slate-700 px-7 py-3 rounded-xl font-semibold transition"
          >
            📊 Dashboard
          </button>

          <button
            onClick={() => navigate("/history")}
            className="bg-slate-800 hover:bg-slate-700 px-7 py-3 rounded-xl font-semibold transition"
          >
            🕒 History
          </button>
        </div>
      </main>
    </div>
  );
}

export default AnalysisDetails;