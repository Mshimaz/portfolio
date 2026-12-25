import { useState } from 'react';
import Logo from './Logo';
import { currentTheme, nextTheme, repaint } from '../theme';
import Phone from './Phone';
import { PERSONAL_INFO } from '../data';

function RepaintButton() {
  const [theme, setTheme] = useState(currentTheme);
  const [presses, setPresses] = useState(0);

  function handleClick(event) {
    setPresses((count) => count + 1);
    repaint(nextTheme(theme), event.currentTarget, setTheme);
  }

  return (
    <>
      <button className="repaint" type="button" onClick={handleClick} data-w="FloatingActionButton">
        <Logo key={presses} className={presses ? 'is-snapping' : ''} />
        <span>Repaint</span>
      </button>
      <span className="sr-only" role="status">{presses > 0 && `Page color: ${theme}`}</span>
    </>
  );
}

export default function Hero() {
  const [firstName, ...rest] = PERSONAL_INFO.name.split(' ');
  return (
    <section className="shell hero" id="about" aria-labelledby="hero-title" data-w="Row">
      <div className="hero-copy" data-w="Column">
        <h1 id="hero-title" data-w="Text">
          <span>{firstName}</span>{' '}
          <span>{rest.join(' ')}</span>
        </h1>
        <div className="hero-about" data-w="Row">
          <img className="portrait" src={PERSONAL_INFO.image} alt={`Portrait of ${PERSONAL_INFO.name}`} width="716" height="716" fetchPriority="high" data-w="Image" />
          <p className="hero-intro" data-w="Text">{PERSONAL_INFO.bio}</p>
        </div>
        <div className="actions" data-w="Row">
          <a className="button" href="#projects" data-w="FilledButton">See the apps</a>
          <a className="button button-quiet" href="#contact" data-w="OutlinedButton">Get in touch</a>
        </div>
      </div>
      <div className="hero-side" data-w="Stack">
        <Phone />
        <RepaintButton />
      </div>
    </section>
  );
}
