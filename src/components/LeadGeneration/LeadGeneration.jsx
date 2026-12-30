import faqPhoto from "../../assets/siding.png";
import faqOverlapPhoto from "../../assets/faq-1.png";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import bathPlanet from "../../assets/01_BathPlanet.png";
import homeRenew360 from "../../assets/02_HomeRenew360.png";
import longRoofing from "../../assets/03_Long_Roofing.png";
import hph from "../../assets/04_HPH.png";
import solidState from "../../assets/05_Solid_State_Construction.png";
import monumental from "../../assets/06_Monumental.png";
import bordner from "../../assets/07_Bordner.png";
import cMichael from "../../assets/08_C_Michael_Exteriors.png";
import miller from "../../assets/09_Miller_Home_Renovations.png";
import secondUsers from "../../assets/second-users.webp";
import "./LeadGeneration.css";

const partnerLogos = [
  { id: 1, name: "Bath Planet", image: bathPlanet },
  { id: 2, name: "Home Renew 360", image: homeRenew360 },
  { id: 3, name: "Long Roofing", image: longRoofing },
  { id: 4, name: "HPH", image: hph },
  { id: 5, name: "Solid State Construction", image: solidState },
  { id: 6, name: "Monumental Roofing", image: monumental },
  { id: 7, name: "Bordner Home Improvement", image: bordner },
  { id: 8, name: "C. Michael Exteriors", image: cMichael },
  { id: 9, name: "Miller Home Renovations", image: miller },
];

function LeadGeneration() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const entrance = gsap.timeline({
        paused: true,
        defaults: {
          autoAlpha: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
        },
      });

      const distance = Math.min(72, window.innerWidth * 0.1);
      entrance
        .from(section.querySelector(".ha-about-stats"), { x: -distance })
        .from(section.querySelector(".ha-about-intro"), { x: distance }, 0.12)
        .from(section.querySelector(".ha-partner-grid"), { y: 42, duration: 0.95 }, 0.42)
        .from(section.querySelector(".ha-about-image"), { y: 42, duration: 0.95 }, 0.42);

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          entrance.play();
        },
        { rootMargin: "0px 0px -10% 0px" },
      );

      observer.observe(section);
      return () => observer.disconnect();
    }, section);

    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} className="ha-about-section">
      <div className="ha-about-container">
        {/* =================================
            TOP CONTENT
        ================================= */}

        <div className="ha-about-top">
          {/* LEFT STATISTICS */}

          <div className="ha-about-stats">
            <div className="ha-years-box">
              <h2>
                20<span>+</span>
              </h2>

              <p>YEARS OF EXPERIENCE</p>
            </div>

            <div className="ha-stats-divider"></div>

            <div className="ha-clients-box">
              <div className="ha-client-avatars">
                <img src={secondUsers} alt="Home improvement customers" />
              </div>

              <div className="ha-client-info">
                <strong>50K+</strong>

                <span>CONTRACTOR PARTNERS</span>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}

          <div className="ha-about-intro">
            <h2>
              THE LEAD GENERATION AGENCY CHOSEN BY OVER
              <span> 100+ LOCAL CONTRACTOR BUSINESSES</span>
              ACROSS THE UNITED STATES.
            </h2>

            <p>We've worked with hundreds of contractors for over 20 years. Our contractor partners get tailored campaigns to drive premium opportunities for home improvement projects.</p>

            <a href="#consultation" className="ha-about-btn">
              <span className="ha-about-btn-arrow">→</span>
              SCHEDULE A FREE CONSULTATION
            </a>
          </div>
        </div>

        {/* =================================
            BOTTOM CONTENT
        ================================= */}

        <div className="ha-about-bottom">
          {/* PARTNER LOGOS */}

          <div className="ha-services-grid ha-partner-grid">
            {partnerLogos.map((partner) => (
              <div className="ha-service-card ha-partner-card" key={partner.id}>
                <img src={partner.image} alt={partner.name} loading="lazy" />
              </div>
            ))}
          </div>

          {/* RIGHT FAQ PHOTO STYLE */}

          <figure className="ha-about-image">
            <img className="ha-about-photo-main" src={faqPhoto} alt="Two contractors fitting a window on a home" loading="lazy" />
            <img className="ha-about-photo-overlap" src={faqOverlapPhoto} alt="Two contractors installing flooring" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}

export default LeadGeneration;
