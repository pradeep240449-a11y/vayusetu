"use client"
import { useState } from 'react';
import { ClipboardCheck, Calendar, MapPin, Search, ArrowLeft, User, ShieldAlert, Users } from 'lucide-react';
import Link from 'next/link';

export default function AttendancePortal() {
  const [marked, setMarked] = useState(false);

  return (
    <div className="min-h-screen relative text-slate-900 overflow-hidden font-sans selection:bg-blue-100 flex flex-col">
      
      {/* 1. Red and Blue Dynamic Mesh Background */}
      <div className="fixed inset-0 -z-10 bg-slate-50">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-600/20 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-red-600/15 blur-[120px]"></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[40%] rounded-full bg-blue-400/10 blur-[100px]"></div>
      </div>

      {/* 2. Red Notice Bar */}
      <div className="bg-red-600 text-white py-2 overflow-hidden border-b border-red-700 shadow-md relative z-10">
        <div className="animate-pulse whitespace-nowrap px-4 font-bold text-xs uppercase tracking-[0.3em] text-center">
          NOTICE: All Cadets must report for the class at 0845 hrs sharp.
        </div>
      </div>

      <div className="max-w-5xl mx-auto w-full p-4 md:px-12 md:py-8 relative z-10 flex-1 flex flex-col justify-center">
        
        {/* Navigation */}
        <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-700 mb-6 transition-all font-bold group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
        </Link>

        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-8 gap-6">
          <div className="flex-1">
            <h1 className="text-4xl font-black tracking-tight text-slate-900 leading-tight uppercase">
              Attendance <span className="text-blue-600">Marking System</span>
            </h1>
            <p className="text-slate-600 font-bold text-xs uppercase tracking-[0.2em] mt-1">
              Developed by Flt Cdt Pradeep Kumar
            </p>
            <div className="h-1 w-16 bg-blue-600 mt-3 rounded-full"></div>
          </div>
          
          {/* Date Display */}
          <div className="bg-white/70 backdrop-blur-md px-6 py-3 rounded-2xl border border-white shadow-lg flex items-center gap-4">
            <Calendar className="text-blue-600" size={20} />
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Class/Session Date</p>
              <p className="font-bold text-base text-slate-900">
                {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}
              </p>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white/80 backdrop-blur-2xl rounded-[2rem] border border-white shadow-2xl shadow-blue-900/5 overflow-hidden">
          <div className="p-8 md:p-12 space-y-6">
            <div className="flex flex-col gap-6">
              
              {/* Regimental Number */}
              <div className="space-y-2 w-full">
                <label className="text-sm font-bold uppercase text-slate-700 tracking-wider ml-1">Regimental Number</label>
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600" size={18} />
                  <input 
                    type="text" 
                    placeholder="e.g - DL2025SDAF12..." 
                    className="w-full pl-12 pr-6 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-600 outline-none transition-all text-base font-semibold text-slate-900" 
                  />
                </div>
              </div>

              {/* Rank and Name */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase text-slate-700 tracking-wider ml-1">Cadet Rank</label>
                  <div className="relative">
                    <ShieldAlert className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                    <select 
                      defaultValue="" 
                      className="w-full pl-12 pr-6 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-600 outline-none appearance-none cursor-pointer text-base font-semibold text-slate-900"
                    >
                      <option value="" disabled>Select Rank</option>
                      <option>CSUO</option>
                      <option>CUO</option>
                      <option>CWO</option>
                      <option>CDT SGT</option>
                      <option>CDT CPL</option>
                      <option>FLT CDT</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase text-slate-700 tracking-wider ml-1">Cadet Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="text" 
                      placeholder="Enter Full Name" 
                      className="w-full pl-12 pr-6 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-600 outline-none transition-all text-base font-semibold text-slate-900" 
                    />
                  </div>
                </div>
              </div>

              {/* Year and Squadron */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase text-slate-700 tracking-wider ml-1">Training Year</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                    <select 
                      defaultValue="" 
                      className="w-full pl-12 pr-6 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-600 outline-none appearance-none cursor-pointer text-base font-semibold text-slate-900"
                    >
                      <option value="" disabled>Select Year</option>
                      <option>1st Year</option>
                      <option>2nd Year</option>
                      <option>3rd Year</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase text-slate-700 tracking-wider ml-1">Squadron</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                    <select 
                      defaultValue="" 
                      className="w-full pl-12 pr-6 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-600 outline-none appearance-none cursor-pointer text-base font-semibold text-slate-900"
                    >
                      <option value="" disabled>Select Squadron</option>
                      <option>Aquino Squadron</option>
                      <option>Brar Squadron</option>
                      <option>Chitnis Squadron</option>
                      <option>Katre Squadron</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            {!marked ? (
              <button 
                onClick={() => setMarked(true)}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-base hover:bg-slate-900 transition-all duration-300 flex items-center justify-center gap-3 shadow-xl shadow-blue-200 mt-4 active:scale-[0.98]"
              >
                <MapPin size={20} /> MARK MY ATTENDANCE
              </button>
            ) : (
              <div className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-base text-center border border-green-700 animate-in zoom-in duration-300 mt-4">
                ✓ ATTENDANCE RECORDED SUCCESSFULLY
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}