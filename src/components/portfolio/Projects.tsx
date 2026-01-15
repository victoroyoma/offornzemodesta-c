import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Layers, Bot, Mail, Search, FileText, Sparkles } from 'lucide-react';
const projects = [{
  title: 'Smart Email Triager',
  description: 'Built a system where GPT-4o analyzes sentiment and intent to draft auto-responses in Claude 3.5, saving them as drafts for human review.',
  tools: ['GPT-4o', 'Claude 3.5', 'Make.com'],
  icon: <Mail className="w-6 h-6" />,
  color: 'from-blue-500 to-cyan-500'
}, {
  title: 'Cold Outreach Machine',
  description: "Developed a pipeline using Clay to scrape domains and Claude 3.5 to write hyper-personalized 'Icebreaker' lines based on website 'About Us' pages.",
  tools: ['Clay', 'Claude 3.5', 'Web Scraping'],
  icon: <Search className="w-6 h-6" />,
  color: 'from-purple-500 to-pink-500'
}, {
  title: 'Invoice & Receipt Scanner',
  description: "Implemented a Vision-AI bot that extracts data from receipt photos and auto-populates a 'Finances' Google Sheet.",
  tools: ['Vision AI', 'Google Sheets', 'Automation'],
  icon: <FileText className="w-6 h-6" />,
  color: 'from-emerald-500 to-green-500'
}, {
  title: '24/7 Customer Support Agent',
  description: 'Built a website chat widget with a company knowledge base (RAG) that handles FAQs and appointment bookings with human hand-off protocols.',
  tools: ['RAG', 'Chatbot', 'Booking System'],
  icon: <Bot className="w-6 h-6" />,
  color: 'from-orange-500 to-red-500'
}, {
  title: 'The Ultimate Dashboard',
  description: 'Integrated Typeform, Google Sheets, and Slack to categorize users and send personalized welcomes automatically.',
  tools: ['Typeform', 'Slack', 'Google Sheets'],
  icon: <Layers className="w-6 h-6" />,
  color: 'from-indigo-500 to-violet-500'
}];
export function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  return <section id="projects" className="py-16 sm:py-20 bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.05),transparent_50%)]"></div>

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
            AI Automation{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto px-4 text-sm sm:text-base">
            Real-world applications of autonomous agents and workflow automation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => <motion.div key={index} initial={{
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
        }} onHoverStart={() => setHoveredIndex(index)} onHoverEnd={() => setHoveredIndex(null)} whileHover={{
          y: -8
        }} className="group relative">
              <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700 hover:border-emerald-500/50 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-emerald-500/20">
                {/* Gradient top border */}
                <div className={`h-1 w-full bg-gradient-to-r ${project.color}`}></div>

                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-blue-500/0 group-hover:from-emerald-500/5 group-hover:to-blue-500/5 transition-all duration-300"></div>

                <div className="relative p-5 sm:p-6">
                  <div className="flex justify-between items-start mb-4">
                    <motion.div animate={{
                  scale: hoveredIndex === index ? 1.1 : 1,
                  rotate: hoveredIndex === index ? 5 : 0
                }} transition={{
                  duration: 0.3
                }} className="p-2.5 sm:p-3 bg-slate-900/80 backdrop-blur-sm rounded-xl text-white border border-slate-700 group-hover:border-emerald-500/30 transition-colors shadow-lg">
                      {project.icon}
                    </motion.div>
                    <div className="flex gap-2">
                      <motion.button whileHover={{
                    scale: 1.1
                  }} whileTap={{
                    scale: 0.9
                  }} className="p-2.5 text-slate-400 hover:text-emerald-400 active:text-emerald-500 transition-colors bg-slate-900/50 rounded-lg hover:bg-slate-900" aria-label="View Code">
                        <Github className="w-4 h-4 sm:w-5 sm:h-5" />
                      </motion.button>
                      <motion.button whileHover={{
                    scale: 1.1
                  }} whileTap={{
                    scale: 0.9
                  }} className="p-2.5 text-slate-400 hover:text-emerald-400 active:text-emerald-500 transition-colors bg-slate-900/50 rounded-lg hover:bg-slate-900" aria-label="View Demo">
                        <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
                      </motion.button>
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 mb-5 sm:mb-6 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool, idx) => <motion.span key={idx} initial={{
                  opacity: 0,
                  scale: 0.8
                }} whileInView={{
                  opacity: 1,
                  scale: 1
                }} transition={{
                  delay: idx * 0.05
                }} className="px-2.5 sm:px-3 py-1.5 bg-slate-900/80 backdrop-blur-sm text-xs font-medium text-slate-300 rounded-full border border-slate-700 group-hover:border-emerald-500/30 transition-colors">
                        {tool}
                      </motion.span>)}
                  </div>

                  {/* Hover overlay */}
                  {hoveredIndex === index && <motion.div initial={{
                opacity: 0
              }} animate={{
                opacity: 1
              }} className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent flex items-end justify-center p-5 sm:p-6">
                      <motion.button initial={{
                  y: 20,
                  opacity: 0
                }} animate={{
                  y: 0,
                  opacity: 1
                }} className="flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white rounded-lg font-medium transition-colors shadow-lg text-sm sm:text-base">
                        <Sparkles className="w-4 h-4" />
                        <span>View Details</span>
                      </motion.button>
                    </motion.div>}
                </div>
              </div>
            </motion.div>)}
        </div>
      </div>
    </section>;
}