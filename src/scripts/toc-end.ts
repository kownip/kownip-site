// Starlight marks a heading current when it reaches a line just under the header. The last headings of a page
// can never scroll that high, so the table of contents stayed on an earlier entry at the bottom of the page.
//
// Here, through the final stretch of scrolling, that reading line moves down the window in step with the scroll:
// it starts at Starlight's line and reaches the bottom of the window when the page ends. Each of the last
// headings becomes current as the reader reaches it. Above that stretch, Starlight's own logic runs unchanged.
// This works on both tables of contents (the sidebar one and the phone's dropdown).

type Toc = HTMLElement & { current: HTMLAnchorElement }

export function tocEnd() {
  const tocs = [...document.querySelectorAll<Toc>('starlight-toc, mobile-starlight-toc')]
  if (!tocs.length) return

  // Starlight's setter, kept so this code can still set the link while Starlight's own updates are held off
  const setters = tocs.map((toc) => {
    let proto: object | null = Object.getPrototypeOf(toc)
    let desc: PropertyDescriptor | undefined
    while (proto && !(desc = Object.getOwnPropertyDescriptor(proto, 'current'))) proto = Object.getPrototypeOf(proto)
    return desc?.set
  })
  let inFinal = false
  tocs.forEach((toc, i) => {
    const set = setters[i]
    if (!set) return
    // While the final stretch is in charge, ignore Starlight's own updates so the two never fight
    Object.defineProperty(toc, 'current', { configurable: true, set: (link: HTMLAnchorElement) => { if (!inFinal) set.call(toc, link) } })
  })

  const headingTop = () => (document.querySelector('header')?.getBoundingClientRect().height ?? 0) + 32

  const update = () => {
    const doc = document.documentElement
    const range = doc.scrollHeight - innerHeight
    if (range <= 0) return
    const top = headingTop()
    const stretch = Math.min(innerHeight - top, range)
    const remaining = range - scrollY
    inFinal = remaining < stretch
    if (!inFinal) return
    const line = top + (1 - remaining / stretch) * (innerHeight - top - 1)
    tocs.forEach((toc, i) => {
      const set = setters[i]
      const links = [...toc.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
      let pick = links[0]
      for (const link of links) {
        const el = document.getElementById(decodeURIComponent(link.hash.slice(1)))
        if (el && el.getBoundingClientRect().top <= line) pick = link
      }
      if (set && pick) set.call(toc, pick)
    })
  }

  let frame = 0
  const schedule = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(update)
  }
  addEventListener('scroll', schedule, { passive: true })
  addEventListener('resize', schedule)
  // after Starlight has set up its observer (it waits for an idle moment)
  setTimeout(schedule, 300)
}
