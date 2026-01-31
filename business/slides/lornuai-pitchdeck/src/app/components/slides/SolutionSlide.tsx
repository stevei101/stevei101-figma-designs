import { Code2, Shield, Zap } from 'lucide-react';
import platformImage from 'figma:asset/1cb34e7763ef3bd62e27ce1619949cece771d252.png';

export function SolutionSlide() {
  const features = [
    {
      icon: Code2,
      title: 'Standardized Development',
      description: 'Lornu ADK (Agent Development Kit) and A2A (Agent-to-Agent) Protocol ensure all agents speak the same language.',
    },
    {
      icon: Shield,
      title: 'Resilient Runtime',
      description: 'Our Cognitive Node architecture (Plan A) deploys self-healing agent clusters on AWS EKS or GCP, managed entirely via Terraform & GitOps.',
    },
    {
      icon: Zap,
      title: 'Autonomous Ops',
      description: 'Includes specialized "SRE Agents" that monitor cluster health, triage incidents, and fix 502 errors automatically—reducing MTTR by hours.',
    },
  ];

  return (
    <div className="w-full h-full flex flex-col px-16 py-12 bg-gradient-to-br from-[#0a0e17] to-[#1a1f35]">
      <div className="mb-10">
        <h1 className="text-6xl font-bold text-white mb-6">The Solution</h1>
        <p className="text-3xl text-[#00D9FF] font-bold mb-4">
          Lornuai: The Open Source AI Agent Platform.
        </p>
        <p className="text-xl text-white/80">
          We provide the missing <span className="text-[#00D9FF]">"Plan A"</span> for enterprise AI—a hardened, 
          infrastructure-agnostic foundation for autonomous software.
        </p>
      </div>

      <div className="flex gap-12 flex-1">
        <div className="flex-1 space-y-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex gap-4 p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00D9FF] to-[#8B5CF6] flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-base text-white/70">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex-1 flex items-start justify-center">
          <img 
            src={platformImage} 
            alt="Lornu Platform" 
            className="w-full max-w-2xl rounded-2xl shadow-2xl border border-white/10"
          />
        </div>
      </div>
    </div>
  );
}