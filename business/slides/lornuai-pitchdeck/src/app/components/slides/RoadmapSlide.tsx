import { CheckCircle, Circle, Clock } from 'lucide-react';

export function RoadmapSlide() {
  const roadmapItems = [
    {
      period: 'Q3 2025',
      status: 'completed',
      title: 'Delivered',
      items: [
        'Launched Lornu ADK',
        'Released Plan A Infrastructure (Terraform/Kustomize modules)',
      ],
    },
    {
      period: 'Q1 2026',
      status: 'current',
      title: 'Current',
      items: [
        'Stevedores Community expansion',
        'SRE Agent beta release',
      ],
    },
    {
      period: 'Q3 2026',
      status: 'planned',
      title: 'Planned',
      items: [
        'Lornu Cloud launch',
        'Managed control plane for enterprises',
        'No Kubernetes management required',
      ],
    },
    {
      period: '2027',
      status: 'future',
      title: 'Future',
      items: [
        'The Agent Registry',
        'Marketplace for verified, secure agent capabilities',
      ],
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-8 h-8 text-[#00D9FF]" />;
      case 'current':
        return <Clock className="w-8 h-8 text-[#FF9800]" />;
      default:
        return <Circle className="w-8 h-8 text-white/30" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'from-[#00D9FF]/20 to-[#00D9FF]/5 border-[#00D9FF]/30';
      case 'current':
        return 'from-[#FF9800]/20 to-[#FF9800]/5 border-[#FF9800]/30';
      default:
        return 'from-white/5 to-white/5 border-white/10';
    }
  };

  return (
    <div className="w-full h-full flex flex-col px-16 py-12 bg-gradient-to-br from-[#0a0e17] to-[#1a1f35]">
      <div className="mb-12">
        <h1 className="text-6xl font-bold text-white mb-6">Product Roadmap</h1>
        <p className="text-3xl text-[#00D9FF] font-bold">
          Delivering "Plan A" to the World.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-8">
        {roadmapItems.map((item, index) => (
          <div
            key={index}
            className={`p-8 rounded-2xl bg-gradient-to-br backdrop-blur-sm border ${getStatusColor(
              item.status
            )}`}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-white/50 uppercase tracking-wider mb-1">
                  {item.period}
                </p>
                <h3 className="text-2xl font-bold text-white">{item.title}</h3>
              </div>
              {getStatusIcon(item.status)}
            </div>

            <ul className="space-y-3">
              {item.items.map((subItem, subIndex) => (
                <li key={subIndex} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/50 mt-2 flex-shrink-0" />
                  <span className="text-lg text-white/80">{subItem}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
