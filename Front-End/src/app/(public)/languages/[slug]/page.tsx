import Link from 'next/link';
import { 
  ArrowRight, 
  Users, 
  BookOpen, 
  Clock, 
  Award,
  CheckCircle,
  Star,
  Play
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LanguagePageProps {
  params: {
    slug: string;
  };
}

export default async function LanguagePage({ params }: LanguagePageProps) {
  // Await params in Next.js 15+
  const { slug } = await params;
  
  // In a real app, this would fetch data based on slug
  const languageData: Record<string, any> = {
    spanish: {
      name: 'Spanish',
      flag: '🇪🇸',
      learners: '2.5M+',
      rating: 4.8,
      description: 'Master Spanish, one of the world\'s most spoken languages, with our comprehensive courses.',
      longDescription: 'Spanish is spoken by over 500 million people worldwide. Our courses cover everything from basic greetings to advanced business Spanish, with a focus on practical conversation skills.',
    },
    french: {
      name: 'French',
      flag: '🇫🇷',
      learners: '1.8M+',
      rating: 4.7,
      description: 'Learn the language of love and diplomacy with our expert-designed French courses.',
      longDescription: 'French is an official language in 29 countries. Our curriculum covers grammar, pronunciation, and cultural nuances to help you communicate confidently.',
    },
    // Add more languages as needed
  };

  const language = languageData[slug] || {
    name: slug ? slug.charAt(0).toUpperCase() + slug.slice(1) : 'Language',
    flag: '🌍',
    learners: '500K+',
    rating: 4.5,
    description: `Learn ${slug || 'this language'} with our comprehensive courses.`,
    longDescription: `Master ${slug || 'this language'} through interactive lessons and real-world practice.`,
  };

  const features = [
    'Interactive video lessons',
    'Native speaker audio',
    'Grammar explanations',
    'Vocabulary building',
    'Conversation practice',
    'Cultural insights',
    'Progress tracking',
    'Mobile app access',
  ];

  const courses = [
    {
      title: 'Beginner Course',
      level: 'A1-A2',
      lessons: 60,
      hours: 40,
      description: 'Start from scratch and build a solid foundation',
    },
    {
      title: 'Intermediate Course',
      level: 'B1-B2',
      lessons: 80,
      hours: 60,
      description: 'Expand your skills and gain confidence',
    },
    {
      title: 'Advanced Course',
      level: 'C1-C2',
      lessons: 100,
      hours: 80,
      description: 'Achieve fluency and master complex topics',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Student',
      content: 'The best language learning platform I\'ve used. The lessons are engaging and effective!',
      rating: 5,
    },
    {
      name: 'John D.',
      role: 'Professional',
      content: 'Helped me achieve fluency in just 6 months. Highly recommended!',
      rating: 5,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="text-6xl mb-6">{language.flag}</div>
              <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                Learn {language.name}
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                {language.description}
              </p>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-primary mr-2" />
                  <span className="font-medium">{language.learners} learners</span>
                </div>
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-500 mr-1" />
                  <span className="font-medium">{language.rating}/5</span>
                </div>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Link href="/register">
                  <Button size="lg" className="w-full sm:w-auto">
                    Start Learning Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 p-8">
                <div className="flex h-full flex-col justify-center space-y-6">
                  {features.slice(0, 4).map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3 rounded-lg bg-card p-4 shadow-sm">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight mb-6">
              Why Learn {language.name}?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              {language.longDescription}
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="bg-muted/50 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Course Levels
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Choose the right level for your current skills
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {courses.map((course, index) => (
              <div
                key={index}
                className="rounded-lg border bg-card p-6"
              >
                <div className="mb-4">
                  <div className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-2">
                    {course.level}
                  </div>
                  <h3 className="text-2xl font-bold">{course.title}</h3>
                </div>

                <p className="text-muted-foreground mb-6">
                  {course.description}
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm">
                    <BookOpen className="h-4 w-4 mr-2 text-primary" />
                    {course.lessons} lessons
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="h-4 w-4 mr-2 text-primary" />
                    {course.hours} hours of content
                  </div>
                  <div className="flex items-center text-sm">
                    <Award className="h-4 w-4 mr-2 text-primary" />
                    Certificate included
                  </div>
                </div>

                <Link href="/register">
                  <Button className="w-full">
                    Start This Course
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              What Our Students Say
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="rounded-lg border bg-card p-6"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Ready to Start Learning {language.name}?
            </h2>
            <p className="text-lg opacity-90 mb-8">
              Join thousands of learners and start your journey today
            </p>
            <Link href="/register">
              <Button size="lg" variant="secondary">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
