import { DollarSign, Target, Clock } from 'lucide-react';

export function MarketSlide() {
  return (
    <div className="w-full h-full flex flex-col px-16 py-12 bg-gradient-to-br from-[#0a0e17] to-[#1a1f35]">
      <div className="mb-10">
        <h1 className="text-6xl font-bold text-white mb-6">Market Opportunity</h1>
        <p className="text-3xl text-[#00D9FF] font-bold">
          The Shift to "Agentic Infrastructure."
        </p>
      </div>

      <p className="text-2xl text-white/80 mb-12 max-w-4xl">
        The market is moving from <span className="italic">generating text</span> to{' '}
        <span className="italic text-[#00D9FF]">executing work</span>.
      </p>

      <div className="grid grid-cols-3 gap-8 mb-12">
        <div className="p-8 rounded-2xl bg-gradient-to-br from-[#00D9FF]/20 to-[#8B5CF6]/20 backdrop-blur-sm border border-white/20">
          <DollarSign className="w-12 h-12 text-[#00D9FF] mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">TAM</h3>
          <p className="text-white/70 mb-4">
            The Enterprise AI Infrastructure market is projected to reach
          </p>
          <p className="text-4xl font-bold text-[#00D9FF]">$100B+</p>
          <p className="text-white/70 mt-2">by 2030</p>
        </div>

        <div className="p-8 rounded-2xl bg-gradient-to-br from-[#8B5CF6]/20 to-[#00D9FF]/20 backdrop-blur-sm border border-white/20">
          <Target className="w-12 h-12 text-[#8B5CF6] mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Target Customer</h3>
          <p className="text-white/70">
            Enterprise DevOps & Platform Engineering teams who need to run thousands of agents 
            securely, without reinventing the wheel.
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-gradient-to-br from-[#FF5722]/20 to-[#FF9800]/20 backdrop-blur-sm border border-white/20">
          <Clock className="w-12 h-12 text-[#FF5722] mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Why Now?</h3>
          <p className="text-white/70">
            Companies are realizing that "Chatbots" are not enough. They need reliable, 
            multi-step agents that can touch production data safely.
          </p>
        </div>
      </div>

      <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-[#00D9FF]/30">
        <h3 className="text-2xl font-bold text-white mb-4">Market Momentum</h3>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <p className="text-[#00D9FF] text-3xl font-bold mb-2">78%</p>
            <p className="text-white/70">of enterprises plan to deploy AI agents in 2026</p>
          </div>
          <div>
            <p className="text-[#00D9FF] text-3xl font-bold mb-2">5.2x</p>
            <p className="text-white/70">increase in agent deployments year-over-year</p>
          </div>
          <div>
            <p className="text-[#00D9FF] text-3xl font-bold mb-2">$12M</p>
            <p className="text-white/70">average cost of building in-house agent infrastructure</p>
          </div>
        </div>
      </div>
    </div>
  );
}
