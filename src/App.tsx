import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Impact from './components/Impact';
import Campaigns from './components/Campaigns';
import Donate from './components/Donate';
import Volunteer from './components/Volunteer';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Impact />
      <Campaigns />
      <Donate />
      <Volunteer />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
