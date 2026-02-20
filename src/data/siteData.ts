export const SITE_CONFIG = {
  name: 'Thomson Property Group',
  tagline: 'The Family Name You Can Trust',
  url: 'https://www.thomsonpropertygroup.com.au',
  phone: '0421 992 381',
  phoneSecondary: '0434 361 426',
  email: 'info@thomsonpropertygroup.com.au',
  address: {
    street: 'PO Box 632',
    suburb: 'Burpengary',
    state: 'QLD',
    postcode: '4505',
    country: 'Australia',
  },
  officeAddress: {
    street: '315 Oxley Ave',
    suburb: 'Margate',
    state: 'QLD',
    postcode: '4019',
  },
  social: {
    facebook: 'https://www.facebook.com/ThomsonPropertyGroup/',
    instagram: 'https://www.instagram.com/thomsonpropertygroup/',
    twitter: 'https://x.com/ThomsonGroup',
  },
  geo: { lat: -27.1578, lng: 152.9500 }, // Burpengary approx
};

export const TEAM_MEMBERS = [
  {
    name: 'Matthew Thomson',
    slug: 'matthew-thomson',
    role: 'Principal / Director',
    phone: '0421 992 381',
    email: 'matt@thomsonpropertygroup.com.au',
    bio: 'With extensive experience in commercial and residential real estate across the Moreton Bay region, Matthew Thomson leads Thomson Property Group with a commitment to honest, results-driven service. Specialising in off-market sales and house-and-land packages, Matthew has built a reputation for connecting buyers with exclusive opportunities before they hit the open market. His deep local knowledge of Burpengary, Caboolture, Narangba, and surrounding suburbs ensures clients receive expert guidance throughout their property journey.',
    specialties: ['Off-Market Sales', 'Residential Sales', 'Commercial Property', 'House & Land Packages', 'Property Investment'],
    suburbs: ['Burpengary', 'Caboolture', 'Narangba', 'Morayfield', 'Deception Bay', 'North Lakes'],
    image: '/team/matthew-thomson.jpg',
    sameAs: [
      'https://www.facebook.com/ThomsonPropertyGroup/',
      'https://www.instagram.com/thomsonpropertygroup/',
      'https://x.com/ThomsonGroup',
    ],
  },
  {
    name: 'Dylan Thomson',
    slug: 'dylan-thomson',
    role: 'Property Manager / Sales Associate',
    phone: '0434 361 426',
    email: 'dylan@thomsonpropertygroup.com.au',
    bio: 'Dylan brings energy and dedication to the Thomson Property Group team, managing the rental portfolio and assisting with residential sales. Known for going above and beyond for tenants and landlords alike, Dylan ensures every property is managed with the same care as if it were his own. His approachable nature and commitment to clear communication make the rental process seamless for all parties.',
    specialties: ['Property Management', 'Rental Leasing', 'Residential Sales', 'Tenant Relations'],
    suburbs: ['Burpengary', 'Caboolture', 'Narangba', 'Morayfield'],
    image: '/team/dylan-thomson.jpg',
    sameAs: [],
  },
];

export const SUBURBS = [
  {
    name: 'Burpengary',
    slug: 'burpengary',
    postcode: '4505',
    description: 'A thriving suburb in the Moreton Bay Region, Burpengary offers a perfect blend of suburban living and natural beauty. With excellent transport links via the Burpengary train station and Bruce Highway access, it\'s a popular choice for families and investors alike.',
    medianHouse: '$650,000',
    medianUnit: '$420,000',
    population: '15,000+',
    highlights: ['Burpengary train station', 'Bruce Highway access', 'Quality schools', 'Growing infrastructure', 'Family-friendly community'],
    schools: ['Burpengary State School', 'Burpengary State Secondary College', 'Living Faith Lutheran Primary School'],
    keyFeatures: 'Home to Thomson Property Group, Burpengary is experiencing significant growth with new housing developments, improved infrastructure, and a strong sense of community. The suburb is well-serviced by shopping centres, parks, and sporting facilities.',
  },
  {
    name: 'Caboolture',
    slug: 'caboolture',
    postcode: '4510',
    description: 'As the major commercial hub of the Moreton Bay region, Caboolture offers diverse property options from family homes to investment opportunities. With a bustling town centre, hospital, and TAFE campus, it\'s a self-sufficient suburb with everything at your doorstep.',
    medianHouse: '$580,000',
    medianUnit: '$380,000',
    population: '26,000+',
    highlights: ['Caboolture Hospital', 'TAFE Queensland campus', 'Major shopping centres', 'Train station', 'Diverse housing stock'],
    schools: ['Caboolture State School', 'Caboolture State High School', 'St Columban\'s College'],
    keyFeatures: 'Caboolture is the gateway to the Moreton Bay hinterland and offers some of the most affordable housing in the Greater Brisbane area. Ongoing development and infrastructure investment continue to drive growth and property values.',
  },
  {
    name: 'Narangba',
    slug: 'narangba',
    postcode: '4504',
    description: 'Narangba is a peaceful, family-oriented suburb known for its leafy streets, quality schools, and strong community spirit. It offers larger blocks than many surrounding suburbs, making it popular with families seeking space and tranquillity.',
    medianHouse: '$720,000',
    medianUnit: '$450,000',
    population: '12,000+',
    highlights: ['Larger block sizes', 'Excellent schools', 'Narangba train station', 'Bushland reserves', 'Strong community'],
    schools: ['Narangba State School', 'Narangba Valley State High School'],
    keyFeatures: 'Narangba offers a semi-rural feel while being only 40 minutes from the Brisbane CBD. The suburb has seen strong capital growth and remains popular with families seeking larger homes with established gardens.',
  },
  {
    name: 'Morayfield',
    slug: 'morayfield',
    postcode: '4506',
    description: 'Morayfield is a rapidly growing suburb with excellent amenities and affordable housing options. Home to one of the region\'s largest shopping centres, it offers convenience and connectivity for residents of all ages.',
    medianHouse: '$600,000',
    medianUnit: '$390,000',
    population: '18,000+',
    highlights: ['Morayfield Shopping Centre', 'New housing estates', 'Sports facilities', 'Close to Caboolture Hospital', 'Growing community'],
    schools: ['Morayfield State School', 'Morayfield State High School', 'Minimbah State School'],
    keyFeatures: 'Morayfield is one of the fastest-growing suburbs in the Moreton Bay region, with new estates and infrastructure being developed continuously. It offers outstanding value for first home buyers and investors seeking strong rental yields.',
  },
  {
    name: 'Deception Bay',
    slug: 'deception-bay',
    postcode: '4508',
    description: 'Located on the shores of Moreton Bay, Deception Bay offers a coastal lifestyle at an affordable price point. With waterfront parks, boat ramps, and stunning bay views, it\'s a hidden gem in the Moreton Bay region.',
    medianHouse: '$580,000',
    medianUnit: '$370,000',
    population: '20,000+',
    highlights: ['Waterfront lifestyle', 'Boat ramps and marinas', 'Bay views', 'Affordable entry point', 'Parks and recreation'],
    schools: ['Deception Bay State School', 'Deception Bay State High School'],
    keyFeatures: 'Deception Bay is undergoing a transformation with new developments and infrastructure improvements. Its bayside location offers a lifestyle that\'s hard to match at this price point, making it increasingly popular with young families and investors.',
  },
  {
    name: 'North Lakes',
    slug: 'north-lakes',
    postcode: '4509',
    description: 'North Lakes is one of Queensland\'s most successful master-planned communities, offering modern living with world-class amenities. The suburb features premium shopping, dining, schools, and healthcare facilities.',
    medianHouse: '$780,000',
    medianUnit: '$520,000',
    population: '25,000+',
    highlights: ['Westfield North Lakes', 'Master-planned community', 'Premium schools', 'Healthcare precinct', 'Modern infrastructure'],
    schools: ['North Lakes State College', 'The Lakes College', 'Southern Cross Catholic College'],
    keyFeatures: 'North Lakes represents the premium end of the Moreton Bay property market. Its master-planned design ensures well-maintained streetscapes, abundant green spaces, and proximity to every amenity. Property values remain strong due to consistent demand.',
  },
];

export const SERVICES = [
  {
    title: 'Residential Sales',
    slug: 'sell',
    description: 'Expert guidance to achieve the best possible price for your property. From market appraisal to settlement, we manage every step.',
    icon: 'home',
  },
  {
    title: 'Off-Market Sales',
    slug: 'off-market',
    description: 'Access exclusive properties before they hit the market. We connect qualified buyers with sellers seeking privacy and speed.',
    icon: 'lock',
  },
  {
    title: 'House & Land Packages',
    slug: 'house-and-land',
    description: 'New home opportunities across the Moreton Bay region. Browse estates, choose your lot, and build your dream home.',
    icon: 'building',
  },
  {
    title: 'Property Management',
    slug: 'rentals',
    description: 'Comprehensive property management that protects your investment. Regular inspections, tenant screening, and maintenance coordination.',
    icon: 'key',
  },
  {
    title: 'Commercial Property',
    slug: 'contact',
    description: 'Industrial, office, and retail property sales and leasing across the Moreton Bay corridor.',
    icon: 'office',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Sarah & James K.',
    location: 'Burpengary',
    text: 'Matthew found us a property off-market that was exactly what we were looking for. We never would have found it on the portals. His local knowledge is second to none.',
    rating: 5,
    service: 'Buyer',
  },
  {
    name: 'Robert M.',
    location: 'Caboolture',
    text: 'Sold our family home in just 3 weeks for above asking price. Matthew\'s marketing strategy and negotiation skills are outstanding. Highly recommend Thomson Property Group.',
    rating: 5,
    service: 'Seller',
  },
  {
    name: 'Lisa T.',
    location: 'Narangba',
    text: 'Dylan has been managing our investment property for over a year now. Communication is always prompt, tenants are well-screened, and we couldn\'t be happier with the service.',
    rating: 5,
    service: 'Landlord',
  },
  {
    name: 'Michael & Jenny P.',
    location: 'Morayfield',
    text: 'We purchased a house and land package through Thomson Property Group. The whole process was seamless from choosing the lot to settlement. True professionals.',
    rating: 5,
    service: 'Buyer',
  },
  {
    name: 'Karen W.',
    location: 'Deception Bay',
    text: 'After a bad experience with another agency, Thomson Property Group restored our faith. Transparent communication, no pressure, and genuinely cared about getting the right result for us.',
    rating: 5,
    service: 'Seller',
  },
  {
    name: 'David & Sue L.',
    location: 'North Lakes',
    text: 'The off-market access alone makes Thomson Property Group worth engaging. We viewed three exclusive properties before making an offer on the first day. Incredible service.',
    rating: 5,
    service: 'Buyer',
  },
];

export const BLOG_POSTS = [
  {
    title: 'What Is an Off-Market Property Sale? A Buyer\'s Guide',
    slug: 'what-is-off-market-property-sale',
    excerpt: 'Discover how off-market property sales work, why sellers choose them, and how you can access exclusive properties before they\'re publicly listed.',
    category: 'Buying',
    author: 'matthew-thomson',
    date: '2026-02-15',
    readTime: '6 min read',
    image: '/blog/off-market-guide.jpg',
    content: `Off-market property sales are transactions that occur without the property being publicly advertised on major portals like realestate.com.au or Domain. These sales represent a significant portion of the property market, yet many buyers don't even know they exist.

## Why Do Sellers Choose Off-Market Sales?

There are several compelling reasons why property owners opt to sell off-market:

**Privacy:** Some sellers prefer to keep their sale confidential. This might be due to personal circumstances, business considerations, or simply a desire to avoid the disruption of public open homes.

**Speed:** Off-market sales often move faster because buyers who are presented with exclusive opportunities tend to act decisively. Without the pressure of public competition, negotiations can be more straightforward.

**Less Disruption:** No open homes means no strangers walking through your house every weekend. For families with children, pets, or busy schedules, this is a significant benefit.

**Testing the Market:** Some sellers use off-market channels to gauge buyer interest and understand what their property might achieve before committing to a full marketing campaign.

## How to Access Off-Market Properties in Moreton Bay

The key to accessing off-market properties is building relationships with agents who have strong local networks. At Thomson Property Group, we maintain a database of qualified buyers and match them with off-market opportunities as they arise.

Here's how to get started:

1. **Register your buying criteria** with us — suburb preferences, budget, property type, and must-haves
2. **Stay responsive** — off-market properties move fast, so be ready to inspect at short notice
3. **Have your finance pre-approved** — sellers in the off-market space want certainty
4. **Be decisive** — these properties don't hang around

## The Moreton Bay Off-Market Advantage

The Moreton Bay region, including suburbs like Burpengary, Caboolture, Narangba, and Morayfield, has a particularly active off-market scene. Many properties in new estates and established areas are sold before ever reaching the portals.

Thomson Property Group currently has access to exclusive off-market opportunities across the region. [Register your interest](/off-market) to be notified when matching properties become available.

## Frequently Asked Questions

**Are off-market properties cheaper?**
Not necessarily. Off-market sales can achieve prices comparable to or even above publicly marketed properties. The benefit for buyers is access, not discount.

**How do I know if an off-market deal is fair?**
Your agent should provide comparable sales data so you can make an informed decision. We always provide a comprehensive market analysis for every off-market opportunity we present.

**Can I sell my property off-market?**
Absolutely. If you value privacy and speed, an off-market sale might be the perfect option. [Contact us](/sell) to discuss whether it's right for your situation.`,
    faqs: [
      { question: 'What is an off-market property sale?', answer: 'An off-market property sale is a transaction that occurs without the property being publicly advertised on real estate portals. The property is sold through an agent\'s private network of qualified buyers.' },
      { question: 'Are off-market properties cheaper than listed properties?', answer: 'Not necessarily. Off-market properties can achieve prices comparable to or above publicly marketed properties. The advantage for buyers is access to exclusive opportunities, not discounted pricing.' },
      { question: 'How can I access off-market properties in Moreton Bay?', answer: 'Register your buying criteria with a local agent like Thomson Property Group who has strong off-market connections. Having pre-approved finance and being ready to act quickly will increase your chances of securing an off-market property.' },
    ],
  },
  {
    title: 'Why Sellers in Burpengary Are Choosing to Sell Off-Market',
    slug: 'why-sellers-burpengary-sell-off-market',
    excerpt: 'More Burpengary homeowners are opting for private sales. Here\'s why off-market is becoming the preferred method for savvy sellers in the Moreton Bay region.',
    category: 'Selling',
    author: 'matthew-thomson',
    date: '2026-02-10',
    readTime: '5 min read',
    image: '/blog/burpengary-sell.jpg',
    content: `The Burpengary property market is evolving, and an increasing number of sellers are choosing to sell their properties off-market. But what's driving this trend, and is it the right approach for you?

## The Rise of Off-Market in Burpengary

Burpengary has experienced significant growth over the past five years, with median house prices climbing steadily. This growth has created a market where quality properties attract strong buyer interest, even without public advertising.

As a Burpengary-based agency, Thomson Property Group has observed a notable shift toward off-market sales. In the current market, a significant portion of our transactions occur privately, connecting sellers directly with pre-qualified buyers from our extensive database.

## Top Reasons Burpengary Sellers Go Off-Market

### 1. Privacy in a Close-Knit Community
Burpengary retains a strong community feel where neighbours know each other. Some sellers prefer to keep their property sale private, avoiding the scrutiny of public listings and open homes.

### 2. Avoiding Weeks of Open Homes
The traditional sales process means strangers inspecting your home every weekend for weeks. Off-market sales eliminate this disruption entirely.

### 3. Faster Results
Our off-market properties in Burpengary typically sell faster than publicly listed properties. With pre-qualified buyers ready to act, the time from listing to contract can be measured in days rather than weeks.

### 4. Strong Buyer Demand
With limited housing stock in Burpengary and consistent buyer demand, quality properties don't need extensive public marketing to achieve excellent results.

## Is Off-Market Right for Your Burpengary Property?

Off-market sales work best when:
- You value privacy and minimal disruption
- Your property is well-maintained and presents well
- You're open to a realistic market price (not testing the market at an inflated price)
- You want a faster, more streamlined process

If you're considering selling your Burpengary property, [request a free market appraisal](/sell) to find out what your home could achieve — both on and off market.`,
    faqs: [
      { question: 'How long does an off-market sale take in Burpengary?', answer: 'Off-market sales in Burpengary typically move faster than public listings. Many properties sell within 1-2 weeks of being presented to our buyer database, compared to an average of 30-45 days on the open market.' },
      { question: 'Will I get a lower price selling off-market?', answer: 'Not with the right agent. Thomson Property Group uses comparable sales data and market analysis to ensure off-market sellers achieve fair market value. In many cases, the reduced stress and faster timeline offset any marginal price difference.' },
    ],
  },
  {
    title: 'House and Land Packages in Caboolture: What You Need to Know in 2026',
    slug: 'house-land-packages-caboolture-2026',
    excerpt: 'Everything you need to know about buying a house and land package in Caboolture — estates, pricing, grants, and what to watch out for.',
    category: 'Buying',
    author: 'matthew-thomson',
    date: '2026-02-05',
    readTime: '7 min read',
    image: '/blog/caboolture-houseandland.jpg',
    content: `Caboolture has emerged as one of the most popular locations for house and land packages in the Greater Brisbane area. With competitive pricing, growing infrastructure, and excellent connectivity, it's easy to see why first home buyers and investors are flocking to this suburb.

## Why Caboolture for House & Land?

### Affordability
Caboolture offers some of the most competitive house and land package pricing in the Moreton Bay region. Packages typically start from the mid-$500,000s, making homeownership achievable for first home buyers.

### Infrastructure Growth
Ongoing investment in roads, public transport, schools, and healthcare facilities is driving Caboolture's growth. The suburb benefits from its proximity to the Caboolture Hospital, TAFE campus, and major shopping centres.

### First Home Buyer Grants
Queensland's First Home Owner Grant of $30,000 for new builds makes Caboolture house and land packages even more attractive. Combined with stamp duty concessions, the savings can be substantial.

## Current Estates in Caboolture

Several active estates are offering lots and packages in Caboolture. While specific availability changes regularly, Thomson Property Group maintains current information on all active developments.

Key factors to compare when looking at estates:
- **Lot size** — Standard lots (300-450m²) vs larger blocks (500m²+)
- **Builder inclusions** — What's standard vs what's an upgrade
- **Estate amenities** — Parks, playgrounds, walking paths
- **Timeline** — Land registration dates and build completion estimates
- **Body corporate** — Some estates have community title with ongoing fees

## What to Watch Out For

### Hidden Costs
House and land packages sometimes advertise base prices that don't include:
- Site costs (soil testing, retaining walls, rock removal)
- Driveway and crossover
- Landscaping and fencing
- Window furnishings and flooring upgrades

Always ask for a comprehensive cost breakdown before committing.

### Builder Reputation
Research your builder thoroughly. Check their QBCC licence, read reviews, and visit display homes. A lower package price from an unreliable builder can cost you far more in the long run.

## How Thomson Property Group Can Help

We work with multiple developers and builders in the Caboolture area, giving you access to a range of options. Our role is to help you compare packages objectively, negotiate inclusions, and ensure you're making an informed decision.

[Browse our current house and land packages](/house-and-land/caboolture) or [contact us](/contact) to discuss your requirements.`,
    faqs: [
      { question: 'How much do house and land packages cost in Caboolture?', answer: 'House and land packages in Caboolture typically start from the mid-$500,000s for standard lots with a 3-4 bedroom home. Prices vary based on lot size, builder, and inclusions. Contact Thomson Property Group for current availability and pricing.' },
      { question: 'Can I use the First Home Owner Grant for a Caboolture house and land package?', answer: 'Yes. Queensland offers a $30,000 First Home Owner Grant for new builds valued under $750,000. Most Caboolture house and land packages qualify for this grant, making it an excellent option for first home buyers.' },
      { question: 'How long does it take to build a house and land package?', answer: 'Typical build times range from 6-12 months after land registration, depending on the builder and complexity of the home. Land registration timelines vary by estate, so total timeframes can be 12-18 months from contract to move-in.' },
    ],
  },
  {
    title: 'Burpengary Property Market Update: February 2026',
    slug: 'burpengary-property-market-update-february-2026',
    excerpt: 'The latest data on Burpengary house prices, days on market, and what\'s driving demand in one of Moreton Bay\'s most popular suburbs.',
    category: 'Market Updates',
    author: 'matthew-thomson',
    date: '2026-02-01',
    readTime: '4 min read',
    image: '/blog/burpengary-market.jpg',
    content: `Burpengary continues to demonstrate strong performance in the Moreton Bay property market. Here's what the data is telling us heading into 2026.

## Market Snapshot

- **Median house price:** $650,000 (up 5.2% year-on-year)
- **Median unit price:** $420,000
- **Average days on market:** 28 days
- **Rental yield (houses):** 4.1%
- **Vacancy rate:** 1.2%

## What's Driving Burpengary's Growth?

### Population Growth
The Moreton Bay region is one of the fastest-growing areas in Queensland, and Burpengary is benefiting from this trend. New housing developments are bringing families to the area, while improved infrastructure is attracting investors.

### Transport Connectivity
The Burpengary train station provides direct access to the Brisbane CBD, while the Bruce Highway offers quick road connections. This connectivity makes Burpengary attractive to commuters seeking affordable housing within reach of the city.

### New Developments
Several new estates are underway in and around Burpengary, adding to the suburb's housing stock while driving demand for established properties.

## Outlook for 2026

We expect Burpengary to continue its growth trajectory through 2026, supported by:
- Continued population growth in the Moreton Bay region
- Infrastructure investment including road upgrades and new facilities
- Relative affordability compared to Brisbane and southern suburbs
- Strong rental demand keeping vacancy rates low

## What This Means for Sellers

If you're considering selling in Burpengary, the market conditions are favourable. Low stock levels and strong buyer demand mean quality properties are achieving excellent results, particularly through our off-market channels.

[Request a free market appraisal](/sell) to find out what your Burpengary property is worth in today's market.

## What This Means for Buyers

Competition for quality properties remains strong. Buyers who are prepared — with pre-approved finance and clear criteria — are in the best position to secure a property. Registering for [off-market alerts](/off-market) gives you access to properties before they're publicly listed.`,
    faqs: [
      { question: 'What is the median house price in Burpengary?', answer: 'As of February 2026, the median house price in Burpengary is approximately $650,000, reflecting a 5.2% increase year-on-year.' },
      { question: 'Is Burpengary a good place to invest?', answer: 'Burpengary offers a compelling investment case with a rental yield of approximately 4.1%, low vacancy rates of 1.2%, and consistent capital growth. Its proximity to Brisbane and ongoing infrastructure development support long-term growth potential.' },
    ],
  },
  {
    title: 'How to Choose a Real Estate Agent in Queensland',
    slug: 'how-to-choose-real-estate-agent-queensland',
    excerpt: 'A practical guide to selecting the right real estate agent for your property sale. What to look for, questions to ask, and red flags to avoid.',
    category: 'Selling',
    author: 'matthew-thomson',
    date: '2026-01-25',
    readTime: '8 min read',
    image: '/blog/choose-agent.jpg',
    content: `Choosing the right real estate agent is one of the most important decisions you'll make when selling your property. The difference between a good agent and a poor one can be tens of thousands of dollars on your sale price.

## What to Look For in a Queensland Real Estate Agent

### Local Market Knowledge
The best agents know their suburbs intimately. They should be able to tell you recent sale prices, buyer demographics, and market trends for your specific area without checking their phone.

### Track Record
Ask for evidence of recent sales in your suburb. How many properties have they sold in the past 12 months? What were the sale prices relative to initial expectations?

### Communication Style
You'll be working closely with your agent for weeks or months. Their communication style needs to match your expectations. Do they return calls promptly? Do they provide regular updates without being asked?

### Marketing Strategy
A good agent will present a clear marketing plan tailored to your property. This might include professional photography, online listings, social media, print advertising, or off-market channels.

### Fee Structure
Queensland real estate agent fees typically range from 2% to 3.5% of the sale price, plus marketing costs. Be wary of agents who significantly undercut on fees — you often get what you pay for.

## Questions to Ask Before Signing

1. **What is your experience in this suburb?** Look for agents with deep local knowledge.
2. **How many properties have you sold in the past 6 months?** Activity matters.
3. **What is your marketing plan for my property?** It should be specific, not generic.
4. **What are your fees and what's included?** Get everything in writing.
5. **Can you provide references from recent sellers?** Reputable agents will happily provide these.
6. **What's your approach to off-market sales?** An agent with off-market capabilities has a larger buyer pool.
7. **How will you communicate with me throughout the process?** Set expectations early.

## Red Flags to Watch For

- **Inflated price estimates** to win your listing, then pressure to reduce later
- **Lack of local knowledge** — if they can't name recent comparable sales, move on
- **High-pressure tactics** to sign a long exclusive agency agreement
- **Vague marketing plans** without specifics
- **Poor online reviews** or no reviews at all

## Why Local Agencies Often Outperform Franchises

While big-name franchises offer brand recognition, local agencies often deliver better results in specific suburbs. A local agent who lives and works in the community typically has:
- Deeper buyer networks
- More off-market connections
- Greater accountability (their reputation is their business)
- More flexible, personalised service

At Thomson Property Group, our deep roots in the Burpengary and Moreton Bay community mean we know the local market at a level that national chains simply can't match. [Contact us](/contact) to discuss selling your property.`,
    faqs: [
      { question: 'What are typical real estate agent fees in Queensland?', answer: 'Real estate agent fees in Queensland typically range from 2% to 3.5% of the sale price, plus marketing costs. Fees vary by agent and region. Always get a clear breakdown of all costs before signing an agency agreement.' },
      { question: 'How do I find the best real estate agent for my suburb?', answer: 'Look for agents with a strong track record of recent sales in your specific suburb, positive client reviews, clear communication, and a tailored marketing strategy. Local agencies often outperform larger franchises in specific suburbs due to deeper community connections.' },
      { question: 'What questions should I ask a real estate agent before listing?', answer: 'Key questions include: their experience in your suburb, number of recent sales, marketing plan for your property, fee structure, references from recent clients, and their approach to off-market sales.' },
    ],
  },
];

export const NAV_ITEMS = [
  { label: 'Buy', href: '/off-market', children: [
    { label: 'Off-Market Properties', href: '/off-market' },
    { label: 'House & Land Packages', href: '/house-and-land' },
    { label: 'Recently Sold', href: '/sold' },
  ]},
  { label: 'Sell', href: '/sell' },
  { label: 'Rent', href: '/rentals' },
  { label: 'Suburbs', href: '#', children: [
    { label: 'Burpengary', href: '/suburbs/burpengary' },
    { label: 'Caboolture', href: '/suburbs/caboolture' },
    { label: 'Narangba', href: '/suburbs/narangba' },
    { label: 'Morayfield', href: '/suburbs/morayfield' },
    { label: 'Deception Bay', href: '/suburbs/deception-bay' },
    { label: 'North Lakes', href: '/suburbs/north-lakes' },
  ]},
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
