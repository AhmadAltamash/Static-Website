export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'SD Language Nexus',
    description: 'India\'s Leading Hub for Language Learning & Global Certifications',
    url: 'https://sdlanguagenexus.com',
    logo: 'https://sdlanguagenexus.com/logo.png',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '78 Vijay Nagar',
      addressLocality: 'Indore',
      addressRegion: 'Madhya Pradesh',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-7389933885',
      contactType: 'Customer Service',
      email: 'info@sdlanguagenexus.com',
      availableLanguage: ['English', 'Hindi'],
      areaServed: 'IN',
    },
    sameAs: [
      'https://www.facebook.com/share/1Fuasyx2zR/',
      'https://www.instagram.com/sd_languagenexus',
      'https://www.linkedin.com/company/sd-language-nexus/',
      'https://x.com/SDLANGUAGE3',
      'https://t.me/sdlanguagenexus',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'SD Language Nexus',
    image: 'https://sdlanguagenexus.com/logo.png',
    '@id': 'https://sdlanguagenexus.com',
    url: 'https://sdlanguagenexus.com',
    telephone: '+91-7389933885',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '78 Vijay Nagar',
      addressLocality: 'Indore',
      addressRegion: 'MP',
      postalCode: '452010',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 22.7196,
      longitude: 75.8577,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function CourseSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Language Learning Courses',
    description: 'Expert-led training in 10+ global languages with international certifications',
    provider: {
      '@type': 'Organization',
      name: 'SD Language Nexus',
      sameAs: 'https://sdlanguagenexus.com',
    },
    educationalLevel: 'Beginner to Advanced',
    inLanguage: ['en', 'hi'],
    availableLanguage: [
      'Spanish',
      'French',
      'German',
      'Japanese',
      'Korean',
      'Mandarin',
      'Italian',
      'Portuguese',
      'Russian',
      'Arabic',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
