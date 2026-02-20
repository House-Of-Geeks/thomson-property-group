/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://www.thomsonpropertygroup.com.au',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: 'weekly',
  priority: 0.7,
  sitemapSize: 5000,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
    ],
    additionalSitemaps: [],
  },
  additionalPaths: async (config) => {
    const paths = [];

    // Suburb pages - high priority
    const suburbs = ['burpengary', 'caboolture', 'narangba', 'morayfield', 'deception-bay', 'north-lakes'];
    for (const suburb of suburbs) {
      paths.push({
        loc: `/suburbs/${suburb}`,
        changefreq: 'weekly',
        priority: 0.9,
        lastmod: new Date().toISOString(),
      });
    }

    // House and land suburb pages
    const hlSuburbs = ['caboolture', 'burpengary', 'narangba', 'morayfield'];
    for (const suburb of hlSuburbs) {
      paths.push({
        loc: `/house-and-land/${suburb}`,
        changefreq: 'weekly',
        priority: 0.8,
        lastmod: new Date().toISOString(),
      });
    }

    // Blog posts
    const blogSlugs = [
      'what-is-off-market-property-sale',
      'why-sellers-burpengary-sell-off-market',
      'house-land-packages-caboolture-2026',
      'burpengary-property-market-update-february-2026',
      'how-to-choose-real-estate-agent-queensland',
    ];
    for (const slug of blogSlugs) {
      paths.push({
        loc: `/blog/${slug}`,
        changefreq: 'monthly',
        priority: 0.7,
        lastmod: new Date().toISOString(),
      });
    }

    return paths;
  },
  transform: async (config, path) => {
    // Custom priorities for key pages
    const priorities = {
      '/': 1.0,
      '/off-market': 0.95,
      '/sell': 0.9,
      '/house-and-land': 0.85,
      '/rentals': 0.8,
      '/blog': 0.75,
      '/about': 0.6,
      '/contact': 0.7,
      '/sold': 0.7,
    };

    return {
      loc: path,
      changefreq: config.changefreq,
      priority: priorities[path] || config.priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    };
  },
};
