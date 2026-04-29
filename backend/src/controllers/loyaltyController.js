exports.getSummary = (req, res) => {
  res.json({
    success: true,
    data: {
      pelanggan: {
        nama: "Ani Sehat",
        avatar: "https://ui-avatars.com/api/?name=Ani+Sehat&background=f0fdf4&color=166534",
        status: "Member Aktif",
        tanggal_bergabung: "12 Mar 2023"
      },
      ringkasan: {
        poin: 1250,
        setara_rp: 12500,
        berlaku_hingga: "31 Des 2026",
        level: "Hijau Sehat",
        progress_level: 75,
        wadah_dikembalikan: 12,
        pesan_wadah: "Terima kasih sudah menjaga bumi!",
        progress_reward: 60,
        poin_dibutuhkan_reward: 250
      },
      pengembalian: {
        total: 12,
        poin_didapat: 600,
        menunggu: 2,
        dampak: {
          plastik_dihemat: 0.5,
          emisi_berkurang: 1.2
        }
      },
      riwayat: [
        { id: 1, menu: "Balanced Bowl", tanggal: "28 Apr 2026", kalori: 420, status: "Selesai" },
        { id: 2, menu: "High Protein", tanggal: "25 Apr 2026", kalori: 580, status: "Selesai" },
        { id: 3, menu: "Custom Bowl", tanggal: "20 Apr 2026", kalori: 380, status: "Dibatalkan" }
      ]
    }
  });
};

exports.getRewards = (req, res) => {
  res.json({
    success: true,
    data: [
      { id: 1, nama: "Potongan Rp 15.000", deskripsi: "Voucher diskon", poin: 1500, ikon: "🎟️" },
      { id: 2, nama: "Free Topping", deskripsi: "1 Tambahan topping gratis", poin: 500, ikon: "🥑" },
      { id: 3, nama: "Free Dressing", deskripsi: "1 Tambahan dressing gratis", poin: 300, ikon: "🍯" },
      { id: 4, nama: "Tumbler Exclusive", deskripsi: "Salad Kita Tumbler", poin: 5000, ikon: "🥤" },
      { id: 5, nama: "Free Delivery", deskripsi: "Gratis ongkir max 5km", poin: 1000, ikon: "🛵" }
    ]
  });
};
