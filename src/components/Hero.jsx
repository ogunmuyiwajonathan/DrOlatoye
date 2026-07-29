import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import RotatingText from './RotatingText';

export default function Hero() {
  const statsRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="home" className="scroll-mt-20 lg:scroll-mt-[70px] relative overflow-hidden bg-[#f8faf6]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 lg:py-10 relative z-10">
        
        {/* 3-column grid: left text | center photo | right card */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.5fr_1.2fr] gap-4 lg:gap-5 items-center">
          
          {/* LEFT COLUMN */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -20, y: 12 }}
            whileInView={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            {/* Tagline badge */}
            <span className="inline-block bg-[#2E7D32]/10 border border-[#2E7D32]/20 text-[#2E7D32] text-sm font-medium rounded-full px-4 py-2 mb-2">
              Helping Schools Grow in Excellence
            </span>
            
            {/* Name */}
            <h1 className="font-heading text-[1.75rem] sm:text-5xl lg:text-6xl font-black text-[#052653] leading-tight tracking-tight">
              DR. OLATOYE<br />TAIWO AKEEM
            </h1>
            
            {/* Rotating tagline in styled container */}
            <div className="flex items-center gap-2 rounded-full px-3 sm:px-5 md:w-[30vh] lg:w-[65vh] w-70 py-2 sm:py-2.5 mb-2 overflow-hidden bg-[#08254e]/10 border border-[#08254e]/30 shadow-lg">
              <RotatingText h
                texts={[
                  'Educational Consultant | Conference Speaker',
                  'School Revitalization Expert | Author',
                ]}
                rotationInterval={5000}
                staggerDuration={1.0}
                className="h-7 sm:h-8 lg:h-9 flex items-center justify-center overflow-hidden"
                textClassName="text-[11px] sm:text-sm lg:text-base text-[#08254e] font-bold leading-snug truncate"
              />
            </div>
            
            {/* Green banner - arrow shape */}
            <div className="mt-3 relative">
              <div className="bg-[#2E7D32] text-white font-bold text-sm sm:text-base lg:text-lg py-3 px-4 sm:px-6 pr-8 sm:pr-10 rounded-r-sm inline-block" style={{ clipPath: 'polygon(0 0, 92% 0, 100% 50%, 92% 100%, 0 100%)' }}>
                Helping Schools Grow in Excellence,<br className="hidden sm:block" /> Enrolment and Profitability
              </div>
            </div>
            
            {/* Stats bar - live HTML */}
            <div ref={statsRef} className="mt-4 bg-white rounded-xl border border-gray-200 shadow-sm px-3 py-2.5 sm:px-4 sm:py-3.5 overflow-hidden">
              <div className="grid grid-cols-2 gap-3 items-center lg:flex lg:items-center lg:justify-between lg:gap-4">
                
                {/* 30+ Years */}
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-[#2E7D32]/30 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#4CAF50]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[#2E7D32] font-black text-xl leading-none">30+</div>
                    <div className="text-gray-500 text-[11px] leading-tight mt-0.5">Years<br/>Experience</div>
                  </div>
                </div>
                
                <div className="hidden lg:block w-px h-10 bg-gray-200"></div>
                
                {/* 40+ Books */}
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-[#2E7D32]/30 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#4CAF50]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[#eab308] font-black text-xl leading-none">40+</div>
                    <div className="text-gray-500 text-[11px] leading-tight mt-0.5">Books<br/>Authored</div>
                  </div>
                </div>
                
                <div className="hidden lg:block w-px h-10 bg-gray-200"></div>
                
                {/* 1000+ Schools */}
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-[#1565C0]/30 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#42A5F5]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[#1565C0] font-black text-xl leading-none">1000+</div>
                    <div className="text-gray-500 text-[11px] leading-tight mt-0.5">Schools<br/>Impacted</div>
                  </div>
                </div>
                
                <div className="hidden lg:block w-px h-10 bg-gray-200"></div>
                
                {/* Practical Solutions */}
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-[#E65100]/30 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#FF9800]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[#E65100] font-black text-xl leading-none">Practical</div>
                    <div className="text-gray-500 text-[11px] leading-tight mt-0.5">Solutions that<br/>Work</div>
                  </div>
                </div>
                
              </div>
            </div>

            {/* Mobile-only divider between stats bar and Transform block */}
            <div className="lg:hidden border-t border-gray-200 my-4"></div>
          </motion.div>
          
          {/* CENTER: Photo (Phase 2) */}
          <div className="hidden lg:flex justify-center">
            {/* Empty for now */}
          </div>
          
          {/* RIGHT: Transform card */}
          <motion.div
            className="flex lg:flex justify-center"
            initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 20, y: 12 }}
            whileInView={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <div className="w-full max-w-md">
              
              {/* Heading */}
              <h2 className="font-black text-xl sm:text-2xl lg:text-[2rem] leading-snug mb-5 text-center lg:text-left">
                <span className="text-[#2E7D32] block lg:inline">TRANSFORM YOUR SCHOOL</span>{' '}
                <span className="text-[#052653] block lg:inline">TODAY FOR A BETTER TOMORROW!</span>
              </h2>
              
              {/* Checklist */}
              <div className="space-y-3.5 mb-6">
                {[
                  'More Enrolment',
                  'Better Academic Results',
                  'Motivated Teachers',
                  'Happy Parents',
                  'Increased Profitability',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-md bg-[#4CAF50] flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </div>
                    <span className="text-gray-700 text-sm sm:text-base lg:text-lg font-medium">{item}</span>
                  </div>
                ))}
              </div>
              
              {/* WhatsApp CTA */}
              <div className="text-center">
                <div className="text-[#2E7D32] font-bold text-base uppercase tracking-wide mb-2">
                  Chat with me now on
                </div>
                <a 
                  href="https://wa.me/2348054104962" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block bg-[#00db40] rounded-xl px-4 py-3 sm:px-5 sm:py-3.5 lg:py-2 hover:bg-[#00c038] btn-press"
                >
                  <div className="flex items-center justify-center gap-2 mb-0.5">
                    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white/80" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    <span className="text-white font-black text-xl sm:text-3xl">WHATSAPP</span>
                  </div>
                  <div className="text-white/80 text-sm uppercase tracking-wider font-semibold">
                    Click to chat instantly!
                  </div>
                </a>
              </div>
              
            </div>
          </motion.div>
          
        </div>
        
      </div>
    </section>
  );
}