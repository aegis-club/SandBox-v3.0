import { SocialRow } from "./SocialIcon";
import { Title } from "./Reveal";

/* Registration is not open. The section says so plainly and points to the
   one place the opening is announced. */
export function Register() {
  return (
    <section className="band band--yellow grid-field" id="register" aria-labelledby="reg-title">
      <div className="wrap soon">
        <div className="soon__head">
          <Title id="reg-title" className="soon__title">
            Registrations open soon.
          </Title>
        </div>
        <div className="soon__text">
          <p className="soon__status">
            <i aria-hidden="true" />
            Not open yet
          </p>
          <p className="lead">The form and the 2027 dates arrive together. Until then, pick a problem statement and find your team of two to four.</p>
          <div className="soon__follow">
            <p>Follow Aegis to hear the moment it opens.</p>
            <SocialRow className="icons--ink" />
          </div>
        </div>
      </div>
    </section>
  );
}
