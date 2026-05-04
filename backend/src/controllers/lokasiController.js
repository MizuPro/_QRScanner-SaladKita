const prisma = require('../config/database');

// GET /api/lokasi (Publik)
exports.getLokasiAktif = async (req, res) => {
  try {
    const lokasi = await prisma.lokasiFoodTruck.findMany({
      where: { status: 'AKTIF' },
      orderBy: { nama: 'asc' }
    });
    res.status(200).json({ success: true, data: lokasi });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// GET /api/lokasi/all (Admin)
exports.getAllLokasi = async (req, res) => {
  try {
    const lokasi = await prisma.lokasiFoodTruck.findMany({
      orderBy: { created_at: 'desc' }
    });
    res.status(200).json({ success: true, data: lokasi });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// POST /api/lokasi (Admin)
exports.createLokasi = async (req, res) => {
  try {
    const { nama, alamat, latitude, longitude, jadwal, status } = req.body;
    const lokasi = await prisma.lokasiFoodTruck.create({
      data: {
        nama,
        alamat,
        latitude: latitude ? parseFloat(latitude) : null,
        longitude: longitude ? parseFloat(longitude) : null,
        jadwal,
        status: status || 'AKTIF'
      }
    });
    res.status(201).json({ success: true, message: 'Lokasi berhasil ditambahkan', data: lokasi });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// PUT /api/lokasi/:id (Admin)
exports.updateLokasi = async (req, res) => {
  try {
    const { id } = req.params;
    const { nama, alamat, latitude, longitude, jadwal, status } = req.body;
    const lokasi = await prisma.lokasiFoodTruck.update({
      where: { id },
      data: {
        nama,
        alamat,
        latitude: latitude ? parseFloat(latitude) : null,
        longitude: longitude ? parseFloat(longitude) : null,
        jadwal,
        status
      }
    });
    res.status(200).json({ success: true, message: 'Lokasi berhasil diperbarui', data: lokasi });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// DELETE /api/lokasi/:id (Admin)
exports.deleteLokasi = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.lokasiFoodTruck.delete({
      where: { id }
    });
    res.status(200).json({ success: true, message: 'Lokasi berhasil dihapus' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
