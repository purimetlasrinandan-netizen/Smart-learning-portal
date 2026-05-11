import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';
import AssignmentDetails from './pages/AssignmentDetails';

import { AuthProvider } from './context/AuthContext';
import { AssignmentProvider } from './context/AssignmentContext';

function App() {
  return (
    <AuthProvider>
      <AssignmentProvider>
        <Router>
          <div className="app-container">
            <Navbar />
            <Routes>
              {/* Public Route */}
              <Route path="/login" element={<Login />} />
              
              {/* Default Redirect */}
              <Route path="/" element={<Navigate to="/login" replace />} />

              {/* Protected Teacher Routes */}
              <Route element={<ProtectedRoute allowedRole="teacher" />}>
                <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
              </Route>

              {/* Protected Student Routes */}
              <Route element={<ProtectedRoute allowedRole="student" />}>
                <Route path="/student/dashboard" element={<StudentDashboard />} />
              </Route>
              
              {/* Shared Protected Route */}
              <Route element={<ProtectedRoute />}>
                <Route path="/assignment/:id" element={<AssignmentDetails />} />
              </Route>
              
            </Routes>
          </div>
        </Router>
      </AssignmentProvider>
    </AuthProvider>
  );
}

export default App;
