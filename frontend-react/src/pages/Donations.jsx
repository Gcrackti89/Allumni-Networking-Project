import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Smartphone, Landmark, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck, Heart, Trophy } from 'lucide-react';
import { initiatePayment, verifyOTP } from '../api';
import axios from 'axios';

export default function Donations() {
  const [amount, setAmount] = useState('');
  const [cause, setCause] = useState('Education Support');
  const [step, setStep] = useState('initial'); // initial, payment-methods, otp, success
  const [method, setMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [timer, setTimer] = useState(120);
  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);

  useEffect(() => {
    let interval;
    if (step === 'otp' && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const res = await axios.get('/api/donations');
      setHistory(res.data.data);
    } catch (error) {
      console.error('Error fetching history:', error);
    } finally {
      setHistoryLoading(false);
    }
  };

  const handleInitiate = async (e) => {
    e.preventDefault();
    if (!amount || amount <= 0) return alert('Please enter a valid amount');
    setLoading(true);
    try {
      const res = await initiatePayment({ alumni_id: 1, amount, cause, method }); // Defaulting to alumni_id 1 for demo
      setTransactionId(res.data.transactionId);
      setStep('otp');
    } catch (error) {
      alert('Error initiating payment');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    if (otp !== '123456') return alert('Invalid OTP (Hint: use 123456)');
    setLoading(true);
    try {
      await verifyOTP({ transactionId, otp });
      setStep('success');
      loadHistory(); // Reload history after success
    } catch (error) {
      alert('Verification failed');
    } finally {
      setLoading(false);
    }
  };

  const paymentMethods = [
    { id: 'card', label: 'Card', icon: CreditCard, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 'mobile', label: 'Mobile Banking', icon: Smartphone, color: 'text-pink-600', bg: 'bg-pink-50' },
    { id: 'net', label: 'Net Banking', icon: Landmark, color: 'text-indigo-600', bg: 'bg-indigo-50' }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 mb-20">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-black text-slate-800 flex items-center justify-center gap-3">
          <Heart className="w-10 h-10 text-lpu-orange fill-lpu-orange/10" />
          Make a Difference
        </h1>
        <p className="text-slate-500 font-medium max-w-lg mx-auto">
          Your contribution helps us build a better future for the current students and infrastructure.
        </p>
      </div>

      <div className="card shadow-2xl border-t-8 border-t-lpu-orange p-0 overflow-hidden bg-white/80 backdrop-blur-md">
        <div className="grid grid-cols-1 md:grid-cols-5 h-full">
          {/* Left Panel: Info */}
          <div className="md:col-span-2 bg-slate-900 p-8 text-white flex flex-col justify-between relative overflow-hidden">
             <div className="relative z-10 space-y-6">
                <div className="space-y-2">
                   <h3 className="text-2xl font-black">Secure Checkout</h3>
                   <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest">
                     <ShieldCheck className="w-4 h-4" />
                     SSL Encrypted
                   </div>
                </div>
                
                <div className="space-y-4">
                   <div className="flex justify-between items-center text-sm">
                     <span className="text-slate-400">Selected Cause:</span>
                     <span className="font-bold text-orange-400">{cause}</span>
                   </div>
                   <div className="flex justify-between items-center text-sm">
                     <span className="text-slate-400">Amount:</span>
                     <span className="text-2xl font-black">${amount || '0.00'}</span>
                   </div>
                </div>
             </div>

             <div className="relative z-10 pt-12">
               <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-4">Trusted By</div>
               <div className="flex gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                  <div className="text-xs font-black">VISA</div>
                  <div className="text-xs font-black">MasterCard</div>
                  <div className="text-xs font-black">bKash</div>
               </div>
             </div>
             <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-lpu-orange/10 rounded-full blur-3xl"></div>
          </div>

          {/* Right Panel: Interactive Form */}
          <div className="md:col-span-3 p-8">
            <AnimatePresence mode="wait">
              {step === 'initial' && (
                <motion.div 
                  key="initial"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Choose Cause</label>
                      <select 
                        value={cause} 
                        onChange={e => setCause(e.target.value)}
                        className="w-full p-3 rounded-xl border-slate-200 font-bold text-slate-700"
                      >
                        <option>Education Support</option>
                        <option>Medical Aid</option>
                        <option>Disaster Relief</option>
                        <option>Infrastructure</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Amount (USD)</label>
                      <div className="relative">
                        <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input 
                          type="number" 
                          placeholder="0.00"
                          className="w-full pl-10 pr-4 py-4 rounded-xl border-slate-200 text-3xl font-black focus:ring-4 focus:ring-lpu-orange/10 transition-all"
                          value={amount}
                          onChange={e => setAmount(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setStep('payment-methods')}
                    className="w-full btn-primary py-4 text-xl flex items-center justify-center gap-2 group"
                  >
                    Continue to Payment
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              )}

              {step === 'payment-methods' && (
                <motion.div 
                  key="methods"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2 text-slate-800 font-black mb-4">
                    <button onClick={() => setStep('initial')} className="text-slate-400 hover:text-slate-600 transition-colors">Back</button>
                    <span className="text-slate-300">/</span>
                    <span>Select Payment Method</span>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {paymentMethods.map(m => (
                      <button
                        key={m.id}
                        onClick={() => setMethod(m.id)}
                        className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${method === m.id ? 'border-lpu-orange bg-orange-50 shadow-md' : 'border-slate-100 hover:border-slate-300'}`}
                      >
                        <div className={`p-3 rounded-lg ${m.bg} ${m.color}`}>
                          <m.icon className="w-6 h-6" />
                        </div>
                        <span className="font-bold text-slate-700">{m.label}</span>
                        {method === m.id && <CheckCircle2 className="w-5 h-5 text-lpu-orange ml-auto" />}
                      </button>
                    ))}
                  </div>

                  <button 
                    onClick={handleInitiate}
                    disabled={loading}
                    className="w-full btn-primary py-4 text-xl flex items-center justify-center gap-2"
                  >
                    {loading ? <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent"></div> : `Pay $${amount}`}
                  </button>
                </motion.div>
              )}

              {step === 'otp' && (
                <motion.div 
                  key="otp"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-8 text-center"
                >
                  <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100 flex flex-col items-center gap-3">
                    <AlertCircle className="w-12 h-12 text-lpu-orange" />
                    <h3 className="text-xl font-black text-slate-800">Verification Required</h3>
                    <p className="text-slate-500 text-sm font-medium">A verification code has been sent to your registered device. Enter 123456 to simulate.</p>
                  </div>

                  <div className="space-y-4">
                    <input 
                      type="text" 
                      maxLength="6"
                      placeholder="0 0 0 0 0 0"
                      className="w-full text-center text-4xl font-black tracking-[0.5em] py-4 rounded-2xl border-slate-200 focus:ring-4 focus:ring-lpu-orange/10"
                      value={otp}
                      onChange={e => setOtp(e.target.value)}
                    />
                    <div className="flex items-center justify-between text-xs font-bold">
                       <div className="text-slate-400">Resend OTP in <span className="text-lpu-orange">{Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}</span></div>
                       <button className="text-blue-600 disabled:opacity-50" disabled={timer > 0}>Resend Now</button>
                    </div>
                  </div>

                  <button 
                    onClick={handleVerify}
                    disabled={loading || otp.length < 6}
                    className="w-full btn-primary py-4 text-xl"
                  >
                    {loading ? <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent mx-auto"></div> : 'Confirm Payment'}
                  </button>
                </motion.div>
              )}

              {step === 'success' && (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6 py-8"
                >
                  <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-16 h-16 text-emerald-500" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-3xl font-black text-slate-800">Success!</h2>
                    <p className="text-slate-500 font-medium">Thank you for your generous donation. Your transaction has been completed successfully.</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl inline-block border border-slate-100">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Transaction ID</span>
                    <span className="font-mono font-black text-slate-700">{transactionId}</span>
                  </div>
                  <div className="pt-4">
                    <button 
                      onClick={() => setStep('initial')}
                      className="text-lpu-orange font-black hover:underline"
                    >
                      Make Another Donation
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Donation History Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-lpu-orange" />
            Recent Donations
          </h2>
          <span className="bg-orange-100 text-lpu-orange text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
            Community Support
          </span>
        </div>

        <div className="card overflow-hidden p-0 border-slate-100 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Donor</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Cause</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {historyLoading ? (
                  [1,2,3].map(i => (
                    <tr key={i} className="animate-pulse">
                      <td colSpan="5" className="px-6 py-6 bg-slate-50/20"></td>
                    </tr>
                  ))
                ) : history.length > 0 ? (
                  history.slice(0, 10).map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-700">{item.donor_name || 'Anonymous'}</div>
                        <div className="text-[10px] text-slate-400 font-medium">{item.donor_email || 'No email'}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded-md">{item.cause}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-black text-slate-800">${item.amount}</span>
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-slate-500">
                        {new Date(item.donation_date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 text-emerald-500 font-bold text-[10px] uppercase tracking-widest">
                          <CheckCircle2 className="w-3 h-3" />
                          Verified
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-slate-400 font-bold">No donations yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function DollarSign(props) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
    </svg>
  );
}
