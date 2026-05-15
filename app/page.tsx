"use client";

import { User, ShieldCheck, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-white flex flex-col items-center justify-center p-6 overflow-hidden">
      
      {/* 1. Fighter Plane Background Image */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1517976384346-3136801d605d?q=80&w=2000')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'grayscale(100%)'
        }}
      ></div>

      {/* 2. Soft Gradient Overlay to blend the image */}
      <div className="absolute inset-0 z-1 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-slate-100/50 via-white/80 to-white"></div>

      {/* Content Wrapper - Relative and z-10 to stay above background */}
      <div className="relative z-10 flex flex-col items-center w-full">
        
        {/* Header Section */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-top duration-1000">
          <h1 className="text-slate-900 font-black text-7xl tracking-tighter uppercase mb-4">
            VAYU<span className="text-blue-600">SETU</span>
          </h1>
          <p className="text-blue-600 text-sm font-bold uppercase tracking-[0.3em] bg-blue-50 py-2 px-6 rounded-full inline-block border border-blue-100 shadow-sm">
            DEVELOPED BY FLT CDT PRADEEP KUMAR
          </p>
        </div>

        {/* Main Selection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-6xl">
          
          {/* Cadet's Corner Card */}
          <Link href="/cadet" className="group relative overflow-hidden bg-white/90 backdrop-blur-sm p-12 rounded-[3.5rem] border border-slate-200 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-100 transition-all duration-500 shadow-xl shadow-slate-200/50">
            <div className="absolute -top-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity">
              <User size={250} className="text-blue-600" />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-200">
                <User size={32} />
              </div>
              <h2 className="text-slate-900 text-4xl font-bold mb-4 tracking-tight">Cadet's Corner</h2>
              <p className="text-slate-500 text-lg mb-10 leading-relaxed font-medium">Access attendance, download manuals, and view important squadron notices.</p>
              <div className="flex items-center gap-3 text-blue-600 font-black uppercase text-sm tracking-widest group-hover:gap-5 transition-all">
                Enter Portal <ChevronRight size={20} />
              </div>
            </div>
          </Link>

          {/* PI Staff Corner Card */}
          <Link href="/staff-auth" className="group relative overflow-hidden bg-white/90 backdrop-blur-sm p-12 rounded-[3.5rem] border border-slate-200 hover:border-amber-500 hover:shadow-2xl hover:shadow-amber-100 transition-all duration-500 shadow-xl shadow-slate-200/50">
            <div className="absolute -top-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity">
              <ShieldCheck size={250} className="text-amber-600" />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-slate-200">
                <ShieldCheck size={32} />
              </div>
              <h2 className="text-slate-900 text-4xl font-bold mb-4 tracking-tight">PI Staff Corner</h2>
              <p className="text-slate-500 text-lg mb-10 leading-relaxed font-medium">Secure administrative dashboard for instructors and staff management.</p>
              <div className="flex items-center gap-3 text-amber-600 font-black uppercase text-sm tracking-widest group-hover:gap-5 transition-all">
                Enter Secure Zone <ChevronRight size={20} />
              </div>
            </div>
          </Link>

        </div>

        <div className="mt-16 text-slate-400 text-[10px] font-bold uppercase tracking-[0.5em]">
          System v3.0 // Aero Core
        </div>
      </div>
    </main>
  );
}