import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Zap, TrendingUp, BrainCircuit } from 'lucide-react';
export function Summary() {
  const features = [{
    icon: <Bot className="w-6 h-6 text-emerald-400" />,
    title: 'Autonomous Systems',
    description: "Building 'autopilot' workflows that run 24/7 without human intervention."
  }, {
    icon: <BrainCircuit className="w-6 h-6 text-emerald-400" />,
    title: 'AI Integration',
    description: 'Leveraging GPT-4o and Claude 3.5 for intelligent decision making.'
  }, {
    icon: <Zap className="w-6 h-6 text-emerald-400" />,
    title: 'Workflow Optimization',
    description: 'Streamlining operations to save time and reduce manual errors.'
  }, {
    icon: <TrendingUp className="w-6 h-6 text-emerald-400" />,
    title: 'Revenue Growth',
    description: 'Driving tangible business results through targeted automation.'
  }];
  return <section id="about" className="py-16 sm:py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6
      }} className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 px-4 leading-tight">
            Building Autonomous Systems That{' '}
            <span className="text-emerald-500">Work While You Sleep</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-500 mx-auto rounded-full mb-6 sm:mb-8"></div>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed px-4">
            Results-driven AI Automation Architect and Virtual Assistant with
            over 4 years of experience in digital workflow optimization and
            executive support. Expert at building autonomous "autopilot" systems
            using Make.com, GPT-4o, and Claude 3.5 to streamline lead
            generation, inbox management, and operational reporting. Proven
            track record in increasing revenue and visibility for property
            management and social media brands.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => <motion.div key={index} initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: index * 0.1
        }} className="bg-slate-800/50 p-5 sm:p-6 rounded-xl border border-slate-700 hover:border-emerald-500/50 transition-all hover:shadow-lg hover:shadow-emerald-500/10">
              <div className="bg-slate-900 w-12 h-12 rounded-lg flex items-center justify-center mb-4 border border-slate-700">
                {feature.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>)}
        </div>
      </div>
    </section>;
}