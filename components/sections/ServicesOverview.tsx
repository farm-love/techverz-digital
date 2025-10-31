'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import {
  ImageIcon,
  Video,
  Film,
  Share2,
  TrendingUp,
  Megaphone,
  Search,
  ArrowRight,
} from 'lucide-react';

const services = [
  {
    icon: ImageIcon,
    title: 'Photo Editing',
    description: 'Professional image enhancement and manipulation that brings your visuals to life',
    gradient: 'from-blue-500 to-cyan-500',
    href: '/services#photo-editing',
  },
  {
    icon: Video,
    title: 'Video Editing',
    description: 'Cinematic video production and post-production for compelling storytelling',
    gradient: 'from-purple-500 to-pink-500',
    href: '/services#video-editing',
  },
  {
    icon: Film,
    title: 'Reels Creation',
    description: 'Engaging short-form content optimized for social media platforms',
    gradient: 'from-orange-500 to-red-500',
    href: '/services#reels',
  },
  {
    icon: Share2,
    title: 'Social Media Management',
    description: 'Complete social media strategy and execution for brand growth',
    gradient: 'from-green-500 to-emerald-500',
    href: '/services#social-media',
  },
  {
    icon: TrendingUp,
    title: 'Social Media Reach',
    description: 'Organic and paid growth strategies to expand your audience',
    gradient: 'from-indigo-500 to-purple-500',
    href: '/services#reach',
  },
  {
    icon: Megaphone,
    title: 'Ad Campaigns',
    description: 'ROI-focused advertising campaigns across all major platforms',
    gradient: 'from-pink-500 to-rose-500',
    href: '/services#ads',
  },
  {
    icon: Search,
    title: 'SEO Marketing',
    description: 'Search engine optimization and content strategy for visibility',
    gradient: 'from-yellow-500 to-orange-500',
    href: '/services#seo',
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const Icon = service.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={service.href}>
        <motion.div
          whileHover={{ scale: 1.05, y: -10 }}
          className="group relative h-full p-8 glass rounded-2xl cursor-pointer overflow-hidden"
        >
          {/* Gradient Background on Hover */}
          <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

          {/* Icon */}
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
            className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} p-3 mb-6 relative z-10`}
          >
            <Icon className="w-full h-full text-white" />
          </motion.div>

          {/* Content */}
          <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary-400 group-hover:to-accent-400 transition-all duration-300">
            {service.title}
          </h3>
          <p className="text-gray-400 mb-4 leading-relaxed">
            {service.description}
          </p>

          {/* Learn More Link */}
          <div className="flex items-center space-x-2 text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-sm font-semibold">Learn More</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </div>

          {/* Border Glow */}
          <div className={`absolute inset-0 border-2 border-transparent group-hover:border-gradient-to-br group-hover:${service.gradient} rounded-2xl opacity-0 group-hover:opacity-50 transition-opacity`} />
        </motion.div>
      </Link>
    </motion.div>
  );
}

export function ServicesOverview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(14,165,233,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(217,70,239,0.1),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 mb-4 rounded-full glass text-sm font-semibold text-primary-400"
          >
            Our Services
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-[var(--font-space-grotesk)]">
            Complete Digital{' '}
            <span className="gradient-text">Marketing Solutions</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            From stunning visuals to data-driven campaigns, we offer comprehensive services
            to elevate your brand's digital presence
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <Link href="/services">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 rounded-full font-semibold text-lg shadow-lg shadow-primary-500/50 hover:shadow-xl hover:shadow-primary-500/60 transition-all inline-flex items-center space-x-2"
            >
              <span>Explore All Services</span>
              <ArrowRight size={20} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

