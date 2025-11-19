import { useRef, useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Carousel } from './components/Carousel';
import { LoadingSpinner } from './components/LoadingSpinner';
import Hyperspeed from './components/Hyperspeed';
import { fetchTransformationData, type Theme } from './services/api';

function App() {
  const dataSectionRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<Theme[]>([]);
  const [summary, setSummary] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDataSection, setShowDataSection] = useState(false);
  const [scrollLocked, setScrollLocked] = useState(false);

  const handleGetData = async () => {
    // Mount the data section
    setShowDataSection(true);

    // Scroll to data section after it's mounted
    setTimeout(() => {
      dataSectionRef.current?.scrollIntoView({ behavior: 'smooth' });

      // Lock scroll after animation completes (smooth scroll takes ~1s)
      setTimeout(() => {
        setScrollLocked(true);
      }, 1000);
    }, 100);

    setLoading(true);
    setError(null);

    try {
      const response = await fetchTransformationData();
      setData(response.themes);
      setSummary(response.summary);
    } catch (err) {
      setError('Failed to load data. Please try again.');
      console.error('Error fetching data:', err);
      setScrollLocked(false); // Unlock on error so user can try again
    } finally {
      setLoading(false);
    }
  };

  // Lock scroll to data section after data is loaded
  useEffect(() => {
    if (scrollLocked && dataSectionRef.current) {
      const dataSection = dataSectionRef.current;
      const handleScroll = (e: Event) => {
        e.preventDefault();
        dataSection.scrollIntoView({ behavior: 'auto' });
      };

      window.addEventListener('scroll', handleScroll, { passive: false });

      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }
  }, [scrollLocked]);

  return (
    <div className="min-h-screen text-white bg-black">
      <Hyperspeed />

      <div className="relative z-10">
        <Hero onGetData={handleGetData} />

        {/* Only mount data section after user clicks Get Data */}
        {showDataSection && (
          <div ref={dataSectionRef} className="min-h-screen flex flex-col items-center justify-center py-20 relative">
            {/* Background effects */}
            <div className="absolute inset-0 -z-10">
              <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-violet-500/5 rounded-full blur-[150px]"></div>
              <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-violet-400/5 rounded-full blur-[150px]"></div>
            </div>

            {/* Show loading spinner */}
            {loading && <LoadingSpinner />}

            {/* Show error message */}
            {error && !loading && (
              <div className="flex items-center justify-center">
                <div className="glass-strong rounded-3xl p-10 border border-red-500/30 max-w-md">
                  <p className="text-red-400 text-center text-lg">{error}</p>
                  <button
                    onClick={handleGetData}
                    className="mt-6 w-full px-6 py-3 bg-violet-500/10 hover:bg-violet-500/20 text-gray-100 rounded-full transition-all duration-300 border border-violet-500/30"
                  >
                    Try Again
                  </button>
                </div>
              </div>
            )}

            {/* Show data after loading */}
            {data.length > 0 && !loading && (
              <>
                <h2 className="text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                  The Key Barriers
                </h2>

                <Carousel data={data} summary={summary} />
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
