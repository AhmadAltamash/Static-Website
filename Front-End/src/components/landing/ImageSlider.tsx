'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Globe, BookOpen, MessageCircle, GraduationCap, Award, Users, TrendingUp, Sparkles } from 'lucide-react';

export function ImageSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused] = useState(false);

  const slides = [
    {
      title: 'Learn Languages Naturally',
      description: 'Master any language with our innovative teaching methods',
      gradient: 'from-blue-600 to-purple-600',
      icon: Globe,
    },
    {
      title: 'Interactive Learning Experience',
      description: 'Engage with native speakers and real-world scenarios',
      gradient: 'from-purple-600 to-pink-600',
      icon: MessageCircle,
    },
    {
      title: 'Achieve Fluency Faster',
      description: 'Join millions of successful learners worldwide',
      gradient: 'from-pink-600 to-orange-600',
      icon: BookOpen,
    },
    {
      title: 'Expert-Designed Courses',
      description: 'Learn from certified instructors and language experts',
      gradient: 'from-orange-600 to-red-600',
      icon: GraduationCap,
    },
  ];

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length, isPaused]);

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Floating icons for background
  const floatingIcons = [
    { Icon: Globe, size: 80, top: '10%', left: '10%', delay: 0 },
    { Icon: BookOpen, size: 60, top: '20%', right: '15%', delay: 0.5 },
    { Icon: MessageCircle, size: 70, bottom: '25%', left: '20%', delay: 1 },
    { Icon: GraduationCap, size: 50, bottom: '15%', right: '25%', delay: 1.5 },
    { Icon: Award, size: 55, top: '40%', left: '5%', delay: 2 },
    { Icon: Users, size: 65, top: '60%', right: '10%', delay: 2.5 },
    { Icon: TrendingUp, size: 45, bottom: '40%', right: '5%', delay: 3 },
    { Icon: Sparkles, size: 40, top: '30%', right: '30%', delay: 3.5 },
  ];

  return (
    <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden group bg-transparent">
      {/* Base attractive background for light theme */}
      <div className="absolute inset-0 from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Animated mesh gradient */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-200/40 via-purple-200/40 to-pink-200/40 dark:from-blue-900/20 dark:via-purple-900/20 dark:to-pink-900/20 animate-gradient-shift" />
        </div>
        {/* Dot pattern */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }} />
      </div>

      {/* Slides */}
      {slides.map((slide, index) => {
        const IconComponent = slide.icon;
        return (
          <div
            key={index}
            className={`absolute inset-0 bg-red transition-all duration-700 ease-smooth ${index === currentSlide
              ? 'opacity-100 translate-x-0'
              : index < currentSlide
                ? 'opacity-0 -translate-x-full'
                : 'opacity-0 translate-x-full'
              }`}
          >
            <div className={`w-full h-full relative overflow-hidden`}>
              {/* Main gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient}`} />
              {/* Animated Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent animate-gradient-shift" />

              {/* Rotating Icons Background */}
              <div className="absolute inset-0 opacity-15">
                {floatingIcons.map((item, idx) => {
                  const { Icon, size, top, left, right, bottom, delay } = item;
                  const style: React.CSSProperties = {
                    top,
                    left,
                    right,
                    bottom,
                    animationDelay: `${delay}s`,
                  };
                  return (
                    <div
                      key={idx}
                      className="absolute animate-rotate-slow"
                      style={style}
                    >
                      <Icon
                        className="text-white animate-float"
                        size={size}
                        style={{ animationDelay: `${delay * 0.5}s` }}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Floating Animated Shapes */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/30 rounded-full animate-float-slow blur-sm" />
                <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-white/20 rounded-full animate-float-slow blur-sm" style={{ animationDelay: '1s' }} />
                <div className="absolute top-1/3 right-1/3 w-16 h-16 bg-white/25 rounded-full animate-float-slow blur-sm" style={{ animationDelay: '2s' }} />
                <div className="absolute top-1/2 left-1/3 w-20 h-20 bg-white/15 rounded-full animate-float-slow blur-sm" style={{ animationDelay: '1.5s' }} />
                <div className="absolute bottom-1/4 left-1/2 w-28 h-28 bg-white/10 rounded-full animate-float-slow blur-sm" style={{ animationDelay: '2.5s' }} />
              </div>

              {/* Animated Lines */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white to-transparent animate-slide-right" />
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white to-transparent animate-slide-left" />
                <div className="absolute top-0 left-0 w-0.5 h-full bg-gradient-to-b from-transparent via-white to-transparent animate-slide-down" />
                <div className="absolute top-0 right-0 w-0.5 h-full bg-gradient-to-b from-transparent via-white to-transparent animate-slide-up" />
              </div>

              {/* Particle Effect */}
              <div className="absolute inset-0 opacity-30">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`,
                    }}
                  />
                ))}
              </div>

              {/* Content */}
              <div className="relative h-full flex items-center justify-center">
                <div className="container mx-auto px-4">
                  <div className="max-w-3xl mx-auto text-center text-white">
                    {/* Icon Badge */}
                    <div className="mb-6 flex justify-center animate-fade-in-up">
                      <div className="relative group">
                        {/* Rotating ring */}
                        <div className="absolute inset-0 bg-white/10 rounded-xl animate-rotate-slow blur-sm" />
                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-xl animate-rotate-slow" style={{ animationDuration: '15s' }} />

                        {/* Icon container */}
                        <div className="relative bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30 hover-lift">
                          <IconComponent className="h-8 w-8 md:h-10 md:w-10 text-white animate-float" />
                        </div>

                        {/* Pulsing glow */}
                        <div className="absolute inset-0 bg-white/20 rounded-xl blur-xl animate-pulse-slow" />
                      </div>
                    </div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in-up">
                      {slide.title}
                    </h2>
                    <p className="text-lg md:text-xl lg:text-2xl opacity-90 animate-fade-in-up animate-delay-200">
                      {slide.description}
                    </p>

                    {/* CTA Button */}
                    <div className="mt-8 animate-fade-in-up animate-delay-300">
                      <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 text-white px-6 py-3 rounded-lg font-semibold text-base transition-all duration-300 hover-lift">
                        Start Learning Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlay gradient for better text readability */}
              <div className="absolute inset-0 bg-black/20" />
            </div>
          </div>
        );
      })}

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full border border-white/20 transition-all duration-300 opacity-0 group-hover:opacity-100 hover-lift"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full border border-white/20 transition-all duration-300 opacity-0 group-hover:opacity-100 hover-lift"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
      </button>

      {/* Slide Counter */}
      <div className="absolute top-4 right-4 z-10 bg-black/20 backdrop-blur-sm text-white px-3 py-1 rounded-lg border border-white/10 text-sm font-medium">
        {currentSlide + 1} / {slides.length}
      </div>
    </div>
  );
}