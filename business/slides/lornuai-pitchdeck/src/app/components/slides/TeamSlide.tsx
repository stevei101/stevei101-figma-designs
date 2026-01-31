import { User, Code, Lightbulb, ArrowRight } from 'lucide-react';

export function TeamSlide() {
  const team = [
    {
      icon: User,
      name: 'Steven Irvin',
      roles: ['CEO', 'Founder'],
      background: 'Ex-Apple/Google Engineering the production-grade substrate for autonomous AI agent fleets. Core maintainer of lornu.ai, dockworker.ai enterprise AI packaging evolution, and stevedores.org AI open source community ecosystem including oxidizedgraph, and oxidizedRAG in rust.',
      color: 'from-[#00D9FF] to-[#0088CC]',
      isCurrent: true,
    },
    {
      icon: Code,
      name: '[Future CFO]',
      role: 'CFO',
      background: 'Finance and Investments',
      color: 'from-[#8B5CF6] to-[#6B3FD6]',
      isCurrent: false,
    },
    {
      icon: Lightbulb,
      name: '[Future Head of Product]',
      role: 'Head of Product',
      background: 'Marketing Sales',
      color: 'from-[#FF5722] to-[#E64A19]',
      isCurrent: false,
    },
  ];

  return (
    <div className="w-full h-full flex flex-col px-16 py-12 bg-gradient-to-br from-[#0a0e17] to-[#1a1f35]">
      <div className="mb-16">
        <h1 className="text-6xl font-bold text-white mb-6">The Team</h1>
        <p className="text-3xl text-[#00D9FF] font-bold">
          Architects of the AI Era.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-8 mb-8">
        {team.map((member, index) => (
          <div
            key={index}
            className={`p-8 rounded-2xl bg-white/5 backdrop-blur-sm transition-all ${
              member.isCurrent
                ? 'border-2 border-[#00D9FF] shadow-lg shadow-[#00D9FF]/20'
                : 'border-2 border-dashed border-white/30 opacity-70'
            }`}
          >
            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center mb-6`}>
              <member.icon className="w-10 h-10 text-white" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
            
            {member.isCurrent && member.roles ? (
              <div className="flex flex-wrap gap-2 mb-4">
                {member.roles.map((role, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-full bg-[#00D9FF]/20 border border-[#00D9FF]/40 text-[#00D9FF] text-sm font-semibold">
                    {role}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xl text-[#00D9FF] mb-4">{member.role}</p>
            )}
            
            <p className="text-lg text-white/70 leading-relaxed">{member.background}</p>
            
            {!member.isCurrent && (
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-sm text-white/50 italic">Position to be filled post-funding</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="pt-6">
        <div className="p-8 rounded-2xl bg-gradient-to-r from-[#00D9FF]/10 to-[#8B5CF6]/10 border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-4">Advisors & Investors</h3>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <p className="text-white/50 text-sm mb-1">Infrastructure Experts</p>
              <p className="text-white/80">Ex-Google, AWS, Microsoft leadership</p>
            </div>
            <div>
              <p className="text-white/50 text-sm mb-1">Open Source Veterans</p>
              <p className="text-white/80">Linux Foundation, CNCF contributors</p>
            </div>
            <div>
              <p className="text-white/50 text-sm mb-1">AI/ML Researchers</p>
              <p className="text-white/80">Stanford, MIT, OpenAI alumni</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}