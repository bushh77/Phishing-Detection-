import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { isAdminMachine, getUsers, getLoginHistory, logout } from '../utils/auth';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [logins, setLogins] = useState([]);

  useEffect(() => {
    if (!isAdminMachine()) {
      navigate('/dashboard');
      return;
    }
    setUsers(getUsers());
    setLogins(getLoginHistory().reverse()); // newest first
  }, []);

  const handleLogout = () => { logout(); navigate('/'); };

  const formatTime = (iso) => {
    const d = new Date(iso);
    return d.toLocaleString();
  };

  // Stats
  const today = new Date().toDateString();
  const todayLogins = logins.filter(l => new Date(l.time).toDateString() === today);
  const uniqueToday = new Set(todayLogins.map(l => l.userId)).size;

  return (
    <div className="admin-page">
      <nav className="admin-nav">
        <div className="admin-brand">🛡️ PhishGuard — <span className="admin-tag">Admin Panel</span></div>
        <div className="admin-nav-right">
          <Link to="/dashboard" className="back-link">← Back to App</Link>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="admin-content">
        {/* Stats row */}
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <div className="stat-num">{users.length}</div>
              <div className="stat-label">Total Members</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🔐</div>
            <div className="stat-info">
              <div className="stat-num">{logins.length}</div>
              <div className="stat-label">Total Logins</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-info">
              <div className="stat-num">{todayLogins.length}</div>
              <div className="stat-label">Logins Today</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <div className="stat-num">{uniqueToday}</div>
              <div className="stat-label">Unique Users Today</div>
            </div>
          </div>
        </div>

        <div className="admin-grid">
          {/* Members table */}
          <div className="admin-card">
            <h2>👥 Registered Members</h2>
            {users.length === 0
              ? <p className="empty">No members yet.</p>
              : <table className="admin-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u, i) => (
                      <tr key={u.id}>
                        <td>{i + 1}</td>
                        <td>
                          <div className="member-name">
                            <div className="mini-avatar">{u.name[0].toUpperCase()}</div>
                            {u.name}
                          </div>
                        </td>
                        <td>{u.email}</td>
                        <td>{formatTime(u.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
            }
          </div>

          {/* Login history */}
          <div className="admin-card">
            <h2>🔐 Login Activity</h2>
            {logins.length === 0
              ? <p className="empty">No login activity yet.</p>
              : <div className="login-list">
                  {logins.slice(0, 50).map((l, i) => (
                    <div className="login-item" key={i}>
                      <div className="login-avatar">{l.name[0].toUpperCase()}</div>
                      <div className="login-info">
                        <div className="login-name">{l.name}</div>
                        <div className="login-email">{l.email}</div>
                      </div>
                      <div className="login-time">{formatTime(l.time)}</div>
                    </div>
                  ))}
                </div>
            }
          </div>
        </div>
      </div>
    </div>
  );
}
