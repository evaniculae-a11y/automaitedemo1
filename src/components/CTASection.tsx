export default function CTASection() {
  return (
    <section id="contact" className="relative py-32 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0f] to-black"></div>

      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
      </div>

      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-radial from-purple-600/20 via-pink-600/10 to-transparent blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
          Ready to remove friction<br />from your business?
        </h2>

        <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
          Book a strategy call and discover how AI automation can transform your operations.
        </p>

        <button className="group relative px-10 py-5 rounded-full border-2 border-purple-500/50 text-white text-lg font-medium transition-all duration-300 hover:border-purple-400 hover:shadow-[0_0_40px_rgba(168,85,247,0.5)]">
          <span className="relative z-10">Schedule a Call</span>
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </div>
    </section>
  );
}
