// All content lives here (not in JSX). Pages only decide how to show it.

export const profile = {
  name: 'Jasper Teo Kheng Cher',
  initials: 'JT',
  role: 'IT Student & Ambitious Software Developer',
  location: 'Singapore · on exchange at Gachon University, Seoul',
  bio: [
    'I build web experiences where the interaction is the point: animated, accessible and fast.',
    "I'm a Year 2 Information Technology student at Nanyang Polytechnic and currently on exchange at Gachon University, studying Computer Engineering including this Web Programming course.",
  ],
  codingSince: 2023, // year I started my IT studies; "years coding" on the home page is computed from it
}

export const education = [
  { school: 'Gachon University', programme: 'Computer Engineering (exchange)', period: 'Sep – Dec 2026' },
  { school: 'Nanyang Polytechnic', programme: 'Diploma in Information Technology', period: '2025 – 2028' },
  { school: 'Institute of Technical Education', programme: 'Higher Nitec in IT Applications Development', period: '2023 – 2025' },
]

export const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python', 'Flask', 'PostgreSQL', 'Git', 'Figma']

export const projects = [
  {
    id: 'jbtc',
    title: 'Jalan Besar Town Council',
    year: 2024,
    category: 'Internship',
    summary: 'A resident-facing council website built in WordPress.',
    description:
      'My first internship project: a website for Jalan Besar Town Council, built in WordPress with Elementor and the OceanWP theme.',
    tags: ['WordPress', 'Elementor', 'Web Design'],
    href: 'https://jbtc.org.sg/',
  },
  {
    id: 'sft',
    title: 'SF Technologies',
    year: 2024,
    category: 'Internship',
    summary: 'A company website for a Singapore web development firm.',
    description: 'My second internship project: the company website for SF Technologies, built in WordPress with Elementor.',
    tags: ['WordPress', 'Elementor', 'Web Design'],
    href: 'https://sftechnologies.co/',
  },
  {
    id: 'resumematch',
    title: 'ResumeMatch',
    year: 2025,
    category: 'Industry',
    summary: 'An AI portal that scores resumes against job descriptions.',
    description:
      'An industry project with SCCCI. A Python and Flask portal with a SQLite database that uses the Gemini API to score a resume against a job description.',
    tags: ['Python', 'Flask', 'SQLite', 'Gemini API'],
  },
  {
    id: 'efar',
    title: 'EFAR Hub',
    year: 2026,
    category: 'Industry',
    summary: "A finance automation platform replacing an ambulance company's paper memos.",
    description:
      'An industry project with SCCCI. A React and Node.js platform with a PostgreSQL database and Xero API integration that replaces paper memos.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Xero API'],
    href: 'https://efar-platform.vercel.app/login',
  },
  {
    id: 'booksearch',
    title: 'Book Search App',
    year: 2026,
    category: 'Course',
    summary: 'Search millions of books with the Open Library API.',
    description: 'A Web Programming course project built with plain JavaScript and fetch(), deployed on GitHub Pages.',
    tags: ['JavaScript', 'fetch()', 'GitHub Pages'],
    href: 'https://secbest.github.io/webpro-book-search/',
  },
  {
    id: 'wind',
    title: 'Gachon WIND Baseball Club site',
    year: 2026,
    category: 'Course',
    summary: 'A keyboard-friendly club website with a Lighthouse accessibility score of 100.',
    description:
      "Team 16's proposal for a better Gachon WIND Baseball Club website, in hand-written HTML and CSS with a skip link and full keyboard support.",
    tags: ['HTML', 'CSS', 'Accessibility'],
    href: 'https://secbest.github.io/WebProgrammingGachon/project/',
  },
]

export const allTech = [...new Set(projects.flatMap((p) => p.tags))].sort((a, b) => a.localeCompare(b))
