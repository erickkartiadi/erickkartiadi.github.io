import { IconButtonProps } from '@chakra-ui/react';
import { FaCss3, FaLaravel, FaReact } from 'react-icons/fa';
import { IoLogoHtml5, IoLogoJavascript } from 'react-icons/io';
import {
  SiChakraui,
  SiDotnet,
  SiFlutter,
  SiMaterialui,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiSupabase
} from 'react-icons/si';
import {
  TbBrandFigma,
  TbBrandFirebase,
  TbBrandReactNative
} from 'react-icons/tb';

// ─── Brand Icon Type ─────────────────────────────────────
export interface BrandIconData {
  label: string;
  icon: IconButtonProps['icon'];
}

// ─── Project Type & Data ─────────────────────────────────
export interface ProjectData {
  href: string;
  preview?: string;
  src: string;
  alt: string;
  year: string;
  name: string;
  description: string;
  brands: BrandIconData[];
}

export const projects: ProjectData[] = [
  {
    href: 'https://orderkita.vercel.app/',
    src: require('../assets/orderkita.png'),
    alt: 'OrderKita web-based operations system for Indonesian maker SMBs screenshot',
    description:
      'I built OrderKita for Indonesian makers to manage orders, costs and invoices. Packing an order deducts its components from stock exactly once, even after repeated updates.',
    name: 'OrderKita',
    preview: 'Preview dashboard',
    year: '2026',
    brands: [
      { icon: <SiNextdotjs />, label: 'Next.js' },
      { icon: <SiDotnet />, label: '.NET' },
      { icon: <SiPostgresql />, label: 'PostgreSQL' }
    ]
  },
  {
    href: 'https://coink-plus.vercel.app/',
    src: require('../assets/coinkplus.png'),
    alt: 'Coink+ collaborative money tracking application screenshot',
    description:
      'I built shared budgets for families and small businesses. Supabase functions track who owes what and record repayments between members.',
    name: 'Coink+',
    year: '2025',
    brands: [
      { icon: <SiFlutter />, label: 'Flutter' },
      { icon: <SiSupabase />, label: 'Supabase' }
    ]
  },
  {
    href: 'https://github.com/erickkartiadi/lyself',
    src: require('../assets/lyself.png'),
    alt: 'Lyself mental health application screenshot',
    description:
      'A mobile app that brings mental health consultations, peer communities and self-care tools together.',
    name: 'Lyself',
    year: '2022',
    brands: [
      { icon: <TbBrandReactNative />, label: 'React Native' },
      { icon: <TbBrandFirebase />, label: 'Firebase' },
      { icon: <TbBrandFigma />, label: 'Figma' }
    ]
  },
  {
    href: 'https://github.com/erickkartiadi/treloor-backend',
    src: require('../assets/treloor.png'),
    alt: 'Treloor kanban board application screenshot',
    description:
      'A kanban board for organizing tasks and tracking project progress.',
    name: 'Treloor',
    year: '2021',
    brands: [
      { icon: <FaReact />, label: 'ReactJS' },
      { icon: <SiChakraui />, label: 'Chakra UI' },
      { icon: <SiNestjs />, label: 'NestJS' }
    ]
  },
  {
    href: 'https://dribbble.com/shots/15704975-FUNDSTACK-Crowdfunding-Mobile-App-Design',
    src: require('../assets/fundstack.png'),
    alt: 'Fundstack crowdfunding app design screenshot',
    description:
      'Crowdfunding website that enables everyone to raise money for their products.',
    name: 'Fundstack',
    year: '2021',
    brands: [{ icon: <TbBrandFigma />, label: 'Figma' }]
  },
  {
    href: 'https://erickkartiadi.github.io/ababa-steak/',
    src: require('../assets/ababa-steak.png'),
    alt: 'Ababa Steak landing page redesign screenshot',
    description:
      'Restaurant website with seasonal menus and table reservations.',
    name: 'Ababa Steak',
    year: '2021',
    brands: [
      { icon: <IoLogoHtml5 />, label: 'HTML' },
      { icon: <FaCss3 />, label: 'CSS' },
      { icon: <IoLogoJavascript />, label: 'Javascript' }
    ]
  },
  {
    href: 'https://github.com/erickkartiadi/AlphaBook',
    src: require('../assets/alphabook.png'),
    alt: 'AlphaBook library management website screenshot',
    description: 'Simple responsive library management website.',
    name: 'AlphaBook',
    year: '2020',
    brands: [
      { icon: <FaLaravel />, label: 'Laravel' },
      { icon: <FaCss3 />, label: 'CSS' }
    ]
  },
  {
    href: 'https://erickkartiadi.github.io/movie-app/',
    src: require('../assets/movie-app.png'),
    alt: 'Movie News search website screenshot',
    description: 'Search for movies and explore their details.',
    name: 'Movie News',
    year: '2020',
    brands: [
      { icon: <FaReact />, label: 'ReactJS' },
      { icon: <SiMaterialui />, label: 'Material UI' }
    ]
  },
  {
    href: 'https://erickkartiadi.github.io/Todo-List/',
    src: require('../assets/todo.png'),
    alt: 'Todo List application screenshot',
    description: 'Simple todo list app.',
    name: 'Todo List',
    year: '2020',
    brands: [
      { icon: <FaReact />, label: 'ReactJS' },
      { icon: <SiMaterialui />, label: 'Material UI' }
    ]
  }
];

// ─── Timeline Card Type & Data ───────────────────────────
export interface TimelineCardData {
  title: string;
  subtitle: string;
  caption: string;
  highlights?: string[];
  backgroundUrl?: string;
  href?: string;
  label?: string;
}

export const experiences: TimelineCardData[] = [
  {
    title: 'System Analyst',
    subtitle: 'PT Tera Multi Wahana',
    caption: 'Aug 2024 – Present',
    highlights: [
      'I design distribution systems and lead four programmers, from effort estimates to code reviews.',
      'I built SQL Server reporting for sales, inventory and discounts using Analysis Services.',
      'I reduced morning sync delays for field sales teams by preparing their mobile data before peak hours.'
    ]
  },
  {
    title: 'Software Engineer',
    subtitle: 'PT Tera Multi Wahana',
    caption: 'Aug 2023 – Jul 2024',
    highlights: [
      'I developed desktop and mobile tools for purchasing, inventory, sales and offline order entry.',
      'I built web workflows for distributor onboarding, closures and promotion approvals.'
    ]
  },
  {
    title: 'Software Engineer Intern',
    subtitle: 'PT Tera Multi Wahana',
    caption: 'Feb – Jul 2023'
  },
  {
    title: 'Network Administrator Intern',
    subtitle: 'PT Angkasa Pura II',
    caption: 'Oct – Dec 2019'
  }
];

export const education: TimelineCardData[] = [
  {
    title: 'Master of Computer Science',
    subtitle: 'BINUS University',
    caption: 'Sep 2023 - Mar 2025',
    backgroundUrl: './images/binus.jpeg'
  },
  {
    title: 'Bachelor of Computer Science',
    subtitle: 'BINUS University',
    caption: 'Aug 2020 - Sep 2023',
    backgroundUrl: './images/binus.jpeg'
  },
  {
    title: 'Computer & Network Engineering',
    subtitle: 'SMK Kristen Immanuel Pontianak',
    caption: '2017 - 2020',
    backgroundUrl: './images/smk.jpg'
  }
];

export const certifications: TimelineCardData[] = [
  {
    title: 'Alibaba Cloud Certified Associate',
    subtitle: 'Alibaba Cloud',
    caption: '2024'
  },
  {
    title: 'Junior Network Administrator',
    subtitle: 'Badan Nasional Sertifikasi Profesi',
    caption: '2020'
  },
  {
    title: 'Instructor of Educational Game Development',
    subtitle: '2nd Phase of SEA Creative Camp',
    caption: 'July 2018',
    href: 'https://ecertificate.seameo.org/verify?certificate_no=SEAMEO/2018/07/2ndSEACC-EDUGAME-I/000008',
    label: 'Show Credentials'
  }
];

export const activities: TimelineCardData[] = [
  {
    title: 'Participant in Web Technologies',
    subtitle: '13th National Selection for ASEAN Skill Competition',
    caption: '20 - 23 August 2019'
  },
  {
    title: '3rd Winner of Educational Game Development',
    subtitle: 'SEA Creative Camp, National Students Skills Competition XXVI',
    caption: '6 - 12 May 2018'
  }
];
