// Single source of truth for identity, social links, and career data.
// Update here; About, Resume, Footer, Contact, layout metadata, and
// blog share links all read from this file.

export const siteConfig = {
  name: 'Bijaya Budhathoki',
  title: 'Site Reliability Engineer & Security Engineer',
  url: 'https://bijayabudhathoki.com',
  twitterHandle: 'monobijaya',
  social: {
    github: 'https://github.com/BBijaya',
    linkedin: 'https://linkedin.com/in/budhathokibijaya',
    twitter: 'https://x.com/monobijaya',
  },
}

export const certifications = [
  { name: 'CISSP – Certified Information Systems Security Professional', issuer: '(ISC)²' },
  { name: 'AWS Certified Security - Specialty', issuer: 'Amazon Web Services' },
  { name: 'AWS Certified Solutions Architect - Associate', issuer: 'Amazon Web Services' },
  { name: 'Google Cloud Associate Cloud Engineer', issuer: 'Google Cloud' },
  { name: 'Certified SOC Analyst (CSA)', issuer: 'EC-Council' },
]

export const careerJourney = [
  {
    role: 'Site Reliability Engineer',
    company: 'Alcidion',
    period: 'July 2024 - Present',
    current: true,
  },
  {
    role: 'Information Security Lead',
    company: 'Genese Solution',
    period: 'September 2023 - July 2024',
    current: false,
  },
  {
    role: 'Information Security Engineer',
    company: 'Fusemachines',
    period: 'March 2022 - August 2023',
    current: false,
  },
  {
    role: 'System Administrator',
    company: 'Fusemachines',
    period: 'November 2019 - April 2022',
    current: false,
  },
  {
    role: 'System Administrator',
    company: 'Dryice Solutions Pvt. Ltd.',
    period: 'November 2018 - October 2019',
    current: false,
  },
]
