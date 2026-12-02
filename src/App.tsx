import {useEffect, useRef, useState, type FormEvent, type MouseEvent} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Film,
  Layers,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  Phone,
  Play,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CANDIDATE_PROFILE,
  CERTIFICATES,
  PROJECT_CASE_STUDIES,
  SKILL_CATEGORIES,
  VISUAL_PRESENTATION_COPY,
  type CertificateItem,
  type ProjectCaseStudy,
  type SkillCategoryKey,
} from './data/portfolioData';
import {ThreeGridBackground} from './components/ThreeGridBackground';
import {Blueprint3DViewer} from './components/Blueprint3DViewer';
import {BlueprintSchematics} from './components/BlueprintSchematics';
import {CustomCursor} from './components/CustomCursor';
import {OpeningIntroSequence} from './components/OpeningIntroSequence';
import {SkillsRadarChart} from './components/SkillsRadarChart';
import {ProjectLightbox} from './components/ProjectLightbox';
import {MarkdownExportModal} from './components/MarkdownExportModal';

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About'},
  {id: 'skills', label: 'Skills'},
  {id: 'projects', label: 'Projects'},
  {id: 'certificates', label: 'Certificates'},
  {id: 'contact', label: 'Contact Us'},
] as const;

const EASE_ARCHITECTURAL = [0.16, 1, 0.3, 1] as const;
const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-';

function TiltSkillCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(el, {
      rotateY: px * 7,
      rotateX: -py * 7,
      transformPerspective: 900,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    gsap.to(el, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.45,
      ease: 'power3.out',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{transformStyle: 'preserve-3d'}}
    >
      {children}
    </div>
  );
}

function AnimatedCounter({target, suffix = ''}: {target: number; suffix?: string}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(target);
      return;
    }
    const obj = {count: 0};
    const tween = gsap.to(obj, {
      count: target,
      duration: 1.4,
      ease: 'power2.out',
      onUpdate: () => setVal(Math.round(obj.count)),
    });
    return () => {
      tween.kill();
    };
  }, [target]);

  return (
    <span className="font-mono tabular-nums">
      {val}
      {suffix}
    </span>
  );
}

export default function App() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const heroTitleRef = useRef<HTMLDivElement | null>(null);

  const [showIntro, setShowIntro] = useState(true);
  const [introRunKey, setIntroRunKey] = useState(0);
  const [activeNav, setActiveNav] = useState<(typeof NAV_ITEMS)[number]['id']>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // GSAP Scramble / Typing Designation
  const [designationText, setDesignationText] = useState(
    CANDIDATE_PROFILE.designationsCycle[0]
  );

  const [skillFilter, setSkillFilter] = useState<'all' | SkillCategoryKey>('all');
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [sliderViewMode, setSliderViewMode] = useState<'render' | 'cad'>('cad');
  const [activeBeatId, setActiveBeatId] = useState<string>(
    VISUAL_PRESENTATION_COPY.storyboardBeats[0].id
  );

  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [exportModalState, setExportModalState] = useState<{
    open: boolean;
    tab: 'portfolio' | 'prompts';
  }>({open: false, tab: 'portfolio'});

  const [copiedBio, setCopiedBio] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [portraitImgError, setPortraitImgError] = useState(false);
  const [reelImgError, setReelImgError] = useState(false);
  const [certImgError, setCertImgError] = useState(false);
  const [projectImgErrors, setProjectImgErrors] = useState<Record<string, boolean>>({});
  const [cadImgErrors, setCadImgErrors] = useState<Record<string, boolean>>({});

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactScope, setContactScope] = useState('Residential Interior');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactError, setContactError] = useState('');

  const {scrollYProgress} = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  // Designation Text Scramble Cycle
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let phraseIdx = 0;
    let scrambleInterval = 0;

    const runScramble = (target: string) => {
      let frame = 0;
      clearInterval(scrambleInterval);
      scrambleInterval = window.setInterval(() => {
        const progress = frame / 18;
        const resolvedCount = Math.floor(progress * target.length);
        const scrambled = target
          .split('')
          .map((char, idx) => {
            if (char === ' ' || char === '&') return char;
            if (idx < resolvedCount) return char;
            return SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
          })
          .join('');
        setDesignationText(scrambled);
        frame += 1;
        if (frame > 18) {
          clearInterval(scrambleInterval);
          setDesignationText(target);
        }
      }, 36);
    };

    const cycleTimer = window.setInterval(() => {
      phraseIdx = (phraseIdx + 1) % CANDIDATE_PROFILE.designationsCycle.length;
      runScramble(CANDIDATE_PROFILE.designationsCycle[phraseIdx]);
    }, 4200);

    return () => {
      clearInterval(scrambleInterval);
      clearInterval(cycleTimer);
    };
  }, []);

  // GSAP ScrollTrigger Entrance & Parallax
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.gsap-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.gsap-reveal-group',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.to('.gsap-parallax-media', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '#projects',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Active Navigation Observer
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNav(id);
            }
          });
        },
        {rootMargin: '-35% 0px -50% 0px', threshold: 0.01}
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  // Floating 3D Hero Title Tilt
  const handleHeroTitleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = heroTitleRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - rect.left) / rect.width - 0.5;
    const dy = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(el, {
      rotateY: dx * 9,
      rotateX: -dy * 6,
      transformPerspective: 900,
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const handleHeroTitleMouseLeave = () => {
    const el = heroTitleRef.current;
    if (!el) return;
    gsap.to(el, {rotateY: 0, rotateX: 0, duration: 0.5, ease: 'power3.out'});
  };

  const visibleSkills =
    skillFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((group) => group.id === skillFilter);

  const activeProject = PROJECT_CASE_STUDIES[activeProjectIndex] ?? PROJECT_CASE_STUDIES[0];

  const activeBeat =
    VISUAL_PRESENTATION_COPY.storyboardBeats.find((b) => b.id === activeBeatId) ??
    VISUAL_PRESENTATION_COPY.storyboardBeats[0];

  const handlePrevProject = () => {
    const nextIdx =
      activeProjectIndex === 0 ? PROJECT_CASE_STUDIES.length - 1 : activeProjectIndex - 1;
    setActiveProjectIndex(nextIdx);
    const nextProj = PROJECT_CASE_STUDIES[nextIdx];
    setSliderViewMode(nextProj?.floorplanUrl ? 'cad' : 'render');
  };

  const handleNextProject = () => {
    const nextIdx = (activeProjectIndex + 1) % PROJECT_CASE_STUDIES.length;
    setActiveProjectIndex(nextIdx);
    const nextProj = PROJECT_CASE_STUDIES[nextIdx];
    setSliderViewMode(nextProj?.floorplanUrl ? 'cad' : 'render');
  };

  const handleCopyBio = async () => {
    const bioText = `${CANDIDATE_PROFILE.headline}\n\n${CANDIDATE_PROFILE.bioStatement}`;
    try {
      await navigator.clipboard.writeText(bioText);
      setCopiedBio(true);
      setTimeout(() => setCopiedBio(false), 2000);
    } catch {
      setCopiedBio(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CANDIDATE_PROFILE.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = contactName.trim();
    const trimmedEmail = contactEmail.trim();
    const trimmedMessage = contactMessage.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setContactError('Please enter your name, email address, and project brief.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setContactError('Please enter a valid email address.');
      return;
    }

    setContactError('');
    setContactSubmitted(true);
  };

  const handleResetContact = () => {
    setContactName('');
    setContactEmail('');
    setContactScope('Residential Interior');
    setContactMessage('');
    setContactSubmitted(false);
    setContactError('');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div ref={pageRef} className="relative min-h-screen text-[#E2E8F0]">
        {/* Grand Opening 4-Stage 3D Construction Intro Sequence */}
        {showIntro && (
          <OpeningIntroSequence
            key={introRunKey}
            onComplete={() => setShowIntro(false)}
          />
        )}

        {/* Dynamic Three.js 3D Grid & Particle Background */}
        <ThreeGridBackground />

        {/* GSAP Architectural Crosshair & Glowing Trail Cursor */}
        <CustomCursor />

        {/* Sticky 3-Zone Top Bar */}
        <header className="sticky top-0 z-30 bg-[#07090F]/88 backdrop-blur-md border-b border-white/10">
          <motion.div
            aria-hidden="true"
            style={{scaleX: smoothProgress}}
            className="h-[2px] w-full bg-gradient-to-r from-[#06B6D4] via-[#38BDF8] to-[#F59E0B] origin-left"
          />

          <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-3.5 flex items-center justify-between gap-6">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#home"
              className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 font-display focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#06B6D4]"
            >
              {CANDIDATE_PROFILE.name}
            </a>

            {/* Zone 2: 6 Single-line Navigation Links */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setActiveNav(item.id)}
                    className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                      isActive ? 'text-[#06B6D4]' : 'hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-bar"
                        transition={{duration: 0.25, ease: EASE_ARCHITECTURAL}}
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#06B6D4]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: 1 Primary CTA Button */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setExportModalState({open: true, tab: 'portfolio'})}
                className="px-4 py-2 text-xs font-semibold text-[#07090F] bg-[#06B6D4] hover:bg-[#22D3EE] rounded-lg transition-all cyan-glow whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
              >
                Export & 3D Prompts
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                aria-label="Mobile navigation"
                initial={{opacity: 0, y: -8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -8}}
                transition={{duration: 0.18, ease: EASE_ARCHITECTURAL}}
                className="lg:hidden border-t border-white/10 bg-[#0B101B] px-6 py-4 flex flex-col gap-1.5"
              >
                {NAV_ITEMS.map((item, idx) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => {
                      setActiveNav(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/5 transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#06B6D4] tabular-nums">
                      0{idx + 1}
                    </span>
                  </a>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main>
          {/* 1. HOME SECTION: Floating 3D Text + Interactive Three.js Blueprint Model Viewer */}
          <section id="home" className="max-w-[1280px] mx-auto px-6 md:px-10 pt-10 md:pt-14 pb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Column: 3D Floating Display Title & Scramble Designation */}
              <motion.div
                initial={{opacity: 0, y: 18}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.6, ease: EASE_ARCHITECTURAL}}
                className="lg:col-span-5 flex flex-col justify-between py-2"
              >
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                    <span className="text-[#06B6D4]">AHMEDABAD, INDIA</span>
                    <span aria-hidden="true">·</span>
                    <span>SILVER OAK UNIVERSITY</span>
                  </div>

                  {/* Interactive 3D Perspective Floating Name */}
                  <div
                    ref={heroTitleRef}
                    onMouseMove={handleHeroTitleMouseMove}
                    onMouseLeave={handleHeroTitleMouseLeave}
                    className="cursor-default select-none"
                    style={{transformStyle: 'preserve-3d'}}
                  >
                    <h1 className="text-[clamp(2.5rem,4.4vw,4rem)] font-bold leading-[0.98] tracking-tight text-white">
                      <span className="block drop-shadow-[0_0_28px_rgba(6,182,212,0.35)]">
                        ANKIT
                      </span>
                      <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] via-[#E2E8F0] to-[#F59E0B] drop-shadow-[0_10px_28px_rgba(245,158,11,0.22)]">
                        SUTHAR
                      </span>
                    </h1>
                  </div>

                  {/* Text Scramble Designation */}
                  <div className="glass-panel rounded-xl px-4 py-3 border border-[#06B6D4]/25">
                    <div className="text-[11px] font-mono text-[#F59E0B]">DESIGNATION</div>
                    <div className="mt-1 font-mono text-sm md:text-base font-medium text-[#67E8F9] min-h-[24px]">
                      {designationText}
                    </div>
                  </div>

                  <p className="text-sm md:text-base leading-[1.7] text-slate-300">
                    {CANDIDATE_PROFILE.headline} Combining Civil Engineering rigor with AutoCAD 2D
                    drafting, SketchUp 3D modeling, spatial planning, and cinematic video
                    storytelling.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#07090F] bg-[#06B6D4] hover:bg-[#22D3EE] rounded-lg transition-all cyan-glow whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
                    >
                      <span>Explore Projects</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setExportModalState({open: true, tab: 'prompts'})}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/35 hover:bg-[#F59E0B]/20 rounded-lg transition-all amber-glow whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>3D Scene Prompts</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIntroRunKey((k) => k + 1);
                        setShowIntro(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-mono text-slate-300 bg-white/5 border border-white/15 hover:text-white hover:border-[#06B6D4] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 text-[#06B6D4]" />
                      <span>Replay 3D Intro</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                    <span>CAD AXIS 00 · REV 2026</span>
                    <span>WEBGL 3D · GSAP MOTION</span>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Interactive Three.js 3D Blueprint Model Viewer */}
              <motion.div
                initial={{opacity: 0, scale: 0.98}}
                animate={{opacity: 1, scale: 1}}
                transition={{duration: 0.7, ease: EASE_ARCHITECTURAL, delay: 0.08}}
                className="lg:col-span-7"
              >
                <Blueprint3DViewer />
              </motion.div>
            </div>

            {/* 4-Column Quick Resume Metric Counters Strip */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 glass-panel rounded-2xl p-6">
              <div className="space-y-1">
                <div className="text-xs font-mono text-[#06B6D4]">AutoCAD 2D Drafting</div>
                <div className="text-2xl font-bold text-white">
                  <AnimatedCounter target={92} suffix="%" />
                </div>
                <div className="text-xs text-slate-400">Working Drawings & Elevations</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs font-mono text-[#06B6D4]">SketchUp 3D Modeling</div>
                <div className="text-2xl font-bold text-[#F59E0B]">
                  <AnimatedCounter target={90} suffix="%" />
                </div>
                <div className="text-xs text-slate-400">Volumetric Massing & Layouts</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs font-mono text-[#06B6D4]">Civil Engineering</div>
                <div className="text-2xl font-bold text-white">Diploma</div>
                <div className="text-xs text-slate-400">Silver Oak University, Ahmedabad</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs font-mono text-[#06B6D4]">Case Studies & Languages</div>
                <div className="text-2xl font-bold text-white">
                  <AnimatedCounter target={3} />{' '}
                  <span className="text-sm font-normal text-slate-300">· EN / HI</span>
                </div>
                <div className="text-xs text-slate-400">Office, Residential & 3D Exterior</div>
              </div>
            </div>
          </section>

          {/* Subtle Neon Marquee Divider */}
          <div
            aria-hidden="true"
            className="border-y border-white/10 bg-[#0B101B]/80 py-3 overflow-hidden select-none"
          >
            <div className="flex w-max animate-marquee whitespace-nowrap text-xs font-mono text-slate-400 tracking-wide">
              <span className="px-6">
                autocad 2d drafting · sketchup 3d modeling · spatial planning · civil engineering
                precision · 3d video walkthroughs · visual storytelling
              </span>
              <span className="px-6">
                autocad 2d drafting · sketchup 3d modeling · spatial planning · civil engineering
                precision · 3d video walkthroughs · visual storytelling
              </span>
            </div>
          </div>

          {/* 2. ABOUT SECTION: Portrait & Academic Trajectory */}
          <section id="about" className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Portrait Glass Frame */}
              <motion.div
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{duration: 0.6, ease: EASE_ARCHITECTURAL}}
                className="lg:col-span-5"
              >
                <div className="glass-panel rounded-2xl p-3.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#06B6D4] pb-2.5 px-1">
                    <span>PROFILE · ANKIT SUTHAR</span>
                    <span className="tabular-nums text-[#F59E0B]">ELEV. +1.55 M</span>
                  </div>

                  <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-[#0D1321] border border-white/10">
                    {portraitImgError ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-slate-300">
                        <p className="text-base font-semibold text-white">
                          {CANDIDATE_PROFILE.name}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          {CANDIDATE_PROFILE.location}
                        </p>
                      </div>
                    ) : (
                      <motion.img
                        whileHover={{scale: 1.03}}
                        transition={{duration: 0.4, ease: EASE_ARCHITECTURAL}}
                        src={CANDIDATE_PROFILE.portraitUrl}
                        alt="Portrait of Ankit Suthar, Aspiring Interior Designer and Spatial Planner"
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitImgError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    )}
                  </div>

                  <div className="pt-3 px-1 flex items-center justify-between text-xs text-slate-300">
                    <span>Silver Oak University, Ahmedabad</span>
                    <span className="font-mono text-[#06B6D4]">EN / HI</span>
                  </div>
                </div>
              </motion.div>

              {/* Editorial Monograph & Academic Timeline */}
              <motion.div
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{duration: 0.6, delay: 0.1, ease: EASE_ARCHITECTURAL}}
                className="lg:col-span-7 space-y-8"
              >
                <div>
                  <div className="text-xs font-mono text-[#06B6D4]">
                    Section 02 · Designer Profile
                  </div>
                  <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
                    Designing from structural logic outward to luminous experience
                  </h2>
                  <p className="mt-4 text-base leading-[1.75] text-slate-300 max-w-[65ch]">
                    {CANDIDATE_PROFILE.bioStatement}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyBio}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-200 bg-white/5 border border-white/15 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedBio ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#06B6D4]" />
                          <span>Bio Statement Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Bio Statement</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Academic & Practice Timeline */}
                <div className="pt-6 border-t border-white/10">
                  <h3 className="text-sm font-semibold text-white">
                    Education & Spatial Practice Trajectory
                  </h3>

                  <div className="mt-5 space-y-6">
                    {CANDIDATE_PROFILE.aboutTimeline.map((entry, idx) => (
                      <motion.div
                        key={entry.title}
                        initial={{opacity: 0, x: -12}}
                        whileInView={{opacity: 1, x: 0}}
                        viewport={{once: true, amount: 0.2}}
                        transition={{
                          duration: 0.45,
                          delay: idx * 0.08,
                          ease: EASE_ARCHITECTURAL,
                        }}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 pb-6 border-b border-white/10 last:border-b-0 last:pb-0"
                      >
                        <div className="sm:col-span-4">
                          <div className="text-xs font-mono text-[#F59E0B] tabular-nums">
                            {entry.period}
                          </div>
                          <div className="text-xs text-slate-400 mt-1">{entry.institution}</div>
                        </div>
                        <div className="sm:col-span-8">
                          <h4 className="text-sm font-semibold text-white">{entry.title}</h4>
                          <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                            {entry.detail}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* 3. SKILLS SECTION: Interactive Tilt Cards & Glowing Progress Bars */}
          <section
            id="skills"
            className="border-t border-white/10 bg-[#0A0E18]/75 py-16 md:py-20"
          >
            <div className="max-w-[1280px] mx-auto px-6 md:px-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
                <div className="max-w-2xl">
                  <div className="text-xs font-mono text-[#06B6D4]">
                    Section 03 · Capabilities Matrix
                  </div>
                  <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
                    Interactive Technical & Spatial Skillset
                  </h2>
                  <p className="mt-2 text-sm md:text-base text-slate-300">
                    Hover any card for interactive 3D tilt. Civil drafting accuracy paired with
                    SketchUp 3D visualization and visual storytelling.
                  </p>
                </div>

                {/* Segmented Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter skill categories"
                  className="flex flex-wrap items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-lg shrink-0"
                >
                  {[
                    {key: 'all' as const, label: 'All Categories'},
                    {key: 'technical' as const, label: 'Technical Software'},
                    {key: 'competencies' as const, label: 'Core Design'},
                    {key: 'communication' as const, label: 'Visual Communication'},
                  ].map((tab) => {
                    const isActive = skillFilter === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSkillFilter(tab.key)}
                        className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive ? 'text-[#07090F] font-semibold' : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="skill-filter-indicator"
                            transition={{duration: 0.22, ease: EASE_ARCHITECTURAL}}
                            className="absolute inset-0 bg-[#06B6D4] rounded-md"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-10">
                <SkillsRadarChart />
              </div>

              <div
                className={`gsap-reveal-group mt-10 grid grid-cols-1 ${
                  visibleSkills.length === 1 ? 'lg:grid-cols-1 max-w-3xl' : 'lg:grid-cols-3'
                } gap-8`}
              >
                {visibleSkills.map((group) => (
                  <TiltSkillCard
                    key={group.id}
                    className="gsap-reveal glass-panel rounded-2xl p-6 md:p-7 flex flex-col justify-between hover:border-[#06B6D4]/40 transition-colors"
                  >
                    <div>
                      <div className="pb-4 border-b border-white/10">
                        <h3 className="text-lg font-semibold text-white">
                          <span className="font-mono text-sm text-[#F59E0B] mr-2 tabular-nums">
                            {group.index}.
                          </span>
                          {group.title}
                        </h3>
                      </div>

                      <p className="mt-4 text-sm text-slate-300 leading-relaxed">{group.summary}</p>

                      <div className="mt-6 space-y-6">
                        {group.items.map((item) => (
                          <div key={item.name} className="pt-5 border-t border-white/10">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="text-sm font-semibold text-white">{item.name}</h4>
                              <span className="font-mono text-xs text-[#06B6D4] tabular-nums shrink-0">
                                {item.proficiency}%
                              </span>
                            </div>

                            {/* Glowing Animated Progress Bar */}
                            <div className="mt-2 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                              <motion.div
                                initial={{scaleX: 0}}
                                whileInView={{scaleX: item.proficiency / 100}}
                                viewport={{once: true, amount: 0.2}}
                                transition={{duration: 0.85, ease: EASE_ARCHITECTURAL}}
                                className="h-full w-full origin-left bg-gradient-to-r from-[#06B6D4] to-[#F59E0B] shadow-[0_0_12px_rgba(6,182,212,0.8)]"
                              />
                            </div>

                            <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                              {item.detail}
                            </p>
                            {item.tools && (
                              <div className="mt-2 text-xs text-slate-400">{item.tools}</div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </TiltSkillCard>
                ))}
              </div>
            </div>
          </section>

          {/* 4. PROJECTS SECTION: Interactive Slider + 2D Floorplan to 3D Render Toggle */}
          <section id="projects" className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
              <div className="max-w-2xl">
                <div className="text-xs font-mono text-[#06B6D4]">
                  Section 04 · Project Case Studies
                </div>
                <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
                  2D Floorplan to 3D Visual Render Showcase
                </h2>
                <p className="mt-2 text-sm md:text-base text-slate-300">
                  Explore Ankit Suthar&apos;s 3 featured projects — Office Interior (2D CAD),
                  Residential Interior (2D CAD), and Residential Exterior (SketchUp 3D Model).
                </p>
              </div>

              {/* Slider Navigation Controls */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <div className="flex items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-lg">
                  {PROJECT_CASE_STUDIES.map((proj, idx) => {
                    const shortLabel =
                      proj.id === 'office-interior-design'
                        ? '01 · Office'
                        : proj.id === 'residential-interior-design'
                          ? '02 · Residential'
                          : '03 · Exterior';
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => {
                          setActiveProjectIndex(idx);
                          setSliderViewMode(proj.floorplanUrl ? 'cad' : 'render');
                        }}
                        className={`px-3 py-1.5 text-xs font-mono rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          activeProjectIndex === idx
                            ? 'bg-[#06B6D4] text-[#07090F] font-semibold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {shortLabel}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handlePrevProject}
                  aria-label="Previous project"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextProject}
                  aria-label="Next project"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* All Projects Quick Gallery (Both Office & Residential CAD Plans Visible Simultaneously) */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROJECT_CASE_STUDIES.map((proj, idx) => {
                const isSelected = activeProjectIndex === idx;
                return (
                  <div
                    key={proj.id}
                    className={`glass-panel rounded-2xl overflow-hidden transition-all flex flex-col ${
                      isSelected
                        ? 'border-[#06B6D4] shadow-[0_0_24px_rgba(6,182,212,0.18)]'
                        : 'hover:border-white/25'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveProjectIndex(idx);
                        setSliderViewMode(proj.floorplanUrl ? 'cad' : 'render');
                      }}
                      className="text-left flex-1 flex flex-col cursor-pointer"
                    >
                      <div
                        className={`aspect-[16/10] w-full overflow-hidden border-b border-white/10 flex items-center justify-center ${
                          proj.floorplanUrl
                            ? proj.floorplanBg === 'light'
                              ? 'bg-white p-2.5'
                              : 'bg-[#020408] p-2.5'
                            : 'bg-[#090D16]'
                        }`}
                      >
                        {proj.floorplanUrl && !cadImgErrors[proj.id] ? (
                          <img
                            src={proj.floorplanUrl}
                            alt={proj.floorplanAlt ?? proj.title}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setCadImgErrors((prev) => ({
                                ...prev,
                                [proj.id]: true,
                              }))
                            }
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <img
                            src={proj.imageUrl}
                            alt={proj.imageAlt}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setProjectImgErrors((prev) => ({
                                ...prev,
                                [proj.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="text-[#06B6D4]">Project {proj.index}</span>
                            <span className="text-[#F59E0B]">
                              {proj.spaceBreakdown
                                ? proj.id === 'residential-exterior-design'
                                  ? `${proj.spaceBreakdown.length} 3D Features`
                                  : `${proj.spaceBreakdown.length} Space Zones`
                                : proj.areaOrSpan}
                            </span>
                          </div>
                          <h3 className="mt-1.5 text-base font-semibold text-white leading-snug">
                            {proj.title}
                          </h3>
                          <p className="mt-1 text-xs text-slate-400">{proj.projectType}</p>
                        </div>

                        {proj.spaceBreakdown && (
                          <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                            {proj.spaceBreakdown.map((z) => z.zone).join(' · ')}
                          </p>
                        )}
                      </div>
                    </button>

                    <div className="px-5 py-3 border-t border-white/10 flex items-center justify-between gap-2 bg-white/[0.02]">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveProjectIndex(idx);
                          setSliderViewMode(proj.floorplanUrl ? 'cad' : 'render');
                        }}
                        className={`text-xs font-medium cursor-pointer transition-colors ${
                          isSelected ? 'text-[#06B6D4]' : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {isSelected ? 'Viewing Details Below' : 'Inspect Details'}
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(proj)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#F59E0B] hover:text-[#FBBF24] cursor-pointer"
                      >
                        <span>Fullscreen</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Active Slider Case Study Card */}
            <div className="mt-8">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeProject.id}
                  initial={{opacity: 0, x: 24}}
                  animate={{opacity: 1, x: 0}}
                  exit={{opacity: 0, x: -24}}
                  transition={{duration: 0.35, ease: EASE_ARCHITECTURAL}}
                  className="glass-panel rounded-2xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
                >
                  {/* Left: Parallax Render / 2D CAD Toggle Viewport */}
                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-mono text-[#06B6D4]">
                        {activeProject.drawingSheetRef}
                      </span>

                      <div className="flex items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-lg">
                        <button
                          type="button"
                          onClick={() => setSliderViewMode('cad')}
                          className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            sliderViewMode === 'cad'
                              ? 'bg-[#F59E0B] text-[#07090F] font-semibold'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          2D Floorplan
                        </button>
                        <button
                          type="button"
                          onClick={() => setSliderViewMode('render')}
                          className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            sliderViewMode === 'render'
                              ? 'bg-[#06B6D4] text-[#07090F] font-semibold'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          3D Render
                        </button>
                      </div>
                    </div>

                    <div className="gsap-parallax-media relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-white/12 bg-[#090D16]">
                      <AnimatePresence mode="wait">
                        {sliderViewMode === 'render' ? (
                          <motion.div
                            key={`${activeProject.id}-render`}
                            initial={{opacity: 0}}
                            animate={{opacity: 1}}
                            exit={{opacity: 0}}
                            transition={{duration: 0.22}}
                            className="w-full h-full"
                          >
                            {projectImgErrors[activeProject.id] ? (
                              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-slate-300">
                                <Layers className="w-8 h-8 text-[#06B6D4] mb-2" />
                                <p className="text-sm font-semibold text-white">
                                  {activeProject.title}
                                </p>
                              </div>
                            ) : (
                              <img
                                src={activeProject.imageUrl}
                                alt={activeProject.imageAlt}
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setProjectImgErrors((prev) => ({
                                    ...prev,
                                    [activeProject.id]: true,
                                  }))
                                }
                                className="w-full h-full object-cover"
                              />
                            )}
                          </motion.div>
                        ) : (
                          <motion.div
                            key={`${activeProject.id}-cad`}
                            initial={{opacity: 0}}
                            animate={{opacity: 1}}
                            exit={{opacity: 0}}
                            transition={{duration: 0.22}}
                            className="w-full h-full"
                          >
                            {activeProject.floorplanUrl && !cadImgErrors[activeProject.id] ? (
                              <div
                                className={`w-full h-full p-3 flex items-center justify-center ${
                                  activeProject.floorplanBg === 'light'
                                    ? 'bg-white'
                                    : 'bg-[#020408]'
                                }`}
                              >
                                <img
                                  src={activeProject.floorplanUrl}
                                  alt={activeProject.floorplanAlt ?? activeProject.title}
                                  referrerPolicy="no-referrer"
                                  onError={() =>
                                    setCadImgErrors((prev) => ({
                                      ...prev,
                                      [activeProject.id]: true,
                                    }))
                                  }
                                  className="w-full h-full object-contain"
                                />
                              </div>
                            ) : (
                              <BlueprintSchematics
                                type={activeProject.categoryKey}
                                sheetRef={activeProject.drawingSheetRef}
                              />
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(activeProject)}
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#07090F]/85 border border-white/15 hover:border-[#06B6D4] rounded-lg transition-colors cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-[#06B6D4]" />
                        <span>Inspect Fullscreen</span>
                      </button>
                    </div>

                    {/* Tabular Dimensions Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-white/10">
                      {activeProject.layoutMetrics.map((metric) => (
                        <div key={metric.label}>
                          <div className="text-xs text-slate-400">{metric.label}</div>
                          <div className="text-sm font-semibold font-mono tabular-nums text-[#F59E0B] mt-0.5">
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Case Study Narrative */}
                  <div className="lg:col-span-6 space-y-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono tabular-nums text-[#06B6D4] font-medium">
                          Project {activeProject.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{activeProject.projectType}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeProject.location}</span>
                      </div>

                      <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                        {activeProject.title}
                      </h3>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        Design Concept & Spatial Challenge
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {activeProject.conceptAndChallenge}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-white">Software Used</h4>
                      <p className="mt-1.5 text-sm text-[#06B6D4]">
                        {activeProject.softwareUsed.join(' · ')}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        Key Features & Layout Details
                      </h4>
                      <ul className="mt-2.5 space-y-2.5">
                        {activeProject.keyFeatures.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                          >
                            <span className="font-mono text-xs text-[#F59E0B] pt-0.5 tabular-nums shrink-0">
                              0{idx + 1}
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(activeProject)}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#07090F] bg-[#06B6D4] hover:bg-[#22D3EE] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Open Case Study Sheet</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Full-width Space Description & Zone Program */}
                  {activeProject.spaceBreakdown && activeProject.spaceBreakdown.length > 0 && (
                    <div className="lg:col-span-12 pt-6 border-t border-white/10">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                        <h4 className="text-sm font-semibold text-white">
                          Space Description & Zone Program
                        </h4>
                        <span className="text-xs font-mono text-[#06B6D4]">
                          {activeProject.spaceBreakdown.length} Documented Zones
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {activeProject.spaceBreakdown.map((item, idx) => (
                          <div
                            key={item.zone}
                            className="rounded-xl bg-[#07090F]/80 border border-white/10 hover:border-[#06B6D4]/45 transition-colors p-4 space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2 text-xs font-mono">
                              <span className="text-[#06B6D4] tabular-nums">
                                {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                              </span>
                              <span className="text-[#F59E0B] font-semibold text-right">
                                {item.zone}
                              </span>
                            </div>
                            <p className="text-xs leading-relaxed text-slate-300">
                              {item.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.article>
              </AnimatePresence>
            </div>
          </section>

          {/* 5. CERTIFICATES SECTION */}
          <section
            id="certificates"
            className="border-t border-white/10 bg-[#0A0E18]/75 py-16 md:py-20"
          >
            <div className="max-w-[1280px] mx-auto px-6 md:px-10">
              <div className="max-w-2xl pb-8 border-b border-white/10">
                <div className="text-xs font-mono text-[#06B6D4]">
                  Section 05 · Certificates & Credentials
                </div>
                <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
                  Academic Degrees & Technical Certifications
                </h2>
                <p className="mt-2 text-sm md:text-base text-slate-300">
                  Verified academic training in Civil Engineering alongside specialized AutoCAD 2D,
                  SketchUp 3D, and spatial visualization credentials.
                </p>
              </div>

              {/* Featured Official Certificate Showcase */}
              {(() => {
                const featuredCert = CERTIFICATES.find((c) => c.imageUrl);
                if (!featuredCert || !featuredCert.imageUrl) return null;
                return (
                  <motion.div
                    initial={{opacity: 0, y: 18}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true, amount: 0.15}}
                    transition={{duration: 0.55, ease: EASE_ARCHITECTURAL}}
                    className="mt-10 glass-panel rounded-2xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#F59E0B]/30"
                  >
                    <div className="lg:col-span-5">
                      <button
                        type="button"
                        onClick={() => setSelectedCert(featuredCert)}
                        aria-label="Inspect full KICT AutoCAD Certificate"
                        className="group relative w-full aspect-[3/4] max-h-[420px] rounded-xl overflow-hidden bg-[#07090F] border border-white/15 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
                      >
                        {certImgError ? (
                          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-slate-300">
                            <Award className="w-10 h-10 text-[#F59E0B] mb-2" />
                            <p className="text-sm font-semibold text-white">
                              {featuredCert.title}
                            </p>
                            <p className="text-xs text-slate-400 mt-1">
                              {featuredCert.credentialId}
                            </p>
                          </div>
                        ) : (
                          <img
                            src={featuredCert.imageUrl}
                            alt={featuredCert.imageAlt ?? featuredCert.title}
                            referrerPolicy="no-referrer"
                            onError={() => setCertImgError(true)}
                            className="w-full h-full object-contain bg-[#090D16] transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        )}
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 flex items-center justify-between">
                          <span className="text-xs font-mono text-[#F59E0B]">
                            CERT NO. {featuredCert.credentialId}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white bg-black/60 px-2.5 py-1 rounded-md">
                            <Maximize2 className="w-3.5 h-3.5 text-[#06B6D4]" />
                            <span>View Full Certificate</span>
                          </span>
                        </div>
                      </button>
                    </div>

                    <div className="lg:col-span-7 space-y-5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                        <span className="text-[#06B6D4]">VERIFIED CREDENTIAL</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#F59E0B]">{featuredCert.grade ?? featuredCert.status}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-400">STUDENT REG. NO. 755</span>
                      </div>

                      <h3 className="text-2xl font-semibold tracking-tight text-white">
                        {featuredCert.title}
                      </h3>

                      <p className="text-sm text-slate-300 leading-relaxed">
                        {featuredCert.summary}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-white/10 text-xs">
                        <div>
                          <div className="text-slate-400">Issuing Body</div>
                          <div className="mt-1 font-medium text-white">
                            KICT Education Pvt. Ltd.
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-400">Training Period</div>
                          <div className="mt-1 font-mono text-white tabular-nums">
                            25-01-2025 – 24-03-2025
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-400">Date of Issue</div>
                          <div className="mt-1 font-mono text-[#F59E0B] tabular-nums">
                            02-08-2025
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedCert(featuredCert)}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#07090F] bg-[#06B6D4] hover:bg-[#22D3EE] rounded-lg transition-colors cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Inspect Full Certificate</span>
                        </button>

                        {featuredCert.verifyUrl && (
                          <a
                            href={featuredCert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#F59E0B] border border-[#F59E0B]/35 bg-[#F59E0B]/10 hover:bg-[#F59E0B]/20 rounded-lg transition-colors"
                          >
                            <span>Verify at KICT Portal</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })()}

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {CERTIFICATES.map((cert, idx) => (
                  <motion.button
                    key={cert.id}
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    initial={{opacity: 0, y: 16}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true, amount: 0.2}}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.06,
                      ease: EASE_ARCHITECTURAL,
                    }}
                    whileHover={{y: -4}}
                    className="glass-panel text-left rounded-2xl p-6 flex flex-col justify-between hover:border-[#F59E0B]/45 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-[#06B6D4] tabular-nums">{cert.index}</span>
                        <span className="text-[#F59E0B]">{cert.status}</span>
                      </div>

                      <div className="mt-4 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#06B6D4]/10 border border-[#06B6D4]/25 text-[#06B6D4]">
                        <Award className="w-5 h-5" />
                      </div>

                      <h3 className="mt-4 text-base font-semibold text-white leading-snug">
                        {cert.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-400">{cert.issuer}</p>
                      <p className="mt-3 text-sm text-slate-300 leading-relaxed">{cert.summary}</p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                      <span className="truncate pr-2">{cert.credentialId}</span>
                      <span className="text-[#06B6D4] inline-flex items-center gap-1 shrink-0">
                        <span>Inspect</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </section>

          {/* VIDEO PRESENTATION SECTION */}
          <section id="visuals" className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-20">
            <div className="max-w-2xl pb-8">
              <div className="text-xs font-mono text-[#F59E0B]">
                3D Video Walkthrough & Visual Storytelling
              </div>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
                {VISUAL_PRESENTATION_COPY.leadHeadline}
              </h2>
              <p className="mt-3 text-sm md:text-base leading-relaxed text-slate-300">
                {VISUAL_PRESENTATION_COPY.bodyParagraph}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Glowing Framing Container */}
              <div className="lg:col-span-7 space-y-6">
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-[#06B6D4]/45 cyan-glow bg-[#090D16]">
                  {reelImgError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-white/80">
                      <Film className="w-10 h-10 text-[#06B6D4] mb-3" />
                      <p className="text-sm font-medium text-white">
                        {VISUAL_PRESENTATION_COPY.sectionTitle}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">{activeBeat.cameraMove}</p>
                    </div>
                  ) : (
                    <motion.img
                      animate={{
                        scale: activeBeat.previewTransform.scale,
                        x: activeBeat.previewTransform.x,
                        y: activeBeat.previewTransform.y,
                      }}
                      transition={{duration: 0.75, ease: EASE_ARCHITECTURAL}}
                      src={VISUAL_PRESENTATION_COPY.reelImageUrl}
                      alt={VISUAL_PRESENTATION_COPY.reelImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setReelImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeBeat.id}
                        initial={{opacity: 0, y: 8}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, y: -6}}
                        transition={{duration: 0.25, ease: EASE_ARCHITECTURAL}}
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#06B6D4] tabular-nums">
                          <span>SCENE {activeBeat.step}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#F59E0B]">{activeBeat.duration}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-300">{activeBeat.cameraMove}</span>
                        </div>
                        <h3 className="mt-1.5 text-lg font-semibold text-white">
                          {activeBeat.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-200 max-w-xl">
                          {activeBeat.narrativeFocus}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="glass-panel rounded-2xl p-6">
                  <h3 className="text-sm font-semibold text-white">
                    Video Walkthrough & Presentation Deliverables
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {VISUAL_PRESENTATION_COPY.capabilities.map((cap, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                      >
                        <span className="font-mono text-xs text-[#F59E0B] pt-0.5 tabular-nums shrink-0">
                          0{i + 1}
                        </span>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Interactive Storyboard Beat Switcher */}
              <div className="lg:col-span-5 glass-panel rounded-2xl p-6">
                <div className="pb-4 border-b border-white/10">
                  <h3 className="text-base font-semibold text-white">
                    4-Beat Walkthrough Storyboard
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Select a beat to preview camera motion and storytelling pacing.
                  </p>
                </div>

                <div className="mt-4 space-y-2.5">
                  {VISUAL_PRESENTATION_COPY.storyboardBeats.map((beat) => {
                    const isActive = beat.id === activeBeat.id;
                    return (
                      <button
                        key={beat.id}
                        type="button"
                        onClick={() => setActiveBeatId(beat.id)}
                        className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#06B6D4]/12 border-[#06B6D4] text-white'
                            : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs font-mono tabular-nums">
                          <span className={isActive ? 'text-[#06B6D4]' : 'text-slate-400'}>
                            Beat {beat.step}
                          </span>
                          <span className="text-[#F59E0B]">{beat.duration}</span>
                        </div>
                        <div className="mt-1 text-sm font-semibold text-white">{beat.title}</div>
                        <div className="mt-1 text-xs text-slate-400">{beat.cameraMove}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 6. CONTACT US SECTION */}
          <section
            id="contact"
            className="border-t border-white/10 bg-[#0A0E18]/85 py-16 md:py-20"
          >
            <div className="max-w-[1280px] mx-auto px-6 md:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <div className="text-xs font-mono text-[#06B6D4]">
                      Section 06 · Contact Us
                    </div>
                    <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
                      Discuss a spatial concept, CAD package, or studio role
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {CANDIDATE_PROFILE.contact.availability}. Reach out directly in English or
                      Hindi for portfolio reviews, residential/commercial drafting collaborations,
                      or 3D walkthrough inquiries.
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${CANDIDATE_PROFILE.contact.email}`}
                        className="flex items-center gap-3 text-sm text-white hover:text-[#06B6D4] transition-colors"
                      >
                        <Mail className="w-4 h-4 shrink-0 text-[#06B6D4]" />
                        <span>{CANDIDATE_PROFILE.contact.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="px-2.5 py-1 text-[11px] font-mono text-slate-300 bg-white/5 border border-white/10 hover:text-white hover:border-[#06B6D4] rounded-md transition-colors cursor-pointer"
                      >
                        {copiedEmail ? 'Copied' : 'Copy'}
                      </button>
                    </div>

                    <a
                      href="tel:+917733939955"
                      className="flex items-center gap-3 text-sm text-slate-300 hover:text-[#F59E0B] transition-colors w-fit"
                    >
                      <Phone className="w-4 h-4 shrink-0 text-[#F59E0B]" />
                      <span className="font-mono tabular-nums">
                        {CANDIDATE_PROFILE.contact.phone}
                      </span>
                    </a>

                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <MapPin className="w-4 h-4 shrink-0 text-slate-400" />
                      <span>{CANDIDATE_PROFILE.contact.location}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-slate-400">
                    <div>{CANDIDATE_PROFILE.educationPrimary}</div>
                    <div>{CANDIDATE_PROFILE.educationSecondary}</div>
                    <div>Languages: {CANDIDATE_PROFILE.languages.join(' · ')}</div>
                  </div>
                </div>

                {/* Interactive Inquiry Form */}
                <div className="lg:col-span-7 glass-panel rounded-2xl p-6 md:p-8">
                  <AnimatePresence mode="wait">
                    {contactSubmitted ? (
                      <motion.div
                        key="contact-success"
                        initial={{opacity: 0, y: 8}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, y: -8}}
                        transition={{duration: 0.25, ease: EASE_ARCHITECTURAL}}
                        className="py-10 text-center space-y-4"
                      >
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#06B6D4]/15 text-[#06B6D4]">
                          <Check className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-semibold text-white">
                          Inquiry Brief Prepared
                        </h3>
                        <p className="text-sm text-slate-300 max-w-md mx-auto">
                          Thank you, {contactName}. Your{' '}
                          <span className="font-medium text-[#F59E0B]">{contactScope}</span>{' '}
                          message is ready—you can also email directly at{' '}
                          <span className="font-mono text-xs text-[#06B6D4]">
                            {CANDIDATE_PROFILE.contact.email}
                          </span>
                          .
                        </p>
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={handleResetContact}
                            className="px-4 py-2 text-xs font-medium text-white bg-white/5 border border-white/15 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                          >
                            Send Another Message
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="contact-form"
                        initial={{opacity: 0}}
                        animate={{opacity: 1}}
                        exit={{opacity: 0}}
                        onSubmit={handleContactSubmit}
                        noValidate
                        className="space-y-5"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label
                              htmlFor="contact-name"
                              className="block text-xs font-medium text-slate-300 mb-1.5"
                            >
                              Your Name
                            </label>
                            <input
                              id="contact-name"
                              type="text"
                              value={contactName}
                              onChange={(e) => setContactName(e.target.value)}
                              placeholder="e.g., Aarav Patel"
                              className="w-full px-3.5 py-2.5 text-sm bg-[#07090F] border border-white/15 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#06B6D4]"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="contact-email"
                              className="block text-xs font-medium text-slate-300 mb-1.5"
                            >
                              Email Address
                            </label>
                            <input
                              id="contact-email"
                              type="email"
                              value={contactEmail}
                              onChange={(e) => setContactEmail(e.target.value)}
                              placeholder="studio@example.com"
                              className="w-full px-3.5 py-2.5 text-sm bg-[#07090F] border border-white/15 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#06B6D4]"
                            />
                          </div>
                        </div>

                        <div>
                          <span className="block text-xs font-medium text-slate-300 mb-2">
                            Project or Opportunity Scope
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {[
                              'Residential Interior',
                              'Commercial / Café',
                              'Civil & CAD Drafting',
                              'Studio Internship',
                            ].map((scope) => (
                              <button
                                key={scope}
                                type="button"
                                onClick={() => setContactScope(scope)}
                                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                  contactScope === scope
                                    ? 'bg-[#06B6D4] text-[#07090F] font-semibold border-[#06B6D4]'
                                    : 'bg-white/5 text-slate-300 border-white/10 hover:text-white'
                                }`}
                              >
                                {scope}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="contact-message"
                            className="block text-xs font-medium text-slate-300 mb-1.5"
                          >
                            Project Brief or Message
                          </label>
                          <textarea
                            id="contact-message"
                            rows={4}
                            value={contactMessage}
                            onChange={(e) => setContactMessage(e.target.value)}
                            placeholder="Share floorplate dimensions, timeline, or role details..."
                            className="w-full px-3.5 py-2.5 text-sm bg-[#07090F] border border-white/15 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#06B6D4] resize-none"
                          />
                        </div>

                        {contactError && (
                          <p role="alert" className="text-xs font-medium text-amber-400">
                            {contactError}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                          <span className="text-xs text-slate-400">
                            Response within 24 hours · English & Hindi
                          </span>
                          <button
                            type="submit"
                            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#07090F] bg-[#06B6D4] hover:bg-[#22D3EE] rounded-lg transition-all cyan-glow whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Send Inquiry</span>
                          </button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Clean Dark Architectural Footer */}
        <footer className="border-t border-white/10 bg-[#07090F]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <span>© 2026 {CANDIDATE_PROFILE.name}. Spatial & Interior Design Portfolio.</span>
            <div className="flex flex-wrap items-center gap-6">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="hover:text-[#06B6D4] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </footer>

        {/* Certificate Detail Modal */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              key="cert-modal-backdrop"
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              onClick={() => setSelectedCert(null)}
            >
              <motion.div
                initial={{opacity: 0, scale: 0.96, y: 12}}
                animate={{opacity: 1, scale: 1, y: 0}}
                exit={{opacity: 0, scale: 0.96, y: 12}}
                transition={{duration: 0.22, ease: EASE_ARCHITECTURAL}}
                className={`w-full ${
                  selectedCert.imageUrl ? 'max-w-3xl' : 'max-w-lg'
                } max-h-[90vh] overflow-y-auto bg-[#0D121E] text-[#E2E8F0] rounded-2xl border border-white/15 p-6 space-y-5 shadow-2xl`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
                  <div>
                    <div className="text-xs font-mono text-[#06B6D4]">
                      {selectedCert.credentialId} · {selectedCert.status}
                    </div>
                    <h3 id="cert-modal-title" className="mt-1 text-xl font-semibold text-white">
                      {selectedCert.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {selectedCert.issuer} · {selectedCert.dateRange}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close credential details"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {selectedCert.imageUrl && (
                  <div className="rounded-xl overflow-hidden border border-white/15 bg-[#07090F]">
                    {certImgError ? (
                      <div className="p-8 text-center text-sm text-slate-400">
                        Certificate preview unavailable. Credential ID: {selectedCert.credentialId}
                      </div>
                    ) : (
                      <img
                        src={selectedCert.imageUrl}
                        alt={selectedCert.imageAlt ?? selectedCert.title}
                        referrerPolicy="no-referrer"
                        onError={() => setCertImgError(true)}
                        className="w-full max-h-[58vh] object-contain mx-auto"
                      />
                    )}
                  </div>
                )}

                <p className="text-sm text-slate-300 leading-relaxed">{selectedCert.summary}</p>

                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-mono text-[#F59E0B] mb-2">KEY COMPETENCIES</h4>
                    <ul className="space-y-1.5 text-sm text-slate-200">
                      {selectedCert.competencies.map((comp) => (
                        <li key={comp} className="flex items-center gap-2">
                          <span className="font-mono text-xs text-[#06B6D4]">·</span>
                          <span>{comp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#07090F] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Verify Credential</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Project Lightbox & Markdown/3D Prompts Export Modal */}
        <ProjectLightbox
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <MarkdownExportModal
          isOpen={exportModalState.open}
          initialTab={exportModalState.tab}
          onClose={() => setExportModalState((prev) => ({...prev, open: false}))}
        />
      </div>
    </MotionConfig>
  );
}
