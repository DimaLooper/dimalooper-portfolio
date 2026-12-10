import { profile, skills, video, selected, independent, education, community, personal } from './content.mjs'

const asset = (id, suffix) => './media/' + id + suffix
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const list = (items = []) => items.map(item => '<li>' + escape(item) + '</li>').join('')
const external = (url, label) => '<a href="' + escape(url) + '" target="_blank" rel="noopener noreferrer">' + escape(label) + '</a>'
const play = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>'

export function poster(id, metadata, priority = false) {
  const { width, height } = metadata[id]
  return '<img src="' + asset(id, '.webp') + '" width="' + width + '" height="' + height + '" alt="" ' +
    (priority ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"') + '>'
}

function mediaButton(project, metadata, priority = false) {
  const id = priority ? 'hero' : project.clips[0]
  return '<button type="button" class="media" data-project="' + project.id + '" data-preview="' + id + '" aria-haspopup="dialog" aria-label="View ' + escape(project.title) + '">' +
    poster(id, metadata, priority) + '<span class="media-fallback" hidden>Preview unavailable</span><span class="play">' + play + '</span></button>'
}

function workItem(project, metadata) {
  return `<article class="work-item ${project.featured ? 'featured' : ''}">
    ${mediaButton(project, metadata)}
    <div class="work-label"><div><h3>${escape(project.title)}</h3><p>${escape(project.short)}</p></div><span class="eyebrow">${project.year}</span></div>
  </article>`
}

function feature(project, metadata, kind, label, title, description, extra = '') {
  return `<section class="section wrap ${kind}" id="${kind}" aria-labelledby="${kind}-title">
    <div class="feature-layout">
      <div class="feature-copy">
        <p class="eyebrow section-label">${label}</p>
        <h2 id="${kind}-title">${title}</h2>
        <p class="feature-meta">${escape(project.category)}${project.year ? ' · ' + project.year : ''}</p>
        <p>${escape(description)}</p>
        ${extra}
      </div>
      <figure>${mediaButton(project, metadata)}<figcaption>${escape(project.title)}</figcaption></figure>
    </div>
  </section>`
}

export function renderPage(metadata) {
  const brand = escape(profile.brand)
  const name = escape(profile.name)
  const description = `The creative portfolio of ${brand} (${name}), a Generative AI Creative Specialist and video editor working across AI-powered visuals, performance marketing, and creative production.`
  const title = `${brand} — Generative AI Creative Specialist`
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#100e14">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${brand}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="./media/social.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Frames from LEGO Studio, Morph Zoom and Dream Job">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="./favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="./src/style.css">
  <script type="module" src="./src/main.mjs"></script>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header wrap">
    <a class="signature" href="#top" aria-label="${brand}, home">${brand}<span aria-hidden="true">.</span></a>
    <p class="status eyebrow"><span></span> Open to work</p>
    <nav aria-label="Main navigation">
      <a href="#work">Work</a><a href="#experience">Experience</a><a href="#about">About</a><a class="nav-contact" href="#contact">Contact</a>
    </nav>
  </header>
  <main id="main">
    <section class="hero wrap" id="top" aria-labelledby="name">
      <div class="hero-copy">
        <p class="eyebrow hero-label"><span></span> Generative AI &amp; Creative Production</p>
        <h1 id="name">${brand}<span aria-hidden="true">.</span></h1>
        <p class="formal-name">${name}</p>
        <div class="hero-intro">
          <h2>Generative AI Creative Specialist</h2>
          <p>AI-powered visuals, performance marketing creatives, and video editing. From the first prompt to the final cut.</p>
          <div class="actions"><a class="button primary" href="#work">Explore my work</a><a class="button outline" href="#contact">Get in touch</a></div>
        </div>
      </div>
      <figure class="hero-visual">
        ${mediaButton(selected[0], metadata, true)}
        <figcaption><span class="eyebrow">Featured work</span><span>${escape(selected[0].title)} · ${escape(selected[0].client)}</span></figcaption>
      </figure>
    </section>
    <section class="section wrap" id="work" aria-labelledby="work-title">
      <div class="section-heading">
        <div><p class="eyebrow section-label">Glam AI / 2023–2026</p><h2 id="work-title">Selected work<span>.</span></h2></div>
        <p>Advertising creatives, generative workflows, and product demos from three years at Glam AI.</p>
      </div>
      <div class="work-grid spotlight">${selected.filter(project => project.featured).map(project => workItem(project, metadata)).join('')}</div>
      <div class="work-grid secondary">${selected.filter(project => !project.featured).map(project => workItem(project, metadata)).join('')}</div>
    </section>
    ${feature(independent, metadata, 'independent', 'Independent work', 'LeadBurn<span>.</span>', independent.description)}
    <section class="section wrap" id="experience" aria-labelledby="experience-title">
      <div class="section-heading"><div><p class="eyebrow section-label">Experience &amp; expertise</p><h2 id="experience-title">What I do<span>.</span></h2></div></div>
      <div class="experience">
        <div><p class="eyebrow">Aug 2023 – Aug 2026 / Remote</p><h3>Glam AI</h3><p class="feature-meta">Content Creator</p></div>
        <div><p>I produced AI-powered advertising for a global mobile app and developed reusable generation workflows and filters for the product itself. I worked with the product, user acquisition and computer vision teams, using feedback and performance insights to refine creatives.</p><p>For my latest work at Glam AI I used GPT Image 2 and Nano Banana 2 for images, Kling and Seedance for video, and wrote my own prompts with support from ChatGPT. Adobe Premiere Pro was my main editing tool.</p></div>
      </div>
      <div class="skills">${Object.entries(skills).map(([group, items]) => '<div><h3>' + group + '</h3><ul>' + list(items) + '</ul></div>').join('')}</div>
    </section>
    ${feature(education, metadata, 'education', 'Education / Kaino School', 'Crisis <span lang="ja">危機</span>', education.description)}
    ${feature(community, metadata, 'passion', 'Passion projects / RTLC TEAM', 'Beyond the brief<span>.</span>', 'I help bring games to Russian-speaking audiences through fan translations, visual asset adaptation, typography, technical localization and promotional content.', '<p class="stats">' + community.stats.join(' · ') + '</p><div class="text-links">' + external(profile.boosty, 'RTLC TEAM on Boosty') + external(profile.youtube, 'Watch on YouTube') + '</div>')}
    <section class="section wrap" id="about" aria-labelledby="about-title">
      <div class="about-layout">
        <div><p class="eyebrow section-label">About / ${escape(profile.location)}</p><h2 id="about-title">Hi, I’m Dmitriy<span>.</span></h2></div>
        <div>
          <p>I’m a generative AI creative specialist and video editor. I like taking an idea or a visual trend all the way through to the final edit, and building a workflow that lets other people try it for themselves.</p>
          <p>Outside work, I spend a lot of time with games, localization, and visual culture. I’m open to remote roles and collaborations with creative teams, AI startups, and digital product companies.</p>
          <details class="easter"><summary>Not everything is an ad.</summary>
            <div class="easter-inner">${mediaButton(personal, metadata)}<div><h3>${personal.title}</h3><p>${personal.description}</p><p class="stats">${personal.stats.join(' · ')}</p>${external(profile.tiktok, 'Watch on TikTok')}</div></div>
          </details>
        </div>
      </div>
    </section>
    <section class="contact" id="contact" aria-labelledby="contact-title">
      <div class="wrap">
        <p class="eyebrow section-label">Contact / Available for remote opportunities</p>
        <h2 id="contact-title">Let’s make<br>something<span>.</span></h2>
        <a class="email" href="mailto:${escape(profile.email)}">${escape(profile.email)}</a>
        <div class="actions"><a class="button primary" href="mailto:${escape(profile.email)}">Send an email</a><button type="button" class="button outline" id="copy-email">Copy email address</button>
          ${profile.linkedin ? external(profile.linkedin, 'LinkedIn') : ''}${profile.cv ? '<a href="' + escape(profile.cv) + '" download>Download CV</a>' : ''}<span class="copy-status" role="status"></span>
        </div>
      </div>
    </section>
  </main>
  <footer class="wrap site-footer"><span class="footer-brand">${brand}<span aria-hidden="true">.</span></span><a href="#top">Back to top</a></footer>
  <dialog id="case" aria-labelledby="case-title">
    <div class="dialog-body">
      <div class="dialog-top"><p class="eyebrow" id="case-meta"></p><form method="dialog"><button class="button outline" value="close" autofocus>Close <span aria-hidden="true">×</span></button></form></div>
      <h2 id="case-title"></h2>
      <div class="case-layout"><div id="case-media"></div><div id="case-copy"></div></div>
    </div>
  </dialog>
</body>
</html>`
}

export function renderDetails(project, clip) {
  return `<p class="case-category">${escape(project.category)}</p>
    <p>${escape(project.description)}</p>
    ${project.context ? '<p>' + escape(project.context) + '</p>' : ''}
    ${clip.description ? '<h3>' + escape(clip.title) + '</h3><p>' + escape(clip.description) + '</p>' : ''}
    ${(clip.role || project.role) ? '<h3>My role</h3><ul>' + list(clip.role || project.role) + '</ul>' : ''}
    ${project.stats ? '<p class="stats">' + escape(project.stats.join(' · ')) + '</p>' : ''}
    ${project.link ? external(project.link, project.linkLabel) : ''}`
}

export { asset, escape }

