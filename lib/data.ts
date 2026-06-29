import type {
  Project, Experience, Education, Certificate,
  Skill, Achievement, Service, BlogPost, Testimonial, Stat
} from '@/types'

export const PERSONAL_INFO = {
  name: 'Renas D. Talabani',
  title: 'Communication & Business Development Supervisor | GYM Trainer | Founder @ K&I Innovation',
  taglines: [
    'Founder @ K&I Innovation',
    'Business Development Supervisor',
    'Certified GYM Trainer',
    'Physical Education Specialist',
    'App Developer (Flutter & Dart)',
    'Web Solutions Consultant',
  ],
  email: 'renastalabani@gmail.com',
  phone: '+964 770 157 1162',
  location: 'Kurdistan Region, Iraq',
  website: 'www.renastalabani.com',
  github: 'https://github.com/RenasTalabani',
  linkedin: 'https://linkedin.com/in/renastalabani',
  facebook: 'https://facebook.com/renastalabani',
  instagram: 'https://www.instagram.com/renas.talabani/',
  whatsapp: '+9647701571162',
  bio: `Experienced Communication & Business Development Supervisor based in the Kurdistan Region of Iraq. I hold a High Diploma and Bachelor's degree in Physical Education & Sports from the University of Sulaymaniyah. Currently serving as GYM & Pool Supervisor at Dania Sport Zone, leading a team of 13 staff. I am also the Founder of K&I Innovation — delivering technology and business development solutions across the region through mobile and web platforms built with Flutter & Dart.`,
  shortBio: 'Founder @ K&I Innovation | Communication & Business Development Supervisor | GYM Trainer based in Kurdistan, Iraq.',
  avatar: '/images/avatar.jpg',
  cvUrl: '/cv/renas-talabani-cv.pdf',
  yearsOfExperience: 10,
}

export const STATS: Stat[] = [
  { label: 'Years of Experience', value: 10, suffix: '+' },
  { label: 'Projects Completed', value: 30, suffix: '+' },
  { label: 'Staff Supervised', value: 13, suffix: '+' },
  { label: 'Languages Spoken', value: 3, suffix: '' },
]

export const EXPERIENCES: Experience[] = [
  {
    id: '0',
    role: 'Founder',
    company: 'K&I Innovation',
    location: 'Kurdistan Region, Iraq',
    startDate: '2024-01',
    endDate: null,
    current: true,
    description: [
      'Founded K&I Innovation to deliver technology and business development solutions across the Kurdistan Region',
      'Leading product development, client acquisition, and strategic partnerships',
      'Building mobile and web platforms for businesses in logistics, trading, and sports sectors',
    ],
    tech: ['Flutter & Dart', 'Business Development', 'Product Strategy', 'Team Building'],
  },
  {
    id: '1',
    role: 'GYM & Pool Supervisor',
    company: 'Dania Sport Zone',
    location: 'Kurdistan Region, Iraq',
    startDate: '2023-01',
    endDate: null,
    current: true,
    description: [
      'Supervise a team of 13 staff members, delegating tasks and ensuring smooth operations of both gym and pool areas',
      'Developed and implemented training programs for staff, enhancing team performance and service delivery',
      'Led health and safety initiatives, conducting regular inspections to ensure compliance with regulations',
      'Maintained high customer satisfaction while promoting a safe and welcoming environment for all members',
    ],
    tech: ['Team Leadership', 'Operations Management', 'Health & Safety', 'Staff Training'],
  },
  {
    id: '3',
    role: 'Gym & Pool Administrator',
    company: 'Dania Sport Zone',
    location: 'Kurdistan Region, Iraq',
    startDate: '2022-01',
    endDate: '2023-01',
    current: false,
    description: [
      'Managed daily operations of the gym and pool facilities ensuring high standards of cleanliness and safety',
      'Handled member registration, scheduling, and inquiries, providing exceptional customer service',
      'Monitored and controlled inventory of supplies and equipment, optimizing operational efficiency',
    ],
    tech: ['Facility Management', 'Customer Service', 'Inventory Control'],
  },
  {
    id: '4',
    role: 'Sport Supervisor & Teacher',
    company: 'Asuda School (with GIZ / REACH)',
    location: 'Kurdistan Region, Iraq',
    startDate: '2022-01',
    endDate: '2022-12',
    current: false,
    description: [
      'Supervised and coordinated sports programs, fostering teamwork, discipline, and physical development',
      'Designed and implemented engaging lesson plans integrating physical education with personal growth',
      'Collaborated with GIZ/REACH to ensure effective delivery of educational initiatives',
    ],
    tech: ['Physical Education', 'Curriculum Design', 'Youth Development'],
  },
  {
    id: '5',
    role: 'Teacher',
    company: 'Public / Private Schools',
    location: 'Kurdistan Region, Iraq',
    startDate: '2018-01',
    endDate: '2020-12',
    current: false,
    description: [
      'Designed and delivered student-centered lesson plans fostering critical thinking and academic excellence',
      'Implemented effective classroom management strategies for an inclusive and disciplined environment',
      'Mentored students in achieving academic and personal goals, emphasizing holistic development',
    ],
    tech: ['Teaching', 'Lesson Planning', 'Classroom Management'],
  },
  {
    id: '6',
    role: 'Sale Supervisor & Accountant',
    company: 'London Fashion Shop',
    location: 'Kurdistan Region, Iraq',
    startDate: '2015-01',
    endDate: '2016-12',
    current: false,
    description: [
      'Supervised sales teams, set targets, and monitored performance to drive revenue growth',
      'Managed accounting operations including daily financial transactions, budgeting, and reporting',
      'Developed and implemented sales strategies, enhancing product visibility and store profitability',
    ],
    tech: ['Sales Management', 'Accounting', 'Budgeting'],
  },
  {
    id: '7',
    role: 'Accountant & Organizer',
    company: 'Taous Mini Market',
    location: 'Kurdistan Region, Iraq',
    startDate: '2012-01',
    endDate: '2014-12',
    current: false,
    description: [
      'Managed financial records, prepared budgets, and ensured accurate bookkeeping',
      'Organized inventory and streamlined procurement processes to enhance operational efficiency',
      'Handled customer accounts and facilitated transactions ensuring excellent service',
    ],
    tech: ['Bookkeeping', 'Inventory Management', 'Customer Accounts'],
  },
]

export const EDUCATION: Education[] = [
  {
    id: '1',
    degree: 'High Diploma in Physical Education and Sports Specialist',
    institution: 'University of Sulaymaniyah',
    location: 'Sulaymaniyah, Kurdistan',
    startDate: '2020',
    endDate: '2021',
    description: 'Advanced specialization in physical education, sports science, and sports management.',
  },
  {
    id: '2',
    degree: 'Bachelor in Physical Education and Sports Specialist',
    institution: 'University of Sulaymaniyah',
    location: 'Sulaymaniyah, Kurdistan',
    startDate: '2015',
    endDate: '2019',
    description: 'Comprehensive study of physical education, sports science, coaching, and human performance.',
  },
]

export const CERTIFICATES: Certificate[] = [
  {
    id: '1',
    name: 'High Diploma — Physical Education & Sports Specialist',
    issuer: 'University of Sulaymaniyah',
    date: '2021',
  },
  {
    id: '2',
    name: 'Trainings & Certifications',
    issuer: 'Available upon request',
    date: '2024',
  },
]

export const SKILLS: Skill[] = [
  // IT / Tech
  { name: 'Flutter & Dart', level: 85, category: 'frontend' },
  { name: 'Kotlin (Android)', level: 70, category: 'frontend' },
  { name: 'Android Studio', level: 75, category: 'frontend' },
  { name: 'SQL', level: 80, category: 'database' },
  { name: 'Power BI', level: 75, category: 'tools' },
  { name: 'Microsoft Office', level: 90, category: 'tools' },
  { name: 'Google Workspace', level: 88, category: 'tools' },
  { name: 'BOX (Cloud Storage)', level: 80, category: 'tools' },
  // Business & Management
  { name: 'Team Leadership', level: 92, category: 'business' },
  { name: 'Project Coordination', level: 90, category: 'business' },
  { name: 'Business Development', level: 88, category: 'business' },
  { name: 'Reporting & Analytics', level: 85, category: 'business' },
  { name: 'Data Organization', level: 88, category: 'business' },
  { name: 'System Administration', level: 80, category: 'business' },
  // Sports & Fitness
  { name: 'GYM & Pool Management', level: 95, category: 'sports' },
  { name: 'Staff Training & Coaching', level: 92, category: 'sports' },
  { name: 'Physical Education', level: 95, category: 'sports' },
  { name: 'Health & Safety Compliance', level: 90, category: 'sports' },
  { name: 'Sports Program Design', level: 88, category: 'sports' },
  // Languages
  { name: 'Kurdish (Native)', level: 100, category: 'languages' },
  { name: 'English (C2 Fluent)', level: 95, category: 'languages' },
  { name: 'Arabic (C2 Fluent)', level: 92, category: 'languages' },
]

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'SMT Shipment Platform',
    description: 'International freight forwarding platform for SMT Shipment — shipping between China, Iraq, Turkey and the Middle East with real-time tracking and customs clearance.',
    longDescription: 'Full-featured logistics platform built for SMT Shipment, one of the leading freight forwarders in the region. Covers air freight, sea freight, land transport, warehouse storage, and China product sourcing. Features multilingual support (Kurdish, Arabic, English), live shipment tracking, and an admin dashboard.',
    tech: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Supabase'],
    category: 'Business',
    featured: true,
    year: 2026,
    github: 'https://github.com/RenasTalabani/SMT-catalogue-',
    live: 'https://www.shipmentsmt.com/ku/',
  },
  {
    id: '2',
    title: 'Dar al Iraq',
    description: 'Corporate website for Dar al Iraq — a leading Iraqi trading and investment company operating across beauty, medical aesthetics, general trading, and manufacturing sectors.',
    longDescription: 'Built for Dar al Iraq, a Sulaymaniyah & Erbil-based trading and investment company established in 2024. The platform showcases their services across general trading, strategic investment, beauty & cosmetics, medical aesthetics, and manufacturing. Designed to bridge global markets with Iraqi businesses.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    category: 'Business',
    featured: true,
    year: 2024,
    live: 'https://daraliraq.co/',
  },
  {
    id: '3',
    title: 'SMT Inventory Management',
    description: 'Mobile inventory management system for SMT company built with Flutter/Dart — tracks stock, shipments, and warehouse operations.',
    tech: ['Flutter', 'Dart'],
    category: 'Mobile',
    featured: true,
    year: 2026,
    github: 'https://github.com/RenasTalabani/smt-inventory-management',
  },
  {
    id: '4',
    title: 'AI Trading System',
    description: 'AI-powered crypto trading intelligence platform that analyzes market data and provides trading signals and portfolio insights.',
    tech: ['Flutter', 'Dart', 'AI/ML'],
    category: 'AI',
    featured: false,
    year: 2026,
    github: 'https://github.com/RenasTalabani/ai-trading-system',
  },
  {
    id: '5',
    title: 'RT Editor',
    description: 'Custom rich text / code editor built with Flutter — a cross-platform editing tool for developers and content creators.',
    tech: ['Flutter', 'Dart'],
    category: 'Tools',
    featured: false,
    year: 2026,
    github: 'https://github.com/RenasTalabani/RT-editor',
  },
  {
    id: '6',
    title: 'SMT Mobile App',
    description: 'Mobile application for SMT Shipment company — allows clients to track shipments, request quotes, and manage orders on the go.',
    tech: ['Flutter', 'Dart'],
    category: 'Mobile',
    featured: false,
    year: 2026,
    github: 'https://github.com/RenasTalabani/SMT',
  },
]

export const PROJECT_CATEGORIES = ['All', 'Business', 'Mobile', 'AI', 'Tools']

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: '0',
    title: 'Founded K&I Innovation',
    description: 'Established K&I Innovation to deliver technology and business development solutions, building mobile and web platforms for clients across logistics, trading, and sports sectors in Kurdistan.',
    date: '2024',
    category: 'milestone',
  },
  {
    id: '1',
    title: 'GYM & Pool Supervisor — Dania Sport Zone',
    description: 'Promoted to Supervisor role leading a team of 13 staff across gym and pool operations, maintaining high standards of safety and customer satisfaction.',
    date: '2023',
    category: 'milestone',
  },
  {
    id: '2',
    title: 'High Diploma in Physical Education',
    description: 'Earned a High Diploma in Physical Education and Sports Specialist from the University of Sulaymaniyah.',
    date: '2021',
    category: 'certification',
  },
  {
    id: '4',
    title: 'Launched SMT Shipment Platform',
    description: 'Delivered the full SMT Shipment logistics platform — a multilingual freight forwarding system connecting China, Iraq, and Turkey.',
    date: '2026',
    category: 'milestone',
  },
  {
    id: '5',
    title: 'Launched Dar al Iraq Website',
    description: 'Built and launched the corporate platform for Dar al Iraq, a leading Iraqi trading and investment company serving 100+ clients.',
    date: '2024',
    category: 'milestone',
  },
  {
    id: '6',
    title: 'Bachelor in Physical Education',
    description: 'Graduated with a Bachelor\'s degree in Physical Education and Sports Specialist from the University of Sulaymaniyah.',
    date: '2019',
    category: 'certification',
  },
]

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Web Development',
    description: 'Modern, high-performance websites and web applications built with the latest technologies.',
    icon: 'Code',
    features: [
      'Next.js & React applications',
      'Responsive mobile-first design',
      'SEO optimization',
      'Performance optimization',
      'CMS integration',
      'API development',
    ],
  },
  {
    id: '2',
    title: 'Business Systems',
    description: 'Custom ERP, CRM, and management systems designed to streamline your business operations.',
    icon: 'Building',
    features: [
      'Inventory management',
      'Invoicing & accounting',
      'Customer management (CRM)',
      'Employee & HR management',
      'Analytics & reporting',
      'Multi-branch support',
    ],
  },
  {
    id: '3',
    title: 'Tourism Platforms',
    description: 'Digital platforms for tourism and hospitality businesses in the Kurdistan region.',
    icon: 'Map',
    features: [
      'Hotel & tour booking systems',
      'Online reservation management',
      'Multilingual support (EN/AR/KU)',
      'Payment gateway integration',
      'Travel guide content',
      'Admin dashboard',
    ],
  },
  {
    id: '4',
    title: 'Technical Consulting',
    description: 'Strategic technology consulting to help businesses make the right technical decisions.',
    icon: 'Lightbulb',
    features: [
      'Technology stack selection',
      'Architecture design',
      'Code review & audit',
      'Performance optimization',
      'Security assessment',
      'Team training & mentoring',
    ],
  },
]

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    slug: 'building-scalable-nextjs-apps',
    title: 'Building Scalable Next.js Applications in 2024',
    excerpt: 'Learn how to architect Next.js applications that scale with your business using best practices, proper caching strategies, and performance optimization techniques.',
    category: 'Development',
    tags: ['Next.js', 'React', 'Performance', 'Architecture'],
    date: '2024-10-15',
    readTime: 8,
    published: true,
  },
  {
    id: '2',
    slug: 'supabase-vs-firebase',
    title: 'Supabase vs Firebase: Which Backend is Right for Your Project?',
    excerpt: 'A comprehensive comparison of Supabase and Firebase for Next.js projects, covering pricing, features, performance, and real-world use cases.',
    category: 'Backend',
    tags: ['Supabase', 'Firebase', 'Database', 'Backend'],
    date: '2024-09-20',
    readTime: 10,
    published: true,
  },
  {
    id: '3',
    slug: 'tailwind-css-design-system',
    title: 'Creating a Design System with Tailwind CSS and Shadcn UI',
    excerpt: 'How to build a consistent, reusable design system for your web application using Tailwind CSS v4 and Shadcn UI components.',
    category: 'Design',
    tags: ['Tailwind CSS', 'Shadcn UI', 'Design System', 'CSS'],
    date: '2024-08-10',
    readTime: 6,
    published: true,
  },
  {
    id: '4',
    slug: 'building-for-kurdistan-market',
    title: 'Building Web Products for the Kurdistan Market',
    excerpt: 'Insights and lessons learned from building digital products for businesses in the Kurdistan region of Iraq — challenges, opportunities, and best practices.',
    category: 'Business',
    tags: ['Kurdistan', 'Iraq', 'Localization', 'Business'],
    date: '2024-07-05',
    readTime: 7,
    published: true,
  },
]

export const BLOG_CATEGORIES = ['All', 'Development', 'Backend', 'Design', 'Business']

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Ahmed Al-Rashid',
    role: 'CEO',
    company: 'Kurdistan Travels',
    content: 'Renas delivered an exceptional tourism platform that exceeded our expectations. The attention to detail and understanding of local market needs was impressive.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Sara Ibrahim',
    role: 'Business Owner',
    company: 'Ibrahim Trading Co.',
    content: 'The business management system built by Renas transformed our operations. We saved hours every day on inventory and invoicing tasks.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Karwan Mustafa',
    role: 'Startup Founder',
    company: 'TechKurd',
    content: 'Working with Renas was a great experience. Professional, communicative, and delivered exactly what we needed. Highly recommended.',
    rating: 5,
  },
]

export const SOCIAL_LINKS = {
  github: PERSONAL_INFO.github,
  linkedin: PERSONAL_INFO.linkedin,
  facebook: PERSONAL_INFO.facebook,
  instagram: PERSONAL_INFO.instagram,
  whatsapp: `https://wa.me/${PERSONAL_INFO.whatsapp}`,
  email: `mailto:${PERSONAL_INFO.email}`,
}

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Resume' },
  { href: '/projects', label: 'Projects' },
  { href: '/skills', label: 'Skills' },
  { href: '/achievements', label: 'Achievements' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]
