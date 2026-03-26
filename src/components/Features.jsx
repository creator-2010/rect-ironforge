import { motion } from 'framer-motion'
import { Dumbbell, Target, Utensils, Heart, Clock, Award } from 'lucide-react'

const features = [
  {
    icon: Dumbbell,
    title: 'Progressive Overload System',
    description: 'Science-backed periodization that systematically builds muscle mass while preventing plateaus.',
  },
  {
    icon: Target,
    title: 'Precision Hypertrophy',
    description: 'Optimal volume, frequency, and intensity calibrated for maximum muscle protein synthesis.',
  },
  {
    icon: Utensils,
    title: 'Macros Calculated For You',
    description: 'Customized nutrition plans with flexible dieting principles for sustainable muscle building.',
  },
  {
    icon: Heart,
    title: 'Recovery Optimization',
    description: 'Sleep protocols, deload strategies, and mobility work designed to maximize gains.',
  },
  {
    icon: Clock,
    title: '45-60 Min Workouts',
    description: 'Time-efficient training blocks that deliver maximum stimulus in minimum time.',
  },
  {
    icon: Award,
    title: 'Competition Prep Ready',
    description: 'Whether for stage or beach, our program adapts to any physique goal.',
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
}

export default function Features() {
  return (
    <section className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-subheading uppercase tracking-widest text-sm">What You Get</span>
          <h2 className="font-heading text-5xl md:text-6xl mt-2">
            EVERYTHING YOU NEED
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group p-6 bg-dark-card border border-white/5 rounded-xl hover:border-primary/30 transition-all duration-300 glow-border"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-subheading text-xl mb-2">{feature.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
