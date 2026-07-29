import { useState, useEffect } from 'react';
import { FaWhatsapp, FaBars, FaTimes } from 'react-icons/fa';

const WHATSAPP_LINK = "https://wa.me/2348054104962";

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Materials', href: '#materials' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');


  // Add shadow on scroll, track scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setScrolled(currentScrollY > 10);
      
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    navLinks.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-[#052653] transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_4px_20px_rgba(0,0,0,0.35)]' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-17.5">

          {/* LEFT: Logo / Identity */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3 shrink-0 group"
          >
            <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-full overflow-hidden border-0 bg-amber-50 shrink-0 shadow-md">
              <img
                src="/images/profile.png"
                alt="Dr. Olatoye"
                className="w-full h-full object-cover object-[center_20%]"
              />
            </div>
            <div className="h-fit  sm:block">
              <div className="grid grid-row-2">
                <span className="text-white font-black text-sm lg:text-[15px] tracking-wide">
                  DR. OLATOYE
                </span>
                <span className='text-white font-medium text-[13px] tracking-tighter'>EDUCATIONAL CONSULTANT</span>
              </div>
            </div>
          </a>

          {/* CENTER-RIGHT: Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.filter(({ label }) => label !== 'Contact').map(({ label, href }) => {
              const isActive = activeSection === href.replace('#', '');
              return (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  className={`
                    relative px-3 py-1.5 text-sm font-medium transition-colors duration-200 rounded-md
                    ${isActive
                      ? 'text-[#FFCC00]'
                      : 'text-white/80 hover:text-[#FFCC00]'
                    }
                  `}
                >
                  {label}
                  {/* Animated underline indicator */}
                  <span
                    className={`absolute bottom-0 left-2 right-2 h-[2px] bg-[#FFCC00] rounded-full transition-all duration-300 ease-out ${
                      isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* FAR RIGHT: CTA + Hamburger */}
          <div className="flex items-center gap-3">
            {/* WhatsApp Chat Now button — always visible */}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#00db40] hover:bg-[#00c038] text-white font-bold text-xs lg:text-sm px-3 lg:px-4 py-2 rounded-full transition-transform btn-press shadow-md flex-shrink-0 animate-bounce-intervals"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span className="hidden sm:inline">Chat Now</span>
            </a>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-white/80 hover:text-white btn-press p-1"
              aria-label="Toggle menu"
            >
              {isOpen ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Backdrop overlay - always rendered, fades in/out */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ease-in-out ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Dropdown Menu */}
      <div
        className={`lg:hidden relative z-50 overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#011d3d] border-t border-white/10 px-4 py-4 flex flex-col gap-1">
          {navLinks.map(({ label, href }) => {
            const isActive = activeSection === href.replace('#', '');
            return (
              <a
                key={href}
                href={href}
                onClick={(e) => handleNavClick(e, href)}
                className={`
                  flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-150
                  ${isActive
                    ? 'bg-[#FFCC00]/10 text-[#FFCC00]'
                    : 'text-white/75 hover:text-white hover:bg-white/5'
                  }
                `}
              >
                {label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
