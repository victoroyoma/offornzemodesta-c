import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Clock, Building, TrendingUp, DollarSign } from 'lucide-react';
const stats = [{
  id: 1,
  label: 'Hours Saved Monthly',
  value: 10,
  suffix: '+',
  icon: <Clock className="w-6 h-6" />,
  description: 'Executive Efficiency'
}, {
  id: 2,
  label: 'Properties Identified',
  value: 100,
  suffix: '+',
  icon: <Building className="w-6 h-6" />,
  description: 'Portfolio Growth'
}, {
  id: 3,
  label: 'Audience Growth',
  value: 1000,
  suffix: '%',
  icon: <TrendingUp className="w-6 h-6" />,
  description: 'Brand Visibility'
}, {
  id: 4,
  label: 'Additional Revenue',
  value: 100,
  suffix: 'k+',
  prefix: '$',
  icon: <DollarSign className="w-6 h-6" />,
  description: 'Revenue Generation'
}];
function Counter({
  from,
  to,
  duration
}: {
  from: number;
  to: number;
  duration: number;
}) {
  const [count, setCount] = useState(from);
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, {
    once: true
  });
  useEffect(() => {
    if (inView) {
      let startTime: number;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
        setCount(Math.floor(progress * (to - from) + from));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [inView, from, to, duration]);
  return <span ref={nodeRef}>{count}</span>;
}
export function Achievements() {
  return <section className="py-12 sm:py-16 bg-emerald-900/10 border-y border-emerald-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => <motion.div key={stat.id} initial={{
          opacity: 0,
          scale: 0.9
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: index * 0.1
        }} className="flex flex-col items-center text-center p-5 sm:p-6 bg-slate-900/50 rounded-2xl border border-emerald-500/20 hover:border-emerald-500/40 transition-all hover:shadow-lg hover:shadow-emerald-500/10">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500 mb-3 sm:mb-4">
                {stat.icon}
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {stat.prefix}
                <Counter from={0} to={stat.value} duration={2} />
                {stat.suffix}
              </div>
              <div className="text-emerald-400 font-medium text-xs sm:text-sm mb-2">
                {stat.description}
              </div>
              <div className="text-slate-400 text-xs sm:text-sm">{stat.label}</div>
            </motion.div>)}
        </div>
      </div>
    </section>;
}