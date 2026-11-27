import React from 'react';
import { Sparkles } from 'lucide-react';
import { CertificationId } from '../../types';

interface FooterProps {
  onOpenDiagnostic: () => void;
  onOpenEducator: () => void;
  onOpenDashboard: () => void;
  onSelectCertification: (cert: CertificationId) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenDiagnostic,
  onOpenEducator,
  onOpenDashboard,
  onSelectCertification
}) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-alabaster-pure border-t border-divider text-slate pt-16 pb-12">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-divider">
          
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-midnight flex items-center justify-center border border-midnight-soft">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <line x1="6" y1="4" x2="6" y2="20" stroke="#C5A059" strokeWidth="2.5" strokeLinecap="round" />
                  <rect x="10" y="5" width="8" height="3" rx="1" fill="#FFFFFF" />
                  <rect x="10" y="10.5" width="6" height="3" rx="1" fill="#C5A059" />
                  <circle cx="16" cy="18" r="2" fill="#059669" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-midnight">
                Fin<span className="text-champagne font-serif italic text-2xl ml-0.5">Craft</span>
              </span>
            </div>

            <p className="text-xs text-slate-muted max-w-sm leading-relaxed">
              "Learn From Those Who Master It."
              <br />
              A category-defining premium finance talent marketplace connecting serious candidates with practicing chapter specialists across India.
            </p>

            <div className="pt-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-muted mb-1">
                Prototype Inquiries & Support
              </div>
              <a
                href="mailto:hello@fincraft.example"
                className="text-xs font-semibold text-midnight hover:text-champagne-dark underline decoration-champagne"
              >
                hello@fincraft.example
              </a>
            </div>
          </div>

          {/* Col 2: Platform */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-midnight mb-3.5">
              Platform
            </h4>
            <ul className="space-y-2 text-xs text-slate-muted font-medium">
              <li>
                <button onClick={() => scrollTo('marketplace')} className="hover:text-midnight transition-colors">
                  Find a Specialist
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('how-it-works')} className="hover:text-midnight transition-colors">
                  How It Works
                </button>
              </li>
              <li>
                <button onClick={onOpenDiagnostic} className="hover:text-midnight transition-colors">
                  Learning Diagnostic
                </button>
              </li>
              <li>
                <button onClick={onOpenDashboard} className="hover:text-midnight transition-colors">
                  My Bookings & Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: For Professionals */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-midnight mb-3.5">
              For Professionals
            </h4>
            <ul className="space-y-2 text-xs text-slate-muted font-medium">
              <li>
                <button onClick={onOpenEducator} className="hover:text-midnight transition-colors">
                  Teach on FinCraft
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('founder')} className="hover:text-midnight transition-colors">
                  Specialist Standards
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('ecosystem')} className="hover:text-midnight transition-colors">
                  Corporate Talent
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Qualifications Supported */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-midnight mb-3.5">
              Certifications
            </h4>
            <ul className="space-y-2 text-xs text-slate-muted font-medium">
              <li>
                <button onClick={() => { onSelectCertification('US CPA'); scrollTo('marketplace'); }} className="hover:text-midnight transition-colors">
                  US CPA
                </button>
              </li>
              <li>
                <button onClick={() => { onSelectCertification('Australian CPA'); scrollTo('marketplace'); }} className="hover:text-midnight transition-colors">
                  Australian CPA
                </button>
              </li>
              <li>
                <button onClick={() => { onSelectCertification('Canadian CPA'); scrollTo('marketplace'); }} className="hover:text-midnight transition-colors">
                  Canadian CPA
                </button>
              </li>
              <li>
                <button onClick={() => { onSelectCertification('CFA'); scrollTo('marketplace'); }} className="hover:text-midnight transition-colors">
                  CFA
                </button>
              </li>
              <li>
                <button onClick={() => { onSelectCertification('US CMA'); scrollTo('marketplace'); }} className="hover:text-midnight transition-colors">
                  US CMA
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar & Legal Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-light text-center md:text-left">
          <div>
            &copy; {new Date().getFullYear()} FinCraft Education Technologies. All rights reserved.
          </div>

          <div className="max-w-xl text-[10px] leading-relaxed text-slate-light">
            FinCraft is an independent education marketplace. CPA, CFA, CMA, and other certification trademarks are the property of AICPA, CFA Institute, CPA Australia, CPA Canada, and IMA respectively. FinCraft is not affiliated with or endorsed by these bodies. All profiles and bookings on this site represent demonstrative prototype content.
          </div>
        </div>

      </div>
    </footer>
  );
};
