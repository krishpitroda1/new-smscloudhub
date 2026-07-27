"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Globe } from 'lucide-react';
import { FadeUp } from '../animations/FadeUp';
import { motion } from 'framer-motion';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section 
      className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden cursor-none"
      onMouseMove={(e) => setMousePosition({ x: e.clientX, y: e.clientY })}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Custom Cursor */}
      {isHovered && (
        <motion.div
          className="fixed top-0 left-0 w-12 h-12 rounded-full border border-blue-400/50 pointer-events-none z-[100] flex items-center justify-center bg-blue-500/10 backdrop-blur-[2px]"
          animate={{ x: mousePosition.x - 24, y: mousePosition.y - 24 }}
          transition={{ type: "spring", stiffness: 200, damping: 20, mass: 0.2 }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,1)]" />
        </motion.div>
      )}

      {/* Background gradients */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-blue-600/20 blur-[100px] z-0 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-purple-600/20 blur-[100px] z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <FadeUp className="text-left flex flex-col items-start pt-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/50 border border-slate-700 text-sm font-medium text-gray-300 mb-8 hover:bg-slate-800 transition-colors cursor-default shadow-[0_0_20px_rgba(0,0,0,0.2)]">
            <span className="text-gray-400">Best in the industry for years</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 text-white leading-[1.1]">
            Your<br />
            Bridge<br />
            To Global<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-700">
              Messaging.
            </span>
          </h1>
          
          <p className="mt-4 text-xl text-gray-400 max-w-lg">
            Seamless, scalable, and secure A2P connectivity across 185+ countries.
          </p>
        </FadeUp>

        <FadeUp delay={0.2} className="relative h-[400px] lg:h-[600px] w-full flex items-center justify-center lg:justify-end">
          <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-[120px]" />
          
          <motion.div
            animate={{ 
              rotateY: [0, 360]
            }}
            transition={{ 
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="relative z-10 w-[320px] h-[320px] lg:w-[500px] lg:h-[500px] rounded-full flex items-center justify-center bg-blue-900/20 shadow-[0_0_80px_rgba(59,130,246,0.3)] backdrop-blur-[2px]"
          >
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-blue-400/20 border-dashed" 
            />
            <Globe className="w-[80%] h-[80%] text-blue-500 drop-shadow-[0_0_40px_rgba(59,130,246,0.8)] stroke-[0.5]" />
          </motion.div>
        </FadeUp>
      </div>
    </section>
  );
};

export default Hero;
