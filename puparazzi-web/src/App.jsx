import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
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
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dogs" element={<AvailableDogs />} />
              <Route path="/dogs/:id" element={<DogDetails />} />
              <Route path="/contact" element={<Contact />} />

              <Route path="/admin/login" element={<Login />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="add" element={<DogForm />} />
                <Route path="edit/:id" element={<DogForm />} />
              </Route>
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </DogProvider>
  );
}

export default App;
