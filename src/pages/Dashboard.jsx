import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getSession, logout, isAdminMachine } from '../utils/auth';
import PhishingDetector from '../components/PhishingDetector';
import './Dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const user = getSession();

  useEffect(() => {
    if (!user) navigate('/login');
  }, []);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="dash-page">
      <nav className="dash-nav">
        <div className="dash-brand">🛡️ PhishGuard AI</div>
        <div className="dash-nav-right">
          {isAdminMachine() && (
            <Link to="/admin" className="admin-link">⚙️ Admin Panel</Link>
          )}
          <div className="user-pill">
            <div className="user-avatar">{user.name[0].toUpperCase()}</div>
            <span>{user.name}</span>
          </div>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="dash-content">
        <div className="dash-header">
          <h1>URL Analyzer</h1>
          <p>Paste any URL below to check if it's safe or a phishing attempt.</p>
        </div>
        <PhishingDetector />
      </div>
    </div>
  );
}
