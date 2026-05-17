import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Plus, Clock, Tag, Search, CheckCircle, AlertCircle } from 'lucide-react';
import { fetchEvents, createEvent } from '../api';

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', event_date: '', location: '', event_type: 'Reunion' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const res = await fetchEvents();
      setEvents(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.event_date) return alert('Title and Date are required');
    
    setSubmitting(true);
    // Format date for MySQL: Replace 'T' with ' ' and ensure it has seconds
    const mysqlDate = formData.event_date.replace('T', ' ') + ':00';

    try {
      await createEvent({ ...formData, event_date: mysqlDate, created_by: 9 });
      alert('Event created successfully!');
      setIsAdding(false);
      setFormData({ title: '', description: '', event_date: '', location: '', event_type: 'Reunion' });
      loadEvents();
    } catch (error) {
      console.error(error);
      alert('Error creating event. Check console for details.');
    } finally {
      setSubmitting(false);
    }
  };

  const now = new Date();
  const sortedEvents = [...events].sort((a, b) => new Date(b.event_date) - new Date(a.event_date));

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 flex items-center gap-3">
            <Calendar className="w-8 h-8 text-lpu-orange" />
            Events & Reunions
          </h1>
          <p className="text-slate-500 font-medium">Connect and celebrate with the alumni community</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="btn-primary flex items-center gap-2"
        >
          {isAdding ? 'Cancel' : <><Plus className="w-5 h-5" /> Create Event</>}
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div className="card border-l-4 border-l-blue-600 shadow-xl bg-gradient-to-br from-white to-blue-50/30">
              <h3 className="text-xl font-black mb-6 text-slate-800 flex items-center gap-2">
                <Plus className="text-blue-600" />
                Schedule New Event
              </h3>
              <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Event Title *</label>
                  <input 
                    required 
                    placeholder="e.g. Annual Grand Reunion 2026"
                    className="w-full p-4 rounded-xl border-slate-200 focus:ring-4 focus:ring-blue-100 transition-all font-bold text-lg"
                    value={formData.title} 
                    onChange={e => setFormData({...formData, title: e.target.value})} 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Date & Time *</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                    <input 
                      required 
                      type="datetime-local"
                      className="w-full pl-12 pr-4 py-3 rounded-xl border-slate-200 font-semibold"
                      value={formData.event_date} 
                      onChange={e => setFormData({...formData, event_date: e.target.value})} 
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                    <input 
                      placeholder="e.g. GSTU Main Campus"
                      className="w-full pl-12 pr-4 py-3 rounded-xl border-slate-200 font-semibold"
                      value={formData.location} 
                      onChange={e => setFormData({...formData, location: e.target.value})} 
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Event Type</label>
                  <select 
                    className="w-full p-3 rounded-xl border-slate-200 font-bold text-slate-700"
                    value={formData.event_type}
                    onChange={e => setFormData({...formData, event_type: e.target.value})}
                  >
                    <option>Reunion</option>
                    <option>Tech Talk</option>
                    <option>Gala Dinner</option>
                    <option>Networking</option>
                    <option>Community Service</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Description</label>
                  <input 
                    placeholder="Short description of the event"
                    className="w-full p-3 rounded-xl border-slate-200"
                    value={formData.description} 
                    onChange={e => setFormData({...formData, description: e.target.value})} 
                  />
                </div>
                <div className="md:col-span-2 flex justify-end gap-3 pt-2">
                   <button 
                    type="submit" 
                    disabled={submitting}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-black py-3 px-12 rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center gap-2"
                   >
                     {submitting ? <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div> : 'Publish Event'}
                   </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {loading ? (
          [1,2,3,4].map(i => <div key={i} className="h-40 bg-slate-100 animate-pulse rounded-2xl"></div>)
        ) : (
          sortedEvents.map((ev) => {
            const d = new Date(ev.event_date);
            const isPast = d < now;
            return (
              <motion.div 
                layout
                key={ev.id}
                className={`card flex gap-6 group hover:shadow-xl transition-all duration-300 ${isPast ? 'opacity-70 grayscale-[0.5]' : 'border-t-4 border-t-emerald-500'}`}
              >
                <div className="flex flex-col items-center justify-center bg-slate-900 text-white p-4 rounded-xl min-w-[80px] shadow-lg group-hover:bg-lpu-orange transition-colors duration-300">
                  <span className="text-3xl font-black leading-none">{d.getDate()}</span>
                  <span className="text-xs font-black uppercase tracking-widest mt-1">
                    {d.toLocaleString('default', { month: 'short' })}
                  </span>
                  <span className="text-[10px] opacity-50 mt-1">{d.getFullYear()}</span>
                </div>
                
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                       <span className="text-[10px] font-black text-lpu-orange bg-orange-50 px-2 py-0.5 rounded uppercase tracking-widest border border-orange-100">
                         {ev.event_type}
                       </span>
                       {isPast ? (
                         <span className="text-[10px] font-black text-slate-400 bg-slate-100 px-2 py-0.5 rounded uppercase tracking-widest flex items-center gap-1">
                           <CheckCircle className="w-3 h-3" /> Completed
                         </span>
                       ) : (
                         <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase tracking-widest flex items-center gap-1">
                           <Clock className="w-3 h-3" /> Upcoming
                         </span>
                       )}
                    </div>
                    <h3 className="text-xl font-black text-slate-800 leading-tight group-hover:text-blue-600 transition-colors">{ev.title}</h3>
                    <p className="text-slate-500 text-sm mt-2 line-clamp-2">{ev.description || 'Join us for this amazing alumni event.'}</p>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                     <div className="flex items-center gap-1 text-xs font-bold text-slate-400">
                        <MapPin className="w-4 h-4 text-lpu-orange" />
                        {ev.location}
                     </div>
                     <button className="text-blue-600 text-xs font-black uppercase tracking-widest hover:underline">
                       {isPast ? 'View Gallery' : 'Join Event'}
                     </button>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}
