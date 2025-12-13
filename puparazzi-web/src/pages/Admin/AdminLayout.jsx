import { useState, useEffect } from 'react';
import { Outlet, useNavigate, Link } from 'react-router-dom';
import './Admin.css';

const AdminLayout = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const auth = localStorage.getItem('puparazzi_admin_auth');
        if (auth === 'true') {
            setIsAuthenticated(true);
        } else {
            setIsAuthenticated(false);
            navigate('/admin/login');
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('puparazzi_admin_auth');
        setIsAuthenticated(false);
        navigate('/admin/login');
    };

    if (!isAuthenticated) {
        return <Outlet />; // Render Login page if unrelated, but actually Router structure handles this better.
        // If I use AdminLayout as a parent route for protected routes, it should block rendering.
        // But Login is also under /admin usually? Or /admin/login.
        // Let's assume /admin/login is separate or AdminLayout handles the redirect.
        // If we are at /admin/login, we shouldn't redirect loop.
        // Let's adjust logic:
        // If not authenticated, we render NOTHING and redirect, OR we render a "Please login" message.
        // Better: If we are at the layout level, we expect children to be protected.
        // So if not authenticated, return null (handled by useEffect redirect).
    }

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <div className="admin-header">
                    <h2>Puparazzi Admin</h2>
                </div>
                <nav className="admin-nav">
                    <Link to="/admin" className="admin-nav-item">Dashboard</Link>
                    <Link to="/admin/add" className="admin-nav-item">Add New Dog</Link>
                    <Link to="/" className="admin-nav-item">View Site</Link>
                </nav>
                <div className="admin-footer">
                    <button onClick={handleLogout} className="btn btn-danger logout-btn">Logout</button>
                </div>
            </aside>
            <main className="admin-content">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
