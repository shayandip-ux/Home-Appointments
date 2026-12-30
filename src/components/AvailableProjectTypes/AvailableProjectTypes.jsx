import { PiArrowRightBold } from "react-icons/pi";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import "./AvailableProjectTypes.css";

const projectTypes = [
  {
    id: 1,
    title: "ROOFING",
    icon: "src/assets/roof.png",
    image: "src/assets/rotate-image-1.png",
  },
  {
    id: 2,
    title: "WINDOWS",
    icon: "src/assets/window.png",
    image: "src/assets/windows.png",
  },
  {
    id: 3,
    title: "SIDING",
    icon: "src/assets/sidings.png",
    image: "src/assets/sidings-service.png",
  },
  {
    id: 4,
    title: "BATHROOM REMODEL",
    icon: "src/assets/bathtub.png",
    image: "src/assets/bathroom-renovation.png",
  },
  {
    id: 5,
    title: "SOLAR",
    icon: "src/assets/energy.png",
    image: "src/assets/rotate-image-7.png",
  },
];

const exclusiveBenefits = [
  {
    id: 1,
    icon: "src/assets/benifits-money.png",
    description: "You only pay for homeowner leads in your targeted areas.",
  },
  {
    id: 2,
    icon: "src/assets/benifits-map.png",
    description: "You only get exclusive leads (not shared with 4+ contractors).",
  },
  {
    id: 3,
    icon: "src/assets/benifits-hand-money.png",
    description: "You don’t pay for bad contact info, wrong trade, wrong location.",
  },
];

function AvailableProjectTypes() {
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

      const projectCards = gsap.utils.toArray(section.querySelectorAll(".project-type-card"));
      const exclusiveCards = gsap.utils.toArray(section.querySelectorAll(".exclusive-benefit-card"));

      entrance
        .fromTo(
          section.querySelector(".available-project-header"),
          { y: 32, opacity: 0, visibility: "hidden" },
          { y: 0, opacity: 1, visibility: "visible", duration: 0.85 },
        )
        .fromTo(
          projectCards,
          { y: 48, opacity: 0, visibility: "hidden" },
          { y: 0, opacity: 1, visibility: "visible", duration: 0.9, stagger: 0.14 },
          0.18,
        )
        .fromTo(
          section.querySelector(".exclusive-period-header"),
          { y: 32, opacity: 0, visibility: "hidden" },
          { y: 0, opacity: 1, visibility: "visible", duration: 0.75 },
          0.72,
        )
        .fromTo(
          exclusiveCards,
          { y: 36, opacity: 0, visibility: "hidden" },
          { y: 0, opacity: 1, visibility: "visible", duration: 0.85, stagger: 0.12 },
          0.86,
        )
        .fromTo(
          section.querySelector(".available-project-footer"),
          { y: 24, opacity: 0, visibility: "hidden" },
          { y: 0, opacity: 1, visibility: "visible", duration: 0.75 },
          1.12,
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
    <section ref={sectionRef} className="available-project-types" aria-labelledby="available-project-title">
      <div className="available-project-container">
        {/* AVAILABLE PROJECT TYPES */}

        <div className="available-project-header">
          <span className="available-project-line"></span>

          <h2 id="available-project-title">
            Available Project <span>Types</span>
          </h2>

          <p>Current project categories include roofing replacement, windows, siding replacement, bathroom remodel, gutters and solar. More project categories to come.</p>
        </div>

        {/* PROJECT CATEGORY CARDS */}

        <div className="project-types-grid">
          {projectTypes.map((project) => (
            <article className="project-type-card" key={project.id}>
              <div className="project-type-icon">
                <img src={project.icon} alt="" aria-hidden="true" loading="lazy" />
              </div>

              <h3>{project.title}</h3>

              <div className="project-type-image">
                <img src={project.image} alt={`${project.title} home improvement project`} loading="lazy" />
              </div>
            </article>
          ))}
        </div>

        {/* EXCLUSIVE PERIOD */}

        <div className="exclusive-period-section">
          <div className="exclusive-period-header">
            <span className="available-project-line"></span>

            <h2>
              Exclusive <span>Period</span>
            </h2>
          </div>

          {/* BENEFIT CARDS */}

          <div className="exclusive-benefits-grid">
            {exclusiveBenefits.map((benefit) => (
              <article className="exclusive-benefit-card" key={benefit.id}>
                <div className="exclusive-benefit-icon">
                  <img src={benefit.icon} alt="" aria-hidden="true" loading="lazy" />
                </div>

                <div className="exclusive-benefit-divider"></div>

                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* CONSULTATION BUTTON */}

        <div className="available-project-footer">
          <a href="#consultation" className="available-project-btn">
            <span>SCHEDULE A FREE CONSULTATION</span>

            <span className="available-project-btn-icon">
              <PiArrowRightBold aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default AvailableProjectTypes;
