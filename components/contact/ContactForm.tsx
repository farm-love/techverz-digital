'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowRight, ArrowLeft, Check, Sparkles } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(1, 'Please select a service'),
  budget: z.string().min(1, 'Please select a budget range'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof formSchema>;

const services = [
  'Photo Editing',
  'Video Editing',
  'Reels Creation',
  'Social Media Management',
  'Social Media Reach',
  'Ad Campaigns',
  'SEO Marketing',
  'Full Package',
];

const budgets = [
  'Under $1,000',
  '$1,000 - $2,500',
  '$2,500 - $5,000',
  '$5,000 - $10,000',
  '$10,000+',
  'Not sure yet',
];

export function ContactForm() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    watch,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('Form data:', data);
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const nextStep = async () => {
    let fieldsToValidate: (keyof FormData)[] = [];
    
    if (step === 1) {
      fieldsToValidate = ['name', 'email', 'phone', 'company'];
    } else if (step === 2) {
      fieldsToValidate = ['service', 'budget'];
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-3xl p-8 md:p-12 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center"
        >
          <Check size={40} className="text-white" />
        </motion.div>
        <h3 className="text-3xl font-bold text-white mb-4">Thank You!</h3>
        <p className="text-gray-300 mb-8">
          We've received your message and will get back to you within 24 hours.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setIsSuccess(false);
            setStep(1);
          }}
          className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 rounded-full font-semibold"
        >
          Send Another Message
        </motion.button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="glass rounded-3xl p-8 md:p-12"
    >
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">Step {step} of 3</span>
          <span className="text-sm text-gray-400">{Math.round((step / 3) * 100)}%</span>
        </div>
        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary-600 to-accent-600"
            initial={{ width: 0 }}
            animate={{ width: `${(step / 3) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <AnimatePresence mode="wait">
          {/* Step 1: Personal Info */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Tell us about yourself</h3>
              
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Full Name *
                </label>
                <input
                  {...register('name')}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Email Address *
                </label>
                <input
                  {...register('email')}
                  type="email"
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Phone Number
                </label>
                <input
                  {...register('phone')}
                  type="tel"
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Company Name
                </label>
                <input
                  {...register('company')}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="Your Company"
                />
              </div>
            </motion.div>
          )}

          {/* Step 2: Service Selection */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-white mb-6">What can we help you with?</h3>
              
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-3">
                  Service Interested In *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {services.map((service) => (
                    <label
                      key={service}
                      className={`relative flex items-center p-4 glass rounded-xl cursor-pointer transition-all hover:bg-white/10 ${
                        watch('service') === service ? 'bg-primary-600/20 border border-primary-500' : ''
                      }`}
                    >
                      <input
                        {...register('service')}
                        type="radio"
                        value={service}
                        className="sr-only"
                      />
                      <span className="text-sm text-white">{service}</span>
                      {watch('service') === service && (
                        <Check size={16} className="absolute top-2 right-2 text-primary-400" />
                      )}
                    </label>
                  ))}
                </div>
                {errors.service && (
                  <p className="text-red-400 text-sm mt-2">{errors.service.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-3">
                  Budget Range *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {budgets.map((budget) => (
                    <label
                      key={budget}
                      className={`relative flex items-center p-4 glass rounded-xl cursor-pointer transition-all hover:bg-white/10 ${
                        watch('budget') === budget ? 'bg-primary-600/20 border border-primary-500' : ''
                      }`}
                    >
                      <input
                        {...register('budget')}
                        type="radio"
                        value={budget}
                        className="sr-only"
                      />
                      <span className="text-sm text-white">{budget}</span>
                      {watch('budget') === budget && (
                        <Check size={16} className="absolute top-2 right-2 text-primary-400" />
                      )}
                    </label>
                  ))}
                </div>
                {errors.budget && (
                  <p className="text-red-400 text-sm mt-2">{errors.budget.message}</p>
                )}
              </div>
            </motion.div>
          )}

          {/* Step 3: Message */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Tell us about your project</h3>
              
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Project Details *
                </label>
                <textarea
                  {...register('message')}
                  rows={8}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors resize-none"
                  placeholder="Tell us about your goals, challenges, and what you're looking to achieve..."
                />
                {errors.message && (
                  <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              <div className="glass rounded-xl p-4">
                <p className="text-sm text-gray-400">
                  💡 <strong className="text-white">Tip:</strong> The more details you provide,
                  the better we can understand your needs and provide an accurate quote.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-8">
          {step > 1 ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={prevStep}
              className="px-6 py-3 glass rounded-full font-semibold flex items-center space-x-2 hover:bg-white/10 transition-all"
            >
              <ArrowLeft size={20} />
              <span>Back</span>
            </motion.button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={nextStep}
              className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 rounded-full font-semibold flex items-center space-x-2 shadow-lg shadow-primary-500/50"
            >
              <span>Next</span>
              <ArrowRight size={20} />
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 rounded-full font-semibold flex items-center space-x-2 shadow-lg shadow-primary-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <span>Sending...</span>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Sparkles size={20} />
                  </motion.div>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <ArrowRight size={20} />
                </>
              )}
            </motion.button>
          )}
        </div>
      </form>
    </motion.div>
  );
}

