'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Award, Users, TrendingUp, Shield, Lightbulb } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Client-First Mindset',
    description: 'Your success is our success. We prioritize your goals and work tirelessly to exceed expectations.',
    color: 'from-red-500 to-pink-500',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We maintain the highest standards in everything we do, from strategy to execution.',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'We believe in the power of partnership, working closely with clients as an extension of their team.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: TrendingUp,
    title: 'Results-Driven',
    description: 'Data guides our decisions. We focus on metrics that matter and deliver measurable ROI.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Shield,
    title: 'Integrity',
    description: 'Transparency and honesty form the foundation of every client relationship we build.',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We stay ahead of trends, constantly evolving our strategies to leverage the latest opportunities.',
    color: 'from-purple-500 to-pink-500',
  },
];

export function ValuesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-black" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-[var(--font-space-grotesk)]">
            Our{' '}
            <span className="gradient-text">Core Values</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            The principles that guide everything we do
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="glass rounded-2xl p-8 h-full"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-6`}
                  >
                    <Icon size={28} className="text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{value.description}</p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

