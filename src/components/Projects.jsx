import { APPS, EXPERIMENTS, GOPARTY } from '../data';

function StoreLinks({ title, links }) {
  return (
    <div className="actions" data-w="Row">
      {links.appstore && <a className="button" href={links.appstore} target="_blank" rel="noreferrer" aria-label={`${title} on the App Store`} data-w="FilledButton">App Store</a>}
      {links.playstore && <a className="button" href={links.playstore} target="_blank" rel="noreferrer" aria-label={`${title} on Google Play`} data-w="FilledButton">Google Play</a>}
    </div>
  );
}

function Screens({ screens, height = 1300 }) {
  return (
    <div className="screens" data-w="Row">
      {screens.map(({ src, alt }) => (
        <img key={src} src={src} alt={alt} loading="lazy" width="600" height={height} data-w="Image" />
      ))}
    </div>
  );
}

function AppTitle({ icon, title }) {
  return (
    <div className="app-title" data-w="Row">
      <img src={icon} alt="" width="64" height="64" loading="lazy" data-w="Image" />
      <h3 data-w="Text">{title}</h3>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="apps" id="projects" aria-labelledby="projects-title" data-w="Column">
      <h2 className="shell" id="projects-title"><span data-w="Text">Apps you can download</span></h2>

      <article className="band band-goparty" aria-labelledby="goparty-title" data-w="Container">
        <div className="shell" data-w="Column">
          <header className="band-intro">
            <h3 id="goparty-title" data-w="Text">{GOPARTY.title}</h3>
            <p data-w="Text">{GOPARTY.description}</p>
          </header>
          <div className="pair" data-w="Row">
            {GOPARTY.apps.map((app) => (
              <div key={app.title} className="pair-app" data-w="Column">
                <Screens screens={app.screens} />
                <AppTitle {...app} />
                <p data-w="Text">{app.description}</p>
                <StoreLinks {...app} />
              </div>
            ))}
          </div>
          <div className="behind" data-w="Column">
            <h4 data-w="Text">What I built behind them</h4>
            <dl data-w="Wrap">
              {GOPARTY.behind.map(({ name, detail }) => (
                <div key={name} data-w="Column"><dt>{name}</dt><dd>{detail}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </article>

      {APPS.map((app) => (
        <article key={app.title} className={`band band-${app.theme}`} data-w="Container">
          <div className="shell band-split" data-w="Row">
            <div className="band-copy" data-w="Column">
              <AppTitle {...app} />
              <p data-w="Text">{app.description}</p>
              <p className="tech" data-w="Text">Built with {app.technologies.join(', ')}</p>
              <StoreLinks {...app} />
            </div>
            <Screens screens={app.screens} height={app.screenHeight} />
          </div>
        </article>
      ))}

      <div className="shell experiments" data-w="Row">
        <h3 data-w="Text">Earlier experiments</h3>
        {EXPERIMENTS.map(({ title, description, technologies }) => (
          <div key={title} data-w="Column">
            <h4 data-w="Text">{title}</h4>
            <p data-w="Text">{description}</p>
            <p className="tech" data-w="Text">Built with {technologies}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
