import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthLayout from './components/layout/AuthLayout';
import AdminLayout from './components/layout/AdminLayout';
import ProtectedRoute from './components/common/ProtectedRoute';
import Login from './pages/public/Login';
import Dashboard from './pages/admin/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Scan Routes (For phase 5 later) */}
        <Route path="/scan" element={<div className="p-8 text-center">Scan QR Page Placeholder</div>} />

        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
        </Route>

        {/* Admin Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            
            {/* Placeholders for other pages to be created in phase 4 */}
            <Route path="menu" element={<div className="p-4">Halaman Menu (Segera)</div>} />
            <Route path="bahan" element={<div className="p-4">Halaman Bahan Baku (Segera)</div>} />
            <Route path="batch" element={<div className="p-4">Halaman Batch Produksi (Segera)</div>} />
            <Route path="qr" element={<div className="p-4">Halaman QR Code (Segera)</div>} />
            <Route path="feedback" element={<div className="p-4">Halaman Feedback (Segera)</div>} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
