"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function StaffAuth() {
  const [pin, setPin] = useState("");
  const router = useRouter();

  const handleInput = (val: string) => {
    if (pin.length < 4) setPin(prev => prev + val);
  };

  const handleVerify = () => {
    if (pin === "1234") { // Standard PIN - You can change this
      alert("Access Granted");
      // router.push('/staff-dashboard'); // You can create this page next
    } else {
      alert("Access Denied");
      setPin("");
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex flex-col items-center justify-center p-6">
      <Link href="/" className="absolute top-10 left-10 flex items-center gap-2 text-slate-500 hover:text-white transition-colors">
        <ArrowLeft size={18} /> Exit Secure Zone
      </Link>

      <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mb-6 border border-amber-500/20">
        <Lock className="text-amber-500" size={32} />
      </div>

      <div className="text-center mb-10">
        <h1 className="text-3xl font-black tracking-tight uppercase">Staff Authentication</h1>
        <p className="text-slate-500 mt-2">Developed by Flt Cdt Pradeep Kumar</p>
      </div>

      {/* PIN Indicators */}
      <div className="flex gap-4 mb-12">
        {[...Array(4)].map((_, i) => (
          <div key={i} className={`w-14 h-20 rounded-2xl border-2 flex items-center justify-center text-3xl font-bold transition-all ${pin[i] ? 'border-amber-500 bg-amber-500/10 shadow-[0_0_20px_rgba(245,158,11,0.2)]' : 'border-slate-800 bg-slate-900 text-slate-700'}`}>
            {pin[i] ? "•" : ""}
          </div>
        ))}
      </div>

      {/* Digital Keypad */}
      <div className="grid grid-cols-3 gap-4 max-w-[320px] w-full">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "CLR", "0", "OK"].map((btn) => (
          <button 
            key={btn}
            onClick={() => {
              if(btn === "OK") handleVerify();
              else if(btn === "CLR") setPin("");
              else handleInput(btn);
            }}
            className={`h-20 rounded-2xl font-black text-xl transition-all ${btn === "OK" ? 'bg-amber-600 hover:bg-amber-500 shadow-lg shadow-amber-600/20' : 'bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-slate-600'}`}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}