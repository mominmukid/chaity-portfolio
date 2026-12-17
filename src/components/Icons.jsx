import React from 'react';

export function BrandLogoMark({ size = 34 }) {
  return (
    <span
      className="brand-logo-mark"
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: '#F9A818',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill="none">
        <path
          d="M17 7.5C15.6 5.9 13.7 5 11.5 5C7.6 5 4.8 8.1 4.8 12C4.8 15.9 7.6 19 11.5 19C13.7 19 15.7 18.1 17.1 16.4"
          stroke="#1D1815"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="17.5" cy="12" r="2" fill="#1D1815" />
      </svg>
    </span>
  );
}

export function SparkleBurst({ size = 24, color = '#1D1815', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 12L3.5 5.5M12.5 8.5L13 2M17 14L23.5 11.5"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function EyebrowDots({ onDark = false }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        marginRight: 8,
      }}
      aria-hidden="true"
    >
      <span
        style={{
          width: 12,
          height: 12,
          borderRadius: '50%',
          backgroundColor: onDark ? '#F5F3EE' : '#1D1815',
          display: 'inline-block',
        }}
      />
      <span
        style={{
          width: 12,
          height: 12,
          borderRadius: '50%',
          backgroundColor: '#F9A818',
          display: 'inline-block',
          marginLeft: -5,
        }}
      />
    </span>
  );
}

export function FourPointStar({ size = 14, color = '#F9A818' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z"
        fill={color}
      />
    </svg>
  );
}

export function LinkedInIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

export function HireMeSeal({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Hire Me — Jump to Contact"
      className="hire-me-seal"
      style={{
        position: 'relative',
        width: 96,
        height: 96,
        padding: 0,
        border: 'none',
        background: 'transparent',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg
        viewBox="0 0 120 120"
        width="96"
        height="96"
        className="spin-slow"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <path
            id="hireMeCirclePath"
            d="M 60, 60 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          />
        </defs>
        {/* Scalloped dark badge */}
        <path
          d="M60 4 L67 12 L77 7 L81 17 L92 16 L92 27 L103 29 L100 39 L109 45 L103 54 L110 62 L101 69 L105 79 L95 83 L95 94 L84 94 L81 104 L71 100 L65 110 L57 103 L48 110 L43 100 L33 103 L31 92 L20 92 L22 81 L12 77 L17 67 L9 60 L17 52 L13 42 L23 39 L23 28 L34 28 L37 17 L47 21 L53 11 Z"
          fill="#1D1815"
          stroke="#F9A818"
          strokeWidth="1.5"
        />
        <text
          fill="#F5F3EE"
          fontSize="10.2"
          fontWeight="700"
          letterSpacing="2.4"
        >
          <textPath href="#hireMeCirclePath" startOffset="2%">
            HIRE ME • HIRE ME •
          </textPath>
        </text>
      </svg>

      {/* Center golden circle with arrow */}
      <span
        style={{
          position: 'absolute',
          width: 40,
          height: 40,
          borderRadius: '50%',
          backgroundColor: '#F9A818',
          color: '#1D1815',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
          transition: 'transform 0.2s ease',
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 12H19M19 12L13 6M19 12L13 18"
            stroke="#1D1815"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  );
}
