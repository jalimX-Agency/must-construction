const INK = "var(--color-ink)", GOLD = "var(--color-gold)", SAND = "var(--color-sand)";
const arch = (x: number, top: number, w: number, bottom: number) => `M${x} ${bottom}V${top + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${bottom}Z`;

const GROUND = [arch(226, 428, 48, 532), arch(288, 428, 48, 532), arch(396, 420, 84, 532), "M556 432H670V500H556Z"];
const UPPER = [arch(232, 280, 40, 350), arch(290, 280, 40, 350), "M388 284H492V386H388Z"];
const WALLS = `M200 398H700V532H200Z${GROUND.join("")}M200 246H520V386H200Z${UPPER.join("")}`;
const FINISH = `M194 398H706V532H194Z${GROUND.join("")}M194 246H526V386H194Z${UPPER.join("")}`;
const AXES = [200, 360, 520, 700];

/** Élévation d'une villa ; `stage` (1 à 9) = nombre d'étapes réalisées. */
export function Villa({ stage, className, label }: { stage: number; className?: string; label?: string }) {
  const part = (from: number, to = 9) => ({ className: "part", "data-on": stage >= from && stage <= to });
  return (
    <svg viewBox="40 110 820 570" className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} fill="none" stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
      <defs>
        <pattern id="hachure" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke={INK} strokeWidth="1.5" /></pattern>
        <pattern id="terre" width="46" height="34" patternUnits="userSpaceOnUse"><path d="M4 8l7-4M27 5h5M16 21l5 3M38 27l6-3M8 30h3" stroke={INK} strokeWidth="1.3" /></pattern>
        <pattern id="blocs" width="32" height="24" patternUnits="userSpaceOnUse"><path d="M0 0H32M0 12H32M8 0V12M24 12V24" stroke={INK} strokeWidth="1" /></pattern>
        <pattern id="beton" width="22" height="18" patternUnits="userSpaceOnUse"><path d="M3 5h2M14 3h1.5M9 12h2M18 14h1.5" stroke="var(--color-ivory)" strokeWidth="1.4" /></pattern>
      </defs>
      {/* Paysage */}
      <path d="M40 470C120 440 170 452 240 424C330 388 420 420 510 396C610 370 720 402 860 360" strokeWidth="1.2" opacity="0.45" />
      <path d="M40 500C160 478 260 484 380 466C540 444 700 456 860 420" strokeWidth="1.2" opacity="0.3" />
      <path d="M40 540H860V680H40Z" fill={SAND} stroke="none" />
      <path d="M40 545H860V680H40Z" fill="url(#terre)" stroke="none" opacity="0.4" />
      {/* 1. Études */}
      <g {...part(1, 4)} strokeWidth="1.5" strokeDasharray="7 6">
        <path d="M200 532V214H520V366H700V532" />
      </g>
      <g {...part(1, 7)} strokeWidth="1.25">
        {AXES.map((x, i) => (
          <g key={x}>
            <path d={`M${x} 172V640`} strokeDasharray="16 5 3 5" opacity="0.55" />
            <circle cx={x} cy="154" r="17" />
            <text x={x} y="160.5" textAnchor="middle" fontSize="18" fontFamily="var(--font-display)" fill={INK} stroke="none">{"ABCD"[i]}</text>
          </g>
        ))}
      </g>
      {/* 2. Terrassement */}
      <path {...part(2)} d="M176 539L188 604H712L724 539Z" fill="var(--color-ivory)" stroke="none" />
      <path {...part(2)} d="M40 540H176L188 604H712L724 540H860" />
      {/* 3. Fondations */}
      <g {...part(3)} fill={INK}>
        {AXES.map((x) => <path key={x} d={`M${x - 7} 540V582L${x - 27} 592V603H${x + 27}V592L${x + 7} 582V540Z`} />)}
        <path d="M188 532H712V546H188Z" />
      </g>
      {/* 4. Structure */}
      <g {...part(4)} fill={INK}>
        {AXES.map((x) => <path key={x} d={`M${x - 6} 398H${x + 6}V532H${x - 6}Z`} />)}
        <path d="M188 386H712V398H188Z" />
        {AXES.slice(0, 3).map((x) => <path key={x} d={`M${x - 6} 246H${x + 6}V386H${x - 6}Z`} />)}
        <path d="M188 234H532V246H188Z" />
        <path d="M188 386H712V398H188ZM188 234H532V246H188Z" fill="url(#beton)" stroke="none" />
      </g>
      {/* 5. Maçonnerie */}
      <path {...part(5)} d={WALLS} fill="#cdbd9f" fillRule="evenodd" />
      <path {...part(5)} d={WALLS} fill="url(#blocs)" fillRule="evenodd" stroke="none" opacity="0.5" />
      {/* 6. Étanchéité */}
      <g {...part(6)}>
        <path d="M188 212H532V234H188ZM532 364H712V386H532Z" fill="#cdbd9f" />
        <path d="M186 209H534M530 361H714" stroke={GOLD} strokeWidth="7" />
      </g>
      {/* 7. Réseaux */}
      <g {...part(7)} stroke={GOLD} strokeWidth="5">
        <path d="M60 572H378V264H212M378 412H686M378 412H212M540 412V520M378 264H508" />
        <g fill="var(--color-ivory)" strokeWidth="4">
          {[[212, 264], [508, 264], [212, 412], [686, 412], [540, 520], [378, 412]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="7" />)}
        </g>
      </g>
      <path {...part(7)} d="M250 206L278 172H330L302 206ZM330 172V206" fill={INK} />
      {/* 8. Finitions */}
      <g {...part(8)}>
        <path d={FINISH} fill="#fffdf8" fillRule="evenodd" />
        <path d="M188 212H532V246H188ZM532 364H712V398H532ZM188 386H532V398H188Z" fill="#fffdf8" />
        {/* Ombres : soleil à gauche */}
        <g fill="url(#hachure)" stroke="none" opacity="0.7">
          <path d="M194 398H526L560 420H194ZM526 398H590L560 420ZM194 246H526V262H194Z" />
          <path d="M492 262H526V386H492ZM388 284H492V298H400V386H388Z" />
          <path d="M556 432H670V446H568V500H556ZM676 398H706V532H676Z" />
        </g>
        <path d={arch(396, 420, 84, 532)} fill={GOLD} />
        <path d="M438 420V532M428 482V490M448 482V490M613 432V500M556 466H670M440 284V386M388 335H492M252 280V350M310 280V350" strokeWidth="2" />
        <path d="M566 364V304M696 364V304M552 304H712M552 296H712M580 296V304M604 296V304M628 296V304M652 296V304M676 296V304" />
      </g>
      {/* 9. Réception */}
      <g {...part(9)}>
        <path d={UPPER.join("") + GROUND[0] + GROUND[1] + GROUND[3]} fill="#dccdb6" stroke="none" />
        <path d="M50 541H750V614H50Z" fill={SAND} stroke="none" />
        <path d="M188 532H712V541H188Z" fill={INK} />
        <path d="M40 540H860" />
        <path d="M112 540C116 480 108 440 114 396" strokeWidth="6" />
        <path d="M114 396C90 372 66 380 54 402M114 396C96 356 76 346 58 352M114 396C112 356 124 338 142 330M114 396C134 366 158 368 170 388M114 396C140 384 160 400 164 422M114 396C92 392 74 412 72 432" strokeWidth="4" />
        <path d="M790 540V470" strokeWidth="6" />
        <path d="M790 484C748 488 740 446 766 432C764 400 814 396 818 428C846 440 838 488 790 484Z" fill={SAND} />
        <path d="M790 484C838 488 846 440 818 428C814 452 800 470 790 484Z" fill="url(#hachure)" stroke="none" />
        <path d="M712 541L770 566H250L188 541Z" fill="url(#hachure)" stroke="none" opacity="0.6" />
        <g fill={INK} stroke="none">
          <circle cx="352" cy="478" r="7" /><path d="M343 488H361L364 540H340Z" />
          <circle cx="516" cy="474" r="7" /><path d="M507 484H525L522 540H510Z" />
        </g>
      </g>
    </svg>
  );
}
