import React from 'react';
import { CERTIFICATIONS } from '../../data/certifications';

export const TrustStrip: React.FC = () => {
  return (
    <section className="bg-white border-b border-divider py-6">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Left Text */}
          <div className="text-center md:text-left">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-muted">
              Built for serious candidates pursuing globally recognized finance qualifications
            </p>
            <p className="text-[11px] text-slate-light mt-0.5">
              Independent specialist talent marketplace. All marks belong to their respective credentialing bodies.
            </p>
          </div>

          {/* Typographic Marks (US CPA | AU CPA | CAN CPA | CFA | US CMA) */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
            {CERTIFICATIONS.map((cert) => (
              <div 
                key={cert.id}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-alabaster border border-divider text-xs font-bold text-midnight tracking-wider hover:border-champagne-border transition-colors duration-150"
                title={`${cert.name} — ${cert.examFocus}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-champagne" />
                <span>{cert.badge}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
