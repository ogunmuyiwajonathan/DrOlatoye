import { FaWhatsapp, FaDownload } from 'react-icons/fa';
import { AnimatedSection, AnimatedStaggeredGrid, AnimatedItem } from './AnimatedSection';

const WHATSAPP_LINK = "https://wa.me/2348054104962";

const materials = [
  {
    id: "nursery",
    title: "MY FIRST BOOK SERIES",
    subtitle: "(NURSERY)",
    titleColor: "text-[#8e251a]",
    bgColor: "bg-[#fdf9cc]",
    badgeBg: "bg-[#fca5a5]",
    image: "/images/material-nursery-books.png",
    imageAlt: "My First Book Series Nursery",
    description: null,
    bullets: [
      ["Mathematics", "English"],
      ["Science", "Social Studies"],
      ["Health Education", "Handwriting"],
    ],
    downloadLink: "#",
    whatsappLink: WHATSAPP_LINK,
  },
  {
    id: "lesson-notes",
    title: "LESSON NOTES",
    subtitle: null,
    titleColor: "text-[#2b6134]",
    bgColor: "bg-[#edf5e8]",
    badgeBg: "bg-[#bbf7d0]",
    image: "/images/material-lesson-notes.png",
    imageAlt: "Lesson Notes",
    description: "Nursery, Primary,\nJSS & SSS",
    bullets: null,
    downloadLink: "#",
    whatsappLink: WHATSAPP_LINK,
  },
  {
    id: "schemes",
    title: "SCHEMES OF WORK",
    subtitle: null,
    titleColor: "text-[#8a1b20]",
    bgColor: "bg-[#fdf1e1]",
    badgeBg: "bg-[#bbf7d0]",
    image: "/images/material-schemes-of-work.png",
    imageAlt: "Schemes of Work",
    description: "Government Approved\nAll Classes",
    bullets: null,
    downloadLink: "#",
    whatsappLink: WHATSAPP_LINK,
  },
  {
    id: "exam",
    title: "EXAMINATION QUESTIONS",
    subtitle: null,
    titleColor: "text-[#2563eb]",
    bgColor: "bg-[#eff6ff]",
    badgeBg: "bg-[#bfdbfe]",
    image: "/images/material-exam-sheets.png",
    imageAlt: "Examination Questions",
    description: "Nursery, Primary,\nJSS & SSS",
    bullets: null,
    downloadLink: "#",
    whatsappLink: WHATSAPP_LINK,
  },
  {
    id: "teachers",
    title: "TEACHERS' & SCHOOL RESOURCES",
    subtitle: null,
    titleColor: "text-[#89395f]",
    bgColor: "bg-[#fffbeb]",
    badgeBg: "bg-[#fde68a]",
    image: "/images/material-record-book.png",
    imageAlt: "Teachers & School Resources",
    description: null,
    bullets: [
      ["Record Books", "Report Sheets"],
      ["Assessment Formats"],
      ["Teaching Aids & More"],
    ],
    downloadLink: "#",
    whatsappLink: WHATSAPP_LINK,
  },
];

export default function EducationalMaterials() {
  return (
    <AnimatedSection className="w-full bg-white py-10 px-4 lg:px-8 font-sans">
      <div className="max-w-350 mx-auto">

        {/* Section Header */}
        <div className="flex justify-center mb-8">
          <div className="bg-[#8f034e] text-white font-black text-sm sm:text-xl lg:text-2xl px-6 sm:px-10 py-3 rounded-lg shadow-lg tracking-wide uppercase whitespace-nowrap w-fit mx-auto">
            Educational Materials
          </div>
        </div>

        {/* Cards Grid */}
        <AnimatedStaggeredGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {materials.map((item) => (
            <AnimatedItem
              key={item.id}
              className={`
                flex flex-col rounded-2xl border-2 border-gray-50 ${item.bgColor}
                overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300
              `}
            >
              {/* Card Title */}
              <div className="px-4 pt-4 pb-2 text-center">
                <h3 className={`font-black text-[0.85rem] lg:text-[0.9rem] uppercase leading-tight ${item.titleColor}`}>
                  {item.title}
                  {item.subtitle && (
                    <span className="block text-sm">{item.subtitle}</span>
                  )}
                </h3>
              </div>

              {/* Image */}
              <div className="flex items-center justify-center px-4 py-3 flex-1 min-h-[140px]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="max-h-[140px] w-auto object-contain drop-shadow-md hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Description or Bullets */}
              <div className="px-4 pb-3 text-center">
                {item.description && (
                  <p className="text-gray-600 font-normal text-sm leading-relaxed whitespace-pre-line">
                    {item.description}
                  </p>
                )}
                {item.bullets && (
                  <ul className="text-gray-600 text-xs font-normal text-left space-y-0.5 mt-1">
                    {item.bullets.map((row, rowIdx) => (
                      <li key={rowIdx} className="flex gap-3">
                        {row.map((col, colIdx) => (
                          <span key={colIdx} className="flex-1">
                            <span className="text-gray-400 mr-1">•</span>{col}
                          </span>
                        ))}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Buttons */}
              <div className="px-3 pb-4 flex flex-col gap-2 mt-auto">
                <a
                  href={item.downloadLink}
                  className="flex items-center justify-center gap-2 bg-orange-400 hover:bg-[#e67e00]  text-white font-bold text-xs py-2.5 rounded-lg transition-colors duration-200 shadow-sm uppercase tracking-wide"
                >
                  <FaDownload className="w-3 h-3" />
                  Download Sample
                </a>
                <a
                  href={item.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#008000] hover:bg-green-700 text-white font-bold text-xs py-2.5 rounded-lg transition-colors duration-200 shadow-sm uppercase tracking-wide"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  Order on WhatsApp
                </a>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedStaggeredGrid>

      </div>
    </AnimatedSection>
  );
}
