import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  HeartHandshake, 
  Calendar, 
  Trophy, 
  MessageSquare, 
  LogOut,
  GraduationCap
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Footer from './Footer';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Users, label: 'Networking Hub', path: '/networking' },
  { icon: Briefcase, label: 'Job Portal', path: '/jobs' },
  { icon: HeartHandshake, label: 'Donations', path: '/donations' },
  { icon: Calendar, label: 'Events & Reunions', path: '/events' },
  { icon: Trophy, label: 'Success Stories', path: '/stories' },
  { icon: MessageSquare, label: 'Feedback & Surveys', path: '/feedback' },
];

export default function Layout({ children }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (confirm('Logout korben?')) {
      localStorage.removeItem('alumni_user');
      navigate('/');
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-lpu-orange text-white flex flex-col shadow-xl fixed h-full z-20">
        <div className="p-6 flex items-center gap-3">
          <GraduationCap className="w-8 h-8 text-white" />
          <span className="font-bold text-xl tracking-tight">Alumni Portal</span>
        </div>
        
        <nav className="flex-grow px-4 space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-all duration-200",
                isActive 
                  ? "bg-orange-600 text-white shadow-md" 
                  : "text-orange-50 hover:bg-orange-600/50 hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition-colors shadow-lg active:scale-95"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow ml-64 flex flex-col">
        {/* Top Header */}
        <header className="bg-white h-16 shadow-sm flex items-center justify-between px-8 sticky top-0 z-10 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-lpu-orange font-black text-2xl">GSTU</span>
            <span className="text-slate-400 font-medium tracking-widest text-sm uppercase">Alumni Association</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm font-bold text-slate-700">TAJUL</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">CSE Alumni</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-orange-100 border-2 border-lpu-orange flex items-center justify-center text-lpu-orange font-bold">
              T
            </div>
          </div>
        </header>

        <main className="p-8 flex-grow">
          {children}
        </main>
        
        <Footer />
      </div>
    </div>
  );
}
