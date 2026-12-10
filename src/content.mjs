export const profile = {
  brand: 'DimaLooper',
  name: 'Dmitriy Borisov',
  email: 'dimalooper2004@gmail.com',
  telegram: 'DimaLooper',
  location: 'Kaliningrad, Russia',
  linkedin: '',
  cv: '',
  boosty: 'https://boosty.to/rtlc',
  youtube: 'https://youtu.be/vaqCxjQRmGA',
  tiktok: 'https://www.tiktok.com/@dima_looper/video/7421929677859671328',
}

export const skills = {
  'Generative AI': ['AI image generation', 'AI video generation', 'Prompt engineering', 'Generative workflow development', 'Character consistency', 'Visual style development', 'AI asset production'],
  'Creative Production': ['Performance marketing creatives', 'Creative concept development', 'Trend research & adaptation', 'Product demonstrations', 'Video editing', 'Visual storytelling', 'Graphic composition'],
  'Tools & Models': ['Adobe Premiere Pro', 'Adobe Photoshop', 'ComfyUI', 'GPT Image 2', 'Nano Banana 2', 'Kling', 'Seedance', 'ChatGPT', 'Figma', 'DaVinci Resolve', 'CapCut', 'Final Cut Pro'],
}

export const video = {
  lego: { file: 'LEGO Studio.mp4', title: 'LEGO Studio' },
  morph: { file: 'Morph Zoom.mp4', title: 'Morph Zoom' },
  dream: { file: 'Dream Job.mp4', title: 'Dream Job' },
  gym: { file: 'AI Chat Experience GYM.mp4', title: 'Gym Transformation', description: 'An original advertising concept demonstrating AI photo transformation through a conversational interface.', role: ['Creative concept development', 'AI asset generation', 'Product demonstration', 'Video editing', 'Graphic composition'] },
  game: { file: 'AI Chat Experience GameCam Trend.mp4', title: 'Game Cam', description: 'An adaptation of a viral sports broadcast trend demonstrating AI video generation through Glam AI’s chat interface.', role: ['Trend adaptation', 'AI asset generation', 'Product demonstration', 'Video editing', 'Graphic composition'] },
  polaroid: { file: 'Michael Jackson Polaroid.mp4', title: 'Polaroid' },
  selfie: { file: 'Michael Jackson Selfie.mp4', title: 'Selfie' },
  white: { file: 'White Chicks.mp4', title: 'White Chicks' },
  lead: { file: 'LeadBurn.mp4', title: 'LeadBurn — Product Explainer' },
  crisis: { file: 'Crisis — Kaino School.mp4', title: 'Crisis (危機)' },
  endacopia: { file: 'RTLC TEAM  Endacopia.mp4', title: 'Endacopia — Russian Localization Trailer' },
  aesthetic: { file: 'My Aesthetic.mp4', title: 'My Aesthetic' },
}

export const selected = [
  { id: 'lego', title: 'LEGO Studio', category: 'Generative AI / Cinematic Visuals / Trend Adaptation', short: 'Generative AI / Cinematic Visuals', featured: true, description: 'A photo-to-video creative for Glam AI inspired by a visual trend from the Bad Bunny × LEGO collaboration. Personal photographs become cinematic studio scenes with custom LEGO-style characters and miniature objects.', role: ['Visual trend adaptation', 'Prompt development', 'AI image and video generation', 'Character and object consistency', 'Video editing', 'Reusable generation workflow development'], context: 'The generation workflow was integrated into Glam AI.', clips: ['lego'] },
  { id: 'morph', title: 'Morph Zoom', category: 'AI Product Cinematography / Product Visualization', short: 'AI Product Cinematography', featured: true, description: 'Everyday product photos become dynamic cinematic videos. Simulated camera moves, morphing transitions and rapid zooms give physical products a sense of motion and scale.', role: ['Trend adaptation', 'Prompt development', 'AI asset generation', 'Product visualization', 'Dynamic video editing', 'Workflow preparation for in-app integration'], clips: ['morph'] },
  { id: 'dream', title: 'Dream Job', category: 'Generative AI / Visual Storytelling', short: 'Generative AI / Visual Storytelling', featured: true, description: 'A humorous lifestyle transformation inspired by a social media trend, with photorealistic luxury scenarios and a consistent character across generated environments.', role: ['Trend adaptation', 'Prompt development', 'AI image and video generation', 'Character consistency', 'Visual storytelling', 'Final video editing', 'Workflow preparation for in-app integration'], context: 'The generation workflow was integrated into Glam AI.', clips: ['dream'] },
  { id: 'chat', title: 'AI Chat Experience', category: 'Product Demo / Generative AI / Creative Production', short: 'Product Demo / Generative AI', description: 'Two advertising creatives showcase conversational image and video generation in Glam AI. Both feature screen recordings of the live product interface.', clips: ['gym', 'game'] },
  { id: 'mj', title: 'Michael Jackson', category: 'Performance Marketing / AI Image Generation', short: 'Performance Marketing / AI Imagery', description: 'Two advertising variants explore personalized celebrity photo experiences through nostalgic Polaroids and realistic selfies. The celebrity imagery was generated with AI.', role: ['AI image generation', 'Prompt development', 'Creative iteration', 'Trend adaptation', 'Video editing'], context: 'The creatives contributed to a commercially successful advertising direction.', clips: ['polaroid', 'selfie'] },
  { id: 'white', title: 'White Chicks', category: 'Performance Marketing / AI Video / Trend Adaptation', short: 'Performance Marketing / AI Video', description: 'A trend-based advertising creative featuring AI-generated character replacement inspired by a recognizable pop culture scene.', role: ['AI video generation with Kling', 'Character replacement', 'Video editing', 'Final assembly based on the team’s concept'], context: 'The creative helped promote a trend that was performing commercially.', clips: ['white'] },
].map(project => ({ ...project, client: 'Glam AI', year: '2026' }))

export const independent = {
  id: 'lead', title: video.lead.title, year: '2024', client: 'LeadBurn', category: 'Product Marketing / Video Editing', clips: ['lead'],
  description: 'A promotional explainer that uses multi-angle studio footage, supporting visuals, interface demonstrations, dynamic captions and branded graphics to show how LeadBurn works.',
  role: ['Full video post-production', 'Multi-angle footage editing', 'Graphic composition', 'Caption design', 'Stock footage research and selection', 'Product interface presentation', 'Direct collaboration with the product owner'],
  context: 'I handled the post-production of supplied materials in Adobe Premiere Pro. The edit used traditional production techniques throughout.',
}

export const education = {
  id: 'crisis', title: video.crisis.title, client: 'Kaino School', category: 'Final Project — Video Editing 2.0', clips: ['crisis'],
  description: 'A guided educational project for Kaino School’s Video Editing 2.0 course, exploring cinematic editing, visual storytelling, layered compositions and creative transitions.',
}

export const community = {
  id: 'endacopia', title: video.endacopia.title, client: 'RTLC TEAM', category: 'Fan Localization / Promotional Content', clips: ['endacopia'],
  description: 'The trailer for RTLC TEAM’s fan-made Russian localization of Endacopia.',
  stats: ['45K YouTube views', '1.3K likes'], link: profile.youtube, linkLabel: 'Watch on YouTube',
}

export const personal = {
  id: 'aesthetic', title: video.aesthetic.title, category: 'Personal Edit', clips: ['aesthetic'],
  description: 'A personal montage of video games, cinema, anime and other images that shape my visual taste.',
  stats: ['138K TikTok views', '22.4K likes'], link: profile.tiktok, linkLabel: 'Watch on TikTok',
}
