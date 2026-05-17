import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Book, Code, GraduationCap, DollarSign, Calendar, Users } from 'lucide-react';
import { fetchUser, fetchAllDonations } from '../api';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [donations, setDonations] = useState([]);
  
  // Get logged in user from localStorage
  const savedUser = JSON.parse(localStorage.getItem('alumni_user') || '{"id": 9}');
  const ALUMNI_ID = savedUser.id;

  useEffect(() => {
    fetchUser(ALUMNI_ID).then(res => setUser(res.data.data)).catch(console.error);
    fetchAllDonations().then(res => setDonations(res.data.data)).catch(console.error);
  }, [ALUMNI_ID]);

  if (!user) return <div className="flex justify-center items-center h-64 text-lpu-orange font-bold text-xl">Loading Dashboard...</div>;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-lpu-blue via-blue-900 to-indigo-950 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex justify-between items-center">
          <div className="space-y-4">
            <motion.h1 
              initial={{ x: -20 }}
              animate={{ x: 0 }}
              className="text-4xl font-black"
            >
              Welcome back, <span className="text-lpu-orange underline decoration-white/30">{user.name}!</span> 🎉
            </motion.h1>
            <div className="flex flex-wrap gap-4 text-blue-100">
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/10">
                <Mail className="w-4 h-4" />
                <span className="text-sm font-medium">{user.email}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/10">
                <Book className="w-4 h-4" />
                <span className="text-sm font-medium">{user.course}</span>
              </div>
            </div>
          </div>
          <div className="hidden lg:block text-right space-y-2 border-l border-white/20 pl-8">
            <div className="flex items-center justify-end gap-2 text-lpu-orange">
              <Code className="w-5 h-5" />
              <span className="font-bold">{user.skills}</span>
            </div>
            <div className="flex items-center justify-end gap-2 text-blue-200">
              <GraduationCap className="w-5 h-5" />
              <span className="text-sm">Gopalganj Science and Technology University</span>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl -ml-16 -mb-16"></div>
      </div>

      {/* Top Students Achievements */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="card bg-gradient-to-br from-white to-orange-50/30 overflow-hidden relative border-l-8 border-l-lpu-orange group"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
          <div className="flex justify-center">
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="relative cursor-pointer"
            >
              <img 
                src="/assets/students/top_main.jpg" 
                alt="Top Student" 
                className="w-full max-w-[300px] rounded-3xl shadow-[0_20px_50px_rgba(243,112,33,0.2)] border-4 border-white transition-all duration-500 group-hover:border-lpu-orange/30"
              />
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -bottom-4 -right-4 bg-lpu-orange text-white px-4 py-2 rounded-xl font-black shadow-lg z-20"
              >
                #1 RANK
              </motion.div>
            </motion.div>
          </div>
          <div className="space-y-6">
            <motion.h2 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-black text-slate-800 leading-tight"
            >
              Our students have set the stage for <span className="text-lpu-orange relative">
                unbeatable achievements
                <motion.span 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 1, duration: 0.8 }}
                  className="absolute bottom-0 left-0 h-1 bg-lpu-orange/20 rounded-full"
                />
              </span>
            </motion.h2>
            <div className="flex flex-wrap gap-6">
              {[
                { name: 'Pawan Kunchala', img: '/assets/students/pawan.jpg' },
                { name: 'Arjun', img: '/assets/students/arjun.jpg' },
                { name: 'Abhinivesh G', img: '/assets/students/abhinivesh.jpg' }
              ].map((s, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + (idx * 0.1) }}
                  className="text-center group/item"
                >
                  <motion.div 
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="w-20 h-24 rounded-2xl overflow-hidden mb-2 shadow-md border-2 border-white group-hover/item:border-lpu-orange group-hover/item:shadow-xl transition-all duration-300"
                  >
                    <img src={s.img} alt={s.name} className="w-full h-full object-cover" />
                  </motion.div>
                  <div className="text-[10px] font-black text-slate-700 uppercase tracking-tighter whitespace-nowrap group-hover/item:text-lpu-orange transition-colors">{s.name}</div>
                </motion.div>
              ))}
            </div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-slate-500 font-medium text-sm border-t border-slate-100 pt-4 italic"
            >
              "GSTU students consistently outperform on a global stage, securing top positions in academics and technology."
            </motion.p>
          </div>
        </div>
        {/* Animated Background Text */}
        <motion.div 
          animate={{ opacity: [0.03, 0.08, 0.03] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-1/2 right-0 -translate-y-1/2 text-9xl font-black text-lpu-orange select-none pointer-events-none -mr-8"
        >
          GSTU
        </motion.div>
      </motion.div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Alumni', value: '1,240+', icon: Users, color: 'bg-orange-500' },
          { label: 'Events Organized', value: '45', icon: Calendar, color: 'bg-blue-500' },
          { label: 'Total Raised', value: '$24.5k', icon: DollarSign, color: 'bg-emerald-500' }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 1.02 }}
            className="card flex items-center gap-6"
          >
            <div className={`${stat.color} p-4 rounded-xl text-white shadow-lg`}>
              <stat.icon className="w-8 h-8" />
            </div>
            <div>
              <div className="text-slate-500 font-semibold text-sm uppercase tracking-wider">{stat.label}</div>
              <div className="text-2xl font-black text-slate-800">{stat.value}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Donation History Table */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <DollarSign className="text-lpu-orange" />
            Donation History
          </h3>
          <button className="text-sm font-bold text-blue-600 hover:text-blue-800 underline">View Full Report</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Cause</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Amount</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Method</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {donations.length > 0 ? donations.map((d, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-700">{d.cause}</td>
                  <td className="py-4 px-6">
                    <span className="bg-emerald-50 text-emerald-600 font-bold px-2 py-1 rounded-md text-sm">
                      ${parseFloat(d.amount).toFixed(2)}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-slate-500 font-medium">{d.payment_method}</td>
                  <td className="py-4 px-6 text-slate-400 text-sm">
                    {new Date(d.donation_date).toLocaleDateString()}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="4" className="py-12 text-center text-slate-400 italic font-medium">
                    No donation history found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Winners Gallery & Achievements */}
      <div className="card">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-black text-slate-800">Winners Gallery & Achievements</h3>
          <p className="text-slate-500 font-medium">Celebrating the unbeatable achievements of our alumni and students</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { 
              title: "GSTU students with ISRO Chairman", 
              img: "/assets/achievements/isro.jpg",
              tag: "Innovation"
            },
            { 
              title: "Alumni in Forbes 30 Under 30", 
              img: "/assets/achievements/forbes.jpg",
              tag: "Leadership"
            },
            { 
              title: "2.5 Crore Placement at Google", 
              img: "/assets/achievements/placement.jpg",
              tag: "Placement"
            },
            { 
              title: "Global Alumni Meet 2025", 
              img: "/assets/achievements/event.jpg",
              tag: "Event"
            }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute top-4 left-4">
                   <span className="bg-lpu-orange text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-xl">
                     {item.tag}
                   </span>
                </div>
              </div>
              <div className="p-6 bg-white flex-grow flex items-center justify-center text-center">
                <h4 className="text-base font-black text-slate-800 leading-tight">
                  {item.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
