/* ==========================================================================
   Disciples de la rue — comportements du site
   1. Navigation mobile (hamburger accessible)
   2. Header qui se renforce au défilement
   3. Animations d'apparition (IntersectionObserver, respecte
      « réduire les animations »)
   4. Façade vidéo YouTube : l'iframe n'est chargée qu'au clic
   5. Formulaire de contact → construit un lien mailto:
   6. Année courante dans le footer
   ========================================================================== */

// Signale que JS est actif : les animations .reveal ne s'activent qu'avec JS,
// pour que le contenu reste toujours visible sans JavaScript.
document.documentElement.classList.add('js')

/* ----- 1. Navigation mobile ---------------------------------------------- */

const navToggle = document.querySelector<HTMLButtonElement>('.nav-toggle')
const siteNav = document.querySelector<HTMLElement>('.site-nav')

function closeNav(): void {
  if (!navToggle || !siteNav) return
  navToggle.setAttribute('aria-expanded', 'false')
  siteNav.classList.remove('is-open')
}

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true'
    navToggle.setAttribute('aria-expanded', String(!isOpen))
    siteNav.classList.toggle('is-open', !isOpen)
  })

  // Fermer avec Échap (et rendre le focus au bouton)
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
      closeNav()
      navToggle.focus()
    }
  })

  // Fermer quand on choisit une page
  siteNav.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) closeNav()
  })

  // Fermer si on clique ailleurs sur la page
  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement
    if (
      siteNav.classList.contains('is-open') &&
      !target.closest('.site-nav') &&
      !target.closest('.nav-toggle')
    ) {
      closeNav()
    }
  })
}

/* ----- 2. Header au défilement ------------------------------------------- */

const header = document.querySelector<HTMLElement>('.site-header')

if (header) {
  const onScroll = (): void => {
    header.classList.toggle('is-scrolled', window.scrollY > 24)
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
}

/* ----- 3. Apparition au défilement ---------------------------------------- */

const revealElements = document.querySelectorAll<HTMLElement>('.reveal')
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (revealElements.length > 0 && !prefersReducedMotion && 'IntersectionObserver' in window) {
  // Décalage en cascade pour les éléments groupés (ex. les 3 cartes)
  document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
    Array.from(group.children).forEach((child, index) => {
      if (child instanceof HTMLElement && child.classList.contains('reveal')) {
        child.style.setProperty('--reveal-delay', `${index * 0.12}s`)
      }
    })
  })

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -48px 0px' },
  )

  revealElements.forEach((el) => observer.observe(el))
} else {
  // Sans observer (ou animations réduites) : tout est visible immédiatement
  revealElements.forEach((el) => el.classList.add('is-visible'))
}

/* ----- 4. Façade vidéo YouTube --------------------------------------------
   La vidéo (iframe YouTube) n'est injectée qu'au moment du clic :
   la page reste rapide et aucune donnée n'est envoyée à YouTube avant. */

document.querySelectorAll<HTMLElement>('.video-facade').forEach((facade) => {
  const button = facade.querySelector<HTMLButtonElement>('.video-facade__button')
  const videoId = facade.dataset.videoId
  const videoTitle = facade.dataset.videoTitle ?? 'Vidéo'

  if (!button || !videoId) return

  button.addEventListener('click', () => {
    const iframe = document.createElement('iframe')
    iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`
    iframe.title = videoTitle
    iframe.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
    iframe.allowFullscreen = true
    facade.replaceChildren(iframe)
  })
})

/* ----- 5. Formulaire de contact → mailto -----------------------------------
   Phase 1 : le bouton « Envoyer » ouvre le logiciel de courriel de la
   personne avec un message pré-rempli. Aucune donnée n'est envoyée à un
   serveur. L'adresse de destination est dans l'attribut data-courriel du
   <form> (placeholder [COURRIEL-A-DETERMINER] à remplacer).

   Phase 2 (plus tard, si désiré) : brancher Formspree ou Netlify Forms —
   voir le commentaire dans soutenir.html et le README. */

const contactForm = document.querySelector<HTMLFormElement>('.contact-form')

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault()

    const data = new FormData(contactForm)
    const nom = String(data.get('nom') ?? '').trim()
    const courriel = String(data.get('courriel') ?? '').trim()
    const intention = String(data.get('intention') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    const destinataire = contactForm.dataset.courriel ?? ''
    const sujet = `[Site web] ${intention} — ${nom}`
    const corps = [
      `Bonjour,`,
      ``,
      message,
      ``,
      `— ${nom}`,
      courriel ? `Courriel : ${courriel}` : '',
    ].join('\n')

    window.location.href = `mailto:${destinataire}?subject=${encodeURIComponent(
      sujet,
    )}&body=${encodeURIComponent(corps)}`
  })
}

/* ----- 6. Année courante dans le footer ------------------------------------ */

document.querySelectorAll<HTMLElement>('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear())
})

/* ----- 7. Garde-fou : liens placeholders -----------------------------------
   Tant que [URL-GOFUNDME] ou [URL-EGLISE] ne sont pas remplacés, cliquer
   sur ces liens ne mène nulle part (au lieu d'une page d'erreur). Un
   message apparaît dans la console pour le rappeler. */

document.querySelectorAll<HTMLAnchorElement>('a[href^="%5B"], a[href^="["]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault()
    console.warn(
      `Lien à configurer : remplacer le placeholder « ${link.getAttribute(
        'href',
      )} » par la vraie adresse (voir README.md).`,
    )
  })
})
