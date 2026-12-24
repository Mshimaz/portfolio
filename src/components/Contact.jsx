import { PERSONAL_INFO } from '../data';

export default function Contact() {
  const { email, phone, linkedin, github } = PERSONAL_INFO;
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title" data-w="Container">
      <div className="shell section" data-w="Column">
        <h2 id="contact-title"><span data-w="Text">Have an app to build?</span></h2>
        <a className="contact-email" href={`mailto:${email}`} data-w="TextButton">{email}</a>
        <div className="contact-links" data-w="Wrap">
          <a href={`tel:${phone.replaceAll(' ', '')}`} data-w="TextButton">Call {phone}</a>
          <a href={linkedin} target="_blank" rel="noreferrer" data-w="TextButton">LinkedIn</a>
          <a href={github} target="_blank" rel="noreferrer" data-w="TextButton">GitHub</a>
        </div>
      </div>
    </section>
  );
}
