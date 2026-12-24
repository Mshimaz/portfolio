import { EDUCATION, LANGUAGES } from '../data';

export default function Education() {
  return (
    <section className="shell section background" id="education" aria-label="Languages and education" data-w="Row">
      <div data-w="Column">
        <h2><span data-w="Text">Languages</span></h2>
        <ul className="languages" data-w="Column">
          {LANGUAGES.map(({ name, native, lang, proficiency }) => (
            <li key={name} data-w="Row">
              <span className="native" lang={lang}>{native}</span>
              <span>{native === name ? proficiency : `${name}, ${proficiency.toLowerCase()}`}</span>
            </li>
          ))}
        </ul>
      </div>
      <div data-w="Column">
        <h2><span data-w="Text">Education</span></h2>
        <p className="degree" data-w="Text">{EDUCATION.degree}</p>
        <p data-w="Text">{EDUCATION.university}, {EDUCATION.location}. Graduated {EDUCATION.graduation}.</p>
      </div>
    </section>
  );
}
