import { ContactForm } from "./ContactForm";
import { ArrowIcon } from "./ArrowIcon";
export function Contact() {
  return (
    <section id="contact" className="folio">
      <h2>Get in touch</h2>
      <article>
        <div>
          <a href="mailto:h.tunay.celik@gmail.com">
            h.tunay.celik@gmail.com <ArrowIcon />
          </a>
          <div className="paths">
            <a href="/resume">CV</a>
            <a href="https://github.com/Tunaycel">GitHub</a>
            <a href="https://www.linkedin.com/in/huseyin-tunay-celik/">LinkedIn</a>
          </div>
        </div>
        {process.env.RESEND_API_KEY && process.env.CONTACT_FROM ? (
          <ContactForm />
        ) : (
          <p>
            Wrocław, Poland
            <br />
            Turkish · English · Polish
          </p>
        )}
      </article>
    </section>
  );
}
