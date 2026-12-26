const spokes = [0, 72, 144, 216, 288];

function Wheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <circle r={r - 8} className="fill-background stroke-primary" strokeWidth="16" />
      <circle r={r - 19} fill="none" className="stroke-border" strokeWidth="4" />
      {spokes.map((angle) => (
        <path
          key={angle}
          d={`M-7 -14 L-11 ${24 - r} H11 L7 -14Z`}
          transform={`rotate(${angle})`}
          className="fill-primary"
        />
      ))}
      <circle r="20" className="fill-primary" />
      <circle r="8" className="fill-accent" />
    </g>
  );
}

// Side view traced from a photo of the real vehicle. The callouts end at the
// centres of the five equal columns that Properties renders underneath.
const callouts = [
  { x: 132, y: 236, d: "M132 236V600" },
  { x: 500, y: 352, d: "M500 352V490L396 550V600" },
  { x: 548, y: 170, d: "M548 170V490L660 550V600" },
  { x: 924, y: 420, d: "M924 420V600" },
  { x: 1175, y: 325, d: "M1175 325L1188 338V600" },
];

export function VehicleDrawing() {
  return (
    <svg viewBox="0 -130 1320 730" aria-hidden="true" className="block w-full max-lg:-mb-[4%]">
      <path d="M0 536H1320" className="stroke-border" strokeWidth="3" />

      <path d="M302 190 288 -100" fill="none" className="stroke-primary" strokeWidth="5" />
      <path d="M288 -112C318 -80 322 -30 300 14 286 -20 280 -70 288 -112Z" className="fill-accent" />

      <g className="fill-[#a9b7be]">
        <ellipse cx="386" cy="46" rx="44" ry="52" />
        <path d="M352 88H408L414 122 350 128Z" />
        <path d="M262 190C268 132 312 104 362 104 412 108 440 150 462 190 486 222 512 240 524 262L600 180 640 230 590 372C570 408 510 408 484 372L420 300Z" />
      </g>
      <path d="M404 262C430 340 470 398 520 400L592 386" fill="none" className="stroke-primary" strokeWidth="12" strokeLinecap="round" />

      <path d="M350 400H850V426H350Z" className="fill-primary" />
      <path d="M650 320V404" className="stroke-primary" strokeWidth="12" />

      <path d="M92 302C130 290 180 276 240 272L356 250C410 262 456 306 460 352 460 390 444 414 424 416L300 420 92 430Z" className="fill-[#4f5f69]" />
      <path d="M92 302C100 232 150 182 250 166L306 200 356 250 240 272C180 276 130 290 92 302Z" className="fill-accent" />
      <path d="M296 158C330 200 372 232 414 268" fill="none" stroke="#a9b7be" strokeWidth="34" strokeLinecap="round" />

      <path d="M594 188C700 178 800 172 862 182 960 200 1090 252 1188 294 1208 304 1212 318 1202 334L1146 412H1010L830 326H600C576 326 566 314 568 290Z" className="fill-[#4f5f69]" />
      <path d="M594 122C690 122 760 128 806 146 842 154 872 170 904 190 886 185 868 183 850 181 780 172 690 180 591 190Z" className="fill-accent" />
      <path d="M580 122C562 176 578 244 570 304" fill="none" className="stroke-primary" strokeWidth="14" strokeLinecap="round" />

      <Wheel cx={222} cy={406} r={130} />
      <Wheel cx={924} cy={420} r={116} />

      <g className="max-lg:hidden">
        {callouts.map(({ x, y, d }) => (
          <g key={x}>
            <path d={d} fill="none" className="stroke-background" strokeWidth="7" />
            <path d={d} fill="none" className="stroke-foreground" strokeWidth="2" />
            <circle cx={x} cy={y} r="9" className="fill-background stroke-foreground" strokeWidth="3" />
          </g>
        ))}
      </g>
    </svg>
  );
}
