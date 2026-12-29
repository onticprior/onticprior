import React from 'react';

/**
 * High-DPI glowing cyan-blue AI assistant profile & live waveform hero artwork matching the
 * deep navy visual identity from the design reference. Zero external image dependencies.
 */
export default function HeroVisual() {
  return (
    <div className="hero-visual-wrap float-slow" aria-hidden="true">
      <svg viewBox="0 0 560 440" width="100%" style={{ maxWidth: 540, height: 'auto' }} fill="none">
        <defs>
          <radialGradient id="hvAura" cx="62%" cy="48%" r="46%">
            <stop offset="0%" stopColor="#00C6FF" stopOpacity="0.42" />
            <stop offset="48%" stopColor="#2563EB" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#020714" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hvEdge" x1="250" y1="70" x2="480" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7DF2FF" />
            <stop offset="52%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="hvFill" x1="230" y1="90" x2="470" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0D2C66" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#071940" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#030B1E" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="hvWave" x1="16" y1="220" x2="270" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
            <stop offset="35%" stopColor="#22D3EE" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#38E8FF" stopOpacity="1" />
          </linearGradient>
          <filter id="hvGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ambient radial energy */}
        <circle cx="348" cy="212" r="200" fill="url(#hvAura)" />

        {/* Orbital arc rings */}
        <circle cx="352" cy="208" r="168" stroke="#22D3EE" strokeOpacity="0.2" strokeWidth="1.5" strokeDasharray="10 14" />
        <circle cx="352" cy="208" r="142" stroke="#38E8FF" strokeOpacity="0.34" strokeWidth="1.6" strokeDasharray="120 90" />
        <path d="M476 112 A155 155 0 0 1 500 280" stroke="#38E8FF" strokeWidth="2.5" strokeLinecap="round" filter="url(#hvGlow)" />

        {/* Voice waveform flowing into the assistant */}
        <path
          d="M12 222 H84 L96 206 L108 242 L120 184 L132 260 L144 166 L156 270 L168 196 L180 244 L192 212 L204 226 L218 220 H266"
          stroke="url(#hvWave)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#hvGlow)"
          className="pulse-glow"
        />
        <path
          d="M42 222 H94 L106 234 L120 202 L134 244 L148 194 L162 238 L178 216 L248 222"
          stroke="#60A5FA"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          fill="none"
        />

        {/* Stylized futuristic AI head profile facing left */}
        <path
          d="M276 266 C262 258 256 244 261 232 C252 224 246 218 252 210 C257 202 263 196 263 184 C261 154 274 114 316 94 C354 76 410 86 438 124 C462 156 462 204 446 244 C434 272 418 296 420 330 L438 386 H290 L306 322 C308 302 296 286 276 266 Z"
          fill="url(#hvFill)"
          stroke="url(#hvEdge)"
          strokeWidth="2.5"
          filter="url(#hvGlow)"
        />
        {/* Sculpted brow, cheek & cybernetic seams */}
        <path d="M268 184 C290 176 318 176 344 186" stroke="#38E8FF" strokeOpacity="0.65" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M278 198 C294 198 304 202 310 208" stroke="#7DD3FC" strokeWidth="2.4" strokeLinecap="round" filter="url(#hvGlow)" />
        <path d="M326 264 C352 268 384 256 408 232" stroke="#22D3EE" strokeOpacity="0.45" strokeWidth="1.5" />
        <path d="M312 318 C346 312 384 316 416 332" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1.5" />

        {/* Signature glowing ear ring */}
        <circle cx="386" cy="202" r="46" fill="#03122E" stroke="#38E8FF" strokeWidth="4" filter="url(#hvGlow)" />
        <circle cx="386" cy="202" r="30" fill="#05214D" stroke="#0EA5E9" strokeWidth="2.2" />
        <circle cx="386" cy="202" r="17" fill="#22D3EE" fillOpacity="0.22" stroke="#7DF2FF" strokeWidth="2" />
        <circle cx="386" cy="202" r="6" fill="#E0F9FF" filter="url(#hvGlow)" />

        {/* Bottom glowing wave sweep */}
        <path d="M60 392 C180 340 330 424 510 366" stroke="#0EA5E9" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M110 410 C240 368 360 434 528 388" stroke="#22D3EE" strokeOpacity="0.22" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
