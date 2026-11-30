import React from 'react';

/**
 * Modern lightweight 3D Isometric SVG Illustrations
 * Styled in Navy Blue, Electric Purple, and Cyan theme
 */

export const Campus3DIsometricHero = ({ className = "w-full h-44" }) => (
  <svg 
    viewBox="0 0 500 240" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} drop-shadow-2xl transition-transform duration-500 hover:scale-[1.02]`}
  >
    <defs>
      <linearGradient id="purpleGlow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#8b5cf6" />
        <stop offset="100%" stopColor="#06b6d4" />
      </linearGradient>
      <linearGradient id="navyBuilding" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
      <linearGradient id="cyanAccent" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#06b6d4" />
        <stop offset="100%" stopColor="#3b82f6" />
      </linearGradient>
      <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="8" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    {/* Isometric Ground Plane Grid */}
    <g opacity="0.35">
      <path d="M250 20 L470 130 L250 230 L30 130 Z" fill="#0f172a" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M250 45 L420 130 L250 210 L80 130 Z" fill="#131b2e" stroke="#06b6d4" strokeWidth="1" opacity="0.6" />
    </g>

    {/* Smart Network Signal Rings */}
    <ellipse cx="250" cy="130" rx="90" ry="45" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.6" className="animate-pulse" />
    <ellipse cx="250" cy="130" rx="140" ry="70" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="8 6" opacity="0.4" />

    {/* Central Main Tech Tower (Isometric 3D) */}
    {/* Base Pillar */}
    <path d="M250 70 L290 90 L290 150 L250 170 L210 150 L210 90 Z" fill="url(#navyBuilding)" stroke="#38bdf8" strokeWidth="1.5" />
    {/* Left Face */}
    <path d="M210 90 L250 110 L250 170 L210 150 Z" fill="#0f172a" stroke="#6366f1" strokeWidth="0.8" />
    {/* Right Face */}
    <path d="M250 110 L290 90 L290 150 L250 170 Z" fill="#1e293b" stroke="#38bdf8" strokeWidth="0.8" />
    {/* Glowing Top Roof */}
    <path d="M250 70 L290 90 L250 110 L210 90 Z" fill="url(#purpleGlow)" opacity="0.9" />

    {/* Floating Smart Sensor Node (Sphere) */}
    <circle cx="250" cy="55" r="9" fill="#06b6d4" filter="url(#glowEffect)" />
    <circle cx="250" cy="55" r="5" fill="#ffffff" />
    <line x1="250" y1="64" x2="250" y2="70" stroke="#06b6d4" strokeWidth="2" />

    {/* Left Block A (Science & Labs) */}
    <path d="M140 100 L175 118 L175 160 L140 178 L105 160 L105 118 Z" fill="url(#navyBuilding)" stroke="#8b5cf6" strokeWidth="1.2" />
    <path d="M105 118 L140 136 L140 178 L105 160 Z" fill="#131b2e" />
    <path d="M140 136 L175 118 L175 160 L140 178 Z" fill="#1e293b" />
    <path d="M140 100 L175 118 L140 136 L105 118 Z" fill="#8b5cf6" opacity="0.8" />

    {/* Left Block Windows (Cyan LED bars) */}
    <line x1="115" y1="130" x2="130" y2="138" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
    <line x1="115" y1="145" x2="130" y2="153" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" opacity="0.9" />

    {/* Right Block B (Engineering Wing) */}
    <path d="M360 100 L395 118 L395 160 L360 178 L325 160 L325 118 Z" fill="url(#navyBuilding)" stroke="#06b6d4" strokeWidth="1.2" />
    <path d="M325 118 L360 136 L360 178 L325 160 Z" fill="#0f172a" />
    <path d="M360 136 L395 118 L395 160 L360 178 Z" fill="#1e293b" />
    <path d="M360 100 L395 118 L360 136 L325 118 Z" fill="url(#cyanAccent)" opacity="0.8" />

    {/* Right Block Windows (Purple LED bars) */}
    <line x1="370" y1="130" x2="385" y2="122" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
    <line x1="370" y1="145" x2="385" y2="137" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" opacity="0.9" />

    {/* Connecting Cyber Data Beams */}
    <path d="M140 100 Q 195 60 250 70" stroke="url(#purpleGlow)" strokeWidth="2" strokeDasharray="5 3" opacity="0.8" />
    <path d="M250 70 Q 305 60 360 100" stroke="url(#purpleGlow)" strokeWidth="2" strokeDasharray="5 3" opacity="0.8" />
    
    {/* Floating Data Indicators */}
    <g className="animate-bounce" style={{ animationDuration: '3s' }}>
      <rect x="180" y="30" width="34" height="18" rx="6" fill="#0f172a" stroke="#06b6d4" strokeWidth="1" />
      <text x="186" y="42" fill="#22d3ee" fontSize="8" fontWeight="bold" fontFamily="monospace">IoT 98%</text>
    </g>

    <g className="animate-bounce" style={{ animationDuration: '4s' }}>
      <rect x="290" y="30" width="38" height="18" rx="6" fill="#0f172a" stroke="#8b5cf6" strokeWidth="1" />
      <text x="296" y="42" fill="#c084fc" fontSize="8" fontWeight="bold" fontFamily="monospace">ONLINE</text>
    </g>
  </svg>
);

export const Copilot3DAiOrb = ({ className = "w-16 h-16" }) => (
  <svg 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} drop-shadow-lg`}
  >
    <defs>
      <linearGradient id="orbGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#8b5cf6" />
        <stop offset="50%" stopColor="#6366f1" />
        <stop offset="100%" stopColor="#06b6d4" />
      </linearGradient>
      <filter id="orbGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="6" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    {/* Concentric Gyro Rings */}
    <circle cx="50" cy="50" r="44" stroke="#8b5cf6" strokeWidth="1.2" strokeDasharray="6 6" opacity="0.5" />
    <ellipse cx="50" cy="50" rx="42" ry="18" stroke="#06b6d4" strokeWidth="1.5" transform="rotate(-30 50 50)" opacity="0.8" />
    <ellipse cx="50" cy="50" rx="42" ry="18" stroke="#c084fc" strokeWidth="1.5" transform="rotate(30 50 50)" opacity="0.8" />

    {/* Glowing Center Sphere */}
    <circle cx="50" cy="50" r="22" fill="url(#orbGrad)" filter="url(#orbGlow)" />
    <circle cx="50" cy="50" r="18" fill="url(#orbGrad)" />
    <circle cx="44" cy="44" r="5" fill="#ffffff" opacity="0.7" />

    {/* Orbiting Satellite Dot */}
    <circle cx="82" cy="32" r="3.5" fill="#22d3ee" />
    <circle cx="18" cy="68" r="2.5" fill="#c084fc" />
  </svg>
);

export const Analytics3DPulseIcon = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="bar1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#06b6d4" />
        <stop offset="100%" stopColor="#0284c7" />
      </linearGradient>
      <linearGradient id="bar2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8b5cf6" />
        <stop offset="100%" stopColor="#6d28d9" />
      </linearGradient>
      <linearGradient id="bar3" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#818cf8" />
      </linearGradient>
    </defs>
    {/* Base Grid */}
    <path d="M40 8 L74 27 L40 46 L6 27 Z" fill="#0f172a" stroke="#334155" strokeWidth="1" />
    {/* Bar 1 Isometric */}
    <path d="M22 36 L30 40 L30 20 L22 16 Z" fill="url(#bar1)" />
    <path d="M30 40 L38 36 L38 16 L30 20 Z" fill="#0e7490" />
    <path d="M22 16 L30 12 L38 16 L30 20 Z" fill="#67e8f9" />
    {/* Bar 2 Isometric (Tallest) */}
    <path d="M32 44 L40 48 L40 14 L32 10 Z" fill="url(#bar2)" />
    <path d="M40 48 L48 44 L48 10 L40 14 Z" fill="#581c87" />
    <path d="M32 10 L40 6 L48 10 L40 14 Z" fill="#c084fc" />
    {/* Bar 3 Isometric */}
    <path d="M42 50 L50 54 L50 28 L42 24 Z" fill="url(#bar3)" />
    <path d="M50 54 L58 50 L58 24 L50 28 Z" fill="#4338ca" />
    <path d="M42 24 L50 20 L58 24 L50 28 Z" fill="#a5b4fc" />
  </svg>
);
