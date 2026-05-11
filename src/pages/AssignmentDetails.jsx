import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

const AssignmentDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [assignment, setAssignment] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Teacher state
  const [submissions, setSubmissions] = useState([]);
  const [gradingSubmissionId, setGradingSubmissionId] = useState(null);
  const [gradeData, setGradeData] = useState({ marks: '', grade: '', feedback: '' });

  // Student state
  const [mySubmission, setMySubmission] = useState(null);
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const assignData = await api.getAssignmentById(id);
        if (!assignData) {
          navigate(`/${user.role}/dashboard`);
          return;
        }
        setAssignment(assignData);

        if (user.role === 'teacher') {
          const subs = await api.getSubmissionsByAssignment(id);
          setSubmissions(subs);
        } else {
          const sub = await api.getStudentSubmission(id, user.id);
          setMySubmission(sub || null);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, user, navigate]);

  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;
    
    setSubmitting(true);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const fileData = {
            name: file.name,
            content: reader.result
          };
          const submission = await api.submitAssignment(id, user.id, fileData);
          setMySubmission(submission);
          setFile(null);
          setSubmitting(false);
          alert('Assignment submitted successfully!');
        } catch (error) {
          alert('Failed to submit assignment.');
          setSubmitting(false);
        }
      };
      reader.onerror = () => {
        setSubmitting(false);
        alert('Failed to read file.');
      };
      reader.readAsDataURL(file);
    } catch (error) {
      alert('Failed to process file.');
      setSubmitting(false);
    }
  };

  const handleGradeSubmit = async (e, submissionId) => {
    e.preventDefault();
    try {
      const updatedSubmission = await api.gradeSubmission(submissionId, gradeData);
      setSubmissions(submissions.map(s => s.id === submissionId ? updatedSubmission : s));
      setGradingSubmissionId(null);
      setGradeData({ marks: '', grade: '', feedback: '' });
      alert('Grade assigned successfully!');
    } catch (error) {
      alert('Failed to assign grade.');
    }
  };

  if (loading) return <div className="container dashboard-layout">Loading...</div>;
  if (!assignment) return <div className="container dashboard-layout">Assignment not found.</div>;

  return (
    <div className="container dashboard-layout">
      <button onClick={() => navigate(-1)} className="btn btn-outline" style={{ marginBottom: '2rem' }}>
        &larr; Back
      </button>

      <div className="card animate-fade-in" style={{ marginBottom: '2rem' }}>
        <h1 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>{assignment.title}</h1>
        <p className="text-muted" style={{ marginBottom: '1.5rem' }}>Deadline: {new Date(assignment.deadline).toLocaleDateString()}</p>
        <div style={{ whiteSpace: 'pre-wrap', backgroundColor: 'var(--bg-color)', padding: '1.5rem', borderRadius: 'var(--radius)' }}>
          {assignment.description}
        </div>
      </div>

      {user.role === 'student' && (
        <div className="card animate-fade-in">
          <h2 style={{ marginBottom: '1.5rem' }}>Your Submission</h2>
          
          {mySubmission ? (
            <div>
              <div style={{ marginBottom: '1.5rem' }}>
                <p><strong>File Uploaded:</strong> {mySubmission.fileName}</p>
                <p><strong>Submitted At:</strong> {new Date(mySubmission.submittedAt).toLocaleString()}</p>
              </div>

              {mySubmission.grade ? (
                <div style={{ padding: '1.5rem', backgroundColor: 'var(--bg-color)', borderLeft: '4px solid var(--success)', borderRadius: 'var(--radius)' }}>
                  <h3 style={{ color: 'var(--success)', marginBottom: '1rem' }}>Evaluation Results</h3>
                  <div className="grid">
                    <div><strong>Marks:</strong> {mySubmission.marks}</div>
                    <div><strong>Grade:</strong> {mySubmission.grade}</div>
                  </div>
                  <div style={{ marginTop: '1rem' }}>
                    <strong>Feedback:</strong>
                    <p className="text-muted">{mySubmission.feedback}</p>
                  </div>
                </div>
              ) : (
                <div className="badge badge-warning" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                  Pending Evaluation
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleStudentSubmit}>
              <div className="form-group">
                <label className="form-label">Upload File (PDF/DOCX)</label>
                <input 
                  type="file" 
                  accept=".pdf,.doc,.docx"
                  className="form-control"
                  onChange={(e) => setFile(e.target.files[0])}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={submitting || !file}>
                {submitting ? 'Uploading...' : 'Submit Assignment'}
              </button>
            </form>
          )}
        </div>
      )}

      {user.role === 'teacher' && (
        <div>
          <h2>Student Submissions</h2>
          {submissions.length === 0 ? (
            <div className="empty-state animate-fade-in" style={{ marginTop: '1rem' }}>
              <p>No submissions yet.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
              {submissions.map(sub => (
                <div key={sub.id} className="card animate-fade-in">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div>
                      <strong>Student:</strong> {sub.studentName || sub.studentId} <br/>
                      <span className="text-muted" style={{ fontSize: '0.875rem' }}>File: {sub.fileName}</span>
                      {sub.fileContent && (
                        <a href={sub.fileContent} download={sub.fileName} style={{ marginLeft: '1rem', color: 'var(--primary)', fontSize: '0.875rem', textDecoration: 'underline' }}>
                          Download / View File
                        </a>
                      )}
                    </div>
                    {sub.grade ? (
                      <span className="badge badge-success">Graded: {sub.grade}</span>
                    ) : (
                      <span className="badge badge-warning">Needs Grading</span>
                    )}
                  </div>

                  {sub.grade && gradingSubmissionId !== sub.id ? (
                    <div style={{ backgroundColor: 'var(--bg-color)', padding: '1rem', borderRadius: 'var(--radius)', marginTop: '1rem' }}>
                      <p><strong>Marks:</strong> {sub.marks}</p>
                      <p><strong>Feedback:</strong> {sub.feedback}</p>
                      <button onClick={() => { setGradingSubmissionId(sub.id); setGradeData({marks: sub.marks, grade: sub.grade, feedback: sub.feedback}); }} className="btn btn-outline" style={{ marginTop: '1rem', fontSize: '0.75rem' }}>
                        Edit Grade
                      </button>
                    </div>
                  ) : !sub.grade && gradingSubmissionId !== sub.id ? (
                     <div style={{ marginTop: '1rem' }}>
                      <button onClick={() => { setGradingSubmissionId(sub.id); setGradeData({marks: '', grade: '', feedback: ''}); }} className="btn btn-primary" style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}>
                        Grade Submission
                      </button>
                    </div>
                  ) : gradingSubmissionId === sub.id ? (
                    <form onSubmit={(e) => handleGradeSubmit(e, sub.id)} style={{ marginTop: '1rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                      <div className="grid">
                        <div className="form-group">
                          <label className="form-label">Marks</label>
                          <input 
                            type="number" 
                            className="form-control" 
                            required
                            value={gradeData.marks}
                            onChange={(e) => setGradeData({...gradeData, marks: e.target.value})}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Grade</label>
                          <input 
                            type="text" 
                            className="form-control" 
                            required
                            value={gradeData.grade}
                            onChange={(e) => setGradeData({...gradeData, grade: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Feedback</label>
                        <textarea 
                          className="form-control" 
                          required
                          value={gradeData.feedback}
                          onChange={(e) => setGradeData({...gradeData, feedback: e.target.value})}
                        />
                      </div>
                      <div style={{ display: 'flex', gap: '1rem' }}>
                        <button type="submit" className="btn btn-success" style={{ backgroundColor: 'var(--success)', color: 'white', padding: '0.5rem 1rem', borderRadius: 'var(--radius)', fontWeight: '500' }}>
                          Save Grade
                        </button>
                        <button type="button" onClick={() => setGradingSubmissionId(null)} className="btn btn-outline">
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AssignmentDetails;
