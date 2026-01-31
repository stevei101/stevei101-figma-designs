import { Users, Boxes, Shield } from 'lucide-react';
import stevedoresImage from 'figma:asset/d3f9226a9eaf7b2cf2d5754a48a374172516dcc3.png';

export function CommunitySlide() {
  const advantages = [
    {
      icon: Users,
      title: 'The Stevedores Community',
      description: 'A growing collective of open-source maintainers and engineers (hosted at stevedores.org) who build the essential "cargo handling" tools for AI.',
    },
    {
      icon: Boxes,
      title: 'Ecosystem Growth',
      description: 'From OxidizedGraph (high-performance Rust-based agent workflows) to core infrastructure modules, the community drives innovation while Lornuai Inc. provides the enterprise hardened platform.',
    },
    {
      icon: Shield,
      title: 'Defensibility',
      description: 'A vibrant, contributor-led ecosystem creates a moat that proprietary competitors cannot match.',
    },
  ];

  return (
    <div className="w-full h-full flex flex-col px-16 py-12 bg-gradient-to-br from-[#0a0e17] to-[#1a1f35]">
      <div className="mb-10">
        <h1 className="text-6xl font-bold text-white mb-6">The Community Advantage</h1>
        <p className="text-3xl text-[#00D9FF] font-bold">
          Powered by the Stevedores.
        </p>
      </div>

      <p className="text-2xl text-white/80 mb-10 max-w-4xl">
        We aren't just building a tool; we are building the workforce that loads 
        the ships of the AI economy.
      </p>

      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-6">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#FF5722] to-[#FF9800] flex items-center justify-center">
                    <advantage.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{advantage.title}</h3>
                  <p className="text-base text-white/70">{advantage.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center">
          <img 
            src={stevedoresImage} 
            alt="Stevedores Platform" 
            className="w-full rounded-2xl shadow-2xl border border-white/10"
          />
        </div>
      </div>
    </div>
  );
}
