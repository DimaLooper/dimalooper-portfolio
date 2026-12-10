import { profile } from './content.mjs'
import { getLocale } from './locale.mjs'

const asset = (id, suffix, prefix = './') => prefix + 'media/' + id + suffix
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const list = (items = []) => items.map(item => '<li>' + escape(item) + '</li>').join('')
const external = (url, label, className, icon = '') => '<a href="' + escape(url) + '" target="_blank" rel="noopener noreferrer"' +
  (className ? ' class="' + escape(className) + '"' : '') + '>' + icon + escape(label) + '</a>'
const play = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>'
const telegramIcon = '<svg class="telegram-icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M21.7 3.3 2.4 10.7c-1.3.5-1.2 1.2-.2 1.5l4.9 1.5L18.6 6.5c.5-.3.9-.1.5.3l-9.3 8.4-.4 4.9c.6 0 .9-.3 1.2-.6l2.4-2.3 5 3.7c.9.5 1.5.2 1.7-.9l3.2-15.1c.3-1.4-.5-2-1.2-1.6Z"/></svg>'

function poster(id, metadata, prefix, priority) {
  const { width, height } = metadata[id]
  return '<img src="' + asset(id, '.webp', prefix) + '" width="' + width + '" height="' + height + '" alt="" ' +
    (priority ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"') + '>'
}

function mediaButton(project, metadata, locale, priority = false) {
  const id = priority ? 'hero' : project.clips[0]
  const watch = locale.text.watch
  return '<button type="button" class="media" data-project="' + project.id + '" data-preview="' + id + '" aria-haspopup="dialog" aria-label="' + escape(watch + ': ' + project.title) + '">' +
    poster(id, metadata, locale.prefix, priority) + '<span class="media-fallback" hidden>' + escape(locale.text.previewError) + '</span>' +
    '<span class="watch" aria-hidden="true">' + play + '<span>' + escape(watch) + '</span></span></button>'
}

function workItem(project, metadata, locale) {
  return `<article class="work-item ${project.featured ? 'featured' : ''}">
    ${mediaButton(project, metadata, locale)}
    <div class="work-label"><div><h3>${escape(project.title)}</h3><p>${escape(project.short)}</p></div><span class="eyebrow">${project.year}</span></div>
  </article>`
}

function feature(project, metadata, locale, kind, label, title, description, extra = '') {
  return `<section class="section wrap ${kind}" id="${kind}" aria-labelledby="${kind}-title">
    <div class="feature-layout">
      <div class="feature-copy">
        <p class="eyebrow section-label">${escape(label)}</p>
        <h2 id="${kind}-title">${title}</h2>
        <p class="feature-meta">${escape(project.category)}${project.year ? ' · ' + project.year : ''}</p>
        <p>${escape(description)}</p>
        ${extra}
      </div>
      <figure>${mediaButton(project, metadata, locale)}<figcaption>${escape(project.title)}</figcaption></figure>
    </div>
  </section>`
}

export function renderPage(metadata, lang, publicUrl) {
  const locale = getLocale(lang)
  const { text, prefix, skills, selected, independent, education, community, personal } = locale
  const url = path => publicUrl ? new URL(path, publicUrl.replace(/\/?$/, '/')).href : prefix + path
  const label = key => escape(text[key])
  const paragraphs = items => items.map(item => '<p>' + escape(item) + '</p>').join('')
  const heading = key => label(key) + '<span>.</span>'
  const brand = escape(profile.brand)
  const telegramUrl = 'https://t.me/' + encodeURIComponent(profile.telegram)
  const description = label('description')
  const title = `${brand} — ${label('title')}`
  return `<!doctype html>
<html lang="${locale.lang}">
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
  <meta property="og:locale" content="${locale.lang === 'ru' ? 'ru_RU' : 'en_US'}">
  <meta property="og:locale:alternate" content="${locale.lang === 'ru' ? 'en_US' : 'ru_RU'}">
  <meta property="og:image" content="${escape(url('media/social.jpg'))}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${label('imageAlt')}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="alternate" hreflang="en" href="${escape(url(''))}">
  <link rel="alternate" hreflang="ru" href="${escape(url('ru/'))}">
  <link rel="alternate" hreflang="x-default" href="${escape(url(''))}">
  <link rel="icon" href="${prefix}favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${prefix}src/style.css">
  <script type="module" src="${prefix}src/main.mjs"></script>
</head>
<body>
  <a class="skip" href="#main">${label('skip')}</a>
  <header class="site-header wrap">
    <a class="signature" href="#top" aria-label="${brand}, ${label('home')}">${brand}<span aria-hidden="true">.</span></a>
    <p class="status eyebrow"><span></span> ${label('status')}</p>
    <nav class="site-nav" aria-label="${label('navigation')}">
      <a href="#work">${label('work')}</a><a href="#experience">${label('experience')}</a><a href="#about">${label('about')}</a><a class="nav-contact" href="#contact">${label('contact')}</a>
    </nav>
    <nav class="language-switch" aria-label="${label('language')}">
      <a href="${prefix}" lang="en" hreflang="en" aria-label="English"${locale.lang === 'en' ? ' aria-current="page"' : ''}>EN</a>
      <a href="${prefix}ru/" lang="ru" hreflang="ru" aria-label="Русский"${locale.lang === 'ru' ? ' aria-current="page"' : ''}>RU</a>
    </nav>
  </header>
  <main id="main">
    <section class="hero wrap" id="top" aria-labelledby="name">
      <div class="hero-copy">
        <p class="eyebrow hero-label"><span></span> ${label('heroLabel')}</p>
        <h1 id="name">${brand}<span aria-hidden="true">.</span></h1>
        <p class="formal-name">${label('name')}</p>
        <div class="hero-intro">
          <h2>${label('title')}</h2>
          <p>${label('heroDescription')}</p>
          <div class="actions"><a class="button primary" href="#work">${label('explore')}</a><a class="button outline" href="#contact">${label('getInTouch')}</a></div>
        </div>
      </div>
      <figure class="hero-visual">
        ${mediaButton(selected[0], metadata, locale, true)}
        <figcaption><span class="eyebrow">${label('featured')}</span><span>${escape(selected[0].title)} · ${escape(selected[0].client)}</span></figcaption>
      </figure>
    </section>
    <section class="section wrap" id="work" aria-labelledby="work-title">
      <div class="section-heading">
        <div><p class="eyebrow section-label">Glam AI / 2023–2026</p><h2 id="work-title">${heading('workTitle')}</h2></div>
        <p>${label('workDescription')}</p>
      </div>
      <div class="work-grid spotlight">${selected.filter(project => project.featured).map(project => workItem(project, metadata, locale)).join('')}</div>
      <div class="work-grid secondary">${selected.filter(project => !project.featured).map(project => workItem(project, metadata, locale)).join('')}</div>
    </section>
    ${feature(independent, metadata, locale, 'independent', text.independent, 'LeadBurn<span>.</span>', independent.description)}
    <section class="section wrap" id="experience" aria-labelledby="experience-title">
      <div class="section-heading"><div><p class="eyebrow section-label">${label('expertise')}</p><h2 id="experience-title">${heading('expertiseTitle')}</h2></div></div>
      <div class="experience">
        <div><p class="eyebrow">${label('dates')}</p><h3>Glam AI</h3><p class="feature-meta">${label('roleTitle')}</p></div>
        <div>${paragraphs(text.experienceText)}</div>
      </div>
      <div class="skills">${Object.entries(skills).map(([group, items]) => '<div><h3>' + escape(group) + '</h3><ul>' + list(items) + '</ul></div>').join('')}</div>
    </section>
    ${feature(education, metadata, locale, 'education', text.education + ' / Kaino School', 'Crisis <span lang="ja">危機</span>', education.description)}
    ${feature(community, metadata, locale, 'passion', text.passion + ' / RTLC TEAM', heading('passionTitle'), text.passionDescription, '<p class="stats">' + escape(community.stats.join(' · ')) + '</p><div class="text-links">' + external(profile.boosty, text.boosty) + external(community.link, community.linkLabel) + '</div>')}
    <section class="section wrap" id="about" aria-labelledby="about-title">
      <div class="about-layout">
        <div><p class="eyebrow section-label">${label('about')} / ${label('location')}</p><h2 id="about-title">${heading('aboutTitle')}</h2></div>
        <div>
          ${paragraphs(text.aboutText)}
          <details class="easter"><summary>${label('easter')}</summary>
            <div class="easter-inner">${mediaButton(personal, metadata, locale)}<div><h3>${escape(personal.title)}</h3><p>${escape(personal.description)}</p><p class="stats">${escape(personal.stats.join(' · '))}</p>${external(personal.link, personal.linkLabel)}</div></div>
          </details>
        </div>
      </div>
    </section>
    <section class="contact" id="contact" aria-labelledby="contact-title">
      <div class="wrap">
        <p class="eyebrow section-label">${label('contact')} / ${label('availability')}</p>
        <h2 id="contact-title">${text.contactTitle.map(escape).join('<br>')}<span>.</span></h2>
        <div class="contact-addresses">
          ${external(telegramUrl, '@' + profile.telegram, 'contact-telegram', telegramIcon)}
          <a class="email" href="mailto:${escape(profile.email)}">${escape(profile.email)}</a>
        </div>
        <div class="actions">${external(telegramUrl, text.telegram, 'button primary', telegramIcon)}<a class="button outline" href="mailto:${escape(profile.email)}">${label('send')}</a><button type="button" class="button outline" id="copy-email">${label('copy')}</button>
          ${profile.linkedin ? external(profile.linkedin, 'LinkedIn') : ''}${profile.cv ? '<a href="' + escape(prefix + profile.cv) + '" download>' + label('download') + '</a>' : ''}<span class="copy-status" role="status"></span>
        </div>
      </div>
    </section>
  </main>
  <footer class="wrap site-footer"><span class="footer-brand">${brand}<span aria-hidden="true">.</span></span><a href="#top">${label('top')}</a></footer>
  <dialog id="case" aria-labelledby="case-title">
    <div class="dialog-body">
      <div class="dialog-top"><p class="eyebrow" id="case-meta"></p><form method="dialog"><button class="button outline" value="close" autofocus>${label('close')} <span aria-hidden="true">×</span></button></form></div>
      <h2 id="case-title"></h2>
      <div class="case-layout"><div id="case-media"></div><div id="case-copy"></div></div>
    </div>
  </dialog>
</body>
</html>`
}

export function renderDetails(project, clip, text) {
  return `<p class="case-category">${escape(project.category)}</p>
    <p>${escape(project.description)}</p>
    ${project.context ? '<p>' + escape(project.context) + '</p>' : ''}
    ${clip.description ? '<h3>' + escape(clip.title) + '</h3><p>' + escape(clip.description) + '</p>' : ''}
    ${(clip.role || project.role) ? '<h3>' + escape(text.myRole) + '</h3><ul>' + list(clip.role || project.role) + '</ul>' : ''}
    ${project.stats ? '<p class="stats">' + escape(project.stats.join(' · ')) + '</p>' : ''}
    ${project.link ? external(project.link, project.linkLabel) : ''}`
}

export { asset, escape }

