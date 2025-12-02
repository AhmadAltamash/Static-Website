import type { Metadata } from 'next';
import { Mail, Phone, MapPin, MessageSquare, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactForm } from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us - SD Language Nexus | Get in Touch | Indore',
  description: 'Contact SD Language Nexus for language course inquiries. Located at 78 Vijay Nagar, Indore. Call +91 7389933885 or email info@sdlanguagenexus.com. Available 24/7.',
  keywords: 'contact SD Language Nexus, language institute contact, Indore language courses, language learning inquiry, course enrollment',
  openGraph: {
    title: 'Contact SD Language Nexus',
    description: 'Get in touch with us for language learning inquiries. Available 24/7',
    type: 'website',
  },
};

export default function ContactPage() {

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      content: 'info@sdlanguagenexus.com',
      description: 'We\'ll respond within 24 hours',
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: '+91 7389933885',
      description: 'Available 24 * 7',
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      content: '78 Vijay Nagar, Indore',
      description: 'Madhya Pradesh, India',
    },
  ];

  const faqs = [
    {
      question: 'How do I get started?',
      answer: 'Contact us to schedule a free consultation and choose the language program that fits your goals.',
    },
    {
      question: 'What languages do you offer?',
      answer: 'We offer 10+ languages including Spanish, French, German, Japanese, Korean, Mandarin, and more.',
    },
    {
      question: 'Do you offer certification preparation?',
      answer: 'Yes! We prepare students for IELTS, DELE, HSK, JLPT, TOPIK, and other international certifications.',
    },
    {
      question: 'What are your class timings?',
      answer: 'We offer flexible schedules with both weekday and weekend batches. Contact us for current batch timings.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Get in Touch
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-3">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="rounded-lg border bg-card p-6 text-center"
              >
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <info.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{info.title}</h3>
                <p className="font-medium text-primary mb-1">{info.content}</p>
                <p className="text-sm text-muted-foreground">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & FAQ */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Contact Form */}
            <ContactForm />

            {/* FAQ Section */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold tracking-tight mb-2">
                  Frequently Asked Questions
                </h2>
                <p className="text-muted-foreground">
                  Quick answers to common questions
                </p>
              </div>

              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="rounded-lg border bg-card p-6"
                  >
                    <div className="flex items-start space-x-3">
                      <HelpCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-semibold mb-2">{faq.question}</h3>
                        <p className="text-sm text-muted-foreground">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-lg border bg-muted/50 p-6">
                <MessageSquare className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Need More Help?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Check out our comprehensive help center for detailed guides and tutorials.
                </p>
                <Button variant="outline" className="w-full">
                  Visit Help Center
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Hours */}
      <section className="bg-muted/50 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold tracking-tight mb-4">
              Business Hours
            </h2>
            <div className="rounded-lg border bg-card p-8">
              <h3 className="font-semibold mb-2 text-xl">Available 24 * 7</h3>
              <p className="text-muted-foreground mb-4">We're here to help you anytime</p>
              <p className="text-lg font-medium text-primary">Contact us via phone, email, or WhatsApp</p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <a 
                  href="https://wa.me/message/NLULIYY4RMBEF1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-md bg-green-600 px-6 py-3 text-sm font-medium text-white hover:bg-green-700"
                >
                  <MessageSquare className="mr-2 h-4 w-4" />
                  WhatsApp Us
                </a>
                <a 
                  href="tel:+917389933885"
                  className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
