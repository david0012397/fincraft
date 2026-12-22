import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Menu,
  X,
  Calendar,
  GraduationCap,
  LogIn
} from 'lucide-react';
import { AuthUser, PageRoute } from '../../types';
import { usePortalAuth } from '../../contexts/PortalAuthContext';
import { useCurrency } from '../../contexts/CurrencyContext';
import { SUPPORTED_CURRENCIES, type CurrencyCode } from '../../lib/currency';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenDiagnostic: () => void;
  onOpenExpertModal: () => void;
  onOpenDashboard: () => void;
  bookingCount: number;
  currentUser: AuthUser | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  onOpenDiagnostic,
  onOpenExpertModal,
  onOpenDashboard,
  bookingCount,
  currentUser
}) => {
  const { firebaseUser, role } = usePortalAuth();
  const { currency, setCurrency } = useCurrency();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  const navLinkClass = (isActive: boolean) =>
    `py-1.5 border-b-2 transition-colors duration-150 whitespace-nowrap ${
      isActive
        ? 'border-champagne text-midnight font-bold'
        : 'border-transparent text-slate hover:text-midnight'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'bg-alabaster/95 backdrop-blur-md shadow-subtle border-b border-divider'
          : 'bg-alabaster/80 backdrop-blur-sm border-b border-divider/60'
      }`}
    >
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
        {/* Brand / Logo */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2.5 group shrink-0 focus-visible:ring-2 focus-visible:ring-midnight focus-visible:rounded"
          aria-label="CRK1 Homepage"
        >
          <img
            src="./crk1-logo.jpg"
            alt="CRK1"
            className="h-9 sm:h-10 w-auto object-contain rounded"
          />
          <span className="hidden xl:block text-[10px] tracking-wider uppercase text-slate-muted font-medium">
            Learn From Those Who Master It
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-2 xl:gap-2.5 text-[11px] xl:text-xs font-medium text-slate shrink-0">
          <a
            href="#/courses"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('courses');
            }}
            aria-current={activePage === 'courses' || activePage === 'qualification' ? 'page' : undefined}
            className={navLinkClass(activePage === 'courses' || activePage === 'qualification')}
          >
            Courses
          </a>
          <a
            href="#/explore-courses"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('explore-courses');
            }}
            aria-current={activePage === 'explore-courses' || activePage === 'portal-course' ? 'page' : undefined}
            className={navLinkClass(activePage === 'explore-courses' || activePage === 'portal-course')}
          >
            Explore
          </a>
          <a
            href="#/portal"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('portal');
            }}
            aria-current={activePage === 'portal' || activePage === 'portal-login' || activePage === 'portal-learn' ? 'page' : undefined}
            className={navLinkClass(activePage === 'portal' || activePage === 'portal-login' || activePage === 'portal-learn')}
          >
            Portal
          </a>
          <button
            type="button"
            onClick={onOpenDiagnostic}
            className="px-3 py-1.5 rounded-full bg-midnight text-white hover:bg-midnight-soft text-[11px] xl:text-xs font-bold transition-colors duration-150 whitespace-nowrap shadow-subtle"
          >
            Start Free Diagnostic
          </button>
          <a
            href="#/marketplace"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', 'marketplace');
            }}
            aria-current={activePage === 'home' ? 'page' : undefined}
            className={`hidden 2xl:inline-block ${navLinkClass(activePage === 'home')}`}
          >
            Experts
          </a>
          <a
            href="#/students"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('students');
            }}
            aria-current={activePage === 'students' ? 'page' : undefined}
            className={navLinkClass(activePage === 'students')}
          >
            Students
          </a>
          <a
            href="#/trainings"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('trainings');
            }}
            aria-current={activePage === 'trainings' ? 'page' : undefined}
            className={navLinkClass(activePage === 'trainings')}
          >
            Trainings
          </a>
          <a
            href="#/placements"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('placements');
            }}
            aria-current={activePage === 'placements' ? 'page' : undefined}
            className={navLinkClass(activePage === 'placements')}
          >
            Placements
          </a>
          <a
            href="#/partnerships"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('partnerships');
            }}
            aria-current={activePage === 'partnerships' ? 'page' : undefined}
            className={navLinkClass(activePage === 'partnerships')}
          >
            Partnerships
          </a>
          <button
            type="button"
            onClick={() => handleNavClick('home', 'experts')}
            className="hidden 2xl:inline-block py-1.5 border-b-2 border-transparent text-slate hover:text-midnight transition-colors duration-150 whitespace-nowrap"
          >
            For Experts
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', 'founder')}
            className="hidden 2xl:inline-block py-1.5 border-b-2 border-transparent text-slate hover:text-midnight transition-colors duration-150 whitespace-nowrap"
          >
            About
          </button>
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-1.5 shrink-0">
          <select
            aria-label="Select display currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            className="px-2 py-1.5 text-[11px] xl:text-xs font-semibold text-midnight bg-white border border-divider rounded-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-midnight"
          >
            {SUPPORTED_CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={onOpenDiagnostic}
            className="px-2.5 py-1.5 rounded-lg bg-midnight text-white text-[11px] font-bold whitespace-nowrap"
          >
            Start Free Diagnostic
          </button>
          <button
            type="button"
            onClick={onOpenDashboard}
            className="relative flex items-center gap-1 px-2.5 py-1.5 text-[11px] xl:text-xs font-semibold text-midnight bg-white hover:bg-slate-50 border border-divider rounded-full transition-colors duration-150 shadow-subtle shrink-0"
            title="Open Student Dashboard"
          >
            <Calendar className="w-3.5 h-3.5 text-champagne" />
            <span className="hidden 2xl:inline whitespace-nowrap">My Bookings</span>
            {bookingCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-midnight text-white text-[10px] font-bold flex items-center justify-center">
                {bookingCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenExpertModal}
            className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] xl:text-xs font-semibold text-white bg-midnight hover:bg-midnight-soft border border-midnight-soft rounded-full transition-colors duration-150 shadow-subtle shrink-0"
          >
            <GraduationCap className="w-3.5 h-3.5 text-champagne" />
            <span className="whitespace-nowrap">Join as Expert</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (!firebaseUser) {
                handleNavClick('login');
              } else if (role === 'admin') {
                handleNavClick('portal-admin');
              } else if (role === 'teacher') {
                handleNavClick('teacher');
              } else {
                handleNavClick('portal');
              }
            }}
            className={`flex items-center gap-1 px-2.5 py-1.5 text-[11px] xl:text-xs font-semibold rounded-full border transition-colors duration-150 shrink-0 ${
              activePage === 'login' || activePage === 'portal-login'
                ? 'bg-midnight text-white border-midnight'
                : 'bg-white text-midnight border-divider hover:bg-slate-50'
            }`}
          >
            <LogIn className="w-3.5 h-3.5 text-champagne-dark" />
            <span className="whitespace-nowrap">
              {firebaseUser
                ? role === 'admin'
                  ? 'Admin'
                  : role === 'teacher'
                    ? 'Teacher'
                    : 'Student'
                : 'Login'}
            </span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenDiagnostic}
            className="px-2.5 py-1.5 rounded-lg bg-midnight text-white text-[11px] font-bold whitespace-nowrap"
          >
            Start Free Diagnostic
          </button>
          <button
            type="button"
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
            type="button"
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
          <nav aria-label="Mobile" className="flex flex-col space-y-3 pb-4 border-b border-divider text-sm font-medium">
            <button
              type="button"
              onClick={() => handleNavClick('courses')}
              aria-current={activePage === 'courses' || activePage === 'qualification' ? 'page' : undefined}
              className={`text-left py-1 font-medium ${activePage === 'courses' || activePage === 'qualification' ? 'text-midnight font-bold' : 'text-slate hover:text-midnight'}`}
            >
              Courses (7 Qualifications)
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('learning-plan')}
              aria-current={activePage === 'learning-plan' ? 'page' : undefined}
              className={`text-left py-1 font-medium ${activePage === 'learning-plan' ? 'text-midnight font-bold' : 'text-slate hover:text-midnight'}`}
            >
              Build Your Learning Plan
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('explore-courses')}
              aria-current={activePage === 'explore-courses' ? 'page' : undefined}
              className={`text-left py-1 font-medium ${activePage === 'explore-courses' ? 'text-midnight font-bold' : 'text-slate hover:text-midnight'}`}
            >
              Explore Courses
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('portal')}
              aria-current={activePage === 'portal' ? 'page' : undefined}
              className={`text-left py-1 font-medium ${activePage === 'portal' ? 'text-midnight font-bold' : 'text-slate hover:text-midnight'}`}
            >
              Student Portal (Firebase)
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('portal-login')}
              aria-current={activePage === 'portal-login' ? 'page' : undefined}
              className={`text-left py-1 font-medium ${activePage === 'portal-login' ? 'text-midnight font-bold' : 'text-slate hover:text-midnight'}`}
            >
              Portal Sign In / Register
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'marketplace')}
              className="text-left py-1 text-slate hover:text-midnight font-medium"
            >
              Find an Expert
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('students')}
              aria-current={activePage === 'students' ? 'page' : undefined}
              className={`text-left py-1 font-medium ${activePage === 'students' ? 'text-midnight font-bold' : 'text-slate hover:text-midnight'}`}
            >
              Students Section (Lecture &amp; Course Tracker)
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('trainings')}
              aria-current={activePage === 'trainings' ? 'page' : undefined}
              className={`text-left py-1 font-medium ${activePage === 'trainings' ? 'text-midnight font-bold' : 'text-slate hover:text-midnight'}`}
            >
              Trainings for Students
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('placements')}
              aria-current={activePage === 'placements' ? 'page' : undefined}
              className={`text-left py-1 font-medium ${activePage === 'placements' ? 'text-midnight font-bold' : 'text-slate hover:text-midnight'}`}
            >
              Placements
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('partnerships')}
              aria-current={activePage === 'partnerships' ? 'page' : undefined}
              className={`text-left py-1 font-medium ${activePage === 'partnerships' ? 'text-midnight font-bold' : 'text-slate hover:text-midnight'}`}
            >
              Partnership Programs
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'experts')}
              className="text-left py-1 text-slate hover:text-midnight font-medium"
            >
              For Experts
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'founder')}
              className="text-left py-1 text-slate hover:text-midnight font-medium"
            >
              About & Academic Standards
            </button>
          </nav>

          <div className="pt-4 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2 pb-1">
              <label htmlFor="mobile-currency" className="text-xs font-semibold text-slate-muted">
                Display Currency
              </label>
              <select
                id="mobile-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="px-3 py-1.5 text-xs font-semibold text-midnight bg-alabaster border border-divider rounded-lg"
              >
                {SUPPORTED_CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDiagnostic();
              }}
              className="w-full py-2.5 px-4 text-xs font-semibold text-midnight bg-champagne-light border border-champagne-border rounded-lg flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-champagne-dark" />
              Diagnostic (CA Foundation &amp; Inter)
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenExpertModal();
              }}
              className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-midnight hover:bg-midnight-soft rounded-lg flex items-center justify-center gap-2"
            >
              <GraduationCap className="w-4 h-4 text-champagne" />
              Join as CRK1 Expert
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('login')}
              className="w-full py-2.5 px-4 text-xs font-semibold text-midnight bg-white border border-divider rounded-lg flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4 text-champagne-dark" />
              {currentUser
                ? `${currentUser.role === 'teacher' ? 'Teacher' : 'Student'} Portal (${currentUser.name})`
                : 'Student & Teacher Login'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
