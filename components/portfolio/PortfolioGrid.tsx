'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { Play, X, ArrowRight, TrendingUp, Eye, Heart } from 'lucide-react';

const categories = ['All', 'Photo Editing', 'Video Editing', 'Reels', 'Social Media', 'Ads', 'SEO'];

const portfolioItems = [
  {
    id: 1,
    title: 'E-Commerce Brand Launch',
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
    tags: ['Instagram', 'TikTok', 'Content Strategy'],
    stats: { views: '2.5M', engagement: '45%', roi: '350%' },
    description: 'Complete social media launch campaign for a new e-commerce brand, resulting in 10K followers in the first month.',
    challenge: 'Launch a new brand with zero social presence in a competitive market.',
    solution: 'Created a comprehensive content strategy with daily posts, reels, and stories featuring user-generated content and influencer partnerships.',
    results: ['2.5M total views', '45% engagement rate', '350% ROI on ad spend', '10K followers in 30 days'],
  },
  {
    id: 2,
    title: 'Product Photography Campaign',
    category: 'Photo Editing',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop',
    tags: ['Retouching', 'Color Grading', 'Studio Photography'],
    stats: { images: '200+', quality: 'Premium', turnaround: '2 weeks' },
    description: 'Professional product photography and editing for luxury watch brand.',
    challenge: 'Create premium product images that showcase intricate details and luxury appeal.',
    solution: 'High-end studio photography with advanced retouching, color grading, and composition optimization.',
    results: ['200+ edited images', '100% client satisfaction', '40% increase in online sales', 'Featured in major publications'],
  },
  {
    id: 3,
    title: 'Viral Reels Campaign',
    category: 'Reels',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&h=600&fit=crop',
    tags: ['Instagram Reels', 'TikTok', 'Viral Content'],
    stats: { views: '5M+', shares: '150K', growth: '280%' },
    description: 'Series of viral reels for fitness brand that dominated social media algorithms.',
    challenge: 'Stand out in oversaturated fitness content market and go viral.',
    solution: 'Trend-jacking strategy with unique twists, hook optimization, and strategic posting times.',
    results: ['5M+ total views', '150K shares', '280% follower growth', 'Multiple features by Instagram'],
  },
  {
    id: 4,
    title: 'SEO Transformation',
    category: 'SEO',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    tags: ['Technical SEO', 'Content Strategy', 'Link Building'],
    stats: { traffic: '+420%', ranking: 'Top 3', conversions: '+250%' },
    description: 'Complete SEO overhaul for SaaS company resulting in massive organic growth.',
    challenge: 'Improve search visibility in highly competitive SaaS market.',
    solution: 'Technical SEO audit, comprehensive keyword strategy, quality content creation, and strategic link building.',
    results: ['420% increase in organic traffic', 'Top 3 rankings for primary keywords', '250% more conversions', '300+ quality backlinks'],
  },
  {
    id: 5,
    title: 'Facebook Ad Campaign',
    category: 'Ads',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&h=600&fit=crop',
    tags: ['Facebook Ads', 'Conversion Optimization', 'A/B Testing'],
    stats: { roas: '8.5x', conversions: '2,500+', cpa: '$12' },
    description: 'High-converting Facebook ad campaign for online course launch.',
    challenge: 'Achieve profitable ROAS for high-ticket online course in competitive education niche.',
    solution: 'Data-driven ad creative testing, audience segmentation, and conversion funnel optimization.',
    results: ['8.5x ROAS', '2,500+ course enrollments', '$12 CPA', '45% conversion rate on landing page'],
  },
  {
    id: 6,
    title: 'Brand Video Production',
    category: 'Video Editing',
    image: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=800&h=600&fit=crop',
    tags: ['Corporate Video', 'Motion Graphics', 'Storytelling'],
    stats: { duration: '3 min', views: '500K+', engagement: '68%' },
    description: 'Cinematic brand video for tech startup that went viral on LinkedIn.',
    challenge: 'Create compelling brand story that resonates with B2B audience.',
    solution: 'Professional filming, cinematic editing, custom motion graphics, and emotional storytelling.',
    results: ['500K+ views on LinkedIn', '68% completion rate', 'Featured in industry publications', '300+ qualified leads'],
  },
  {
    id: 7,
    title: 'Instagram Growth Campaign',
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=800&h=600&fit=crop',
    tags: ['Instagram Growth', 'Content Strategy', 'Influencer Marketing'],
    stats: { growth: '500%', followers: '50K+', engagement: '12%' },
    description: 'Organic Instagram growth for fashion boutique from 10K to 50K followers.',
    challenge: 'Grow Instagram following organically in saturated fashion niche.',
    solution: 'Consistent content calendar, hashtag strategy, engagement pods, and micro-influencer collaborations.',
    results: ['500% follower growth', '12% engagement rate', '50K+ followers in 6 months', '2x website traffic'],
  },
  {
    id: 8,
    title: 'Before/After Transformation',
    category: 'Photo Editing',
    image: 'https://images.unsplash.com/photo-1542744173-05336fcc7ad4?w=800&h=600&fit=crop',
    tags: ['Photo Restoration', 'Advanced Retouching', 'Color Correction'],
    stats: { images: '50+', satisfaction: '100%', complexity: 'High' },
    description: 'Complex photo restoration and enhancement project for real estate company.',
    challenge: 'Transform poorly lit and staged property photos into magazine-quality images.',
    solution: 'Advanced editing techniques including sky replacement, lighting enhancement, and object removal.',
    results: ['50+ properties enhanced', 'Properties sold 40% faster', '100% client satisfaction', 'Increased listing inquiries by 65%'],
  },
];

function PortfolioItem({ item, onClick }: { item: typeof portfolioItems[0]; onClick: () => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl cursor-pointer h-[400px]"
    >
      {/* Image */}
      <div className="relative w-full h-full">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <span className="inline-block w-fit px-3 py-1 rounded-full glass text-xs font-semibold text-primary-400 mb-3">
          {item.category}
        </span>
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary-400 group-hover:to-accent-400 transition-all">
          {item.title}
        </h3>
        <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity">
          {item.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity">
          {item.tags.slice(0, 3).map((tag, i) => (
            <span key={i} className="text-xs px-2 py-1 bg-white/10 rounded-full text-gray-300">
              {tag}
            </span>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="flex items-center space-x-4 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
          {Object.entries(item.stats).slice(0, 2).map(([key, value], i) => (
            <div key={i} className="flex items-center space-x-1">
              <span className="text-gray-400 capitalize">{key}:</span>
              <span className="text-white font-semibold">{value}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center space-x-2 text-primary-400 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-sm font-semibold">View Case Study</span>
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* Play Icon for Video Items */}
      {(item.category === 'Video Editing' || item.category === 'Reels') && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
          >
            <Play size={28} className="text-white ml-1" fill="white" />
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}

function CaseStudyModal({ item, onClose }: { item: typeof portfolioItems[0] | null; onClose: () => void }) {
  if (!item) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.9, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 50 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl glass rounded-3xl p-8 my-8"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-all"
          >
            <X size={20} />
          </button>

          {/* Hero Image */}
          <div className="relative w-full h-[300px] rounded-2xl overflow-hidden mb-8">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="inline-block px-3 py-1 rounded-full glass text-xs font-semibold text-primary-400 mb-2">
                {item.category}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                {item.title}
              </h2>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {Object.entries(item.stats).map(([key, value], i) => (
              <div key={i} className="glass rounded-xl p-4 text-center">
                <div className="text-2xl font-bold gradient-text mb-1">{value}</div>
                <div className="text-sm text-gray-400 capitalize">{key}</div>
              </div>
            ))}
          </div>

          {/* Content Sections */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center mr-3">
                  <TrendingUp size={18} />
                </span>
                Challenge
              </h3>
              <p className="text-gray-300 leading-relaxed">{item.challenge}</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mr-3">
                  <Eye size={18} />
                </span>
                Solution
              </h3>
              <p className="text-gray-300 leading-relaxed">{item.solution}</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mr-3">
                  <Heart size={18} />
                </span>
                Results
              </h3>
              <ul className="space-y-2">
                {item.results.map((result, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <span className="text-primary-400 mt-1">✓</span>
                    <span className="text-gray-300">{result}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-3">Technologies & Methods</h3>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 glass rounded-full text-sm text-gray-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full mt-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-all"
          >
            Start Your Success Story
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function PortfolioGrid() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState<typeof portfolioItems[0] | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const filteredItems = selectedCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <>
      <section ref={ref} className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg shadow-primary-500/50'
                    : 'glass hover:bg-white/10 text-gray-300'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Portfolio Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <PortfolioItem
                  key={item.id}
                  item={item}
                  onClick={() => setSelectedItem(item)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Case Study Modal */}
      {selectedItem && (
        <CaseStudyModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </>
  );
}

