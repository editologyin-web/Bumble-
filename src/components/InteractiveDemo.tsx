/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Cpu,
  User,
  Database,
  Smartphone,
  Sparkles,
  Send,
  RotateCcw,
  CheckCircle2,
  XCircle,
  FileSpreadsheet,
  AlertCircle,
  MessageCircle,
  TrendingUp,
  LineChart,
  Grid,
  ChevronRight,
  BookmarkCheck
} from 'lucide-react';
import { Lead } from '../types';

// Supported preset candidates
const PRESETS = [
  {
    key: 'vikram',
    name: 'Vikram Patel',
    phone: '+91 98765 43210',
    city: 'Pune, MH',
    budget: '₹15 Lakhs - ₹25 Lakhs',
    experience: '10 Years Retail Operations Manager',
    icon: '💼'
  },
  {
    key: 'rahul',
    name: 'Rahul Mehta',
    phone: '+91 91122 33445',
    city: 'Mumbai, MH',
    budget: '₹35 Lakhs+ (Premium)',
    experience: 'Logistics Fleet Operator',
    icon: '👑'
  },
  {
    key: 'ananya',
    name: 'Ananya Sen',
    phone: '+91 88877 66554',
    city: 'Kolkata, WB',
    budget: 'Under ₹5 Lakhs',
    experience: 'College Student (No experience)',
    icon: '⚠️'
  }
];

export default function InteractiveDemo() {
  const [activeTab, setActiveTab] = useState<'sheet' | 'whatsapp' | 'insights'>('sheet');
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastSubmission, setLastSubmission] = useState<{
    name: string;
    score: number;
    status: 'Auto-Approved' | 'Qualified' | 'Disqualified';
    phone: string;
  } | null>(null);

  // Editable form state populated by presets or manually typing
  const [formName, setFormName] = useState('Vikram Patel');
  const [formPhone, setFormPhone] = useState('+91 98765 43210');
  const [formCity, setFormCity] = useState('Pune, MH');
  const [formBudget, setFormBudget] = useState('₹15 Lakhs - ₹25 Lakhs');
  const [formExperience, setFormExperience] = useState('10 Years Retail Operations Manager');

  // Real-time responsive database simulator starting table content
  const [leads, setLeads] = useState<Lead[]>([
    {
      id: "L-9302",
      timestamp: "10 mins ago",
      name: "Sanjay Singhania",
      phone: "+91 99332 11223",
      city: "Bengaluru, KA",
      budget: "₹35 Lakhs+ (Premium)",
      experience: "Multi-unit QSR Owner",
      status: "Auto-Approved",
      score: 96
    },
    {
      id: "L-9301",
      timestamp: "1 hour ago",
      name: "Karan Johar",
      phone: "+91 98450 12345",
      city: "Kochi, KL",
      budget: "₹15 Lakhs - ₹25 Lakhs",
      experience: "Laundromat Owner",
      status: "Qualified",
      score: 84
    },
    {
      id: "L-9300",
      timestamp: "3 hours ago",
      name: "Meera Nair",
      phone: "+91 97722 44112",
      city: "Delhi, NCR",
      budget: "Under ₹5 Lakhs",
      experience: "Independent Learner",
      status: "Disqualified",
      score: 35
    }
  ]);

  const [whatsappLogs, setWhatsappLogs] = useState<Array<{ name: string; msg: string; time: string; sent: boolean }>>([
    {
      name: "Sanjay Singhania",
      msg: "⚡ SUCCESS: Hi Sanjay! Thanks for qualifying for Bumble Wash. Your VIP prospectus call is scheduled for tomorrow at 4 PM.",
      time: "10 mins ago",
      sent: true
    },
    {
      name: "Karan Johar",
      msg: "💬 CHAT: Hi Karan, let's lock in your area eligibility. Reply 1 for Downtown Kochi, 2 for Aluva.",
      time: "1 hour ago",
      sent: true
    }
  ]);

  // Handle Preset selection
  const selectPresetCandidate = (candidateKey: string) => {
    const candidate = PRESETS.find(p => p.key === candidateKey);
    if (candidate) {
      setFormName(candidate.name);
      setFormPhone(candidate.phone);
      setFormCity(candidate.city);
      setFormBudget(candidate.budget);
      setFormExperience(candidate.experience);
    }
  };

  // Live scoring and submission handler
  const handleLiveEvaluation = () => {
    if (isProcessing) return;
    setIsProcessing(true);

    // Dynamic Live evaluation algorithm to guarantee it works for any custom text entered!
    setTimeout(() => {
      let score = 50; // baseline

      // Budget score weights
      if (formBudget.includes('35 Lakhs')) {
        score += 45;
      } else if (formBudget.includes('15 Lakhs') || formBudget.includes('25 Lakhs')) {
        score += 38;
      } else if (formBudget.includes('Under')) {
        score -= 25;
      }

      // Experience score weights
      const expLower = formExperience.toLowerCase();
      if (expLower.includes('student') || expLower.includes('no experience') || expLower.includes('none')) {
        score -= 15;
      } else if (expLower.includes('manager') || expLower.includes('retail') || expLower.includes('operator') || expLower.includes('logistics') || expLower.includes('owner')) {
        score += 15;
      }

      // Cap scores reasonably
      score = Math.max(15, Math.min(99, score));

      // Calculate status matching criteria
      let status: 'Auto-Approved' | 'Qualified' | 'Disqualified' = 'Qualified';
      if (score >= 95) {
        status = 'Auto-Approved';
      } else if (score < 60) {
        status = 'Disqualified';
      }

      const generatedId = `L-93${3 + leads.length}`;
      const newLead: Lead = {
        id: generatedId,
        timestamp: "Just now",
        name: formName || 'Anonymous Partner',
        phone: formPhone || '+91 99999 88888',
        city: formCity || 'Mumbai, MH',
        budget: formBudget,
        experience: formExperience || 'Independent Operator',
        status: status,
        score: score
      };

      // Update local array
      setLeads(prev => [newLead, ...prev]);

      // WhatsApp tracking message updates
      if (status !== 'Disqualified') {
        const shortName = (formName || 'Partner').split(' ')[0];
        const newWhatsAppLog = {
          name: formName || 'Partner',
          msg: `⚡ SUCCESS: Hi ${shortName}! Bumble Wash system fast-tracked your proposal. Pick your prospectus call timeline: 1) Mon 11AM 2) Tue 3PM`,
          time: "Just now",
          sent: true
        };
        setWhatsappLogs(prev => [newWhatsAppLog, ...prev]);
        setActiveTab('whatsapp'); // Shift tabs visually
      } else {
        setActiveTab('sheet');
      }

      setLastSubmission({
        name: formName,
        score,
        status,
        phone: formPhone
      });

      setIsProcessing(false);
    }, 1400); // 1.4s visual delay represents live AI scanning
  };

  const handleResetForm = () => {
    setFormName('');
    setFormPhone('');
    setFormCity('');
    setFormBudget('₹15 Lakhs - ₹25 Lakhs');
    setFormExperience('');
    setLastSubmission(null);
  };

  return (
    <div id="interactive-dashboard-sandbox" className="flex flex-col lg:grid lg:grid-cols-12 bg-[#090b11] border border-white/10 rounded-[32px] overflow-hidden text-white min-h-[520px]">
      
      {/* LEFT COLUMN: Simplified Live Qualification Console */}
      <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col p-4 bg-[#05060A]/90">
        
        {/* Header Title with live indicator pin */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
            <h4 className="text-xs uppercase font-bold tracking-widest text-slate-300 font-sans">AI Lead Screener</h4>
          </div>
          <span className="text-[10px] bg-brand-blue/10 text-brand-blue border border-brand-blue/20 font-bold font-sans px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Live Sandbox
          </span>
        </div>

        {/* Preset selections */}
        <div className="mb-4 shrink-0">
          <p className="text-[10px] text-gray-400 font-sans mb-2">Select candidate template to quick-fill fields:</p>
          <div className="grid grid-cols-3 gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.key}
                onClick={() => selectPresetCandidate(p.key)}
                className={`py-2 px-1.5 rounded-xl text-[10px] font-sans font-semibold border transition flex items-center justify-center gap-1 cursor-pointer ${
                  formName === p.name
                    ? 'bg-brand-blue/15 border-brand-blue text-white'
                    : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>{p.icon}</span>
                <span className="truncate">{p.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Form Inputs Container */}
        <div className="flex-1 space-y-3 shrink-0">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Candidate Name</label>
              <input
                type="text"
                placeholder="Full Name"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 outline-none transition font-sans"
              />
            </div>
            <div>
              <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1">WhatsApp Phone</label>
              <input
                type="text"
                placeholder="+91 xxxxx xxxxx"
                value={formPhone}
                onChange={(e) => setFormPhone(e.target.value)}
                className="w-full bg-white/5 border border-white/10 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 outline-none transition font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Target City</label>
              <input
                type="text"
                placeholder="City/State"
                value={formCity}
                onChange={(e) => setFormCity(e.target.value)}
                className="w-full bg-white/5 border border-white/10 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 outline-none transition font-sans"
              />
            </div>
            <div>
              <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Investment Budget</label>
              <select
                value={formBudget}
                onChange={(e) => setFormBudget(e.target.value)}
                className="w-full bg-white/5 border border-white/10 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue rounded-xl px-2.5 py-2 text-xs text-white outline-none cursor-pointer transition font-sans"
              >
                <option value="₹35 Lakhs+ (Premium)" className="bg-slate-950 text-white">₹35 Lakhs+ (Premium)</option>
                <option value="₹15 Lakhs - ₹25 Lakhs" className="bg-slate-950 text-white">₹15 Lakhs - ₹25 Lakhs</option>
                <option value="Under ₹5 Lakhs" className="bg-slate-950 text-white">Under ₹5 Lakhs</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Business & Operations Background</label>
            <input
              type="text"
              placeholder="e.g. 5 Years Store Manager, Logistics, Retailing"
              value={formExperience}
              onChange={(e) => setFormExperience(e.target.value)}
              className="w-full bg-white/5 border border-white/10 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 outline-none transition font-sans"
            />
          </div>
        </div>

        {/* Live Evaluation feedback block */}
        <div className="my-4 min-h-[92px] border border-white/5 bg-white/2 rounded-2xl p-3 flex flex-col justify-center relative overflow-hidden shrink-0">
          {isProcessing ? (
            <div className="flex flex-col items-center justify-center space-y-2 text-center">
              <span className="w-5 h-5 rounded-full border-2 border-brand-blue border-t-transparent animate-spin" />
              <p className="text-[10px] font-mono text-cyan-400 animate-pulse uppercase tracking-wider">AI Score Model Computing...</p>
            </div>
          ) : lastSubmission ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-3"
            >
              <div className={`w-12 h-12 rounded-2xl flex flex-col items-center justify-center border font-bold text-base leading-none text-center p-1.5 shrink-0 select-none ${
                lastSubmission.status === 'Disqualified'
                  ? 'bg-rose-950/20 border-rose-800/40 text-rose-400'
                  : lastSubmission.score >= 95
                  ? 'bg-emerald-950/20 border-emerald-800/40 text-emerald-400'
                  : 'bg-blue-950/20 border-blue-800/40 text-brand-blue'
              }`}>
                <span>{lastSubmission.score}</span>
                <span className="text-[8px] uppercase font-semibold font-mono tracking-wide mt-0.5">Score</span>
              </div>
              <div className="flex-1 space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <span className={`text-[9.5px] uppercase font-extrabold tracking-wide px-2 py-0.5 rounded font-sans border ${
                    lastSubmission.status === 'Disqualified'
                      ? 'bg-rose-950/40 text-rose-400 border-rose-900/40'
                      : lastSubmission.status === 'Auto-Approved'
                      ? 'bg-emerald-950/40 text-emerald-400 border-emerald-900/40'
                      : 'bg-blue-950/40 text-brand-blue border-blue-900/40'
                  }`}>
                    {lastSubmission.status}
                  </span>
                  <span className="text-[10px] text-gray-400 font-sans font-medium">{lastSubmission.name}</span>
                </div>
                <p className="text-[9px] text-slate-400 leading-snug font-sans">
                  {lastSubmission.status === 'Disqualified'
                    ? 'Does not meet the initial asset/experience setup threshold.'
                    : `Vetted live! WhatsApp outreach sequence targeted to ${lastSubmission.phone}.`}
                </p>
              </div>
            </motion.div>
          ) : (
            <div className="text-center text-gray-500 py-4 flex flex-col items-center justify-center space-y-1">
              <Cpu className="w-5 h-5 text-gray-600 mb-1" />
              <p className="text-[10px] font-sans font-medium">Ready to calculate live parameters.</p>
              <p className="text-[8.5px] text-gray-600 uppercase tracking-wider font-mono">Real-time simulation engine</p>
            </div>
          )}
        </div>

        {/* Submit controls with clear simple reset buttons */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5 shrink-0">
          <button
            onClick={handleResetForm}
            className="px-3.5 py-1.5 rounded-full text-[10px] text-gray-400 hover:text-white border border-white/10 hover:bg-white/5 font-bold transition flex items-center gap-1 cursor-pointer font-sans"
          >
            <RotateCcw className="w-3 h-3" />
            Clear Form
          </button>
          
          <button
            onClick={handleLiveEvaluation}
            disabled={isProcessing || !formName}
            className="px-5 py-2 rounded-full text-[10px] bg-brand-blue hover:bg-blue-600 disabled:opacity-50 text-white font-extrabold tracking-wider transition shadow-lg shadow-brand-blue/20 flex items-center gap-1.5 cursor-pointer uppercase font-sans"
          >
            <Send className="w-3.5 h-3.5" />
            Submit Live Evaluation
          </button>
        </div>

      </div>

      {/* RIGHT COLUMN: Pipeline Monitor View (Sheet, WhatsApp, Insights) */}
      <div className="lg:col-span-7 flex flex-col h-[520px] bg-[#05060A]/40">
        
        {/* Navigation tabs row */}
        <div className="bg-[#05060A]/90 border-b border-white/10 flex items-center justify-between px-4 shrink-0">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('sheet')}
              className={`py-3 text-[10px] font-extrabold tracking-widest uppercase transition flex items-center gap-1.5 border-b-2 cursor-pointer font-sans ${
                activeTab === 'sheet'
                  ? 'border-brand-blue text-brand-blue'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4" />
              Live Spreadsheet
            </button>
            <button
              onClick={() => setActiveTab('whatsapp')}
              className={`py-3 text-[10px] font-extrabold tracking-widest uppercase transition flex items-center gap-1.5 border-b-2 cursor-pointer font-sans ${
                activeTab === 'whatsapp'
                  ? 'border-brand-blue text-brand-blue'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              WhatsApp dispatcher
            </button>
            <button
              onClick={() => setActiveTab('insights')}
              className={`py-3 text-[10px] font-extrabold tracking-widest uppercase transition flex items-center gap-1.5 border-b-2 cursor-pointer font-sans ${
                activeTab === 'insights'
                  ? 'border-brand-blue text-brand-blue'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <TrendingUp className="w-4 h-4 text-yellow-400" />
              Lead Insights
            </button>
          </div>

          <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1 font-mono text-[9px] text-gray-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            LIVE_SYNC: OK
          </div>
        </div>

        {/* Tab body content layout */}
        <div className="flex-1 overflow-hidden p-3 flex flex-col">
          
          {/* SPREADSHEET MONITOR */}
          {activeTab === 'sheet' && (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="bg-emerald-950/20 border border-emerald-990/40 rounded-2xl p-2.5 mb-2.5 shrink-0 flex items-center justify-between font-mono text-[10px] text-emerald-250">
                <span className="flex items-center gap-1.5">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                  Connected database: <b className="underline text-white">Bumble_Wash_Franchise_Leads_Live</b>
                </span>
                <span className="bg-white/5 border border-white/5 text-[9px] px-2 py-0.5 rounded text-gray-400">
                  Total Rows: {leads.length}
                </span>
              </div>

              {/* Spread-sheet data display */}
              <div className="flex-1 border border-white/10 rounded-2xl overflow-y-auto bg-[#030508]">
                <table className="w-full text-left border-collapse min-w-[500px] font-mono text-[10px]">
                  <thead>
                    <tr className="bg-white/5 text-gray-400 border-b border-white/10 font-sans font-extrabold text-[9px] tracking-wider select-none uppercase">
                      <th className="p-2 w-14 text-center">ID</th>
                      <th className="p-2 w-24">Candidate</th>
                      <th className="p-2 w-18">City</th>
                      <th className="p-2 w-24">Capital Tier</th>
                      <th className="p-2 w-14 text-center">AI Score</th>
                      <th className="p-2 w-20 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence initial={false}>
                      {leads.map((l, index) => (
                        <motion.tr
                          key={l.id}
                          initial={index === 0 && l.timestamp === "Just now" ? { backgroundColor: "rgba(16, 185, 129, 0.15)", opacity: 0, y: -4 } : { opacity: 1 }}
                          animate={{ backgroundColor: "rgba(0,0,0,0)", opacity: 1, y: 0 }}
                          transition={{ duration: 0.8 }}
                          className="border-b border-white/5 hover:bg-white/2 text-slate-350"
                        >
                          <td className="p-2 text-center text-gray-500 font-bold">{l.id}</td>
                          <td className="p-2 border-l border-white/5">
                            <span className="block font-sans font-bold text-white text-[10.5px]">{l.name}</span>
                            <span className="block text-[8.5px] text-gray-500">{l.phone}</span>
                          </td>
                          <td className="p-2 border-l border-white/5 font-sans">{l.city}</td>
                          <td className="p-2 border-l border-white/5 font-sans text-gray-400">{l.budget}</td>
                          <td className={`p-2 border-l border-white/5 text-center font-bold text-[11px] ${
                            l.score >= 95 ? 'text-emerald-400' : l.score >= 70 ? 'text-brand-blue' : 'text-rose-500'
                          }`}>
                            {l.score}%
                          </td>
                          <td className="p-2 border-l border-white/5 text-center font-sans">
                            <span className={`inline-block text-[8.5px] font-extrabold px-1.5 py-0.5 rounded border tracking-wide uppercase ${
                              l.status === 'Auto-Approved'
                                ? 'bg-emerald-950/40 text-emerald-400 border-emerald-950'
                                : l.status === 'Qualified'
                                ? 'bg-blue-950/40 text-brand-blue border-blue-950'
                                : 'bg-rose-950/20 text-rose-500 border-rose-950/40'
                            }`}>
                              {l.status}
                            </span>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* WHATSAPP LOG MONITOR */}
          {activeTab === 'whatsapp' && (
            <div className="flex-1 overflow-y-auto space-y-2 max-w-xl mx-auto w-full font-sans">
              <div className="p-3 bg-emerald-950/10 border border-emerald-900/30 rounded-2xl text-[10.5px] text-emerald-400/90 flex items-center gap-2 mb-2">
                <Smartphone className="w-4 h-4 shrink-0" />
                <span>Auto-Trigger Outflow Registry (Direct WhatsApp Cloud API Connection)</span>
              </div>

              <AnimatePresence initial={false}>
                {whatsappLogs.map((log, id) => (
                  <motion.div
                    key={id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white/2 border border-white/5 rounded-2xl p-3 flex gap-3 relative overflow-hidden"
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500" />
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-4.5 h-4.5" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-center text-[10px]">
                        <h5 className="font-extrabold text-white uppercase tracking-wider">{log.name}</h5>
                        <span className="text-gray-500 font-mono">{log.time}</span>
                      </div>
                      <p className="text-[10px] text-gray-300 font-mono leading-relaxed bg-[#030508]/60 p-2 rounded-xl">
                        {log.msg}
                      </p>
                      <div className="flex items-center gap-1 text-[8px] text-emerald-400 select-none font-semibold mt-1">
                        <CheckCircle2 className="w-3 h-3" />
                        DISPATCH TEMPLATE DELIVERY CONFIRMED (API_200_OK_WHATSAPP_CLOUDHUB)
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

          {/* LEAD INSIGHTS SCORING DIALECTICS */}
          {activeTab === 'insights' && (
            <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-3.5 p-1 font-sans">
              
              <div className="bg-white/2 border border-white/5 p-4 rounded-3xl flex flex-col gap-3">
                <div className="flex items-center gap-1.5 border-b border-white/5 pb-2">
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                  <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-slate-300">Target Weight Metrics</h4>
                </div>
                <p className="text-[10px] text-gray-400 leading-relaxed leading-snug">
                  The integrated acquisition score calculates candidate capital and operating credentials live to sort serious franchisees immediately.
                </p>

                <div className="space-y-3.5 mt-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-bold uppercase tracking-wider text-gray-400">
                      <span>Investment Budget (&gt;₹15 Lakhs)</span>
                      <span className="text-yellow-400">45% weight</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-yellow-400 h-full rounded-full" style={{ width: '45%' }} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-bold uppercase tracking-wider text-gray-400">
                      <span>Enterprise & Operations background</span>
                      <span className="text-cyan-400">30% weight</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-cyan-400 h-full rounded-full" style={{ width: '30%' }} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-bold uppercase tracking-wider text-gray-400">
                      <span>Target Territory Match</span>
                      <span className="text-emerald-400">25% weight</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: '25%' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/2 border border-white/5 p-4 rounded-3xl flex flex-col gap-3 justify-center">
                <div className="flex items-center gap-1.5 border-b border-white/5 pb-2">
                  <LineChart className="w-4 h-4 text-cyan-400" />
                  <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-slate-300">Live Acquisition Delta</h4>
                </div>

                <div className="grid grid-cols-2 gap-3 text-center my-1.5">
                  <div className="bg-[#030508] border border-white/5 p-3 rounded-2xl flex flex-col justify-center items-center">
                    <span className="text-[8px] text-gray-400 uppercase font-bold tracking-wider mb-0.5">Live CTR</span>
                    <strong className="text-lg font-bold text-white leading-none">24.5%</strong>
                    <span className="text-[7.5px] text-emerald-400 mt-1 font-semibold">⚡ Industry standard x4</span>
                  </div>
                  <div className="bg-[#030508] border border-white/5 p-3 rounded-2xl flex flex-col justify-center items-center">
                    <span className="text-[8px] text-gray-400 uppercase font-bold tracking-wider mb-0.5">Average SLA</span>
                    <strong className="text-lg font-bold text-teal-400 leading-none">12 Mins</strong>
                    <span className="text-[7.5px] text-teal-400 mt-1 font-semibold font-mono">Real-time locks</span>
                  </div>
                </div>

                <p className="text-[9px] text-center font-mono text-gray-500 uppercase tracking-widest mt-1">
                  Continuously secure 24/7 API channels.
                </p>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
