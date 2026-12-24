import Logo from './Logo';

const links = [
  ['Apps', '#projects'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
];

export default function Navbar({ inspecting, onToggleInspect }) {
  return (
    <header className="site-header">
      <div className="shell nav-bar">
        <nav aria-label="Main navigation" className="nav-links">
          <a className="home-link" href="#about" aria-label="Shimaz, back to top"><Logo /></a>
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <button className="inspect-toggle" type="button" role="switch" aria-checked={inspecting} onClick={onToggleInspect}>
          <span>Inspect layout</span>
          <i aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
