import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Linkedin, Twitter, CheckCircle } from 'lucide-react';
export function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };
  return <section id="contact" className="py-16 sm:py-20 bg-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(16,185,129,0.05),transparent_50%)]"></div>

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
            Get In{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto px-4 text-sm sm:text-base">
            Ready to automate your workflows and scale your business? Let's
            talk.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Info */}
          <motion.div initial={{
          opacity: 0,
          x: -20
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} className="space-y-6 sm:space-y-8">
            <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl">
              <h3 className="text-lg sm:text-xl font-bold text-white mb-5 sm:mb-6">
                Contact Information
              </h3>

              <div className="space-y-5 sm:space-y-6">
                <motion.div whileHover={{
                x: 4
              }} className="flex items-start gap-3 sm:gap-4 group cursor-pointer">
                  <div className="p-2.5 sm:p-3 bg-emerald-500/10 rounded-xl text-emerald-500 group-hover:bg-emerald-500/20 transition-colors flex-shrink-0">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-slate-400 mb-1">Email</p>
                    <a href="mailto:offornzemodestachinelo@gmail.com" className="text-white hover:text-emerald-400 transition-colors break-all text-sm sm:text-base">
                      offornzemodestachinelo@gmail.com
                    </a>
                  </div>
                </motion.div>

                <motion.div whileHover={{
                x: 4
              }} className="flex items-start gap-3 sm:gap-4 group">
                  <div className="p-2.5 sm:p-3 bg-emerald-500/10 rounded-xl text-emerald-500 group-hover:bg-emerald-500/20 transition-colors flex-shrink-0">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400 mb-1">Phone</p>
                    <p className="text-white text-sm sm:text-base">09163439602, 08131235972</p>
                  </div>
                </motion.div>

                <motion.div whileHover={{
                x: 4
              }} className="flex items-start gap-3 sm:gap-4 group">
                  <div className="p-2.5 sm:p-3 bg-emerald-500/10 rounded-xl text-emerald-500 group-hover:bg-emerald-500/20 transition-colors flex-shrink-0">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400 mb-1">Location</p>
                    <p className="text-white text-sm sm:text-base">
                      Lagos, Nigeria (Open to Remote)
                    </p>
                  </div>
                </motion.div>
              </div>

              <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-slate-800">
                <h4 className="text-white font-medium mb-4 text-sm sm:text-base">Connect with me</h4>
                <div className="flex gap-3 sm:gap-4">
                  <motion.a whileHover={{
                  scale: 1.1,
                  y: -2
                }} whileTap={{
                  scale: 0.95
                }} href="#" className="p-3 sm:p-3.5 bg-slate-800 rounded-xl text-slate-400 hover:text-white hover:bg-gradient-to-br hover:from-emerald-600 hover:to-emerald-500 active:from-emerald-700 active:to-emerald-600 transition-all shadow-lg hover:shadow-emerald-500/25">
                    <Linkedin className="w-5 h-5" />
                  </motion.a>
                  <motion.a whileHover={{
                  scale: 1.1,
                  y: -2
                }} whileTap={{
                  scale: 0.95
                }} href="#" className="p-3 sm:p-3.5 bg-slate-800 rounded-xl text-slate-400 hover:text-white hover:bg-gradient-to-br hover:from-blue-600 hover:to-blue-500 active:from-blue-700 active:to-blue-600 transition-all shadow-lg hover:shadow-blue-500/25">
                    <Twitter className="w-5 h-5" />
                  </motion.a>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <motion.div whileHover={{
            scale: 1.02
          }} className="h-56 sm:h-64 bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm rounded-2xl border border-slate-800 overflow-hidden relative shadow-xl">
              <div className="absolute inset-0 bg-slate-800/50 flex items-center justify-center">
                <div className="text-center px-4">
                  <motion.div animate={{
                  y: [0, -10, 0]
                }} transition={{
                  repeat: Infinity,
                  duration: 3
                }}>
                    <MapPin className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-500 mx-auto mb-2" />
                  </motion.div>
                  <p className="text-slate-400 font-medium text-sm sm:text-base">Lagos, Nigeria</p>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1">
                    Available Worldwide (Remote)
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div initial={{
          opacity: 0,
          x: 20
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-5 sm:mb-6">
              Send a Message
            </h3>

            {submitted ? <motion.div initial={{
            scale: 0.8,
            opacity: 0
          }} animate={{
            scale: 1,
            opacity: 1
          }} className="flex flex-col items-center justify-center py-10 sm:py-12">
                <motion.div initial={{
              scale: 0
            }} animate={{
              scale: 1
            }} transition={{
              delay: 0.2,
              type: 'spring'
            }} className="w-14 h-14 sm:w-16 sm:h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-500" />
                </motion.div>
                <h4 className="text-lg sm:text-xl font-bold text-white mb-2">
                  Message Sent!
                </h4>
                <p className="text-slate-400 text-center text-sm sm:text-base px-4">
                  Thank you for reaching out. I'll get back to you soon.
                </p>
              </motion.div> : <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">
                    Name
                  </label>
                  <motion.div animate={{
                scale: focusedField === 'name' ? 1.02 : 1
              }} transition={{
                duration: 0.2
              }}>
                    <input type="text" id="name" value={formState.name} onChange={e => setFormState({
                  ...formState,
                  name: e.target.value
                })} onFocus={() => setFocusedField('name')} onBlur={() => setFocusedField(null)} className="w-full bg-slate-950/50 backdrop-blur-sm border border-slate-800 rounded-xl px-4 py-3.5 text-white text-base focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all" placeholder="Your Name" required />
                  </motion.div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">
                    Email
                  </label>
                  <motion.div animate={{
                scale: focusedField === 'email' ? 1.02 : 1
              }} transition={{
                duration: 0.2
              }}>
                    <input type="email" id="email" value={formState.email} onChange={e => setFormState({
                  ...formState,
                  email: e.target.value
                })} onFocus={() => setFocusedField('email')} onBlur={() => setFocusedField(null)} className="w-full bg-slate-950/50 backdrop-blur-sm border border-slate-800 rounded-xl px-4 py-3.5 text-white text-base focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all" placeholder="your@email.com" required />
                  </motion.div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">
                    Message
                  </label>
                  <motion.div animate={{
                scale: focusedField === 'message' ? 1.02 : 1
              }} transition={{
                duration: 0.2
              }}>
                    <textarea id="message" rows={4} value={formState.message} onChange={e => setFormState({
                  ...formState,
                  message: e.target.value
                })} onFocus={() => setFocusedField('message')} onBlur={() => setFocusedField(null)} className="w-full bg-slate-950/50 backdrop-blur-sm border border-slate-800 rounded-xl px-4 py-3.5 text-white text-base focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all resize-none" placeholder="How can I help you?" required></textarea>
                  </motion.div>
                </div>

                <motion.button whileHover={{
              scale: 1.02
            }} whileTap={{
              scale: 0.98
            }} type="submit" className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 active:from-emerald-700 active:to-emerald-600 text-white font-medium py-3.5 sm:py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 text-base">
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </motion.button>
              </form>}
          </motion.div>
        </div>
      </div>
    </section>;
}