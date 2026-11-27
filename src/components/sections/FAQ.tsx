import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'What makes FinCraft different from traditional coaching?',
    answer: 'Traditional coaching institutions charge ₹1.5L–₹5L for full-syllabus packages where a single instructor teaches 16+ diverse chapters at a generic batch pace. FinCraft disaggregates the syllabus into a chapter-level marketplace: you discover and book verified practicing finance specialists who teach only the exact 1 or 2 chapters you are struggling with, in live 1-on-1 sessions.'
  },
  {
    question: 'Can I book just one chapter?',
    answer: 'Yes! That is the core premise of FinCraft. If you understand 90% of your syllabus and only need targeted breakthrough clarity on ASC 230 Cash Flows or IFRS 10 Consolidation, you book a single 60-minute session for that specific chapter without paying for an entire course.'
  },
  {
    question: 'Who teaches on FinCraft?',
    answer: 'FinCraft specialists are practicing finance professionals across India holding premier qualifications (Chartered Accountants, US CPAs, Australian CPAs, Canadian CPAs, CFA Charterholders, and US CMAs) with senior experience at Big Four accounting firms, investment banks, and multinational corporate finance divisions.'
  },
  {
    question: 'How will specialists be verified?',
    answer: 'Our vetting process includes official membership credential verification with professional registries (ICAI, AICPA, CPA Australia, CFA Institute), background verification, strict limitation to two signature chapters, and a live pedagogical concept simulation assessing visual and intuitive teaching ability.'
  },
  {
    question: 'Are sessions personalized?',
    answer: 'Every session is strictly live 1-on-1. There are no generic recorded batch lectures. The specialist adapts the lesson to your exact cognitive style, questions, and specific exam simulations.'
  },
  {
    question: 'Can I choose my learning style?',
    answer: 'Yes. During booking or the diagnostic, you can select Real-World Learner (business case studies), Fundamentals First (atomic balance sheet derivations), Exam-Focused (time traps and MCQs), or Visual & Intuitive (flowcharts and visual ledger mechanics). The specialist structures the hour accordingly.'
  },
  {
    question: 'Do I need to purchase an entire course?',
    answer: 'Never. FinCraft has zero full-course lock-in, recurring subscription requirements, or batch commitments. You pay per individual session as and when you need conceptual help.'
  },
  {
    question: 'Does FinCraft guarantee exam success?',
    answer: 'FinCraft does not make exaggerated or false pass-rate guarantees. Passing rigorous international examinations requires disciplined individual study, problem practice, and conceptual clarity. What FinCraft guarantees is access to a practicing subject-matter specialist dedicated to breaking down your target chapter until it makes sense.'
  },
  {
    question: 'Can I become a freelance specialist?',
    answer: 'Yes. Qualified finance professionals (CAs, CPAs, CFAs, CMAs) with practical experience can apply to teach their top two signature chapters, establish their own availability schedule, and set independent per-session honorariums.'
  },
  {
    question: 'Which certifications are supported?',
    answer: 'FinCraft currently supports five premier international finance qualifications: US CPA, Australian CPA, Canadian CPA, CFA (Chartered Financial Analyst), and US CMA (Certified Management Accountant).'
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-white border-b border-divider">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-champagne-light border border-champagne-border text-xs font-bold text-midnight uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-champagne-dark" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-midnight tracking-tight mb-4">
            Everything You Need to Know About FinCraft.
          </h2>
          <p className="text-sm sm:text-base text-slate-muted">
            Clear, honest answers about our chapter marketplace, specialist standards, and booking process.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-divider overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full p-5 text-left bg-alabaster hover:bg-slate-100 flex items-center justify-between gap-4 transition-colors focus-visible:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-bold text-midnight">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-muted shrink-0 transition-transform duration-200 ${
                      isOpen ? 'transform rotate-180 text-midnight' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="p-5 bg-white text-xs sm:text-sm text-slate-muted leading-relaxed border-t border-divider">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
