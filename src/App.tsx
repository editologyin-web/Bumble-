/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Megaphone,
  Globe,
  Bot,
  CheckSquare,
  Database,
  MessageCircle,
  Phone,
  ArrowRight,
  Sparkles,
  Check,
  Award,
  Zap,
  Clock,
  ShieldCheck,
  Building2,
  FileSignature,
  FileSpreadsheet,
  Signature
} from 'lucide-react';
import Spotlight from './components/Spotlight';
import SplineScene from './components/SplineScene';
import ContainerScroll from './components/ContainerScroll';
import InteractiveDemo from './components/InteractiveDemo';

export default function App() {
  const [activatedTier, setActivatedTier] = useState<'none' | 'complete' | 'site_only'>('none');

  const steps = [
    {
      num: "01",
      icon: Megaphone,
      title: "Awareness",
      subtitle: "Multi-Channel Ad Injection",
      desc: "Franchise seeker sees a high-impact ad on Instagram, Facebook, or WhatsApp targeted exactly to active business profiles in high-density territories.",
      color: "from-blue-500/10 to-blue-600/5",
      iconColor: "text-blue-500",
    },
    {
      num: "02",
      icon: Globe,
      title: "Landing Page",
      subtitle: "Bespoke Conversational Interface",
      desc: "They click and land directly on Bumble Wash's optimized landing page. No dense menu noise—just a single laser-guided Call to Action.",
      color: "from-indigo-500/10 to-indigo-600/5",
      iconColor: "text-indigo-400",
    },
    {
      num: "03",
      icon: Bot,
      title: "AI Chatbot",
      subtitle: "Instant 24/7 Screening",
      desc: "Our automated BumbleBot chats immediately. Zero latency. Screens for qualification criteria, eliminating standard waiting queues.",
      color: "from-cyan-500/10 to-cyan-600/5",
      iconColor: "text-cyan-400",
    },
    {
      num: "04",
      icon: CheckSquare,
      title: "Lead Qualification",
      subtitle: "Smart Capital Matching",
      desc: "The bot queries applicant name, territory, liquid capital, and store management history, calculating a custom Lead Authority Score.",
      color: "from-emerald-500/10 to-emerald-600/5",
      iconColor: "text-emerald-400",
    },
    {
      num: "05",
      icon: Database,
      title: "Lead Capture",
      subtitle: "Live Google Sheet Ingestion",
      desc: "All vetted leads flow seamlessly into your secure central cloud database and Google Sheets with clear status indicators.",
      color: "from-yellow-500/10 to-yellow-600/5",
      iconColor: "text-yellow-500",
    },
    {
      num: "06",
      icon: MessageCircle,
      title: "WhatsApp Automation",
      subtitle: "Tailored Multi-Touch Outreach",
      desc: "Qualified applicants receive a customized WhatsApp template with scheduling calendar links, instantly locking their sales call while interest is high.",
      color: "from-teal-500/10 to-teal-600/5",
      iconColor: "text-teal-400",
    },
    {
      num: "07",
      icon: Phone,
      title: "Conversion Close",
      subtitle: "High-Caliber Phone Call",
      desc: "Your development directors step in only to finalize contracts with highly vetted, capital-ready candidates. Conversion efficiency increases by 4x.",
      color: "from-purple-500/10 to-purple-600/5",
      iconColor: "text-purple-400",
    }
  ];

  return (
    <div className="min-h-screen bg-[#05060A] font-sans text-white relative">
      
      {/* 1. HERO SECTION */}
      <section id="hero-section" className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden bg-[#05060A] text-white">
        {/* Background glow meshes as requested by Immersive UI */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
        
        {/* Spotlight system tracking cursor */}
        <Spotlight />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          {/* Header Bar */}
          <nav className="flex justify-between items-center mb-16 md:mb-20 relative z-10">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-cyan-400 flex items-center justify-center shadow-lg shadow-brand-blue/30 overflow-hidden relative">
                <div className="absolute inset-x-0 bottom-0 bg-yellow-400 h-1.5" />
                <span className="font-extrabold text-base text-white tracking-tighter">B</span>
              </div>
              <div>
                <h3 className="font-heading font-extrabold tracking-tight text-white leading-none">Bumble Wash</h3>
                <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase mt-0.5 block">Franchise Portal Demo</span>
              </div>
            </div>
            
            <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-brand-blue">
              VIP Executive Pitch — Legacy Preview
            </div>
          </nav>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Column: Copy */}
            <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-[11px] text-brand-blue font-semibold uppercase tracking-wider rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
                Bespoke Acquisition Solution
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white leading-[0.95] max-w-2xl font-sans uppercase">
                FRANCHISE <br/> <span className="text-brand-blue">ACQUISITION</span> <br/> SYSTEM
              </h1>
              
              <p className="text-base md:text-lg text-gray-400 leading-relaxed max-w-xl">
                Automated lead capture, qualification, and conversion. The complete engine designed specifically to scale your premium washing brand.
              </p>

              {/* Stats badges matched to Immersive UI specs */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 w-full">
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <div className="text-2xl font-bold text-brand-blue">24/7</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider">System Active</div>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <div className="text-2xl font-bold text-brand-blue">0 MIN</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider">Response Time</div>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <div className="text-2xl font-bold text-brand-blue">100%</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider">Leads Captured</div>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <div className="text-2xl font-bold text-brand-blue">₹5L+</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider">Per Franchise</div>
                </div>
              </div>

              {/* Hero Call to Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mt-6 w-full sm:w-auto">
                <button
                  onClick={() => {
                    const el = document.getElementById('container-scroll-section');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-8 py-4 bg-brand-blue hover:bg-blue-600 text-white rounded-full font-bold transition shadow-lg shadow-brand-blue/30 flex items-center justify-center gap-3 w-fit cursor-pointer group text-sm"
                >
                  VIEW THE WORKFLOW
                  <ArrowRight className="w-5 h-5 transition group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById('pricing-plans-section');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full font-bold transition flex items-center justify-center gap-1.5 cursor-pointer text-sm"
                >
                  Review VIP Proposal
                </button>
              </div>
            </div>

            {/* Hero Right Column: Cyber machine core animation */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-brand-blue/10 blur-[80px] rounded-full pointer-events-none" />
              <SplineScene />
            </div>

          </div>
        </div>
      </section>


      {/* 2. THE SYSTEM WORKFLOW (7-Step Pitch Grid/Timeline) */}
      <section id="workflow-section" className="py-20 md:py-28 bg-[#05060A] overflow-hidden relative">
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24 flex flex-col items-center">
            <span className="text-[11px] font-bold text-brand-blue uppercase tracking-wider bg-white/5 border border-white/10 px-3 py-1 rounded-full mb-4">
              Step-by-Step Acquisition Pipeline
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans uppercase">
              The 7-Step Lead Pipeline
            </h2>
            <p className="text-sm md:text-base text-gray-400 mt-4 max-w-xl">
              Here is the exact conversion funnel we are deploying for Bumble Wash. Each step operates automatically to convert cold inquiries into capital-ready franchise contract meetings.
            </p>
          </div>

          {/* Stagger Grid of Timeline Items */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            
            {/* Background connection axis line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/5 -translate-y-1/2 hidden lg:block z-0" />

            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="bg-white/5 border border-white/10 rounded-[32px] p-6 relative z-10 transition-all hover:bg-white/[0.08] hover:border-brand-blue/30 flex flex-col group backdrop-blur-sm"
                >
                  {/* Number bubble badge floating inside card */}
                  <div className="absolute top-4 right-6 font-mono font-black text-white/5 text-4xl group-hover:text-brand-blue/10 transition">
                    {step.num}
                  </div>

                  {/* Icon Wrapper Circle */}
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-inner mb-6`}>
                    <Icon className={`w-5 h-5 ${step.iconColor}`} />
                  </div>

                  {/* Copy details */}
                  <h3 className="font-bold text-base text-white tracking-tight flex items-center gap-1.5 font-sans">
                    {step.title}
                  </h3>
                  <span className="text-[11px] text-brand-blue font-bold tracking-wider uppercase mt-1 mb-3 block">
                    {step.subtitle}
                  </span>
                  <p className="text-xs leading-relaxed text-gray-400 flex-1">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Interactive Flow visual link */}
          <div className="mt-12 text-center relative z-10">
            <p className="text-xs text-slate-400 font-medium">
              Want to test how this operates in real time? Click below to launch the automated sandbox.
            </p>
            <button
              onClick={() => {
                const el = document.getElementById('container-scroll-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="mt-3.5 inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white text-xs font-bold transition cursor-pointer"
            >
              Interactive Chat Simulator
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </section>


      {/* 3. WOW FACTOR SIMULATOR & CONTAINER SCROLL DEMO */}
      <section id="container-scroll-section" className="bg-[#05060A] text-white relative py-12 md:py-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,123,255,0.06),transparent_60%)]" />
        
        <div className="max-w-7xl mx-auto px-6">
          <ContainerScroll
            titleComponent={
              <div className="flex flex-col items-center">
                <span className="text-[11px] font-mono tracking-widest text-cyan-400 uppercase bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full mb-4">
                  Proprietary Tech Pipeline
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4 uppercase">
                  Watch Growth Happen Automagically
                </h2>
                <p className="text-gray-400 text-xs md:text-sm max-w-xl mx-auto leading-relaxed font-sans">
                  Below is the interactive visual sandbox of our pipeline core. Select a candidate on the left to test their capital credentials, send their automated answers, and watch the central Google Sheet log lead records live!
                </p>
              </div>
            }
          >
            <InteractiveDemo />
          </ContainerScroll>
        </div>
      </section>


      {/* 4. ROI & STATS BAR */}
      <section id="roi-stats" className="bg-[#05060A]/80 backdrop-blur-md border-t border-b border-white/10 text-white py-14 overflow-hidden relative shadow-lg">
        {/* Background bubbles styling to match Bumble Wash laundry aspect */}
        <div className="absolute top-0 bottom-0 left-0 right-0 pointer-events-none select-none overflow-hidden opacity-5">
          <div className="w-12 h-12 rounded-full border border-white absolute bottom-4 left-1/4 animate-bubble-slow" />
          <div className="w-8 h-8 rounded-full border border-white absolute top-4 right-1/4 animate-bubble-fast" />
          <div className="w-16 h-16 rounded-full border border-white absolute bottom-1/2 right-1/3 animate-bubble-slow" style={{ animationDelay: '2s' }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y-2 md:divide-y-0 lg:divide-x divide-white/10 select-none">
            
            <div className="flex flex-col items-center text-center p-3">
              <Clock className="w-6 h-6 text-brand-blue mb-2 animate-pulse" />
              <strong className="text-3xl md:text-4xl font-extrabold tracking-tight block text-brand-blue">24/7</strong>
              <span className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-slate-400 mt-1 text-center font-sans">
                System Active
              </span>
            </div>

            <div className="flex flex-col items-center text-center p-3 pt-8 md:pt-3 lg:pt-3">
              <strong className="text-3xl md:text-4xl font-extrabold tracking-tight block text-white">0 min</strong>
              <span className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-slate-400 mt-1 text-center font-sans">
                Response Time
              </span>
            </div>

            <div className="flex flex-col items-center text-center p-3 pt-8 md:pt-3 lg:pt-3">
              <strong className="text-3xl md:text-4xl font-extrabold tracking-tight block text-white">100%</strong>
              <span className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-slate-400 mt-1 text-center font-sans">
                Leads Captured
              </span>
            </div>

            <div className="flex flex-col items-center text-center p-3 pt-8 md:pt-3 lg:pt-3">
              <strong className="text-3xl md:text-4xl font-extrabold tracking-tight block text-white">₹5L+ Saved</strong>
              <span className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-slate-400 mt-1 text-center font-sans">
                Per Franchise Setup
              </span>
            </div>

          </div>
        </div>
      </section>


      {/* 5. PRICING & INVESTMENT (LEGACY VIP DISCOUNT - CRITICAL CLOSE) */}
      <section id="pricing-plans-section" className="py-20 md:py-28 bg-[#05060A] relative border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,rgba(0,123,255,0.03),transparent_35%)]" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          <div className="text-center max-w-4xl mx-auto mb-16 md:mb-20 flex flex-col items-center">
            <span className="text-[11px] font-bold text-yellow-500 uppercase tracking-widest bg-yellow-400/10 px-4 py-1.5 rounded-full mb-4 border border-yellow-400/20 flex items-center gap-1.5 font-sans">
              <Award className="w-3.5 h-3.5 fill-yellow-400/30 text-yellow-500" />
              Special Client Pricing Matrix
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans uppercase">
              Pricing Breakdown
            </h2>
            <p className="text-sm md:text-base text-gray-400 mt-4 max-w-xl font-sans">
              Because Bumble Wash is a <b className="text-brand-blue">Legacy Agency Partner</b>, we are bypassing our traditional service tier structures to offer our ultimate setup package.
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid md:grid-cols-12 gap-8 items-center max-w-4xl mx-auto">
            
            {/* Plan 1: Complete System (HIGH CONVERTING - HIGHLIGHTED) */}
            <div className="md:col-span-7 bg-white border-2 border-brand-blue rounded-[32px] p-6 md:p-8 relative shadow-2xl overflow-hidden flex flex-col min-h-[520px] text-slate-900">
              {/* Recommended Accent ribbon */}
              <div className="absolute -top-[1px] right-6 bg-brand-blue text-white text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-b-xl flex items-center gap-1 shadow-md shadow-brand-blue/10 font-sans">
                <Zap className="w-3.5 h-3.5 fill-white text-white" />
                RECOMMENDED
              </div>

              {/* VIP Discount Indicator Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-400/10 border border-yellow-400/35 text-[10px] text-yellow-700 font-bold uppercase tracking-wider rounded-full self-start mb-5 animate-pulse font-sans">
                <Award className="w-3.5 h-3.5 text-yellow-600 fill-yellow-600/10" />
                10% VIP Discount Applied
              </div>

              <h3 className="text-xl md:text-2xl font-bold font-sans text-slate-900 tracking-tight">
                Complete Core System
              </h3>
              <p className="text-xs text-slate-500 mt-1.5 max-w-sm font-sans">
                Complete Franchise Acquisition Engine. Includes Bespoke Fast-loading Franchise System Website, 24/7 AI-screening BumbleBot CRM integration, Live Google Sheets triggers, and Automated WhatsApp sequence flow.
              </p>

              <div className="my-6 border-t border-b border-slate-100 py-5 space-y-4 font-sans">
                {/* One time Fee with Anchoring */}
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="text-slate-400 font-medium text-xs block">Onetime Setup Fee</span>
                    <span className="text-slate-400 line-through text-sm font-semibold block mt-0.5">₹16,650</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-brand-blue uppercase bg-brand-blue/10 border border-brand-blue/20 px-2 py-0.5 rounded mr-1 inline-block align-middle mb-1 font-sans">SAVE ₹1,650</span>
                    <strong className="text-3xl font-extrabold text-[#007BFF] font-sans inline-block align-middle">₹15,000</strong>
                  </div>
                </div>

                {/* Terms break */}
                <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex justify-between items-center text-xs">
                  <span className="text-slate-500 font-medium font-sans">Payment Terms</span>
                  <span className="text-slate-800 font-bold bg-white px-2 py-1 rounded border border-slate-150">
                    50% Upfront (<b>₹7,500</b>) to begin
                  </span>
                </div>

                {/* Monthly Retainer */}
                <div className="flex justify-between items-baseline pt-2">
                  <div>
                    <span className="text-slate-400 font-medium text-xs block">Ongoing System Retainer</span>
                    <span className="text-slate-400 line-through text-xs font-medium block mt-0.5">₹950/mo</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase block">Your Price</span>
                    <strong className="text-xl font-bold text-[#007BFF] font-sans">₹850<span className="text-xs font-normal text-slate-400 font-sans">/month</span></strong>
                  </div>
                </div>
              </div>

              {/* Plan features checkmarks */}
              <ul className="space-y-3 mb-8 text-xs text-slate-600 flex-1">
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-brand-blue" />
                  </span>
                  <span>Bumble Wash customized UI Landing Framework & Copy</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-brand-blue" />
                  </span>
                  <span>Interactive 24/7 AI Qualification Bot (BumbleBot Core)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-brand-blue" />
                  </span>
                  <span>Real-time Secure Google Sheets Database integrations</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-brand-blue" />
                  </span>
                  <span>Instant Automated WhatsApp follow-up templates</span>
                </li>
              </ul>

              {/* Action Button */}
              {activatedTier === 'complete' ? (
                <div className="w-full py-3.5 text-center bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl font-bold text-sm font-sans flex items-center justify-center gap-1.5 animate-pulse">
                  <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
                  Core System Proposal Activated!
                </div>
              ) : (
                <button
                  onClick={() => setActivatedTier('complete')}
                  className="w-full py-3.5 bg-brand-blue hover:bg-blue-600 text-white rounded-xl font-bold transition shadow-lg shadow-brand-blue/20 flex items-center justify-center gap-2 hover:scale-[1.01] cursor-pointer text-sm font-sans"
                >
                  <Zap className="w-4 h-4 fill-white" />
                  Activate Core System Proposal
                </button>
              )}
            </div>


            {/* Plan 2: Website Only */}
            <div className="md:col-span-5 bg-white/5 border border-white/10 rounded-[32px] p-6 relative shadow-xl flex flex-col min-h-[480px] text-white">
              
              {/* VIP Discount Indicator Badge */}
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-yellow-400/10 border border-yellow-400/20 text-[9px] text-yellow-500 font-bold uppercase tracking-wider rounded-full self-start mb-4 font-sans">
                10% VIP Discount
              </div>

              <h3 className="text-lg font-bold text-white font-sans">
                Franchise Site Only
              </h3>
              <p className="text-xs text-gray-400 mt-1 max-w-sm font-sans">
                Franchise Landing Page Setup only. Static conversion content with manual email captures. Does not include AI automated bot flow or automated WhatsApp triggers.
              </p>

              <div className="my-5 border-t border-b border-white/10 py-4 space-y-3 font-sans">
                {/* One time Fee with Anchoring */}
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="text-gray-400 font-medium text-xs block">Onetime Setup Fee</span>
                    <span className="text-gray-500 line-through text-xs font-semibold block mt-0.5">₹7,800</span>
                  </div>
                  <div className="text-right">
                    <strong className="text-2xl font-bold text-white font-sans">₹7,000</strong>
                  </div>
                </div>

                {/* Terms break */}
                <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl flex justify-between items-center text-[10.5px]">
                  <span className="text-gray-400 font-medium">Terms</span>
                  <span className="text-white font-bold">50% Upfront (<b>₹3,500</b>)</span>
                </div>

                {/* Monthly Retainer */}
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="text-gray-400 font-medium text-xs block">Hosting Retainer</span>
                    <span className="text-gray-500 line-through text-xs block">₹450/mo</span>
                  </div>
                  <div className="text-right">
                    <strong className="text-lg font-bold text-white font-sans">₹400<span className="text-xs font-normal text-gray-400">/mo</span></strong>
                  </div>
                </div>
              </div>

              {/* Plan features checkmarks */}
              <ul className="space-y-3 mb-6 text-xs text-gray-400 flex-1">
                <li className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                    <Check className="w-3 text-brand-blue" />
                  </span>
                  <span>Bumble Wash customized UI Landing copy</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                    <Check className="w-3 text-brand-blue" />
                  </span>
                  <span>Manual Lead Form database integration</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                    <Check className="w-3 text-brand-blue" />
                  </span>
                  <span>High-speed deployment & hosting setup</span>
                </li>
              </ul>

              {/* Action Button */}
              {activatedTier === 'site_only' ? (
                <div className="w-full py-3 text-center bg-emerald-950/40 text-emerald-400 border border-emerald-800/40 rounded-full font-bold text-xs font-sans flex items-center justify-center gap-1.5 animate-pulse">
                  <Check className="w-4 h-4 text-emerald-400 stroke-[3]" />
                  Franchise Site Tier Activated!
                </div>
              ) : (
                <button
                  onClick={() => setActivatedTier('site_only')}
                  className="w-full py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full font-bold transition flex items-center justify-center gap-1.5 cursor-pointer text-xs font-sans"
                >
                  Activate Franchise Site Proposal
                </button>
              )}
            </div>

          </div>

          {/* Success Summary Activation Banner */}
          {activatedTier !== 'none' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="mt-12 p-5 bg-[#0a0c14] border border-brand-blue/20 rounded-3xl max-w-xl mx-auto text-center space-y-2 relative shadow-xl overflow-hidden font-sans"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-full blur-xl" />
              <div className="w-10 h-10 rounded-full bg-brand-blue/15 border border-brand-blue/30 text-brand-blue flex items-center justify-center mx-auto mb-1 animate-bounce">
                <ShieldCheck className="w-5 h-5 text-brand-blue" />
              </div>
              <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">
                VIP Proposal Locked & Activated!
              </h4>
              <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                You have activated your exclusive legacy rate with the 10% discount applied. Your automatic CRM pipeline databases have synchronized securely. Check the live sandbox above or your WhatsApp feed!
              </p>
            </motion.div>
          )}

          {/* Verification terms */}
          <div className="mt-12 text-center max-w-md mx-auto space-y-1.5">
            <div className="flex justify-center items-center gap-1 text-[11px] text-slate-400 font-sans">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              Guaranteed launch on production servers in under 14 working days.
            </div>
            <p className="text-[10px] text-slate-400 italic font-sans">
              *All pricing configurations shown reflect the exclusive legacy discount of 10%. Retainer contracts run month-to-month.
            </p>
          </div>

        </div>
      </section>


      {/* 6. MINIMAL FOOTER */}
      <footer className="py-12 bg-slate-950 text-slate-500 text-center select-none border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6 space-y-2">
          <p className="text-xs font-sans tracking-tight">
            © 2026 Bumble Wash. All Demo Assets Configured Internally for Pitch Presentation.
          </p>
          <p className="text-[10px] font-mono tracking-widest uppercase text-slate-600 block">
            Powered by Axxro Digital
          </p>
        </div>
      </footer>

    </div>
  );
}
