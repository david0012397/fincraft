import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Menu, 
  X, 
  Calendar, 
  GraduationCap, 
  ArrowRight,
  ShieldCheck,
  Bookmark
} from 'lucide-react';

interface NavbarProps {
  onOpenDiagnostic: () => void;
  onOpenEducator: () => void;
  onOpenDashboard: () => void;
  bookingCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenDiagnostic,
  onOpenEducator,
  onOpenDashboard,
  bookingCount
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'bg-alabaster/95 backdrop-blur-md shadow-subtle border-b border-divider'
          : 'bg-alabaster/80 backdrop-blur-sm border-b border-divider/60'
      }`}
    >
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand / Logo */}
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-3 group focus-visible:ring-2 focus-visible:ring-midnight focus-visible:rounded"
          aria-label="FinCraft Homepage"
        >
          {/* Custom geometric logo mark: Ledger + Structured Chapter Blocks + Geometric F */}
          <div className="relative w-10 h-10 rounded-lg bg-midnight flex items-center justify-center shadow-subtle transition-transform duration-200 group-hover:scale-105 border border-midnight-soft">
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Abstract ledger vertical spine */}
              <line x1="6" y1="4" x2="6" y2="20" stroke="#C5A059" strokeWidth="2.5" strokeLinecap="round" />
              {/* Chapter 1 block */}
              <rect x="10" y="5" width="8" height="3" rx="1" fill="#FFFFFF" />
              {/* Chapter 2 block (Champagne accent) */}
              <rect x="10" y="10.5" width="6" height="3" rx="1" fill="#C5A059" />
              {/* Verified progress dot */}
              <circle cx="16" cy="18" r="2" fill="#059669" />
            </svg>
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-midnight">
              Fin<span className="text-champagne font-serif italic font-normal text-2xl ml-0.5">Craft</span>
            </span>
            <span className="hidden sm:block text-[10px] tracking-wider uppercase text-slate-muted font-medium">
              Learn From Those Who Master It
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm font-medium text-slate shrink-0">
          <button
            onClick={() => scrollTo('marketplace')}
            className="text-slate hover:text-midnight transition-colors duration-150 whitespace-nowrap"
          >
            Find a Specialist
          </button>
          <button
            onClick={() => scrollTo('how-it-works')}
            className="text-slate hover:text-midnight transition-colors duration-150 whitespace-nowrap"
          >
            How It Works
          </button>
          <button
            onClick={() => scrollTo('educators')}
            className="text-slate hover:text-midnight transition-colors duration-150 whitespace-nowrap"
          >
            For Educators
          </button>
          <button
            onClick={() => scrollTo('ecosystem')}
            className="text-slate hover:text-midnight transition-colors duration-150 whitespace-nowrap"
          >
            Corporate Talent
          </button>
          <button
            onClick={() => scrollTo('founder')}
            className="text-slate hover:text-midnight transition-colors duration-150 whitespace-nowrap"
          >
            About
          </button>
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-2 xl:gap-3 shrink-0">
          {/* Student Dashboard & Bookings Pill */}
          <button
            onClick={onOpenDashboard}
            className="relative flex items-center gap-2 px-3 py-1.5 xl:px-3.5 xl:py-2 text-xs font-semibold text-midnight bg-white hover:bg-slate-50 border border-divider rounded-full transition-colors duration-150 shadow-subtle shrink-0"
            title="Open Student Dashboard"
          >
            <Calendar className="w-3.5 h-3.5 text-champagne" />
            <span className="whitespace-nowrap">My Bookings</span>
            {bookingCount > 0 && (
              <span className="w-4 h-4 xl:w-5 xl:h-5 rounded-full bg-midnight text-white text-[10px] font-bold flex items-center justify-center">
                {bookingCount}
              </span>
            )}
          </button>

          {/* Diagnostic CTA */}
          <button
            onClick={onOpenDiagnostic}
            className="flex items-center gap-1.5 xl:gap-2 px-3 py-1.5 xl:px-4 xl:py-2 text-xs font-semibold text-midnight bg-champagne-light hover:bg-champagne-light/80 border border-champagne-border rounded-full transition-colors duration-150 shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-champagne-dark" />
            <span className="hidden xl:inline whitespace-nowrap">Learning Diagnostic</span>
            <span className="inline xl:hidden whitespace-nowrap">Diagnostic</span>
          </button>

          {/* Primary Educator CTA */}
          <button
            onClick={onOpenEducator}
            className="flex items-center gap-1.5 xl:gap-2 px-3 py-1.5 xl:px-4 xl:py-2 text-xs font-semibold text-white bg-midnight hover:bg-midnight-soft border border-midnight-soft rounded-full transition-colors duration-150 shadow-subtle shrink-0"
          >
            <GraduationCap className="w-3.5 h-3.5 text-champagne" />
            <span className="hidden xl:inline whitespace-nowrap">Teach Your Best Chapter</span>
            <span className="inline xl:hidden whitespace-nowrap">Teach Chapter</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenDashboard}
            className="relative p-2 rounded-md text-midnight hover:bg-slate-100"
            aria-label="My Bookings"
          >
            <Calendar className="w-5 h-5" />
            {bookingCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-midnight text-white text-[9px] font-bold flex items-center justify-center">
                {bookingCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate hover:text-midnight focus:outline-none"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-divider px-6 py-5 shadow-elevated">
          <nav className="flex flex-col space-y-3.5 pb-4 border-b border-divider text-sm font-medium">
            <button
              onClick={() => scrollTo('marketplace')}
              className="text-left py-1 text-slate hover:text-midnight font-medium"
            >
              Find a Specialist
            </button>
            <button
              onClick={() => scrollTo('how-it-works')}
              className="text-left py-1 text-slate hover:text-midnight font-medium"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollTo('educators')}
              className="text-left py-1 text-slate hover:text-midnight font-medium"
            >
              For Educators
            </button>
            <button
              onClick={() => scrollTo('ecosystem')}
              className="text-left py-1 text-slate hover:text-midnight font-medium"
            >
              Corporate Talent Marketplace
            </button>
            <button
              onClick={() => scrollTo('founder')}
              className="text-left py-1 text-slate hover:text-midnight font-medium"
            >
              About & Academic Standards
            </button>
          </nav>

          <div className="pt-4 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDiagnostic();
              }}
              className="w-full py-2.5 px-4 text-xs font-semibold text-midnight bg-champagne-light border border-champagne-border rounded-lg flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-champagne-dark" />
              Take Free Learning Diagnostic
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEducator();
              }}
              className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-midnight hover:bg-midnight-soft rounded-lg flex items-center justify-center gap-2"
            >
              <GraduationCap className="w-4 h-4 text-champagne" />
              Teach Your Best Chapter
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
