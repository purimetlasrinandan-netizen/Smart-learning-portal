import React from 'react';
import { useAssignments } from '../context/AssignmentContext';
import AssignmentCard from '../components/AssignmentCard';

const StudentDashboard = () => {
  const { assignments, loading } = useAssignments();

  return (
    <div className="container dashboard-layout">
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: '2rem' }}>Student Dashboard</h1>
          <p className="text-muted">View and submit your course assignments.</p>
        </div>
      </div>

      <h2>Available Assignments</h2>
      {loading ? (
        <p>Loading assignments...</p>
      ) : assignments.length === 0 ? (
        <div className="empty-state animate-fade-in">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto 1rem', opacity: 0.5 }}>
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10 9 9 9 8 9"/>
          </svg>
          <p>No assignments available at the moment.</p>
        </div>
      ) : (
        <div className="grid">
          {assignments.map(assignment => (
            <AssignmentCard key={assignment.id} assignment={assignment} />
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
