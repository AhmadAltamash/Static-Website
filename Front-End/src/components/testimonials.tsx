'use client';

import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, Play, Pause, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Testimonial {
  name: string;
  role: string;
  image?: string;
  content: string;
  rating: number;
  language: string;
  flag: string;
  duration: string;
  achievement: string;
}

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const testimonials: Testimonial[] = [
    {
      name: 'Priya Sharma',
      role: 'Software Engineer',
      content: 'SD Language Nexus transformed my language learning journey! From basic greetings to professional fluency in just 6 months. The immersive methodology and cultural context made learning German feel natural and enjoyable.',
      rating: 5,
      language: 'German',
      flag: '🇩🇪',
      duration: '6 months',
      achievement: 'Cleared Goethe B2 Exam',
    },
    {
      name: 'Rahul Verma',
      role: 'Business Analyst',
      content: 'The Japanese course exceeded all expectations! Native instructors, real-world scenarios, and cultural immersion helped me not just learn the language, but truly understand Japanese business etiquette.',
      rating: 5,
      language: 'Japanese',
      flag: '🇯🇵',
      duration: '8 months',
      achievement: 'JLPT N3 Certified',
    },
    {
      name: 'Anita Desai',
      role: 'Medical Student',
      content: 'As a medical student preparing for studies in France, the DELF-focused curriculum was perfect. The medical French module was incredibly helpful for hospital interactions and academic presentations.',
      rating: 5,
      language: 'French',
      flag: '🇫🇷',
      duration: '7 months',
      achievement: 'DELF B2 Achieved',
    },
    {
      name: 'Vikram Singh',
      role: 'IT Professional',
      content: 'Learning Spanish revolutionized my client interactions! The business Spanish modules and Latin American cultural insights helped me build stronger relationships with our South American partners.',
      rating: 5,
      language: 'Spanish',
      flag: '🇪🇸',
      duration: '5 months',
      achievement: 'Business Fluency',
    },
    {
      name: 'Meera Patel',
      role: 'Travel Blogger',
      content: 'The Korean course was an absolute delight! Learning through K-drama dialogues and K-pop lyrics made the process so engaging. I can now confidently navigate Seoul and connect with locals authentically.',
      rating: 5,
      language: 'Korean',
      flag: '🇰🇷',
      duration: '9 months',
      achievement: 'TOPIK Level 3',
    },
    {
      name: 'Arjun Reddy',
      role: 'Entrepreneur',
      content: 'Mandarin opened new business horizons in China! The HSK preparation was thorough, but the real value was in learning business negotiation skills and understanding Chinese corporate culture.',
      rating: 5,
      language: 'Mandarin',
      flag: '🇨🇳',
      duration: '11 months',
      achievement: 'HSK 5 Certified',
    },
  ];

  useEffect(() => {
    if (isPaused) return;
    
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length, isPaused]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const toggleAutoplay = () => {
    setIsPaused(!isPaused);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-6xl animate-float">🗣️</div>
        <div className="absolute top-20 right-20 text-5xl animate-float-delayed">🌍</div>
        <div className="absolute bottom-20 left-1/4 text-4xl animate-float-slower">💬</div>
        <div className="absolute bottom-10 right-1/3 text-6xl animate-float">🎓</div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Globe className="h-4 w-4" />
            Trusted by 10,000+ Language Learners
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Success Stories That Inspire
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands of students who transformed their lives through language learning
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Main Testimonial Card */}
          <div className="relative rounded-2xl border-2 bg-card p-8 md:p-12 shadow-2xl hover-lift transition-all duration-300 group">
            {/* Gradient Border Effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/10 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <Quote className="absolute top-6 left-6 h-12 w-12 text-primary/20 animate-pulse-slow" />
            
            <div className="relative">
              {/* Header with Language Flag and Rating */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{currentTestimonial.flag}</div>
                  <div>
                    <div className="font-bold text-lg text-foreground">{currentTestimonial.language}</div>
                    <div className="text-sm text-muted-foreground">{currentTestimonial.duration} • {currentTestimonial.achievement}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-500 fill-yellow-500 animate-scale-in" style={{ animationDelay: `${i * 100}ms` }} />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-foreground">5.0</span>
                </div>
              </div>

              {/* Content */}
              <blockquote className="text-center mb-8">
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed italic bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                  "{currentTestimonial.content}"
                </p>
              </blockquote>

              {/* Author */}
              <div className="flex flex-col items-center">
                <div className="relative mb-4">
                  <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary to-primary/60 p-0.5">
                    <div className="h-full w-full rounded-full bg-background flex items-center justify-center text-lg font-bold text-primary">
                      {currentTestimonial.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-green-500 rounded-full p-1.5 border-2 border-background">
                    <div className="h-3 w-3 bg-white rounded-full" />
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="font-bold text-lg text-foreground">{currentTestimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{currentTestimonial.role}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={goToPrevious}
              className="bg-background border-2 rounded-full p-3 shadow-lg hover:bg-accent hover:border-primary/50 transition-all duration-300 hover-lift group"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5 group-hover:scale-110 transition-transform" />
            </button>

            {/* Enhanced Dots with Autoplay */}
            <div className="flex items-center gap-4 bg-background/80 backdrop-blur-sm border rounded-2xl px-4 py-2">
              <button
                onClick={toggleAutoplay}
                className="text-muted-foreground hover:text-foreground transition-colors p-1"
                aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
              >
                {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`relative transition-all duration-300 ${
                      index === currentIndex
                        ? 'w-8 bg-primary'
                        : 'w-2 bg-gray-300 hover:bg-gray-400'
                    } h-2 rounded-full overflow-hidden`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  >
                    {index === currentIndex && !isPaused && (
                      <div 
                        className="absolute top-0 left-0 h-full bg-primary/80 rounded-full"
                        style={{ animation: 'gradient-move 5s linear infinite' }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={goToNext}
              className="bg-background border-2 rounded-full p-3 shadow-lg hover:bg-accent hover:border-primary/50 transition-all duration-300 hover-lift group"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5 group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>

        {/* Enhanced Testimonials Grid */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-center mb-12 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            More Success Stories
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="relative rounded-xl border bg-card p-6 hover:shadow-xl transition-all duration-300 hover-lift group cursor-pointer"
                onClick={() => setCurrentIndex(index)}
              >
                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{testimonial.flag}</div>
                      <div>
                        <div className="font-semibold text-foreground">{testimonial.language}</div>
                        <div className="text-xs text-muted-foreground">{testimonial.duration}</div>
                      </div>
                    </div>
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3 italic">
                    "{testimonial.content}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t border-border">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-xs font-bold text-primary">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-foreground">{testimonial.name}</div>
                      <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}