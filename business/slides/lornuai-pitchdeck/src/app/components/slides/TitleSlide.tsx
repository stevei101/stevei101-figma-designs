import logo from 'figma:asset/0b7e7b5378cfecaae122968cd46a509e036fdcba.png';

export function TitleSlide() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-8 bg-gradient-to-br from-[#0a0e17] via-[#0f1829] to-[#1a1f35]">
      <img src={logo} alt="Lornuai Inc" className="w-64 h-64 mb-8 animate-[fadeIn_0.8s_ease-in]" />
      
      <h1 className="text-7xl font-bold text-white mb-6 animate-[fadeIn_1s_ease-in]">
        Lornuai Inc.
      </h1>
      
      <p className="text-3xl text-[#00D9FF] mb-12 animate-[fadeIn_1.2s_ease-in]">
        The Infrastructure for the Agentic Economy.
      </p>
      
      <div className="text-xl text-white/70 animate-[fadeIn_1.4s_ease-in]">
        <p className="mb-2">Contact: Steven Irvin | principle@lornu.ai</p>
        <p className="text-[#00D9FF]">lornu.ai</p>
      </div>
    </div>
  );
}