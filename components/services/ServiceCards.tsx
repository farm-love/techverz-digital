'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  ImageIcon,
  Video,
  Film,
  Share2,
  TrendingUp,
  Megaphone,
  Search,
  Check,
  ChevronDown,
} from 'lucide-react';

const services = [
  {
    id: 'photo-editing',
    icon: ImageIcon,
    title: 'Photo Editing',
    tagline: 'Perfection in Every Pixel',
    description: 'Professional image enhancement and manipulation that brings your visuals to life with stunning clarity and creativity.',
    gradient: 'from-blue-500 to-cyan-500',
    features: [
      'Color correction and grading',
      'Background removal and replacement',
      'Product photo retouching',
      'Image restoration and enhancement',
      'Batch processing available',
      'Fast 24-48 hour turnaround',
    ],
    process: [
      'Upload your images',
      'Specify requirements',
      'Review & approve edits',
      'Download final files',
    ],
  },
  {
    id: 'video-editing',
    icon: Video,
    title: 'Video Editing',
    tagline: 'Cinematic Excellence',
    description: 'Professional video production and post-production services that create compelling stories and captivate your audience.',
    gradient: 'from-purple-500 to-pink-500',
    features: [
      'Professional color grading',
      'Motion graphics and VFX',
      'Sound design and mixing',
      'Multi-camera editing',
      'YouTube video optimization',
      '4K and HDR support',
    ],
    process: [
      'Share your footage',
      'Discuss vision & style',
      'Review draft edits',
      'Final delivery',
    ],
  },
  {
    id: 'reels',
    icon: Film,
    title: 'Reels Creation',
    tagline: 'Viral-Ready Content',
    description: 'Engaging short-form content optimized for Instagram Reels, TikTok, and YouTube Shorts that drives maximum engagement.',
    gradient: 'from-orange-500 to-red-500',
    features: [
      'Trending format adaptation',
      'Hook optimization',
      'Captions and subtitles',
      'Music and sound effects',
      'Platform-specific optimization',
      'Content strategy consulting',
    ],
    process: [
      'Content planning',
      'Filming & editing',
      'Review & revisions',
      'Scheduled posting',
    ],
  },
  {
    id: 'social-media',
    icon: Share2,
    title: 'Social Media Management',
    tagline: 'Complete Brand Management',
    description: 'Full-service social media management including content creation, posting, engagement, and community building.',
    gradient: 'from-green-500 to-emerald-500',
    features: [
      'Content calendar planning',
      'Daily posting and scheduling',
      'Community engagement',
      'Analytics and reporting',
      'Brand voice development',
      'Multi-platform management',
    ],
    process: [
      'Strategy consultation',
      'Content creation',
      'Posting & engagement',
      'Monthly reporting',
    ],
  },
  {
    id: 'reach',
    icon: TrendingUp,
    title: 'Social Media Reach',
    tagline: 'Grow Your Audience',
    description: 'Data-driven organic and paid growth strategies to expand your reach and build an engaged community.',
    gradient: 'from-indigo-500 to-purple-500',
    features: [
      'Audience analysis and targeting',
      'Hashtag strategy',
      'Collaboration opportunities',
      'Influencer partnerships',
      'Growth hacking techniques',
      'Engagement optimization',
    ],
    process: [
      'Audience research',
      'Strategy development',
      'Implementation',
      'Monitor & optimize',
    ],
  },
  {
    id: 'ads',
    icon: Megaphone,
    title: 'Ad Campaigns',
    tagline: 'Maximum ROI',
    description: 'Strategic advertising campaigns across Facebook, Instagram, Google, and LinkedIn designed for conversions.',
    gradient: 'from-pink-500 to-rose-500',
    features: [
      'Campaign strategy and planning',
      'Ad creative design',
      'A/B testing and optimization',
      'Budget management',
      'Conversion tracking',
      'Detailed performance reports',
    ],
    process: [
      'Goal setting',
      'Campaign setup',
      'Launch & monitor',
      'Optimize & scale',
    ],
  },
  {
    id: 'seo',
    icon: Search,
    title: 'SEO Marketing',
    tagline: 'Dominate Search Results',
    description: 'Comprehensive search engine optimization and content strategy to improve visibility and drive organic traffic.',
    gradient: 'from-yellow-500 to-orange-500',
    features: [
      'Technical SEO audit',
      'Keyword research and strategy',
      'On-page optimization',
      'Link building campaigns',
      'Content optimization',
      'Local SEO services',
    ],
    process: [
      'SEO audit',
      'Strategy development',
      'Implementation',
      'Track & report',
    ],
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = service.icon;

  return (
    <motion.div
      id={service.id}
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="scroll-mt-24"
    >
      <motion.div
        layout
        className="glass rounded-3xl overflow-hidden"
      >
        {/* Card Header */}
        <div className="p-8">
          <div className="flex items-start justify-between mb-6">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} p-3`}
            >
              <Icon className="w-full h-full text-white" />
            </motion.div>
            
            <motion.button
              onClick={() => setIsExpanded(!isExpanded)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-600 rounded-full text-sm font-semibold flex items-center space-x-2"
            >
              <span>{isExpanded ? 'Less Info' : 'More Info'}</span>
              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown size={16} />
              </motion.div>
            </motion.button>
          </div>

          <h3 className="text-3xl font-bold mb-2 text-white">
            {service.title}
          </h3>
          <p className={`text-sm font-semibold mb-4 bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}>
            {service.tagline}
          </p>
          <p className="text-gray-400 leading-relaxed">
            {service.description}
          </p>
        </div>

        {/* Expanded Content */}
        <motion.div
          initial={false}
          animate={{
            height: isExpanded ? 'auto' : 0,
            opacity: isExpanded ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <div className="px-8 pb-8 space-y-6">
            {/* Features */}
            <div>
              <h4 className="text-xl font-semibold text-white mb-4">Key Features</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {service.features.map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isExpanded ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start space-x-2"
                  >
                    <Check size={18} className={`text-primary-400 mt-1 flex-shrink-0`} />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Process */}
            <div>
              <h4 className="text-xl font-semibold text-white mb-4">Our Process</h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {service.process.map((step, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isExpanded ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: i * 0.1 }}
                    className="relative"
                  >
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white font-bold text-sm mb-2`}>
                      {i + 1}
                    </div>
                    <p className="text-sm text-gray-300">{step}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-3 bg-gradient-to-r ${service.gradient} rounded-xl font-semibold hover:shadow-lg transition-all`}
            >
              Get Started with {service.title}
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function ServiceCards() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="space-y-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

