export type BusinessSegmentId =
  | 'politicians'
  | 'doctors'
  | 'pg-hostels'
  | 'retail-local'
  | 'real-estate'
  | 'other';

export interface IndustrySegment {
  id: Exclude<BusinessSegmentId, 'other'>;
  categoryLabel: string;
  shortTitle: string;
  headline: string;
  description: string;
  challengeSummary: string;
  approachSummary: string;
  services: string[];
  ctaLabel: string;
  badgeClass: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  iconName:
    | 'Compass'
    | 'Megaphone'
    | 'Sparkles'
    | 'Globe'
    | 'Search'
    | 'Target'
    | 'Share2'
    | 'Briefcase';
  spanClass: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface Differentiator {
  title: string;
  description: string;
  iconName: 'Building2' | 'Layers' | 'Zap' | 'BarChart3' | 'Cpu' | 'TrendingUp' | 'ShieldCheck';
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const CONTACT_INFO = {
  brandName: 'GROWSCA',
  tagline: 'Your Growth. Our Strategy.',
  domain: 'https://growsca.in',
  email: 'contact.growsca@gmail.com',
  primaryPhoneRaw: '9060487676',
  primaryPhoneDisplay: '+91 90604 87676',
  primaryWhatsApp: '919060487676',
  secondaryPhoneRaw: '7488864623',
  secondaryPhoneDisplay: '+91 74888 64623',
  secondaryWhatsApp: '917488864623',
  address:
    'Growsca, Marathahalli - Sarjapur Outer Ring Road, Kadubeesanahalli, Bengaluru, Karnataka 560103',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Marathahalli+-+Sarjapur+Outer+Ring+Road,+Kadubeesanahalli,+Bengaluru,+Karnataka+560103',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Who We Help', href: '#who-we-help' },
  { label: 'Services', href: '#services' },
  { label: 'Our Approach', href: '#approach' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const INDUSTRY_SEGMENTS: IndustrySegment[] = [
  {
    id: 'politicians',
    categoryLabel: 'Politician / Public Representative',
    shortTitle: 'Politicians & Public Representatives',
    headline: 'Build Your Public Identity.',
    description:
      'Strengthen your digital presence, communicate your vision and build a professional public identity through strategic branding and digital communication.',
    challengeSummary:
      'Inconsistent messaging, fragmented social presence, and unorganized digital outreach weaken public connection and visibility.',
    approachSummary:
      'We architect a dignified, structured communication ecosystem that keeps constituents informed, engaged, and connected to your work.',
    services: [
      'Personal Branding',
      'Professional Website Development',
      'Social Media Management',
      'Public Communication Strategy',
      'Digital Content & Creative Design',
      'Online Reputation Management',
      'Digital Outreach & Campaign Communication',
    ],
    ctaLabel: 'Grow Your Public Presence',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    id: 'doctors',
    categoryLabel: 'Doctor / Clinic',
    shortTitle: 'Doctors & Clinics',
    headline: 'Build Trust. Grow Your Practice.',
    description:
      'Help patients discover your practice, understand your services and connect with you through a professional digital presence.',
    challengeSummary:
      'Patients search online before booking an appointment—an outdated profile or unclear clinic website costs trust and enquiries.',
    approachSummary:
      'We position your expertise clearly across search, maps, and web while streamlining appointment and patient enquiry flows.',
    services: [
      'Doctor & Clinic Website',
      'Google Business Profile Optimization',
      'Local SEO',
      'Doctor Personal Branding',
      'Social Media Management',
      'Appointment Booking Integration',
      'Clinic Branding',
      'Patient Enquiry Systems',
    ],
    ctaLabel: 'Grow Your Practice',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    id: 'pg-hostels',
    categoryLabel: 'PG / Hostel',
    shortTitle: 'PG Owners & Hostels',
    headline: 'More Visibility. More Bookings.',
    description:
      'Help students and working professionals discover your property, explore your facilities and enquire about available rooms.',
    challengeSummary:
      'Relying only on word-of-mouth or third-party portals reduces control over room occupancy, margins, and brand credibility.',
    approachSummary:
      'We turn your PG or hostel into a searchable, high-trust digital destination with direct WhatsApp room enquiries and local map dominance.',
    services: [
      'PG & Hostel Website',
      'Room & Property Showcases',
      'Google Maps Optimization',
      'Local SEO',
      'Lead Generation',
      'WhatsApp Booking Integration',
      'Social Media Marketing',
      'Branding & Property Creatives',
    ],
    ctaLabel: 'Fill Your Vacancies',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200',
  },
  {
    id: 'retail-local',
    categoryLabel: 'Retail Shop / Local Business',
    shortTitle: 'Shops & Local Businesses',
    headline: 'Take Your Local Business Further.',
    description:
      'Build a strong digital identity, reach more customers and make your local business easier to discover online.',
    challengeSummary:
      'Great local stores often lose nearby buyers to more visible competitors simply because customers cannot find them or browse offerings online.',
    approachSummary:
      'We combine sharp retail branding, local search visibility, digital catalogues, and WhatsApp commerce to drive walk-ins and direct orders.',
    services: [
      'Business Branding',
      'Website & Online Catalogue',
      'Google Business Profile',
      'Local Digital Marketing',
      'Social Media Management',
      'WhatsApp Business Integration',
      'Promotional Campaigns',
      'Customer Acquisition Strategy',
    ],
    ctaLabel: 'Grow Your Business',
    badgeClass: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
  },
  {
    id: 'real-estate',
    categoryLabel: 'Real Estate / Property Developer',
    shortTitle: 'Real Estate & Developers',
    headline: 'Showcase Projects. Accelerate Sales.',
    description:
      'Help homebuyers and investors discover your properties, explore project details and connect directly with your sales team through high-trust digital campaigns.',
    challengeSummary:
      'Relying only on brokers or listing portals lowers margins and makes it harder to build trust around new residential or commercial projects.',
    approachSummary:
      'We build high-converting project websites, targeted lead generation campaigns, and direct WhatsApp site-visit funnels for qualified buyer enquiries.',
    services: [
      'Real Estate & Project Websites',
      'Property Lead Generation Campaigns',
      'Google & Meta Performance Ads',
      'Local SEO & Google Maps Visibility',
      'Project Branding & Brochure Design',
      'Virtual Tour & Property Showcases',
      'WhatsApp Site-Visit Funnels',
      'Social Media & Video Marketing',
    ],
    ctaLabel: 'Accelerate Property Sales',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'business-growth-strategy',
    title: 'Business Growth Strategy',
    description:
      'Understand your business, identify opportunities, analyze challenges and create a clear growth roadmap.',
    deliverables: ['Market Positioning', 'Channel Roadmap', 'Conversion Architecture'],
    iconName: 'Compass',
    spanClass: 'md:col-span-2 lg:col-span-2',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description:
      'Build digital campaigns to increase awareness, generate enquiries and acquire customers.',
    deliverables: ['Paid Campaigns', 'Audience Targeting', 'Funnel Execution'],
    iconName: 'Megaphone',
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    id: 'branding-identity',
    title: 'Branding & Identity',
    description:
      'Develop a recognizable brand through logo design, brand identity, creative direction and communication.',
    deliverables: ['Visual Identity', 'Brand Guidelines', 'Messaging Systems'],
    iconName: 'Sparkles',
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    id: 'website-development',
    title: 'Website Design & Development',
    description:
      'Create responsive, fast, professional websites designed to build credibility and generate enquiries.',
    deliverables: ['Responsive UI/UX', 'Speed Optimization', 'Enquiry Capture'],
    iconName: 'Globe',
    spanClass: 'md:col-span-2 lg:col-span-2',
  },
  {
    id: 'seo-online-visibility',
    title: 'SEO & Online Visibility',
    description:
      'Improve your online discoverability through search engine optimization and local search strategies.',
    deliverables: ['Local Search', 'Google Business Profile', 'Technical SEO'],
    iconName: 'Search',
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    id: 'lead-generation',
    title: 'Lead Generation & Conversion',
    description:
      'Create systems that attract potential customers and turn enquiries into business opportunities.',
    deliverables: ['Landing Experiences', 'WhatsApp Flows', 'Lead Qualification'],
    iconName: 'Target',
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    id: 'social-media-management',
    title: 'Social Media Management',
    description:
      'Build a consistent social media presence through content strategy, creatives and community engagement.',
    deliverables: ['Content Calendars', 'Creative Production', 'Audience Engagement'],
    iconName: 'Share2',
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    id: 'business-consulting',
    title: 'Business Consulting',
    description:
      'Understand your business challenges and identify practical opportunities to improve operations and growth.',
    deliverables: ['Growth Audits', 'Digital Transformation', 'Execution Advisory'],
    iconName: 'Briefcase',
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'DISCOVER',
    description:
      'We understand your business, audience, current challenges and objectives.',
    deliverable: 'Business Discovery & Gap Analysis',
  },
  {
    number: '02',
    title: 'STRATEGIZE',
    description:
      'We create a customized roadmap based on your business requirements.',
    deliverable: 'Tailored Growth Blueprint',
  },
  {
    number: '03',
    title: 'EXECUTE',
    description:
      'We implement marketing, branding, digital and technology solutions.',
    deliverable: 'Brand, Web & Campaign Launch',
  },
  {
    number: '04',
    title: 'OPTIMIZE & GROW',
    description:
      'We track progress, analyze performance and continuously improve the strategy.',
    deliverable: 'Ongoing Refinement & Scaling',
  },
];

export const DIFFERENTIATORS: Differentiator[] = [
  {
    title: 'Business-first approach',
    description:
      'Every creative decision, campaign, and web page starts from your real commercial or public objective—not vanity trends.',
    iconName: 'Building2',
  },
  {
    title: 'Customized strategies for different industries',
    description:
      'A clinic needs patient trust, a PG needs occupancy velocity, and a public leader needs structured outreach. We never recycle templates.',
    iconName: 'Layers',
  },
  {
    title: 'Strategy combined with execution',
    description:
      'We do not hand over a slide deck and walk away. We design the roadmap and build the digital assets required to execute it.',
    iconName: 'Zap',
  },
  {
    title: 'Marketing backed by performance insights',
    description:
      'Decisions are guided by measurable enquiry signals, visibility improvements, and real customer behavior.',
    iconName: 'BarChart3',
  },
  {
    title: 'Creative and technology under one roof',
    description:
      'Brand design, web engineering, local SEO, content, and WhatsApp lead workflows work seamlessly together.',
    iconName: 'Cpu',
  },
  {
    title: 'Focus on sustainable business growth',
    description:
      'We build durable brand equity and owned digital channels—websites, search visibility, and reputation—that compound over time.',
    iconName: 'TrendingUp',
  },
  {
    title: 'Transparent communication',
    description:
      'Direct access, clear deliverables, honest expectations, and straightforward reporting at every stage of engagement.',
    iconName: 'ShieldCheck',
  },
];

export const ASSESSMENT_OPTIONS = {
  businessTypes: [
    'Politician / Public Representative',
    'Doctor / Clinic',
    'PG / Hostel',
    'Retail Shop',
    'Real Estate / Property Developer',
    'Other',
  ],
  challenges: [
    'Not getting enough customers',
    'Poor online visibility',
    'Need a professional website',
    'Weak branding and identity',
    'Marketing is not generating results',
    'Business growth has become stagnant',
    'Need an overall growth strategy',
  ],
  goals: [
    'Increase enquiries',
    'Generate more bookings',
    'Build a stronger brand',
    'Improve online presence',
    'Grow revenue',
    'Build a complete digital ecosystem',
  ],
};

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'What does Growsca do?',
    answer:
      'Growsca is a business growth and digital strategy agency. We combine growth strategy, branding, website design and development, local SEO, social media management, and lead generation systems to help businesses strengthen their online presence and generate consistent enquiries.',
  },
  {
    question: 'Which types of businesses do you work with?',
    answer:
      'We specialize in five core segments: Politicians & Public Representatives, Doctors, Clinics & Healthcare Businesses, PG Owners & Hostel Businesses, Retail Shops & Local Businesses, and Real Estate & Property Developers. If you run another growth-focused business, we also build tailored strategies based on your goals.',
  },
  {
    question: 'Do you provide website development?',
    answer:
      'Yes. We design and develop modern, fast, mobile-responsive websites built specifically for credibility and conversion—including clinic websites with appointment flows, PG property showcases with WhatsApp booking integration, real estate project showcase websites, retail online catalogues, and official public representative websites.',
  },
  {
    question: 'Can you help generate more leads and enquiries?',
    answer:
      'Yes. Generating qualified enquiries is central to our approach. We align your website, Google Business Profile, local search visibility, targeted campaigns, and direct WhatsApp enquiry flows so interested prospects can reach you with minimal friction.',
  },
  {
    question: 'Do you offer customized marketing strategies?',
    answer:
      'Absolutely. We do not use one-size-fits-all packages. Before recommending any channel or deliverable, we study your category, audience, competition, and current bottlenecks to create a roadmap tailored specifically to your objectives.',
  },
  {
    question: 'Can you manage our social media accounts?',
    answer:
      'Yes. We handle end-to-end social media management, including content strategy, visual creative design, consistent publishing, brand voice alignment, and audience engagement tailored to your segment.',
  },
  {
    question: 'Do you work with businesses that are just starting?',
    answer:
      'Yes. Whether you are launching a new clinic, opening a new PG property, launching a new real estate project, establishing your public identity, or taking an existing local store digital for the first time, we help you build a strong foundation from day one.',
  },
  {
    question: 'How can I get started with Growsca?',
    answer:
      'You can complete our 1-minute Interactive Growth Assessment on this page, fill out the Contact form, or message us directly on WhatsApp at +91 90604 87676. Our team will review your requirements and schedule a discovery conversation.',
  },
];
