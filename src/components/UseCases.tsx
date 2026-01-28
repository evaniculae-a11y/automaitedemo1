import { CheckCircle2 } from 'lucide-react';

export default function UseCases() {
  const outcomes = [
    'Replace repetitive admin tasks',
    'Automate lead qualification & follow-ups',
    'Build AI agents for ops, sales, and support',
    'Connect tools like Slack, Notion, HubSpot, Airtable, APIs',
  ];

  return (
    <section id="use-cases" className="relative py-32 bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-black to-[#0a0a0f]"></div>

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16">
          Automation That<br />Actually Works
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {outcomes.map((outcome, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-sm text-left transition-all duration-300 hover:border-purple-500/30 hover:bg-white/[0.04]"
            >
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-600/5 via-transparent to-pink-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-5 h-5 text-purple-400" strokeWidth={2} />
                </div>
                <p className="text-gray-200 leading-relaxed">
                  {outcome}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
