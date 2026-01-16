import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Courses from './components/Courses';
import WhyChooseUs from './components/WhyChooseUs';
import Results from './components/Results';
import Faculty from './components/Faculty';
import Testimonials from './components/Testimonials';
import Infrastructure from './components/Infrastructure';
import Admission from './components/Admission';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Courses />
        <WhyChooseUs />
        <Results />
        <Faculty />
        <Testimonials />
        <Infrastructure />
        <Admission />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
