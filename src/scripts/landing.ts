// The landing page's live parts: the "Watch on your ___" device switcher, the install tabs with copy, and the
// entrances as sections arrive.

const motionOk = () => matchMedia('(prefers-reduced-motion: no-preference)').matches

// One device in the middle that changes shape: laptop, phone, TV. It moves to the next device every two seconds while it is
// on screen and the tab is visible. Picking a device stops the cycle for good (the buttons are the way to stop the
// motion). With reduced motion it never cycles.
function devices() {
  const root = document.querySelector<HTMLElement>('[data-devices]')
  if (!root) return
  const device = root.querySelector<HTMLElement>('.device')!
  const picks = [...root.querySelectorAll<HTMLButtonElement>('[data-pick]')]
  const order = picks.map((b) => b.dataset.pick!)
  const flip = root.querySelector<HTMLElement>('.flip')!
  // the rolling word takes the width of the word on show, so the heading stays centred
  const fit = (id: string) => {
    const w = flip.querySelector<HTMLElement>(`[data-word="${id}"]`)!
    flip.style.setProperty('--fw', `${w.offsetWidth}px`)
  }
  let current = order[0]
  fit(current)
  document.fonts.ready.then(() => fit(current))
  new ResizeObserver(() => fit(current)).observe(flip.parentElement!)
  let cycling = motionOk()
  let visible = false
  let timer = 0

  const show = (id: string) => {
    if (id === current) return
    const prev = current
    current = id
    device.dataset.device = id
    fit(id)
    for (const b of picks) b.setAttribute('aria-pressed', String(b.dataset.pick === id))
    for (const img of root.querySelectorAll<HTMLElement>('[data-shot]')) img.classList.toggle('on', img.dataset.shot === id)
    for (const p of root.querySelectorAll<HTMLElement>('[data-note]')) p.hidden = p.dataset.note !== id
    for (const w of root.querySelectorAll<HTMLElement>('[data-word]')) {
      w.classList.toggle('on', w.dataset.word === id)
      w.classList.toggle('out', w.dataset.word === prev)
    }
  }

  const stop = () => {
    clearInterval(timer)
    timer = 0
  }
  const sync = () => {
    stop()
    if (cycling && visible && !document.hidden) {
      timer = window.setInterval(() => show(order[(order.indexOf(current) + 1) % order.length]), 2000)
    }
  }

  for (const b of picks) {
    b.addEventListener('click', () => {
      cycling = false
      show(b.dataset.pick!)
      sync()
    })
  }
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    sync()
  }, { threshold: 0.4 }).observe(root.querySelector('.devstage')!)
  document.addEventListener('visibilitychange', sync)
}

function tabs() {
  const list = document.querySelector<HTMLElement>('.tabs[role=tablist]')
  if (!list) return
  const tabs = [...list.querySelectorAll<HTMLButtonElement>('[role=tab]')]
  const select = (tab: HTMLButtonElement) => {
    for (const t of tabs) {
      const on = t === tab
      t.setAttribute('aria-selected', String(on))
      t.tabIndex = on ? 0 : -1
      document.getElementById(t.getAttribute('aria-controls')!)!.hidden = !on
    }
  }
  for (const t of tabs) {
    t.addEventListener('click', () => select(t))
    t.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(t)
      const next = e.key === 'ArrowRight' ? tabs[(i + 1) % tabs.length] : e.key === 'ArrowLeft' ? tabs[(i - 1 + tabs.length) % tabs.length] : null
      if (next) {
        e.preventDefault()
        select(next)
        next.focus()
      }
    })
  }
  const copy = list.querySelector<HTMLButtonElement>('[data-copy]')
  copy?.addEventListener('click', async () => {
    const pane = document.querySelector<HTMLElement>('.term [role=tabpanel]:not([hidden])')
    if (!pane) return
    try {
      await navigator.clipboard.writeText(pane.innerText)
      copy.textContent = 'Copied'
    } catch {
      copy.textContent = 'Select and copy'
    }
    setTimeout(() => (copy.textContent = 'Copy'), 1800)
  })
}

function entrances() {
  // the js class is set by an inline script before first paint, only when motion is allowed
  if (!document.documentElement.classList.contains('js')) return
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          io.unobserve(e.target)
        }
      }),
    { rootMargin: '0px 0px -8% 0px' },
  )
  document.querySelectorAll('.rise').forEach((el) => io.observe(el))
}

// The FAQ: native <details>, with the opening and closing animated. Height alone cannot animate to "auto" in every
// browser, so this measures the answer and animates its height with the Web Animations API, while the text fades and
// slides in. Without motion, details opens and closes as usual.
function faq() {
  for (const d of document.querySelectorAll<HTMLDetailsElement>('.qs details')) {
    const summary = d.querySelector('summary')!
    const answer = d.querySelector<HTMLElement>('.answer')!
    let running: Animation | null = null
    summary.addEventListener('click', (e) => {
      if (!motionOk()) return
      e.preventDefault()
      const closing = d.open && !d.hasAttribute('data-closing')
      // a closed answer still has a layout size in some browsers, so a closed item always starts from 0
      const from = d.open ? answer.getBoundingClientRect().height : 0
      running?.cancel()
      d.toggleAttribute('data-closing', closing)
      d.toggleAttribute('data-opening', !closing)
      if (!closing) d.open = true
      const to = closing ? 0 : answer.scrollHeight
      running = answer.animate(
        [
          { height: `${from}px`, opacity: closing ? 1 : 0, translate: closing ? '0 0' : '0 -6px' },
          { height: `${to}px`, opacity: closing ? 0 : 1, translate: closing ? '0 -6px' : '0 0' },
        ],
        { duration: 380, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' },
      )
      running.onfinish = () => {
        if (closing) d.open = false
        d.removeAttribute('data-closing')
        d.removeAttribute('data-opening')
        running = null
      }
    })
  }
}

// The feature clip: a real recording of the app. It plays only while it is on screen, never by itself when the
// visitor asked for less motion (then it shows its first frame and the browser's own controls), and the corner
// button pauses it for good (WCAG 2.2.2: a loop that runs longer than five seconds needs a way to stop it).
function clips() {
  for (const fig of document.querySelectorAll<HTMLElement>('[data-clip]')) {
    const video = fig.querySelector('video')!
    const btn = fig.querySelector<HTMLButtonElement>('[data-clipctl]')!
    if (!motionOk()) {
      video.controls = true
      return
    }
    let userPaused = false
    let visible = false
    const sync = () => {
      if (visible && !userPaused && !document.hidden) video.play().catch(() => {})
      else video.pause()
      fig.toggleAttribute('data-paused', userPaused)
      btn.setAttribute('aria-label', userPaused ? 'Play video' : 'Pause video')
    }
    btn.hidden = false
    btn.addEventListener('click', () => {
      userPaused = !userPaused
      sync()
    })
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      sync()
    }, { threshold: 0.35 }).observe(fig)
    document.addEventListener('visibilitychange', sync)
  }
}

export function init() {
  devices()
  tabs()
  faq()
  clips()
  entrances()
}
