import { Workflow, Bot, Database, Puzzle } from 'lucide-react';

export default function WhatWeDo() {
  const services = [
    {
      icon: Workflow,
      title: 'AI Workflow Automation',
      description: 'Streamline complex processes with intelligent automation systems',
    },
    {
      icon: Bot,
      title: 'Custom AI Agents',
      description: 'Deploy specialized agents for ops, sales, and customer support',
    },
    {
      icon: Database,
      title: 'CRM & Ops Automation',
      description: 'Automate data entry, lead routing, and operational workflows',
    },
    {
      icon: Puzzle,
      title: 'Internal Tools & Integrations',
      description: 'Connect your stack: Slack, Notion, HubSpot, Airtable, and APIs',
    },
  ];

  return (
    <section id="services" className="relative py-32 bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0f] to-black"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm transition-all duration-300 hover:border-purple-500/30 hover:bg-white/[0.04]"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-shadow duration-300">
                    <Icon className="w-6 h-6 text-purple-400" strokeWidth={1.5} />
                  </div>

                  <h3 className="text-xl font-bold text-white">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
