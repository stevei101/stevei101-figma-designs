import { CheckCircle, XCircle } from 'lucide-react';

export function CompetitiveSlide() {
  const features = [
    { name: 'Execution Model', lornuai: 'Parallel Non-Linear', langchain: 'Sequential Linear', hyperscalers: 'Black Box' },
    { name: 'Agent Coordination', lornuai: 'Native Multi-Agent Graphs', langchain: 'Limited', hyperscalers: 'Limited' },
    { name: 'Task Delegation', lornuai: 'Cohesive + Automatic', langchain: 'Manual Orchestration', hyperscalers: 'Vendor-Locked' },
    { name: 'Performance', lornuai: '15-50ms (3-5x faster)', langchain: '100-500ms', hyperscalers: '200-400ms' },
    { name: 'Scalability', lornuai: '10,000+ agents/node', langchain: '10-100 agents/node', hyperscalers: '1,000+ agents/node' },
    { name: 'Deployment', lornuai: 'Multi-Cloud + On-Prem', langchain: 'Cloud-Only (DIY)', hyperscalers: 'Single Cloud Lock-in' },
    { name: 'Production Ready', lornuai: 'Day 1 Enterprise SLAs', langchain: 'Prototype Focus', hyperscalers: 'Enterprise (Expensive)' },
    { name: 'Cost', lornuai: '50-80% Savings', langchain: 'High (API Costs)', hyperscalers: 'Hyperscaler Markups' },
  ];

  return (
    <div className="w-full h-full flex flex-col px-16 py-8 bg-gradient-to-br from-[#0a0e17] to-[#1a1f35]">
      <div className="mb-5">
        <h1 className="text-5xl font-bold text-white mb-4">Competitive Landscape</h1>
        <p className="text-2xl text-[#00D9FF] font-bold">
          Why Lornuai Wins.
        </p>
      </div>

      <div className="mb-5 grid grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-gradient-to-br from-[#00D9FF]/20 to-[#00D9FF]/5 border border-[#00D9FF]/30">
          <h3 className="text-base font-bold text-white mb-1">3-5x Faster via Graph</h3>
          <p className="text-sm text-white/70">Parallel non-linear execution powered by oxidizedgraph</p>
        </div>
        <div className="p-4 rounded-xl bg-gradient-to-br from-[#8B5CF6]/20 to-[#8B5CF6]/5 border border-[#8B5CF6]/30">
          <h3 className="text-base font-bold text-white mb-1">Retrieval Augmented Agents</h3>
          <p className="text-sm text-white/70">Context-aware AI powered by oxidizedRAG infrastructure</p>
        </div>
        <div className="p-4 rounded-xl bg-gradient-to-br from-[#FF5722]/20 to-[#FF5722]/5 border border-[#FF5722]/30">
          <h3 className="text-base font-bold text-white mb-1">Rust Performance and Safety</h3>
          <p className="text-sm text-white/70">Memory-safe, blazing-fast core infrastructure in Rust</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/20">
              <th className="px-6 py-3 text-left text-base font-bold text-white/70">Feature</th>
              <th className="px-6 py-3 text-center">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-full bg-[#00D9FF] flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-base font-bold text-[#00D9FF]">Lornuai (Plan A)</span>
                </div>
              </th>
              <th className="px-6 py-3 text-center">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <XCircle className="w-5 h-5 text-white/50" />
                  </div>
                  <span className="text-base font-bold text-white/70">LangChain / Frameworks</span>
                </div>
              </th>
              <th className="px-6 py-3 text-center">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <XCircle className="w-5 h-5 text-white/50" />
                  </div>
                  <span className="text-base font-bold text-white/70">Hyperscalers (AWS/Google)</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {features.map((feature, index) => (
              <tr key={index} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                <td className="px-6 py-3 text-base font-bold text-white">{feature.name}</td>
                <td className="px-6 py-3 text-center">
                  <div className="inline-block px-3 py-1 rounded-lg bg-[#00D9FF]/20 border border-[#00D9FF]/30">
                    <span className="text-sm text-[#00D9FF] font-bold">{feature.lornuai}</span>
                  </div>
                </td>
                <td className="px-6 py-3 text-center text-sm text-white/60">{feature.langchain}</td>
                <td className="px-6 py-3 text-center text-sm text-white/60">{feature.hyperscalers}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}