import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Leaf, MapPin, QrCode, Recycle, ShieldCheck, Truck, Users } from 'lucide-react';

const values = [
  { icon: ShieldCheck, title: 'Transparan', text: 'Setiap menu dilengkapi informasi nutrisi dan bahan agar pelanggan tahu apa yang dimakan.' },
  { icon: Leaf, title: 'Segar', text: 'Bahan dipilih untuk menjaga rasa, tekstur, dan kualitas porsi harian.' },
  { icon: Recycle, title: 'Berkelanjutan', text: 'Program pengembalian wadah membantu mengurangi sampah kemasan sekali pakai.' },
  { icon: Truck, title: 'Dekat', text: 'Food truck berpindah ke titik strategis agar makanan sehat lebih mudah dijangkau.' },
];

const process = [
  'Admin mengelola data menu, bahan, dan komposisi nutrisi.',
  'Tim produksi membuat batch dan mencetak QR Code untuk label kemasan.',
  'Pelanggan scan QR untuk melihat nutrisi, bahan, batch, dan feedback.',
  'Data feedback dan scan membantu evaluasi menu berikutnya.',
];

const Tentang = () => {
  return (
    <main className="min-h-screen bg-white pt-10 pb-24 lg:pt-14 lg:pb-20">
      <section className="max-w-7xl mx-auto px-5 lg:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_440px] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-wide text-green-700">
              <Leaf size={16} className="fill-green-600" />
              Tentang Salad Kita
            </div>
            <h1 className="mt-5 text-4xl font-black leading-tight text-gray-950 lg:text-6xl">
              Makanan sehat yang jujur dari bahan sampai label.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-600 lg:text-lg">
              Salad Kita adalah konsep food truck salad bowl yang menggabungkan makanan segar, personalisasi menu, dan QR Code nutrisi. Kami ingin membuat pilihan sehat terasa praktis, transparan, dan mudah diakses.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/lokasi" className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-green-700">
                Lihat Lokasi Food Truck <ArrowRight size={18} />
              </Link>
              <Link to="/scan" className="inline-flex items-center justify-center gap-2 rounded-xl border border-green-200 px-6 py-3.5 text-sm font-bold text-green-700 transition hover:bg-green-50">
                Coba Scan QR
              </Link>
            </div>
          </div>

          <div className="rounded-[32px] border border-gray-100 bg-gray-50 p-6 shadow-sm">
            <div className="grid gap-4">
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <Users className="mb-4 h-10 w-10 text-green-600" />
                <h2 className="text-xl font-black text-gray-950">Misi Kami</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Membantu pelanggan makan lebih sadar dengan informasi nutrisi yang mudah dibaca dan menu yang bisa disesuaikan.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <QrCode className="mb-3 h-8 w-8 text-green-600" />
                  <p className="text-2xl font-black text-gray-950">QR</p>
                  <p className="text-xs font-medium text-gray-500">Label nutrisi digital</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <MapPin className="mb-3 h-8 w-8 text-green-600" />
                  <p className="text-2xl font-black text-gray-950">Food Truck</p>
                  <p className="text-xs font-medium text-gray-500">Lokasi bergilir</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 pt-14 lg:px-6 lg:pt-20">
        <div className="mb-8">
          <h2 className="text-2xl font-black text-gray-950 lg:text-3xl">Nilai yang Kami Jaga</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">Setiap fitur di website ini dibangun untuk mendukung pengalaman pelanggan dan operasional yang lebih rapi.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((item) => (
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
        <div className="grid gap-8 rounded-[32px] bg-green-50 p-6 lg:grid-cols-[360px_1fr] lg:p-10">
          <div>
            <h2 className="text-2xl font-black text-gray-950 lg:text-3xl">Cara Sistem Ini Bekerja</h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              Website Salad Kita menghubungkan data operasional admin dengan pengalaman pelanggan saat membeli produk.
            </p>
          </div>
          <div className="grid gap-4">
            {process.map((item, index) => (
              <div key={item} className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-600 text-sm font-black text-white">{index + 1}</div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                  <p className="text-sm font-medium leading-relaxed text-gray-700">{item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Tentang;

