import React, { useState, useEffect, useRef } from 'react';
import {
  Mail,
  MapPin,
  ArrowUpRight,
  ArrowUp,
  Menu,
  X,
  MessageCircle,
  Briefcase,
  Database,
  PenTool,
  GraduationCap,
  Copy,
  Check,
  Clock,
} from 'lucide-react';

// ============================================================================
// EASY CONFIGURATION — Update your contact & LinkedIn links right here
// ============================================================================
const LINKEDIN_URL = ''; // Paste your LinkedIn profile URL e.g. 'https://linkedin.com/in/...'
const EMAIL_ADDRESS = 'nikicrestha@gmail.com';
const WHATSAPP_URL = 'https://wa.me/9779865120039'; // Direct WhatsApp redirect (number is not displayed on site)

// ============================================================================
// PORTFOLIO DATA
// ============================================================================
const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const QUICK_FACTS = [
  { label: 'Location', value: 'Kathmandu, Nepal' },
  { label: 'Education', value: 'BBM, Tribhuvan University' },
  { label: 'Focus', value: 'Finance & Accounting' },
];

const CORE_PILLARS = [
  {
    id: 'hr',
    icon: Briefcase,
    title: 'HR & Operations',
    desc: 'Coordinating workflows, recruitment scheduling, onboarding, and daily office administration.',
  },
  {
    id: 'data',
    icon: Database,
    title: 'Data & Records',
    desc: 'Maintaining accurate master lists, validating datasets, and organising confidential documentation.',
  },
  {
    id: 'content',
    icon: PenTool,
    title: 'Clear Communication',
    desc: 'Turning technical or complex information into structured, readable content and reports.',
  },
];

const EXPERIENCE_DATA = [
  {
    company: 'Access Systems Private Limited',
    location: 'Baneshwor, Kathmandu',
    roles: [
      {
        title: 'HR & Operations Assistant',
        period: 'August 2025 – September 2026',
        highlights: [
          'Coordinated daily office administration and workplace operations',
          'Supported recruitment, interview scheduling and employee onboarding',
          'Maintained confidential employee records and HR documentation',
          'Managed attendance records, employee queries and administrative tracking',
          'Supported HR workflows and organised office operations',
        ],
      },
      {
        title: 'Associate Product Data Mapping',
        period: 'July – August 2025',
        highlights: [
          'Mapped product information and organised categories',
          'Identified and corrected inconsistencies in product data',
          'Updated product information accurately and consistently',
          'Maintained structured product records',
        ],
      },
      {
        title: 'Data Mapping Intern',
        period: 'April – July 2025',
        highlights: [
          'Assisted database teams with data validation and systematic entry',
          'Supported data cleaning and file management',
          'Maintained updated master lists of product information',
          'Helped improve data accuracy and consistency',
        ],
      },
    ],
  },
  {
    company: 'Aiecom Solutions',
    location: 'Kathmandu',
    roles: [
      {
        title: 'Copywriting',
        period: 'October 2023 – July 2025',
        highlights: [
          'Developed engaging, targeted web content for different audiences',
          'Turned complex, technical information into clear, readable content',
          'Worked on content development, proofreading and editing',
        ],
      },
    ],
  },
];

const SKILLS_CATEGORIES = [
  {
    id: 'hr',
    label: 'HR & Administration',
    shortLabel: 'HR & Admin',
    items: [
      'HR documentation',
      'Recruitment coordination',
      'Employee records management',
      'Onboarding support',
      'Office administration',
      'Attendance management',
      'Administrative coordination',
    ],
  },
  {
    id: 'ops',
    label: 'Management & Operations',
    shortLabel: 'Operations',
    items: [
      'Operations coordination',
      'Organisation',
      'Workflow management',
      'Task prioritisation',
      'Time management',
      'Team collaboration',
      'Problem solving',
      'Planning and coordination',
    ],
  },
  {
    id: 'data',
    label: 'Data & Documentation',
    shortLabel: 'Data',
    items: [
      'Data management',
      'Data entry and validation',
      'Quality control',
      'Records management',
      'Information organisation',
      'Documentation management',
      'Attention to detail',
    ],
  },
  {
    id: 'content',
    label: 'Communication & Content',
    shortLabel: 'Content',
    items: [
      'Professional communication',
      'Copywriting',
      'Content development',
      'Proofreading and editing',
      'Written communication',
      'Research and analysis',
    ],
  },
  {
    id: 'attributes',
    label: 'Professional Attributes',
    shortLabel: 'Attributes',
    items: [
      'Adaptability',
      'Critical thinking',
      'Decision making',
      'Analytical thinking',
      'Responsibility',
      'Continuous learning',
      'Multitasking',
    ],
  },
];

// ============================================================================
// CUSTOM HOOK: Restrained Scroll Reveal (respects prefers-reduced-motion)
// ============================================================================
function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
}

function Reveal({ children, delay = 0, className = '' }) {
  const [ref, isVisible] = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out will-change-transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ============================================================================
// DOODLE & ILLUSTRATION COMPONENTS
// ============================================================================
function SquiggleUnderline({ className = '' }) {
  return (
    <svg
      viewBox="0 0 180 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M2 10C30 3 56 12 88 7C120 2 148 11 178 5"
        stroke="#c4583a"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DoodleWave({ className = '', color = '#1f5d50' }) {
  return (
    <svg
      viewBox="0 0 64 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M2 8C10 2 18 14 26 8C34 2 42 14 50 8C54 5 58 4 62 7"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DoodlePlus({ className = '', color = '#c4583a' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M12 4V20M4 12H20"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DoodleBrackets({ className = '', color = '#1f5d50' }) {
  return (
    <svg
      viewBox="0 0 56 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M14 4H6V20H14M42 4H50V20H42"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="28" cy="12" r="2.5" fill="#c4583a" />
    </svg>
  );
}

function DoodleLoopArrow({ className = '' }) {
  return (
    <svg
      viewBox="0 0 80 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M4 38C22 40 44 26 42 14C40 4 24 6 24 18C24 30 50 32 72 18"
        stroke="#1f5d50"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      <path
        d="M64 14L74 17L70 27"
        stroke="#1f5d50"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Simple, cool animated Hero emblem (ledger + orbit + bar pulse)
function HeroEmblemCard() {
  return (
    <div className="group relative flex w-full max-w-[330px] items-center justify-center sm:max-w-[360px]">
      <DoodlePlus
        className="animate-float-slow absolute -top-2 right-4 h-4 w-4 opacity-70"
        color="#c4583a"
      />
      <DoodleWave
        className="animate-float-delayed absolute -bottom-3 left-6 h-3.5 w-14 opacity-55"
        color="#1f5d50"
      />

      <div className="relative w-full rounded-[28px] border-[1.5px] border-[#17231f]/20 bg-[#eef1ea] p-6 shadow-[8px_8px_0px_#1f5d50] transition-transform duration-300 group-hover:-translate-y-1">
        <svg
          viewBox="0 0 300 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full"
          role="img"
          aria-label="Minimal animated business emblem showing an orbit ring, rising bars, and checklist"
        >
          {/* Rotating dashed orbit */}
          <circle
            cx="150"
            cy="130"
            r="96"
            stroke="#1f5d50"
            strokeOpacity="0.25"
            strokeWidth="1.8"
            strokeDasharray="6 8"
            className="animate-spin-slow"
          />

          {/* Center cream badge */}
          <rect
            x="84"
            y="64"
            width="132"
            height="132"
            rx="32"
            fill="#faf8f3"
            stroke="#17231f"
            strokeWidth="2"
          />

          {/* Three interactive-looking bars */}
          <rect x="112" y="140" width="18" height="30" rx="6" fill="#dde2da" className="animate-bar-1" />
          <rect x="141" y="118" width="18" height="52" rx="6" fill="#1f5d50" className="animate-bar-2" />
          <rect x="170" y="98" width="18" height="72" rx="6" fill="#c4583a" className="animate-bar-3" />

          {/* Floating pill tag */}
          <g className="animate-float-subtle">
            <rect
              x="36"
              y="40"
              width="92"
              height="32"
              rx="16"
              fill="#1f5d50"
              stroke="#17231f"
              strokeWidth="1.8"
            />
            <circle cx="54" cy="56" r="4" fill="#c4583a" />
            <rect x="66" y="52" width="46" height="8" rx="4" fill="#faf8f3" />
          </g>

          {/* Floating check tag */}
          <g className="animate-float-delayed">
            <rect
              x="176"
              y="188"
              width="90"
              height="32"
              rx="16"
              fill="#c4583a"
              stroke="#17231f"
              strokeWidth="1.8"
            />
            <path
              d="M194 204L199 209L209 199"
              stroke="#faf8f3"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="216" y="200" width="36" height="8" rx="4" fill="#faf8f3" fillOpacity="0.9" />
          </g>
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN PORTFOLIO APPLICATION
// ============================================================================
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedSkillCat, setSelectedSkillCat] = useState('all');
  const [activePillar, setActivePillar] = useState('hr');
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setHeroLoaded(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.35) {
            current = link.id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const visibleSkillGroups =
    selectedSkillCat === 'all'
      ? SKILLS_CATEGORIES
      : SKILLS_CATEGORIES.filter((cat) => cat.id === selectedSkillCat);

  const visibleSkillCount = visibleSkillGroups.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  const totalRolesCount = EXPERIENCE_DATA.reduce(
    (sum, org) => sum + org.roles.length,
    0
  );

  return (
    <div
      className="min-h-screen w-full overflow-x-clip bg-[#faf8f3] text-[#17231f] selection:bg-[#1f5d50] selection:text-[#faf8f3]"
      style={{ fontFamily: "'Manrope', system-ui, -apple-system, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');

        html {
          scroll-behavior: smooth;
          scroll-padding-top: 64px;
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }

        @keyframes floatSubtle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }

        @keyframes barBreathe {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(0.84); }
        }

        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .animate-float-slow {
          animation: floatSlow 5.5s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: floatSlow 6s ease-in-out 1.2s infinite;
        }
        .animate-float-subtle {
          animation: floatSubtle 6.5s ease-in-out infinite;
        }
        .animate-spin-slow {
          transform-box: fill-box;
          transform-origin: center;
          animation: spinSlow 28s linear infinite;
        }
        .animate-bar-1 {
          transform-box: fill-box;
          transform-origin: bottom;
          animation: barBreathe 4s ease-in-out infinite;
        }
        .animate-bar-2 {
          transform-box: fill-box;
          transform-origin: bottom;
          animation: barBreathe 4.6s ease-in-out 0.5s infinite;
        }
        .animate-bar-3 {
          transform-box: fill-box;
          transform-origin: bottom;
          animation: barBreathe 5.2s ease-in-out 1s infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          * {
            animation: none !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* ====================================================================
          1. STICKY HEADER
      ==================================================================== */}
      <header
        className={`sticky top-0 z-40 h-16 w-full transition-colors duration-200 ${
          scrolled
            ? 'border-b border-[#dde2da] bg-[#faf8f3]/95 backdrop-blur-md'
            : 'border-b border-transparent bg-[#faf8f3]'
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 md:px-8">
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, 'home')}
            className="whitespace-nowrap text-[15px] font-extrabold tracking-[-0.02em] text-[#17231f]"
          >
            Nikisha Shrestha
            <span className="text-[#c4583a]">.</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  className={`relative py-1 text-[13px] font-semibold tracking-[0.01em] transition-colors ${
                    isActive
                      ? 'text-[#17231f]'
                      : 'text-[#5b6a64] hover:text-[#17231f]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-[#c4583a] transition-all duration-300 ${
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#dde2da] text-[#17231f] transition-colors hover:bg-[#eef1ea] md:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
          </button>
        </div>

        <div
          className={`overflow-hidden border-[#dde2da] bg-[#faf8f3] transition-all duration-300 md:hidden ${
            mobileMenuOpen ? 'max-h-64 border-b opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav
            className="mx-auto flex max-w-7xl flex-col px-5 py-2"
            aria-label="Mobile"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  className={`flex min-h-[44px] items-center justify-between border-b border-[#dde2da]/60 text-[15px] last:border-b-0 ${
                    isActive
                      ? 'font-bold text-[#1f5d50]'
                      : 'font-medium text-[#5b6a64]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c4583a]" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <main>
        {/* ====================================================================
            2. HERO SECTION
        ==================================================================== */}
        <section
          id="home"
          className="relative mx-auto max-w-7xl px-5 pt-6 pb-10 md:px-8 md:pt-8 md:pb-14"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div
              className={`lg:col-span-7 transition-all duration-700 ease-out ${
                heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1f5d50]/20 bg-[#eef1ea] px-3.5 py-1.5">
                <GraduationCap size={14} className="text-[#c4583a]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#1f5d50]">
                  Nikisha Shahu Shrestha · Kathmandu, Nepal
                </span>
              </div>

              <h1
                className="mt-4 font-extrabold leading-[1.12] tracking-[-0.03em] text-[#17231f]"
                style={{ fontSize: 'clamp(2.15rem, 4.4vw, 3.45rem)' }}
              >
                Turning ideas into{' '}
                <span className="relative inline-block">
                  organised
                  <SquiggleUnderline className="absolute -bottom-1.5 left-0 w-full" />
                </span>{' '}
                action — and learning something new every day.
              </h1>

              <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.65] text-[#5b6a64] sm:text-base">
                I’m a Business Management student focused on finance and
                accounting, with hands-on experience in HR operations, office
                administration, data management and content writing.
              </p>

              <div className="relative mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, 'contact')}
                  className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full border-[1.5px] border-[#17231f] bg-[#1f5d50] px-7 py-3 text-sm font-bold text-[#faf8f3] shadow-[4px_4px_0px_#c4583a] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#c4583a] active:translate-y-0 active:shadow-[2px_2px_0px_#c4583a]"
                >
                  Get in Touch
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#faf8f3]/15 transition-transform duration-200 group-hover:rotate-45">
                    <ArrowUpRight size={14} strokeWidth={2.5} />
                  </span>
                </a>

                <a
                  href="#experience"
                  onClick={(e) => scrollToSection(e, 'experience')}
                  className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border-[1.5px] border-[#17231f] bg-[#faf8f3] px-7 py-3 text-sm font-bold text-[#17231f] shadow-[4px_4px_0px_#dde2da] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#eef1ea] hover:shadow-[6px_6px_0px_#1f5d50] active:translate-y-0 active:shadow-[2px_2px_0px_#1f5d50]"
                >
                  View Experience
                </a>

                <DoodleLoopArrow className="ml-1 hidden h-10 w-16 opacity-60 sm:block" />
              </div>
            </div>

            <div
              className={`flex justify-center lg:col-span-5 lg:justify-end transition-all duration-700 ease-out delay-100 ${
                heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <HeroEmblemCard />
            </div>
          </div>
        </section>

        {/* ====================================================================
            3. ABOUT SECTION + Interactive Focus Selector
        ==================================================================== */}
        <section
          id="about"
          className="relative border-t border-[#dde2da] py-8 md:py-12"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:col-span-4">
                <div className="lg:sticky lg:top-20">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#c4583a]">
                      Profile
                    </p>
                    <DoodleBrackets className="h-5 w-12 opacity-65" />
                  </div>
                  <h2
                    className="mt-1 font-extrabold tracking-[-0.02em] text-[#17231f]"
                    style={{ fontSize: 'clamp(1.5rem, 2.6vw, 1.9rem)' }}
                  >
                    About me
                  </h2>

                  <dl className="mt-4 divide-y divide-[#dde2da] border-t border-b border-[#dde2da]">
                    {QUICK_FACTS.map((fact) => (
                      <div key={fact.label} className="flex flex-col py-2.5">
                        <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5b6a64]">
                          {fact.label}
                        </dt>
                        <dd className="mt-0.5 text-[14px] font-semibold text-[#17231f]">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>

              <Reveal delay={80} className="lg:col-span-8">
                <div className="space-y-3.5 text-[15px] leading-[1.65] text-[#5b6a64] sm:text-base">
                  <p className="text-[19px] font-medium leading-[1.48] tracking-[-0.01em] text-[#17231f] sm:text-[21px]">
                    I’m interested in how organisations operate, how people work
                    together and how good management helps a business succeed.
                  </p>
                  <p>
                    Through HR operations, administration, data management and
                    content work, I’ve come to value structured workflows, clear
                    communication, accuracy and professional responsibility. I’m
                    currently pursuing a Bachelor of Business Management at
                    Milton International College, Tribhuvan University, focusing
                    on finance and accounting.
                  </p>
                </div>

                {/* Interactive Lens Switcher */}
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#5b6a64]">
                    Highlight:
                  </span>
                  {CORE_PILLARS.map((pillar) => {
                    const selected = activePillar === pillar.id;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        onClick={() => setActivePillar(pillar.id)}
                        className={`rounded-full px-3 py-1 text-[12px] font-bold transition-all ${
                          selected
                            ? 'bg-[#c4583a] text-[#faf8f3]'
                            : 'border border-[#dde2da] bg-[#faf8f3] text-[#5b6a64] hover:border-[#1f5d50] hover:text-[#17231f]'
                        }`}
                      >
                        {pillar.title}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                  {CORE_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    const isFocused = activePillar === pillar.id;
                    return (
                      <div
                        key={pillar.title}
                        onClick={() => setActivePillar(pillar.id)}
                        className={`group cursor-pointer rounded-xl border p-4 transition-all duration-200 hover:-translate-y-1 ${
                          isFocused
                            ? 'border-[#1f5d50] bg-[#faf8f3] shadow-[4px_4px_0px_#1f5d50]'
                            : 'border-[#dde2da] bg-[#eef1ea]/65 hover:border-[#1f5d50] hover:bg-[#faf8f3]'
                        }`}
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1f5d50] text-[#faf8f3] transition-transform duration-200 group-hover:scale-105">
                          <Icon size={17} strokeWidth={2} />
                        </div>
                        <h3 className="mt-3 text-[14.5px] font-extrabold text-[#17231f]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-[13px] leading-[1.5] text-[#5b6a64]">
                          {pillar.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ====================================================================
            4. EXPERIENCE SECTION
        ==================================================================== */}
        <section
          id="experience"
          className="relative border-t border-[#dde2da] py-8 md:py-12"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <Reveal className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#c4583a]">
                  Career History
                </p>
                <h2
                  className="mt-1 font-extrabold tracking-[-0.02em] text-[#17231f]"
                  style={{ fontSize: 'clamp(1.5rem, 2.6vw, 1.9rem)' }}
                >
                  Professional experience
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-[#dde2da] bg-[#eef1ea] px-3 py-1 text-[11.5px] font-bold text-[#1f5d50]">
                  {totalRolesCount} roles across {EXPERIENCE_DATA.length} organisations
                </span>
                <DoodleWave
                  className="animate-float-slow hidden h-5 w-16 opacity-60 sm:block"
                  color="#1f5d50"
                />
              </div>
            </Reveal>

            <div className="space-y-7">
              {EXPERIENCE_DATA.map((org, orgIdx) => (
                <Reveal
                  key={org.company}
                  delay={orgIdx * 60}
                  className="grid grid-cols-1 gap-4 border-t border-[#dde2da] pt-6 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-10"
                >
                  <div className="lg:col-span-4">
                    <h3 className="text-[16px] font-extrabold tracking-[-0.01em] text-[#17231f]">
                      {org.company}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-[14px] text-[#5b6a64]">
                      <MapPin size={14} strokeWidth={1.5} className="text-[#c4583a]" />
                      {org.location}
                    </p>
                  </div>

                  <div className="lg:col-span-8">
                    <div className="relative border-l border-[#dde2da] pl-6 sm:pl-7">
                      {org.roles.map((role, roleIdx) => (
                        <article
                          key={role.title}
                          className={`group relative ${
                            roleIdx !== org.roles.length - 1 ? 'pb-5' : ''
                          }`}
                        >
                          <span
                            className="absolute -left-[29px] top-[7px] h-2.5 w-2.5 rounded-full border-2 border-[#c4583a] bg-[#faf8f3] transition-all duration-200 group-hover:scale-125 group-hover:bg-[#c4583a] sm:-left-[33px]"
                            aria-hidden="true"
                          />

                          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                            <h4 className="text-[16px] font-bold text-[#17231f]">
                              {role.title}
                            </h4>
                            <span className="shrink-0 text-[12px] font-bold uppercase tracking-[0.06em] text-[#c4583a]">
                              {role.period}
                            </span>
                          </div>

                          <ul className="mt-2 max-w-[65ch] space-y-1 text-[15px] leading-[1.55] text-[#5b6a64]">
                            {role.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span
                                  className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#1f5d50]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </article>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            5. SKILLS SECTION
        ==================================================================== */}
        <section
          id="skills"
          className="border-t border-[#dde2da] py-8 md:py-12"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <Reveal className="mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="flex items-center gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#c4583a]">
                    Capabilities
                  </p>
                  <h2
                    className="mt-1 font-extrabold tracking-[-0.02em] text-[#17231f]"
                    style={{ fontSize: 'clamp(1.5rem, 2.6vw, 1.9rem)' }}
                  >
                    Skills and capabilities
                  </h2>
                </div>
                <span className="mt-5 rounded-full bg-[#eef1ea] px-2.5 py-0.5 text-[11.5px] font-bold text-[#5b6a64]">
                  {visibleSkillCount}
                </span>
              </div>

              <div
                className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#dde2da]"
                role="tablist"
                aria-label="Filter skills by category"
              >
                <button
                  type="button"
                  onClick={() => setSelectedSkillCat('all')}
                  role="tab"
                  aria-selected={selectedSkillCat === 'all'}
                  className={`relative pb-2 text-[13px] font-semibold transition-colors ${
                    selectedSkillCat === 'all'
                      ? 'text-[#17231f]'
                      : 'text-[#5b6a64] hover:text-[#17231f]'
                  }`}
                >
                  All
                  {selectedSkillCat === 'all' && (
                    <span className="absolute bottom-[-1px] left-0 h-[2px] w-full bg-[#c4583a]" />
                  )}
                </button>

                {SKILLS_CATEGORIES.map((cat) => {
                  const isActive = selectedSkillCat === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedSkillCat(cat.id)}
                      role="tab"
                      aria-selected={isActive}
                      className={`relative pb-2 text-[13px] font-semibold transition-colors ${
                        isActive
                          ? 'text-[#17231f]'
                          : 'text-[#5b6a64] hover:text-[#17231f]'
                      }`}
                    >
                      {cat.shortLabel}
                      {isActive && (
                        <span className="absolute bottom-[-1px] left-0 h-[2px] w-full bg-[#c4583a]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <div className="divide-y divide-[#dde2da] border-t border-b border-[#dde2da]">
              {visibleSkillGroups.map((group) => (
                <Reveal
                  key={group.id}
                  className="grid grid-cols-1 gap-2.5 py-4 lg:grid-cols-12 lg:items-baseline lg:gap-10"
                >
                  <div className="lg:col-span-4">
                    <h3 className="text-[15px] font-bold text-[#17231f]">
                      {group.label}
                    </h3>
                  </div>

                  <ul className="flex flex-wrap gap-2 lg:col-span-8">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-[#dde2da] bg-[#eef1ea]/70 px-3.5 py-1 text-[13.5px] font-medium text-[#17231f] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1f5d50] hover:bg-[#1f5d50] hover:text-[#faf8f3]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            6. CONTACT SECTION — 3-column balanced layout (no empty sides)
        ==================================================================== */}
        <section
          id="contact"
          className="relative overflow-hidden bg-[#1f5d50] py-10 text-[#faf8f3] md:py-14"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <Reveal>
              <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
                {/* Left side card: Copy email + response note */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#faf8f3]/15 bg-[#14201c]/35 p-5 text-left lg:col-span-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#faf8f3]/70">
                      <Clock size={13} />
                      Direct Inbox
                    </span>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[#faf8f3]/85">
                      Best for internships, HR/admin roles, and collaboration notes.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#faf8f3]/25 bg-[#faf8f3]/10 px-3.5 py-1.5 text-[12px] font-bold text-[#faf8f3] transition-colors hover:bg-[#faf8f3]/20"
                  >
                    {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                    {copiedEmail ? 'Copied email' : 'Copy email'}
                  </button>
                </div>

                {/* Center: Headline + Email & WhatsApp cards */}
                <div className="flex flex-col items-center justify-center text-center lg:col-span-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#faf8f3]/75">
                    Get in touch
                  </p>
                  <h2
                    className="mt-1 font-extrabold tracking-[-0.02em] text-[#faf8f3]"
                    style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)' }}
                  >
                    Let’s work together.
                  </h2>
                  <p className="mx-auto mt-2 max-w-[44ch] text-[14.5px] leading-[1.58] text-[#faf8f3]/80">
                    Reach out via Email or WhatsApp for opportunities where
                    organisation and care make a difference.
                  </p>

                  <div className="mt-5 flex w-full flex-col items-center justify-center gap-3.5 sm:flex-row">
                    <a
                      href={`mailto:${EMAIL_ADDRESS}`}
                      className="group flex w-full max-w-[270px] items-center justify-between rounded-2xl border-[1.5px] border-[#faf8f3]/25 bg-[#faf8f3] px-5 py-3.5 text-left text-[#17231f] shadow-[4px_4px_0px_#c4583a] transition-all duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#c4583a]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1f5d50] text-[#faf8f3]">
                          <Mail size={19} strokeWidth={2} />
                        </span>
                        <div>
                          <span className="block text-[14.5px] font-extrabold">
                            Email Me
                          </span>
                          <span className="block text-[12px] font-medium text-[#5b6a64]">
                            {EMAIL_ADDRESS}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight size={17} className="shrink-0 text-[#c4583a]" />
                    </a>

                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex w-full max-w-[270px] items-center justify-between rounded-2xl border-[1.5px] border-[#faf8f3]/25 bg-[#faf8f3] px-5 py-3.5 text-left text-[#17231f] shadow-[4px_4px_0px_#14201c] transition-all duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#14201c]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white">
                          <MessageCircle size={19} strokeWidth={2} />
                        </span>
                        <div>
                          <span className="block text-[14.5px] font-extrabold">
                            WhatsApp
                          </span>
                          <span className="block text-[12px] font-medium text-[#5b6a64]">
                            Send a quick message
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight size={17} className="shrink-0 text-[#1f5d50]" />
                    </a>
                  </div>
                </div>

                {/* Right side card: Location graphic & status */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#faf8f3]/15 bg-[#14201c]/35 p-5 text-left lg:col-span-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#faf8f3]">
                      <MapPin size={14} className="text-[#c4583a]" />
                      Kathmandu, Nepal
                    </span>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#25D366]" />
                  </div>
                  <DoodleWave className="my-3 h-4 w-full opacity-50" color="#faf8f3" />
                  <p className="text-[12.5px] leading-[1.5] text-[#faf8f3]/75">
                    Available for remote & on-site roles in the Kathmandu Valley.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ====================================================================
          7. FOOTER
      ==================================================================== */}
      <footer className="relative bg-[#14201c] text-[#faf8f3]">
        <div className="mx-auto max-w-7xl px-5 py-7 md:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <a
                href="#home"
                onClick={(e) => scrollToSection(e, 'home')}
                className="text-[18px] font-extrabold tracking-[-0.02em] text-[#faf8f3]"
              >
                Nikisha Shahu Shrestha<span className="text-[#c4583a]">.</span>
              </a>
              <p className="mt-2 max-w-[38ch] text-[13.5px] leading-[1.6] text-[#faf8f3]/65">
                BBM student in Finance & Accounting based in Kathmandu, Nepal.
                Focused on HR operations, structured data and clear
                communication.
              </p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#faf8f3]/15 bg-[#faf8f3]/5 px-3 py-1 text-[12px] text-[#faf8f3]/80">
                <span className="h-2 w-2 rounded-full bg-[#25D366]" />
                Open to new opportunities
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#faf8f3]/50">
                Explore
              </h3>
              <ul className="mt-2 space-y-1.5 text-[13.5px] text-[#faf8f3]/75">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => scrollToSection(e, link.id)}
                      className="transition-colors hover:text-[#faf8f3]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 md:text-right">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#faf8f3]/50">
                Connect
              </h3>
              <div className="mt-2 flex flex-wrap gap-2.5 md:justify-end">
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#faf8f3]/20 bg-[#faf8f3]/5 px-4 py-2 text-[13px] font-semibold text-[#faf8f3] transition-all hover:border-[#c4583a] hover:bg-[#c4583a]"
                >
                  <Mail size={14} />
                  Email
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#faf8f3]/20 bg-[#faf8f3]/5 px-4 py-2 text-[13px] font-semibold text-[#faf8f3] transition-all hover:border-[#25D366] hover:bg-[#25D366]"
                >
                  <MessageCircle size={14} />
                  WhatsApp
                </a>
                {LINKEDIN_URL && (
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#faf8f3]/20 bg-[#faf8f3]/5 px-4 py-2 text-[13px] font-semibold text-[#faf8f3] transition-all hover:border-[#faf8f3] hover:bg-[#faf8f3]/15"
                  >
                    LinkedIn
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={scrollToTop}
                className="mt-3.5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#faf8f3]/60 transition-colors hover:text-[#faf8f3]"
              >
                Back to top
                <ArrowUp size={13} />
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-dashed border-[#faf8f3]/15 pt-4 text-[12.5px] text-[#faf8f3]/55 sm:flex-row">
            <p>© 2026 Nikisha Shahu Shrestha. All rights reserved.</p>
            <p>Built with care in Kathmandu, Nepal</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
