import { motion } from 'framer-motion';
import { AnimatedSection } from './AnimatedSection';
import { slideFromLeft, slideFromRight } from './variants';

export default function About() {
  return (
    <AnimatedSection variant="fadeIn" id="about" className="bg-[#eef3f9] py-12 lg:py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading Badge */}
        <div className="flex justify-center mb-4 lg:mb-6">
          <span className="inline-block bg-[#052653] text-white text-sm sm:text-base font-extrabold uppercase tracking-wider px-8 py-2.5 rounded-md shadow-sm">
            ABOUT DR. OLATOYE TAIWO
          </span>
        </div>

        {/* Profile & Biography Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-0">

          {/* Left: Profile Image — slides in from left */}
          <motion.div variants={slideFromLeft} className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[360px] bg-white rounded-3xl p-3 shadow-md border border-gray-100 flex items-center justify-center overflow-hidden">
              <img
                src="/images/about.png"
                alt="Dr. Olatoye Taiwo"
                className="rounded-2xl w-full h-auto object-cover aspect-[3/4] mx-auto"
              />
            </div>
          </motion.div>

          {/* Right: Content & Mission — slides in from right */}
          <motion.div variants={slideFromRight} className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-4 font-normal">
              I am an Educational Consultant with over 30 years of experience helping private
              schools across Nigeria achieve excellence. I have authored over 40 educational
              books and developed numerous teaching and learning resources for Nursery,
              Primary, JSS and SSS.
            </p>

            {/* Mission Box */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100">
              <p className="text-gray-400 font-medium text-xs sm:text-sm mb-2 uppercase tracking-wide">
                My mission is simple:
              </p>
              <blockquote className="text-gray-900 font-bold text-lg sm:text-xl leading-snug">
                &ldquo;To help every school become outstanding, financially sustainable and highly respected.&rdquo;
              </blockquote>
            </div>
          </motion.div>

        </div>

      </div>
    </AnimatedSection>
  );
}
