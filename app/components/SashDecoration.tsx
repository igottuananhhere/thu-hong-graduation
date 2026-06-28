'use client'

interface SashDecorationProps {
  className?: string
  /** px width of the rendered sash */
  width?: number
  /** px height of the rendered sash (defaults to width * 2.2) */
  height?: number
  style?: React.CSSProperties
  name?: string
  subtitle?: string
}

export default function SashDecoration({
  className = '',
  width = 220,
  height,
  style,
  name = 'Đặng Thu Hồng',
  subtitle = 'BACHELOR OF FINANCE',
}: SashDecorationProps) {
  const h = height ?? Math.round(width * 2.2)

  // SVG uses only viewBox (no width/height attrs) so CSS controls the size
  const svgContent = `
<svg viewBox="0 0 1000 2200"
  xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink"
  preserveAspectRatio="xMidYTop meet"
  style="display:block;width:100%;height:100%;--shimmer-op:1;--sway-amp:1;--glow:1;animation:silkSway 7s ease-in-out infinite;transform-origin:50% 0;will-change:transform;">

  <style>
    @keyframes silkSway {
      0%,100% { transform: rotate(calc(var(--sway-amp,1) * -0.7deg)) translateX(calc(var(--sway-amp,1) * -7px)); }
      50%      { transform: rotate(calc(var(--sway-amp,1) *  0.7deg)) translateX(calc(var(--sway-amp,1) *  7px)); }
    }
    @keyframes goldGlow {
      0%,100% { filter: drop-shadow(0 1px 1px rgba(0,0,0,.5)) drop-shadow(0 0 7px rgba(255,226,150,calc(.30 * var(--glow,1)))); }
      50%      { filter: drop-shadow(0 1px 1px rgba(0,0,0,.5)) drop-shadow(0 0 20px rgba(255,226,150,calc(.62 * var(--glow,1)))); }
    }
    @keyframes twinkle { 0%,100% { opacity:.15; } 50% { opacity:1; } }
  </style>

  <defs>
    <path id="spine"
      d="M 430 150 C 510 560, 540 980, 505 1360 C 472 1720, 380 1880, 315 2050"
      fill="none"/>
    <path id="subspine"
      d="M 318 150 C 398 560, 428 980, 393 1360 C 360 1720, 268 1880, 203 2050"
      fill="none"/>

    <clipPath id="ribbonClip">
      <path d="M 265 150 C 345 560, 375 980, 340 1360 C 307 1720, 215 1880, 150 2050 L 315 1965 L 480 2050 C 545 1880, 637 1720, 670 1360 C 705 980, 675 560, 595 150 Z"/>
    </clipPath>

    <linearGradient id="satinGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%"   stop-color="#05081a"/>
      <stop offset="10%"  stop-color="#0c1430"/>
      <stop offset="22%"  stop-color="#18233f"/>
      <stop offset="33%"  stop-color="#0b1430"/>
      <stop offset="44%"  stop-color="#243156"/>
      <stop offset="50%"  stop-color="#2e3c66"/>
      <stop offset="57%"  stop-color="#1b2748"/>
      <stop offset="68%"  stop-color="#0b1430"/>
      <stop offset="80%"  stop-color="#141d3c"/>
      <stop offset="90%"  stop-color="#0a1126"/>
      <stop offset="100%" stop-color="#04071a"/>
    </linearGradient>

    <linearGradient id="vGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stop-color="#ffffff" stop-opacity="0.12"/>
      <stop offset="8%"   stop-color="#ffffff" stop-opacity="0.04"/>
      <stop offset="40%"  stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="74%"  stop-color="#000000" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.34"/>
    </linearGradient>

    <linearGradient id="streakGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%"   stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="50%"  stop-color="#9fb4e8" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>

    <linearGradient id="sheen" gradientUnits="userSpaceOnUse" x1="180" y1="0" x2="520" y2="420">
      <stop offset="0%"   stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="45%"  stop-color="#dfe6ff" stop-opacity="0.04"/>
      <stop offset="52%"  stop-color="#ffffff" stop-opacity="0.26"/>
      <stop offset="59%"  stop-color="#dfe6ff" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      <animateTransform attributeName="gradientTransform" type="translate"
        from="-320 -980" to="520 1760" dur="5.6s" repeatCount="indefinite"/>
    </linearGradient>

    <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%"   stop-color="#5e421a"/>
      <stop offset="16%"  stop-color="#b07e2e"/>
      <stop offset="36%"  stop-color="#f4d27a"/>
      <stop offset="50%"  stop-color="#fff3c4"/>
      <stop offset="66%"  stop-color="#e6b85c"/>
      <stop offset="86%"  stop-color="#9c6f2a"/>
      <stop offset="100%" stop-color="#5e421a"/>
    </linearGradient>

    <linearGradient id="goldText" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%"   stop-color="#8a6322"/>
      <stop offset="20%"  stop-color="#d9ad55"/>
      <stop offset="40%"  stop-color="#fff2c9"/>
      <stop offset="52%"  stop-color="#f2cf7e"/>
      <stop offset="70%"  stop-color="#caa044"/>
      <stop offset="88%"  stop-color="#e9c876"/>
      <stop offset="100%" stop-color="#8a6322"/>
    </linearGradient>

    <filter id="silk" x="-25%" y="-15%" width="150%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.006" numOctaves="2" seed="4" result="n">
        <animate attributeName="baseFrequency"
          dur="16s" values="0.012 0.006;0.017 0.009;0.012 0.006" repeatCount="indefinite"/>
      </feTurbulence>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="26"
        xChannelSelector="R" yChannelSelector="G"/>
    </filter>

    <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="20"/>
    </filter>
  </defs>

  <path d="M 265 150 C 345 560, 375 980, 340 1360 C 307 1720, 215 1880, 150 2050 L 315 1965 L 480 2050 C 545 1880, 637 1720, 670 1360 C 705 980, 675 560, 595 150 Z"
    transform="translate(20 30)" fill="#2a2540" opacity="0.22" filter="url(#soft)"/>

  <path d="M 265 150 C 345 560, 375 980, 340 1360 C 307 1720, 215 1880, 150 2050 L 315 1965 L 480 2050 C 545 1880, 637 1720, 670 1360 C 705 980, 675 560, 595 150 Z"
    fill="url(#satinGrad)"/>

  <rect x="140" y="120" width="600" height="1980"
    fill="url(#vGrad)" clip-path="url(#ribbonClip)"/>

  <g clip-path="url(#ribbonClip)" filter="url(#silk)" opacity="0.45">
    <rect x="296" y="110" width="70"  height="1990" fill="url(#streakGrad)"/>
    <rect x="430" y="110" width="48"  height="1990" fill="url(#streakGrad)" opacity="0.7"/>
    <rect x="520" y="110" width="58"  height="1990" fill="url(#streakGrad)" opacity="0.55"/>
  </g>

  <rect x="140" y="100" width="600" height="2010"
    fill="url(#sheen)" clip-path="url(#ribbonClip)"
    style="opacity: var(--shimmer-op,1)"/>

  <path d="M 295 158 C 375 560, 405 980, 370 1360 C 337 1718, 248 1874, 185 2018 L 315 1930 L 445 2018 C 508 1874, 600 1718, 633 1360 C 668 980, 638 560, 565 158"
    fill="none" stroke="url(#goldGrad)" stroke-width="6"
    stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 295 158 C 375 560, 405 980, 370 1360 C 337 1718, 248 1874, 185 2018 L 315 1930 L 445 2018 C 508 1874, 600 1718, 633 1360 C 668 980, 638 560, 565 158"
    fill="none" stroke="#fff7da" stroke-width="1.2"
    stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>

  <text style="font-family:var(--font-cinzel,'Cinzel',serif);font-size:40px;font-weight:600;letter-spacing:7px;" fill="url(#goldGrad)">
    <textPath href="#subspine" xlink:href="#subspine" startOffset="50%" text-anchor="middle">${subtitle}</textPath>
  </text>

  <g style="animation: goldGlow 4.5s ease-in-out infinite;">
    <text style="font-family:var(--font-great-vibes,'Great Vibes',cursive);font-size:134px;" fill="url(#goldText)">
      <textPath href="#spine" xlink:href="#spine" startOffset="50%" text-anchor="middle">${name}</textPath>
    </text>
  </g>

  <path d="M0,-14 C2,-4 4,-2 14,0 C4,2 2,4 0,14 C-2,4 -4,2 -14,0 C-4,-2 -2,-4 0,-14 Z"
    transform="translate(838 176) scale(1.1)" fill="#fff7da"
    style="animation: twinkle 3.2s ease-in-out infinite;"/>
  <path d="M0,-14 C2,-4 4,-2 14,0 C4,2 2,4 0,14 C-2,4 -4,2 -14,0 C-4,-2 -2,-4 0,-14 Z"
    transform="translate(902 2046) scale(1.5)" fill="#f4d27a"
    style="animation: twinkle 4s ease-in-out infinite; animation-delay:.6s;"/>
  <path d="M0,-14 C2,-4 4,-2 14,0 C4,2 2,4 0,14 C-2,4 -4,2 -14,0 C-4,-2 -2,-4 0,-14 Z"
    transform="translate(120 880) scale(0.6)" fill="#fff7da"
    style="animation: twinkle 3.6s ease-in-out infinite; animation-delay:1.1s;"/>
  <path d="M0,-14 C2,-4 4,-2 14,0 C4,2 2,4 0,14 C-2,4 -4,2 -14,0 C-4,-2 -2,-4 0,-14 Z"
    transform="translate(770 1480) scale(0.5)" fill="#f4d27a"
    style="animation: twinkle 2.8s ease-in-out infinite; animation-delay:.3s;"/>
  <path d="M0,-14 C2,-4 4,-2 14,0 C4,2 2,4 0,14 C-2,4 -4,2 -14,0 C-4,-2 -2,-4 0,-14 Z"
    transform="translate(196 1716) scale(0.75)" fill="#fff7da"
    style="animation: twinkle 3.9s ease-in-out infinite; animation-delay:1.6s;"/>
</svg>`

  return (
    <div
      className={className}
      style={{ width: `${width}px`, height: `${h}px`, flexShrink: 0, ...style }}
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  )
}
