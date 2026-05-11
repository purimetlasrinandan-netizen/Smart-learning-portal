import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

const Upload = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    url: '',
    deadline: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!formData.title || !formData.description || !formData.url || !formData.deadline) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    try {
      await api.createAssignment({
        ...formData,
        teacherId: user.id
      });
      alert('Assignment uploaded successfully!');
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to upload assignment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div className="card">
        <h2 className="card-title mb-4">Upload New Assignment</h2>
        <p className="text-muted mb-4">Create a new assignment for your students.</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="title">Assignment Title</label>
            <input
              id="title"
              type="text"
              className="form-control"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., React Hooks Project"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">Description & Instructions</label>
            <textarea
              id="description"
              className="form-control"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              placeholder="Provide clear instructions for the assignment..."
            ></textarea>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="url">Resource Link (File/URL)</label>
            <input
              id="url"
              type="url"
              className="form-control"
              value={formData.url}
              onChange={handleChange}
              placeholder="https://..."
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="deadline">Submission Deadline</label>
            <input
              id="deadline"
              type="date"
              className="form-control"
              value={formData.deadline}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button
              type="button"
              className="btn btn-secondary w-100"
              onClick={() => navigate('/dashboard')}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? 'Uploading...' : 'Upload Assignment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Upload;
