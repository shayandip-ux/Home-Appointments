import { PiArrowRightBold } from "react-icons/pi";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import weGrowIconOne from "../../assets/we-grow-icon-1.png";
import weGrowIconTwo from "../../assets/we-grow-icon-2.png";
import weGrowIconThree from "../../assets/we-grow-icon-3.png";
import "./WeGrow.css";

const growthPoints = [
  {
    id: 1,
    title: "Customer Success",
    description: "Your customer success manager stays in touch with you to continuously align our solution with your business needs.",
    icon: weGrowIconOne,
  },
  {
    id: 2,
    title: "Growth Partner",
    description: "As your strategic growth partner, we continuously audit your results and make adjustments based on data.",
    icon: weGrowIconTwo,
  },
  {
    id: 3,
    title: "Pay For Performance",
    description: "No management fees. No spending money on Facebook or Google Ads. You only pay for high-intent leads.",
    icon: weGrowIconThree,
  },
];

function WeGrow() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const entrance = gsap.timeline({
        paused: true,
        defaults: {
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
        },
      });

      const cardDistance = Math.min(96, window.innerWidth * 0.12);
      const cards = gsap.utils.toArray(section.querySelectorAll(".we-grow-card"));

      entrance
        .fromTo(
          section.querySelector(".we-grow-header"),
          { y: -42, opacity: 0, visibility: "hidden" },
          { y: 0, opacity: 1, visibility: "visible", duration: 0.85 },
        )
        .fromTo(
          cards,
          { x: -cardDistance, opacity: 0, visibility: "hidden" },
          { x: 0, opacity: 1, visibility: "visible", duration: 1.05, stagger: 0.18 },
          0.18,
        )
        .fromTo(
          section.querySelector(".we-grow-footer"),
          { y: 24, opacity: 0, visibility: "hidden" },
          { y: 0, opacity: 1, visibility: "visible", duration: 0.75 },
          0.82,
        );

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
    <section ref={sectionRef} className="we-grow" aria-labelledby="we-grow-title">
      {/* BACKGROUND OVERLAY */}
      <div className="we-grow-overlay" aria-hidden="true"></div>

      <div className="we-grow-container">
        {/* SECTION HEADER */}

        <div className="we-grow-header">
          <span className="we-grow-line"></span>

          <h2 id="we-grow-title">
            We Grow When <span>You Grow</span>
          </h2>

          <p>We custom build each client's campaign to generate the highest quality leads, without duplicating your current lead sources. We keep our finger on the pulse of your campaign to make sure you're successful, hitting your key performance indicators.</p>
        </div>

        {/* THREE FEATURE CARDS */}

        <div className="we-grow-cards">
          {growthPoints.map((point) => (
            <article className="we-grow-card" key={point.id}>
              <img className="we-grow-icon-image" src={point.icon} alt="" aria-hidden="true" loading="lazy" />

              {/* CARD TITLE */}

              <h3>{point.title}</h3>

              {/* CARD DESCRIPTION */}

              <p>{point.description}</p>
            </article>
          ))}
        </div>

        {/* CONSULTATION BUTTON */}

        <div className="we-grow-footer">
          <a href="#consultation" className="we-grow-btn">
            <span>SCHEDULE A FREE CONSULTATION</span>

            <span className="we-grow-btn-icon">
              <PiArrowRightBold aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default WeGrow;
