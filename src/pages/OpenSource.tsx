import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const OpenSource: React.FC = () => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-stone-50'}`}>
      <main className="pt-20 pb-20">
        <div className="max-w-[1400px] mx-auto px-12">
          {/* Header */}
          <div className="mb-16">
            <h1 className={`text-6xl mb-6 ${isDarkMode ? 'text-white' : 'text-stone-900'}`} style={{ fontFamily: 'Georgia, serif' }}>
              Open Source Projects
            </h1>
            <p className={`text-xl ${isDarkMode ? 'text-gray-300' : 'text-stone-600'}`} style={{ fontFamily: 'Georgia, serif' }}>
              Work I have made public.
            </p>
          </div>

          <div className={`py-10 px-8 ${isDarkMode ? 'bg-gray-800 text-gray-300' : 'bg-stone-100 text-stone-600'} rounded-3xl text-lg space-y-4`} style={{ fontFamily: 'Georgia, serif' }}>
            <h2 className={`text-4xl ${isDarkMode ? 'text-white' : 'text-stone-900'}`}>Quantum</h2>
            <p>An interactive book on quantum physics in 214 chapters, from the first wave to quantum computing and biology. Each chapter has a live simulation, a question to answer before reading on and a worked problem.</p>
            <p>The text, simulations and code were written with Anthropic's Claude, then directed, checked and edited by me. It has not yet been reviewed by a professional physicist, so corrections are welcome.</p>
            <p>
              <a className="underline mr-6" href="https://quantum-book-phi.vercel.app" target="_blank" rel="noopener noreferrer">Read the book</a>
              <a className="underline" href="https://github.com/JaiJC/quantum-book" target="_blank" rel="noopener noreferrer">Source on GitHub</a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default OpenSource;
