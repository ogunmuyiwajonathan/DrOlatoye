import Footer from "./components/Footer";
import EducationalMaterials from "./components/EducationalMaterials";
import WhatIDoForSchools from "./components/WhatIDoForSchools";
import About from "./components/About";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <div className="min-h-screen bg-[#f8faf6] flex flex-col">

      {/* Fixed Navbar */}
      <Navbar />

      {/* Main content — padded below fixed navbar (70px) */}
      <div className="flex-1 pt-16 lg:pt-[70px]">

        {/* About Section — id and scroll-mt are inside the component itself */}
        <Hero />

        <About />

        {/* What I Do For Schools Section */}
        <div id="services" className="scroll-mt-20 lg:scroll-mt-[70px]">
          <WhatIDoForSchools />
        </div>

        {/* Educational Materials Section */}
        <section id="materials" className="scroll-mt-20 lg:scroll-mt-[70px]">
          <EducationalMaterials />
        </section>

      </div>

      {/* Footer — contains testimonials, contact, CTA */}
      <section id="testimonials" className="scroll-mt-20 lg:scroll-mt-[70px]">
        <Footer />
      </section>

    </div>
  );
}

export default App;

