const SITE_URL = 'https://www.thomsonpropertygroup.com.au';

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'RealEstateAgent'],
    '@id': `${SITE_URL}/#organization`,
    name: 'Thomson Property Group',
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/logo.png`,
      width: 400,
      height: 120,
    },
    image: `${SITE_URL}/logo.png`,
    description: 'Thomson Property Group is a trusted family-owned real estate agency in Burpengary, QLD, specialising in residential sales, off-market properties, house and land packages, and property management across the Moreton Bay region.',
    telephone: '+61421992381',
    email: 'info@thomsonpropertygroup.com.au',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'PO Box 632',
      addressLocality: 'Burpengary',
      addressRegion: 'QLD',
      postalCode: '4505',
      addressCountry: 'AU',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -27.1578,
      longitude: 152.9500,
    },
    areaServed: [
      { '@type': 'City', name: 'Burpengary', addressRegion: 'QLD' },
      { '@type': 'City', name: 'Caboolture', addressRegion: 'QLD' },
      { '@type': 'City', name: 'Narangba', addressRegion: 'QLD' },
      { '@type': 'City', name: 'Morayfield', addressRegion: 'QLD' },
      { '@type': 'City', name: 'Deception Bay', addressRegion: 'QLD' },
      { '@type': 'City', name: 'North Lakes', addressRegion: 'QLD' },
    ],
    sameAs: [
      'https://www.facebook.com/ThomsonPropertyGroup/',
      'https://www.instagram.com/thomsonpropertygroup/',
      'https://x.com/ThomsonGroup',
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '08:00',
        closes: '16:00',
      },
    ],
    priceRange: '$$',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '80',
      bestRating: '5',
      worstRating: '1',
    },
    founder: {
      '@type': 'Person',
      name: 'Matthew Thomson',
      jobTitle: 'Principal / Director',
    },
  };
}

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: 'Thomson Property Group',
    url: SITE_URL,
    telephone: '+61421992381',
    email: 'info@thomsonpropertygroup.com.au',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'PO Box 632',
      addressLocality: 'Burpengary',
      addressRegion: 'QLD',
      postalCode: '4505',
      addressCountry: 'AU',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -27.1578,
      longitude: 152.9500,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '08:00',
        closes: '16:00',
      },
    ],
    priceRange: '$$',
    image: `${SITE_URL}/logo.png`,
    sameAs: [
      'https://www.facebook.com/ThomsonPropertyGroup/',
      'https://www.instagram.com/thomsonpropertygroup/',
      'https://x.com/ThomsonGroup',
    ],
  };
}

export function generatePersonSchema(person: {
  name: string;
  role: string;
  bio: string;
  phone: string;
  email: string;
  image: string;
  sameAs: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: person.role,
    description: person.bio,
    telephone: person.phone,
    email: person.email,
    image: person.image ? `${SITE_URL}${person.image}` : undefined,
    worksFor: {
      '@type': 'Organization',
      name: 'Thomson Property Group',
      url: SITE_URL,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Burpengary',
      addressRegion: 'QLD',
      postalCode: '4505',
      addressCountry: 'AU',
    },
    sameAs: person.sameAs,
  };
}

export function generateArticleSchema(article: {
  title: string;
  description: string;
  slug: string;
  date: string;
  modifiedDate?: string;
  authorName: string;
  authorRole: string;
  authorImage?: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    url: `${SITE_URL}/blog/${article.slug}`,
    datePublished: article.date,
    dateModified: article.modifiedDate || article.date,
    author: {
      '@type': 'Person',
      name: article.authorName,
      jobTitle: article.authorRole,
      url: `${SITE_URL}/about`,
      image: article.authorImage ? `${SITE_URL}${article.authorImage}` : undefined,
      worksFor: {
        '@type': 'Organization',
        name: 'Thomson Property Group',
        url: SITE_URL,
      },
    },
    publisher: {
      '@type': 'Organization',
      name: 'Thomson Property Group',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
      },
    },
    image: article.image ? `${SITE_URL}${article.image}` : `${SITE_URL}/logo.png`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${article.slug}`,
    },
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'Thomson Property Group',
    url: SITE_URL,
    description: 'Thomson Property Group - Real estate agents in Burpengary, QLD. Specialising in off-market sales, house and land packages, and property management across the Moreton Bay region.',
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}
