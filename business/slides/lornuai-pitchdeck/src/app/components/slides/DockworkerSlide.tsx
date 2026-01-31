import { Package, GitBranch, Zap } from 'lucide-react';
import dockworkerPackaging from 'figma:asset/49404313c4e5454d466f2c2d7676006962dcfffb.png';
import dockworkerFleet from 'figma:asset/5ba2c5e64eb0a94c94c02b5188550f079bb14fb7.png';

export function DockworkerSlide() {
  const features = [
    {
      icon: Package,
      title: 'AI Component Packaging',
      description: 'Transform local scripts into production-ready OCI containers. Package AI components with UV (Python), Bun (JS/TS), or Cargo (Rust).',
    },
    {
      icon: GitBranch,
      title: 'Fleet Management',
      description: 'Monitor and manage your containerized AI workforce across clusters. Deploy to Knative, Cloud Run, or custom K8s environments.',
    },
    {
      icon: Zap,
      title: 'Freemium Bridge',
      description: 'The commercial gateway between stevedores.org (open source) and lornu.ai (enterprise platform). Start free, scale as you grow.',
    },
  ];

  return (
    <div className="w-full h-full flex px-16 py-12 bg-gradient-to-br from-[#0a0e17] to-[#1a1f35]">
      <div className="flex-1 flex flex-col">
        <div>
          <h1 className="text-6xl font-bold text-white mb-6">dockworker.ai</h1>
          <p className="text-3xl text-[#00D9FF] font-bold mb-4">
            The AI Packaging Platform.
          </p>
          <div className="max-w-2xl mb-8">
            <p className="text-2xl text-white/80">
              Bridge between open source innovation and enterprise deployment. 
              Package, deploy, and manage your AI agents with production-grade tooling.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#4169E1] to-[#00D9FF] flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-base text-white/70">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 ml-8 flex flex-col">
        <img 
          src={dockworkerFleet} 
          alt="Dockworker Fleet Management" 
          className="w-full rounded-2xl shadow-2xl border border-white/10"
        />
        <img 
          src={dockworkerPackaging} 
          alt="Dockworker Packaging Interface" 
          className="w-full rounded-2xl shadow-2xl border border-white/10 -mt-24"
        />
      </div>
    </div>
  );
}