import { profile, skills, video, selected, independent, education, community, personal } from './content.mjs'
import { russian, russianProjects, russianClips, russianSkills } from './russian.mjs'

const english = {
  title: 'Generative AI Creative Specialist',
  description: 'The creative portfolio of DimaLooper (Dmitriy Borisov), a Generative AI Creative Specialist and video editor working across AI-powered visuals, performance marketing, and creative production.',
  imageAlt: 'Frames from LEGO Studio, Morph Zoom and Dream Job',
  name: profile.name, location: profile.location,
  home: 'home', skip: 'Skip to content', navigation: 'Main navigation', language: 'Language',
  status: 'Open to work', work: 'Work', experience: 'Experience', about: 'About', contact: 'Contact',
  heroLabel: 'Generative AI & Creative Production',
  heroDescription: 'AI-powered visuals, performance marketing creatives, and video editing. From the first prompt to the final cut.',
  explore: 'Explore my work', getInTouch: 'Get in touch', featured: 'Featured work',
  workTitle: 'Selected work', workDescription: 'Advertising creatives, generative workflows, and product demos from three years at Glam AI.',
  independent: 'Independent work', expertise: 'Experience & expertise', expertiseTitle: 'What I do',
  dates: 'Aug 2023 – Aug 2026 / Remote', roleTitle: 'Content Creator',
  experienceText: [
    'I produced AI-powered advertising for a global mobile app and developed reusable generation workflows and filters for the product itself. I worked with the product, user acquisition and computer vision teams, using feedback and performance insights to refine creatives.',
    'For my latest work at Glam AI I used GPT Image 2 and Nano Banana 2 for images, Kling and Seedance for video, and wrote my own prompts with support from ChatGPT. Adobe Premiere Pro was my main editing tool.',
  ],
  education: 'Education', passion: 'Passion projects', passionTitle: 'Beyond the brief',
  passionDescription: 'I help bring games to Russian-speaking audiences through fan translations, visual asset adaptation, typography, technical localization and promotional content.',
  boosty: 'RTLC TEAM on Boosty',
  aboutTitle: 'Hi, I’m Dmitriy',
  aboutText: [
    'I’m a generative AI creative specialist and video editor. I like taking an idea or a visual trend all the way through to the final edit, and building a workflow that lets other people try it for themselves.',
    'Outside work, I spend a lot of time with games, localization, and visual culture. I’m open to remote roles and collaborations with creative teams, AI startups, and digital product companies.',
  ],
  easter: 'Not everything is an ad.',
  availability: 'Available for remote opportunities', contactTitle: ['Let’s make', 'something'],
  telegram: 'Message on Telegram', send: 'Send an email', copy: 'Copy email address', download: 'Download CV', top: 'Back to top',
  close: 'Close', watch: 'Watch full video', previewError: 'Preview unavailable', examples: 'Video examples',
  videoError: 'This video couldn’t load.', retry: 'Try again', myRole: 'My role',
  copied: 'Email address copied.', copyFallback: 'Email selected. Press Ctrl+C or Command+C to copy.',
}

export function getLocale(lang = 'en') {
  if (lang !== 'ru') return { lang: 'en', prefix: './', text: english, skills, video, selected, independent, education, community, personal }
  const translate = project => ({ ...project, ...russianProjects[project.id] })
  return {
    lang, prefix: '../', text: russian, skills: russianSkills,
    video: Object.fromEntries(Object.entries(video).map(([id, clip]) => [id, { ...clip, ...russianClips[id] }])),
    selected: selected.map(translate),
    independent: translate(independent), education: translate(education), community: translate(community), personal: translate(personal),
  }
}
