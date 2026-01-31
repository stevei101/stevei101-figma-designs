import { AlertTriangle, Lock, TrendingUp } from 'lucide-react';

export function ProblemSlide() {
  const problems = [
    {
      icon: AlertTriangle,
      title: 'Infrastructure Chaos',
      description: 'Engineering teams are cobbling together brittle scripts, vector DBs, and API calls with no standardized runtime.',
    },
    {
      icon: Lock,
      title: 'Vendor Lock-In',
      description: 'Major cloud providers trap you in expensive, closed ecosystems (AWS Bedrock, Vertex AI) that limit control.',
    },
    {
      icon: TrendingUp,
      title: 'Operational Bloat',
      description: 'Without a dedicated "OS" for agents, OpEx skyrockets as teams manually manage state, recovery, and scaling.',
    },
  ];

  return (
    <div className="w-full h-full flex flex-col px-16 py-12 bg-gradient-to-br from-[#0a0e17] to-[#1a1f35]">
      <div className="mb-12">
        <h1 className="text-6xl font-bold text-white mb-6">The Problem</h1>
        <p className="text-3xl text-[#00D9FF] italic">
          "It Works on My Laptop" Doesn't Scale to Enterprise.
        </p>
      </div>

      <p className="text-2xl text-white/80 mb-12 max-w-4xl">
        While developers can easily prototype AI agents today, deploying them into production 
        is a nightmare of fragmentation and fragility.
      </p>

      <div className="grid grid-cols-1 gap-6 max-w-5xl">
        {problems.map((problem, index) => (
          <div
            key={index}
            className="flex gap-6 p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#00D9FF]/50 transition-all"
          >
            <div className="flex-shrink-0">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#00D9FF] to-[#8B5CF6] flex items-center justify-center">
                <problem.icon className="w-8 h-8 text-white" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-3">{problem.title}</h3>
              <p className="text-xl text-white/70">{problem.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
