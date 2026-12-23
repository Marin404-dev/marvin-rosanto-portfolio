import { useId } from 'react';

// Placeholder mark ("Valley light") until the final logo is chosen: two ridges and one warm light in the valley.
export default function Logo(props) {
  const glowId = useId();
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" {...props}>
      <defs>
        <radialGradient id={glowId}>
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset=".45" stopColor="#f3dfac" />
          <stop offset="1" stopColor="#f3dfac" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M6 46 21 19l11 17 11-17 15 27" fill="none" stroke="#efeeea" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="47" r="9.5" fill={`url(#${glowId})`} opacity=".75" />
      <circle cx="32" cy="47" r="3.6" fill="#fff6e0" />
    </svg>
  );
}
