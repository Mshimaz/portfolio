import { PERSONAL_INFO } from '../data';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}</p>
        <a href="#about">Back to top</a>
      </div>
    </footer>
  );
}
