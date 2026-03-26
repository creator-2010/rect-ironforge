import { motion } from 'framer-motion'
import { Flame, TrendingUp, Zap, Trophy } from 'lucide-react'

const phases = [
  {
    icon: Flame,
    title: 'Foundation',
    duration: 'Weeks 1-3',
    description: 'Establish neural pathways, perfect form, build base strength. Your body adapts to high frequency training.',
    highlights: ['Movement patterns mastered', 'Mind-muscle connection', 'Foundation strength built'],
  },
  {
    icon: TrendingUp,
    title: 'Strength',
    duration: 'Weeks 4-6',
    description: 'Push your limits with progressive overload. Heavy compounds build the framework for serious muscle.',
    highlights: ['1-5 rep focus', 'Compound movements', 'Central nervous system adaptation'],
  },
  {
    icon: Zap,
    title: 'Hypertrophy',
    duration: 'Weeks 7-10',
    description: 'The muscle-building phase. Moderate weights, controlled tempo, maximum time under tension.',
    highlights: ['8-12 rep ranges', 'Volume maximization', 'Muscle fiber recruitment'],
  },
  {
    icon: Trophy,
    title: 'Peak',
    duration: 'Weeks 11-12',
    description: 'Final push. Intensity techniques, finisher work, and prep for your transformation reveal.',
    highlights: ['Advanced techniques', 'Peak performance', 'Show-ready condition'],
  },
]

export default function Program() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-subheading uppercase tracking-widest text-sm">The Roadmap</span>
          <h2 className="font-heading text-5xl md:text-6xl mt-2">
            12-WEEK JOURNEY
          </h2>
          <p className="text-muted max-w-2xl mx-auto mt-4">
            A structured progression through four distinct phases, 
            each designed to unlock your body's full potential.
          </p>
        </motion.div>

        <div className="relative">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-danger origin-top"
            style={{ transform: 'translateX(-50%)' }}
          />

          <div className="grid md:grid-cols-2 gap-8">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`relative ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12 md:col-start-2'}`}
              >
                <div className="absolute left-1/2 top-8 w-4 h-4 -translate-x-1/2 rounded-full bg-dark border-2 border-primary shadow-lg shadow-primary/50">
                  <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-50" />
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-dark-card border border-white/5 rounded-xl p-6 relative z-10"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                      <phase.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-subheading text-xl">{phase.title}</h3>
                      <span className="text-primary text-sm">{phase.duration}</span>
                    </div>
                  </div>
                  
                  <p className="text-muted text-sm mb-4">{phase.description}</p>
                  
                  <ul className="space-y-2">
                    {phase.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        <span className="text-white/80">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
