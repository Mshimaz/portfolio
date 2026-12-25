import { LOGO_BOTTOM, LOGO_TOP } from './logoPaths';

// Two identical hooks, the app and the backend behind it, joined into an S.
export default function Logo({ className = '' }) {
  return (
    <svg className={`logo ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <rect className="logo-tile" width="100" height="100" rx="22.5" />
      <g transform="translate(18 18) scale(.64)" fill="none" strokeWidth="21">
        <path className="logo-top" d={LOGO_TOP} />
        <path className="logo-bottom" d={LOGO_BOTTOM} />
      </g>
    </svg>
  );
}
