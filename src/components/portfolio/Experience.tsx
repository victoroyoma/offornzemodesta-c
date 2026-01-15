import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronDown, Headphones } from 'lucide-react';
const experiences = [{
  role: 'Virtual Assistant | Airbnb Co-Host',
  company: 'Sleep in Properties',
  location: 'Nashville, US (Remote)',
  period: 'Feb 2023 – Present',
  achievements: ['Elevated occupancy rates to 90% and drove a 30% revenue increase through data-driven dynamic pricing.', 'Resolved 100+ guest inquiries weekly with a 97% first-response resolution rate and 100% satisfaction.', 'Applied Gemini 1.5 Pro to extract key dates and deliverables from 50+ PDF rental contracts simultaneously.', 'Organized maintenance schedules, achieving a 30% improvement in operational efficiency.']
}, {
  role: 'Customer Care Experience Specialist',
  company: 'Various Clients',
  location: 'Remote',
  period: '2020 – Present',
  achievements: ['Managed 200+ customer interactions daily across multiple channels (email, chat, phone) with 98% satisfaction rating.', 'Reduced average response time by 40% through implementation of AI-powered chatbot triage system.', 'Developed comprehensive knowledge base and FAQ system, decreasing ticket volume by 35%.', 'Trained and mentored 10+ customer service representatives on best practices and CRM tools.', 'Implemented customer feedback loop that led to 3 major product improvements and 25% increase in retention.']
}, {
  role: 'Virtual Administrative Assistant',
  company: 'MySocialboost',
  location: 'Remote',
  period: 'Mar 2023 – Present',
  achievements: ['Generated 150+ high-quality leads monthly, resulting in a 90% rise in client acquisitions.', 'Reduced administrative errors by 95% by implementing structured task management and Make.com workflow systems.', 'Boosted client retention by 80% through prioritized email communication workflows and advanced CRM tracking.']
}, {
  role: 'Data Entry Specialist | Airbnb Arbitrage Expert',
  company: 'Stayly',
  location: 'Las Vegas, US (Remote)',
  period: 'Nov 2023 – Present',
  achievements: ['Achieved an 85% sublease closing success rate via cold-calling, securing $100k+ in additional revenue.', 'Analyzed property performance using AirDNA, improving data interpretation accuracy by 100%.', 'Developed a scalable database of arbitrage-ready properties, accelerating portfolio growth.']
}, {
  role: 'Real Estate Agent | Onsite Supervisor',
  company: 'Starzz Properties',
  location: 'Lagos, Nigeria',
  period: 'Mar 2021 – Nov 2023',
  achievements: ['Converted 70% of inquiries into closed sales through persuasive communication and tailored property tours.', 'Supervised maintenance and repairs, reducing average turnaround time for listings by 30%.', 'Conducted structural inspections to ensure 100% adherence to quality standards.']
}];
export function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  return <section id="experience" className="py-16 sm:py-20 bg-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
            Professional{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto px-4 text-sm sm:text-base">
            A track record of driving results through automation, optimization,
            and exceptional service
          </p>
        </motion.div>

        <div className="space-y-6 sm:space-y-8">
          {experiences.map((exp, index) => <motion.div key={index} initial={{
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
        }} className="relative">
              <motion.div whileHover={{
            y: -4
          }} transition={{
            duration: 0.2
          }} className="group relative bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm p-5 sm:p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/30 transition-all duration-300 shadow-lg hover:shadow-emerald-500/10 cursor-pointer active:scale-[0.98]" onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}>
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-blue-500/0 group-hover:from-emerald-500/5 group-hover:to-blue-500/5 rounded-2xl transition-all duration-300"></div>

                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 sm:gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-2 sm:gap-3 mb-2">
                        {index === 1 && <div className="p-2 bg-emerald-500/10 rounded-lg flex-shrink-0">
                            <Headphones className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
                          </div>}
                        <div>
                          <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-emerald-400 transition-colors leading-tight">
                            {exp.role}
                          </h3>
                          <div className="text-emerald-400 font-medium mt-1 text-sm sm:text-base">
                            {exp.company}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-slate-400 mt-3">
                        <span className="flex items-center gap-1.5 bg-slate-800/50 px-2.5 sm:px-3 py-1.5 rounded-full">
                          <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" /> <span className="whitespace-nowrap">{exp.period}</span>
                        </span>
                        <span className="bg-slate-800/50 px-2.5 sm:px-3 py-1.5 rounded-full">
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <motion.div animate={{
                  rotate: expandedIndex === index ? 180 : 0
                }} transition={{
                  duration: 0.3
                }} className="flex-shrink-0">
                      <div className="p-2 sm:p-2.5 bg-slate-800 rounded-lg group-hover:bg-emerald-500/10 transition-colors">
                        <ChevronDown className="w-5 h-5 text-slate-400 group-hover:text-emerald-400" />
                      </div>
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {expandedIndex === index && <motion.div initial={{
                  height: 0,
                  opacity: 0
                }} animate={{
                  height: 'auto',
                  opacity: 1
                }} exit={{
                  height: 0,
                  opacity: 0
                }} transition={{
                  duration: 0.3
                }} className="overflow-hidden">
                        <div className="pt-4 border-t border-slate-800 mt-4">
                          <ul className="space-y-3">
                            {exp.achievements.map((achievement, idx) => <motion.li key={idx} initial={{
                        opacity: 0,
                        x: -10
                      }} animate={{
                        opacity: 1,
                        x: 0
                      }} transition={{
                        delay: idx * 0.1
                      }} className="flex items-start gap-2.5 sm:gap-3 text-slate-300 text-sm leading-relaxed">
                                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0"></div>
                                <span>
                                  {achievement}
                                </span>
                              </motion.li>)}
                          </ul>
                        </div>
                      </motion.div>}
                  </AnimatePresence>

                  {expandedIndex !== index && <div className="mt-4 text-xs sm:text-sm text-slate-500 flex items-center gap-2">
                      <span>
                        Tap to view {exp.achievements.length} key achievements
                      </span>
                      <ChevronDown className="w-4 h-4" />
                    </div>}
                </div>
              </motion.div>
            </motion.div>)}
        </div>
      </div>
    </section>;
}