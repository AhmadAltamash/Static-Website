import type { Metadata } from 'next';
import { 
  Target, 
  Users, 
  Award, 
  Heart,
  Lightbulb,
  Globe2,
  TrendingUp,
  Shield
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us - SD Language Nexus | Leading Language Institute in Indore',
  description: 'SD Language Nexus is India\'s premier language learning institute offering expert-led training in 10+ languages. Located in Indore, we provide CEFR, JLPT, TOPIK, HSK aligned programs with 24/7 support.',
  keywords: 'about SD Language Nexus, language institute Indore, language learning center, foreign language training, certified instructors, study abroad preparation',
  openGraph: {
    title: 'About SD Language Nexus - Leading Language Institute',
    description: 'India\'s premier language learning hub with expert instructors and international certifications',
    type: 'website',
  },
};

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Beginner to Advanced',
      description: 'Structured programs aligned with CEFR, JLPT, TOPIK, HSK & more international standards.',
    },
    {
      icon: Award,
      title: 'Certifications',
      description: 'Prepare for exams like IELTS, DELE, HSK, and unlock job, visa & study abroad options.',
    },
    {
      icon: Heart,
      title: 'Expert Instructors',
      description: 'Learn from native speakers and certified language professionals.',
    },
    {
      icon: Shield,
      title: 'Flexible Learning',
      description: 'Personalized attention with flexible schedules to fit your lifestyle.',
    },
  ];

  const team = [
    {
      name: 'Expert Faculty',
      role: 'Native Language Instructors',
      bio: 'Certified professionals from around the world',
    },
    {
      name: 'Academic Team',
      role: 'Curriculum Specialists',
      bio: 'Aligned with international standards',
    },
    {
      name: 'Support Staff',
      role: 'Student Success Team',
      bio: 'Available 24/7 for your queries',
    },
    {
      name: 'Career Counselors',
      role: 'Study Abroad Advisors',
      bio: 'Guidance for global opportunities',
    },
  ];

  const milestones = [
    { year: 'Founded', event: 'SD Language Nexus Established in Indore' },
    { year: 'Expansion', event: 'Added 10+ Global Languages' },
    { year: 'Certification', event: 'Became Authorized Test Center' },
    { year: 'Recognition', event: 'Award-Winning Language Institute' },
    { year: 'Innovation', event: 'Launched Online Learning Platform' },
    { year: 'Today', event: 'Leading Language Hub in Central India' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              About SD Language Nexus
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              India's Leading Hub for Language Learning & Global Certifications. 
              Empowering students, professionals, and travelers to connect, grow, and thrive in a multilingual world.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  SD Language Nexus is India's premier language learning institute, dedicated to providing 
                  expert-led training in 10+ global languages. We offer structured programs aligned with 
                  international standards like CEFR, JLPT, TOPIK, HSK, and more.
                </p>
                <p>
                  Our mission is to empower students, professionals, and travelers with the linguistic skills 
                  they need to succeed in a globalized world. Whether you're preparing for international 
                  certifications like IELTS, DELE, or HSK, or seeking to unlock job, visa, and study abroad 
                  opportunities, we're here to guide you every step of the way.
                </p>
                <p>
                  Located in the heart of Indore, Madhya Pradesh, we provide comprehensive language education 
                  from beginner to advanced levels, with flexible learning options and personalized attention 
                  to help you achieve your language learning goals.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 p-8">
                <div className="flex h-full flex-col justify-center space-y-8">
                  <div className="flex items-center space-x-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Globe2 className="h-8 w-8" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">10+</div>
                      <div className="text-sm text-muted-foreground">Languages Offered</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Award className="h-8 w-8" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">Expert</div>
                      <div className="text-sm text-muted-foreground">Native Instructors</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Users className="h-8 w-8" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">24/7</div>
                      <div className="text-sm text-muted-foreground">Support Available</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-muted/50 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Our Values
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div
                key={index}
                className="rounded-lg border bg-card p-6 text-center"
              >
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Our Journey
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Key milestones in our growth
            </p>
          </div>

          <div className="mx-auto max-w-3xl">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm">
                      {index + 1}
                    </div>
                    {index < milestones.length - 1 && (
                      <div className="w-px flex-1 bg-border mt-2" />
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <div className="rounded-lg border bg-card p-6">
                      <div className="text-sm font-medium text-primary mb-1">
                        {milestone.year}
                      </div>
                      <div className="text-lg font-semibold">{milestone.event}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-muted/50 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Meet Our Team
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The passionate people behind LinguaLearn
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <div
                key={index}
                className="rounded-lg border bg-card p-6 text-center"
              >
                <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-br from-primary/20 to-primary/5" />
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="text-sm text-primary mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <TrendingUp className="mx-auto h-12 w-12 text-primary mb-6" />
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Start Your Language Journey Today
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join SD Language Nexus and unlock global opportunities through language mastery
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <a
                href="/register"
                className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Start Learning Today
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-md border border-input bg-background px-8 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
