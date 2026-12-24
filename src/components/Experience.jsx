import { EXPERIENCE } from '../data';

export default function Experience() {
  return (
    <section className="sheet" id="experience" aria-labelledby="experience-title" data-w="Container">
      <div className="shell section" data-w="Column">
        <h2 id="experience-title"><span data-w="Text">Experience</span></h2>
        <div data-w="ListView">
          {EXPERIENCE.map(({ company, role, duration, location, description }, index) => (
            <details key={company} className="job" open={index === 0} data-w="ExpansionTile">
              <summary data-w="Row">
                <span className="job-company">{company}</span>
                <span className="job-role">{role}</span>
                <span className="job-date">{duration}</span>
                <span className="job-toggle" aria-hidden="true" />
              </summary>
              <div className="job-body" data-w="Padding">
                <p>{location}</p>
                <ul>
                  {description.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
