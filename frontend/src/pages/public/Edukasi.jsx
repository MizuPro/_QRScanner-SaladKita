import { Link } from 'react-router-dom';
import { Activity, ArrowRight, Beef, Droplets, Flame, Leaf, Scale, ShieldCheck, Wheat } from 'lucide-react';

const nutritionBasics = [
  {
    icon: Flame,
    title: 'Kalori',
    text: 'Kalori adalah energi dari makanan. Kebutuhan setiap orang berbeda, jadi gunakan angka kalori sebagai panduan porsi, bukan patokan tunggal.',
  },
  {
    icon: Beef,
    title: 'Protein',
    text: 'Protein membantu menjaga massa otot dan membuat kenyang lebih lama. Pilih ayam, tuna, telur, tofu, atau tempe sesuai preferensi.',
  },
  {
    icon: Wheat,
    title: 'Karbohidrat',
    text: 'Karbohidrat memberi energi untuk aktivitas harian. Quinoa, brown rice, dan sayuran memberi energi yang lebih stabil.',
  },
  {
    icon: Droplets,
    title: 'Lemak Sehat',
    text: 'Lemak sehat dari avocado, olive oil, biji-bijian, atau ikan membantu rasa kenyang dan mendukung fungsi tubuh.',
  },
  {
    icon: Leaf,
    title: 'Serat',
    text: 'Serat membantu pencernaan dan menjaga rasa kenyang. Tambahkan sayuran warna-warni untuk asupan serat yang lebih baik.',
  },
  {
    icon: ShieldCheck,
    title: 'Natrium',
    text: 'Natrium perlu dikontrol, terutama dari dressing dan topping asin. Pilih dressing ringan bila ingin menu lebih seimbang.',
  },
];

const bowlGoals = [
  ['Rendah Kalori', 'Pilih base sayuran, protein rendah lemak, banyak sayuran segar, dan dressing ringan.'],
  ['Tinggi Protein', 'Gabungkan protein utama seperti grilled chicken, tuna, telur, tofu, atau tempe dengan porsi sayuran cukup.'],
  ['Seimbang', 'Gunakan komposisi base, protein, sayuran, topping, dan dressing secukupnya agar makro tetap proporsional.'],
  ['Tinggi Serat', 'Perbanyak leafy greens, sayuran renyah, kacang-kacangan secukupnya, dan pilih karbohidrat kompleks.'],
];

const Edukasi = () => {
  return (
    <main className="min-h-screen bg-white pt-10 pb-24 lg:pt-14 lg:pb-20">
      <section className="max-w-7xl mx-auto px-5 lg:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-wide text-green-700">
              <Activity size={16} />
              Panduan nutrisi sederhana
            </div>
            <h1 className="mt-5 text-4xl font-black leading-tight text-gray-950 lg:text-6xl">
              Pilih makanan sehat dengan data yang jelas.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-600 lg:text-lg">
              Salad Kita membantu kamu memahami kalori, makronutrisi, bahan, dan porsi dengan bahasa yang mudah dipahami. Tujuannya sederhana: makan lebih sadar tanpa harus menebak-nebak.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/scan" className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-green-700">
                Scan QR Nutrisi <ArrowRight size={18} />
              </Link>
              <Link to="/menu/buat-bowl" className="inline-flex items-center justify-center gap-2 rounded-xl border border-green-200 px-6 py-3.5 text-sm font-bold text-green-700 transition hover:bg-green-50">
                Buat Bowl Sendiri
              </Link>
            </div>
          </div>

          <div className="rounded-[32px] border border-gray-100 bg-gray-50 p-6 shadow-sm">
            <div className="rounded-3xl bg-white p-5 shadow-sm">
              <Scale className="mb-5 h-12 w-12 text-green-600" />
              <h2 className="text-xl font-black text-gray-950">Piring seimbang versi Salad Kita</h2>
              <div className="mt-5 space-y-4">
                {[
                  ['1/2', 'Sayuran dan buah segar'],
                  ['1/4', 'Protein berkualitas'],
                  ['1/4', 'Karbohidrat kompleks atau topping sehat'],
                ].map(([value, label]) => (
                  <div key={label} className="flex items-center gap-4 rounded-2xl bg-gray-50 p-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-600 text-sm font-black text-white">{value}</div>
                    <p className="text-sm font-semibold text-gray-700">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 pt-14 lg:px-6 lg:pt-20">
        <div className="mb-8">
          <h2 className="text-2xl font-black text-gray-950 lg:text-3xl">Dasar Nutrisi yang Perlu Kamu Tahu</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">Gunakan ringkasan ini untuk membaca label nutrisi dan memilih menu yang sesuai kebutuhan harianmu.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {nutritionBasics.map((item) => (
            <article key={item.title} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
                <item.icon size={22} />
              </div>
              <h3 className="text-lg font-black text-gray-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 pt-14 lg:px-6 lg:pt-20">
        <div className="rounded-[32px] bg-gray-950 p-6 text-white lg:p-10">
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-2xl font-black lg:text-3xl">Rekomendasi Bowl Berdasarkan Tujuan</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-300">Mulai dari tujuan makanmu, lalu sesuaikan bahan dan porsi di Custom Bowl Builder.</p>
            </div>
            <Link to="/menu/buat-bowl" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-gray-950 transition hover:bg-green-50">
              Mulai Kustomisasi <ArrowRight size={17} />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {bowlGoals.map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="font-black text-green-200">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Edukasi;

