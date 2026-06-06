import portfolioOne from '../assets/itslancer/portfolio-1.jpg'
import portfolioTwo from '../assets/itslancer/portfolio-2.jpg'
import portfolioThree from '../assets/itslancer/portfolio-3.jpg'
import projectOne from '../assets/itslancer/project-1.jpg'
import projectTwo from '../assets/itslancer/project-2.jpg'
import projectThree from '../assets/itslancer/project-3.jpg'
import projectFour from '../assets/itslancer/project-4.jpg'
import aboutOne from '../assets/itslancer/about-1.jpg'
import aboutTwo from '../assets/itslancer/about-2.jpg'

export const services = [
  {
    title: 'Web Development',
    description:
      'High-performance websites designed to convert visitors into customers.',
  },
  {
    title: 'App Development',
    description:
      'Scalable mobile applications built for speed and usability.',
  },
  {
    title: 'Branding & Identity Design',
    description:
      'Professional logo design, letterheads, and visiting cards that build brand credibility.',
  },
  {
    title: 'Resume & Portfolio Building',
    description:
      'Modern, ATS-friendly resumes and professional portfolios that help you stand out.',
  },
]

export const homePortfolio = [
  {
    image: portfolioOne,
    title: 'Business Website',
    description: 'Modern responsive website designed for a local startup.',
  },
  {
    image: portfolioTwo,
    title: 'Mobile App UI',
    description: 'User-friendly mobile app interface built for performance.',
  },
  {
    image: portfolioThree,
    title: 'Brand Identity Design',
    description: 'Complete logo and stationery design for a consulting firm.',
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Consultation',
    description:
      'We understand your goals, audience, and project requirements.',
  },
  {
    number: '02',
    title: 'Planning & Strategy',
    description:
      'We create a structured plan tailored to your business needs.',
  },
  {
    number: '03',
    title: 'Design & Development',
    description:
      'Our team builds your solution with precision and creativity.',
  },
  {
    number: '04',
    title: 'Launch & Support',
    description:
      'We deploy your project and provide ongoing support if needed.',
  },
]

export const servicePricing = [
  {
    title: 'Web Development',
    description:
      'Modern, responsive, and high-performance websites designed to grow your business.',
    plans: [
      {
        name: 'Basic',
        price: '₹4,999',
        features: [
          '1-3 Pages',
          'Responsive Design',
          'Basic SEO',
          'Delivery in 5 Days',
        ],
      },
      {
        name: 'Standard',
        price: '₹9,999',
        features: [
          'Up to 7 Pages',
          'Custom Design',
          'SEO Optimization',
          'Contact Form',
        ],
        popular: true,
      },
      {
        name: 'Premium',
        price: '₹18,999',
        features: [
          'Unlimited Pages',
          'Advanced UI/UX',
          'Speed Optimization',
          '1 Month Support',
        ],
      },
    ],
  },
  {
    title: 'Branding & Identity Design',
    description:
      'Professional logo, letterhead, and visiting card designs that elevate your brand.',
    dark: true,
    plans: [
      {
        name: 'Logo Design',
        price: '₹1,999',
        features: ['2 Concepts', 'High Resolution Files', '3 Revisions'],
      },
      {
        name: 'Brand Kit',
        price: '₹4,999',
        features: [
          'Logo + Letterhead',
          'Visiting Card Design',
          'Brand Colors & Fonts',
        ],
      },
    ],
  },
]

export const aboutFeatures = [
  {
    title: 'Client-Focused Approach',
    description: 'We understand your goals before building solutions.',
  },
  {
    title: 'Modern & Scalable Solutions',
    description: 'Our designs are clean, responsive, and future-ready.',
  },
  {
    title: 'Reliable Support',
    description: 'We stay connected even after project completion.',
  },
]

export const portfolioProjects = [
  {
    image: projectOne,
    title: 'Business Website',
    description: 'Responsive corporate website',
    category: 'Web',
  },
  {
    image: projectTwo,
    title: 'Mobile App UI',
    description: 'Clean and modern interface',
    category: 'App',
  },
  {
    image: projectThree,
    title: 'Logo & Branding',
    description: 'Complete identity design',
    category: 'Branding',
  },
  {
    image: projectFour,
    title: 'Resume Design',
    description: 'ATS-friendly professional resume',
    category: 'Resume',
  },
]

export const navItems = [
  { key: 'home', label: 'ITsLancer' },
  { key: 'services', label: 'Services' },
  { key: 'portfolio', label: 'Portfolio' },
  { key: 'about', label: 'About' },
  { key: 'contact', label: 'Contact' },
]

export const filters = ['All', 'Web', 'App', 'Branding', 'Resume']

export const aboutImages = { aboutOne, aboutTwo }

export const contactInfo = {
  email: 'sukhpreetsingh1689@gmail.com',
  phone: '+91 7051179166',
  location: 'India',
  availability: 'Monday - Saturday',
  responseTime: 'We typically respond within 24 hours.',
}
