import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Database, Search, Briefcase, Zap } from 'lucide-react';
const skillCategories = [{
  title: 'AI Models',
  icon: <Brain className="w-5 h-5" />,
  skills: ['OpenAI (GPT-4o)', 'Anthropic (Claude 3.5)', 'Gemini 1.5 Pro (RAG)'],
  color: 'from-purple-500 to-pink-500'
}, {
  title: 'Automation Platforms',
  icon: <Cpu className="w-5 h-5" />,
  skills: ['Make.com (Nervous System)', 'Zapier', 'Voiceflow', 'Flowise (Chatbot Agents)'],
  color: 'from-blue-500 to-cyan-500'
}, {
  title: 'Logic & Data',
  icon: <Database className="w-5 h-5" />,
  skills: ['Router Logic', 'Iterators & Aggregators', 'JSON', 'API Management'],
  color: 'from-emerald-500 to-green-500'
}, {
  title: 'Lead Gen & Research',
  icon: <Search className="w-5 h-5" />,
  skills: ['Clay', 'PhantomBuster', 'Perplexity AI', 'AirDNA'],
  color: 'from-orange-500 to-red-500'
}, {
  title: 'Productivity',
  icon: <Briefcase className="w-5 h-5" />,
  skills: ['Google Workspace', 'HubSpot', 'Zoho CRM', 'Trello', 'Asana'],
  color: 'from-indigo-500 to-violet-500'
}];
export function Skills() {
  return <section id="skills" className="py-16 sm:py-20 bg-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 px-4 leading-tight">
            Technical Skills &{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
              AI Stack
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto px-4 text-sm sm:text-base">
            Leveraging cutting-edge tools to build robust, scalable automation
            infrastructures
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {skillCategories.map((category, index) => <motion.div key={index} initial={{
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
        }} whileHover={{
          y: -4
        }} className="group relative">
              <div className="relative bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm p-5 sm:p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/30 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-emerald-500/10 overflow-hidden">
                {/* Gradient accent line */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-blue-500/0 group-hover:from-emerald-500/5 group-hover:to-blue-500/5 transition-all duration-300"></div>

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-5 sm:mb-6">
                    <motion.div whileHover={{
                  rotate: 5,
                  scale: 1.1
                }} className="p-2.5 bg-emerald-500/10 rounded-xl text-emerald-500 group-hover:bg-emerald-500/20 transition-colors">
                      {category.icon}
                    </motion.div>
                    <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">
                      {category.title}
                    </h3>
                  </div>

                  <div className="space-y-2.5 sm:space-y-3">
                    {category.skills.map((skill, idx) => <motion.div key={idx} initial={{
                  opacity: 0,
                  x: -10
                }} whileInView={{
                  opacity: 1,
                  x: 0
                }} transition={{
                  delay: idx * 0.05
                }} className="flex items-center gap-2 group/item">
                        <motion.div whileHover={{
                    scale: 1.5
                  }} className="w-1.5 h-1.5 rounded-full bg-emerald-500 group-hover/item:bg-emerald-400"></motion.div>
                        <span className="text-slate-300 text-sm group-hover/item:text-white transition-colors">
                          {skill}
                        </span>
                      </motion.div>)}
                  </div>
                </div>
              </div>
            </motion.div>)}
        </div>

        {/* Additional feature highlight */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        delay: 0.5
      }} className="mt-10 sm:mt-12 text-center px-4">
          <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-3 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/20 rounded-full backdrop-blur-sm">
            <Zap className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span className="text-slate-300 text-xs sm:text-sm font-medium">
              Continuously expanding toolkit with emerging AI technologies
            </span>
          </div>
        </motion.div>
      </div>
    </section>;
}