import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, Search, Mail, Book, Trash2, Camera, MapPin } from 'lucide-react';
import { fetchUsers, createUser, deleteUser } from '../api';

export default function Networking() {
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', department: '', skills: '', university: 'Gopalganj Science and Technology University' });
  const [pic, setPic] = useState(null);
  const [picPreview, setPicPreview] = useState(null);

  useEffect(() => {
    loadAlumni();
  }, []);

  const loadAlumni = async () => {
    try {
      const res = await fetchUsers();
      setAlumni(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    if (pic) data.append('profile_pic', pic);

    try {
      await createUser(data);
      alert('Alumni added successfully!');
      setIsAdding(false);
      setFormData({ name: '', email: '', department: '', skills: '', university: 'Gopalganj Science and Technology University' });
      setPic(null);
      setPicPreview(null);
      loadAlumni();
    } catch (error) {
      alert('Error adding alumni');
    }
  };

  const handleDelete = async (id, name) => {
    if (confirm(`Are you sure you want to delete ${name}?`)) {
      try {
        await deleteUser(id);
        loadAlumni();
      } catch (error) {
        alert('Error deleting user');
      }
    }
  };

  const filteredAlumni = alumni.filter(a => 
    a.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.department?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800">Networking Hub</h1>
          <p className="text-slate-500 font-medium">Connect with {alumni.length} fellow alumni</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-grow md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by name, email..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border-slate-200 focus:ring-2 focus:ring-lpu-orange focus:border-lpu-orange transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className="btn-primary flex items-center gap-2 whitespace-nowrap"
          >
            <UserPlus className="w-5 h-5" />
            {isAdding ? 'Cancel' : 'Add Person'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="card border-l-4 border-l-lpu-orange">
              <h3 className="text-lg font-bold mb-6 text-slate-700 flex items-center gap-2">
                <UserPlus className="text-lpu-orange" />
                Add New Alumni
              </h3>
              <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-1 flex flex-col items-center gap-4">
                   <div 
                    className="w-32 h-32 rounded-full border-4 border-dashed border-slate-200 flex items-center justify-center overflow-hidden cursor-pointer hover:border-lpu-orange transition-colors relative group"
                    onClick={() => document.getElementById('pic-upload').click()}
                   >
                     {picPreview ? (
                       <img src={picPreview} className="w-full h-full object-cover" />
                     ) : (
                       <div className="text-center">
                         <Camera className="w-8 h-8 text-slate-300 mx-auto" />
                         <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Upload Pic</span>
                       </div>
                     )}
                     <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <Camera className="text-white w-6 h-6" />
                     </div>
                   </div>
                   <input 
                    id="pic-upload"
                    type="file" 
                    className="hidden" 
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        setPic(file);
                        setPicPreview(URL.createObjectURL(file));
                      }
                    }}
                   />
                </div>
                <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Full Name *</label>
                    <input required type="text" className="w-full p-2.5 rounded-lg border-slate-200" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Email *</label>
                    <input required type="email" className="w-full p-2.5 rounded-lg border-slate-200" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Department</label>
                    <input type="text" className="w-full p-2.5 rounded-lg border-slate-200" value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Skills</label>
                    <input type="text" className="w-full p-2.5 rounded-lg border-slate-200" value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} />
                  </div>
                  <div className="md:col-span-2 flex justify-end pt-2">
                    <button type="submit" className="btn-primary px-10">Save Alumni</button>
                  </div>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-pulse">
          {[1,2,3,4,5,6,7,8].map(i => <div key={i} className="h-64 bg-slate-200 rounded-2xl"></div>)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredAlumni.map((person) => (
            <motion.div 
              layout
              key={person.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ y: -5 }}
              className="card group relative"
            >
              <button 
                onClick={() => handleDelete(person.id, person.name)}
                className="absolute top-3 right-3 p-2 bg-red-50 text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              
              <div className="flex flex-col items-center text-center">
                {person.profile_pic ? (
                  <img src={person.profile_pic} className="w-24 h-24 rounded-full object-cover border-4 border-slate-50 mb-4 shadow-sm" />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center text-3xl font-black text-lpu-orange border-4 border-slate-50 mb-4 shadow-sm">
                    {person.name?.charAt(0).toUpperCase()}
                  </div>
                )}
                <h3 className="font-black text-slate-800 text-lg leading-tight mb-1">{person.name}</h3>
                <div className="flex items-center gap-1 text-slate-400 text-xs font-bold mb-4">
                  <Mail className="w-3 h-3" />
                  {person.email}
                </div>
                
                <div className="w-full space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 p-2 rounded-lg">
                    <Book className="w-4 h-4 text-lpu-orange" />
                    <span>{person.course || person.department || 'N/A'}</span>
                  </div>
                  <div className="text-[10px] font-black text-blue-600 uppercase tracking-widest bg-blue-50 py-1 px-2 rounded-full inline-block">
                    {person.skills || 'General Member'}
                  </div>
                </div>
                
                <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 mt-auto">
                  <MapPin className="w-3 h-3" />
                  {person.university || 'GSTU'}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
