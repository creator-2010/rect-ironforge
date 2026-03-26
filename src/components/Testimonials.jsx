import { motion } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useState } from 'react'

const testimonials = [
  {
    name: 'Marcus Chen',
    role: 'Software Engineer',
    quote: 'I went from 165lbs to 195lbs in 12 weeks. The programming is flawless — every workout has a purpose. My confidence has skyrocketed.',
    before: 165,
    after: 195,
    rating: 5,
  },
  {
    name: 'Sarah Mitchell',
    role: 'Registered Nurse',
    quote: "As a nurse with rotating shifts, I thought I couldn't build muscle. This program adapts to any schedule. Best investment I've ever made.",
    before: 130,
    after: 148,
    rating: 5,
  },
  {
    name: 'Derek Thompson',
    role: 'Former Athlete',
    quote: 'I played college football and thought my best days were behind me. Iron Forge proved me wrong. Gained 25lbs of lean muscle at 32.',
    before: 185,
    after: 210,
    rating: 5,
  },
  {
    name: 'Priya Patel',
    role: 'Marketing Director',
    quote: 'The nutrition guidance alone was worth the program. No gimmicks, no starvation — just sustainable eating that fuels performance.',
    before: 145,
    after: 162,
    rating: 5,
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-danger/5 to-transparent" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-subheading uppercase tracking-widest text-sm">Success Stories</span>
          <h2 className="font-heading text-5xl md:text-6xl mt-2">
            REAL TRANSFORMATIONS
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4" />
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="bg-dark-card border border-white/5 rounded-2xl p-8 md:p-12"
          >
            <Quote className="w-12 h-12 text-primary/20 mb-6" />
            
            <p className="text-xl md:text-2xl leading-relaxed mb-8 italic">
              "{testimonials[current].quote}"
            </p>

            <div className="flex items-center justify-between flex-wrap gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
                  {testimonials[current].name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-subheading text-lg">{testimonials[current].name}</h4>
                  <span className="text-muted text-sm">{testimonials[current].role}</span>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-center">
                  <span className="text-muted text-xs uppercase tracking-wider">Before</span>
                  <p className="font-heading text-2xl text-danger">{testimonials[current].before}lbs</p>
                </div>
                <div className="text-2xl text-muted">→</div>
                <div className="text-center">
                  <span className="text-muted text-xs uppercase tracking-wider">After</span>
                  <p className="font-heading text-2xl text-accent">{testimonials[current].after}lbs</p>
                </div>
              </div>
            </div>

            <div className="flex gap-1 mt-6">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Star className="w-5 h-5 fill-accent text-accent" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="flex justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={prev}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-primary/50 hover:text-primary transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === current ? 'w-8 bg-primary' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={next}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-primary/50 hover:text-primary transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
