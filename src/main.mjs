import { profile } from './content.mjs'
import { getLocale } from './locale.mjs'
import { asset, renderDetails } from './views.mjs'

const { prefix, text, video, selected, independent, education, community, personal } = getLocale(document.documentElement.lang)
const projects = new Map([...selected, independent, education, community, personal].map(project => [project.id, project]))
const dialog = document.querySelector('#case')
const caseMedia = document.querySelector('#case-media')
const caseCopy = document.querySelector('#case-copy')
const hoverMotion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
let opener
let preview
let previewOwner
let player

function stopPreview() {
  if (!preview) return
  observer.unobserve(previewOwner)
  preview.pause()
  preview.removeAttribute('src')
  preview.load()
  preview.remove()
  preview = previewOwner = undefined
}

const observer = new IntersectionObserver(entries => {
  if (entries.some(entry => entry.target === previewOwner && !entry.isIntersecting)) stopPreview()
})

function startPreview(button, event) {
  if (!hoverMotion.matches || event.pointerType !== 'mouse' || dialog.open || navigator.connection?.saveData) return
  stopPreview()
  const clip = document.createElement('video')
  clip.className = 'hover-video'
  clip.setAttribute('aria-hidden', 'true')
  clip.muted = true
  clip.playsInline = true
  clip.loop = true
  clip.src = asset(button.dataset.preview, '-preview.mp4', prefix)
  clip.addEventListener('playing', () => clip.classList.add('ready'), { once: true })
  clip.addEventListener('error', () => {
    if (preview === clip) stopPreview()
  }, { once: true })
  previewOwner = button
  preview = clip
  button.prepend(clip)
  observer.observe(button)
  clip.play().catch(() => {
    if (preview === clip) stopPreview()
  })
}

function showFallback(image) {
  image.style.visibility = 'hidden'
  image.nextElementSibling.hidden = false
}

for (const button of document.querySelectorAll('[data-project]')) {
  const image = button.querySelector('img')
  image.addEventListener('error', () => showFallback(image))
  if (image.complete && !image.naturalWidth) showFallback(image)
  button.addEventListener('pointerenter', event => startPreview(button, event))
  button.addEventListener('pointerleave', () => {
    if (previewOwner === button) stopPreview()
  })
  button.addEventListener('click', () => openProject(button))
}
hoverMotion.addEventListener('change', stopPreview)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopPreview()
    player?.pause()
  }
})
document.querySelector('.easter').addEventListener('toggle', event => {
  if (!event.currentTarget.open && event.currentTarget.contains(previewOwner || null)) stopPreview()
})

function unloadPlayer() {
  if (!player) return
  player.pause()
  player.removeAttribute('src')
  player.load()
  player = undefined
}

function openProject(button) {
  const project = projects.get(button.dataset.project)
  const thumbnail = button.querySelector('img')
  opener = button
  stopPreview()
  document.querySelector('#case-title').textContent = project.title
  document.querySelector('#case-meta').textContent = [project.client, project.year].filter(Boolean).join(' / ') || project.category

  const options = document.createElement('div')
  options.className = 'clip-options'
  options.setAttribute('role', 'group')
  options.setAttribute('aria-label', text.examples)
  const film = document.createElement('div')
  const variants = new Map()

  function selectClip(id) {
    const clip = video[id]
    for (const [key, variant] of variants) variant.setAttribute('aria-pressed', String(key === id))
    unloadPlayer()
    const next = document.createElement('video')
    next.className = 'case-player'
    next.classList.toggle('portrait', thumbnail.width < thumbnail.height)
    next.controls = true
    next.playsInline = true
    next.preload = 'none'
    next.poster = asset(id, '.webp', prefix)
    next.style.aspectRatio = thumbnail.getAttribute('width') + ' / ' + thumbnail.getAttribute('height')
    next.setAttribute('aria-label', clip.title)
    next.addEventListener('error', () => {
      if (player !== next) return
      const message = document.createElement('p')
      message.className = 'media-message'
      message.setAttribute('role', 'status')
      message.textContent = text.videoError + ' '
      const retry = document.createElement('button')
      retry.className = 'button outline'
      retry.textContent = text.retry
      retry.addEventListener('click', () => {
        selectClip(id)
        player.focus()
      })
      message.append(retry)
      film.replaceChildren(message)
    }, { once: true })
    player = next
    next.src = asset(id, '.mp4', prefix)
    film.replaceChildren(next)
    caseCopy.innerHTML = renderDetails(project, clip, text)
  }

  for (const id of project.clips) {
    if (project.clips.length === 1) break
    const option = document.createElement('button')
    option.type = 'button'
    option.className = 'button outline'
    option.textContent = video[id].title
    option.addEventListener('click', () => selectClip(id))
    variants.set(id, option)
    options.append(option)
  }
  caseMedia.replaceChildren(...(variants.size ? [options, film] : [film]))
  selectClip(project.clips[0])
  dialog.showModal()
  dialog.scrollTop = 0
}

dialog.addEventListener('close', () => {
  unloadPlayer()
  caseMedia.replaceChildren()
  opener?.focus({ preventScroll: true })
})

document.querySelector('#copy-email').addEventListener('click', async () => {
  const status = document.querySelector('.copy-status')
  try {
    await navigator.clipboard.writeText(profile.email)
    status.textContent = text.copied
  } catch {
    const range = document.createRange()
    range.selectNodeContents(document.querySelector('.email'))
    const selection = getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    status.textContent = document.execCommand('copy') ? text.copied : text.copyFallback
  }
})
