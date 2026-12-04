import React from 'react';
import { motion } from 'framer-motion';
import Globe from '../components/Globe/Globe';
import { useTheme } from '../contexts/ThemeContext';

const Home = () => {
  const { isDarkMode } = useTheme();
  
  return (
    <section className={`min-h-screen flex items-center justify-center py-4 pt-16 md:py-8 md:pt-20 ${isDarkMode ? 'bg-black' : 'bg-stone-50'}`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className={`font-serif text-4xl sm:text-5xl md:text-6xl font-normal mb-8 md:mb-12 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-stone-900'}`}>
            Hi, I'm <span className="font-normal">Jai</span>
          </h1>
          <p className={`font-serif text-sm sm:text-base md:text-xl transition-colors duration-300 ${isDarkMode ? 'text-gray-300' : 'text-stone-500'} max-w-2xl mx-auto mb-8 md:mb-16 px-3 md:px-4 leading-relaxed`}>
            Welcome to my corner! <br className="md:hidden" />
            <span className="hidden md:inline"> </span>
            I like to experiment. With different projects, food and adventures! <br className="md:hidden" />
            <span className="hidden md:inline"> </span>
            Feel free to explore the different projects I have created through this sphere
          </p>
          <div className="h-[300px] sm:h-[400px] md:h-[600px] w-full">
            <Globe />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;