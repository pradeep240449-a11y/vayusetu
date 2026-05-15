"use client";

import { User, ShieldCheck, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center p-6 overflow-hidden font-sans">
      
      {/* 1. FULL SCREEN FIGHTER PLANE BACKGROUND */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1517976384346-3136801d605d?q=80&w=2500')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark/Gradient Overlay to make text pop and add color */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-white/80 to-indigo-900/30 backdrop-blur-[2px]"></div>
      </div>

      {/* 2. CREATIVE COLOR ORBS (Behind the Glass) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-[40%] h-[40%] rounded-full bg-blue-500/20 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[40%] h-[40%] rounded-full bg-purple-500/20 blur-[120px]"></div>
      </div>

      {/* 3. MAIN CONTENT CONTAINER */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-6xl animate-in fade-in zoom-in duration-700">
        
        {/* Header Section - Bold & Clear */}
        <div className="text-center mb-12">
          <h1 className="text-slate-900 font-black text-7xl md:text-8xl tracking-tighter uppercase mb-2 drop-shadow-md">
            VAYU<span className="text-blue-600">SETU</span>
          </h1>
          <div className="inline-block">
            <p className="text-blue-800 text-xs font-black uppercase tracking-[0.4em] bg-white/80 backdrop-blur-md py-3 px-10 rounded-full border border-white shadow-2xl">
              DEVELOPED BY FLT CDT PRADEEP KUMAR
            </p>
          </div>
        </div>

        {/* Action Cards - Impactful Sizes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          
          {/* Cadet's Corner Card */}
          <Link href="/cadet" className="group relative bg-white/40 backdrop-blur-xl p-12 rounded-[3.5rem] border border-white/60 hover:border-blue-500 hover:bg-white/60 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-blue-600 text-white rounded-3xl flex items-center justify-center mb-6 shadow-xl shadow-blue-500/40 group-hover:scale-110 transition-transform">
              <User size={40} />
            </div>
            <h2 className="text-slate-900 text-4xl font-black mb-4 tracking-tight uppercase">Cadet's Corner</h2>
            <p className="text-slate-700 text-lg mb-8 leading-relaxed font-semibold">
              Mark attendance, view official notices, and manage your cadet profile.
            </p>
            <div className="flex items-center gap-2 text-blue-600 font-black uppercase text-sm tracking-widest bg-white/50 py-2 px-6 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-all">
              Enter Portal <ChevronRight size={18} />
            </div>
          </Link>

          {/* PI Staff Corner Card */}
          <Link href="/staff-auth" className="group relative bg-white/40 backdrop-blur-xl p-12 rounded-[3.5rem] border border-white/60 hover:border-slate-900 hover:bg-white/60 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-slate-900 text-white rounded-3xl flex items-center justify-center mb-6 shadow-xl shadow-slate-900/40 group-hover:scale-110 transition-transform">
              <ShieldCheck size={40} />
            </div>
            <h2 className="text-slate-900 text-4xl font-black mb-4 tracking-tight uppercase">Staff Corner</h2>
            <p className="text-slate-700 text-lg mb-8 leading-relaxed font-semibold">
              Secure zone for instructors and PI staff to manage unit administration.
            </p>
            <div className="flex items-center gap-2 text-slate-900 font-black uppercase text-sm tracking-widest bg-white/50 py-2 px-6 rounded-full group-hover:bg-slate-900 group-hover:text-white transition-all">
              Secure Zone <ChevronRight size={18} />
            </div>
          </Link>

        </div>

        {/* Aesthetic Footer */}
        <div className="mt-16 text-slate-900 text-[10px] font-black uppercase tracking-[0.8em] bg-white/30 backdrop-blur-sm px-6 py-2 rounded-full border border-white/20">
          v3.0 // Aero Core // {new Date().getFullYear()}
        </div>
      </div>
    </main>
  );
}