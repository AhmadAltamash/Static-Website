import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  GraduationCap, 
  Globe, 
  BookOpen, 
  Users, 
  Award, 
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { ImageSlider } from '@/components/landing/ImageSlider';
import { Testimonials } from '@/components/testimonials';
import { FloatingParticles } from '@/components/FloatingParticles';

export const metadata: Metadata = {
  title: 'SD Language Nexus - India\'s Leading Language Learning Institute | Indore',
  description: 'Expert-led training in 10+ global languages. Prepare for IELTS, DELE, HSK, JLPT, TOPIK certifications. Located in Indore, Madhya Pradesh. Beginner to advanced levels with flexible schedules.',
  keywords: 'language learning, language institute Indore, IELTS preparation, foreign language courses, German classes, French classes, Spanish classes, Japanese classes, Korean classes, Mandarin classes, study abroad, language certification',
  openGraph: {
    title: 'SD Language Nexus - India\'s Leading Language Learning Institute',
    description: 'Expert-led training in 10+ global languages with international certifications',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function HomePage() {
  const features = [
    {
      icon: Globe,
      title: 'Multiple Languages',
      description: 'Access content in various foreign languages with dedicated pages for each language.',
    },
    {
      icon: GraduationCap,
      title: 'Expert Instructors',
      description: 'Learn from native speakers and certified language instructors.',
    },
    {
      icon: BookOpen,
      title: 'Interactive Courses',
      description: 'Engage with interactive lessons, quizzes, and real-world scenarios.',
    },
    {
      icon: Users,
      title: 'Community Learning',
      description: 'Connect with fellow learners and practice together.',
    },
    {
      icon: Award,
      title: 'Certifications',
      description: 'Earn recognized certificates upon course completion.',
    },
    {
      icon: TrendingUp,
      title: 'Track Progress',
      description: 'Monitor your learning journey with detailed analytics.',
    },
  ];

  const languages = [
    { name: 'Spanish', learners: '2.5M+', flag: '🇪🇸' },
    { name: 'French', learners: '1.8M+', flag: '🇫🇷' },
    { name: 'German', learners: '1.2M+', flag: '🇩🇪' },
    { name: 'Japanese', learners: '1.5M+', flag: '🇯🇵' },
    { name: 'Mandarin', learners: '2.1M+', flag: '🇨🇳' },
    { name: 'Italian', learners: '900K+', flag: '🇮🇹' },
  ];

  const benefits = [
    'Learn at your own pace',
    'Access from any device',
    'Lifetime course access',
    'Interactive exercises',
    'Real-world conversations',
    'Progress tracking',
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Image Slider */}
      <ImageSlider />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background py-20 md:py-32">
        <FloatingParticles />
        <div className="container mx-auto px-4 relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary animate-fade-in-up animate-bounce-slow">
              🎉 India's Leading Language Institute
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in-up animate-delay-100">
              Master Any Language
              <span className="block text-primary bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent animate-gradient">
                From Anywhere
              </span>
            </h1>
            <p className="mb-8 text-lg text-muted-foreground md:text-xl animate-fade-in-up animate-delay-200">
              Expert-led training in 10+ global languages. Prepare for IELTS, DELE, HSK, JLPT, TOPIK certifications.
              Start your journey today and unlock global opportunities.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center animate-fade-in-up animate-delay-300">
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto group shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  Start Learning Free
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/languages">
                <Button size="lg" variant="outline" className="w-full sm:w-auto hover:scale-105 transition-all duration-300 hover:border-primary hover:text-primary">
                  Explore Languages
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute left-0 top-0 -z-10 h-full w-full">
          <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl animate-pulse-slow" />
          <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl animate-pulse-slow animate-delay-1000" />
          <div className="absolute left-1/2 top-1/2 h-64 w-64 rounded-full bg-primary/3 blur-3xl animate-pulse-slow animate-delay-500" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y bg-muted/50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center group animate-fade-in-up">
              <div className="text-3xl font-bold text-primary md:text-4xl group-hover:scale-110 transition-transform duration-300">
                10+
              </div>
              <div className="mt-2 text-sm text-muted-foreground">Languages Offered</div>
            </div>
            <div className="text-center group animate-fade-in-up animate-delay-100">
              <div className="text-3xl font-bold text-primary md:text-4xl group-hover:scale-110 transition-transform duration-300">
                <Sparkles className="inline h-8 w-8 mb-1" />
              </div>
              <div className="mt-2 text-sm text-muted-foreground">Expert Instructors</div>
            </div>
            <div className="text-center group animate-fade-in-up animate-delay-200">
              <div className="text-3xl font-bold text-primary md:text-4xl group-hover:scale-110 transition-transform duration-300">
                24/7
              </div>
              <div className="mt-2 text-sm text-muted-foreground">Support Available</div>
            </div>
            <div className="text-center group animate-fade-in-up animate-delay-300">
              <div className="text-3xl font-bold text-primary md:text-4xl group-hover:scale-110 transition-transform duration-300">
                100%
              </div>
              <div className="mt-2 text-sm text-muted-foreground">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="mx-auto max-w-2xl text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Why Choose SD Language Nexus?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Everything you need to master a new language in one platform
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg border bg-card p-6 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-2 hover:border-primary/50 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors duration-300" />
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-semibold group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Languages */}
      <section className="bg-muted/50 py-20 md:py-32 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/20 via-transparent to-primary/10 animate-gradient-shift" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="mx-auto max-w-2xl text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Popular Languages
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Choose from our most popular language courses
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {languages.map((language, index) => (
              <Link
                key={index}
                href={`/languages/${language.name.toLowerCase()}`}
                className="group relative overflow-hidden rounded-lg border bg-card p-6 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:border-primary hover:-translate-y-1 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">{language.flag}</div>
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{language.name}</h3>
                    <p className="text-sm text-muted-foreground">{language.learners} learners</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary group-hover:scale-110" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/languages">
              <Button size="lg" variant="outline">
                View All Languages
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl animate-pulse-slow" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="animate-fade-in-up">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Learn Your Way
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Our platform is designed to adapt to your learning style and schedule.
                Whether you're a beginner or advanced learner, we have the perfect course for you.
              </p>
              <div className="mt-8 space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/register">
                  <Button size="lg">
                    Get Started Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative animate-fade-in-up animate-delay-200">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 p-8 hover:shadow-2xl transition-all duration-500">
                <div className="flex h-full flex-col justify-center space-y-6">
                  <div className="rounded-lg bg-card p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up">
                    <div className="mb-2 text-sm font-medium text-muted-foreground">Current Streak</div>
                    <div className="text-3xl font-bold text-primary">15 Days 🔥</div>
                  </div>
                  <div className="rounded-lg bg-card p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up animate-delay-100">
                    <div className="mb-2 text-sm font-medium text-muted-foreground">Words Learned</div>
                    <div className="text-3xl font-bold text-primary">1,247</div>
                  </div>
                  <div className="rounded-lg bg-card p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up animate-delay-200">
                    <div className="mb-2 text-sm font-medium text-muted-foreground">Lessons Completed</div>
                    <div className="text-3xl font-bold text-primary">42/60</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* CTA Section */}
      <section className="bg-primary py-20 text-primary-foreground relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white/20 via-transparent to-white/20 animate-slide-right" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="mx-auto max-w-3xl text-center animate-fade-in-up">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Ready to Start Your Language Journey?
            </h2>
            <p className="mt-4 text-lg opacity-90">
              Join millions of learners worldwide and unlock new opportunities
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/register">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  Create Free Account
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
