import { useState, useEffect } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="text-2xl font-bold tracking-tight text-white">
          AUTOMAITE
        </div>
        <nav className="flex items-center gap-8">
          <button
            onClick={() => scrollToSection('services')}
            className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection('use-cases')}
            className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
          >
            Use Cases
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
          >
            Contact
          </button>
          <button className="text-gray-400 hover:text-white transition-colors text-sm font-medium">
            Login
          </button>
        </nav>
      </div>
    </header>
  );
}
