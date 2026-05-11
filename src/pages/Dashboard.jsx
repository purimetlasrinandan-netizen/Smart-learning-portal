import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

const Dashboard = () => {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submissions, setSubmissions] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await api.getAssignments();
        setAssignments(data);

        if (user.role === 'Student') {
          const subs = await api.getSubmissionsByStudent(user.id);
          setSubmissions(subs);
        }
      } catch (err) {
        setError('Failed to fetch data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  const handleSubmitAssignment = async (assignmentId) => {
    try {
      // Mock submitting a dummy URL
      const fileUrl = 'https://github.com/student/submission-' + assignmentId;
      const newSubmission = await api.submitAssignment(assignmentId, user.id, fileUrl);
      setSubmissions([...submissions, newSubmission]);
      alert('Assignment submitted successfully!');
    } catch (error) {
      alert(error.message);
    }
  };

  const getSubmissionStatus = (assignmentId) => {
    return submissions.find(s => s.assignmentId === assignmentId);
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h2>Welcome, {user.name}!</h2>
          <p className="text-muted">Here's your {user.role.toLowerCase()} dashboard.</p>
        </div>
      </div>

      {user.role === 'Teacher' && (
        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-title">Total Assignments</div>
            <div className="stat-value">{assignments.filter(a => a.teacherId === user.id).length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-title">Pending Grades</div>
            <div className="stat-value">3</div>
          </div>
        </div>
      )}

      {user.role === 'Student' && (
        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-title">Completed Assignments</div>
            <div className="stat-value">{submissions.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-title">Pending Tasks</div>
            <div className="stat-value">{assignments.length - submissions.length}</div>
          </div>
        </div>
      )}

      <h3 className="mb-4">
        {user.role === 'Teacher' ? 'Your Posted Assignments' : 'Available Assignments'}
      </h3>

      <div className="grid-list">
        {assignments.length === 0 ? (
          <p className="text-muted">No assignments found.</p>
        ) : (
          assignments.map((assignment) => {
            const submission = user.role === 'Student' ? getSubmissionStatus(assignment.id) : null;

            return (
              <div key={assignment.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h4 className="card-title">{assignment.title}</h4>
                  {submission && (
                    <span className={`badge ${submission.status === 'Graded' ? 'badge-success' : 'badge-pending'}`}>
                      {submission.status}
                    </span>
                  )}
                </div>
                <p className="card-text">{assignment.description}</p>
                <div className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '1rem' }}>
                  <strong>Deadline:</strong> {new Date(assignment.deadline).toLocaleDateString()}
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                  <a href={assignment.url} target="_blank" rel="noreferrer" className="btn btn-secondary">
                    View Materials
                  </a>

                  {user.role === 'Student' && !submission && (
                    <button
                      onClick={() => handleSubmitAssignment(assignment.id)}
                      className="btn btn-primary"
                    >
                      Submit Now
                    </button>
                  )}

                  {submission?.grade && (
                    <div style={{ marginTop: '0.5rem', width: '100%' }}>
                      <strong>Grade: {submission.grade}</strong>
                      <p className="text-muted" style={{ fontSize: '0.875rem' }}>{submission.remarks}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Dashboard;
