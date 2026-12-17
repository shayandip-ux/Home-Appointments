import { PiArrowRightBold } from "react-icons/pi";
import contractorPhoto from "../../assets/contractor.png";
import "./Contractor.css";

function Contractor() {
  return (
    <section id="professionals" className="contractor" aria-labelledby="contractor-title">
      <div className="contractor-visual">
        <img src={contractorPhoto} alt="Contractor holding a clipboard" width="1024" height="1536" loading="lazy" />
      </div>

      <div className="contractor-content">
        <h2 id="contractor-title">Are you a home improvement or <span>service pro?</span></h2>
        <p>Join our network of local home service professionals.</p>
        <a href="tel:+17042534561" className="contractor-cta">
          I’m a contractor<span><PiArrowRightBold aria-hidden="true" /></span>
        </a>
      </div>
    </section>
  );
}

export default Contractor;
