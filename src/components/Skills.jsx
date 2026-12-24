import { SKILLS } from '../data';

export default function Skills() {
  return (
    <section className="sheet" id="skills" aria-labelledby="skills-title" data-w="Container">
      <div className="shell section" data-w="Column">
        <h2 id="skills-title"><span data-w="Text">Skills</span></h2>
        <dl className="skills" data-w="Wrap">
          {SKILLS.map(({ category, skills }) => (
            <div key={category} data-w="Column">
              <dt data-w="Text">{category}</dt>
              <dd data-w="Text">{skills.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
