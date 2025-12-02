import type { Metadata } from 'next';
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  DollarSign,
  Users,
  Heart,
  Zap,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Careers - Join SD Language Nexus Team | Language Instructor Jobs',
  description: 'Join SD Language Nexus team in Indore. We\'re hiring language instructors, curriculum specialists, and support staff. Build your career in language education with flexible opportunities.',
  keywords: 'language instructor jobs, teaching jobs Indore, language education careers, foreign language teacher, curriculum specialist jobs',
  openGraph: {
    title: 'Careers at SD Language Nexus',
    description: 'Join our team of language education professionals',
    type: 'website',
  },
};

export default function CareersPage() {
  const openPositions = [
    {
      title: 'Senior Language Instructor',
      department: 'Education',
      location: 'Remote',
      type: 'Full-time',
      salary: '$60k - $80k',
      description: 'Lead language courses and develop curriculum for our eLearning platform.',
    },
    {
      title: 'Frontend Developer',
      department: 'Engineering',
      location: 'New York, NY',
      type: 'Full-time',
      salary: '$90k - $120k',
      description: 'Build and maintain our web platform using React and Next.js.',
    },
    {
      title: 'Content Writer',
      department: 'Marketing',
      location: 'Remote',
      type: 'Part-time',
      salary: '$40k - $55k',
      description: 'Create engaging content for our blog and learning materials.',
    },
    {
      title: 'UX Designer',
      department: 'Design',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$80k - $100k',
      description: 'Design intuitive user experiences for our learning platform.',
    },
    {
      title: 'Customer Success Manager',
      department: 'Support',
      location: 'Remote',
      type: 'Full-time',
      salary: '$50k - $70k',
      description: 'Help our learners succeed and provide exceptional support.',
    },
    {
      title: 'Data Analyst',
      department: 'Analytics',
      location: 'Boston, MA',
      type: 'Full-time',
      salary: '$70k - $90k',
      description: 'Analyze learning data to improve our platform and courses.',
    },
  ];

  const benefits = [
    {
      icon: Heart,
      title: 'Health & Wellness',
      description: 'Comprehensive health insurance and wellness programs',
    },
    {
      icon: Zap,
      title: 'Flexible Work',
      description: 'Remote-first culture with flexible working hours',
    },
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Professional development and learning opportunities',
    },
    {
      icon: Users,
      title: 'Great Team',
      description: 'Work with passionate people from around the world',
    },
  ];

  const values = [
    'Innovation in education',
    'Student-first approach',
    'Diversity and inclusion',
    'Continuous learning',
    'Work-life balance',
    'Global collaboration',
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary animate-fade-in-up">
              🚀 Join Our Team
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl animate-fade-in-up">
              Build the Future of
              <span className="block text-primary">Language Learning</span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl animate-fade-in-up">
              Join a team of passionate educators and technologists making language learning
              accessible to millions worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y bg-muted/50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary md:text-4xl">50+</div>
              <div className="mt-2 text-sm text-muted-foreground">Team Members</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary md:text-4xl">15+</div>
              <div className="mt-2 text-sm text-muted-foreground">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary md:text-4xl">100%</div>
              <div className="mt-2 text-sm text-muted-foreground">Remote Friendly</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary md:text-4xl">5M+</div>
              <div className="mt-2 text-sm text-muted-foreground">Users Impacted</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Why Work With Us?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We offer more than just a job – we offer a career with purpose
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="group rounded-lg border bg-card p-6 transition-all hover:shadow-lg hover:border-primary"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="bg-muted/50 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Open Positions
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Find your perfect role and start making an impact
            </p>
          </div>

          <div className="grid gap-6 max-w-4xl mx-auto">
            {openPositions.map((position, index) => (
              <div
                key={index}
                className="group rounded-lg border bg-card p-6 transition-all hover:shadow-lg hover:border-primary"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {position.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {position.description}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Briefcase className="h-4 w-4" />
                        {position.department}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {position.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {position.type}
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        {position.salary}
                      </div>
                    </div>
                  </div>
                  <Link href="/contact">
                    <Button className="w-full md:w-auto">
                      Apply Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-8">
              Our Values
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="rounded-lg border bg-card p-4 text-center font-medium hover:border-primary hover:shadow-lg transition-all"
                >
                  {value}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Don't See the Right Role?
            </h2>
            <p className="text-lg opacity-90 mb-8">
              We're always looking for talented people. Send us your resume and let's talk!
            </p>
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                Get in Touch
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
