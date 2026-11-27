import React from 'react';
import { Award, CheckCircle2, ShieldCheck, BookOpen, GraduationCap } from 'lucide-react';

export const FounderSection: React.FC = () => {
  return (
    <section id="founder" className="py-20 md:py-28 bg-white border-b border-divider">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-champagne-light border border-champagne-border text-xs font-bold text-midnight uppercase tracking-wider mb-4">
            <Award className="w-3.5 h-3.5 text-champagne-dark" />
            <span>Academic Leadership & Authority</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight tracking-tight leading-tight mb-4">
            Designed With the Understanding That Finance Demands.
          </h2>
          <p className="text-base sm:text-lg text-slate-muted leading-relaxed">
            At the heart of FinCraft is an academic and professional standard shaped by real examination experience, 
            professional practice, and more than a decade of teaching.
          </p>
        </div>

        {/* Credentials and Standards Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Academic Credentials Spotlight */}
          <div className="lg:col-span-5 bg-alabaster rounded-2xl border border-divider p-6 sm:p-8 flex flex-col justify-between shadow-subtle">
            <div>
              {/* Founder Portrait & Identity Badge */}
              <div className="relative w-full aspect-[4/4] rounded-2xl border border-divider overflow-hidden mb-6 shadow-elevated group bg-white">
                <img
                  src="./rashmi-kathpal.jpg"
                  alt="CA Rashmi Kathpal — Founder & Academic Dean"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Floating identity pill at the bottom of the photo */}
                <div className="absolute bottom-3 left-3 right-3 bg-midnight/90 backdrop-blur-md text-white p-3 rounded-xl border border-midnight-soft shadow-floating">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                        CA Rashmi Kathpal
                      </h3>
                      <p className="text-[11px] text-champagne font-medium">
                        Founder & Academic Dean &bull; Chief Specialist Mentor
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-900/80 border border-emerald-500 text-[10px] font-bold text-emerald-200">
                      Verified Leader
                    </span>
                  </div>
                </div>
              </div>

              {/* Verified Leadership Credentials & Milestones */}
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-3 flex items-center justify-between">
                <span>Distinguished Qualifications</span>
                <span className="text-[10px] text-champagne-dark font-semibold">Triple Designation</span>
              </h3>
              
              <ul className="space-y-2.5 text-xs text-slate">
                <li className="flex items-start gap-2.5 font-bold text-midnight bg-white p-2.5 rounded-xl border border-divider shadow-subtle">
                  <span className="w-2 h-2 rounded-full bg-champagne shrink-0 mt-1.5" />
                  <div>
                    <span>Chartered Accountant (FCA, ICAI)</span>
                    <span className="block text-[11px] font-normal text-slate-muted">Premier Indian accounting qualification; active practice since 2013</span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5 font-bold text-midnight bg-white p-2.5 rounded-xl border border-divider shadow-subtle">
                  <span className="w-2 h-2 rounded-full bg-champagne shrink-0 mt-1.5" />
                  <div>
                    <span>US Certified Public Accountant (US CPA)</span>
                    <span className="block text-[11px] font-normal text-slate-muted">AICPA / NASBA international benchmark in US GAAP, FAR & REG</span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5 font-bold text-midnight bg-white p-2.5 rounded-xl border border-divider shadow-subtle">
                  <span className="w-2 h-2 rounded-full bg-champagne shrink-0 mt-1.5" />
                  <div>
                    <span>CPA Australia Designated Professional</span>
                    <span className="block text-[11px] font-normal text-slate-muted">Global authority in IFRS, AASB, and international corporate advisory</span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5 font-bold text-midnight bg-white p-2.5 rounded-xl border border-divider shadow-subtle">
                  <span className="w-2 h-2 rounded-full bg-emerald shrink-0 mt-1.5" />
                  <div>
                    <span>13+ Years of Continuous Elite Teaching</span>
                    <span className="block text-[11px] font-normal text-slate-muted">Over a decade transforming complex accounting into intuitive mental models</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-divider text-[11px] text-slate-muted flex items-center justify-between">
              <span>Shaping FinCraft's Quality & Vetting</span>
              <span className="font-bold text-midnight">Practice Since 2013</span>
            </div>
          </div>

          {/* Right Column: The Philosophy & Vetting Standards */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            {/* Core Philosophy Statement Card */}
            <div className="p-8 rounded-2xl bg-champagne-light/50 border border-champagne-border shadow-subtle">
              <span className="text-[10px] font-bold uppercase tracking-wider text-champagne-dark mb-2 block">
                The Core Pedagogical Creed &bull; CA Rashmi Kathpal
              </span>
              <blockquote className="text-xl sm:text-2xl font-serif italic text-midnight leading-relaxed mb-4">
                "We believe the person teaching a chapter should have genuine command of that chapter — and the ability to make its most difficult concepts understandable."
              </blockquote>
              <p className="text-xs text-slate-muted leading-relaxed">
                When accounting candidates sit for high-stakes international examinations, superficial memorization fails at the first unexpected simulation. Understanding only happens when an educator has wrestled with that specific standard in corporate reality.
              </p>
            </div>

            {/* Career Achievements & Impact Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-alabaster border border-divider text-center">
                <div className="text-2xl font-bold text-midnight font-serif">13+</div>
                <div className="text-[11px] text-slate-muted font-semibold mt-0.5">Years Teaching</div>
              </div>
              <div className="p-3.5 rounded-xl bg-alabaster border border-divider text-center">
                <div className="text-2xl font-bold text-midnight font-serif">5,000+</div>
                <div className="text-[11px] text-slate-muted font-semibold mt-0.5">Students Mentored</div>
              </div>
              <div className="p-3.5 rounded-xl bg-alabaster border border-divider text-center">
                <div className="text-2xl font-bold text-midnight font-serif">3 Global</div>
                <div className="text-[11px] text-slate-muted font-semibold mt-0.5">Charter Accreditations</div>
              </div>
              <div className="p-3.5 rounded-xl bg-alabaster border border-divider text-center">
                <div className="text-2xl font-bold text-midnight font-serif">2013</div>
                <div className="text-[11px] text-slate-muted font-semibold mt-0.5">Practice Established</div>
              </div>
            </div>

            {/* Specialist Vetting Standards Grid */}
            <div className="bg-alabaster rounded-2xl border border-divider p-6 sm:p-8">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-4">
                Dean's 4-Tier Specialist Vetting Framework
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-white border border-divider">
                  <div className="font-bold text-midnight mb-1 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald" />
                    <span>01. Registry Verification</span>
                  </div>
                  <p className="text-slate-muted leading-normal">
                    Direct validation of active licensure and good standing with ICAI, AICPA, CPA Australia, or CFA Institute.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-divider">
                  <div className="font-bold text-midnight mb-1 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-emerald" />
                    <span>02. Chapter Specialization</span>
                  </div>
                  <p className="text-slate-muted leading-normal">
                    Candidates are limited to 2 signature chapters, preventing dilution across unrelated syllabus areas.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-divider">
                  <div className="font-bold text-midnight mb-1 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-emerald" />
                    <span>03. Pedagogical Simulation</span>
                  </div>
                  <p className="text-slate-muted leading-normal">
                    Live 15-minute concept breakdown evaluated for cognitive clarity, whiteboard intuition, and empathy.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-divider">
                  <div className="font-bold text-midnight mb-1 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-emerald" />
                    <span>04. Continuous Review</span>
                  </div>
                  <p className="text-slate-muted leading-normal">
                    Strict 4.7+ rating retention threshold based on candidate breakthrough feedback and concept clarity metrics.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
