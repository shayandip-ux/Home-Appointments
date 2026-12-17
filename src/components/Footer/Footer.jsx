import logo from "../../assets/home-appointments-logo.png";
import phoneIcon from "../../assets/green-call.png";
import pin from "../../assets/pin.png";
import "./Footer.css";

const helpfulLinks = [
  ["Home Improvement Articles", "https://contractors.homeappointments.com/resources/"],
  ["Get a Project Quote", "#quiz-section"],
  ["About Us", "#about-us"],
  ["Contact Us", "https://homeappointments.com/contact-us/"],
  ["Partners", "https://contractors.homeappointments.com/"],
];

const cityGroups = [
  ["Atlanta, GA", "Charlotte, NC", "Chicago, IL", "Dallas, TX", "Denver, CO"],
  ["Houston, TX", "Los Angeles, CA", "Miami, FL", "Milwaukee, WI", "Minneapolis, MN"],
  ["New York, NY", "Philadelphia, PA", "Portland, OR", "Salt Lake City, UT", "San Antonio, TX"],
  ["San Diego, CA", "San Francisco, CA", "Seattle, WA", "Richmond, VA"],
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="site-footer-brand">
          <a href="#home"><img src={logo} alt="Home Appointments" loading="lazy" /></a>
          <p>Connecting homeowners with local contractors since 2009.</p>
        </div>

        <nav className="site-footer-links" aria-labelledby="footer-links-title">
          <h2 id="footer-links-title">Helpful links</h2>
          <ul role="list">
            {helpfulLinks.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}
          </ul>
        </nav>

        <section className="site-footer-contact" aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title">Contact</h2>
          <a className="site-footer-phone" href="tel:+17042534561">
            <img src={phoneIcon} alt="" width="32" height="32" />
            +1 (704) 253-4561
          </a>
          <address>
            <img src={pin} alt="" width="36" height="36" />
            <span>9820 Northcross Center Ct,<br />Huntersville, NC 28078</span>
          </address>
        </section>
      </div>

      <section className="site-footer-cities" aria-labelledby="footer-cities-title">
        <h2 id="footer-cities-title"><img src={pin} alt="" width="32" height="32" />Popular cities</h2>
        <div className="site-footer-city-groups">
          {cityGroups.map(group => (
            <ul key={group[0]} role="list">
              {group.map(city => <li key={city}>{city}</li>)}
            </ul>
          ))}
        </div>
      </section>

      <div className="site-footer-bottom">
        <p>© {new Date().getFullYear()} Home Appointments</p>
        <a href="https://homeappointments.com/privacy-policy/">Privacy Policy</a>
      </div>
    </footer>
  );
}

export default Footer;
