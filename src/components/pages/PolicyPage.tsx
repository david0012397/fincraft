import React from 'react';
import { ArrowLeft, ShieldCheck, FileText, RefreshCw } from 'lucide-react';
import { PageRoute } from '../../types';
import { useCurrency } from '../../contexts/CurrencyContext';

interface PolicyPageProps {
  type: 'privacy-policy' | 'terms' | 'refund-policy';
  onBackHome: () => void;
  onNavigatePolicy: (page: PageRoute) => void;
}

export const PolicyPage: React.FC<PolicyPageProps> = ({
  type,
  onBackHome,
  onNavigatePolicy
}) => {
  const { formatFromInr } = useCurrency();
  const meta = {
    'privacy-policy': {
      title: 'Privacy Policy',
      icon: ShieldCheck,
      updated: 'December 2026',
      sections: [
        {
          heading: '1. Information We Collect',
          body: 'When you take a free chapter diagnostic, join a waitlist, or book a chapter rescue session on CRK1 Education (crk1.com), we collect your name, mobile / WhatsApp number, email address (if provided), selected qualification level, chapter, diagnostic score, and identified weak areas.'
        },
        {
          heading: '2. How We Use Your Information',
          body: 'Your diagnostic responses and contact details are used solely to generate your chapter mistake report, assign a founder-checked rescuer matched to your chapter and time slot, coordinate live sessions over WhatsApp or video call, and notify you when January 2027 subjects open if you join a waitlist.'
        },
        {
          heading: '3. Data Protection & Third-Party Tools',
          body: 'We do not sell or rent student contact details to third parties. Authentication and session data use Firebase/Google services where enabled, and diagnostic lead logs are restricted to authorized CRK1 academic coordinators.'
        },
        {
          heading: '4. Registered Office & Privacy Contact',
          body: 'CRK1 Education Technologies — Registered Office: 632R, Model Town, Jalandhar, Punjab, India. For access, correction, or deletion of your student records, write to CRK1team@gmail.com or message our official WhatsApp support at +91-7889100266.'
        }
      ]
    },
    terms: {
      title: 'Terms & Conditions',
      icon: FileText,
      updated: 'December 2026',
      sections: [
        {
          heading: '1. Scope of Service & Pricing',
          body: `CRK1 Education provides chapter-specific diagnostic assessments and live online chapter rescue sessions: CA Foundation Group Rescue (${formatFromInr(499)} per student, 90 minutes), CA Foundation 1-on-1 Rescue (${formatFromInr(1499)}, 60 minutes), and CA Foundation 3-Session Mastery Pack (${formatFromInr(1299)} per student — group, 90 minutes each, minimum 4 Foundation students). Students select their level, subject, chapter, and time slot; CRK1 assigns the suitable founder-checked rescuer and shows their name before payment.`
        },
        {
          heading: '2. No Examination Guarantees',
          body: 'CRK1 provides conceptual clarity, mistake diagnosis, and exam-oriented practice. We do not promise or guarantee specific examination marks, ranks, or pass outcomes, as examination performance depends on individual student effort and ICAI/exam body evaluation.'
        },
        {
          heading: '3. Session Conduct & Scheduling',
          body: 'Students must join scheduled rescue sessions on time. Rescheduling requests made at least 12 hours before the confirmed slot are accommodated subject to faculty slot availability.'
        },
        {
          heading: '4. Independent Platform & Registered Office',
          body: 'CRK1 Education is an independent educational platform operated from 632R, Model Town, Jalandhar, Punjab, India (WhatsApp: +91-7889100266, Email: CRK1team@gmail.com) and is not affiliated with or endorsed by ICAI, AICPA, IMA, CPA Australia, CPA Canada, CFA Institute, or ACCA.'
        }
      ]
    },
    'refund-policy': {
      title: 'Refund & Cancellation Policy',
      icon: RefreshCw,
      updated: 'December 2026',
      sections: [
        {
          heading: '1. Full Pre-Payment Clarity',
          body: `Before making any payment on CRK1, you are shown the exact chapter, date, time, price (${formatFromInr(499)} Group Rescue 90 min, ${formatFromInr(1499)} 1-on-1 Rescue 60 min, or ${formatFromInr(1299)} per student 3-Session Mastery Pack — group, 90 minutes each, minimum 4 Foundation students), and your CRK1-assigned rescuer.`
        },
        {
          heading: '2. Cancellation Before Session Start',
          body: 'If you cancel at least 24 hours before your scheduled session, you may choose either a 100% refund to your original payment method or a free reschedule to another available slot.'
        },
        {
          heading: '3. Missed Sessions & Partial Packs',
          body: 'If CRK1 or an assigned rescuer cancels or is unable to conduct a confirmed session, a 100% refund or immediate replacement slot is provided. For the 3-Session Mastery Pack, unused remaining sessions cancelled with 24+ hours notice are refunded on a pro-rata basis.'
        },
        {
          heading: '4. Refund Processing Timeline & Contact',
          body: 'Approved refunds are initiated within 3–5 business days. To request a reschedule or refund, email CRK1team@gmail.com or message our WhatsApp coordinator at +91-7889100266 with your booking reference. Registered Office: 632R, Model Town, Jalandhar, Punjab, India.'
        }
      ]
    }
  }[type];

  const Icon = meta.icon;

  return (
    <section className="py-16 md:py-24 bg-alabaster min-h-[70vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-midnight hover:text-champagne-dark mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        <div className="bg-white rounded-2xl border border-divider p-6 sm:p-10 shadow-subtle space-y-6">
          <div className="border-b border-divider pb-5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-champagne-dark">
              <Icon className="w-4 h-4" />
              CRK1 Education Legal &amp; Policies
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-midnight mt-2">{meta.title}</h1>
            <p className="text-xs text-slate-muted mt-1">Last updated: {meta.updated}</p>
          </div>

          <div className="space-y-5">
            {meta.sections.map((sec) => (
              <div key={sec.heading} className="space-y-1.5">
                <h2 className="text-sm sm:text-base font-bold text-midnight">{sec.heading}</h2>
                <p className="text-xs sm:text-sm text-slate leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>

          <div className="pt-5 border-t border-divider flex flex-wrap gap-3 text-xs font-semibold">
            <button
              type="button"
              onClick={() => onNavigatePolicy('privacy-policy')}
              className={`px-3 py-1.5 rounded-lg border ${type === 'privacy-policy' ? 'bg-midnight text-white border-midnight' : 'bg-alabaster text-midnight border-divider'}`}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigatePolicy('terms')}
              className={`px-3 py-1.5 rounded-lg border ${type === 'terms' ? 'bg-midnight text-white border-midnight' : 'bg-alabaster text-midnight border-divider'}`}
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onNavigatePolicy('refund-policy')}
              className={`px-3 py-1.5 rounded-lg border ${type === 'refund-policy' ? 'bg-midnight text-white border-midnight' : 'bg-alabaster text-midnight border-divider'}`}
            >
              Refund Policy
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
