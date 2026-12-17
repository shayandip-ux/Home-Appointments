import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { PiArrowRightBold, PiHouseLine, PiImage } from "react-icons/pi";
import projectImage from "../../assets/how-it-works-1.png";
import contractorImage from "../../assets/how-it-works-2.png";
import quoteImage from "../../assets/how-it-works-3.png";
import "./HowItWorks.css";

const steps = [
  {
    title: "Tell us about your project",
    description: "Answer a few quick questions about your home and the work you need done.",
    image: projectImage,
  },
  {
    title: "Match with a local pro",
    description: "We connect you with one screened local contractor at a time.",
    image: contractorImage,
  },
  {
    title: "Get a free quote",
    description: "Your local pro will schedule a time to discuss your project and give you a free quote.",
    image: quoteImage,
  },
];

function HowItWorks() {
  const sectionRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = section.querySelector("h2");
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const entrance = gsap.timeline({
          paused: true,
          defaults: {
            autoAlpha: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        });
        entrance.from(heading, { x: -24 }).from(section.querySelectorAll(".how-it-works-steps li"), { y: 28, stagger: 0.14 }, 0.16).from(section.querySelector(".how-it-works-action"), { y: 20 }, 0.54);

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
      },
      section,
    );

    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} id="how-it-works" className="how-it-works" aria-labelledby="how-it-works-title">
      <header className="how-it-works-heading">
        <span className="how-it-works-heading-icon" aria-hidden="true">
          <PiHouseLine />
        </span>
        <h2 id="how-it-works-title">
          How it <span>works</span>
        </h2>
      </header>

      <ol className="how-it-works-steps" role="list">
        {steps.map(({ title, description, image }, index) => {
          const isActive = activeStep === index;
          return (
            <li key={title} className={isActive ? "is-active" : undefined}>
              <button
                type="button"
                aria-label={title}
                aria-expanded={isActive}
                aria-controls={`how-it-works-step-${index + 1}`}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActiveStep(index);
                }}
                onFocus={() => setActiveStep(index)}
                onClick={() => setActiveStep(index)}
              >
                <span className="how-it-works-media" aria-hidden="true">
                  {image ? <img src={image} alt="" loading="lazy" /> : <PiImage />}
                </span>
                <span id={`how-it-works-step-${index + 1}`} className="how-it-works-detail" aria-hidden={!isActive}>
                  <span className="how-it-works-number" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span className="how-it-works-copy">
                    <span className="how-it-works-step-title">{title}</span>
                    <span>{description}</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="how-it-works-action">
        <p>Ready to start your project?</p>
        <a href="#quiz-section">
          Get started
          <span>
            <PiArrowRightBold aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
}

export default HowItWorks;
