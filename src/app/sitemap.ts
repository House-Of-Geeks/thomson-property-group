import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.thomsonpropertygroup.com.au';
  const now = new Date();

  const suburbs = ['burpengary', 'caboolture', 'narangba', 'morayfield', 'deception-bay', 'north-lakes'];
  const hlSuburbs = ['caboolture', 'burpengary', 'narangba', 'morayfield'];
  const blogSlugs = [
    'what-is-off-market-property-sale',
    'why-sellers-burpengary-sell-off-market',
    'house-land-packages-caboolture-2026',
    'burpengary-property-market-update-february-2026',
    'how-to-choose-real-estate-agent-queensland',
  ];

  const staticPages = [
    { url: baseUrl, lastModified: now, changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: `${baseUrl}/off-market`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.95 },
    { url: `${baseUrl}/sell`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${baseUrl}/house-and-land`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.85 },
    { url: `${baseUrl}/rentals`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: 'daily' as const, priority: 0.75 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/sold`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.7 },
  ];

  const suburbPages = suburbs.map((slug) => ({
    url: `${baseUrl}/suburbs/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const hlPages = hlSuburbs.map((slug) => ({
    url: `${baseUrl}/house-and-land/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const blogPages = blogSlugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...suburbPages, ...hlPages, ...blogPages];
}
