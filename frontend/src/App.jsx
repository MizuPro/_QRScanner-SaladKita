import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthLayout from './components/layout/AuthLayout';
import AdminLayout from './components/layout/AdminLayout';
import ProtectedRoute from './components/common/ProtectedRoute';
import Login from './pages/public/Login';
import Dashboard from './pages/admin/Dashboard';

import MenuList from './pages/admin/Menu/MenuList';
import MenuForm from './pages/admin/Menu/MenuForm';
import MenuDetail from './pages/admin/Menu/MenuDetail';
import BahanBakuList from './pages/admin/BahanBaku/BahanBakuList';
import BahanBakuForm from './pages/admin/BahanBaku/BahanBakuForm';

import BatchList from './pages/admin/Batch/BatchList';
import BatchForm from './pages/admin/Batch/BatchForm';
import BatchDetail from './pages/admin/Batch/BatchDetail';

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
            
            {/* Bahan Baku Routes */}
            <Route path="bahan" element={<BahanBakuList />} />
            <Route path="bahan/tambah" element={<BahanBakuForm />} />
            <Route path="bahan/edit/:id" element={<BahanBakuForm />} />

            {/* Menu Routes */}
            <Route path="menu" element={<MenuList />} />
            <Route path="menu/tambah" element={<MenuForm />} />
            <Route path="menu/edit/:id" element={<MenuForm />} />
            <Route path="menu/detail/:id" element={<MenuDetail />} />

            {/* Batch & QR Routes */}
            <Route path="batch" element={<BatchList />} />
            <Route path="batch/tambah" element={<BatchForm />} />
            <Route path="batch/:id" element={<BatchDetail />} />
            
            <Route path="qr" element={<div className="p-4">Halaman QR Code (Segera)</div>} />
            <Route path="feedback" element={<div className="p-4">Halaman Feedback (Segera)</div>} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
