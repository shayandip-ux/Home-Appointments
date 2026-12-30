import { useEffect, useRef, useState } from "react";
import { PiPlusBold, PiXBold, PiArrowLeftBold, PiArrowRightBold } from "react-icons/pi";
import testimonialOne from "../../assets/testimonial-1.png";
import testimonialTwo from "../../assets/testimonial-2.png";
import testimonialThree from "../../assets/testimonial-3.png";
import testimonialFour from "../../assets/testimonial-4.png";

import "./ContractorTestimonial.css";

const testimonials = [
  {
    id: 1,
    name: "Jeff B.",
    location: "Boston, MA",
    image: testimonialOne,
    quote: "Closed $181K roofing and siding replacement job on 4th appointment.",
  },
  {
    id: 2,
    name: "Adam L.",
    location: "Connecticut",
    image: testimonialTwo,
    quote: "Closed 2 large roof replacement jobs on 4 appointments.",
  },
  {
    id: 3,
    name: "John D.",
    location: "Maryland",
    image: testimonialThree,
    quote: "Closed 11 jobs for over $205K in the first 8 weeks of working with HomeAppointments.",
  },
  {
    id: 4,
    name: "Albert V.",
    location: "San Antonio, TX",
    image: testimonialFour,
    quote: "Closed 3 roof replacement jobs on 4 appointments. 1 job led to 6 additional contracts on the same street in one month.",
  },
];

function ContractorTestimonial() {
  const sliderRef = useRef(null);
  const [expandedCard, setExpandedCard] = useState(null);
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const interval = window.setInterval(() => {
      const card = slider.querySelector(".contractor-testimonial-card");
      if (!card) return;

      const gap = 18;
      const maxScroll = slider.scrollWidth - slider.clientWidth;

      if (slider.scrollLeft >= maxScroll - 5) {
        slider.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }

      slider.scrollBy({
        left: card.offsetWidth + gap,
        behavior: "smooth",
      });
    }, 2800);

    return () => window.clearInterval(interval);
  }, []);

  const handleScroll = (direction) => {
    if (!sliderRef.current) return;

    const card = sliderRef.current.querySelector(".contractor-testimonial-card");

    if (!card) return;

    const gap = 18;

    sliderRef.current.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: "smooth",
    });
  };

  const toggleTestimonial = (index) => {
    setExpandedCard((current) => (current === index ? null : index));
  };

  return (
    <section className="contractor-testimonial" aria-labelledby="contractor-testimonial-title">
      <div className="contractor-testimonial-container">
        {/* SECTION HEADING */}

        <header className="contractor-testimonial-header">
          <h2 id="contractor-testimonial-title">WHAT OUR SATISFIED CLIENTS SAYS ABOUT US</h2>

          <p>We have formed strategic partnerships with dozens of contractor businesses all over the U.S. Take a look at some of our testimonials.</p>
        </header>

        {/* TESTIMONIAL SLIDER */}

        <div className="contractor-testimonial-slider" ref={sliderRef}>
          {duplicatedTestimonials.map((item, index) => (
            <article className={`contractor-testimonial-card ${expandedCard === index ? "is-expanded" : ""}`} key={`${item.id}-${index}`}>
              {/* CONTRACTOR IMAGE */}

              <div className="contractor-testimonial-image">
                <img src={item.image} alt={item.name} loading="lazy" />
              </div>

              {/* CONTRACTOR INFORMATION */}

              <div className="contractor-testimonial-info">
                <h3>{item.name}</h3>
                <span>{item.location}</span>
              </div>

              {/* PLUS / CLOSE BUTTON */}

              <button type="button" className="contractor-testimonial-plus" aria-label={expandedCard === index ? "Close testimonial" : `Read ${item.name}'s testimonial`} aria-expanded={expandedCard === index} aria-controls={`testimonial-details-${index}`} onClick={() => toggleTestimonial(index)}>
                <span className="testimonial-icon-plus">
                  <PiPlusBold />
                </span>

                <span className="testimonial-icon-close">
                  <PiXBold />
                </span>
              </button>

              {/* SMOOTH TESTIMONIAL EXPANSION */}

              <div id={`testimonial-details-${index}`} className={`contractor-testimonial-details ${expandedCard === index ? "is-expanded" : ""}`} aria-hidden={expandedCard !== index} inert={expandedCard !== index}>
                <div className="contractor-testimonial-details-inner">
                  <p>{item.quote}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* BOTTOM NAVIGATION */}

        <div className="contractor-testimonial-navigation">
          <div className="contractor-testimonial-divider"></div>

          <div className="contractor-testimonial-arrows">
            <button type="button" onClick={() => handleScroll(-1)} aria-label="Previous testimonial">
              <PiArrowLeftBold />
            </button>

            <button type="button" onClick={() => handleScroll(1)} aria-label="Next testimonial">
              <PiArrowRightBold />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContractorTestimonial;
