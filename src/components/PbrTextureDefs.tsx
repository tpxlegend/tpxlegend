import React from 'react';

/**
 * Shared SVG PBR (Physically Based Rendering) material definitions.
 * Mounted once at the root of the app so every doodle, illustration,
 * and hardware mockup shares crisp gradients, specular rims, micro-bump
 * lighting filters, and ambient occlusion shadows with zero duplicate defs.
 */
export const PBR_IDS = {
  // Lighting & surface bump filters
  enamelFilter: 'pbr-enamel-micro',
  fabricFilter: 'pbr-beanbag-weave',
  ceramicFilter: 'pbr-ceramic-grain',
  woodFilter: 'pbr-wood-bump',
  metalFilter: 'pbr-brushed-metal',
  badgeShadow: 'pbr-doodle-badge-ao',
  lampGlow: 'pbr-tungsten-glow',
  screenShadow: 'pbr-device-shadow',
  softGlow: 'pbr-orange-soft-glow',

  // Albedo & specular gradients
  orangeEnamel: 'pbr-grad-orange-enamel',
  orangeSphere: 'pbr-grad-orange-sphere',
  orangeBeanbag: 'pbr-grad-orange-beanbag',
  orangeRim: 'pbr-grad-orange-rim',
  beanbagShadow: 'pbr-grad-beanbag-ao',
  mugGlaze: 'pbr-grad-mug-glaze',
  clayPot: 'pbr-grad-clay-pot',
  ceramicWhite: 'pbr-grad-ceramic-white',
  ceramicSkin: 'pbr-grad-ceramic-skin',
  ceramicShade: 'pbr-grad-ceramic-shade',
  woodShelf: 'pbr-grad-wood-shelf',
  metalDark: 'pbr-grad-metal-dark',
  metalChrome: 'pbr-grad-metal-chrome',
  metalGold: 'pbr-grad-metal-gold',
  hairAniso: 'pbr-grad-hair-aniso',
  glassSheen: 'pbr-grad-glass-sheen',
  glassPill: 'pbr-grad-glass-pill',
  lampCone: 'pbr-grad-lamp-cone',
  windowSky: 'pbr-grad-window-sky',
  windowRay: 'pbr-grad-window-ray',
  deviceBezel: 'pbr-grad-device-bezel',
  deviceBezelLight: 'pbr-grad-device-bezel-light',
  leafShading: 'pbr-grad-leaf',
  orangeRibbon: 'pbr-grad-orange-ribbon',
  paperCover: 'pbr-grad-paper-cover',
  haloWarm: 'pbr-grad-warm-halo',

  // Micro-texture patterns (lightweight crisp grain for repeating doodles)
  microSpeckle: 'pbr-pat-micro-speckle',
  diagonalWeave: 'pbr-pat-diagonal-weave',
} as const;

export default function PbrTextureDefs() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      className="fixed top-0 left-0 w-0 h-0 pointer-events-none overflow-hidden"
      focusable="false"
    >
      <defs>
        {/* ------------------------------------------------------------------ */}
        {/* 1. MICRO-TEXTURE PATTERNS (lightweight for hover/repeating badges) */}
        {/* ------------------------------------------------------------------ */}
        <pattern
          id={PBR_IDS.microSpeckle}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1.2" cy="1.8" r="0.5" fill="#FFFFFF" fillOpacity="0.22" />
          <circle cx="4.8" cy="1.1" r="0.4" fill="#000000" fillOpacity="0.14" />
          <circle cx="6.4" cy="4.9" r="0.55" fill="#FFFFFF" fillOpacity="0.18" />
          <circle cx="2.5" cy="6.1" r="0.45" fill="#000000" fillOpacity="0.12" />
          <circle cx="5.2" cy="7.2" r="0.35" fill="#FFFFFF" fillOpacity="0.15" />
          <circle cx="0.7" cy="4.5" r="0.35" fill="#000000" fillOpacity="0.1" />
        </pattern>

        <pattern
          id={PBR_IDS.diagonalWeave}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(28)"
        >
          <line x1="0" y1="0" x2="0" y2="6" stroke="#7C2406" strokeOpacity="0.16" strokeWidth="1" />
          <line x1="3" y1="0" x2="3" y2="6" stroke="#FFD6BE" strokeOpacity="0.14" strokeWidth="0.9" />
          <line x1="0" y1="3" x2="6" y2="3" stroke="#7C2406" strokeOpacity="0.08" strokeWidth="0.7" />
        </pattern>

        {/* ------------------------------------------------------------------ */}
        {/* 2. PBR LIGHTING & BUMP FILTERS                                     */}
        {/* ------------------------------------------------------------------ */}
        {/* Anodized Enamel with crisp key-light specular reflection */}
        <filter id={PBR_IDS.enamelFilter} x="-12%" y="-12%" width="124%" height="124%" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.95"
            numOctaves="2"
            seed="11"
            result="noise"
          />
          <feDiffuseLighting
            in="noise"
            surfaceScale="1.15"
            diffuseConstant="0.92"
            lightingColor="#FFF6EF"
            result="diffuse"
          >
            <feDistantLight azimuth="228" elevation="54" />
          </feDiffuseLighting>
          <feSpecularLighting
            in="noise"
            surfaceScale="1.3"
            specularConstant="0.48"
            specularExponent="22"
            lightingColor="#FFFFFF"
            result="spec"
          >
            <feDistantLight azimuth="228" elevation="58" />
          </feSpecularLighting>
          <feBlend in="SourceGraphic" in2="diffuse" mode="multiply" result="litBase" />
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="maskedSpec" />
          <feComposite in="litBase" in2="SourceAlpha" operator="in" result="clippedLit" />
          <feMerge>
            <feMergeNode in="clippedLit" />
            <feMergeNode in="maskedSpec" />
          </feMerge>
        </filter>

        {/* Woven heavy fabric / suede bump for the hero beanbag */}
        <filter id={PBR_IDS.fabricFilter} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.52 0.72"
            numOctaves="3"
            seed="7"
            result="weave"
          />
          <feDiffuseLighting
            in="weave"
            surfaceScale="1.8"
            diffuseConstant="1.06"
            lightingColor="#FFF3E8"
            result="weaveLight"
          >
            <feDistantLight azimuth="218" elevation="48" />
          </feDiffuseLighting>
          <feColorMatrix
            in="weaveLight"
            type="matrix"
            values="0.92 0 0 0 0.12  0 0.9 0 0 0.1  0 0 0.88 0 0.08  0 0 0 1 0"
            result="softWeave"
          />
          <feBlend in="SourceGraphic" in2="softWeave" mode="multiply" result="textured" />
          <feComposite in="textured" in2="SourceAlpha" operator="in" />
        </filter>

        {/* Matte ceramic / sculpted clay micro-grain */}
        <filter id={PBR_IDS.ceramicFilter} x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.88"
            numOctaves="2"
            seed="19"
            result="clayNoise"
          />
          <feDiffuseLighting
            in="clayNoise"
            surfaceScale="0.95"
            diffuseConstant="1.02"
            lightingColor="#FFFFFF"
            result="clayLit"
          >
            <feDistantLight azimuth="235" elevation="56" />
          </feDiffuseLighting>
          <feColorMatrix
            in="clayLit"
            type="matrix"
            values="0.28 0 0 0 0.74  0 0.28 0 0 0.73  0 0 0.28 0 0.71  0 0 0 1 0"
            result="softClay"
          />
          <feBlend in="SourceGraphic" in2="softClay" mode="multiply" result="ceramic" />
          <feComposite in="ceramic" in2="SourceAlpha" operator="in" />
        </filter>

        {/* Horizontal wood grain bump for floating shelf */}
        <filter id={PBR_IDS.woodFilter} x="-5%" y="-15%" width="110%" height="130%" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.06 0.65"
            numOctaves="3"
            seed="3"
            result="wood"
          />
          <feDiffuseLighting
            in="wood"
            surfaceScale="1.6"
            diffuseConstant="1.0"
            lightingColor="#FFF8F0"
            result="woodLight"
          >
            <feDistantLight azimuth="230" elevation="50" />
          </feDiffuseLighting>
          <feColorMatrix
            in="woodLight"
            type="matrix"
            values="0.4 0 0 0 0.62  0 0.36 0 0 0.6  0 0 0.32 0 0.56  0 0 0 1 0"
            result="warmWood"
          />
          <feBlend in="SourceGraphic" in2="warmWood" mode="multiply" result="woodFinal" />
          <feComposite in="woodFinal" in2="SourceAlpha" operator="in" />
        </filter>

        {/* Brushed titanium / gunmetal anisotropic grain */}
        <filter id={PBR_IDS.metalFilter} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.04 0.85"
            numOctaves="2"
            seed="5"
            result="brush"
          />
          <feSpecularLighting
            in="brush"
            surfaceScale="1.1"
            specularConstant="0.42"
            specularExponent="18"
            lightingColor="#FFFFFF"
            result="metalSpec"
          >
            <feDistantLight azimuth="215" elevation="52" />
          </feSpecularLighting>
          <feComposite in="metalSpec" in2="SourceAlpha" operator="in" result="clippedSpec" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="clippedSpec" />
          </feMerge>
        </filter>

        {/* Deep ambient occlusion + warm bounce shadow for floating PBR doodle pins */}
        <filter id={PBR_IDS.badgeShadow} x="-45%" y="-45%" width="190%" height="190%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" floodColor="#141414" floodOpacity="0.24" />
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#F26722" floodOpacity="0.22" />
        </filter>

        {/* Subtle hardware mockup ground contact shadow */}
        <filter id={PBR_IDS.screenShadow} x="-18%" y="-18%" width="136%" height="145%">
          <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#141414" floodOpacity="0.18" />
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#141414" floodOpacity="0.12" />
        </filter>

        {/* Warm tungsten filament bloom for pendant lamp & lightbulb doodles */}
        <filter id={PBR_IDS.lampGlow} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id={PBR_IDS.softGlow} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* ------------------------------------------------------------------ */}
        {/* 3. PBR ALBEDO, SUBSURFACE & RIM GRADIENTS                          */}
        {/* ------------------------------------------------------------------ */}
        <linearGradient id={PBR_IDS.orangeEnamel} x1="12%" y1="6%" x2="88%" y2="94%">
          <stop offset="0%" stopColor="#FFB58A" />
          <stop offset="22%" stopColor="#FF8342" />
          <stop offset="56%" stopColor="#F26722" />
          <stop offset="86%" stopColor="#C9460B" />
          <stop offset="100%" stopColor="#8F2D04" />
        </linearGradient>

        <radialGradient id={PBR_IDS.orangeSphere} cx="32%" cy="28%" r="68%" fx="28%" fy="24%">
          <stop offset="0%" stopColor="#FFE1CE" />
          <stop offset="24%" stopColor="#FF9257" />
          <stop offset="58%" stopColor="#F26722" />
          <stop offset="88%" stopColor="#B83E08" />
          <stop offset="100%" stopColor="#7C2604" />
        </radialGradient>

        <radialGradient id={PBR_IDS.orangeBeanbag} cx="30%" cy="22%" r="78%" fx="26%" fy="18%">
          <stop offset="0%" stopColor="#FFA06B" />
          <stop offset="28%" stopColor="#F97635" />
          <stop offset="62%" stopColor="#EC5D18" />
          <stop offset="88%" stopColor="#B53E08" />
          <stop offset="100%" stopColor="#812904" />
        </radialGradient>

        <linearGradient id={PBR_IDS.orangeRim} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD7BF" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#FF9052" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#7A2504" stopOpacity="0.65" />
        </linearGradient>

        <linearGradient id={PBR_IDS.beanbagShadow} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6B1E02" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#521600" stopOpacity="0.48" />
        </linearGradient>

        <linearGradient id={PBR_IDS.mugGlaze} x1="0%" y1="10%" x2="100%" y2="90%">
          <stop offset="0%" stopColor="#FF9F68" />
          <stop offset="24%" stopColor="#F26722" />
          <stop offset="68%" stopColor="#D64E0F" />
          <stop offset="100%" stopColor="#8F2E05" />
        </linearGradient>

        <linearGradient id={PBR_IDS.clayPot} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF9B66" />
          <stop offset="35%" stopColor="#E96220" />
          <stop offset="80%" stopColor="#B8410A" />
          <stop offset="100%" stopColor="#7F2904" />
        </linearGradient>

        <linearGradient id={PBR_IDS.ceramicWhite} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#F7F2EE" />
          <stop offset="85%" stopColor="#E5DCD5" />
          <stop offset="100%" stopColor="#CFC2B8" />
        </linearGradient>

        <radialGradient id={PBR_IDS.ceramicSkin} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#FAF3EE" />
          <stop offset="92%" stopColor="#E8DDD5" />
          <stop offset="100%" stopColor="#D8C9BE" />
        </radialGradient>

        <linearGradient id={PBR_IDS.ceramicShade} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5EFEA" />
          <stop offset="100%" stopColor="#D6C8BD" />
        </linearGradient>

        <linearGradient id={PBR_IDS.woodShelf} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF7EE" />
          <stop offset="45%" stopColor="#ECDACA" />
          <stop offset="100%" stopColor="#C9AF9A" />
        </linearGradient>

        <linearGradient id={PBR_IDS.metalDark} x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#52525B" />
          <stop offset="28%" stopColor="#27272A" />
          <stop offset="68%" stopColor="#141417" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>

        <linearGradient id={PBR_IDS.metalChrome} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="22%" stopColor="#E4E4E7" />
          <stop offset="52%" stopColor="#71717A" />
          <stop offset="76%" stopColor="#F4F4F5" />
          <stop offset="100%" stopColor="#27272A" />
        </linearGradient>

        <linearGradient id={PBR_IDS.metalGold} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="28%" stopColor="#FFB84D" />
          <stop offset="62%" stopColor="#F26722" />
          <stop offset="100%" stopColor="#9A3412" />
        </linearGradient>

        <radialGradient id={PBR_IDS.hairAniso} cx="32%" cy="22%" r="70%">
          <stop offset="0%" stopColor="#52525B" />
          <stop offset="30%" stopColor="#27272A" />
          <stop offset="75%" stopColor="#141417" />
          <stop offset="100%" stopColor="#09090B" />
        </radialGradient>

        <linearGradient id={PBR_IDS.glassSheen} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.14" />
          <stop offset="46%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="74%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={PBR_IDS.glassPill} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#F8F3EE" />
          <stop offset="100%" stopColor="#E4D9D0" />
        </linearGradient>

        <linearGradient id={PBR_IDS.lampCone} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFB078" stopOpacity="0.34" />
          <stop offset="45%" stopColor="#F26722" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#F26722" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={PBR_IDS.windowSky} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF6EC" />
          <stop offset="58%" stopColor="#FAF2EA" />
          <stop offset="100%" stopColor="#E9DDD2" />
        </linearGradient>

        <linearGradient id={PBR_IDS.windowRay} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD2B0" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FFD2B0" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={PBR_IDS.deviceBezel} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3F3F46" />
          <stop offset="22%" stopColor="#18181B" />
          <stop offset="78%" stopColor="#111113" />
          <stop offset="100%" stopColor="#27272A" />
        </linearGradient>

        <linearGradient id={PBR_IDS.deviceBezelLight} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F1EAE4" />
          <stop offset="100%" stopColor="#D6CBC2" />
        </linearGradient>

        <linearGradient id={PBR_IDS.leafShading} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#EFE7E0" />
          <stop offset="100%" stopColor="#D1C2B5" />
        </linearGradient>

        <linearGradient id={PBR_IDS.orangeRibbon} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF9D66" />
          <stop offset="45%" stopColor="#F26722" />
          <stop offset="100%" stopColor="#C4450C" />
        </linearGradient>

        <linearGradient id={PBR_IDS.paperCover} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F4ECE5" />
          <stop offset="100%" stopColor="#DFD2C7" />
        </linearGradient>

        <radialGradient id={PBR_IDS.haloWarm} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F26722" stopOpacity="0.18" />
          <stop offset="55%" stopColor="#FF9A62" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#F26722" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}
