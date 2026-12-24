import { sky } from './sky.js'

class ArchiveSky extends HTMLElement {
  connectedCallback() {
    const panel = this.querySelector('.skybar')
    const [years, months] = panel.querySelectorAll('select')
    const lists = [...this.querySelectorAll('.bookplates')]
    if (!lists.length)
      return
    panel.hidden = false
    const plate = panel.querySelector('.sky-image')
    const status = panel.querySelector('output')
    const header = document.querySelector('header')
    const show = () => {
      for (const old of this.querySelectorAll('.chosen')) old.classList.remove('chosen')
      this.controller?.abort()
      this.controller = new AbortController()
      const on = (el, event, fn) =>
        el.addEventListener(event, fn, { signal: this.controller.signal })
      const year = Number(years.value)
      const start = Date.UTC(year, 0)
      const list = lists[years.selectedIndex]
      lists.forEach((el) => {
        el.hidden = el !== list
      })
      const rows = [...list.querySelectorAll('a')].map((a) => {
        const date = a.querySelector('time').dateTime
        return {
          a,
          date,
          month: date.slice(5, 7),
          m: Number(a.dataset.minutes) || 1,
          t: (Date.parse(date) - start) / (Date.UTC(year + 1, 0) - start),
        }
      })
      months.replaceChildren(
        ...Array.from(
          new Set(rows.map(r => r.month)),
          m => new Option(`${m} 月`, m),
        ),
      )
      plate.innerHTML = sky(year, rows)
      const stars = plate.querySelectorAll('.spark')
      let current = -1
      function aim(i) {
        if (i === current)
          return
        if (current >= 0) {
          stars[current].classList.remove('hot')
          rows[current].a.classList.remove('chosen')
        }
        current = i
        const row = rows[i]
        stars[i].classList.add('hot')
        row.a.classList.add('chosen')
        months.value = row.month
        status.textContent = `${row.date} ${row.m} 分钟 · ${i + 1} / ${rows.length}`
      }
      function resize() {
        const h = header?.offsetHeight || 0
        panel.style.top = `${h}px`
        list.style.setProperty('--skyspace', `${h + panel.offsetHeight + 6}px`)
      }
      function follow() {
        const edge = panel.getBoundingClientRect().bottom
        let lo = 0
        let hi = rows.length
        while (lo < hi) {
          const mid = (lo + hi) >> 1
          if (
            rows[mid].a.querySelector('h3').getBoundingClientRect().top
            < edge - 1
          ) {
            lo = mid + 1
          }
          else {
            hi = mid
          }
        }
        const focused = list.querySelector('a:focus-visible')
        if (
          focused
          && focused.getBoundingClientRect().top >= edge - 1
          && focused.getBoundingClientRect().bottom <= innerHeight
        ) {
          aim(rows.findIndex(r => r.a === focused))
          return
        }
        aim(
          scrollY + innerHeight >= document.documentElement.scrollHeight - 1
            ? rows.length - 1
            : Math.min(lo, rows.length - 1),
        )
      }
      rows.forEach(({ a }, i) => {
        on(a, 'mouseenter', () => aim(i))
        on(a, 'focus', () => aim(i))
      })
      on(months, 'change', () => {
        const i = rows.findIndex(r => r.month === months.value)
        rows[i].a.scrollIntoView({ block: 'start', behavior: 'instant' })
        aim(i)
      })
      on(window, 'resize', resize)
      on(window, 'scroll', follow)
      resize()
      follow()
    }
    years.onchange = () => {
      show()
      window.scrollBy({
        top: this.getBoundingClientRect().top - (header?.offsetHeight || 0),
        behavior: 'instant',
      })
    }
    panel.querySelector('button').onclick = () => {
      years.selectedIndex = 0
      years.onchange()
    }
    show()
  }

  disconnectedCallback() {
    this.controller?.abort()
  }
}
customElements.define('archive-sky', ArchiveSky)
