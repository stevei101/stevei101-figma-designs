import { DollarSign, Code, Users, Cpu } from 'lucide-react';

export function AskSlide() {
  const fundingBreakdown = [
    {
      icon: Code,
      percentage: '60%',
      category: 'Engineering',
      description: 'Accelerating "Plan A" maturity and Lornu Cloud development.',
      color: 'from-[#00D9FF] to-[#0088CC]',
    },
    {
      icon: Users,
      percentage: '25%',
      category: 'Community (Stevedores)',
      description: 'Developer relations, hackathons, and grants to drive adoption.',
      color: 'from-[#8B5CF6] to-[#6B3FD6]',
    },
    {
      icon: Cpu,
      percentage: '15%',
      category: 'Compute',
      description: 'NVIDIA H100 clusters for training our specialized orchestration models.',
      color: 'from-[#76B900] to-[#5A8F00]',
    },
  ];

  return (
    <div className="w-full h-full flex flex-col px-16 py-12 bg-gradient-to-br from-[#0a0e17] to-[#1a1f35]">
      <div className="mb-12">
        <h1 className="text-6xl font-bold text-white mb-6">The Ask</h1>
        <p className="text-3xl text-[#00D9FF] font-bold">
          Fueling the Revolution.
        </p>
      </div>

      <div className="mb-12 p-10 rounded-3xl bg-gradient-to-br from-[#00D9FF]/20 to-[#8B5CF6]/20 backdrop-blur-sm border border-[#00D9FF]/30">
        <div className="flex items-center gap-6 mb-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00D9FF] to-[#8B5CF6] flex items-center justify-center">
            <DollarSign className="w-8 h-8 text-white" />
          </div>
          <div>
            <p className="text-xl text-white/70 mb-1">Raising</p>
            <h2 className="text-5xl font-bold text-white">$3M Seed Round</h2>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-bold text-white mb-6">Use of Funds</h3>
        <div className="space-y-6">
          {fundingBreakdown.map((item, index) => (
            <div
              key={index}
              className="flex gap-6 p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all"
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}>
                <item.icon className="w-8 h-8 text-white" />
              </div>

              <div className="flex-1">
                <div className="flex items-baseline gap-4 mb-2">
                  <h4 className="text-3xl font-bold text-white">{item.percentage}</h4>
                  <p className="text-xl font-bold text-white">{item.category}</p>
                </div>
                <p className="text-lg text-white/70">{item.description}</p>
              </div>

              <div className="flex items-center">
                <div className="w-32 h-2 rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                    style={{ width: item.percentage }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-8 grid grid-cols-3 gap-6">
        <div className="p-6 rounded-xl bg-white/5 border border-white/10">
          <p className="text-white/50 text-sm mb-1">Projected Runway</p>
          <p className="text-3xl font-bold text-white">18-24 months</p>
        </div>
        <div className="p-6 rounded-xl bg-white/5 border border-white/10">
          <p className="text-white/50 text-sm mb-1">Target ARR at Next Raise</p>
          <p className="text-3xl font-bold text-white">$2M+</p>
        </div>
        <div className="p-6 rounded-xl bg-white/5 border border-white/10">
          <p className="text-white/50 text-sm mb-1">Expected Team Size</p>
          <p className="text-3xl font-bold text-white">12-15 people</p>
        </div>
      </div>
    </div>
  );
}
