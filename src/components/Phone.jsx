import { useEffect, useRef, useState } from 'react';
import { APPS, GOPARTY } from '../data';
import { loadScreen, SCREEN_HEIGHT, SCREEN_WIDTH } from '../phone/screens';

const apps = [...GOPARTY.apps, ...APPS];

export default function Phone() {
  const [{ app, screen }, setPosition] = useState({ app: 0, screen: 0 });
  const [ready, setReady] = useState(false);
  const stage = useRef(null);
  const flat = useRef(null);
  const scene = useRef(null);
  const previousApp = useRef(0);
  const current = apps[app].phoneScreens[screen];

  const openApp = (index) => setPosition({ app: index, screen: 0 });
  const nextScreen = () => setPosition((position) => ({
    app: position.app,
    screen: (position.screen + 1) % apps[position.app].phoneScreens.length,
  }));

  // Show the chosen screen on both the flat phone and the 3D one.
  useEffect(() => {
    let stale = false;
    const axis = previousApp.current === app ? 'x' : 'y';
    previousApp.current = app;
    loadScreen(current).then((canvas) => {
      if (stale) return;
      flat.current?.getContext('2d').drawImage(canvas, 0, 0);
      scene.current?.show(canvas, axis);
      apps[app].phoneScreens.forEach((other) => loadScreen(other).catch(() => {}));
    }).catch(() => {}); // Keep the last screen if an image can't load.
    return () => { stale = true; };
  }, [app, current]);

  // The flat phone is there from the start. The 3D one replaces it once it has loaded.
  useEffect(() => {
    let cancelled = false;
    const start = async () => {
      if (navigator.connection?.saveData) return;
      try {
        const [{ createPhoneScene }, firstScreen] = await Promise.all([
          import('../phone/scene'),
          loadScreen(apps[0].phoneScreens[0]),
        ]);
        if (cancelled) return;
        scene.current = createPhoneScene({
          container: stage.current,
          firstScreen,
          reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
          onTap: (front) => (front ? nextScreen() : scene.current?.flip()),
        });
        setReady(true);
        scene.current.enter();
      } catch {
        // No WebGL or no connection: the flat phone and its buttons still work.
      }
    };
    const timer = setTimeout(start, 1200);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  return (
    <div className="phone" data-w="Column">
      <div className="phone-stage" ref={stage} data-ready={ready} data-w="GestureDetector">
        <canvas
          ref={flat}
          className="phone-flat"
          width={SCREEN_WIDTH}
          height={SCREEN_HEIGHT}
          role="img"
          aria-label={`${apps[app].title} on a phone, showing the ${current.name.toLowerCase()} screen`}
        />
      </div>
      <div className="phone-controls" data-w="Row">
        <button type="button" onClick={nextScreen}>Next screen</button>
        <button type="button" disabled={!ready} onClick={() => scene.current?.flip()}>Flip phone</button>
      </div>
      <div className="dock" role="group" aria-label="Choose an app to show on the phone" data-w="Row">
        {apps.map(({ title, icon }, index) => (
          <button key={title} type="button" aria-pressed={index === app} aria-label={title} title={title} onClick={() => openApp(index)} data-w="IconButton">
            <img src={icon} alt="" width="64" height="64" />
          </button>
        ))}
      </div>
    </div>
  );
}
