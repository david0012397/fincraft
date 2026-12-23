import React from 'react';
import { ShieldCheck, CheckCircle2, AlertTriangle, FileText, Lock, RefreshCw } from 'lucide-react';

export const TrustAndSafety: React.FC = () => {
  return (
    <section className="py-20 md:py-24 bg-alabaster border-b border-divider">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-divider text-xs font-semibold text-slate-muted uppercase tracking-wider mb-4 shadow-subtle">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald" />
            <span>Transparency & Credibility Standards</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-midnight tracking-tight mb-4">
            Built on Rigor, Transparency, and Safety.
          </h2>
          <p className="text-sm sm:text-base text-slate-muted max-w-2xl mx-auto">
            How the CRK1 operational platform intends to assess qualifications, protect students, and uphold absolute academic integrity.
          </p>
        </div>

        {/* 6 Standards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          
          <div className="p-6 rounded-2xl bg-white border border-divider shadow-subtle">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-midnight flex items-center justify-center font-bold mb-4">
              <CheckCircle2 className="w-5 h-5 text-emerald" />
            </div>
            <h3 className="text-sm font-bold text-midnight mb-1.5">
              Professional Qualification Audit
            </h3>
            <p className="text-xs text-slate-muted leading-relaxed">
              Every specialist's licensure is cross-checked against governing registries (ICAI, AICPA, CPA Australia, CFA Institute) before profile activation.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-divider shadow-subtle">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-midnight flex items-center justify-center font-bold mb-4">
              <FileText className="w-5 h-5 text-emerald" />
            </div>
            <h3 className="text-sm font-bold text-midnight mb-1.5">
              Chapter-Specific Subject Depth
            </h3>
            <p className="text-xs text-slate-muted leading-relaxed">
              Specialists are restricted to a maximum of two signature chapters, ensuring that teaching comes from deep, active corporate immersion rather than general theory.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-divider shadow-subtle">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-midnight flex items-center justify-center font-bold mb-4">
              <RefreshCw className="w-5 h-5 text-emerald" />
            </div>
            <h3 className="text-sm font-bold text-midnight mb-1.5">
              Continuous Student Feedback Loops
            </h3>
            <p className="text-xs text-slate-muted leading-relaxed">
              Every 1-on-1 session collects structured candidate ratings on clarity, pacing, and problem solving. Specialists maintain a 4.7+ average to remain active.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-divider shadow-subtle">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-midnight flex items-center justify-center font-bold mb-4">
              <Lock className="w-5 h-5 text-emerald" />
            </div>
            <h3 className="text-sm font-bold text-midnight mb-1.5">
              Transparent Session Pricing
            </h3>
            <p className="text-xs text-slate-muted leading-relaxed">
              Zero hidden charges or full-course lock-ins. CA Foundation Rescue Packs are clearly priced: ₹499 Group Rescue (90 min), ₹1,499 1-on-1 Rescue (60 min), and ₹1,299 per student 3-Session Mastery Pack (group, 90 min each, min. 4 students).
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-divider shadow-subtle">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-midnight flex items-center justify-center font-bold mb-4">
              <AlertTriangle className="w-5 h-5 text-champagne-dark" />
            </div>
            <h3 className="text-sm font-bold text-midnight mb-1.5">
              Pre-Payment Clarity
            </h3>
            <p className="text-xs text-slate-muted leading-relaxed">
              Students choose their level, subject, chapter, and slot. CRK1 assigns the right founder-checked rescuer and shows the chapter, date, time, price, and assigned teacher before payment.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-divider shadow-subtle">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-midnight flex items-center justify-center font-bold mb-4">
              <ShieldCheck className="w-5 h-5 text-emerald" />
            </div>
            <h3 className="text-sm font-bold text-midnight mb-1.5">
              Certification Body Independence
            </h3>
            <p className="text-xs text-slate-muted leading-relaxed">
              CRK1 is an independent talent marketplace. AICPA, CFA Institute, CPA Australia, and IMA do not endorse, sponsor, or administer this platform.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
