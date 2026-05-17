import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Star, Trash2, Send, Info, Filter, PieChart } from 'lucide-react';
import { fetchFeedbacks, fetchFeedbackSummary, submitFeedback, deleteFeedback } from '../api';

export default function Feedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [formData, setFormData] = useState({ subject: '', message: '', category: 'General' });
  const [submitting, setSubmitting] = useState(false);
  const ALUMNI_ID = 9;

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [fRes, sRes] = await Promise.all([fetchFeedbacks(), fetchFeedbackSummary()]);
      setFeedbacks(fRes.data.data);
      setSummary(sRes.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.subject || !formData.message) return alert('Subject and Message are required');
    setSubmitting(true);
    try {
      await submitFeedback({ ...formData, rating, alumni_id: ALUMNI_ID });
      alert('Feedback submitted! Thank you.');
      setFormData({ subject: '', message: '', category: 'General' });
      setRating(5);
      loadData();
    } catch (error) {
      alert('Error submitting feedback');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this feedback?')) {
      try {
        await deleteFeedback(id);
        loadData();
      } catch (error) {
        alert('Error deleting feedback');
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left: Summary & Stats */}
        <div className="md:w-1/3 space-y-6">
           <div className="card bg-slate-900 text-white p-8">
              <h2 className="text-xl font-black mb-6 flex items-center gap-2">
                <PieChart className="text-lpu-orange" />
                Feedback Summary
              </h2>
              {summary && (
                <div className="space-y-6">
                   <div className="flex justify-between items-end border-b border-white/10 pb-4">
                      <div className="text-4xl font-black">{summary.avg_rating}</div>
                      <div className="text-right">
                         <div className="flex gap-0.5 text-lpu-orange mb-1">
                            {[1,2,3,4,5].map(i => <Star key={i} className={`w-3 h-3 ${i <= Math.round(summary.avg_rating) ? 'fill-lpu-orange' : ''}`} />)}
                         </div>
                         <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Average Rating</div>
                      </div>
                   </div>
                   <div className="space-y-3">
                      {summary.by_category?.map((cat, idx) => (
                        <div key={idx} className="space-y-1">
                           <div className="flex justify-between text-xs font-bold">
                              <span className="text-slate-400 uppercase tracking-tighter">{cat.category}</span>
                              <span className="text-lpu-orange">{cat.count} posts</span>
                           </div>
                           <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${(cat.count / summary.total) * 100}%` }}
                                className="h-full bg-lpu-orange" 
                              />
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
              )}
           </div>

           <div className="card">
              <h3 className="font-black text-slate-800 mb-4 flex items-center gap-2">
                <Info className="text-blue-500 w-5 h-5" />
                Your Voice Matters
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed font-medium">
                We value your thoughts on our networking, jobs, and events services. Help us improve your experience!
              </p>
           </div>
        </div>

        {/* Right: Submission and List */}
        <div className="md:w-2/3 space-y-8">
           <div className="card shadow-lg border-t-4 border-t-lpu-orange">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex flex-wrap gap-6 items-center justify-between border-b border-slate-50 pb-6">
                   <div className="space-y-1">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Rating</label>
                      <div className="flex gap-2 text-slate-200">
                        {[1,2,3,4,5].map(i => (
                          <Star 
                            key={i} 
                            onClick={() => setRating(i)}
                            className={`w-8 h-8 cursor-pointer transition-all hover:scale-110 ${i <= rating ? 'text-lpu-orange fill-lpu-orange' : 'hover:text-orange-200'}`} 
                          />
                        ))}
                      </div>
                   </div>
                   <div className="space-y-1 flex-grow md:max-w-[200px]">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Category</label>
                      <select 
                        className="w-full p-2.5 rounded-xl border-slate-200 font-bold text-slate-700"
                        value={formData.category}
                        onChange={e => setFormData({...formData, category: e.target.value})}
                      >
                        <option>General</option>
                        <option>Networking</option>
                        <option>Job Portal</option>
                        <option>Events</option>
                        <option>Donations</option>
                      </select>
                   </div>
                </div>

                <div className="space-y-4">
                   <div className="space-y-1">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Subject</label>
                      <input 
                        required 
                        className="w-full p-3 rounded-xl border-slate-200 font-bold"
                        placeholder="e.g. Better job filters needed"
                        value={formData.subject}
                        onChange={e => setFormData({...formData, subject: e.target.value})}
                      />
                   </div>
                   <div className="space-y-1">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Message</label>
                      <textarea 
                        required 
                        rows="3"
                        className="w-full p-3 rounded-xl border-slate-200"
                        placeholder="Share your detailed feedback here..."
                        value={formData.message}
                        onChange={e => setFormData({...formData, message: e.target.value})}
                      />
                   </div>
                </div>

                <div className="flex justify-end">
                  <button 
                    disabled={submitting}
                    className="btn-primary py-3 px-10 flex items-center gap-2"
                  >
                    {submitting ? 'Sending...' : 'Submit Feedback'}
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </form>
           </div>

           <div className="space-y-4">
              <div className="flex items-center justify-between px-2">
                 <h3 className="font-black text-slate-800 uppercase tracking-widest text-sm">Recent Feedback</h3>
                 <Filter className="w-4 h-4 text-slate-400 cursor-pointer" />
              </div>
              <div className="space-y-4">
                {loading ? (
                  [1,2,3].map(i => <div key={i} className="h-32 bg-slate-50 animate-pulse rounded-2xl"></div>)
                ) : (
                  feedbacks.map((fb) => (
                    <motion.div 
                      layout
                      key={fb.id}
                      className="card hover:border-lpu-orange/30 transition-all duration-300 group"
                    >
                      <div className="flex justify-between items-start mb-3">
                         <div className="flex items-center gap-2">
                            <div className="flex gap-0.5 text-lpu-orange">
                               {[1,2,3,4,5].map(i => <Star key={i} className={`w-3 h-3 ${i <= fb.rating ? 'fill-lpu-orange' : 'text-slate-100'}`} />)}
                            </div>
                            <span className="text-[10px] font-black bg-blue-50 text-blue-600 px-2 py-0.5 rounded uppercase tracking-widest">
                              {fb.category}
                            </span>
                         </div>
                         {fb.alumni_id === ALUMNI_ID && (
                           <button 
                            onClick={() => handleDelete(fb.id)}
                            className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all opacity-0 group-hover:opacity-100"
                           >
                             <Trash2 className="w-4 h-4" />
                           </button>
                         )}
                      </div>
                      <h4 className="font-black text-slate-800 mb-2">{fb.subject}</h4>
                      <p className="text-slate-600 text-sm leading-relaxed mb-4">{fb.message}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                         <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-500">
                              {fb.author_name?.charAt(0).toUpperCase() || 'A'}
                            </div>
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{fb.author_name || 'Anonymous'}</span>
                         </div>
                         <span className="text-[10px] font-bold text-slate-300">{new Date(fb.created_at).toLocaleDateString()}</span>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
