import { Unlock, Building2 } from 'lucide-react';

export function BusinessModelSlide() {
  return (
    <div className="w-full h-full flex flex-col px-16 py-12 bg-gradient-to-br from-[#0a0e17] to-[#1a1f35]">
      <div className="mb-12">
        <h1 className="text-6xl font-bold text-white mb-6">Business Model</h1>
        <p className="text-3xl text-[#00D9FF] font-bold">
          Open Core, Enterprise Scale.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-8">
        {/* Community Edition */}
        <div className="p-8 rounded-2xl bg-gradient-to-br from-[#00D9FF]/20 to-[#00D9FF]/5 backdrop-blur-sm border border-[#00D9FF]/30">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-[#00D9FF] flex items-center justify-center">
              <Unlock className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">Community Edition</h3>
              <p className="text-white/60">(Open Source)</p>
            </div>
          </div>

          <ul className="space-y-4 mb-6">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#00D9FF]/20 flex items-center justify-center flex-shrink-0 mt-1">
                <div className="w-2 h-2 rounded-full bg-[#00D9FF]" />
              </div>
              <span className="text-lg text-white/80">
                Free access to ADK, A2A Protocol, and basic Plan A Terraform modules
              </span>
            </li>
          </ul>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-sm text-white/50 uppercase tracking-wider mb-1">Driver</p>
            <p className="text-white/80">Massive developer adoption and standard-setting.</p>
          </div>
        </div>

        {/* Enterprise Edition */}
        <div className="p-8 rounded-2xl bg-gradient-to-br from-[#8B5CF6]/20 to-[#8B5CF6]/5 backdrop-blur-sm border border-[#8B5CF6]/30">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-[#8B5CF6] flex items-center justify-center">
              <Building2 className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">Enterprise Edition</h3>
              <p className="text-white/60">(Commercial)</p>
            </div>
          </div>

          <ul className="space-y-4 mb-6">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#8B5CF6]/20 flex items-center justify-center flex-shrink-0 mt-1">
                <div className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
              </div>
              <div>
                <p className="font-bold text-white mb-1">Advanced Control Plane</p>
                <p className="text-white/70">Multi-cluster management UI, RBAC, and Audit Logs</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#8B5CF6]/20 flex items-center justify-center flex-shrink-0 mt-1">
                <div className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
              </div>
              <div>
                <p className="font-bold text-white mb-1">Managed Services</p>
                <p className="text-white/70">SLAs, dedicated support, and "white-glove" migration to Plan A</p>
              </div>
            </li>
          </ul>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-sm text-white/50 uppercase tracking-wider mb-1">Revenue Goal</p>
            <p className="text-3xl font-bold text-[#8B5CF6] mb-1">$2M ARR</p>
            <p className="text-white/70">within 18 months of Cloud launch</p>
          </div>
        </div>
      </div>

      <div className="mt-8 p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
        <h3 className="text-xl font-bold text-white mb-4">Revenue Streams</h3>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <p className="text-white/50 text-sm mb-1">Enterprise Licenses</p>
            <p className="text-2xl font-bold text-white">60%</p>
          </div>
          <div>
            <p className="text-white/50 text-sm mb-1">Managed Services</p>
            <p className="text-2xl font-bold text-white">30%</p>
          </div>
          <div>
            <p className="text-white/50 text-sm mb-1">Professional Services</p>
            <p className="text-2xl font-bold text-white">10%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
