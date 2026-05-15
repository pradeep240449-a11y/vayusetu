"use client"
import { useState } from 'react';
import { MapPin, Search, ArrowLeft, User, ShieldAlert, Users, Calendar } from 'lucide-react';
import Link from 'next/link';
import { supabase } from '../lib/supabase'; // Import the bridge we created

export default function AttendancePortal() {
  const [marked, setMarked] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // State to store cadet input
  const [formData, setFormData] = useState({
    reg_number: '',
    rank: '',
    name: '',
    year: '',
    squadron: ''
  });

  const handleAttendance = async () => {
    if (!formData.reg_number || !formData.name) {
      alert("Please fill in your Regimental Number and Name.");
      return;
    }

    setLoading(true);
    
    // SEND DATA TO SUPABASE
    const { error } = await supabase
      .from('attendance') // This must match the table name you created
      .insert([
        { 
          reg_number: formData.reg_number,
          rank: formData.rank,
          name: formData.name,
          year: formData.year,
          squadron: formData.squadron
        }
      ]);

    if (error) {
      console.error(error);
      alert("Error: " + error.message);
    } else {
      setMarked(true);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen relative text-slate-900 flex flex-col font-sans">
      {/* Background Orbs */}
      <div className="fixed inset-0 -z-10 bg-slate-50">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-600/20 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-red-600/15 blur-[120px]"></div>
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto w-full p-6 relative z-10 flex-1 flex flex-col justify-center">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-black uppercase tracking-tighter">Attendance</h1>
          <p className="text-slate-500 font-bold text-[10px] tracking-widest mt-2 uppercase">Developed by Flt Cdt Pradeep Kumar</p>
        </div>

        <div className="bg-white/80 backdrop-blur-2xl rounded-[2.5rem] border border-white shadow-2xl p-8 space-y-6">
          <div className="space-y-4">
            <input 
              placeholder="Regimental Number"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-600 font-semibold"
              onChange={(e) => setFormData({...formData, reg_number: e.target.value})}
            />
            <select 
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-600 font-semibold"
              onChange={(e) => setFormData({...formData, rank: e.target.value})}
            >
              <option value="">Select Rank</option>
              <option>CSUO</option><option>CUO</option><option>CWO</option><option>CDT SGT</option><option>CDT CPL</option><option>FLT CDT</option>
            </select>
            <input 
              placeholder="Full Name"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-600 font-semibold"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            <select 
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-600 font-semibold"
              onChange={(e) => setFormData({...formData, year: e.target.value})}
            >
              <option value="">Select Year</option>
              <option>1st Year</option><option>2nd Year</option><option>3rd Year</option>
            </select>
            <select 
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-600 font-semibold"
              onChange={(e) => setFormData({...formData, squadron: e.target.value})}
            >
              <option value="">Select Squadron</option>
              <option>Aquino</option><option>Brar</option><option>Chitnis</option><option>Katre</option>
            </select>
          </div>

          {!marked ? (
            <button 
              onClick={handleAttendance}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold hover:bg-slate-900 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-3"
            >
              <MapPin size={18} /> {loading ? "RECORDING..." : "MARK MY ATTENDANCE"}
            </button>
          ) : (
            <div className="w-full bg-green-600 text-white py-5 rounded-2xl font-bold text-center border border-green-700 animate-bounce">
              ✓ ATTENDANCE RECORDED
            </div>
          )}
        </div>
      </div>
    </div>
  );
}