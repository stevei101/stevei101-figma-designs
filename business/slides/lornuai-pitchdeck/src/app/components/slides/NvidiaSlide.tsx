import { Cpu, Zap, Rocket } from 'lucide-react';

export function NvidiaSlide() {
  return (
    <div className="w-full h-full flex flex-col px-16 py-12 bg-gradient-to-br from-[#0a0e17] to-[#1a1f35]">
      <div className="mb-10">
        <h1 className="text-6xl font-bold text-white mb-6">NVIDIA Technology Strategy</h1>
        <p className="text-3xl text-[#76B900] font-bold">
          Accelerating the Agent Lifecycle.
        </p>
      </div>

      <p className="text-2xl text-white/80 mb-12 max-w-4xl">
        Lornuai is positioned to leverage the full NVIDIA stack to deliver the fastest 
        agent inference in the market.
      </p>

      <div className="grid grid-cols-2 gap-8">
        <div className="p-8 rounded-2xl bg-gradient-to-br from-[#76B900]/20 to-[#76B900]/5 backdrop-blur-sm border border-[#76B900]/30">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-[#76B900] flex items-center justify-center">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Current (Inference Optimization)</h3>
          </div>
          <p className="text-xl text-white/80 mb-4">
            We use <span className="text-[#76B900] font-bold">NVIDIA NIM (Inference Microservices)</span> to 
            containerize and accelerate our open-source models (Llama 3, Mistral).
          </p>
          <div className="p-4 rounded-lg bg-white/5 border border-white/10">
            <p className="text-[#76B900] text-3xl font-bold mb-1">40%</p>
            <p className="text-white/70">reduction in agent response latency</p>
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-gradient-to-br from-[#00D9FF]/20 to-[#00D9FF]/5 backdrop-blur-sm border border-[#00D9FF]/30">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-[#00D9FF] flex items-center justify-center">
              <Rocket className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Planned (Edge & Training)</h3>
          </div>
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Cpu className="w-5 h-5 text-[#00D9FF]" />
                <h4 className="text-lg font-bold text-white">Fine-Tuning</h4>
              </div>
              <p className="text-base text-white/70">
                Utilizing NVIDIA AI Enterprise tools to train specialized "Router Agents" that 
                orchestrate complex workflows with higher accuracy.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Cpu className="w-5 h-5 text-[#00D9FF]" />
                <h4 className="text-lg font-bold text-white">Edge Deployment</h4>
              </div>
              <p className="text-base text-white/70">
                Future support for NVIDIA Jetson to run Lornu agents locally in robotics and 
                industrial IoT environments, bringing intelligence to the physical edge.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
        <h3 className="text-xl font-bold text-white mb-4">Technology Stack</h3>
        <div className="flex gap-6 items-center flex-wrap">
          <div className="px-4 py-2 rounded-lg bg-[#76B900]/20 border border-[#76B900]/30">
            <span className="text-[#76B900] font-bold">NVIDIA NIM</span>
          </div>
          <div className="px-4 py-2 rounded-lg bg-[#76B900]/20 border border-[#76B900]/30">
            <span className="text-[#76B900] font-bold">NVIDIA AI Enterprise</span>
          </div>
          <div className="px-4 py-2 rounded-lg bg-[#76B900]/20 border border-[#76B900]/30">
            <span className="text-[#76B900] font-bold">NVIDIA Jetson</span>
          </div>
          <div className="px-4 py-2 rounded-lg bg-white/10 border border-white/20">
            <span className="text-white/70">Llama 3</span>
          </div>
          <div className="px-4 py-2 rounded-lg bg-white/10 border border-white/20">
            <span className="text-white/70">Mistral</span>
          </div>
        </div>
      </div>
    </div>
  );
}
