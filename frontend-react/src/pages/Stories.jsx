import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Plus, Trash2, Quote, User, GraduationCap, ArrowRight } from 'lucide-react';
import { fetchStories, submitStory, deleteStory } from '../api';

export default function Stories() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ title: '', content: '', achievement: '' });
  const [submitting, setSubmitting] = useState(false);
  const ALUMNI_ID = 9;

  useEffect(() => {
    loadStories();
  }, []);

  const loadStories = async () => {
    try {
      const res = await fetchStories();
      setStories(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return alert('Title and Content are required');
    setSubmitting(true);
    try {
      await submitStory({ ...formData, alumni_id: ALUMNI_ID });
      alert('Story submitted successfully!');
      setIsAdding(false);
      setFormData({ title: '', content: '', achievement: '' });
      loadStories();
    } catch (error) {
      alert('Error submitting story');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this story?')) {
      try {
        await deleteStory(id);
        loadStories();
      } catch (error) {
        alert('Error deleting story');
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-slate-800 flex items-center gap-3">
            <Trophy className="text-lpu-orange w-10 h-10" />
            Success Stories
          </h1>
          <p className="text-slate-500 font-medium">Inspiring journeys from our global alumni community</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="btn-primary flex items-center gap-2 px-8 py-4 rounded-2xl"
        >
          {isAdding ? 'Cancel' : <><Plus className="w-6 h-6" /> Share Your Story</>}
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="card shadow-2xl border-2 border-lpu-orange/20">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Story Title *</label>
                      <input 
                        required 
                        className="w-full p-4 rounded-xl border-slate-200 text-lg font-bold"
                        placeholder="e.g. My Journey to GSTU"
                        value={formData.title}
                        onChange={e => setFormData({...formData, title: e.target.value})}
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Key Achievement</label>
                      <input 
                        className="w-full p-4 rounded-xl border-slate-200 text-lg font-bold text-blue-600"
                        placeholder="e.g. Senior Engineer @ Google"
                        value={formData.achievement}
                        onChange={e => setFormData({...formData, achievement: e.target.value})}
                      />
                   </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Your Story *</label>
                  <textarea 
                    required 
                    rows="5"
                    className="w-full p-4 rounded-xl border-slate-200"
                    placeholder="Tell us about your challenges, triumphs, and the role GSTU played..."
                    value={formData.content}
                    onChange={e => setFormData({...formData, content: e.target.value})}
                  />
                </div>
                <div className="flex justify-end">
                   <button 
                    disabled={submitting}
                    className="btn-primary px-12 py-4 flex items-center gap-2 text-lg"
                   >
                     {submitting ? 'Submitting...' : 'Post Success Story'}
                     <ArrowRight className="w-6 h-6" />
                   </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="columns-1 md:columns-2 gap-8 space-y-8">
        {loading ? (
          [1,2,3,4].map(i => <div key={i} className="h-64 bg-slate-100 animate-pulse rounded-3xl mb-8"></div>)
        ) : (
          stories.map((story) => (
            <motion.div 
              layout
              key={story.id}
              className="break-inside-avoid bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group relative"
            >
              {story.alumni_id === ALUMNI_ID && (
                <button 
                  onClick={() => handleDelete(story.id)}
                  className="absolute top-4 right-4 p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              )}
              
              <Quote className="w-12 h-12 text-orange-100 mb-4 fill-orange-50" />
              
              <div className="space-y-4">
                <h3 className="text-2xl font-black text-slate-800 leading-tight">{story.title}</h3>
                <div className="bg-blue-50 px-3 py-1.5 rounded-lg inline-flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-blue-600" />
                  <span className="text-xs font-black text-blue-700 uppercase tracking-wider">{story.achievement || 'Notable Achievement'}</span>
                </div>
                <p className="text-slate-600 leading-relaxed text-lg">{story.content}</p>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-50 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-lpu-orange font-black">
                  {story.author_name?.charAt(0).toUpperCase() || 'A'}
                </div>
                <div>
                   <div className="font-black text-slate-800 uppercase tracking-wide text-sm">{story.author_name || 'Anonymous Alumni'}</div>
                   <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                     <GraduationCap className="w-3 h-3" />
                     {story.author_course || 'GSTU Alumni'}
                   </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
