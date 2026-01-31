import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TitleSlide } from '@/app/components/slides/TitleSlide';
import { ProblemSlide } from '@/app/components/slides/ProblemSlide';
import { SolutionSlide } from '@/app/components/slides/SolutionSlide';
import { DockworkerSlide } from '@/app/components/slides/DockworkerSlide';
import { CommunitySlide } from '@/app/components/slides/CommunitySlide';
import { MarketSlide } from '@/app/components/slides/MarketSlide';
import { NvidiaSlide } from '@/app/components/slides/NvidiaSlide';
import { RoadmapSlide } from '@/app/components/slides/RoadmapSlide';
import { BusinessModelSlide } from '@/app/components/slides/BusinessModelSlide';
import { CompetitiveSlide } from '@/app/components/slides/CompetitiveSlide';
import { TeamSlide } from '@/app/components/slides/TeamSlide';
import { AskSlide } from '@/app/components/slides/AskSlide';
import { SummarySlide } from '@/app/components/slides/SummarySlide';

const slides = [
  { id: 1, component: TitleSlide, title: 'Title' },
  { id: 2, component: ProblemSlide, title: 'The Problem' },
  { id: 3, component: SolutionSlide, title: 'The Solution' },
  { id: 4, component: DockworkerSlide, title: 'dockworker.ai' },
  { id: 5, component: CommunitySlide, title: 'Community Advantage' },
  { id: 6, component: MarketSlide, title: 'Market Opportunity' },
  { id: 7, component: NvidiaSlide, title: 'NVIDIA Strategy' },
  { id: 8, component: RoadmapSlide, title: 'Product Roadmap' },
  { id: 9, component: BusinessModelSlide, title: 'Business Model' },
  { id: 10, component: CompetitiveSlide, title: 'Competitive Landscape' },
  { id: 11, component: TeamSlide, title: 'The Team' },
  { id: 12, component: AskSlide, title: 'The Ask' },
  { id: 13, component: SummarySlide, title: 'Summary' },
];

export function PitchDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0a0e17]">
      {/* Slide Content */}
      <div className="w-full h-full">
        <CurrentSlideComponent />
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center gap-4 z-10">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
          <span className="text-white font-medium">
            {currentSlide + 1} / {slides.length}
          </span>
        </div>

        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Slide Dots Indicator */}
      <div className="absolute bottom-24 left-0 right-0 flex justify-center gap-2 z-10">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-[#00D9FF] w-8'
                : 'bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}