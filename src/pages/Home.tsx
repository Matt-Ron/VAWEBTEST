import Hero from '../components/sections/Hero';
import Features from '../components/sections/Features';
import AboutSection from '../components/sections/AboutSection';
import ContactSection from '../components/sections/ContactSection'; // Import it here

const Home = () => {
  return (
    <div id="home">
      {/* 1. Hero Section */}
      <section id="hero">
        <Hero />
      </section>

      {/* 2. Features Section */}
      <section id="features">
        <Features />
      </section>

      {/* 3. About Section */}
      <section id="about">
        <AboutSection />
      </section>

      {/* 4. Courses Section (Still Placeholder) */}
      <section id="courses" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Our Courses</h2>
          <p className="mt-4 text-gray-500">Course content coming soon...</p>
        </div>
      </section>

      {/* 5. Contact Section - NOW REAL */}
      <section id="contact">
        <ContactSection />
      </section>
    </div>
  );
};

export default Home;