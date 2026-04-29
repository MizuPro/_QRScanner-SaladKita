import useAuthStore from '../../store/useAuthStore';

const Dashboard = () => {
  const { user } = useAuthStore();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Selamat Datang, {user?.nama}!
        </h1>
        <p className="mt-2 text-gray-600">
          Ini adalah Dashboard Manajemen Produksi Salad Kita.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Placeholder untuk stat cards nanti */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500 uppercase">Total Menu</h3>
          <p className="mt-2 text-3xl font-semibold text-gray-900">0</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500 uppercase">Total Bahan Baku</h3>
          <p className="mt-2 text-3xl font-semibold text-gray-900">0</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500 uppercase">QR Code Aktif</h3>
          <p className="mt-2 text-3xl font-semibold text-green-600">0</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
