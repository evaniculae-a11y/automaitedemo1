import AbstractVisual from './AbstractVisual';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0f] to-black"></div>

      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-radial from-purple-900/20 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="space-y-8 lg:order-1">
            <div className="space-y-4">
              <p className="text-xs tracking-[0.3em] text-gray-400 uppercase font-medium">
                AI Automation Agency
              </p>
              <h1 className="text-6xl md:text-7xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
                Automate Your Business.<br />Scale Without Hiring.
              </h1>
            </div>

            <p className="text-lg text-gray-300 leading-relaxed max-w-lg">
              We build AI-powered systems that handle customer support, appointments, CRM workflows, dashboards, and websites — so your business runs on autopilot.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group relative px-8 py-4 rounded-full border-2 border-purple-500/50 text-white font-medium transition-all duration-300 hover:border-purple-400 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                <span className="relative z-10">Book a Free Strategy Call</span>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-purple-400 hover:text-purple-300 transition-colors font-medium underline underline-offset-4"
              >
                See What We Automate
              </button>
            </div>
          </div>

          <div className="relative h-[600px] lg:h-[700px] w-full lg:order-2 flex items-center justify-center">
            <div className="absolute inset-0 w-full h-full">
              <AbstractVisual />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
    </section>
  );
}
