import { Shield, Unlock, Zap } from 'lucide-react';
import logo from 'figma:asset/0b7e7b5378cfecaae122968cd46a509e036fdcba.png';

export function SummarySlide() {
  const pillars = [
    {
      icon: Shield,
      title: 'Reliable',
      subtitle: '(Plan A)',
      description: 'Self-healing infrastructure that scales with your needs',
      color: 'from-[#00D9FF] to-[#0088CC]',
    },
    {
      icon: Unlock,
      title: 'Open',
      subtitle: '(Stevedores)',
      description: 'Community-driven innovation without vendor lock-in',
      color: 'from-[#FF5722] to-[#E64A19]',
    },
    {
      icon: Zap,
      title: 'Accelerated',
      subtitle: '(NVIDIA)',
      description: 'Fastest agent inference powered by cutting-edge hardware',
      color: 'from-[#76B900] to-[#5A8F00]',
    },
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-16 py-12 bg-gradient-to-br from-[#0a0e17] via-[#0f1829] to-[#1a1f35]">
      <img src={logo} alt="Lornuai Inc" className="w-48 h-48 mb-8" />
      
      <h1 className="text-6xl font-bold text-white mb-4">Lornuai Inc.</h1>
      
      <p className="text-3xl text-white/80 mb-16 text-center max-w-3xl">
        <span className="text-[#00D9FF] font-bold">Beyond Chains: Graph Intelligence.</span> The Architecture of Speed. Agent Density 10,000+ per node.
      </p>

      <div className="grid grid-cols-3 gap-8 mb-16 w-full max-w-5xl">
        {pillars.map((pillar, index) => (
          <div
            key={index}
            className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/30 transition-all text-center"
          >
            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${pillar.color} flex items-center justify-center mx-auto mb-6`}>
              <pillar.icon className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">{pillar.title}</h3>
            <p className="text-xl text-white/50 mb-4">{pillar.subtitle}</p>
            <p className="text-base text-white/70">{pillar.description}</p>
          </div>
        ))}
      </div>

      <div className="p-8 rounded-2xl bg-gradient-to-r from-[#00D9FF]/20 to-[#8B5CF6]/20 backdrop-blur-sm border border-[#00D9FF]/30 max-w-3xl w-full">
        <h2 className="text-4xl font-bold text-white mb-6 text-center">Join us.</h2>
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          <a 
            href="https://lornu.ai" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg bg-[#00D9FF] text-white font-bold hover:bg-[#00B8D4] transition-colors"
          >
            lornu.ai
          </a>
          <a 
            href="https://dockworker.ai" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg bg-white/10 border border-white/20 text-white font-bold hover:bg-white/20 transition-colors"
          >
            dockworker.ai
          </a>
          <a 
            href="https://stevedores.org" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg bg-white/10 border border-white/20 text-white font-bold hover:bg-white/20 transition-colors"
          >
            stevedores.org
          </a>
          <a 
            href="https://docs.stevedores.org" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg bg-white/10 border border-white/20 text-white font-bold hover:bg-white/20 transition-colors"
          >
            OxidizedGraph Docs
          </a>
        </div>
      </div>
    </div>
  );
}