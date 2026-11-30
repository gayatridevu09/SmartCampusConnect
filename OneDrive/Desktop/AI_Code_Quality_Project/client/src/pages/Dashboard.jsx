import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

const API_URL = "http://localhost:5000";

function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [dashboard, setDashboard] = useState({
    totalAnalyses: 0,
    averageQuality: 0,
    totalBugs: 0,
    totalSecurityIssues: 0,
    languageStatistics: [],
    recentAnalyses: [],
    qualityTrend: [],
    issuesTrend: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/dashboard`, {
        headers: token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {},
      });

      const data = await response.json();

      console.log("Dashboard API response:", data);

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.message ||
            `Dashboard request failed: ${response.status}`
        );
      }

      const averageQuality = Number(data.averageQuality);
      const totalAnalyses = Number(data.totalAnalyses);
      const totalBugs = Number(data.totalBugs);
      const totalSecurityIssues = Number(data.totalSecurityIssues);

      setDashboard({
        totalAnalyses: Number.isFinite(totalAnalyses)
          ? totalAnalyses
          : 0,

        averageQuality: Number.isFinite(averageQuality)
          ? Math.max(0, Math.min(100, averageQuality))
          : 0,

        totalBugs: Number.isFinite(totalBugs)
          ? totalBugs
          : 0,

        totalSecurityIssues: Number.isFinite(totalSecurityIssues)
          ? totalSecurityIssues
          : 0,

        languageStatistics: Array.isArray(data.languageStatistics)
          ? data.languageStatistics
          : [],

        recentAnalyses: Array.isArray(data.recentAnalyses)
          ? data.recentAnalyses
          : [],

        qualityTrend: Array.isArray(data.qualityTrend)
          ? data.qualityTrend
          : [],

        issuesTrend: Array.isArray(data.issuesTrend)
          ? data.issuesTrend
          : [],
      });
    } catch (err) {
      console.error("Dashboard error:", err);

      setError(
        err.message || "Unable to load dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const qualityScore =
    Number(dashboard.averageQuality) || 0;

  const getQualityMessage = (score) => {
    if (score >= 90) {
      return "Excellent code quality! Your code is clean and well maintained.";
    }

    if (score >= 80) {
      return "Good code quality. Only a few improvements are needed.";
    }

    if (score >= 70) {
      return "Fairly good code quality. Some improvements are recommended.";
    }

    if (score >= 50) {
      return "Needs improvement. Review the detected issues carefully.";
    }

    return "Poor code quality. Significant improvements are recommended.";
  };

  const radius = 78;
  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference -
    (qualityScore / 100) * circumference;

  /* Loading */
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-5" />

          <h2 className="text-2xl font-bold">
            Loading Dashboard
          </h2>

          <p className="text-gray-400 mt-2">
            Fetching your analysis statistics...
          </p>
        </div>
      </div>
    );
  }

  /* Error */
  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <nav className="border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-6 py-5">
            <button
              onClick={() => navigate("/")}
              className="text-2xl font-bold text-blue-400"
            >
              AI Code Quality
            </button>
          </div>
        </nav>

        <div className="max-w-3xl mx-auto px-6 py-20">
          <div className="bg-red-950/40 border border-red-800 rounded-2xl p-8 text-center">

            <div className="text-5xl mb-5">
              ⚠️
            </div>

            <h1 className="text-3xl font-bold text-red-400">
              Dashboard Error
            </h1>

            <p className="text-gray-300 mt-4">
              {error}
            </p>

            <div className="flex justify-center gap-4 mt-7">

              <button
                onClick={fetchDashboard}
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
              >
                🔄 Try Again
              </button>

              <button
                onClick={() => navigate("/analyzer")}
                className="bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-lg font-semibold"
              >
                Analyzer
              </button>

            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* ================= NAVBAR ================= */}

      <nav className="border-b border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 py-5">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

            {/* Logo */}

            <button
              onClick={() => navigate("/")}
              className="text-2xl font-bold text-blue-400 text-left"
            >
              AI Code Quality
            </button>

            {/* Navigation */}

            <div className="flex flex-wrap items-center gap-6">

              <button
                onClick={() => navigate("/analyzer")}
                className="text-gray-300 hover:text-blue-400 transition font-medium"
              >
                Analyzer
              </button>

              <button
                onClick={() => navigate("/dashboard")}
                className="text-blue-400 font-semibold"
              >
                Dashboard
              </button>

              <button
                onClick={() => navigate("/history")}
                className="text-gray-300 hover:text-white transition font-medium"
              >
                History
              </button>

              <button
                onClick={handleLogout}
                className="text-red-400 hover:text-red-300 transition font-medium"
              >
                Logout
              </button>

            </div>
          </div>
        </div>
      </nav>

      {/* ================= MAIN ================= */}

      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">

          <div>

            <p className="text-blue-400 font-medium mb-2">
              Welcome{user?.name ? `, ${user.name}` : ""}
            </p>

            <h1 className="text-4xl md:text-5xl font-bold">
              Dashboard
            </h1>

            <p className="text-gray-400 text-lg mt-3">
              Monitor your code quality and analysis statistics.
            </p>

          </div>

          <div className="flex flex-wrap gap-3">

            <button
              onClick={() => navigate("/analyzer")}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition"
            >
              🔍 Analyze Code
            </button>

            <button
              onClick={fetchDashboard}
              className="bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-xl font-semibold transition"
            >
              🔄 Refresh
            </button>

          </div>
        </div>

        {/* ================= STATISTICS ================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          {/* Total Analyses */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <div className="flex items-center justify-between">

              <p className="text-gray-400">
                Total Analyses
              </p>

              <span className="text-3xl">
                📋
              </span>

            </div>

            <p className="text-blue-400 text-5xl font-bold mt-5">
              {dashboard.totalAnalyses}
            </p>

            <p className="text-gray-500 mt-2">
              Code reviews completed
            </p>

          </div>

          {/* Average Quality */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <div className="flex items-center justify-between">

              <p className="text-gray-400">
                Average Quality
              </p>

              <span className="text-3xl">
                ⭐
              </span>

            </div>

            <p className="text-emerald-400 text-5xl font-bold mt-5">
              {qualityScore}
            </p>

            <p className="text-gray-500 mt-2">
              Out of 100
            </p>

          </div>

          {/* Bugs */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <div className="flex items-center justify-between">

              <p className="text-gray-400">
                Bugs Detected
              </p>

              <span className="text-3xl">
                🐛
              </span>

            </div>

            <p className="text-red-400 text-5xl font-bold mt-5">
              {dashboard.totalBugs}
            </p>

            <p className="text-gray-500 mt-2">
              Issues found
            </p>

          </div>

          {/* Security */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <div className="flex items-center justify-between">

              <p className="text-gray-400">
                Security Issues
              </p>

              <span className="text-3xl">
                🛡️
              </span>

            </div>

            <p className="text-yellow-400 text-5xl font-bold mt-5">
              {dashboard.totalSecurityIssues}
            </p>

            <p className="text-gray-500 mt-2">
              Security vulnerabilities
            </p>

          </div>

        </div>

        {/* ================= QUALITY + ISSUES ================= */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

          {/* Quality Score */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7">

            <h2 className="text-2xl font-bold">
              Code Quality
            </h2>

            <p className="text-gray-500 mt-2">
              Average quality score across your analyses.
            </p>

            <div className="flex flex-col items-center justify-center py-8">

              <div className="relative w-52 h-52">

                <svg
                  className="w-52 h-52 -rotate-90"
                  viewBox="0 0 200 200"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="14"
                    fill="transparent"
                    className="text-slate-800"
                  />

                  <circle
                    cx="100"
                    cy="100"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="14"
                    fill="transparent"
                    strokeLinecap="round"
                    className="text-blue-500"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">

                  <span className="text-5xl font-bold">
                    {qualityScore}
                  </span>

                  <span className="text-gray-500">
                    / 100
                  </span>

                </div>

              </div>

              <p className="text-gray-400 text-center max-w-md mt-5">
                {getQualityMessage(qualityScore)}
              </p>

            </div>

          </div>

          {/* Issues Overview */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7">

            <h2 className="text-2xl font-bold">
              Issues Overview
            </h2>

            <p className="text-gray-500 mt-2 mb-6">
              Bugs and security issues detected in your analyses.
            </p>

            {dashboard.issuesTrend.length === 0 ? (

              <div className="h-48 flex items-center justify-center text-gray-500">
                No issue data available.
              </div>

            ) : (

              <div className="space-y-4 max-h-80 overflow-y-auto pr-2">

                {dashboard.issuesTrend.map(
                  (item, index) => {

                    const bugs =
                      Number(item.bugsDetected) || 0;

                    const security =
                      Number(item.securityIssues) || 0;

                    return (
                      <div
                        key={item._id || index}
                        className="bg-slate-950 border border-slate-800 rounded-xl p-5"
                      >

                        <p className="text-gray-400 text-sm mb-3">
                          Analysis {index + 1}
                        </p>

                        <div className="grid grid-cols-2 gap-5">

                          <div>
                            <p className="text-gray-500 text-sm">
                              Bugs
                            </p>

                            <p className="text-red-400 text-2xl font-bold">
                              {bugs}
                            </p>
                          </div>

                          <div>
                            <p className="text-gray-500 text-sm">
                              Security
                            </p>

                            <p className="text-yellow-400 text-2xl font-bold">
                              {security}
                            </p>
                          </div>

                        </div>

                      </div>
                    );
                  }
                )}

              </div>
            )}

          </div>

        </div>

        {/* ================= LANGUAGE STATISTICS ================= */}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 mt-8">

          <h2 className="text-2xl font-bold">
            💻 Language Statistics
          </h2>

          <p className="text-gray-500 mt-2 mb-6">
            Programming languages used in your analyses.
          </p>

          {dashboard.languageStatistics.length === 0 ? (

            <div className="bg-slate-950 rounded-xl p-6 text-center">
              <p className="text-gray-500">
                No language statistics available.
              </p>
            </div>

          ) : (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

              {dashboard.languageStatistics.map(
                (item, index) => (

                  <div
                    key={index}
                    className="bg-slate-950 border border-slate-800 rounded-xl p-5"
                  >

                    <p className="text-gray-400">
                      {item.language || "Unknown"}
                    </p>

                    <p className="text-blue-400 text-3xl font-bold mt-2">
                      {Number(item.count) || 0}
                    </p>

                    <p className="text-gray-600">
                      analyses
                    </p>

                  </div>

                )
              )}

            </div>

          )}

        </div>

        {/* ================= RECENT ANALYSES ================= */}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 mt-8">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

            <div>
              <h2 className="text-2xl font-bold">
                🕒 Recent Analyses
              </h2>

              <p className="text-gray-500 mt-2">
                Your latest code analysis results.
              </p>
            </div>

            <button
              onClick={() => navigate("/history")}
              className="text-blue-400 hover:text-blue-300 font-semibold"
            >
              View All →
            </button>

          </div>

          {dashboard.recentAnalyses.length === 0 ? (

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-8 text-center">

              <p className="text-gray-500">
                No analyses found.
              </p>

              <button
                onClick={() => navigate("/analyzer")}
                className="mt-5 bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-lg font-semibold"
              >
                Analyze Your First Code
              </button>

            </div>

          ) : (

            <div className="space-y-4">

              {dashboard.recentAnalyses.map(
                (item, index) => {

                  const score = Math.max(
                    0,
                    Math.min(
                      100,
                      Number(item.qualityScore) || 0
                    )
                  );

                  return (
                    <div
                      key={item._id || index}
                      className="bg-slate-950 border border-slate-800 rounded-xl p-5"
                    >

                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                        {/* Analysis info */}

                        <div>

                          <p className="text-lg font-semibold">
                            {item.language || "Unknown"} Analysis
                          </p>

                          <p className="text-gray-500 text-sm mt-1">
                            {item.createdAt
                              ? new Date(
                                  item.createdAt
                                ).toLocaleString()
                              : "Unknown date"}
                          </p>

                        </div>

                        {/* Stats */}

                        <div className="flex flex-wrap items-center gap-6">

                          <div>
                            <p className="text-gray-500 text-sm">
                              Bugs
                            </p>

                            <p className="text-red-400 font-bold text-lg">
                              {Number(item.bugsDetected) || 0}
                            </p>
                          </div>

                          <div>
                            <p className="text-gray-500 text-sm">
                              Security
                            </p>

                            <p className="text-yellow-400 font-bold text-lg">
                              {Number(item.securityIssues) || 0}
                            </p>
                          </div>

                          <div>
                            <p className="text-gray-500 text-sm">
                              Quality
                            </p>

                            <p className="text-emerald-400 text-xl font-bold">
                              {score}/100
                            </p>
                          </div>

                          <button
                            onClick={() =>
                              navigate(
                                `/analysis/${item._id}`
                              )
                            }
                            className="bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-lg font-semibold transition"
                          >
                            View
                          </button>

                        </div>

                      </div>

                    </div>
                  );
                }
              )}

            </div>

          )}

        </div>

        {/* ================= QUICK ACTIONS ================= */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

          <button
            onClick={() => navigate("/analyzer")}
            className="text-left bg-blue-600 hover:bg-blue-700 rounded-2xl p-6 transition"
          >
            <div className="text-3xl mb-4">
              🔍
            </div>

            <h3 className="text-xl font-bold">
              Analyze Code
            </h3>

            <p className="text-blue-100 mt-2">
              Start a new AI-powered code review.
            </p>
          </button>

          <button
            onClick={() => navigate("/history")}
            className="text-left bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-2xl p-6 transition"
          >
            <div className="text-3xl mb-4">
              📜
            </div>

            <h3 className="text-xl font-bold">
              Analysis History
            </h3>

            <p className="text-gray-400 mt-2">
              View all your previous code analyses.
            </p>
          </button>

          <button
            onClick={() => navigate("/")}
            className="text-left bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-2xl p-6 transition"
          >
            <div className="text-3xl mb-4">
              🏠
            </div>

            <h3 className="text-xl font-bold">
              Home
            </h3>

            <p className="text-gray-400 mt-2">
              Return to the platform home page.
            </p>
          </button>

        </div>

      </main>
    </div>
  );
}

export default Dashboard;