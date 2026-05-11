import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useAssignments } from '../context/AssignmentContext';

const AssignmentCard = ({ assignment }) => {
  const { user } = useAuth();
  const { removeAssignment } = useAssignments();
  const [isDeleting, setIsDeleting] = useState(false);
  
  const isTeacher = user?.role === 'teacher';
  const deadlineDate = new Date(assignment.deadline).toLocaleDateString();
  const isOverdue = new Date(assignment.deadline) < new Date();

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${assignment.title}"?`)) {
      setIsDeleting(true);
      try {
        await removeAssignment(assignment.id);
      } catch (err) {
        alert('Failed to delete assignment.');
        setIsDeleting(false);
      }
    }
  };

  return (
    <div className="card animate-fade-in" style={{ opacity: isDeleting ? 0.5 : 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0, color: 'var(--primary)' }}>{assignment.title}</h3>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {isOverdue && <span className="badge badge-warning">Past Due</span>}
          {isTeacher && (
            <button 
              onClick={handleDelete} 
              className="btn btn-outline" 
              style={{ padding: '0.1rem 0.4rem', fontSize: '0.75rem', color: 'var(--danger)', borderColor: 'var(--danger)' }}
              title="Delete Assignment"
              disabled={isDeleting}
            >
              {isDeleting ? '...' : '🗑️'}
            </button>
          )}
        </div>
      </div>
      
      <p className="text-muted" style={{ marginBottom: '1.5rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {assignment.description}
      </p>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
        <div style={{ fontSize: '0.875rem' }}>
          <span className="text-muted">Deadline:</span> <strong>{deadlineDate}</strong>
        </div>
        
        <Link 
          to={`/assignment/${assignment.id}`} 
          className="btn btn-primary"
        >
          {isTeacher ? 'View Submissions' : 'View Details'}
        </Link>
      </div>
    </div>
  );
};

export default AssignmentCard;
