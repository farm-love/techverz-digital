import { ContactHero } from '@/components/contact/ContactHero';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactInfo } from '@/components/contact/ContactInfo';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | TECHVERZ Digital Agency',
  description: 'Get in touch with TECHVERZ Digital Agency. Let\'s discuss how we can transform your brand\'s digital presence.',
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <div className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </div>
    </>
  );
}

