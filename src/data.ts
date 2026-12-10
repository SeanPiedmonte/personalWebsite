// All site content lives here, so updating the portfolio means editing this file only.

export interface Link {
  label: string
  href: string
}

export interface Profile {
  name: string
  title: string
  tagline: string
  email: string
  resumeUrl: string | null
  socials: Link[]
}

export interface SkillGroup {
  group: string
  items: string[]
}

export interface ExperienceEntry {
  role: string
  org: string
  period: string
  points: string[]
  links?: Link[]
}

export interface Project {
  name: string
  description: string
  tags: string[]
  href?: string
  kind?: 'product'
  wip?: boolean
}

export const profile: Profile = {
  name: 'Sean Piedmonte',
  title: 'Software Engineer',
  tagline: 'Software engineer at the Department of Defense and founder of NOQA Consulting, building web products, REST APIs and AI tooling.',
  email: 'seanpiedmonte@gmail.com',
  resumeUrl: '/resume.pdf', // served from public/resume.pdf
  socials: [
    { label: 'GitHub', href: 'https://github.com/SeanPiedmonte' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sean-piedmonte-354533193/' },
    { label: 'Instagram', href: 'https://www.instagram.com/seanpiedy85/' },
  ],
}

export const about: string[] = [
  'I’m a software engineer at the Department of Defense, where I build and maintain mission-critical systems: REST APIs in Go and C++ on AWS, and generative AI tooling including a retrieval-augmented generation architecture over internal documents.',
  'I’m also the founder of NOQA Consulting LLC, where I build and run web products in React and Django — PropBox, a CRM for plant sellers, and OneOnNoneInterviews, an asynchronous interview platform.',
  'I graduated from Miami University in 2023 with a B.S. in Software Engineering and a minor in Mathematics. Outside of work I like systems projects in C, C++ and Rust.',
]

export const skills: SkillGroup[] = [
  { group: 'Languages', items: ['Go', 'C++', 'C', 'Python', 'JavaScript', 'Rust', 'Java', 'SQL'] },
  { group: 'Web', items: ['React', 'Django', 'Angular', 'Express', 'REST APIs', 'Stripe'] },
  { group: 'Cloud & data', items: ['AWS', 'Terraform', 'PostgreSQL', 'MySQL'] },
  { group: 'AI', items: ['RAG', 'LLMs', 'PyTorch'] },
]

export const experience: ExperienceEntry[] = [
  {
    role: 'Founder',
    org: 'NOQA Consulting LLC',
    period: 'Present',
    points: [
      'PropBox: built a CRM in React and Django for businesses managing large plant inventories, giving owners one place to track stock and map sales and orders across multiple selling sites.',
      'Built PropBox integrations with selling platforms such as Palmstreet, plus Stripe-linked checkout sessions that let owners send a transaction link to customers and get paid through their own Stripe accounts.',
      'OneOnNoneInterviews: built an asynchronous interview platform in React and Django where employers record video questions and candidates respond by text or video.',
    ],
    links: [
      { label: 'propbox.org', href: 'https://propbox.org' },
      { label: 'oneonnoneinterviews.com', href: 'https://oneonnoneinterviews.com' },
    ],
  },
  {
    role: 'Software Engineer',
    org: 'Department of Defense',
    period: 'November 2023 – Present',
    points: [
      'Develop and maintain mission-critical software systems supporting government operations in a secure environment.',
      'Designed and built a retrieval-augmented generation (RAG) architecture connecting large language models to internal document sources.',
      'Created a generative AI tool to improve Section 508 accessibility on the team’s website.',
      'Designed and implemented REST APIs in Go and C++, deployed on AWS with Terraform.',
      'Work with cross-functional engineering teams and government stakeholders to derive, document and implement software requirements.',
    ],
  },
  {
    role: 'Solutions Architect Intern',
    org: 'Amazon Web Services',
    period: 'May 2022 – August 2022',
    points: [
      'Tested SQL queries published to a git repository for use by AWS customers.',
      'Met with customers to discuss using AWS services and migrating to the AWS cloud.',
    ],
  },
  {
    role: 'B.S. Software Engineering, Minor in Mathematics',
    org: 'Miami University, College of Engineering and Computing',
    period: 'Graduated May 2023',
    points: [
      'Co-founder and President of the Artificial Intelligence Society; Vice President of Alpha Chi Rho.',
    ],
  },
]

// `href` is where the card links to; leave it out for projects with no public link.
// `wip: true` adds a WIP badge to the card.
export const projects: Project[] = [
  {
    name: 'PropBox',
    description: 'A CRM for businesses with large plant inventories: track stock, map sales and orders across selling sites, and take payment through Stripe checkout links.',
    tags: ['React', 'Django', 'Stripe'],
    href: 'https://propbox.org',
    kind: 'product',
  },
  {
    name: 'OneOnNoneInterviews',
    description: 'An asynchronous interview platform. Employers record video questions; candidates watch and respond by text or video.',
    tags: ['React', 'Django'],
    href: 'https://oneonnoneinterviews.com',
    kind: 'product',
  },
  {
    name: 'Assumable Mortgage Rate Finder',
    description: 'A site where home buyers and real estate investors can find assumable mortgage opportunities in their markets.',
    tags: ['React', 'Go', 'PostgreSQL', 'AWS'],
  },
  {
    name: 'Bond Pricing Tool',
    description: 'A fixed-income calculator with flat-curve and yield-curve discounting, yield-to-maturity, and Macaulay and modified durations.',
    tags: ['C++', 'Finance'],
    href: 'https://github.com/SeanPiedmonte/bond-pricing-tool',
  },
  {
    name: 'Mobile Multiple Barcode Scanner',
    description: 'A website that reads up to ten 2D barcodes from a single image, using a PyTorch YOLOv5 model for detection.',
    tags: ['Angular', 'Express', 'MySQL', 'PyTorch'],
  },
  {
    name: 'Howler',
    description: 'An HTTP library written from scratch in C.',
    tags: ['C', 'Networking'],
    href: 'https://github.com/SeanPiedmonte/Howler',
    wip: true,
  },
  {
    name: 'Hermes',
    description: 'A systems project in C.',
    tags: ['C', 'Systems'],
    href: 'https://github.com/SeanPiedmonte/Hermes',
    wip: true,
  },
  {
    name: 'College Football Manager',
    description: 'A college football management simulation.',
    tags: ['Python', 'Simulation'],
    href: 'https://github.com/SeanPiedmonte/college-football-manager',
    wip: true,
  },
  {
    name: 'Finance Site',
    description: 'A finance web application built to learn Go.',
    tags: ['Go', 'Web'],
    href: 'https://github.com/SeanPiedmonte/financesite',
    wip: true,
  },
  {
    name: 'Terminal Pong',
    description: 'Pong, playable right in your terminal.',
    tags: ['Rust', 'TUI'],
    href: 'https://github.com/SeanPiedmonte/terminal-pong',
  },
]
