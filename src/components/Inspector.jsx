import { useEffect, useState } from 'react';

const LAYOUT_WIDGETS = new Set(['Row', 'Column', 'Padding', 'Wrap', 'ListView', 'Container']);

const DARK_SECTIONS = '.band-goparty, .contact';

function boxClass({ name, onDark }) {
  return ['inspect-box', LAYOUT_WIDGETS.has(name) && 'is-layout', onDark && 'on-dark'].filter(Boolean).join(' ');
}

function measure() {
  return [...document.querySelectorAll('[data-w]')].flatMap((element) => {
    const rect = element.getBoundingClientRect();
    if (!rect.width || !rect.height) return [];
    return [{
      element,
      name: element.dataset.w,
      onDark: Boolean(element.closest(DARK_SECTIONS)),
      left: rect.left + window.scrollX,
      top: rect.top + window.scrollY,
      width: rect.width,
      height: rect.height,
    }];
  });
}

function describe(element) {
  const style = getComputedStyle(element);
  const path = [];
  for (let node = element; node; node = node.parentElement?.closest('[data-w]')) path.unshift(node.dataset.w);
  const px = (value) => Math.round(parseFloat(value) || 0);
  return {
    path,
    padding: ['Top', 'Right', 'Bottom', 'Left'].map((side) => px(style[`padding${side}`])),
  };
}

export default function Inspector({ interactive, onClose }) {
  const [boxes, setBoxes] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const update = () => setBoxes(measure());
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    document.fonts?.ready.then(update);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!interactive) return undefined;
    const select = (event) => {
      const element = event.target.closest?.('[data-w]');
      if (element) setSelected(element);
    };
    const onKey = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('pointerover', select);
    document.addEventListener('pointerdown', select);
    document.addEventListener('focusin', select);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerover', select);
      document.removeEventListener('pointerdown', select);
      document.removeEventListener('focusin', select);
      document.removeEventListener('keydown', onKey);
    };
  }, [interactive, onClose]);

  const active = interactive && boxes.find(({ element }) => element === selected);
  const details = active && describe(active.element);

  return (
    <>
      <div className="inspect-layer" aria-hidden="true">
        {boxes.map((box, index) => (
          <div
            key={index}
            className={boxClass(box)}
            style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
          />
        ))}
        {active && (
          <div
            className="inspect-active"
            style={{
              left: active.left,
              top: active.top,
              width: active.width,
              height: active.height,
              borderWidth: details.padding.map((value) => `${value}px`).join(' '),
            }}
          >
            <span style={{ top: -details.padding[0], left: -details.padding[3] }}>{active.name}</span>
          </div>
        )}
      </div>
      {interactive && (
        <aside className="inspect-panel" aria-label="Layout inspector">
          {active ? (
            <>
              <p className="inspect-path">{details.path.slice(0, -1).join(' › ')}</p>
              <p className="inspect-name">{active.name}</p>
              <p>
                {Math.round(active.width)} by {Math.round(active.height)}
                {details.padding.some(Boolean) && `, padding ${details.padding.join(' ')}`}
              </p>
            </>
          ) : (
            <>
              <p className="inspect-name">Point at or tap anything</p>
              <p>This page is built in React. The labels show the Flutter widgets I’d use for the same layout.</p>
            </>
          )}
          <button type="button" onClick={onClose}>Close inspector</button>
        </aside>
      )}
    </>
  );
}
