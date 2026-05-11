import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [role, setRole] = useState('student');
  const [department, setDepartment] = useState('Frontend'); // Default department
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      let user;
      if (isLoginMode) {
        user = await login(email, password, role, department);
      } else {
        user = await register(name, email, password, role, department);
      }
      navigate(`/${user.role}/dashboard`);
    } catch (err) {
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };


  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setError('');
    // Clear fields
    if (!isLoginMode) {
      setName('');
      setEmail('');
      setPassword('');
      setDepartment('Frontend');
    }
  };

  return (
    <div className="login-split-layout">
      {/* Left side: Beautiful Hero Section */}
      <div className="login-hero">
        <div className="hero-content animate-fade-in">
          <h1>Empower Your Learning Journey</h1>
          <p>Join our Smart Learning Portal to connect, submit assignments, and track progress seamlessly.</p>
        </div>
      </div>

      {/* Right side: Modern Glassmorphic Login Form */}
      <div className="login-form-area">
        <div className="login-glass-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
          
          <div className="text-center" style={{ marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>
              {isLoginMode ? 'Welcome back' : 'Create an account'}
            </h2>
            <p className="text-muted">
              {isLoginMode ? 'Please enter your details to sign in' : 'Fill in the information below to get started'}
            </p>
          </div>

          <div className="role-pills">
            <button 
              type="button"
              className={`role-pill ${role === 'student' ? 'active' : ''}`}
              onClick={() => setRole('student')}
            >
              👨‍🎓 Student
            </button>
            <button 
              type="button"
              className={`role-pill ${role === 'teacher' ? 'active' : ''}`}
              onClick={() => setRole('teacher')}
            >
              👨‍🏫 Teacher
            </button>
          </div>

          {error && (
            <div className="animate-fade-in" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', borderLeft: '4px solid var(--danger)', color: 'var(--danger)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {!isLoginMode && (
              <div className="modern-input-group animate-fade-in">
                <div className="modern-input-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                </div>
                <input 
                  type="text" 
                  className="modern-input" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required 
                  placeholder="Full Name"
                />
              </div>
            )}
            
            {role === 'teacher' && (
              <div className="modern-input-group animate-fade-in">
                <div className="modern-input-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
                </div>
                <select 
                  className="modern-input" 
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  required
                >
                  <option value="Frontend">Frontend Department</option>
                  <option value="Backend">Backend Department</option>
                </select>
              </div>
            )}

            <div className="modern-input-group">
              <div className="modern-input-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <input 
                type="email" 
                className="modern-input" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
                placeholder="Email Address"
              />
            </div>

            <div className="modern-input-group">
              <div className="modern-input-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </div>
              <input 
                type="password" 
                className="modern-input" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
                placeholder="Password"
              />
            </div>

            <button 
              type="submit" 
              className="btn-modern" 
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin" style={{ animation: 'spin 1s linear infinite', marginRight: '0.5rem' }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg>
                  Processing...
                </>
              ) : isLoginMode ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <span className="text-muted" style={{ fontSize: '0.875rem' }}>
              {isLoginMode ? "Don't have an account? " : "Already have an account? "}
            </span>
            <button type="button" onClick={toggleMode} className="modern-link">
              {isLoginMode ? "Sign Up" : "Sign In"}
            </button>
          </div>

          {/* Hidden utility section, kept small */}
          {isLoginMode && (
            <div style={{ marginTop: '3rem', textAlign: 'center' }}>
              <button 
                onClick={() => {
                  if(window.confirm('Are you sure you want to wipe the entire mock database?')) {
                    localStorage.clear();
                    window.location.reload();
                  }
                }} 
                className="modern-link" 
                style={{ color: 'var(--text-muted)', fontSize: '0.75rem', opacity: 0.6 }}
              >
                Reset Database
              </button>
            </div>
          )}
        </div>
      </div>
      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default Login;
