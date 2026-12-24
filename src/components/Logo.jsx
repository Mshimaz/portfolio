// Two identical hooks, the app and the backend behind it, joined into an S.
export default function Logo({ className = '' }) {
  return (
    <svg className={`logo ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <rect className="logo-tile" width="100" height="100" rx="22.5" />
      <g transform="translate(18 18) scale(.64)" fill="none" strokeWidth="21">
        <path className="logo-top" d="M88 21H35.5a14.5 14.5 0 0 0 0 29H48" />
        <path className="logo-bottom" d="M12 79H64.5a14.5 14.5 0 0 0 0-29H52" />
      </g>
    </svg>
  );
}
