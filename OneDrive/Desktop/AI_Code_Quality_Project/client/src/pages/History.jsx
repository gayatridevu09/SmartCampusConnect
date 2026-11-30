import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/history"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to load history"
        );
      }

      setHistory(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("History error:", err);
      setError(
        err.message || "Failed to load history"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const deleteAnalysis = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this analysis?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/history/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to delete analysis"
        );
      }

      setHistory((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (err) {
      console.error("Delete error:", err);

      alert(
        err.message || "Failed to delete analysis"
      );
    }
  };

  const getQualityColor = (score) => {
    const value = Number(score) || 0;

    if (value >= 80) {
      return "text-green-400";
    }

    if (value >= 60) {
      return "text-yellow-400";
    }

    return "text-red-400";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* =====================================================
          NAVBAR
      ====================================================== */}

      <nav className="border-b border-slate-800 px-8 py-5">
        <div className="max-w-6xl mx-auto flex justify-between items-center">

          <Link
            to="/"
            className="text-2xl font-bold text-blue-400"
          >
            AI Code Quality Platform
          </Link>

          <div className="flex gap-6">

            <Link
              to="/"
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
              className="text-blue-400 font-semibold"
            >
              History
            </Link>

          </div>
        </div>
      </nav>

      {/* =====================================================
          MAIN
      ====================================================== */}

      <main className="max-w-6xl mx-auto px-6 py-10">

        {/* Header */}

        <div className="mb-8">

          <h1 className="text-4xl font-bold">
            Analysis History
          </h1>

          <p className="text-gray-400 mt-2">
            View your previous AI code quality analyses.
          </p>

        </div>

        {/* ===================================================
            LOADING
        ==================================================== */}

        {loading && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center">

            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

            <p className="text-gray-400 mt-4">
              Loading history...
            </p>

          </div>
        )}

        {/* ===================================================
            ERROR
        ==================================================== */}

        {!loading && error && (
          <div className="bg-red-950/30 border border-red-800 rounded-xl p-6">

            <p className="text-red-400">
              ⚠️ {error}
            </p>

            <button
              onClick={loadHistory}
              className="mt-4 bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg font-semibold"
            >
              Try Again
            </button>

          </div>
        )}

        {/* ===================================================
            EMPTY
        ==================================================== */}

        {!loading &&
          !error &&
          history.length === 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-10 text-center">

              <div className="text-5xl mb-5">
                📊
              </div>

              <h2 className="text-2xl font-bold">
                No Analysis Found
              </h2>

              <p className="text-gray-400 mt-2">
                Analyze some code first to see your
                analysis history here.
              </p>

              <Link
                to="/"
                className="inline-block mt-5 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
              >
                Analyze Code
              </Link>

            </div>
          )}

        {/* ===================================================
            HISTORY LIST
        ==================================================== */}

        {!loading &&
          !error &&
          history.length > 0 && (

            <div className="space-y-5">

              {history.map((item) => {

                const qualityScore =
                  Number(item.qualityScore) || 0;

                return (
                  <div
                    key={item._id}
                    className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition"
                  >

                    <div className="flex flex-col md:flex-row md:justify-between gap-6">

                      {/* =================================================
                          ANALYSIS INFORMATION
                      ================================================== */}

                      <div className="flex-1">

                        <div className="flex flex-wrap items-center gap-4">

                          <h2 className="text-xl font-bold">
                            {item.language || "Unknown"}
                          </h2>

                          <span className="text-sm text-gray-500">
                            {item.createdAt
                              ? new Date(
                                  item.createdAt
                                ).toLocaleString()
                              : "Unknown date"}
                          </span>

                        </div>

                        {/* Statistics */}

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">

                          {/* Quality */}

                          <div className="bg-slate-950 rounded-lg p-4">

                            <p className="text-gray-500 text-sm">
                              Quality
                            </p>

                            <p
                              className={`text-xl font-bold mt-1 ${getQualityColor(
                                qualityScore
                              )}`}
                            >
                              {qualityScore}/100
                            </p>

                          </div>

                          {/* Bugs */}

                          <div className="bg-slate-950 rounded-lg p-4">

                            <p className="text-gray-500 text-sm">
                              Bugs
                            </p>

                            <p className="text-red-400 text-xl font-bold mt-1">
                              {Number(
                                item.bugsDetected
                              ) || 0}
                            </p>

                          </div>

                          {/* Security */}

                          <div className="bg-slate-950 rounded-lg p-4">

                            <p className="text-gray-500 text-sm">
                              Security
                            </p>

                            <p className="text-yellow-400 text-xl font-bold mt-1">
                              {Number(
                                item.securityIssues
                              ) || 0}
                            </p>

                          </div>

                          {/* Lines */}

                          <div className="bg-slate-950 rounded-lg p-4">

                            <p className="text-gray-500 text-sm">
                              Lines
                            </p>

                            <p className="text-blue-400 text-xl font-bold mt-1">
                              {Number(
                                item.totalLines
                              ) || 0}
                            </p>

                          </div>

                        </div>

                      </div>

                      {/* =================================================
                          ACTION BUTTONS
                      ================================================== */}

                      <div className="flex md:flex-col gap-3 justify-center">

                        {/* IMPORTANT:
                            This sends the MongoDB _id to
                            /analysis/:id
                        */}

                        <Link
                          to={`/analysis/${item._id}`}
                          className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold text-center whitespace-nowrap transition"
                        >
                          View Full Analysis
                        </Link>

                        {/* Delete */}

                        <button
                          onClick={() =>
                            deleteAnalysis(item._id)
                          }
                          className="bg-red-600/20 hover:bg-red-600/40 text-red-400 border border-red-800 px-5 py-3 rounded-lg font-semibold transition"
                        >
                          Delete
                        </button>

                      </div>

                    </div>

                  </div>
                );
              })}

            </div>
          )}

      </main>
    </div>
  );
}

export default History;