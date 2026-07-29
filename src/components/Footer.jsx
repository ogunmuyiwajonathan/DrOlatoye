import {
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaYoutube,
  FaTelegram,
  FaStar,
  FaUserCircle,
  FaDownload,
} from 'react-icons/fa';
import { AnimatedSection, AnimatedStaggeredGrid, AnimatedItem } from './AnimatedSection';

const WHATSAPP_PRIMARY = "https://wa.me/2348054104962";
const PERMANENT_LINK = "www.DrOlatoye.com";

export default function Footer() {
  return (
    <footer className="w-full font-sans bg-white">
      {/* Top Section: Testimonials & Free Samples */}
      <AnimatedSection className="py-8 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-6">

          {/* Left Panel - Testimonial Card */}
          <div className="relative lg:flex-[7] pt-5">
            {/* Navy Badge */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 bg-[#0a5496] text-white font-bold text-base sm:text-lg px-5 sm:px-8 py-2 rounded-md whitespace-nowrap shadow-md">
              WHAT SCHOOL OWNERS SAY
            </div>

            {/* Card */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden h-full pt-8">
              <AnimatedStaggeredGrid className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">
                
                {/* Column 1 */}
                <AnimatedItem className="flex flex-col items-center text-center p-6 pb-8">
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-[#FFCC00]" size={20} />
                    ))}
                  </div>
                  <p className="text-gray-700 text-[0.95rem] font-normal leading-relaxed mb-8">
                    <span className="text-blue-200 text-3xl font-serif leading-none align-top mr-1">"</span>
                    Our school experienced remarkable improvement after implementing Dr. Olatoye&apos;s recommendations.
                  </p>
                  <div className="flex items-center gap-3 mt-auto">
                    <div className="w-10 h-10 rounded-full bg-green-700 flex items-center justify-center">
                      <FaUserCircle className="text-white" size={40} />
                    </div>
                    <span className="text-gray-500 font-normal text-sm">— School Proprietor, Lagos</span>
                  </div>
                </AnimatedItem>
 
                {/* Column 2 */}
                <AnimatedItem className="flex flex-col items-center text-center p-6 pb-8">
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-[#FFCC00]" size={20} />
                    ))}
                  </div>
                  <p className="text-gray-700 text-[0.95rem] font-normal leading-relaxed mb-8">
                    <span className="text-blue-200 text-3xl font-serif leading-none align-top mr-1">"</span>
                    The lesson notes saved our teachers countless hours of preparation. Highly recommended!
                  </p>
                  <div className="flex items-center gap-3 mt-auto">
                    <div className="w-10 h-10 rounded-full bg-[#003366] flex items-center justify-center">
                      <FaUserCircle className="text-white" size={40} />
                    </div>
                    <span className="text-gray-500 font-normal text-sm">— Head Teacher, Ogun State</span>
                  </div>
                </AnimatedItem>
 
                {/* Column 3 */}
                <AnimatedItem className="flex flex-col items-center text-center p-6 pb-8">
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-[#FFCC00]" size={20} />
                    ))}
                  </div>
                  <p className="text-gray-700 text-[0.95rem] font-normal leading-relaxed mb-8">
                    <span className="text-blue-200 text-3xl font-serif leading-none align-top mr-1">"</span>
                    The school diagnosis opened our eyes to problems we never noticed. Today we are a better school.
                  </p>
                  <div className="flex items-center gap-3 mt-auto">
                    <div className="w-10 h-10 rounded-full bg-purple-700 flex items-center justify-center">
                      <FaUserCircle className="text-white" size={40} />
                    </div>
                    <span className="text-gray-500 font-normal text-sm">— School Director, Abuja</span>
                  </div>
                </AnimatedItem>
 
              </AnimatedStaggeredGrid>
            </div>
          </div>

          {/* Right Panel - Free Samples */}
          <div className="lg:flex-[3] rounded-xl bg-[#fbcf51] p-2.5 overflow-hidden min-h-[220px] mt-5 lg:mt-5 shadow-sm flex flex-col justify-between border-2 border-gray-50">
            
            {/* Header Banner */}
            <div className="bg-[#d30808] text-white font-black text-center text-lg lg:text-xl py-1.5 px-2 rounded-lg shadow-sm border border-red-800 tracking-wide">
              FREE SAMPLES AVAILABLE!
            </div>

            {/* List & Book Image */}
            <div className="flex items-center justify-between my-2 px-1 gap-3">
              <div className="flex-1">
                <h4 className="text-black font-extrabold text-sm lg:text-base mb-1">
                  Download <span className="font-black">FREE</span> samples of:
                </h4>
                <ul className="text-black font-bold text-xs lg:text-[13px] leading-tight space-y-1 list-disc pl-4">
                  <li>Detailed Lesson Plans</li>
                  <li>Comprehensive Schemes of Work</li>
                  <li>Topic &amp; Mock Exam Papers</li>
                  <li>Teacher Resource Guides</li>
                  <li>Interactive Worksheets</li>
                  <li>Early Years Storybooks</li>
                </ul>
              </div>
              <img
                src="/images/testimonials-book.png"
                alt="Free sample books"
                className="w-24 h-auto object-contain shrink-0 drop-shadow-lg"
              />
            </div>

            {/* CTA Button */}
            <div>
              <a
                href={WHATSAPP_PRIMARY}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0048ba] hover:bg-[#003380] text-white font-extrabold text-sm lg:text-base px-4 py-1.5 rounded-full shadow-md btn-press hover:scale-105 border border-blue-900 animate-bounce-interval"
              >
                <span className="bg-white text-[#0048ba] rounded-full p-1 flex items-center justify-center">
                  <FaDownload className="w-3 h-3" />
                </span>
                <span>DOWNLOAD NOW</span>
              </a>
            </div>

          </div>

        </div>
      </AnimatedSection>

      {/* Middle Section: Contact & Follow (Green) */}
      <AnimatedSection id="contact" className="bg-[#008000] py-3 px-4 lg:px-8 border-y-2 border-[#006600] scroll-mt-20 lg:scroll-mt-[70px]">
        <div className="mx-auto max-w-7xl flex flex-col lg:flex-row items-center lg:items-stretch justify-between gap-4 lg:gap-6">
          
          {/* Left Column: Heading + Contact Items */}
          <div className="flex flex-col justify-between gap-2.5 w-full lg:w-auto">
            <h3 className="text-[#FFCC00] font-black text-lg lg:text-xl drop-shadow-sm text-center lg:text-left">
              CONTACT ME
            </h3>

            <div className="grid grid-cols-2 gap-3 md:gap-4 items-start w-full lg:w-auto md:grid-cols-4 lg:flex lg:items-center lg:justify-between lg:flex-nowrap">

              {/* Column 1: WhatsApp */}
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="bg-white rounded-full p-2 flex items-center justify-center shadow-sm">
                  <FaWhatsapp className="w-5 h-5 text-[#008000]" />
                </div>
                <div className="leading-tight">
                  <p className="text-white font-medium text-sm lg:text-[14px]">WhatsApp</p>
                  <p className="text-white/70 font-normal text-xs lg:text-[12px]">Chat Instantly</p>
                </div>
              </div>

              <div className="hidden md:block w-px h-8 bg-white/30"></div>

              {/* Column 2: Phone */}
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="bg-white/15 border border-white/30 rounded-full p-2 flex items-center justify-center shadow-sm">
                  <FaPhoneAlt className="w-4 h-4 text-white" />
                </div>
                <div className="leading-tight">
                  <p className="text-white font-medium text-xs lg:text-sm">08054104962</p>
                  <p className="text-white font-medium text-xs lg:text-sm">07032288611</p>
                </div>
              </div>

              <div className="hidden md:block w-px h-8 bg-white/30"></div>

              {/* Column 3: Email */}
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="bg-white/15 border border-white/30 rounded-full p-2 flex items-center justify-center shadow-sm">
                  <FaEnvelope className="w-4 h-4 text-white" />
                </div>
                <p className="text-white font-medium text-[11px] lg:text-sm truncate">oolatoyetaiwo@gmail.com</p>
              </div>

              <div className="hidden md:block w-px h-8 bg-white/30"></div>

              {/* Column 4: Location */}
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="bg-white/15 border border-white/30 rounded-full p-2 flex items-center justify-center shadow-sm">
                  <FaMapMarkerAlt className="w-4 h-4 text-white" />
                </div>
                <div className="leading-tight">
                  <p className="text-white font-medium text-xs lg:text-sm">Lagos, Nigeria</p>
                  <p className="text-white/70 font-normal text-xs lg:text-[12px] max-w-[160px]">Serving schools across Nigeria &amp; Ghana</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Follow Me Box */}
          <div className="bg-[#FFCC00] rounded-xl px-5 py-2.5 flex flex-col items-center justify-center shadow-lg border-b-4 border-yellow-600 w-full lg:w-auto">
            <h3 className="text-black font-black text-base mb-2">FOLLOW ME</h3>
            <div className="flex items-center gap-2.5">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-md bg-[#1877F2] flex items-center justify-center hover:scale-105 btn-press shadow-md">
                <FaFacebookF className="w-4 h-4 text-white" />
              </a>
              <a href={WHATSAPP_PRIMARY} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-md bg-[#25D366] flex items-center justify-center hover:scale-105 btn-press shadow-md">
                <FaWhatsapp className="w-5 h-5 text-white" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-md bg-[#FF0000] flex items-center justify-center hover:scale-105 btn-press shadow-md">
                <FaYoutube className="w-4 h-4 text-white" />
              </a>
              <a href="https://t.me" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-md bg-[#0088cc] flex items-center justify-center hover:scale-105 btn-press shadow-md">
                <FaTelegram className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

        </div>
      </AnimatedSection>

      {/* Bottom Section: CTA & Permanent Link (Navy) */}
      <AnimatedSection variant="slideUp" className="bg-[#001A33] py-8 px-4 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4">

          {/* Left: CTA */}
          <div className="lg:flex-[3] flex w-full min-w-0 flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 text-center sm:text-left">
            <img className="h-16 sm:h-20 object-contain animate-[float_3s_ease-in-out_infinite] flex-shrink-0" src="/images/cta-rocket.png" alt="Rocket CTA" />
            <div className="flex w-full min-w-0 flex-col items-center sm:items-start">
              <h3 className="max-w-full break-words text-white font-black text-base sm:text-lg lg:text-[22px] leading-tight mb-1">
                READY TO TAKE YOUR SCHOOL TO THE NEXT LEVEL?
              </h3>
              <a href={WHATSAPP_PRIMARY} target="_blank" rel="noopener noreferrer" className="max-w-full break-words text-[#FFCC00] font-bold tracking-normal sm:tracking-wide text-sm sm:text-base lg:text-[19px] leading-snug underline">
                Click the WhatsApp Link Now and Let&apos;s Talk!
              </a>
            </div>
          </div>

          {/* Vertical Divider */}
          <div className="hidden lg:block w-px h-16 bg-white/20"></div>

          {/* Right: Permanent Link */}
          <div className="lg:flex-[2] flex flex-col items-center lg:items-end justify-center w-full">
            <div className="flex items-end justify-between w-full lg:max-w-xs">
              <p className="text-white/60 font-normal text-xs lg:text-sm uppercase tracking-widest mb-1 text-center lg:text-right w-full">YOUR PERMANENT LINK</p>
            </div>

            <div className="flex items-center gap-3 w-full justify-center lg:justify-end mb-1">
              <div className="bg-[#003366] rounded-full p-2 border border-white/10 shadow-sm flex-shrink-0">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <div className="bg-[#FFCC00] rounded-lg px-6 py-2 shadow-inner border-b-4 border-yellow-600">
                <a href={`https://${PERMANENT_LINK}`} target="_blank" rel="noopener noreferrer" className="text-black font-bold tracking-wide text-xl lg:text-2xl">
                  {PERMANENT_LINK}
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end w-full">
              <p className="text-[#ffcc00] font-normal text-sm lg:text-[15px] text-center lg:text-right">
                Save this link. Share it anywhere. Anytime.
              </p>
            </div>
          </div>

        </div>
      </AnimatedSection>

    </footer>
  );
}
