import "./ExpectedResults.css";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { PiArrowRightBold } from "react-icons/pi";
import productManagement from "../../assets/product-management.png";
import guarantee from "../../assets/guarantee.png";
import growth from "../../assets/growth.png";
import expectedResultRight from "../../assets/expected-result-right.png";

const results = [
  {
    id: 1,
    title: "QUANTITY",
    description: "The average contractor receives average of 5-50 high-quality leads per day.",
    icon: productManagement,
  },
  {
    id: 2,
    title: "QUALITY",
    description: "Our contractors book 15-35% of valid leads into appointments.",
    icon: guarantee,
  },
  {
    id: 3,
    title: "SALES",
    description: "HomeAppointments™ Clients typically close 20%-50% of appointments set on our leads.",
    icon: growth,
  },
];

function ExpectedResults() {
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

      const distance = Math.min(42, window.innerWidth * 0.04);

      entrance
        .from(section.querySelector(".expected-results-heading"), { y: distance })
        .from(section.querySelector(".expected-results-description"), { y: distance }, 0.18)
        .from(section.querySelectorAll(".expected-result-item"), { y: distance, stagger: 0.16 }, 0.34)
        .from(section.querySelector(".expected-results-btn"), { y: distance }, 0.82)
        .from(section.querySelector(".expected-results-image"), { x: Math.min(72, window.innerWidth * 0.1), duration: 0.95 }, 0.28);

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
    <section ref={sectionRef} className="expected-results-section">
      <div className="expected-results-container">
        {/* LEFT CONTENT */}

        <div className="expected-results-content">
          <div className="expected-results-heading">
            <span className="expected-results-line"></span>

            <h2>
              Expected <span>Results</span>
            </h2>
          </div>

          <p className="expected-results-description">Volume varies by trade, service area and season. But based on our experience, we can share typical results to help you know what to expect.</p>

          {/* RESULT POINTS */}

          <div className="expected-results-list">
            {results.map((result) => (
              <div className="expected-result-item" key={result.id}>
                {/* ICON */}

                <div className="expected-result-icon">
                  <img src={result.icon} alt={result.title} loading="lazy" />
                </div>

                {/* TEXT */}

                <div className="expected-result-info">
                  <h3>{result.title}</h3>

                  <p>{result.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA BUTTON */}

          <a href="#consultation" className="expected-results-btn">
            <span>SCHEDULE A FREE CONSULTATION</span>
            <PiArrowRightBold aria-hidden="true" />
          </a>
        </div>

        {/* RIGHT IMAGE */}

        <div className="expected-results-image">
          <img src={expectedResultRight} alt="Contractor reviewing a project with a homeowner" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export default ExpectedResults;
