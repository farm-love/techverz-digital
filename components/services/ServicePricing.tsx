'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '999',
    period: 'month',
    description: 'Perfect for small businesses getting started',
    features: [
      '10 social media posts/month',
      'Basic photo editing',
      'Monthly strategy call',
      'Email support',
      'Analytics reporting',
    ],
    gradient: 'from-blue-500 to-cyan-500',
    popular: false,
  },
  {
    name: 'Professional',
    price: '2,499',
    period: 'month',
    description: 'Most popular for growing businesses',
    features: [
      '30 social media posts/month',
      'Professional photo & video editing',
      '5 reels/shorts per month',
      'Weekly strategy calls',
      'Ad campaign management ($500 ad spend)',
      'Priority support',
      'Comprehensive analytics',
      'Content calendar',
    ],
    gradient: 'from-purple-500 to-pink-500',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'tailored',
    description: 'For businesses requiring full service',
    features: [
      'Unlimited content creation',
      'Full-service management',
      'Dedicated account manager',
      'Custom strategy',
      'Multiple platform management',
      'Advanced analytics & reporting',
      '24/7 priority support',
      'Custom integrations',
    ],
    gradient: 'from-orange-500 to-red-500',
    popular: false,
  },
];

export function ServicePricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-[var(--font-space-grotesk)]">
            Flexible{' '}
            <span className="gradient-text">Pricing Plans</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Choose the perfect plan for your business needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -10 }}
                className={`glass rounded-3xl p-8 h-full relative overflow-hidden ${
                  plan.popular ? 'border-2 border-primary-500' : ''
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2">
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="bg-gradient-to-r from-primary-600 to-accent-600 px-4 py-2 rounded-full flex items-center space-x-1"
                    >
                      <Star size={14} className="fill-white" />
                      <span className="text-xs font-bold">POPULAR</span>
                    </motion.div>
                  </div>
                )}

                {/* Plan Header */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                  
                  <div className="flex items-baseline">
                    {plan.price === 'Custom' ? (
                      <span className="text-5xl font-bold gradient-text">Custom</span>
                    ) : (
                      <>
                        <span className="text-gray-400 text-xl mr-1">$</span>
                        <span className="text-5xl font-bold gradient-text">{plan.price}</span>
                        <span className="text-gray-400 ml-2">/{plan.period}</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.1 + i * 0.05 }}
                      className="flex items-start space-x-3"
                    >
                      <Check size={18} className="text-primary-400 mt-1 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 rounded-xl font-semibold transition-all ${
                    plan.popular
                      ? `bg-gradient-to-r ${plan.gradient} hover:shadow-lg hover:shadow-primary-500/50`
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {plan.price === 'Custom' ? 'Contact Us' : 'Get Started'}
                </motion.button>

                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-0 hover:opacity-5 transition-opacity pointer-events-none`} />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400">
            All plans include a 14-day money-back guarantee. No questions asked.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Need a custom solution? <a href="/contact" className="text-primary-400 hover:text-primary-300">Contact us</a> for a personalized quote.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

