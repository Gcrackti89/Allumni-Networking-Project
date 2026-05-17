import React from 'react';
import { Mail, Phone, MapPin, Globe, Link, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a1931] text-slate-300 pt-16 pb-8 px-8 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
        {/* Browse Section */}
        <div className="space-y-6">
          <h4 className="text-white font-black text-sm uppercase tracking-[0.2em]">Browse</h4>
          <ul className="space-y-3 text-sm font-medium">
            <li><a href="#" className="hover:text-lpu-orange transition-colors">By Search</a></li>
            <li><a href="#" className="hover:text-lpu-orange transition-colors">GSTU Campus Store</a></li>
            <li><a href="#" className="hover:text-lpu-orange transition-colors">By Map</a></li>
            <li><a href="#" className="hover:text-lpu-orange transition-colors">By Resources</a></li>
            <li><a href="#" className="hover:text-lpu-orange transition-colors">Your School Coordinator</a></li>
          </ul>
        </div>

        {/* About Section */}
        <div className="space-y-6">
          <h4 className="text-white font-black text-sm uppercase tracking-[0.2em]">About</h4>
          <ul className="space-y-3 text-sm font-medium">
            <li><a href="#" className="hover:text-lpu-orange transition-colors">About GSTU Alumni</a></li>
            <li><a href="#" className="hover:text-lpu-orange transition-colors">GSTU - Office Bearers</a></li>
            <li><a href="#" className="hover:text-lpu-orange transition-colors">GSTU Alumni Chapters</a></li>
            <li><a href="#" className="hover:text-lpu-orange transition-colors">Contact Us</a></li>
          </ul>
        </div>

        {/* Events Section */}
        <div className="space-y-6 lg:col-span-2">
          <h4 className="text-white font-black text-sm uppercase tracking-[0.2em]">Latest Events</h4>
          <ul className="space-y-4 text-sm font-medium">
            <li className="flex gap-3">
              <span className="text-lpu-orange mt-1">•</span>
              <a href="#" className="hover:text-lpu-orange transition-colors leading-relaxed">
                School of Physical Education | Virtual Alumni Reunion Meet | 2024-25
              </a>
            </li>
            <li className="flex gap-3">
              <span className="text-lpu-orange mt-1">•</span>
              <a href="#" className="hover:text-lpu-orange transition-colors leading-relaxed">
                School of Law | Virtual Alumni Reunion Meet | 2024-25
              </a>
            </li>
            <li className="flex gap-3">
              <span className="text-lpu-orange mt-1">•</span>
              <a href="#" className="hover:text-lpu-orange transition-colors leading-relaxed">
                Dehradun Chapter Community Service March 2025
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="space-y-6">
          <h4 className="text-white font-black text-sm uppercase tracking-[0.2em]">Contact Us</h4>
          <div className="space-y-4 text-sm font-medium">
            <a href="mailto:alumni@gstu.edu.bd" className="flex items-center gap-3 hover:text-lpu-orange transition-colors">
              <Mail className="w-4 h-4 text-lpu-orange" />
              alumni@gstu.edu.bd
            </a>
            <a href="tel:7508183819" className="flex items-center gap-3 hover:text-lpu-orange transition-colors">
              <Phone className="w-4 h-4 text-lpu-orange" />
              7508183819
            </a>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-lpu-orange mt-1 shrink-0" />
              <span>Gopalganj Science and Technology University, Gopalganj, Bangladesh</span>
            </div>
            <div className="pt-4 flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-lpu-orange hover:text-white transition-all">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-lpu-orange hover:text-white transition-all">
                <Link className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-lpu-orange hover:text-white transition-all">
                <Link className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-lpu-orange hover:text-white transition-all">
                <Link className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="bg-white p-2 rounded-lg">
            <span className="text-[#0a1931] font-black text-xl tracking-tighter">GSTU</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-black text-xs uppercase tracking-widest leading-none">Alumni</span>
            <span className="text-slate-500 font-bold text-[10px] uppercase tracking-widest leading-none mt-1">Association</span>
          </div>
        </div>

        <div className="flex items-center gap-8 text-[10px] font-black uppercase tracking-widest">
          <a href="https://www.gstu.edu.bd" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-lpu-orange transition-colors">
            www.gstu.edu.bd <ExternalLink className="w-3 h-3" />
          </a>
          <span className="text-slate-600">© Copyright 2025</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
