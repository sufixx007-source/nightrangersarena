// The night from the logo: moon, stars and three rows of pines. Drawn once on the server from fixed numbers, so there is
// nothing to load and nothing to compute in the browser.

function pines(seed: number, y: number, size: number, step: number): string {
  let r = seed;
  const rnd = (): number => ((r = (r * 16807) % 2147483647) - 1) / 2147483646;
  const f = (v: number): string => v.toFixed(1);
  let d = '';
  for (let x = -40; x < 1640; x += step * (0.6 + rnd() * 0.7)) {
    const h = size * (0.62 + rnd() * 0.6), w = h * 0.2, b = y + rnd() * 10;
    d += `M${f(x)} ${f(b - h)}`;
    for (let i = 1; i <= 4; i++) d += `L${f(x + (w * i) / 4)} ${f(b - h + (h * i) / 4.4)}L${f(x + (w * i) / 7)} ${f(b - h + (h * i) / 4.6)}`;
    d += `L${f(x + w * 0.2)} ${f(b + 60)}L${f(x - w * 0.2)} ${f(b + 60)}`;
    for (let i = 4; i >= 1; i--) d += `L${f(x - (w * i) / 7)} ${f(b - h + (h * i) / 4.6)}L${f(x - (w * i) / 4)} ${f(b - h + (h * i) / 4.4)}`;
    d += 'Z';
  }
  return d;
}

function stars(): { x: number; y: number; r: number }[] {
  let r = 77;
  const rnd = (): number => ((r = (r * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: 90 }, () => ({ x: Math.round(rnd() * 1600), y: Math.round(rnd() * 420), r: Number((0.6 + rnd() * 1.5).toFixed(1)) }));
}

export default function NightScene() {
  return (
    <svg className="scene" viewBox="0 0 1600 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0d3f8f" />
          <stop offset=".5" stopColor="#3b2f9e" />
          <stop offset="1" stopColor="#8a2fb4" />
        </linearGradient>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#bfe6ff" stopOpacity=".75" />
          <stop offset="1" stopColor="#5fb4ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="far" x1="0" x2="1">
          <stop offset="0" stopColor="#2767bd" />
          <stop offset="1" stopColor="#7a37b8" />
        </linearGradient>
        <linearGradient id="mid" x1="0" x2="1">
          <stop offset="0" stopColor="#1b4791" />
          <stop offset="1" stopColor="#552486" />
        </linearGradient>
      </defs>
      <rect width="1600" height="800" fill="url(#sky)" />
      {stars().map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={0.35 + (i % 5) * 0.12} />
      ))}
      <circle cx="1130" cy="230" r="330" fill="url(#halo)" />
      <circle cx="1130" cy="230" r="118" fill="#dff3ff" />
      <g fill="#b9dcf7">
        <circle cx="1096" cy="198" r="24" />
        <circle cx="1168" cy="250" r="34" />
        <circle cx="1112" cy="282" r="14" />
        <circle cx="1174" cy="176" r="11" />
      </g>
      <path d="M0 560 Q200 470 420 540 T860 510 T1260 540 T1600 480 V800 H0Z" fill="url(#far)" opacity=".55" />
      <path d={pines(11, 590, 170, 62)} fill="url(#far)" />
      <path d={pines(29, 680, 230, 84)} fill="url(#mid)" />
      <path d={pines(53, 800, 290, 118)} fill="#121a44" />
    </svg>
  );
}
