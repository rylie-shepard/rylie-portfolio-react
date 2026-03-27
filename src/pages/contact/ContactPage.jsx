import ContactForm from "./ContactForm";
import { Link } from "react-router-dom";

export default function ContactPage() {
  return (
    <>
      <h1>Contact</h1>
      <Link to="/"><button className="btn btn-login">Return to Home</button></Link>

      <div className="bg-dark row-item">
        <p>
          If you would like to get in contact with me, you can leave your
          relevant details below and I will try to reach you in a timely
          manner, via email, with a response.
        </p>
      </div>

      <section>
        <ContactForm />
      </section>

      <ul>
        <li>Location: Murfreesboro, USA</li>
        <li>Mobile: 360 910 8852</li>
        <li>Email: legacyrylie@gmail.com</li>
        <li>GitHub: rylie-shepard</li>

        <li id="social-media">
          Social Sites:
          <ol>
            <li>LinkedIn: rylie-shepard-698a2438b</li>
            <li>Facebook: Not Applicable</li>
            <li>Instagram: Not Applicable</li>
            <li>Twitter: Not Applicable</li>
          </ol>
        </li>
      </ul>
    </>
  );
}
