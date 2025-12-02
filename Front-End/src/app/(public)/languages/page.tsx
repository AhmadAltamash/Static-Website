import Link from 'next/link';
import { ArrowRight, Users, BookOpen, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LanguagesPage() {
  const languages = [
    {
      name: 'Spanish',
      slug: 'spanish',
      flag: '🇪🇸',
      learners: '2.5M+',
      courses: 45,
      hours: 120,
      level: 'Beginner to Advanced',
      description: 'Master Spanish with comprehensive courses covering grammar, vocabulary, and conversation.',
      popular: true,
    },
    {
      name: 'French',
      slug: 'french',
      flag: '🇫🇷',
      learners: '1.8M+',
      courses: 42,
      hours: 115,
      level: 'Beginner to Advanced',
      description: 'Learn French from basics to fluency with interactive lessons and cultural insights.',
      popular: true,
    },
    {
      name: 'German',
      slug: 'german',
      flag: '🇩🇪',
      learners: '1.2M+',
      courses: 38,
      hours: 110,
      level: 'Beginner to Advanced',
      description: 'Comprehensive German courses focusing on practical communication skills.',
      popular: true,
    },
    {
      name: 'Japanese',
      slug: 'japanese',
      flag: '🇯🇵',
      learners: '1.5M+',
      courses: 40,
      hours: 130,
      level: 'Beginner to Advanced',
      description: 'Learn Japanese including Hiragana, Katakana, Kanji, and conversational skills.',
      popular: true,
    },
    {
      name: 'Mandarin Chinese',
      slug: 'mandarin',
      flag: '🇨🇳',
      learners: '2.1M+',
      courses: 44,
      hours: 140,
      level: 'Beginner to Advanced',
      description: 'Master Mandarin with focus on tones, characters, and practical conversation.',
      popular: true,
    },
    {
      name: 'Italian',
      slug: 'italian',
      flag: '🇮🇹',
      learners: '900K+',
      courses: 35,
      hours: 100,
      level: 'Beginner to Advanced',
      description: 'Learn Italian through engaging lessons covering grammar and cultural context.',
      popular: true,
    },
    {
      name: 'Portuguese',
      slug: 'portuguese',
      flag: '🇵🇹',
      learners: '750K+',
      courses: 32,
      hours: 95,
      level: 'Beginner to Intermediate',
      description: 'Learn Portuguese (European and Brazilian) with comprehensive courses.',
    },
    {
      name: 'Russian',
      slug: 'russian',
      flag: '🇷🇺',
      learners: '680K+',
      courses: 30,
      hours: 105,
      level: 'Beginner to Intermediate',
      description: 'Master Russian alphabet, grammar, and conversation skills.',
    },
    {
      name: 'Korean',
      slug: 'korean',
      flag: '🇰🇷',
      learners: '1.1M+',
      courses: 36,
      hours: 115,
      level: 'Beginner to Advanced',
      description: 'Learn Korean including Hangul, grammar, and K-culture insights.',
    },
    {
      name: 'Arabic',
      slug: 'arabic',
      flag: '🇸🇦',
      learners: '620K+',
      courses: 28,
      hours: 120,
      level: 'Beginner to Intermediate',
      description: 'Learn Modern Standard Arabic with focus on reading and conversation.',
    },
    {
      name: 'Hindi',
      slug: 'hindi',
      flag: '🇮🇳',
      learners: '580K+',
      courses: 26,
      hours: 90,
      level: 'Beginner to Intermediate',
      description: 'Learn Hindi with Devanagari script and practical conversation skills.',
    },
    {
      name: 'Dutch',
      slug: 'dutch',
      flag: '🇳🇱',
      learners: '420K+',
      courses: 24,
      hours: 85,
      level: 'Beginner to Intermediate',
      description: 'Master Dutch with focus on practical communication and grammar.',
    },
  ];

  const popularLanguages = languages.filter(lang => lang.popular);
  const otherLanguages = languages.filter(lang => !lang.popular);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Choose Your Language
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Explore our comprehensive collection of language courses designed by experts.
              Start your journey to fluency today.
            </p>
          </div>
        </div>
      </section>

      {/* Popular Languages */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-2">
              Most Popular Languages
            </h2>
            <p className="text-muted-foreground">
              Our most sought-after language courses
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {popularLanguages.map((language) => (
              <Link
                key={language.slug}
                href={`/languages/${language.slug}`}
                className="group relative overflow-hidden rounded-lg border bg-card transition-all hover:shadow-lg hover:border-primary"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-5xl">{language.flag}</div>
                    <div className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      Popular
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2">{language.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {language.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="h-4 w-4 mr-2" />
                      {language.learners} learners
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <BookOpen className="h-4 w-4 mr-2" />
                      {language.courses} courses
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 mr-2" />
                      {language.hours}+ hours of content
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-primary">
                      {language.level}
                    </span>
                    <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Other Languages */}
      <section className="bg-muted/50 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-2">
              More Languages
            </h2>
            <p className="text-muted-foreground">
              Expand your horizons with these additional languages
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherLanguages.map((language) => (
              <Link
                key={language.slug}
                href={`/languages/${language.slug}`}
                className="group relative overflow-hidden rounded-lg border bg-card transition-all hover:shadow-lg hover:border-primary"
              >
                <div className="p-6">
                  <div className="text-5xl mb-4">{language.flag}</div>
                  
                  <h3 className="text-2xl font-bold mb-2">{language.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {language.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="h-4 w-4 mr-2" />
                      {language.learners} learners
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <BookOpen className="h-4 w-4 mr-2" />
                      {language.courses} courses
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-primary">
                      {language.level}
                    </span>
                    <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Can't Find Your Language?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We're constantly adding new languages. Let us know which language you'd like to learn!
            </p>
            <Link href="/contact">
              <Button size="lg">
                Request a Language
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
