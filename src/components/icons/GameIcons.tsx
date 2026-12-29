import React from 'react';
import type { ComponentId } from '../../data/items';
import type { MiniUnitTemplate } from '../../data/miniBoard';

export const SpatulaSealIcon: React.FC<{ className?: string }> = ({
  className = 'w-10 h-10',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="sealGold" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop stopColor="#EBD49E" />
        <stop offset="0.5" stopColor="#C69B4B" />
        <stop offset="1" stopColor="#9D7428" />
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="29" fill="#FFFDF9" stroke="url(#sealGold)" strokeWidth="2.5" />
    <circle
      cx="32"
      cy="32"
      r="24"
      stroke="#C69B4B"
      strokeOpacity="0.35"
      strokeWidth="1.2"
      strokeDasharray="3 3"
    />
    {/* Stylized Golden Spatula */}
    <path
      d="M36.5 15.5L48.5 27.5L39 37L34.5 32.5L23.5 43.5C21.8 45.2 19 45.2 17.3 43.5C15.6 41.8 15.6 39 17.3 37.3L28.3 26.3L24 22L36.5 15.5Z"
      fill="url(#sealGold)"
    />
    <path
      d="M36.5 21.5L42.5 27.5"
      stroke="#FFFDF9"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M33.2 24.8L39.2 30.8"
      stroke="#FFFDF9"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <circle cx="20.4" cy="40.4" r="1.7" fill="#FFFDF9" />
  </svg>
);

export const StarBadge: React.FC<{
  stars: 1 | 2 | 3;
  size?: 'sm' | 'md';
}> = ({ stars, size = 'sm' }) => {
  const dim = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  const fill =
    stars === 1 ? '#B88D66' : stars === 2 ? '#D9A744' : '#DF867B';

  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={`${stars}星`}
    >
      {Array.from({ length: stars }).map((_, idx) => (
        <svg
          key={idx}
          viewBox="0 0 20 20"
          className={dim}
          fill={fill}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M10 1.8l2.45 5.02 5.55.8-4.02 3.9.95 5.52L10 14.43l-4.93 2.61.95-5.52-4.02-3.9 5.55-.8L10 1.8z" />
        </svg>
      ))}
    </span>
  );
};

export const ItemComponentIcon: React.FC<{
  id: ComponentId;
  className?: string;
}> = ({ id, className = 'w-7 h-7' }) => {
  switch (id) {
    case 'sword':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M24 5L27 8L15 20L12 17L24 5Z" fill="#DF867B" stroke="#9B4A40" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9.5 16.5L15.5 22.5" stroke="#C69B4B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M11 21L7 25" stroke="#8C6B4A" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="6.5" cy="25.5" r="1.8" fill="#C69B4B" />
        </svg>
      );
    case 'bow':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M9 24C11 14 15 10 24 8" stroke="#C69B4B" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M9.5 23.5L23.5 8.5" stroke="#9B8D80" strokeWidth="1.2" strokeDasharray="2 2" />
          <path d="M12 12L23 23" stroke="#9D7428" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M20 23H23.5V19.5" stroke="#DF867B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'rod':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M8 24L20 12" stroke="#8E755C" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="22.5" cy="9.5" r="5" fill="#7A9CC6" stroke="#52749E" strokeWidth="1.6" />
          <circle cx="21" cy="8" r="1.4" fill="#FFFDF9" />
        </svg>
      );
    case 'tear':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 5C16 5 8.5 14.2 8.5 19.5C8.5 23.6 11.9 27 16 27C20.1 27 23.5 23.6 23.5 19.5C23.5 14.2 16 5 16 5Z"
            fill="#8BB3DC"
            stroke="#52749E"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M13 19.5C13 21.3 14.1 22.8 15.8 23.3" stroke="#FFFDF9" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'vest':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 7L13.5 9.5H18.5L22 7L26 11L23.5 15V25H8.5V15L6 11L10 7Z"
            fill="#9BC4B4"
            stroke="#48806D"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M16 11V24" stroke="#48806D" strokeWidth="1.4" strokeDasharray="2.5 2.5" />
        </svg>
      );
    case 'cloak':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 6C11.5 6 8.5 9.5 8 15L6.5 25.5L16 23L25.5 25.5L24 15C23.5 9.5 20.5 6 16 6Z"
            fill="#A8B8CE"
            stroke="#52749E"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="11" r="2.2" fill="#E8D09B" stroke="#9D7428" strokeWidth="1.3" />
        </svg>
      );
    case 'belt':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4.5" y="11.5" width="23" height="9" rx="4.5" fill="#7CB5A3" stroke="#48806D" strokeWidth="1.7" />
          <rect x="12.5" y="10" width="7" height="12" rx="2" fill="#E8D09B" stroke="#9D7428" strokeWidth="1.6" />
          <circle cx="16" cy="16" r="1.5" fill="#9D7428" />
        </svg>
      );
    case 'glove':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 15V10.5C10 9.4 10.9 8.5 12 8.5C13.1 8.5 14 9.4 14 10.5V9.5C14 8.4 14.9 7.5 16 7.5C17.1 7.5 18 8.4 18 9.5V10.5C18 9.4 18.9 8.5 20 8.5C21.1 8.5 22 9.4 22 10.5V19C22 22.8 19.3 25.5 15.8 25.5C12.3 25.5 10 23 10 19.5V15Z"
            fill="#E8C684"
            stroke="#9D7428"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M10 19H22" stroke="#9D7428" strokeWidth="1.4" />
        </svg>
      );
  }
};

export const HeroTokenArt: React.FC<{
  id: MiniUnitTemplate['id'];
  className?: string;
}> = ({ id, className = 'w-10 h-10' }) => {
  switch (id) {
    case 'bear':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="13" cy="14" r="6" fill="#C9A882" stroke="#7A5B3E" strokeWidth="1.8" />
          <circle cx="35" cy="14" r="6" fill="#C9A882" stroke="#7A5B3E" strokeWidth="1.8" />
          <circle cx="24" cy="26" r="15" fill="#DFC39F" stroke="#7A5B3E" strokeWidth="1.8" />
          <ellipse cx="24" cy="30" rx="6" ry="4.5" fill="#FFF7EB" />
          <circle cx="18.5" cy="23.5" r="1.9" fill="#3B2E26" />
          <circle cx="29.5" cy="23.5" r="1.9" fill="#3B2E26" />
          <circle cx="24" cy="28.5" r="2" fill="#6B4C35" />
          <path d="M35 32L41 35V40C41 42.5 38 44 35 45C32 44 29 42.5 29 40V35L35 32Z" fill="#6DA994" stroke="#48806D" strokeWidth="1.5" />
        </svg>
      );
    case 'turtle':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M10 31C10 21 16 14 24 14C32 14 38 21 38 31H10Z" fill="#7CB5A3" stroke="#48806D" strokeWidth="1.8" />
          <path d="M18 17L24 23L30 17" stroke="#EEF7F3" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="37" cy="27" r="6" fill="#BFE0D4" stroke="#48806D" strokeWidth="1.8" />
          <circle cx="39" cy="25.8" r="1.6" fill="#2B231D" />
          <rect x="8" y="30" width="31" height="5" rx="2.5" fill="#E8D09B" stroke="#9D7428" strokeWidth="1.5" />
        </svg>
      );
    case 'fox':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M12 22L10 9L21 16" fill="#E89A8A" stroke="#A65347" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M36 22L38 9L27 16" fill="#E89A8A" stroke="#A65347" strokeWidth="1.8" strokeLinejoin="round" />
          <ellipse cx="24" cy="27" rx="14" ry="12.5" fill="#F2AFA1" stroke="#A65347" strokeWidth="1.8" />
          <path d="M13 29C16 26 20 28 24 34C28 28 32 26 35 29C33 35 29 39 24 39.5C19 39 15 35 13 29Z" fill="#FFFDF9" />
          <circle cx="18.5" cy="25" r="1.9" fill="#2B231D" />
          <circle cx="29.5" cy="25" r="1.9" fill="#2B231D" />
          <circle cx="24" cy="30.5" r="1.8" fill="#A65347" />
        </svg>
      );
    case 'cat':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M12 20L12 10L21 16" fill="#ECC98B" stroke="#9D7428" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M36 20L36 10L27 16" fill="#ECC98B" stroke="#9D7428" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="24" cy="27" r="14" fill="#F7E1B7" stroke="#9D7428" strokeWidth="1.8" />
          <circle cx="18.5" cy="25" r="2" fill="#2B231D" />
          <circle cx="29.5" cy="25" r="2" fill="#2B231D" />
          <path d="M22 29.5C23 30.8 25 30.8 26 29.5" stroke="#9D7428" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="24" cy="40" r="3.2" fill="#E6B75C" stroke="#9D7428" strokeWidth="1.4" />
          <circle cx="14.5" cy="28.5" r="2.2" fill="#DF867B" fillOpacity="0.45" />
          <circle cx="33.5" cy="28.5" r="2.2" fill="#DF867B" fillOpacity="0.45" />
        </svg>
      );
    case 'deer':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M17 14L13 7M15 11L19 9" stroke="#C69B4B" strokeWidth="2" strokeLinecap="round" />
          <path d="M31 14L35 7M33 11L29 9" stroke="#C69B4B" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="27" r="13.5" fill="#DCE8F6" stroke="#52749E" strokeWidth="1.8" />
          <circle cx="19" cy="25.5" r="1.9" fill="#2B231D" />
          <circle cx="29" cy="25.5" r="1.9" fill="#2B231D" />
          <path d="M24 19L25.4 21.8L28.4 22.2L26.2 24.3L26.8 27.2L24 25.8L21.2 27.2L21.8 24.3L19.6 22.2L22.6 21.8L24 19Z" fill="#E8D09B" fillOpacity="0.7" />
          <circle cx="24" cy="31" r="1.8" fill="#52749E" />
        </svg>
      );
  }
};
