function line(d, c = 'ice', w = 0.85, f = 'none', op = 1) {
  return `<path d="${d}" opacity="${op}" stroke="${c === 'currentColor' ? c : `var(--${c})`}" stroke-width="${w}" fill="${f === 'none' || f === 'currentColor' ? f : `var(--${f})`}"/>`
}
const fan = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
function lamp(x, y, r = 1) {
  return `<g class="lamp" transform="translate(${x} ${y}) scale(${r})"><path fill="currentColor" d="M0 -12Q1 -1 9 0Q1 1 0 13Q-1 1 -9 0Q-1 -1 0 -12"/></g>`
}
const art = {
  'ai-sci-video': () =>
    line(
      'M4 57l3-1m5-7l2 1m5 5h1m-4 9h3m5-19h2m-4 14h2m2-8h2m-2 12h1m-4 8h2m3-31h2',
      'ice',
      0.7,
      'none',
      0.85,
    )
    + line('M2 62C44 87 90 18 174 32M0 68C32 92 103 33 155 43', 'mist', 0.7)
    + fan(
      3,
      i =>
        `<g transform="translate(${32 + 36 * i} ${36 - i * 8}) skewY(-9)" opacity="${0.42 + i * 0.29}">${line('M0 0H44V47H0Z', i === 2 ? 'glint' : 'ice', 1, 'air')}${line('M0 6H44M0 41H44', 'ice', 0.6)}${fan(6, j => line(`M${j * 7 + 3} 3h3m-3 41h3`, 'ice', 1.7))}${i === 0 ? fan(45, j => `<circle cx="${((j * 17) % 39) + 3}" cy="${((j * 13) % 31) + 9}" r=".8" fill="var(--ice)"/>`) : line('M1 36L12 26 19 29 30 15 43 31V40H1Z', 'mist', 0.5, 'mist') + line('M17 33L30 15 41 29 31 23 32 28 28 23Z', 'ice', 0.3, 'ice')}${i === 2 ? lamp(12, 18, 0.62) : ''}</g>`,
    )
    + line('M38 85Q80 66 138 70L171 61', 'glint', 0.65),
  'why-omp': () =>
    line(
      'M6 48Q24 29 59 42M90 73Q132 55 155 28M104 50L145 23L111 45',
      'ice',
      0.7,
      'none',
      0.85,
    )
    + line('M4 78Q48 27 90 48T175 15M18 86Q48 55 70 56T158 40', 'mist', 1)
    + line('M20 20L89 41L165 13L103 51L85 86L70 55Z', 'ice', 1, 'air')
    + line('M20 20L78 45L165 13L90 46L85 86L78 45Z', 'ice', 0.7, 'ice', 0.66)
    + line('M70 55L89 41L103 51M85 86L89 41L165 13', 'glint')
    + line('M32 43Q47 5 103 14Q146 23 150 56M113 83L160 62', 'glint', 0.6)
    + lamp(122, 69, 0.9)
    + line('M30 73Q47 61 85 86Q106 95 122 69', 'aqua'),
  'blog-learntrace': () =>
    line(
      'M85 62Q78 48 59 44M85 62Q91 37 116 32M86 66Q101 48 138 48',
      'ice',
      0.7,
      'none',
      0.85,
    )
    + line(
      'M3 63L49 48L85 63L130 47L174 63L124 87L84 77L44 86Z',
      'ice',
      0.8,
      'air',
    )
    + line(
      'M15 61L51 39Q79 43 85 62Q105 41 129 38L164 63L124 76Q100 65 85 75Q69 68 45 77Z',
      'ice',
      0.8,
      'mist',
      0.55,
    )
    + line(
      'M17 61Q65 52 85 75Q112 48 164 63M85 62V75M25 57Q59 51 79 65M100 58Q122 49 151 55M30 73L45 81L74 76M104 75L123 81L153 69',
      'ice',
      0.65,
    )
    + line(
      'M85 71C77 32 33 39 48 23S96 42 110 17Q119 2 154 12M86 71Q82 42 125 23',
      'glint',
      1,
    )
    + fan(
      4,
      i =>
        `<circle cx="${[54, 82, 103, 127][i]}" cy="${[20, 28, 25, 10][i]}" r="2" fill="var(--glint)"/>`,
    )
    + lamp(111, 17),
  'ai-pentest-box': () =>
    line(
      'M27 29V64M24 29H30M24 64H30M150 27V61M147 27H153M147 61H153',
      'ice',
      0.7,
      'none',
      0.85,
    )
    + line(
      'M2 68L76 93L176 51M11 46L84 8L165 33M43 32V66M132 33V65',
      'mist',
      0.7,
    )
    + fan(
      3,
      i =>
        `<g transform="translate(0 ${i * 17})">${line('M36 29L80 10L141 27L94 48Z', 'ice', 0.8, 'air', 0.84)}${line('M36 29V35L94 54L141 33V27M94 48V54', 'glint', 0.65)}${line('M54 29L82 17L120 27L93 39Z', 'aqua', 0.7, 'mist', 0.55)}</g>`,
    )
    + line('M26 27V67M22 27h8M23 67h6M154 29V66M150 29h8M150 66h8', 'glint')
    + lamp(87, 26),
  'building-this-blog-with-ai': () =>
    line(
      'M135 11V39L128 45H142L135 39M128 45V48H142V45',
      'ice',
      0.7,
      'none',
      0.85,
    )
    + line('M5 83L49 72 65 73 83 63 102 73 134 63 169 68', 'glint')
    + line(
      'M52 73V48H111V74M50 46A31 31 0 0 1 98 20M106 27Q112 36 112 46M47 46H114V50H47Z',
      'ice',
      1,
      'air',
    )
    + line(
      'M80 15Q61 30 67 46M80 15Q100 24 95 46M52 53H110M56 70L105 53M63 53L91 69M85 67V58H91V70',
      'ice',
      0.7,
    )
    + line(
      'M126 81V9L41 19L137 20L127 9M118 79V20L126 42L119 55L126 70M48 20V35M33 53H142M36 84V31M30 79H110',
      'glint',
      0.75,
    )
    + lamp(48, 35),
  'first-post': () =>
    line(
      'M116 61Q135 63 170 52M110 66Q123 70 160 60M123 71L144 68M47 86H67M58 91H73',
      'ice',
      0.7,
      'none',
      0.85,
    )
    + line(
      'M0 69Q35 59 64 67T180 62M25 76Q42 69 75 77T157 74M30 83H76M89 89H128',
      'mist',
    )
    + line('M17 45Q53 7 125 42T164 33', 'glint', 0.6)
    + line(
      'M56 56L126 49L111 64L69 66ZM89 12V51L62 53ZM95 24L118 47H95Z',
      'ice',
      0.95,
      'air',
    )
    + line(
      'M89 12L80 49L64 53ZM93 26L115 46H109ZM58 57L111 62L69 66Z',
      'glint',
      0.4,
      'glint',
      0.69,
    )
    + lamp(89, 12, 0.87)
    + line('M74 70H103M83 74H98M80 79H94M87 83H91', 'glint'),
}
export function sketch(id, seq) {
  if (!Object.hasOwn(art, id))
    return ''
  let seed = [...id].reduce(
    (n, c) => (n * 31 + c.charCodeAt(0)) % 2147483647,
    3,
  )
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  return `<svg aria-hidden="true" class="engraving" viewBox="0 0 180 96" stroke-linejoin="round" stroke-linecap="round"><defs><radialGradient id="aur${seq}"><stop stop-color="var(--lilac)" stop-opacity=".67"/><stop offset=".58" stop-color="var(--mist)" stop-opacity=".37"/><stop offset="1" stop-color="var(--mist)" stop-opacity="0"/></radialGradient></defs><ellipse class="atlas-flare" cx="93" cy="50" rx="86" ry="46" fill="url(#aur${seq})"/>${fan(39, () => `<circle cx="${8 + rand() * 163}" cy="${rand() * 65 + 6}" r="${rand() * 0.84 + 0.19}" opacity="${rand() * 0.75 + 0.2}" fill="var(--ice)"/>`)}${art[id]()}</svg>`
}
