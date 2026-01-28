import Header from './components/Header';
import Hero from './components/Hero';
import WhatWeDo from './components/WhatWeDo';
import UseCases from './components/UseCases';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white antialiased">
      <Header />
      <Hero />
      <WhatWeDo />
      <UseCases />
      <CTASection />
      <Footer />
    </div>
  );
}

export default App;
