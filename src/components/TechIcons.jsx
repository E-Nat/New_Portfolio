import React from 'react';

/**
 * High-precision monochrome SVG technology icons.
 * All styled with currentColor to effortlessly adapt to Light and Dark themes.
 */

export function TechIcon({ name, size = 28, className = '' }) {
  const iconProps = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    className: `tech-svg-icon ${className}`
  };

  switch (name.toLowerCase()) {
    case 'html5':
      return (
        <svg {...iconProps}>
          <path d="M3 2l1.8 17.8L12 22l7.2-2.2L21 2H3zm15.4 4.5l-.2 2.2H8.3l.2 2.2h9.4l-.6 6.8-5.3 1.5-5.3-1.5-.4-4.2h2.2l.2 2.3 3.3.9 3.3-.9.3-3.7H6.3L5.6 6.5h12.8z" />
        </svg>
      );

    case 'css3':
      return (
        <svg {...iconProps}>
          <path d="M3 2l1.8 17.8L12 22l7.2-2.2L21 2H3zm15.6 4.5l-.3 3.4H8.4l.2 2.2h9.5l-.6 6.8-5.5 1.5-5.5-1.5-.4-4.2h2.2l.2 2.3 3.5.9 3.5-.9.4-4.2H6.3L5.6 6.5h13z" />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...iconProps} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="4" />
          <path d="M8 17V14a2 2 0 0 1 2-2" />
          <path d="M14 12c1 0 2 .5 2 2v1c0 1-1 2-2 2s-2-.5-2-1" />
        </svg>
      );

    case 'react':
      return (
        <svg {...iconProps} viewBox="-11.5 -10.23174 23 20.46348" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="0" cy="0" r="2.05" fill="currentColor" stroke="none" />
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </svg>
      );

    case 'tailwind css':
    case 'tailwindcss':
      return (
        <svg {...iconProps} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
        </svg>
      );

    case 'flutter':
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="M14.314 0L2.3 12 6 15.7 21.684 0h-7.37zM6.02 15.672L12.3 22h7.37l-9.97-9.98-3.68 3.652zm3.682-3.68L12.3 9.4 18.6 15.7l-2.6 2.6-6.3-6.308z" />
        </svg>
      );

    case 'dart':
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="M4.105 4.105L12.79 0l7.105 7.105-4.21 12.79-11.58-4.21zM19.895 7.105L12.79 0 4.105 4.105l8.685 15.79 7.105-12.79z" opacity="0.3" />
          <path d="M4.105 4.105L12.79 0l7.105 7.105-8.685 8.685z" />
          <path d="M12.79 24l7.105-7.105L15.685 4.105 4.105 15.685z" />
        </svg>
      );

    case 'java':
      return (
        <svg {...iconProps} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
          <line x1="6" y1="1" x2="6" y2="4" />
          <line x1="10" y1="1" x2="10" y2="4" />
          <line x1="14" y1="1" x2="14" y2="4" />
        </svg>
      );

    case 'spring boot':
    case 'springboot':
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v-.07zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V5.16c3.15.76 5.6 3.32 6.28 6.57.25 1.19.03 2.33-.38 3.66z" />
        </svg>
      );

    case 'docker':
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H5.136a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m-2.928 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H2.208a.186.186 0 00-.186.185v1.888c0 .102.083.185.186.185M23.99 11.53c-.347-.563-.984-.906-1.63-.906h-.642c-.22 0-.435.043-.637.127-.582-1.602-2.106-2.73-3.896-2.73-1.02 0-1.956.368-2.695.978v1.73h7.2c.51 0 .97.35 1.12.84.17.57-.1 1.18-.62 1.43-1.61.77-3.79 1.18-6.17 1.18-5.34 0-9.67-2.02-9.67-4.51v-.47H3.97v.47C3.97 18.04 8.78 21 15.01 21c5.96 0 10.82-2.72 10.98-6.64.04-.97-.33-1.94-.99-2.63l-.01-.01z" />
        </svg>
      );

    case 'jenkins':
      return (
        <svg {...iconProps} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="7" r="4" />
          <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
          <path d="M12 11v4" />
          <path d="M10 13h4" />
        </svg>
      );

    case 'kubernetes':
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="M12 2L3.5 6.9v9.8L12 21.6l8.5-4.9V6.9L12 2zm0 2.3l6.5 3.8v7.5L12 19.4l-6.5-3.8V8.1L12 4.3zm0 3.2a4.5 4.5 0 100 9 4.5 4.5 0 000-9zm0 2a2.5 2.5 0 110 5 2.5 2.5 0 010-5z" />
        </svg>
      );

    case 'git & github':
    case 'git':
    case 'github':
      return (
        <svg {...iconProps} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="18" r="3" />
          <circle cx="6" cy="6" r="3" />
          <path d="M13 6h3a2 2 0 0 1 2 2v7" />
          <line x1="6" y1="9" x2="6" y2="21" />
        </svg>
      );

    case 'ansible':
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.6 15.6l-1.3-3.7h-2.6l-.8 2.2c-.2.5-.7.8-1.2.8-.8 0-1.3-.7-1-1.4l4.2-10.4c.3-.7.9-1.1 1.7-1.1s1.4.4 1.7 1.1l4.4 10.8c.3.7-.2 1.4-1 1.4-.6 0-1.1-.3-1.4-.7zm-1.8-5.3l-.8-2.4-.9 2.4h1.7z" />
        </svg>
      );

    case 'sonarqube':
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 14.93V18h-2v-1.07A6.002 6.002 0 017.07 13H6v-2h1.07A6.002 6.002 0 0111 7.07V6h2v1.07A6.002 6.002 0 0116.93 11H18v2h-1.07A6.002 6.002 0 0113 16.93zM12 9a3 3 0 100 6 3 3 0 000-6z" />
        </svg>
      );

    case 'nexus':
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.2l7.8 3.9L12 12 4.2 8.1 12 4.2zM4 9.8l7 3.5v7l-7-3.5V9.8zm9 10.5v-7l7-3.5v7l-7 3.5z" />
        </svg>
      );

    default:
      return (
        <svg {...iconProps} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v8" />
          <path d="M8 12h8" />
        </svg>
      );
  }
}
