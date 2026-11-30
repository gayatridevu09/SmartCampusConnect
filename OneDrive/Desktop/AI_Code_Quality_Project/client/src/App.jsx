import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Analyzer from "./pages/Analyzer";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import AnalysisDetails from "./pages/AnalysisDetails";

import PrivateRoute from "./PrivateRoute";

function App() {
  return (
    <Routes>
      {/* =========================
          Public Routes
      ========================== */}

      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />


      {/* =========================
          Protected Routes
      ========================== */}

      {/* Analyzer */}
      <Route
        path="/analyzer"
        element={
          <PrivateRoute>
            <Analyzer />
          </PrivateRoute>
        }
      />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      {/* History */}
      <Route
        path="/history"
        element={
          <PrivateRoute>
            <History />
          </PrivateRoute>
        }
      />

      {/* Analysis Details */}
      <Route
        path="/analysis/:id"
        element={
          <PrivateRoute>
            <AnalysisDetails />
          </PrivateRoute>
        }
      />


      {/* =========================
          Unknown URL
      ========================== */}

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default App;