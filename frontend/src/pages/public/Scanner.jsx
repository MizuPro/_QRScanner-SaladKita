import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Menu as MenuIcon, Leaf, Camera, Upload, Play, CheckCircle, Zap, ShieldCheck, QrCode, Search, Utensils, Info, HelpCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Html5Qrcode } from 'html5-qrcode';

const Scanner = () => {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState('');
  const [manualCode, setManualCode] = useState('');
  
  const qrRef = useRef(null);
  const html5QrCode = useRef(null);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (html5QrCode.current && html5QrCode.current.isScanning) {
        html5QrCode.current.stop().catch(console.error);
      }
    };
  }, []);

  const startScanner = async () => {
    try {
      setScanning(true);
      setError('');
      
      html5QrCode.current = new Html5Qrcode("reader");
      await html5QrCode.current.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1.0,
        },
        (decodedText) => {
          handleScanSuccess(decodedText);
        },
        (errorMessage) => {
          // ignore
        }
      );
    } catch (err) {
      console.error(err);
      setError("Kamera tidak dapat diakses. Pastikan browser memberikan izin kamera.");
      setScanning(false);
    }
  };

  const stopScanner = async () => {
    if (html5QrCode.current && html5QrCode.current.isScanning) {
      await html5QrCode.current.stop();
      html5QrCode.current.clear();
      setScanning(false);
    }
  };

  const handleScanSuccess = async (text) => {
    await stopScanner();
    let kodeQr = text;
    if (text.includes('?qr=')) {
      const url = new URL(text);
      kodeQr = url.searchParams.get('qr');
    }
    if (kodeQr) {
      navigate(`/product/${kodeQr}`);
    } else {
      setError("Format QR tidak dikenali.");
    }
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (manualCode.trim()) {
      navigate(`/product/${manualCode.trim()}`);
    }
  };

  const handleFileUpload = async (file) => {
    try {
      setError('');
      const html5QrCodeFile = new Html5Qrcode("reader");
      const decodedText = await html5QrCodeFile.scanFile(file, true);
      handleScanSuccess(decodedText);
    } catch (err) {
      console.error(err);
      setError("Gagal membaca QR Code dari gambar. Pastikan gambar jelas dan berisi QR Code yang valid.");
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* --- MOBILE ONLY TOP BAR --- */}
      <div className="lg:hidden flex justify-between items-center px-6 py-4 sticky top-0 bg-white/80 backdrop-blur-md z-40 border-b border-gray-50">
        <button onClick={() => navigate(-1)} className="text-gray-800 p-2 -ml-2"><ArrowLeft size={24} /></button>
        <div className="flex items-center gap-2 text-green-600 font-bold text-xl tracking-tight">
          <Leaf size={24} className="fill-green-600" />
          <span>Salad Kita</span>
        </div>
        <button className="text-gray-800 p-2 -mr-2"><MenuIcon size={24} /></button>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:items-start">
          
          {/* Left Column: Scanner Container */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                Scan QR <span className="text-green-600">Nutrisi</span>
              </h1>
              <p className="text-gray-500 text-sm lg:text-base leading-relaxed max-w-md">
                Scan QR code pada kemasan Salad Kita untuk melihat informasi nutrisi lengkap dan transparan dari setiap menu pilihanmu.
              </p>
            </div>

            {/* Camera Feed */}
            <div className="bg-gray-900 rounded-[32px] overflow-hidden relative shadow-2xl aspect-[4/3] flex items-center justify-center border-8 border-gray-100">
              <div className="absolute top-6 left-6 z-20 flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                <div className={`w-2.5 h-2.5 rounded-full ${scanning ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
                <span className="text-white text-xs font-bold uppercase tracking-wider">{scanning ? 'Memindai...' : 'Siap'}</span>
              </div>

              <div className="absolute top-6 right-6 z-20 bg-black/40 backdrop-blur-md p-2.5 rounded-full text-white border border-white/10">
                <Zap size={20} />
              </div>

              <div id="reader" className="w-full h-full" ref={qrRef}></div>

              {!scanning && (
                <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center z-10 p-10 text-center">
                   <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mb-6 backdrop-blur-sm border border-white/20">
                      <QrCode size={48} className="text-white" />
                   </div>
                   <p className="text-white font-bold text-lg mb-2">Siap Memindai</p>
                   <p className="text-gray-400 text-sm">Arahkan kamera ke QR code pada kemasan Salad Kita</p>
                </div>
              )}
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl flex items-center gap-3">
                <Info size={18} />
                {error}
              </div>
            )}

            <div className="flex gap-4">
              <button 
                onClick={scanning ? stopScanner : startScanner}
                className={`flex-[2] ${scanning ? 'bg-red-500 hover:bg-red-600' : 'bg-green-600 hover:bg-green-700'} text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-green-600/20 transition-all`}
              >
                <Camera size={22} />
                {scanning ? 'Hentikan Kamera' : 'Aktifkan Kamera'}
              </button>
              
              <input 
                type="file" 
                id="qr-input-file" 
                accept="image/*" 
                className="hidden" 
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    handleFileUpload(e.target.files[0]);
                  }
                }}
              />
              <button 
                onClick={() => document.getElementById('qr-input-file').click()}
                className="flex-1 bg-white border-2 border-gray-100 text-gray-700 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gray-50 transition-all"
              >
                <Upload size={22} />
                <span className="hidden sm:inline">Upload</span>
              </button>
            </div>
          </div>

          {/* Right Column: Instructions & Manual Input */}
          <div className="space-y-8 lg:pt-20">
            {/* Manual Input Card */}
            <div className="bg-gray-50 p-6 lg:p-8 rounded-[32px] border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-6 text-gray-900 font-bold">
                 <div className="p-2 bg-white rounded-xl border border-gray-100 shadow-sm"><Search size={20} className="text-green-600" /></div>
                 <h3>Input Manual Kode QR</h3>
              </div>
              <p className="text-xs text-gray-500 mb-6 leading-relaxed">Gunakan fitur ini jika kamera perangkat Anda bermasalah atau tidak dapat membaca kode QR dengan jelas.</p>
              <form onSubmit={handleManualSubmit} className="flex gap-3">
                <input 
                  type="text" 
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value)}
                  placeholder="Contoh: SK-BOWL-202401"
                  className="flex-1 px-5 py-3 bg-white border border-gray-200 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-green-500 outline-none transition-all"
                />
                <button type="submit" className="bg-gray-900 text-white px-6 py-3 rounded-2xl text-sm font-bold hover:bg-black transition-colors">
                  Cek Data
                </button>
              </form>
            </div>

            {/* Step by Step Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <HelpCircle size={18} className="text-green-600"/> Cara Scan
                  </h4>
                  <ul className="space-y-4">
                    {[
                      "Buka kamera perangkat kamu.",
                      "Arahkan ke QR pada kemasan.",
                      "Tunggu info nutrisi muncul."
                    ].map((t, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="w-5 h-5 bg-green-50 text-green-600 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5 shrink-0 border border-green-100">{i+1}</span>
                        <span className="text-xs text-gray-500 leading-relaxed">{t}</span>
                      </li>
                    ))}
                  </ul>
               </div>

               <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Zap size={18} className="text-yellow-500"/> Tips Cepat
                  </h4>
                  <ul className="space-y-4">
                    {[
                      "Pencahayaan cukup & merata.",
                      "Hindari pantulan cahaya.",
                      "Pastikan QR tidak buram."
                    ].map((t, i) => (
                      <li key={i} className="flex gap-3 items-start text-xs text-gray-500">
                        <CheckCircle size={14} className="text-green-500 mt-0.5 shrink-0"/>
                        <span className="leading-relaxed">{t}</span>
                      </li>
                    ))}
                  </ul>
               </div>
            </div>

            {/* Why Scan Card */}
            <div className="bg-green-600 rounded-[40px] p-8 text-white relative overflow-hidden shadow-xl shadow-green-600/20">
               <div className="relative z-10">
                  <h3 className="font-bold text-xl mb-4">Kenapa Scan QR Nutrisi?</h3>
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-3 backdrop-blur-sm border border-white/20"><ShieldCheck size={20}/></div>
                        <p className="text-xs font-bold mb-1">Kalori Terukur</p>
                        <p className="text-[10px] text-green-50 leading-relaxed">Data akurat sesuai porsi yang kamu terima.</p>
                     </div>
                     <div>
                        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-3 backdrop-blur-sm border border-white/20"><Leaf size={20}/></div>
                        <p className="text-xs font-bold mb-1">Makro Seimbang</p>
                        <p className="text-[10px] text-green-50 leading-relaxed">Protein & serat terhitung otomatis.</p>
                     </div>
                  </div>
               </div>
               <Leaf size={140} className="absolute -right-16 -bottom-16 text-white/10 rotate-12" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Scanner;
