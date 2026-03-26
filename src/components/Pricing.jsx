import { motion } from 'framer-motion'
import { Check, Shield, Clock, Users, Zap, Headphones, Lock } from 'lucide-react'

const included = [
  { icon: Zap, text: '12-Week Training Program' },
  { icon: Users, text: 'Private Coach Access' },
  { icon: Check, text: 'Custom Macros & Meal Plans' },
  { icon: Headphones, text: '24/7 Support Community' },
  { icon: Check, text: 'Progress Tracking System' },
  { icon: Clock, text: 'Video Exercise Library' },
  { icon: Check, text: 'Supplement Protocol' },
  { icon: Check, text: 'Lifetime Program Updates' },
]

export default function Pricing() {
  return (
    <section className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-subheading uppercase tracking-widest text-sm">Invest In Yourself</span>
          <h2 className="font-heading text-5xl md:text-6xl mt-2">
            YOUR TRANSFORMATION
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-xl" />
          
          <div className="relative bg-dark-card border border-primary/30 rounded-3xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 mb-10">
              <div>
                <span className="text-muted text-sm uppercase tracking-wider">Complete Program Access</span>
                <div className="flex items-baseline gap-3 mt-2">
                  <span className="font-heading text-6xl text-gradient">$297</span>
                  <span className="text-muted line-through text-xl">$497</span>
                </div>
                <p className="text-muted mt-2">One-time payment • Lifetime access</p>
              </div>

              <motion.button
                whileHover={{ scale: 1.02, boxShadow: '0 0 60px rgba(255, 77, 0, 0.8)' }}
                whileTap={{ scale: 0.98 }}
                className="px-10 py-5 bg-gradient-to-r from-primary to-danger text-white font-subheading text-xl uppercase tracking-wider rounded-xl shadow-lg shadow-primary/40 animate-pulse-glow"
              >
                Start Now
              </motion.button>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-10">
              {included.map((item, index) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-dark/50"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="font-medium">{item.text}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8 border-t border-white/10">
              <div className="flex items-center gap-2 text-sm text-muted">
                <Shield className="w-5 h-5 text-accent" />
                <span>100% Money-Back Guarantee</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted">
                <Lock className="w-5 h-5 text-accent" />
                <span>Secure SSL Payment</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted">
                <Clock className="w-5 h-5 text-accent" />
                <span>Instant Access</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-muted mt-8 max-w-xl mx-auto"
        >
          Not satisfied? Get a full refund within 30 days, no questions asked. 
          Join 2,800+ athletes who have already transformed their bodies.
        </motion.p>
      </div>
    </section>
  )
}
