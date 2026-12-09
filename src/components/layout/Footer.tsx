import React from 'react';
import { CertificationId, PageRoute } from '../../types';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenDiagnostic: () => void;
  onOpenExpertModal: () => void;
  onOpenDashboard: () => void;
  onSelectCertification: (cert: CertificationId) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenDiagnostic,
  onOpenExpertModal,
  onOpenDashboard,
  onSelectCertification
}) => {
  return (
    <footer className="bg-alabaster-pure border-t border-divider text-slate pt-16 pb-12">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-divider">
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-midnight flex items-center justify-center border border-midnight-soft">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <line x1="6" y1="4" x2="6" y2="20" stroke="#C5A059" strokeWidth="2.5" strokeLinecap="round" />
                  <rect x="10" y="5" width="8" height="3" rx="1" fill="#FFFFFF" />
                  <rect x="10" y="10.5" width="6" height="3" rx="1" fill="#C5A059" />
                  <circle cx="16" cy="18" r="2" fill="#059669" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-midnight">
                CRK<span className="text-champagne font-serif italic text-2xl ml-0.5">1</span>
              </span>
            </div>

            <p className="text-xs text-slate-muted max-w-sm leading-relaxed">
              "Learn From Those Who Master It."
              <br />
              A category-defining premium finance talent marketplace connecting serious candidates with practicing chapter experts across India.
            </p>

            <div className="pt-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-muted mb-1">
                Prototype Inquiries & Support
              </div>
              <a
                href="mailto:hello@crk1.example"
                className="text-xs font-semibold text-midnight hover:text-champagne-dark underline decoration-champagne"
              >
                hello@crk1.example
              </a>
            </div>
          </div>

          {/* Col 2: Programs & Pages */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-midnight mb-3.5">
              Programs & Pages
            </h4>
            <ul className="space-y-2 text-xs text-slate-muted font-medium">
              <li>
                <button onClick={() => onNavigate('home', 'marketplace')} className="hover:text-midnight transition-colors">
                  Chapter Experts Marketplace
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('students')} className="hover:text-midnight transition-colors">
                  Students Hub &amp; Lecture Tracker
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('trainings')} className="hover:text-midnight transition-colors">
                  Trainings for Students
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('placements')} className="hover:text-midnight transition-colors">
                  Placements & Interview Prep
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('partnerships')} className="hover:text-midnight transition-colors">
                  Partnership Programs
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
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="hover:text-midnight transition-colors text-left"
                >
                  Student &amp; Teacher Login
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: For Experts */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-midnight mb-3.5">
              For Experts
            </h4>
            <ul className="space-y-2 text-xs text-slate-muted font-medium">
              <li>
                <button onClick={onOpenExpertModal} className="hover:text-midnight transition-colors">
                  Join CRK1 as an Expert
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('home', 'experts')} className="hover:text-midnight transition-colors">
                  Why Teach With CRK1
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('home', 'founder')} className="hover:text-midnight transition-colors">
                  Expert Vetting Standards
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('partnerships')} className="hover:text-midnight transition-colors">
                  Institutional Collaborations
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
                <button
                  onClick={() => {
                    onSelectCertification('US CPA');
                    onNavigate('home', 'marketplace');
                  }}
                  className="hover:text-midnight transition-colors"
                >
                  US CPA
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCertification('Australian CPA');
                    onNavigate('home', 'marketplace');
                  }}
                  className="hover:text-midnight transition-colors"
                >
                  Australian CPA
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCertification('Canadian CPA');
                    onNavigate('home', 'marketplace');
                  }}
                  className="hover:text-midnight transition-colors"
                >
                  Canadian CPA
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCertification('CFA');
                    onNavigate('home', 'marketplace');
                  }}
                  className="hover:text-midnight transition-colors"
                >
                  CFA
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCertification('US CMA');
                    onNavigate('home', 'marketplace');
                  }}
                  className="hover:text-midnight transition-colors"
                >
                  US CMA
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar & Legal Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-light text-center md:text-left">
          <div>
            &copy; {new Date().getFullYear()} CRK1 Education Technologies. All rights reserved.
          </div>

          <div className="max-w-xl text-[10px] leading-relaxed text-slate-light">
            CRK1 is an independent education marketplace. CPA, CFA, CMA, and other certification trademarks are the property of AICPA, CFA Institute, CPA Australia, CPA Canada, and IMA respectively. CRK1 is not affiliated with or endorsed by these bodies. All profiles and bookings on this site represent demonstrative prototype content.
          </div>
        </div>
      </div>
    </footer>
  );
};
