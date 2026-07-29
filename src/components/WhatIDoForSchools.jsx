import { AnimatedSection, AnimatedStaggeredGrid, AnimatedItem } from './AnimatedSection';

const cards = [
  {
    image: "/Hero/W1.png",
    color: "#3f9e10",
    heading: "School Growth & Development Programmes",
    line1: "More Enrolment",
    line2: "More Profit",
  },
  {
    image: "/Hero/W2.png",
    color: "#2050a4",
    heading: "Clinical Diagnosis of Schools",
    line1: "Identify Problems",
    line2: "Get Solutions",
  },
  {
    image: "/Hero/W3.png",
    color: "#84287F",
    heading: "Teachers' Training & Development",
    line1: "Better Teachers",
    line2: "Better Results",
  },
  {
    image: "/Hero/W4.png",
    color: "#f95c0d",
    heading: "School Consultancy Services",
    line1: "Build \u2022 Improve",
    line2: "Sustain",
  },
];

export default function WhatIDoForSchools() {
  return (
    <AnimatedSection className="bg-white py-16 lg:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading Badge */}
        <div className="flex justify-center mb-12">
          <span className="inline-block bg-[#2E7D32] text-white text-xs sm:text-sm md:text-base font-bold uppercase tracking-wider px-5 sm:px-6 py-3 rounded-lg whitespace-nowrap w-fit">
            What I Do For Schools
          </span>
        </div>

        {/* Cards Grid */}
        <AnimatedStaggeredGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => {
            return (
              <AnimatedItem
                key={card.heading}
                className="bg-white border border-gray-200 shadow-sm rounded-xl p-6 text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
              >
                {/* Image */}
                <div className="mx-auto w-[100px] h-[100px] rounded-full mb-4 flex items-center justify-center" style={{ backgroundColor: card.color }}>
                  <img src={card.image} alt={card.heading} className="w-16 h-16 object-contain" />
                </div>

                {/* Heading */}
                <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug">
                  {card.heading}
                </h3>

                {/* Colored Underline */}
                <div
                  className="w-12 h-1 rounded-full mx-auto mb-3"
                  style={{ backgroundColor: card.color }}
                />

                {/* Subtext */}
                <p className="text-sm font-medium text-gray-600">{card.line1}</p>
                <p className="text-sm font-medium text-gray-600">{card.line2}</p>
              </AnimatedItem>
            );
          })}
        </AnimatedStaggeredGrid>
      </div>
    </AnimatedSection>
  );
}
