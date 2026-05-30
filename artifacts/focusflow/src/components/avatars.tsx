export interface AvatarDef {
  id: string;
  label: string;
  premium: boolean;
  svg: () => JSX.Element;
}

function AvatarBase({ bg, children }: { bg: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <circle cx="40" cy="40" r="40" fill={bg} />
      {children}
    </svg>
  );
}

export const AVATARS: AvatarDef[] = [
  {
    id: "av1",
    label: "Violet",
    premium: false,
    svg: () => (
      <AvatarBase bg="url(#g1)">
        <defs>
          <radialGradient id="g1" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#4c1d95" />
          </radialGradient>
        </defs>
        {/* head */}
        <ellipse cx="40" cy="30" rx="14" ry="15" fill="#fcd9b6" />
        {/* hair */}
        <ellipse cx="40" cy="18" rx="14" ry="8" fill="#3b1f0a" />
        <rect x="26" y="16" width="5" height="14" rx="2" fill="#3b1f0a" />
        <rect x="49" y="16" width="5" height="14" rx="2" fill="#3b1f0a" />
        {/* eyes */}
        <circle cx="34" cy="30" r="2" fill="#1e1b4b" />
        <circle cx="46" cy="30" r="2" fill="#1e1b4b" />
        {/* smile */}
        <path d="M35 37 Q40 42 45 37" stroke="#c2440a" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        {/* body */}
        <ellipse cx="40" cy="60" rx="18" ry="12" fill="#7c3aed" />
        <ellipse cx="40" cy="46" rx="8" ry="5" fill="#fcd9b6" />
      </AvatarBase>
    ),
  },
  {
    id: "av2",
    label: "Ocean",
    premium: false,
    svg: () => (
      <AvatarBase bg="url(#g2)">
        <defs>
          <radialGradient id="g2" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </radialGradient>
        </defs>
        <ellipse cx="40" cy="30" rx="14" ry="15" fill="#ffe0cc" />
        <ellipse cx="40" cy="18" rx="14" ry="8" fill="#f59e0b" />
        <rect x="26" y="17" width="4" height="12" rx="2" fill="#f59e0b" />
        <rect x="50" y="17" width="4" height="12" rx="2" fill="#f59e0b" />
        <circle cx="34" cy="30" r="2" fill="#0c4a6e" />
        <circle cx="46" cy="30" r="2" fill="#0c4a6e" />
        <path d="M35 37 Q40 41 45 37" stroke="#b45309" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <ellipse cx="40" cy="60" rx="18" ry="12" fill="#0284c7" />
        <ellipse cx="40" cy="46" rx="8" ry="5" fill="#ffe0cc" />
      </AvatarBase>
    ),
  },
  {
    id: "av3",
    label: "Forest",
    premium: false,
    svg: () => (
      <AvatarBase bg="url(#g3)">
        <defs>
          <radialGradient id="g3" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#14532d" />
          </radialGradient>
        </defs>
        <ellipse cx="40" cy="30" rx="14" ry="15" fill="#fde8d0" />
        <ellipse cx="40" cy="16" rx="15" ry="9" fill="#1a1a2e" />
        <circle cx="34" cy="30" r="2" fill="#14532d" />
        <circle cx="46" cy="30" r="2" fill="#14532d" />
        <path d="M35 37 Q40 42 45 37" stroke="#9a3412" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <ellipse cx="40" cy="60" rx="18" ry="12" fill="#16a34a" />
        <ellipse cx="40" cy="46" rx="8" ry="5" fill="#fde8d0" />
        {/* glasses */}
        <rect x="28" y="27" width="10" height="7" rx="3" stroke="#1a1a2e" strokeWidth="1.5" fill="none" />
        <rect x="42" y="27" width="10" height="7" rx="3" stroke="#1a1a2e" strokeWidth="1.5" fill="none" />
        <line x1="38" y1="30.5" x2="42" y2="30.5" stroke="#1a1a2e" strokeWidth="1.5" />
      </AvatarBase>
    ),
  },
  {
    id: "av4",
    label: "Ember",
    premium: false,
    svg: () => (
      <AvatarBase bg="url(#g4)">
        <defs>
          <radialGradient id="g4" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#7c2d12" />
          </radialGradient>
        </defs>
        <ellipse cx="40" cy="30" rx="14" ry="15" fill="#fde8d0" />
        {/* curly hair */}
        <ellipse cx="40" cy="16" rx="15" ry="9" fill="#dc2626" />
        <circle cx="27" cy="22" r="5" fill="#dc2626" />
        <circle cx="53" cy="22" r="5" fill="#dc2626" />
        <circle cx="34" cy="30" r="2" fill="#7c2d12" />
        <circle cx="46" cy="30" r="2" fill="#7c2d12" />
        <circle cx="37" cy="35" r="1.5" fill="#f87171" />
        <circle cx="43" cy="35" r="1.5" fill="#f87171" />
        <path d="M35 37 Q40 42 45 37" stroke="#9a3412" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <ellipse cx="40" cy="60" rx="18" ry="12" fill="#ea580c" />
        <ellipse cx="40" cy="46" rx="8" ry="5" fill="#fde8d0" />
      </AvatarBase>
    ),
  },
  {
    id: "av5",
    label: "Dusk",
    premium: false,
    svg: () => (
      <AvatarBase bg="url(#g5)">
        <defs>
          <radialGradient id="g5" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#4a044e" />
          </radialGradient>
        </defs>
        <ellipse cx="40" cy="30" rx="14" ry="15" fill="#c4a882" />
        <ellipse cx="40" cy="17" rx="15" ry="9" fill="#1c1917" />
        {/* long straight hair sides */}
        <rect x="26" y="17" width="4" height="22" rx="2" fill="#1c1917" />
        <rect x="50" y="17" width="4" height="22" rx="2" fill="#1c1917" />
        <circle cx="34" cy="29" r="2.5" fill="#4a044e" />
        <circle cx="46" cy="29" r="2.5" fill="#4a044e" />
        <path d="M35 37 Q40 41 45 37" stroke="#7c2d12" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <ellipse cx="40" cy="60" rx="18" ry="12" fill="#9333ea" />
        <ellipse cx="40" cy="46" rx="8" ry="5" fill="#c4a882" />
      </AvatarBase>
    ),
  },
  {
    id: "av6",
    label: "Frost",
    premium: false,
    svg: () => (
      <AvatarBase bg="url(#g6)">
        <defs>
          <radialGradient id="g6" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#0369a1" />
          </radialGradient>
        </defs>
        <ellipse cx="40" cy="30" rx="14" ry="15" fill="#fff" />
        <ellipse cx="40" cy="17" rx="15" ry="9" fill="#bae6fd" />
        <circle cx="34" cy="29" r="2" fill="#0369a1" />
        <circle cx="46" cy="29" r="2" fill="#0369a1" />
        {/* star eyes sparkle */}
        <circle cx="34" cy="27.5" r="0.8" fill="#fff" />
        <circle cx="46" cy="27.5" r="0.8" fill="#fff" />
        <path d="M35 36 Q40 40 45 36" stroke="#0369a1" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <ellipse cx="40" cy="60" rx="18" ry="12" fill="#0284c7" />
        <ellipse cx="40" cy="46" rx="8" ry="5" fill="#fff" />
        {/* snowflake on body */}
        <line x1="40" y1="54" x2="40" y2="62" stroke="#bae6fd" strokeWidth="1.2" />
        <line x1="36" y1="58" x2="44" y2="58" stroke="#bae6fd" strokeWidth="1.2" />
      </AvatarBase>
    ),
  },
  /* ──── PREMIUM ──── */
  {
    id: "pv1",
    label: "Astronaut",
    premium: true,
    svg: () => (
      <AvatarBase bg="url(#pg1)">
        <defs>
          <radialGradient id="pg1" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#0a0a23" />
          </radialGradient>
        </defs>
        {/* stars */}
        <circle cx="15" cy="12" r="1" fill="#fff" opacity="0.8" />
        <circle cx="65" cy="20" r="1.2" fill="#fff" opacity="0.6" />
        <circle cx="70" cy="55" r="0.8" fill="#fff" opacity="0.7" />
        <circle cx="10" cy="60" r="1" fill="#fff" opacity="0.5" />
        {/* helmet */}
        <circle cx="40" cy="30" r="18" fill="#c7d2fe" />
        <circle cx="40" cy="30" r="15" fill="#dde8ff" />
        {/* visor */}
        <path d="M29 26 Q40 22 51 26 Q51 36 40 38 Q29 36 29 26Z" fill="#3730a3" opacity="0.9" />
        {/* visor reflection */}
        <path d="M31 25 Q36 22 41 24" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />
        {/* suit */}
        <ellipse cx="40" cy="64" rx="20" ry="14" fill="#e0e7ff" />
        {/* suit details */}
        <rect x="36" y="55" width="8" height="6" rx="2" fill="#6366f1" />
        <circle cx="34" cy="62" r="2" fill="#818cf8" />
        <circle cx="46" cy="62" r="2" fill="#818cf8" />
      </AvatarBase>
    ),
  },
  {
    id: "pv2",
    label: "Wizard",
    premium: true,
    svg: () => (
      <AvatarBase bg="url(#pg2)">
        <defs>
          <radialGradient id="pg2" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#312e81" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </radialGradient>
        </defs>
        {/* magic stars */}
        <text x="10" y="20" fontSize="8" fill="#fde68a">✦</text>
        <text x="60" y="15" fontSize="6" fill="#c4b5fd">✦</text>
        <text x="68" y="45" fontSize="7" fill="#fde68a">✦</text>
        {/* hat */}
        <polygon points="40,5 55,28 25,28" fill="#4c1d95" />
        <rect x="22" y="27" width="36" height="6" rx="3" fill="#6d28d9" />
        {/* hat star */}
        <text x="35" y="22" fontSize="9" fill="#fde68a">★</text>
        {/* head */}
        <ellipse cx="40" cy="38" rx="13" ry="14" fill="#fde8d0" />
        {/* beard */}
        <ellipse cx="40" cy="50" rx="10" ry="6" fill="#e5e7eb" />
        {/* eyes */}
        <circle cx="35" cy="36" r="2" fill="#4c1d95" />
        <circle cx="45" cy="36" r="2" fill="#4c1d95" />
        {/* sparkle eyes */}
        <circle cx="35" cy="34.5" r="0.8" fill="#fde68a" />
        <circle cx="45" cy="34.5" r="0.8" fill="#fde68a" />
        {/* robe */}
        <ellipse cx="40" cy="70" rx="20" ry="12" fill="#5b21b6" />
      </AvatarBase>
    ),
  },
  {
    id: "pv3",
    label: "Ninja",
    premium: true,
    svg: () => (
      <AvatarBase bg="url(#pg3)">
        <defs>
          <radialGradient id="pg3" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#374151" />
            <stop offset="100%" stopColor="#111827" />
          </radialGradient>
        </defs>
        {/* mask */}
        <ellipse cx="40" cy="30" rx="15" ry="16" fill="#1f2937" />
        {/* headband */}
        <rect x="25" y="22" width="30" height="6" rx="3" fill="#dc2626" />
        {/* headband knot / tails */}
        <rect x="51" y="21" width="3" height="10" rx="1" fill="#dc2626" transform="rotate(10 52 26)" />
        <rect x="51" y="23" width="3" height="12" rx="1" fill="#b91c1c" transform="rotate(-5 52 29)" />
        {/* eyes (only part visible) */}
        <ellipse cx="34" cy="32" rx="3.5" ry="2.5" fill="#1f2937" />
        <ellipse cx="46" cy="32" rx="3.5" ry="2.5" fill="#1f2937" />
        <circle cx="34" cy="32" r="2" fill="#fff" />
        <circle cx="46" cy="32" r="2" fill="#fff" />
        <circle cx="34.5" cy="32.5" r="1.2" fill="#111827" />
        <circle cx="46.5" cy="32.5" r="1.2" fill="#111827" />
        {/* face wrap */}
        <rect x="27" y="37" width="26" height="10" rx="3" fill="#1f2937" />
        {/* body */}
        <ellipse cx="40" cy="65" rx="18" ry="13" fill="#111827" />
        {/* belt */}
        <rect x="28" y="57" width="24" height="4" rx="2" fill="#dc2626" />
      </AvatarBase>
    ),
  },
  {
    id: "pv4",
    label: "Cyberpunk",
    premium: true,
    svg: () => (
      <AvatarBase bg="url(#pg4)">
        <defs>
          <radialGradient id="pg4" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </radialGradient>
        </defs>
        {/* circuit lines bg */}
        <line x1="10" y1="10" x2="30" y2="10" stroke="#22d3ee" strokeWidth="0.5" opacity="0.4" />
        <line x1="30" y1="10" x2="30" y2="20" stroke="#22d3ee" strokeWidth="0.5" opacity="0.4" />
        <line x1="50" y1="70" x2="70" y2="70" stroke="#f472b6" strokeWidth="0.5" opacity="0.4" />
        <line x1="70" y1="70" x2="70" y2="60" stroke="#f472b6" strokeWidth="0.5" opacity="0.4" />
        {/* head */}
        <ellipse cx="40" cy="30" rx="14" ry="15" fill="#cbd5e1" />
        {/* hair — side shave */}
        <path d="M27 20 Q33 10 40 12 Q48 10 53 20 L53 17 Q48 5 40 6 Q32 5 27 17Z" fill="#0f172a" />
        {/* cyber eye left — normal */}
        <circle cx="34" cy="30" r="2.5" fill="#0f172a" />
        {/* cyber eye right — glowing */}
        <circle cx="46" cy="30" r="3" fill="#22d3ee" opacity="0.9" />
        <circle cx="46" cy="30" r="1.5" fill="#fff" />
        <circle cx="46" cy="30" r="0.8" fill="#0f172a" />
        {/* glow ring */}
        <circle cx="46" cy="30" r="3.5" stroke="#22d3ee" strokeWidth="0.8" fill="none" opacity="0.5" />
        {/* face lines */}
        <line x1="27" y1="36" x2="35" y2="36" stroke="#f472b6" strokeWidth="0.8" opacity="0.7" />
        {/* mouth panel */}
        <rect x="33" y="37" width="14" height="4" rx="2" fill="#334155" />
        <line x1="36" y1="39" x2="44" y2="39" stroke="#22d3ee" strokeWidth="0.5" opacity="0.8" />
        {/* body — jacket */}
        <ellipse cx="40" cy="62" rx="18" ry="13" fill="#1e293b" />
        <line x1="40" y1="50" x2="40" y2="74" stroke="#f472b6" strokeWidth="1" opacity="0.6" />
        <rect x="35" y="54" width="10" height="5" rx="1" fill="#22d3ee" opacity="0.3" />
      </AvatarBase>
    ),
  },
  {
    id: "pv5",
    label: "Angel",
    premium: true,
    svg: () => (
      <AvatarBase bg="url(#pg5)">
        <defs>
          <radialGradient id="pg5" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="100%" stopColor="#fbbf24" />
          </radialGradient>
        </defs>
        {/* halo */}
        <ellipse cx="40" cy="11" rx="12" ry="4" stroke="#fbbf24" strokeWidth="2.5" fill="none" />
        <ellipse cx="40" cy="11" rx="12" ry="4" stroke="#fde68a" strokeWidth="1" fill="none" opacity="0.5" />
        {/* wings left */}
        <path d="M28 42 Q10 35 15 55 Q22 48 28 50Z" fill="#fff" opacity="0.9" />
        {/* wings right */}
        <path d="M52 42 Q70 35 65 55 Q58 48 52 50Z" fill="#fff" opacity="0.9" />
        {/* head */}
        <ellipse cx="40" cy="30" rx="14" ry="15" fill="#fde8d0" />
        {/* hair */}
        <ellipse cx="40" cy="18" rx="14" ry="8" fill="#fde68a" />
        <circle cx="34" cy="29" r="2" fill="#78350f" />
        <circle cx="46" cy="29" r="2" fill="#78350f" />
        <path d="M35 37 Q40 42 45 37" stroke="#92400e" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        {/* body robe */}
        <ellipse cx="40" cy="63" rx="18" ry="13" fill="#fff" opacity="0.9" />
        <ellipse cx="40" cy="50" rx="8" ry="5" fill="#fde8d0" />
      </AvatarBase>
    ),
  },
  {
    id: "pv6",
    label: "Galaxy",
    premium: true,
    svg: () => (
      <AvatarBase bg="url(#pg6)">
        <defs>
          <radialGradient id="pg6" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="40%" stopColor="#db2777" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </radialGradient>
        </defs>
        {/* galaxy swirl bg dots */}
        <circle cx="20" cy="15" r="1" fill="#f9a8d4" opacity="0.7" />
        <circle cx="60" cy="10" r="1.5" fill="#c4b5fd" opacity="0.7" />
        <circle cx="65" cy="55" r="1" fill="#f9a8d4" opacity="0.6" />
        <circle cx="12" cy="55" r="1.2" fill="#c4b5fd" opacity="0.5" />
        {/* head */}
        <ellipse cx="40" cy="30" rx="14" ry="15" fill="#c4b5fd" opacity="0.9" />
        {/* galaxy hair */}
        <path d="M26 22 Q30 8 40 10 Q50 8 54 22 Q50 14 40 15 Q30 14 26 22Z" fill="url(#pg6)" />
        {/* cosmic eyes */}
        <circle cx="34" cy="29" r="3" fill="#4c1d95" />
        <circle cx="46" cy="29" r="3" fill="#4c1d95" />
        <circle cx="34" cy="29" r="1.5" fill="#818cf8" />
        <circle cx="46" cy="29" r="1.5" fill="#818cf8" />
        <circle cx="34" cy="28.2" r="0.7" fill="#fff" />
        <circle cx="46" cy="28.2" r="0.7" fill="#fff" />
        {/* lips */}
        <path d="M36 37 Q40 40 44 37" stroke="#db2777" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        {/* cosmic body */}
        <ellipse cx="40" cy="63" rx="18" ry="13" fill="url(#pg6)" opacity="0.9" />
        <ellipse cx="40" cy="49" rx="8" ry="5" fill="#c4b5fd" opacity="0.8" />
        {/* sparkles */}
        <text x="17" y="42" fontSize="7" fill="#fde68a" opacity="0.8">✦</text>
        <text x="57" y="38" fontSize="6" fill="#fde68a" opacity="0.7">✦</text>
      </AvatarBase>
    ),
  },
];
