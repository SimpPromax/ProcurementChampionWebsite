// about.jsx
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import assets - Keeping spaces in file names
import logoImage from '../assets/3d ppra transparent.png';
import kenyanFlag from '../assets/kenyan flag.jpg';
import newspaperImage from '../assets/ppra finaicial newspaper pic.jpg';
import introVideo from '../assets/corporate pics/ppra video intro.mp4';

// Import decorative images
import dayDreamingImage from '../assets/undraw_day-dreaming_2mlz.svg';
import fileAnalysisImage from '../assets/undraw_file-analysis_nbtc.svg';
import vacationSelfieImage from '../assets/undraw_vacation-selfie_q5bs.svg';

// Import partner logos - Keep original names
import competitionAuthorityLogo from '../assets/Competition authority of kenya logo.png';
import ecitizenLogo from '../assets/E citizen logo.png';
import ethicsLogo from '../assets/Ethics and anti corruption logo.png';
import germanCorporationLogo from '../assets/German corporation logo.png';
import kisimLogo from '../assets/Kisim logo.png';
import officeOfAgLogo from '../assets/Office of the ag logo.png';
import openContractingLogo from '../assets/Open contracting partnership logo.png';
import openOwnershipLogo from '../assets/Open ownership logo.png';

// Import corporate assets - Keep original paths with spaces
import corporate2 from '../assets/corporate pics/corporate 2.jpg';
import corporateAgri from '../assets/corporate pics/corporate agriculture.jpg';
import corporateNews from '../assets/corporate pics/corporate newspsper.jpg';
import corporateHands from '../assets/corporate pics/corporate shaking hands.jpg';
import corporateSky from '../assets/corporate pics/corporate skyscraper.jpg';
import corporate4 from '../assets/corporate pics/corprate 4.jpg';
import corporateAlt2 from '../assets/corporate pics/corprate2.jpg';
import corporateAlt3 from '../assets/corporate pics/corprate3.jpg';
import corporateGif1 from '../assets/corporate pics/gif corporate.gif';
import corporateGif2 from '../assets/corporate pics/giff corporate.gif';

import Mwangi_Wairia from '../assets/board members/Mwangi-wa-Iria-284x300.jpg';
import Ali_Mohamed from '../assets/board members/Ali-Mohamed-Haji-Habib-240x300.jpg';




// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Enhanced Leadership team data with complete details
const leadershipTeam = [
  {
    id: "Mwangi Wa Iria",
    name: "Hon. Mwangi Wa Iria",
    title: "Board Chair",
    shortDescription: "A visionary leader, he is widely recognized for pioneering initiatives that have revitalized key economic sectors",
    description: "Hon. Mwangi Wa Iria is an accomplished leader with extensive experience in both public and private sectors, having worked for multinational private companies at senior management levels, a parastatal at chief executive level and at public service as a County Governor for two terms.",
    linkedin: "https://www.linkedin.com/",
    email: "Hon. Mwangi Wa Iria@ppra.go.ke",
    image: Mwangi_Wairia,
    expertise: ["Strategic Leadership", "Public Policy", "Governance", "Financial Management"],
    achievements: [
      "Led digital transformation of procurement systems",
      "Increased supplier registration by 150%",
      "Launched anti-corruption compliance framework"
    ],
    education: [
      "MBA - Strategic Management, University of Nairobi",
      "BCom - Finance, Kenyatta University",
      "Certified Public Procurement Officer (CPPO)"
    ]
  },
  {
    id: "Mr. Ali Mohamed",
    name: "Mr. Ali Mohamed",
    title: "Board Member",
    shortDescription: "Mr. Ali Mohamed is an accomplished leader renowned for driving operational excellence, fostering innovation and aligning talent with ideal roles",
    description: "Ali currently serves as the CEO of Nairobi Calibration Services Limited. In his seven-year tenure, he has steered the company to remarkable heights. Under his leadership, the company achieved a 20% reduction in errors and customer complaints, implemented quality controls, and expanded the client base, resulting in a 30% revenue increase.",
    linkedin: "https://www.linkedin.com/",
    email: "ali.mohamed@ppra.go.ke",
    image: Ali_Mohamed,
    expertise: ["Procurement Law", "Regulatory Compliance", "Legal Advisory", "Contract Law"],
    achievements: [
      "Drafted 3 major amendments to procurement act",
      "Led legal team in 15+ successful prosecutions",
      "Established compliance training program for 200+ entities"
    ],
    education: [
      "LLM - Public Procurement Law, University of Nottingham",
      "LLB - University of Nairobi",
      "Certified Public Procurement Specialist"
    ]
  },
  {
    id: "peter-otieno",
    name: "Dr. Peter O. Otieno",
    title: "Director - Research & Policy",
    shortDescription: "Driving evidence-based procurement reforms",
    description: "Dr. Otieno leads PPRA's research initiatives, producing data-driven insights that shape national procurement policy. His groundbreaking research on procurement efficiency has been adopted by 15 African countries.",
    linkedin: "https://www.linkedin.com/",
    email: "peter.otieno@ppra.go.ke",
    image: corporateAlt2,
    expertise: ["Policy Research", "Data Analytics", "Strategic Planning", "Economics"],
    achievements: [
      "Published 25+ research papers on public procurement",
      "Advised 5 international governments on procurement reform",
      "Launched procurement data analytics platform"
    ],
    education: [
      "PhD - Public Policy, Harvard Kennedy School",
      "MSc - Economics, University of Oxford",
      "BSc - Statistics, University of Nairobi"
    ]
  },
  {
    id: "mary-wanjiku",
    name: "Mary N. Wanjiku",
    title: "Head - Supplier Registration",
    shortDescription: "Managing the National Supplier Database",
    description: "Mary Wanjiku has revolutionized supplier registration, implementing a digital-first approach that has reduced registration time from weeks to hours. Her team manages over 50,000 registered suppliers.",
    linkedin: "https://www.linkedin.com/",
    email: "mary.wanjiku@ppra.go.ke",
    image: corporateHands,
    expertise: ["Supplier Management", "Database Administration", "Stakeholder Engagement", "Digital Transformation"],
    achievements: [
      "Reduced supplier registration time by 85%",
      "Launched mobile supplier portal with 100K+ users",
      "Implemented automated verification system"
    ],
    education: [
      "MSc - Information Systems, Strathmore University",
      "BSc - Computer Science, JKUAT",
      "Certified Database Administrator"
    ]
  }
];

// Partner data for dynamic rendering
const partnerLogos = [
  { src: competitionAuthorityLogo, name: "Competition Authority of Kenya" },
  { src: ecitizenLogo, name: "eCitizen" },
  { src: ethicsLogo, name: "Ethics and Anti-Corruption Commission" },
  { src: germanCorporationLogo, name: "German Corporation" },
  { src: kisimLogo, name: "KISIM" },
  { src: officeOfAgLogo, name: "Office of the Attorney General" },
  { src: openContractingLogo, name: "Open Contracting Partnership" },
  { src: openOwnershipLogo, name: "Open Ownership" },
];

// Impact slides data for scroll-pinned animation
const impactSlides = [
  {
    pill: "Market Scale",
    text: ["PPRA regulates over KES 1 trillion", "in public procurement annually, ensuring", "responsible use of public resources."]
  },
  {
    pill: "Supplier Network",
    text: ["The Authority has registered over", "50,000 suppliers and contractors on", "the National Supplier Database."]
  },
  {
    pill: "Capacity Building",
    text: ["PPRA provides training and certification", "to thousands of procurement professionals", "each year, building capacity for better governance."]
  }
];

// Premium UI/UX Isolated Modal View
const LeadershipDetailView = ({ leader, onClose }) => {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  if (!leader) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
      onClick={onClose}
    >
      {/* Container Card with Internal Scroll Isolation */}
      <div 
        className="relative bg-white rounded-2xl max-w-5xl w-full max-h-[85vh] flex flex-col md:flex-row overflow-hidden shadow-2xl transition-all duration-300 transform scale-100 animate-fadeInUp"
        onClick={(e) => e.stopPropagation()} 
      >
        
        {/* Floating Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-gray-800 shadow-md backdrop-blur-sm transition flex items-center justify-center border border-gray-100"
          aria-label="Close details"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Left Side: Media Box */}
        <div className="relative w-full md:w-5/12 h-64 md:h-auto bg-slate-900 flex-shrink-0">
          <img 
            src={leader.image} 
            alt={leader.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
          
          <div className="absolute bottom-6 left-6 right-6 hidden md:block text-white">
            <span className="text-xs font-bold tracking-widest text-green-400 uppercase bg-green-950/50 px-3 py-1 rounded-full border border-green-500/20 w-fit block mb-2">
              Profile Summary
            </span>
            <p className="text-sm opacity-90 leading-relaxed italic">
              "{leader.shortDescription}"
            </p>
          </div>
        </div>

        {/* Right Side: High Comfort Isolated Scroll Box */}
        <div className="w-full md:w-7/12 p-6 md:p-10 overflow-y-auto bg-white modal-scroll-container">
          
          {/* Header Block */}
          <div className="mb-8 border-b border-gray-100 pb-5">
            <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 tracking-tight">{leader.name}</h2>
            <p className="text-green-600 font-semibold text-base md:text-lg mt-1">{leader.title}</p>
          </div>

          {/* Scrolling Details Track */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Biography</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">{leader.description}</p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Core Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {leader.expertise.map((exp, idx) => (
                  <span key={idx} className="px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full border border-green-100">
                    {exp}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Key Milestones</h3>
              <ul className="space-y-3">
                {leader.achievements.map((achievement, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-50 flex items-center justify-center text-green-600 mt-0.5">
                      <svg className="w-3.5 h-3.5 stroke-current stroke-[2.5]" fill="none" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </span>
                    <span className="leading-normal">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Education & Credentials</h3>
              <ul className="space-y-2">
                {leader.education.map((edu, idx) => (
                  <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                    <span>{edu}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social Row */}
          <div className="flex flex-wrap gap-3 pt-6 mt-8 border-t border-gray-100">
            <a 
              href={leader.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0077B5] text-white rounded-xl hover:bg-[#006297] text-xs font-bold tracking-wide transition shadow-sm"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              <span>Connect on LinkedIn</span>
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

// Main Leadership Section Component - Simplified Version
const LeadershipSection = () => {
  const [selectedLeader, setSelectedLeader] = useState(null);
  const [openLeaderId, setOpenLeaderId] = useState(leadershipTeam[0].id);

  // Scroll isolation for modal window mounting
  useEffect(() => {
    if (selectedLeader) {
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = '15px'; // Mitigates viewport alignment jumps
    } else {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [selectedLeader]);

  const activeLeaderData = leadershipTeam.find(l => l.id === openLeaderId) || leadershipTeam[0];

  return (
    <>
      {/* The parent layout row must have an overflow configuration 
        that does not clip layout columns (overflow-visible)
      */}
      <section className="section_team relative bg-white overflow-visible border-t border-gray-100">
        
        {/* Structural Layout Accents */}
        <div className="line-wrapper absolute inset-0 pointer-events-none flex z-0">
          <div className="w-1/5 border-r border-gray-100"></div>
          <div className="w-1/5 border-r border-gray-100 hidden md:block"></div>
          <div className="w-1/5 border-r border-gray-100 hidden md:block"></div>
          <div className="w-1/5 border-r border-gray-100"></div>
          <div className="w-1/5"></div>
        </div>

        <div className="z-index-1 relative max-w-7xl mx-auto px-4 md:px-6 lg:px-12 py-16 md:py-24">
          
          {/* Grid Container Setup 
            items-start ensures that the sticky column begins rendering at the row threshold,
            allowing it to slide freely inside the tracking channel.
          */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start relative">
            
            {/* Left Sticky Panel Container */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 pt-4 lg:pt-8 w-full">
              {/* CHANGES MADE ABOVE:
                1. Changed `lg:top-12` to `lg:top-24` -> This increases the resting distance from the top viewport ceiling to 6rem (96px).
                2. Changed `mt-4 lg:mt-16` to `pt-4 lg:pt-8` -> Using padding-top instead of a margin prevents unexpected bounding issues inside grid layouts and gives you direct spacing control before stickiness sets in.
              */}
              <div className="leader-detail-panel">
                <div className="relative rounded-2xl overflow-hidden mb-6 shadow-lg bg-gray-100">
                  <img 
                    src={activeLeaderData.image} 
                    alt={activeLeaderData.name}
                    className="w-full h-[400px] object-cover transition-all duration-500 ease-in-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                </div>
                
                <div className="text-center px-4">
                  <h3 className="text-2xl font-bold text-gray-900 transition-colors duration-300">{activeLeaderData.name}</h3>
                  <p className="text-green-600 font-medium text-sm mt-1">{activeLeaderData.title}</p>
                  <p className="text-gray-500 mt-3 text-xs md:text-sm max-w-sm mx-auto leading-relaxed">
                    {activeLeaderData.shortDescription}
                  </p>
                  
                  <div className="mt-5 flex justify-center gap-4 max-w-xs mx-auto">
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-2.5 flex-1">
                      <div className="text-xl font-bold text-green-600">{activeLeaderData.expertise.length}</div>
                      <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Expertise</div>
                    </div>
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-2.5 flex-1">
                      <div className="text-xl font-bold text-green-600">{activeLeaderData.achievements.length}</div>
                      <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Milestones</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Panel - Interactive Content Column List */}
            <div className="lg:col-span-7 w-full">
              <div className="team_header mb-8">
                <div className="pill-wrapper mb-4">
                  <span className="pill inline-block bg-black text-white text-[10px] font-bold tracking-widest px-4 py-1.5 rounded-full uppercase">
                    Our Leadership Team
                  </span>
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
                  Executive Leadership.<br />Strategic Vision.
                </h2>
                <p className="text-gray-500 mt-4 text-sm max-w-xl">
                  Meet the dedicated leaders driving transparency, accountability, and excellence in Kenya's public procurement.
                </p>
              </div>

              <div className="leadership-accordion divide-y divide-gray-100 border-y border-gray-100">
                {leadershipTeam.map((member) => {
                  const isOpen = openLeaderId === member.id;
                  
                  return (
                    <div key={member.id} className="accordion_item py-4 group">
                      
                      {/* Accordion Trigger */}
                      <button
                        onClick={() => setOpenLeaderId(isOpen ? null : member.id)}
                        className="w-full flex justify-between items-center text-left py-3 focus:outline-none"
                        aria-expanded={isOpen}
                      >
                        <div>
                          <span className={`text-lg md:text-xl font-bold transition-colors duration-200 ${isOpen ? 'text-green-600' : 'text-gray-800 group-hover:text-green-600'}`}>
                            {member.name}
                          </span>
                          <div className="text-xs md:text-sm text-gray-400 mt-0.5 font-medium">{member.title}</div>
                        </div>
                        <div className={`ml-4 flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-300 ${isOpen ? 'rotate-180 bg-green-50 text-green-600 border-green-100' : 'bg-gray-50 text-gray-400 border-gray-100 group-hover:bg-gray-100'}`}>
                          <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                          </svg>
                        </div>
                      </button>

                      {/* Content Expansion Track */}
                      <div 
                        className={`grid transition-all duration-300 ease-in-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100 mt-2 pb-2' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="space-y-4 pt-2">
                            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                              {member.description}
                            </p>
                            
                            {/* Expertise Badges */}
                            <div className="flex flex-wrap gap-1.5">
                              {member.expertise.map((exp, idx) => (
                                <span key={idx} className="px-2.5 py-0.5 bg-slate-50 text-slate-600 text-xs font-medium rounded-md border border-slate-200">
                                  {exp}
                                </span>
                              ))}
                            </div>
                            
                            {/* Dossier Modal Trigger */}
                            <button
                              onClick={() => setSelectedLeader(member)}
                              className="inline-flex items-center gap-1.5 text-green-600 text-sm font-bold hover:text-green-700 transition group/btn"
                            >
                              <span>View Complete Dossier</span>
                              <svg className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Modal Detail Insertion Trigger */}
      {selectedLeader && (
        <LeadershipDetailView leader={selectedLeader} onClose={() => setSelectedLeader(null)} />
      )}
    </>
  );
};

// Main About Component
const About = () => {
  const pageWrapperRef = useRef(null);
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const aboutGridRef = useRef(null);
  const ctaRef = useRef(null);
  const videoRef = useRef(null);
  const impactContainerRef = useRef(null);

  useEffect(() => {
    // Animation for elements with .heading-animate class
    const headingAnimateElements = document.querySelectorAll('.heading-animate');
    headingAnimateElements.forEach((el) => {
      gsap.fromTo(el,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // Animation for partner logos
    const partnerLogosEl = document.querySelectorAll('.partner-logo');
    partnerLogosEl.forEach((logo, index) => {
      gsap.fromTo(logo,
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          delay: index * 0.05,
          scrollTrigger: {
            trigger: logo,
            start: 'top 95%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // Animation for .cta_content
    if (ctaRef.current) {
      gsap.fromTo(ctaRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Separate useEffect for Impact Section animations with scroll pinning
  useEffect(() => {
    const container = impactContainerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray('.slide-text-block');
      const dots = gsap.utils.toArray('.pagination-dot');
      
      // Master Scroll-pinned Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: 1,
        }
      });

      // Initialize defaults
      gsap.set(slides.slice(1), { opacity: 0 });
      gsap.set(slides.flatMap(slide => Array.from(slide.querySelectorAll('.line-text'))), { yPercent: 100 });
      gsap.set(slides[0].querySelectorAll('.line-text'), { yPercent: 0 });
      gsap.set(dots.slice(1), { opacity: 0.2, scaleX: 1 });
      gsap.set(dots[0], { opacity: 1, scaleX: 1.8 });

      // Animate transitions
      impactSlides.forEach((_, index) => {
        if (index === impactSlides.length - 1) return;

        const nextIndex = index + 1;
        const currentLines = slides[index].querySelectorAll('.line-text');
        const nextLines = slides[nextIndex].querySelectorAll('.line-text');

        tl.to(currentLines, {
          yPercent: -100,
          stagger: 0.05,
          ease: "power2.inOut"
        }, `slide-${index}`)
        .to(slides[index], {
          opacity: 0,
          duration: 0.2
        }, `slide-${index}+=0.2`)
        .to(dots[index], {
          opacity: 0.2,
          scaleX: 1,
          duration: 0.3
        }, `slide-${index}`)
        .to(slides[nextIndex], {
          opacity: 1,
          duration: 0.2
        }, `slide-${index}+=0.2`)
        .to(nextLines, {
          yPercent: 0,
          stagger: 0.08,
          ease: "power2.out",
          duration: 0.6
        }, `slide-${index}+=0.2`)
        .to(dots[nextIndex], {
          opacity: 1,
          scaleX: 1.8,
          duration: 0.3
        }, `slide-${index}+=0.2`);
      });

    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageWrapperRef} className="page-wrapper bg-white" style={{ opacity: 1 }}>
      {/* Global Styles */}
      <style jsx global>{`
        html {
          font-size: calc(0.625rem + 0.41666666666666663vw);
        }
        @media screen and (max-width: 1920px) {
          html { font-size: calc(0.625rem + 0.41666666666666674vw); }
        }
        @media screen and (max-width: 1440px) {
          html { font-size: calc(0.8126951092611863rem + 0.20811654526534862vw); }
        }
        @media screen and (max-width: 479px) {
          html { font-size: 1rem; }
        }
        body {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: optimizeLegibility;
        }
        .text-style-3lines {
          display: -webkit-box;
          overflow: hidden;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
        }
        .text-style-2lines {
          display: -webkit-box;
          overflow: hidden;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }
        .heading-animate {
          overflow: hidden;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        .modal-scroll-container::-webkit-scrollbar {
          width: 4px;
        }
        .modal-scroll-container::-webkit-scrollbar-track {
          background: #f8fafc;
        }
        .modal-scroll-container::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        .modal-scroll-container::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>

      {/* Main content */}
      <main className="main-wrapper">
        {/* About Hero Section */}
        <section className="section_about-hero relative">
          <div className="line-wrapper is-invert absolute inset-0 pointer-events-none flex">
            <div className="vertical-line _15 w-1/5 border-r border-gray-200"></div>
            <div className="vertical-line _15 hide-mobile-landscape w-1/5 border-r border-gray-200 hidden md:block"></div>
            <div className="vertical-line _15 hide-mobile-landscape w-1/5 border-r border-gray-200 hidden md:block"></div>
            <div className="vertical-line _15 w-1/5 border-r border-gray-200"></div>
            <div className="vertical-line _15 w-1/5"></div>
          </div>

          <div className="padding-global z-index-1 relative px-4 md:px-6 lg:px-12">
            <div className="container-large max-w-7xl mx-auto">
              <div ref={heroRef} className="about-hero_component relative h-[60vh] md:h-[70vh] lg:h-[80vh] flex items-center justify-center">
                <div className="absolute inset-0 parallax w-full h-full">
                  <img 
                    src={corporateSky} 
                    alt="PPRA Hero - Modern cityscape representing public procurement" 
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
                <div className="about-hero_gradient absolute inset-0 bg-black/50"></div>
                
                <div className="absolute top-8 left-8 z-20">
                  <img 
                    src={logoImage} 
                    alt="PPRA Logo - Public Procurement Regulatory Authority" 
                    className="h-16 w-auto"
                  />
                </div>
                
                <div className="line-wrapper no-padding absolute inset-0 pointer-events-none flex">
                  <div className="vertical-line _15 w-1/5 border-r border-white/20"></div>
                  <div className="vertical-line hide-mobile-landscape w-1/5 border-r border-white/20 hidden md:block"></div>
                  <div className="vertical-line hide-mobile-landscape w-1/5 border-r border-white/20 hidden md:block"></div>
                  <div className="vertical-line w-1/5 border-r border-white/20"></div>
                  <div className="vertical-line _15 w-1/5"></div>
                </div>
                <div className="about-hero_heading max-w-4xl mx-auto text-center z-10 px-4">
                  <h1 className="heading-style-h1 text-white text-4xl md:text-5xl lg:text-6xl font-bold animate-fadeInUp">
                    Public Procurement Regulatory Authority
                  </h1>
                  <p className="text-white text-xl mt-4 opacity-90 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                    Ensuring Fair, Transparent, and Competitive Public Procurement in Kenya
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="section_about relative bg-white">
          <div className="line-wrapper is-invert absolute inset-0 pointer-events-none flex">
            <div className="vertical-line _15 w-1/5 border-r border-gray-200"></div>
            <div className="vertical-line _15 hide-mobile-landscape w-1/5 border-r border-gray-200 hidden md:block"></div>
            <div className="vertical-line _15 hide-mobile-landscape w-1/5 border-r border-gray-200 hidden md:block"></div>
            <div className="vertical-line _15 w-1/5 border-r border-gray-200"></div>
            <div className="vertical-line _15 w-1/5"></div>
          </div>

          <div className="z-index-1 relative">
            <div className="padding-global padding-section-large px-4 md:px-6 lg:px-12 py-16 md:py-24">
              <div className="container-large max-w-7xl mx-auto">
                <div ref={aboutRef} className="about_component">
                  <div className="about_header text-center md:text-left mb-12 md:mb-16">
                    <div className="pill-wrapper flex justify-center md:justify-start mb-4">
                      <div className="pill is-black inline-block bg-black text-white text-sm px-4 py-1 rounded-full">ABOUT PPRA</div>
                    </div>
                    <div className="heading-animate">
                      <h2 className="heading-style-h2 text-3xl md:text-4xl lg:text-5xl font-bold">
                        Transforming Public Procurement in Kenya
                      </h2>
                    </div>
                  </div>

                  <div className="about_layout flex flex-col md:flex-row gap-8 md:gap-12">
                    <div className="about_image-left md:w-1/2">
                      <img 
                        src={corporateHands} 
                        alt="PPRA team collaboration and partnership" 
                        className="image-cover parallax w-full h-64 md:h-96 object-cover rounded-lg"
                        loading="lazy"
                      />
                    </div>
                    <div className="about_content-wrapper md:w-1/2">
                      <div className="about_content">
                        <h4 className="heading-style-h3 text-xl md:text-2xl font-semibold mb-4">
                          PPRA is the regulatory authority established under the Public Procurement and Asset Disposal Act, 2015.
                        </h4>
                        <div className="border-wrapper relative my-6">
                          <div className="border-line absolute bottom-0 left-0 w-full h-px bg-gray-300"></div>
                        </div>
                        <div className="text-color-black-light">
                          <div className="text-size-medium text-gray-700">
                            The Authority is mandated to regulate public procurement and asset disposal in Kenya, ensuring that procurement processes are fair, transparent, competitive, and cost-effective. PPRA works to promote integrity, public confidence, and value for money in public spending.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Grid Section */}
        <section className="section_about-grid relative bg-gray-50">
          <div className="line-wrapper is-invert absolute inset-0 pointer-events-none flex">
            <div className="vertical-line _15 w-1/5 border-r border-gray-200"></div>
            <div className="vertical-line _15 hide-mobile-landscape w-1/5 border-r border-gray-200 hidden md:block"></div>
            <div className="vertical-line _15 hide-mobile-landscape w-1/5 border-r border-gray-200 hidden md:block"></div>
            <div className="vertical-line _15 w-1/5 border-r border-gray-200"></div>
            <div className="vertical-line _15 w-1/5"></div>
          </div>

          <div className="padding-global padding-section-large mobile-up px-4 md:px-6 lg:px-12 py-16 md:py-24">
            <div className="container-large max-w-7xl mx-auto">
              <div ref={aboutGridRef} className="about-grid_component">
                <div className="about-grid_header text-center md:text-left mb-12 md:mb-16">
                  <div className="pill-wrapper flex justify-center md:justify-start mb-4">
                    <div className="pill is-black inline-block bg-black text-white text-sm px-4 py-1 rounded-full">OUR MANDATE</div>
                  </div>
                  <div className="heading-animate">
                    <h2 className="heading-style-h2 text-3xl md:text-4xl lg:text-5xl font-bold">
                      What We Do
                    </h2>
                  </div>
                </div>

                <div className="about-grid_layout space-y-12 md:space-y-16">
                  {/* Row 1 */}
                  <div className="about-grid_row flex flex-col md:flex-row gap-6 md:gap-8">
                    <div className="about-grid_item is1 md:w-1/2 relative h-80 md:h-auto rounded-lg flex items-end overflow-hidden">
                      <img 
                        src={corporateAgri} 
                        alt="Regulatory oversight in action" 
                        className="absolute inset-0 w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/40"></div>
                      <div className="about-grid_item-content p-6 text-white relative z-10">
                        <h2 className="heading-style-h2 text-2xl md:text-3xl font-bold">Regulatory Oversight</h2>
                        <p className="mt-2">Monitoring compliance with procurement laws and regulations</p>
                      </div>
                    </div>
                    <div className="about-grid_item is-2 md:w-1/2">
                      <div className="about-grid_item-content is-100">
                        <div className="text-size-medium text-gray-700 mb-6">
                          PPRA provides regulatory oversight for all public procurement and asset disposal entities including:
                          <br /><br />
                          • National and county governments<br />
                          • State corporations<br />
                          • Public universities and schools<br />
                          • Hospitals and health facilities<br />
                          • Constitutional commissions and independent offices
                        </div>
                        <div className="button-group z-index-1">
                          <a href="/contact" className="button inline-flex items-center px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition">
                            <div className="button-inner flex items-center gap-2">
                              <div className="button-icon">→</div>
                              <div>Contact Us</div>
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="line-wrapper no-padding is-10 flex my-6">
                    <div className="vertical-line _15 w-1/5 border-r border-gray-300"></div>
                    <div className="vertical-line w-1/5 border-r border-gray-300"></div>
                    <div className="vertical-line w-1/5 border-r border-gray-300"></div>
                    <div className="vertical-line w-1/5 border-r border-gray-300"></div>
                    <div className="vertical-line _15 w-1/5"></div>
                  </div>

                  {/* Row 2 */}
                  <div className="about-grid_row is-invert flex flex-col md:flex-row gap-6 md:gap-8">
                    <div className="about-grid_item is-3 md:w-1/2 relative h-80 md:h-auto rounded-lg flex items-end p-6 overflow-hidden">
                      <img 
                        src={corporateNews} 
                        alt="Capacity building and training session" 
                        className="absolute inset-0 w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/40"></div>
                      <div className="about-grid_item-content is-3 relative z-10">
                        <h3 className="heading-style-h3 text-xl md:text-2xl font-semibold text-white">
                          Capacity Building & Training
                        </h3>
                        <p className="text-white mt-2">Empowering procurement professionals across Kenya</p>
                      </div>
                    </div>
                    <div className="about-grid_item is-right md:w-1/2">
                      <div className="relative h-80 md:h-full rounded-lg flex items-center justify-center p-6 overflow-hidden">
                        <img 
                          src={corporate2} 
                          alt="Strategic partnership meeting" 
                          className="absolute inset-0 w-full h-full object-cover"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-blue-900/60"></div>
                        <div className="about-grid_item-content is-4 text-center relative z-10">
                          <div className="about-grid_text-icon mb-4 flex justify-center">
                            <img 
                              src={kenyanFlag} 
                              alt="Kenyan Flag representing national commitment" 
                              className="w-16 h-10 object-cover rounded"
                            />
                          </div>
                          <div className="about-grid_text text-white font-bold text-lg">
                            PROMOTING TRANSPARENCY, ACCOUNTABILITY, AND VALUE FOR MONEY IN PUBLIC PROCUREMENT
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* IMPACT SECTION - SCROLL-PINNED ANIMATION */}
        <section 
          ref={impactContainerRef} 
          className="section_home-about is-about relative bg-white w-full min-h-screen"
        >
          <div className="line-wrapper is-invert absolute inset-0 pointer-events-none flex z-0">
            <div className="vertical-line w-1/5 border-r border-gray-100"></div>
            <div className="vertical-line w-1/5 border-r border-gray-100 hidden md:block"></div>
            <div className="vertical-line w-1/5 border-r border-gray-100 hidden md:block"></div>
            <div className="vertical-line w-1/5 border-r border-gray-100"></div>
            <div className="vertical-line w-1/5"></div>
          </div>

          <div className="home-about_sticky h-screen w-full flex items-center justify-center relative z-10">
            <div className="padding-global px-4 md:px-6 lg:px-12 w-full">
              <div className="container-large max-w-5xl mx-auto text-center">
                <div className="home-about_content is-about flex flex-col items-center">
                  
                  <div className="pill-wrapper mb-8">
                    {impactSlides.map((slide, slideIdx) => (
                      <div 
                        key={slideIdx}
                        className={`slide-pill absolute left-1/2 transform -translate-x-1/2 transition-opacity duration-300 ${
                          slideIdx === 0 ? 'relative opacity-100' : 'absolute opacity-0 pointer-events-none'
                        }`}
                      >
                        <div className="pill is-green inline-block bg-green-600 text-white text-xs font-bold tracking-widest px-4 py-1.5 rounded-full uppercase">
                          {slide.pill}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="home-about_text-wrapper relative w-full min-h-[160px] sm:min-h-[120px] md:min-h-[180px]">
                    {impactSlides.map((slide, slideIdx) => (
                      <div 
                        key={slideIdx}
                        className="slide-text-block absolute inset-0 w-full flex flex-col items-center justify-center"
                      >
                        <h3 className="text-xl md:text-3xl lg:text-4xl font-semibold text-gray-800 leading-tight tracking-tight max-w-4xl">
                          {slide.text.map((line, lineIdx) => (
                            <span 
                              key={lineIdx} 
                              className="block overflow-hidden relative h-fit py-0.5"
                            >
                              <span className="line-text block will-change-transform">
                                {line}
                              </span>
                            </span>
                          ))}
                        </h3>
                      </div>
                    ))}
                  </div>

                  <div className="swiper-pagination is-about flex items-center justify-center gap-2.5 mt-12">
                    {impactSlides.map((_, dotIdx) => (
                      <div 
                        key={dotIdx}
                        className="pagination-dot home-about_pagination h-1.5 w-6 rounded-full bg-green-600 origin-center will-change-transform"
                      />
                    ))}
                  </div>

                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LEADERSHIP SECTION - Using the simplified LeadershipSection component */}
        <LeadershipSection />

        {/* Partners Section */}
        <section className="section_blog-list relative bg-gray-50">
          <div className="z-index-1 relative">
            <div className="padding-global padding-section-large _40-mobile-bottom px-4 md:px-6 lg:px-12 py-16 md:py-24">
              <div className="container-large max-w-7xl mx-auto">
                <div className="blog-list_component">
                  <div className="blog-list_left-content text-center mb-8 md:mb-12">
                    <div className="pill is-black inline-block bg-black text-white text-sm px-4 py-1 rounded-full mb-4">PARTNERS</div>
                    <div className="heading-animate">
                      <h2 className="heading-style-h2 text-3xl md:text-4xl lg:text-5xl font-bold">
                        Strategic Partners
                      </h2>
                    </div>
                    <div className="text-color-black-light max-w-2xl mx-auto mt-4">
                      <div className="text-size-medium text-gray-600">
                        PPRA collaborates with national and international partners to strengthen procurement systems.
                      </div>
                    </div>
                  </div>

                  <div className="team_layout grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                    {partnerLogos.map((partner, index) => (
                      <div 
                        key={index} 
                        className="partner-logo flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
                      >
                        <img 
                          src={partner.src} 
                          alt={partner.name} 
                          className="max-h-16 w-auto object-contain"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="line-wrapper is-invert absolute bottom-0 inset-x-0 pointer-events-none flex">
            <div className="vertical-line _15 w-1/5 border-r border-gray-200"></div>
            <div className="vertical-line _15 hide-mobile-landscape w-1/5 border-r border-gray-200 hidden md:block"></div>
            <div className="vertical-line _15 hide-mobile-landscape w-1/5 border-r border-gray-200 hidden md:block"></div>
            <div className="vertical-line _15 w-1/5 border-r border-gray-200"></div>
            <div className="vertical-line _15 w-1/5"></div>
          </div>
        </section>

        {/* Video & News Section */}
        <section className="section_cta relative bg-white overflow-hidden pb-16">
          <div className="padding-global z-index-1 px-4 md:px-6 lg:px-12">
            <div className="container-large max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Video Card */}
                <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
                  <video 
                    ref={videoRef}
                    className="w-full h-64 object-cover"
                    controls
                    poster={corporate2}
                    aria-label="PPRA Introduction Video"
                  >
                    <source src={introVideo} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">PPRA Introduction</h3>
                    <p className="text-gray-600">Learn about PPRA's mandate, vision, and impact on public procurement in Kenya.</p>
                  </div>
                </div>

                {/* News Image Card */}
                <div className="bg-gray-100 rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
                  <img 
                    src={newspaperImage} 
                    alt="PPRA Financial News Coverage" 
                    className="w-full h-64 object-cover"
                    loading="lazy"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">PPRA in the News</h3>
                    <p className="text-gray-600">Coverage of PPRA's initiatives and impact on public financial management.</p>
                    <a href="#" className="inline-block mt-4 text-blue-600 hover:text-blue-800 font-medium transition-colors">
                      Read more →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section_cta relative bg-gradient-to-r from-blue-900 to-green-800 overflow-hidden">
          <div className="line-wrapper is-invert absolute inset-0 pointer-events-none flex">
            <div className="vertical-line _15 w-1/5 border-r border-white/10"></div>
            <div className="vertical-line _15 hide-mobile-landscape w-1/5 border-r border-white/10 hidden md:block"></div>
            <div className="vertical-line _15 hide-mobile-landscape w-1/5 border-r border-white/10 hidden md:block"></div>
            <div className="vertical-line _15 w-1/5 border-r border-white/10"></div>
            <div className="vertical-line _15 w-1/5"></div>
          </div>

          <div className="padding-global z-index-1 px-4 md:px-6 lg:px-12 py-16 md:py-24">
            <div className="container-large max-w-7xl mx-auto">
              <div className="cta_component relative">
                <div ref={ctaRef} className="cta_content relative z-10 text-center max-w-3xl mx-auto">
                  <div className="cta_content-top">
                    <div className="heading-animate">
                      <h2 className="heading-style-h2 text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                        Register as a Supplier Today
                      </h2>
                    </div>
                    <div className="cta_description text-white/80 mb-8">
                      Join the National Supplier Database to participate in public procurement opportunities across Kenya.
                    </div>
                  </div>
                  <div className="button-group is-center flex gap-4 justify-center flex-wrap">
                    <a href="/register" className="button-inner is-orange inline-flex items-center px-6 py-3 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-all duration-300 hover:scale-105">
                      <div className="button-icon is-white mr-2">→</div>
                      <div>Register Now</div>
                    </a>
                    <a href="/contact" className="button-inner inline-flex items-center px-6 py-3 bg-transparent border-2 border-white text-white rounded-full hover:bg-white hover:text-blue-900 transition-all duration-300 hover:scale-105">
                      <div>Contact Us</div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;