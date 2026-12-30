import { useEffect, useState } from "react";
import { PiArrowRightBold } from "react-icons/pi";
import appointmentImageOne from "../../assets/appointmentworks-1.png";
import appointmentImageTwo from "../../assets/appointmentworks-2.png";
import appointmentImageThree from "../../assets/appointmentworks-3.png";
import "./AppointmentsWorks.css";

const workSteps = [
  {
    id: 1,
    description: "HomeAppointments™ uses digital ads to target homeowners looking a local contractor.",
    image: appointmentImageOne,
  },
  {
    id: 2,
    description: "Homeowners fill out a survey including details about their home project.",
    image: appointmentImageTwo,
  },
  {
    id: 3,
    description: "HomeAppointments™ delivers each lead to one contractor by email, text, and into your CRM.",
    image: appointmentImageThree,
  },
];

function AppointmentsWorks() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const cards = document.querySelectorAll(".appointments-work-step");

    let ticking = false;

    const updateActiveStep = () => {
      const activationPoint = window.innerHeight * 0.45;

      let closestIndex = 0;
      let closestDistance = Infinity;

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();

        const cardCenter = rect.top + rect.height / 2;

        const distance = Math.abs(cardCenter - activationPoint);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveStep((previous) => (previous === closestIndex ? previous : closestIndex));

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveStep);
        ticking = true;
      }
    };

    updateActiveStep();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleStepClick = (stepId) => {
    document.getElementById(`appointments-step-${stepId}`)?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section className="appointments-works">
      <div className="appointments-works-container">
        {/* HEADER */}

        <div className="appointments-works-header">
          <h2>
            How HomeAppointments<sup>™</sup> Works
          </h2>

          <p>We generate high-intent home improvement leads through digital marketing channels. These homeowners are searching for a local contractor, in real-time, to provide an estimate for their home improvement project.</p>
        </div>

        {/* MAIN SCROLL CONTENT */}

        <div className="appointments-works-content">
          {/* LEFT STICKY IMAGE */}

          <div className="appointments-works-left">
            <div className="appointments-works-sticky">
              <div className="appointments-works-image-wrapper">
                {workSteps.map((step, index) => (
                  <div key={step.id} className={`appointments-works-image-slide ${activeStep === index ? "active" : ""}`}>
                    <img src={step.image} alt={`HomeAppointments step ${step.id}`} />
                  </div>
                ))}
              </div>

              {/* IMAGE PROGRESS */}

              <div className="appointments-works-progress">
                {workSteps.map((step, index) => (
                  <button key={step.id} type="button" className={activeStep === index ? "active" : ""} onClick={() => handleStepClick(step.id)} aria-label={`Go to step ${step.id}`} aria-current={activeStep === index ? "step" : undefined} />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT STEP CARDS */}

          <div className="appointments-works-right">
            {workSteps.map((step, index) => (
              <article key={step.id} id={`appointments-step-${step.id}`} data-index={index} className={`appointments-work-step ${activeStep === index ? "active" : "inactive"}`}>
                <div className="appointments-step-number">STEP {step.id}</div>

                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* BOTTOM CONTENT */}

        <div className="appointments-works-footer">
          <a href="#consultation" className="appointments-works-cta">
            <span>SCHEDULE A FREE CONSULTATION</span>

            <PiArrowRightBold aria-hidden="true" />
          </a>

          <p>All leads are generated in your target area from proven funnels verified for consistency and quality.</p>
        </div>
      </div>
    </section>
  );
}

export default AppointmentsWorks;
