import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, MapPin, Mail, Phone, Sparkles } from 'lucide-react';
export function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden bg-slate-950">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-emerald-500 opacity-20 blur-[100px] animate-pulse"></div>
        <div className="absolute right-0 bottom-0 -z-10 h-[250px] w-[250px] rounded-full bg-blue-500 opacity-10 blur-[100px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
        {/* Text Content */}
        <motion.div initial={{
        opacity: 0,
        x: -50
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        duration: 0.8
      }} className="flex-1 text-center md:text-left">
          <motion.div initial={{
          scale: 0.9,
          opacity: 0
        }} animate={{
          scale: 1,
          opacity: 1
        }} transition={{
          delay: 0.2
        }} className="inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 mb-4 sm:mb-6 rounded-full bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/20 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span className="text-emerald-400 font-medium text-xs sm:text-sm">
              Available for Remote Work
            </span>
          </motion.div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 tracking-tight leading-tight">
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-emerald-500 to-blue-500 bg-clip-text text-transparent">
              Offornze Modesta
            </span>
          </h1>

          <h2 className="text-lg sm:text-xl md:text-2xl text-slate-300 mb-6 sm:mb-8 font-light leading-relaxed">
            AI Automation Specialist | Virtual Assistant | Workflow Architect
          </h2>

          <div className="flex flex-col sm:flex-row items-center md:items-start gap-2 sm:gap-3 text-slate-400 mb-6 sm:mb-8 text-sm w-full">
            <div className="flex items-center gap-2 bg-slate-900/50 px-3 py-2.5 rounded-lg border border-slate-800 w-full sm:w-auto justify-center sm:justify-start">
              <MapPin className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span className="text-sm">Lagos, Nigeria</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900/50 px-3 py-2.5 rounded-lg border border-slate-800 w-full sm:w-auto justify-center sm:justify-start">
              <Mail className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span className="hidden lg:inline text-sm truncate">
                offornzemodestachinelo@gmail.com
              </span>
              <span className="lg:hidden text-sm">Email Available</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900/50 px-3 py-2.5 rounded-lg border border-slate-800 w-full sm:w-auto justify-center sm:justify-start">
              <Phone className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span className="text-sm">09163439602</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start w-full sm:w-auto">
            <motion.button whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} onClick={scrollToProjects} className="relative px-6 sm:px-8 py-3.5 sm:py-3 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 active:from-emerald-700 active:to-emerald-600 text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2 group shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 w-full sm:w-auto text-base">
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} className="px-6 sm:px-8 py-3.5 sm:py-3 bg-slate-800/50 backdrop-blur-sm hover:bg-slate-700/50 active:bg-slate-700 text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2 border border-slate-700 hover:border-slate-600 w-full sm:w-auto text-base">
              <span>Download Resume</span>
              <Download className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>

        {/* Visual Element */}
        <motion.div initial={{
        opacity: 0,
        scale: 0.8
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 0.8,
        delay: 0.2
      }} className="flex-1 flex justify-center">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80">
            <motion.div animate={{
            rotate: 360
          }} transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }} className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full opacity-20 blur-2xl"></motion.div>
            <div className="absolute inset-4 bg-gradient-to-br from-slate-900 to-slate-800 rounded-full border-2 border-emerald-500/30 flex items-center justify-center overflow-hidden shadow-2xl">
              <div className="text-center p-6">
                <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-full flex items-center justify-center">
                  <span className="text-5xl sm:text-6xl">👩🏾‍💻</span>
                </div>
              </div>
            </div>

            {/* Enhanced Floating badges */}
            <motion.div animate={{
            y: [0, -10, 0]
          }} transition={{
            repeat: Infinity,
            duration: 4,
            ease: 'easeInOut'
          }} className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 bg-slate-800/90 backdrop-blur-md border border-emerald-500/30 p-2 sm:p-3 rounded-xl shadow-xl shadow-emerald-500/10">
              <span className="text-emerald-400 font-bold text-base sm:text-lg">
                4+ Years
              </span>
              <span className="text-slate-400 text-xs block">Experience</span>
            </motion.div>

            <motion.div animate={{
            y: [0, 10, 0]
          }} transition={{
            repeat: Infinity,
            duration: 5,
            ease: 'easeInOut',
            delay: 1
          }} className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 bg-slate-800/90 backdrop-blur-md border border-emerald-500/30 p-2 sm:p-3 rounded-xl shadow-xl shadow-emerald-500/10">
              <span className="text-emerald-400 font-bold text-base sm:text-lg">100%</span>
              <span className="text-slate-400 text-xs block">Satisfaction</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>;
}