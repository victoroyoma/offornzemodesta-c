import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen } from 'lucide-react';
const education = [{
  degree: 'Higher National Diploma (HND) in Mass Communication',
  school: 'Federal Polytechnic Oko',
  type: 'education'
}, {
  degree: 'National Diploma (ND) in Mass Communication',
  school: 'Federal Polytechnic Oko',
  type: 'education'
}];
const certifications = [{
  name: 'The AI Automation Architect (No-Code)',
  issuer: 'Certification',
  type: 'certification'
}, {
  name: 'Remote Certified Virtual Assistant',
  issuer: 'African Leadership Xcelerator (ALX)',
  type: 'certification'
}, {
  name: 'Airbnb Hosting & Rental Arbitrage',
  issuer: 'Udemy',
  type: 'certification'
}];
export function Education() {
  return <section className="py-16 sm:py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12">
          {/* Education Column */}
          <motion.div initial={{
          opacity: 0,
          x: -20
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }}>
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-500" />
              <h2 className="text-xl sm:text-2xl font-bold text-white">Education</h2>
            </div>
            <div className="space-y-5 sm:space-y-6">
              {education.map((item, index) => <div key={index} className="bg-slate-800/50 p-5 sm:p-6 rounded-xl border border-slate-700 hover:border-emerald-500/30 transition-all hover:shadow-lg hover:shadow-emerald-500/10">
                  <h3 className="text-base sm:text-lg font-semibold text-white mb-1.5 sm:mb-2 leading-tight">
                    {item.degree}
                  </h3>
                  <p className="text-slate-400 text-sm sm:text-base">{item.school}</p>
                </div>)}
            </div>
          </motion.div>

          {/* Certifications Column */}
          <motion.div initial={{
          opacity: 0,
          x: 20
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }}>
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <Award className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-500" />
              <h2 className="text-xl sm:text-2xl font-bold text-white">Certifications</h2>
            </div>
            <div className="space-y-5 sm:space-y-6">
              {certifications.map((item, index) => <div key={index} className="bg-slate-800/50 p-5 sm:p-6 rounded-xl border border-slate-700 flex items-start gap-3 sm:gap-4 hover:border-emerald-500/30 transition-all hover:shadow-lg hover:shadow-emerald-500/10">
                  <div className="mt-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-white mb-1.5 sm:mb-2 leading-tight">
                      {item.name}
                    </h3>
                    <p className="text-slate-400 text-sm sm:text-base">{item.issuer}</p>
                  </div>
                </div>)}
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
}