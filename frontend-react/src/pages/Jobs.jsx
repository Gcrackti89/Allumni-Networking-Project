import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Building2, MapPin, Plus, Search, ExternalLink, Calendar, Filter } from 'lucide-react';
import { fetchJobs, postJob } from '../api';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({ title: '', company: '', location: '', description: '', type: 'Full-time' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      const res = await fetchJobs();
      setJobs(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.company) return alert('Title and Company are required');
    setSubmitting(true);
    try {
      await postJob({ ...formData, posted_by: 9 });
      alert('Job posted successfully!');
      setIsAdding(false);
      setFormData({ title: '', company: '', location: '', description: '', type: 'Full-time' });
      loadJobs();
    } catch (error) {
      alert('Error posting job');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredJobs = jobs.filter(j => 
    j.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    j.company?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-lpu-orange" />
            Job Portal
          </h1>
          <p className="text-slate-500 font-medium">Explore career opportunities shared by our alumni network</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="btn-primary flex items-center gap-2"
        >
          {isAdding ? 'Cancel' : <><Plus className="w-5 h-5" /> Post a Job</>}
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="card border-l-4 border-l-emerald-500 shadow-xl">
              <h3 className="text-xl font-black mb-6 text-slate-800 flex items-center gap-2">
                <Plus className="text-emerald-500" />
                Post New Opportunity
              </h3>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Job Title *</label>
                  <input 
                    required 
                    placeholder="e.g. Senior Software Engineer"
                    className="w-full p-3 rounded-xl border-slate-200 font-bold"
                    value={formData.title} 
                    onChange={e => setFormData({...formData, title: e.target.value})} 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Company *</label>
                  <div className="relative">
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                    <input 
                      required 
                      placeholder="e.g. Google, Meta"
                      className="w-full pl-12 pr-4 py-3 rounded-xl border-slate-200 font-bold"
                      value={formData.company} 
                      onChange={e => setFormData({...formData, company: e.target.value})} 
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                    <input 
                      placeholder="e.g. Remote / New York, NY"
                      className="w-full pl-12 pr-4 py-3 rounded-xl border-slate-200 font-semibold"
                      value={formData.location} 
                      onChange={e => setFormData({...formData, location: e.target.value})} 
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Job Type</label>
                  <select 
                    className="w-full p-3 rounded-xl border-slate-200 font-bold text-slate-700"
                    value={formData.type}
                    onChange={e => setFormData({...formData, type: e.target.value})}
                  >
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                    <option>Internship</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Description</label>
                  <textarea 
                    rows="3"
                    placeholder="Describe the role and requirements..."
                    className="w-full p-3 rounded-xl border-slate-200"
                    value={formData.description} 
                    onChange={e => setFormData({...formData, description: e.target.value})} 
                  />
                </div>
                <div className="md:col-span-2 flex justify-end pt-2">
                   <button 
                    type="submit" 
                    disabled={submitting}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3 px-12 rounded-xl shadow-lg shadow-emerald-100 transition-all flex items-center gap-2"
                   >
                     {submitting ? 'Posting...' : 'Post Job'}
                   </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-4 items-center">
         <div className="relative flex-grow max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search jobs by title or company..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl border-none shadow-sm focus:ring-2 focus:ring-lpu-orange transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
         </div>
         <button className="bg-white p-3 rounded-2xl shadow-sm text-slate-400 hover:text-lpu-orange transition-colors">
            <Filter className="w-6 h-6" />
         </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loading ? (
          [1,2,3,4].map(i => <div key={i} className="h-48 bg-white animate-pulse rounded-3xl"></div>)
        ) : (
          filteredJobs.map((job) => (
            <motion.div 
              layout
              key={job.id}
              whileHover={{ scale: 1.01 }}
              className="card group hover:border-lpu-orange/30 transition-all duration-300"
            >
              <div className="flex justify-between items-start">
                 <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-lpu-orange font-black text-xl shadow-inner group-hover:bg-lpu-orange group-hover:text-white transition-colors duration-300">
                       {job.company?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                       <h3 className="text-xl font-black text-slate-800 leading-tight group-hover:text-lpu-orange transition-colors">{job.title}</h3>
                       <div className="flex items-center gap-4 mt-1">
                          <div className="flex items-center gap-1 text-xs font-bold text-slate-400 uppercase tracking-widest">
                             <Building2 className="w-3 h-3" />
                             {job.company}
                          </div>
                          <div className="flex items-center gap-1 text-xs font-bold text-slate-400 uppercase tracking-widest">
                             <MapPin className="w-3 h-3 text-red-400" />
                             {job.location || 'Remote'}
                          </div>
                       </div>
                    </div>
                 </div>
                 <span className="text-[10px] font-black bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-100">
                    {job.type || 'Full-time'}
                 </span>
              </div>
              
              <p className="mt-4 text-slate-500 text-sm font-medium line-clamp-2">
                {job.description || 'Join this growing team and build the future with us. Click apply to see more details.'}
              </p>

              <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                 <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <Calendar className="w-3.5 h-3.5" />
                    Posted {new Date(job.created_at).toLocaleDateString()}
                 </div>
                 <button className="flex items-center gap-2 text-lpu-orange font-black text-xs uppercase tracking-widest hover:translate-x-1 transition-transform">
                   Apply Now
                   <ExternalLink className="w-4 h-4" />
                 </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
