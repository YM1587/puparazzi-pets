import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

const Login = () => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === 'admin123') {
            localStorage.setItem('puparazzi_admin_auth', 'true');
            // Force reload or state update? Navigate to dashboard.
            // Since AdminLayout checks localStorage on mount/update, we might need to trigger it.
            // If Login is OUTSIDE AdminLayout, it's easier.
            // If Login is INSIDE AdminLayout, AdminLayout redirects to Login, Login sets storage, then navigates... where?
            // If AdminLayout redirects away when not auth, we can't show Login inside it if Login is a child.
            // SO: Login should NOT be a child of AdminLayout in the route definition.
            navigate('/admin');
        } else {
            setError('Invalid password');
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2>Admin Login</h2>
                <form onSubmit={handleLogin}>
                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="login-input"
                    />
                    {error && <p className="error-msg">{error}</p>}
                    <button type="submit" className="login-btn">Login</button>
                </form>
            </div>
        </div>
    );
};

export default Login;
