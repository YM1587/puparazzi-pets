import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import Home from './pages/Home';
import AvailableDogs from './pages/AvailableDogs';
import DogDetails from './pages/DogDetails';
import Contact from './pages/Contact';
import { DogProvider } from './context/DogContext';
import AdminLayout from './pages/Admin/AdminLayout';
import Login from './pages/Admin/Login';
import Dashboard from './pages/Admin/Dashboard';
import DogForm from './pages/Admin/DogForm';

function App() {
  return (
    <DogProvider>
      <Router>
        <div className="app-container">
          <Routes>
            {/* Public Routes with Navbar & Footer */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/dogs" element={<AvailableDogs />} />
              <Route path="/dogs/:id" element={<DogDetails />} />
              <Route path="/contact" element={<Contact />} />
            </Route>

            {/* Admin Routes (No Main Navbar/Footer) */}
            <Route path="/admin/login" element={<Login />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="add" element={<DogForm />} />
              <Route path="edit/:id" element={<DogForm />} />
            </Route>
          </Routes>
        </div>
      </Router>
    </DogProvider>
  );
}

export default App;
