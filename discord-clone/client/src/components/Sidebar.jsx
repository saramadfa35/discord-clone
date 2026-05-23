import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Sidebar({ channels, activeChannel, setActiveChannel }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h3>Discord Clone</h3>
      </div>
      <div className="channels-label">TEXT CHANNELS</div>
      <ul className="channels-list">
        {channels.map(ch => (
          <li
            key={ch._id}
            className={`channel-item ${activeChannel?._id === ch._id ? 'active' : ''}`}
            onClick={() => setActiveChannel(ch)}
          >
            # {ch.name}
          </li>
        ))}
      </ul>
      <div className="user-bar">
        <span className="username">{user?.username}</span>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}