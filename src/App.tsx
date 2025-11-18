import { useRef } from 'react';
import { Hero } from './components/Hero';
import { Carousel } from './components/Carousel';
import Hyperspeed, {hyperspeedPresets} from './components/Hyperspeed';
import type { ThemeCardData } from './components/Card';

// Mock Data
const MOCK_DATA: ThemeCardData[] = [
  {
    title: "Infrastructure",
    description: "Physical and technical limitations preventing connectivity.",
    answers: [
      { word: "Internet Speed", count: 145 },
      { word: "Electricity", count: 132 },
      { word: "Fiber Optics", count: 89 },
      { word: "Coverage", count: 45 },
      { word: "Hardware", count: 30 }
    ]
  },
  {
    title: "Government Policy",
    description: "Regulatory hurdles and lack of strategic vision.",
    answers: [
      { word: "Regulations", count: 120 },
      { word: "Bureaucracy", count: 115 },
      { word: "Laws", count: 98 },
      { word: "Vision", count: 67 },
      { word: "E-Gov", count: 55 }
    ]
  },
  {
    title: "Economic Factors",
    description: "Financial constraints and investment climate.",
    answers: [
      { word: "Funding", count: 156 },
      { word: "Crisis", count: 140 },
      { word: "Investment", count: 92 },
      { word: "Cost", count: 78 },
      { word: "Banking", count: 60 }
    ]
  },
  {
    title: "Human Capital",
    description: "Skills gap and brain drain affecting implementation.",
    answers: [
      { word: "Brain Drain", count: 180 },
      { word: "Education", count: 110 },
      { word: "Skills", count: 95 },
      { word: "Training", count: 70 },
      { word: "Talent", count: 50 }
    ]
  },
  {
    title: "Culture & Mindset",
    description: "Resistance to change and lack of digital literacy.",
    answers: [
      { word: "Corruption", count: 200 },
      { word: "Mindset", count: 150 },
      { word: "Trust", count: 110 },
      { word: "Awareness", count: 85 },
      { word: "Resistance", count: 60 }
    ]
  }
];

function App() {
  const dataSectionRef = useRef<HTMLDivElement>(null);

  const scrollToData = () => {
    dataSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen text-white bg-black">
      <Hyperspeed />

      <div className="relative z-10">
        <Hero onGetData={scrollToData} />

        <div ref={dataSectionRef} className="min-h-screen flex flex-col items-center justify-center py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-[#0f172a]/80 to-[#1e1b4b]/80 -z-10"></div>

          <h2 className="text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            The 5 Key Barriers
          </h2>

          <Carousel data={MOCK_DATA} />
        </div>
      </div>
    </div>
  );
}

export default App;
