export function sky(year, data) {
  const start = Date.UTC(year, 0)
  const span = Date.UTC(year + 1, 0) - start
  let seed = year
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
  const rad = (name, col) =>
    `<radialGradient id="${name}"><stop stop-color="${col}"/><stop offset=".4" stop-color="${col}" stop-opacity=".42"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`
  const defs = `<defs>${rad('ember', 'var(--sun)')}${rad('cyan', 'var(--optic)')}${rad('star', 'currentColor')}<linearGradient id="horizon" x2="0" y2="1"><stop stop-color="var(--paper)" stop-opacity="0"/><stop offset=".4" stop-color="var(--dusk)" stop-opacity=".54"/><stop offset=".62" stop-color="var(--violet)" stop-opacity=".46"/><stop offset=".72" stop-color="var(--sun)" stop-opacity=".54"/><stop offset="1" stop-color="var(--paper)" stop-opacity="0"/></linearGradient></defs>`
  const dust = repeat(
    275,
    () =>
      `<circle cx="${rand() * 760}" cy="${rand() * 125}" r="${0.14 + rand() ** 3 * 0.83}" fill="var(--ion)" opacity="${0.1 + rand() * 0.65}"/>`,
  )
  const shape = 'M0-1Q.08-.09.69 0Q.06.06 0 1.3Q-.07.1-.69 0Q-.08-.08 0-1'
  const core = (m, i) =>
    `<circle r="${(7 + 1.85 * Math.sqrt(m)) * factor(i)}" fill="url(#star)" opacity="var(--flare)"/><g class="core"><path fill="currentColor" transform="scale(${(3.2 + Math.sqrt(m)) * factor(i)})" d="${shape}"/></g>`
  function factor(i) {
    return Math.max(
      0.36,
      Math.min(
        1,
        1.52
        / Math.sqrt(
          data.filter(e => Math.abs(e.t - data[i].t) < 0.033).length,
        ),
      ),
    )
  }
  const month = i => (Date.UTC(year, i) - start) / span
  const x = t => 18 + 724 * t
  const marks = repeat(
    12,
    i =>
      `<path d="M${x(month(i))} 199v${i % 3 ? 3 : 6}" stroke="currentColor"/><text x="${x(month(i))}" y="224">${String(i + 1).padStart(2, 0)}</text>`,
  )
  function pole() {
    const px = 224
    const py = 145
    const point = (r, a) => `${px + r * Math.cos(a)} ${py + r * Math.sin(a)}`
    const arc = (r, a, delta) =>
      `M${point(r, a)}A${r} ${r} 0 0 1 ${point(r, a + delta)}`
    const field = repeat(107, () => {
      const r = 13 + rand() ** 1.5 * 510
      const front = rand() > 0.42
      const a
        = r < 115
          ? rand() * 5 - 3.8
          : r < 232
            ? rand() * 3 - 3.12
            : -0.15 - rand() * 0.55
      return `<path d="${arc(r, a, 0.07 + rand() * 0.83)}" stroke="${front ? 'var(--ion)' : 'var(--peak)'}" stroke-width="${0.28 + rand() * 0.6}" opacity="${0.08 + 0.48 * rand() ** 2}"/>`
    })
    const sky = `<rect width="760" height="245" fill="url(#horizon)"/><ellipse cx="585" cy="171" rx="210" ry="71" fill="url(#ember)"/><ellipse cx="224" cy="145" rx="180" ry="122" fill="url(#cyan)" opacity=".19"/>${dust}<g fill="none">${field}${repeat(17, i => `<path d="${arc(41 + 23 * i, -1.96 + i * 0.089, 0.28 + rand() * 0.36)}" stroke="var(--ion)" stroke-width=".62" stroke-dasharray="${9 + 13 * rand()} 3 2 4 28 16" opacity=".48"/>`)}</g><ellipse cx="224" cy="161" rx="171" ry="37" fill="url(#ember)" opacity=".58"/><ellipse cx="224" cy="145" rx="1.7" ry="42" fill="url(#ember)"/><ellipse cx="224" cy="145" rx="85" ry="1.7" fill="url(#ember)"/><circle cx="224" cy="145" r="39" fill="url(#ember)" opacity=".93"/><path d="${shape}" transform="translate(224 145) scale(5 12)" fill="var(--peak)" stroke="var(--metal)" stroke-width=".12"/>`
    const ridges = `<path fill="var(--violet)" opacity=".24" d="M0 37L119 126 145 121 173 146 192 137 220 157 266 144 281 149 325 118 371 150 419 127 433 134 493 101 585 147 711 65 760 91V190H0Z"/><path d="M0 49L63 112 78 102 89 114 99 108 125 141 167 144 205 171 263 160 296 167 326 140 345 143 363 126 391 157 404 146 444 162 481 136 494 142 529 97 551 126 558 122 595 151 618 140 651 158 728 135 760 145V203H0Z" fill="var(--dusk)"/><path d="M494 142L529 97 551 126 532 110 537 127 528 116 509 147 514 128Z M345 143L363 126 391 157 365 136 363 143 358 135Z M551 126L558 122 574 135 561 129 567 141Z" fill="var(--peak)"/><path fill="var(--peak)" opacity=".28" d="M529 97L513 138 467 159 500 128 493 142ZM537 127L573 152 532 110ZM363 126L325 156 347 145Z"/><path fill="var(--paper2)" opacity=".59" d="M529 97L553 137 545 131 560 155 533 161 528 116 537 127 532 110ZM514 128L509 147 483 165Z"/><path fill="var(--peak)" opacity=".42" d="M0 49L63 112 31 90 45 107Z M63 112L78 102 89 114 76 108Z"/><ellipse cx="224" cy="169" rx="140" ry="28" fill="url(#ember)"/><path d="M0 81L90 147 111 139 142 153 174 158 187 169 239 174 269 164 287 168 334 151 358 161 382 158 444 175 467 159 480 165 523 149 621 171 692 145 760 155V205H0Z" fill="var(--paper2)"/><path d="M0 132L65 153 110 150 136 143 154 145 186 172 270 184 386 187 526 173 612 107 640 121 675 86 706 103 739 58 760 47V233H0Z" fill="var(--paper)"/><g fill="none" stroke="var(--metal)" stroke-width=".7"><path d="M0 132L65 153 110 150 136 143 154 145 186 172 270 184 386 187 526 173 612 107 640 121 675 86 706 103 739 58 760 47M520 179L591 145 612 107 602 141 639 131 651 128 675 86 667 122 705 116 723 92 730 95 760 56"/><path d="M379 191Q560 189 630 155L731 103 760 98M494 189L596 179 677 141 709 139 760 111" opacity=".54"/></g>`
    const dome = `<path fill="var(--metal)" opacity=".46" d="M131 134Q175 173 338 153Q183 178 131 134M187 171Q236 184 357 166Q212 188 187 171"/><g transform="translate(94 145) scale(${innerWidth < 680 ? 1.32 : 1})" stroke="var(--metal)" stroke-width=".8" fill="var(--paper)"><path d="M-23 4H23V-11H-23Z M-21 -12A21 21 0 0 1 21 -12Z M-25 -9H25V-12H-25Z M-29 5H30V2H-29Z"/><path d="M-5-32Q11-27 11-13H15Q15-26 1-33Z" fill="var(--peak)"/><path d="M-8 1V-5Q-6-8-4-5V1Z" fill="var(--sun)"/><path d="M-20-13Q-18-29-5-32Q-14-26-12-13Z" fill="var(--dusk)" stroke="none"/><path d="M-7-32Q-2-29-2-13M-7-32Q6-29 7-13M-16-2v-3m18 3v-3m7 3v-3m6 3v-3" fill="none" opacity=".57"/><path d="M8-22L37-34 39-30 11-18ZM36-35L39-28M32-32l2 5M17-26l2 5"/><path d="M-55-1v-21m-4 4h8M-55-16Q-47 3 -23 -6M24-7Q45 0 60-10v9" fill="none"/><circle cx="-6" cy="-2" r="8" stroke="none" fill="url(#ember)"/><path d="M-8-4h4" stroke="var(--peak)"/></g>`
    const taken = []
    let ticks = ''
    const lights = data
      .map(({ t, m }, i) => {
        const peers = data.filter(e => e.t === t)
        const rank = peers.indexOf(data[i])
        const X = x(t)
        let y = 27 + ((Math.floor((t * span) / 86400000) * 7) % 13) * 5.45
        for (
          let n = 0;
          n < 16
          && taken.some(([u, v]) => Math.abs(X - u) < 13 && Math.abs(y - v) < 14);
          n++
        )
          y = 16 + ((y + 8) % 78)
        if (peers.length > 1)
          y = 14 + (rank * 73) / (peers.length - 1)
        if (X > 570 || X < 78)
          y *= 0.56
        taken.push([X, y])
        const a = Math.atan2(y - py, X - px)
        const r = Math.hypot(X - px, y - py)
        const d = Math.min(1.38, (26 + 4 * m) / r)
        ticks += `<path d="M${X} 193v5" stroke="var(--metal)" opacity=".55" stroke-width="1.1"/>`
        const b = X > px ? a : a - d
        return `<g class="spark" data-x="${X}"><path class="trail" fill="none" stroke="currentColor" stroke-width="1.25" d="${arc(r, b, d)}" opacity="${0.92 * factor(i)}"/><path fill="none" stroke="currentColor" stroke-width=".5" opacity=".55" d="${arc(r + 3, X > px ? a + 0.04 : a - d * 0.66, d * 0.59)}"/><g transform="translate(${X} ${y})">${core(m, i)}</g></g>`
      })
      .join('')
    return sky + lights + ridges + dome + ticks + marks
  }
  const art = pole()
  return `<svg class="film" aria-hidden="true" viewBox="0 0 760 233">${defs}${art}</svg>`
}
