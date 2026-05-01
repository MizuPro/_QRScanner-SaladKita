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
import FeedbackList from './pages/admin/Feedback/FeedbackList';
import LokasiList from './pages/admin/Lokasi/LokasiList';

import LandingPage from './pages/public/LandingPage';
import Scanner from './pages/public/Scanner';
import ProductDetail from './pages/public/ProductDetail';
import FeedbackForm from './pages/public/FeedbackForm';
import LokasiFoodTruck from './pages/public/LokasiFoodTruck';
import BuatBowl from './pages/public/BuatBowl';
import MenuPublic from './pages/public/MenuPublic';
import Loyalty from './pages/public/Loyalty';
import Edukasi from './pages/public/Edukasi';
import Tentang from './pages/public/Tentang';
import Akun from './pages/public/Akun';
import PublicLayout from './components/layouts/PublicLayout';
import QRCodeList from './pages/admin/QRCode/QRCodeList';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes with Mobile Layout */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/menu" element={<MenuPublic />} />
          <Route path="/menu/buat-bowl" element={<BuatBowl />} />
          <Route path="/scan" element={<Scanner />} />
          <Route path="/edukasi" element={<Edukasi />} />
          <Route path="/loyalty" element={<Loyalty />} />
          <Route path="/tentang" element={<Tentang />} />
          <Route path="/akun" element={<Akun />} />
          <Route path="/product/:kode_qr" element={<ProductDetail />} />
          <Route path="/feedback/:kode_qr" element={<FeedbackForm />} />
          <Route path="/lokasi" element={<LokasiFoodTruck />} />
        </Route>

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
            
            <Route path="qr" element={<QRCodeList />} />
            <Route path="feedback" element={<FeedbackList />} />
            <Route path="lokasi" element={<LokasiList />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
