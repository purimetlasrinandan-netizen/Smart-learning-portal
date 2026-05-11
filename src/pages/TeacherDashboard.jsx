import React, { useState } from 'react';
import { useAssignments } from '../context/AssignmentContext';
import { useAuth } from '../context/AuthContext';
import AssignmentCard from '../components/AssignmentCard';

const TeacherDashboard = () => {
  const { assignments, addAssignment, loading } = useAssignments();
  const { user } = useAuth();
  
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    deadline: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addAssignment(formData);
      setShowForm(false);
      setFormData({ title: '', description: '', deadline: '' });
    } catch (error) {
      alert('Failed to create assignment');
    } finally {
      setIsSubmitting(false);
    }
  };

  const departmentAssignments = assignments.filter(a => a.department === user?.department);

  return (
    <div className="container dashboard-layout">
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: '2rem' }}>Teacher Dashboard</h1>
          <p className="text-muted">Manage your <strong>{user?.department}</strong> assignments and evaluate students.</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Create Assignment'}
        </button>
      </div>

      {showForm && (
        <div className="card animate-fade-in" style={{ marginBottom: '2rem', borderLeft: '4px solid var(--primary)' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>New Assignment</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Title</label>
              <input 
                type="text" 
                className="form-control" 
                required
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea 
                className="form-control" 
                required
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Deadline</label>
              <input 
                type="date" 
                className="form-control" 
                required
                value={formData.deadline}
                onChange={(e) => setFormData({...formData, deadline: e.target.value})}
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Creating...' : 'Create Assignment'}
            </button>
          </form>
        </div>
      )}

      <h2>Your {user?.department} Assignments</h2>
      {loading ? (
        <p>Loading assignments...</p>
      ) : departmentAssignments.length === 0 ? (
        <div className="empty-state animate-fade-in">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto 1rem', opacity: 0.5 }}>
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10 9 9 9 8 9"/>
          </svg>
          <p>You haven't created any assignments for {user?.department} yet.</p>
        </div>
      ) : (
        <div className="grid">
          {departmentAssignments.map(assignment => (
            <AssignmentCard key={assignment.id} assignment={assignment} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TeacherDashboard;
