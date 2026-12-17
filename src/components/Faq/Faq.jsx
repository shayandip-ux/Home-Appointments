import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { PiArrowRightBold, PiMinusBold, PiPlusBold } from "react-icons/pi";
import photo from "../../assets/faq.png";
import flooringPhoto from "../../assets/faq-1.png";
import messageIcon from "../../assets/messenger.png";
import "./Faq.css";

const questions = [
  {
    question: "Is it free to request a quote?",
    answer: "Yes. You can request a free quote from a local contractor through HomeAppointments.",
  },
  {
    question: "How do you match me with a contractor?",
    answer: "Tell us what service you need and where your project is located. We connect you with one screened local contractor at a time.",
  },
  {
    question: "How are contractors screened?",
    answer: "Contractors go through our approval process before joining the HomeAppointments network.",
  },
  {
    question: "What home services can I request?",
    answer: "You can request quotes for roofing, windows, baths, siding, kitchens, gutters, solar, and flooring.",
  },
];

function Faq() {
  const sectionRef = useRef(null);
  const [openQuestion, setOpenQuestion] = useState(0);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const entrance = gsap.timeline({
        paused: true,
        defaults: {
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "opacity,transform",
        },
      });

      entrance
        .from(section.querySelector(".faq-photo-main"), { y: 24 })
        .from(section.querySelector(".faq-photo-overlap"), { y: 20 }, 0.15)
        .from(section.querySelector(".faq-header"), { y: 18 }, 0.18)
        .from(section.querySelectorAll(".faq-item"), { y: 14, stagger: 0.1 }, 0.32)
        .from(section.querySelector(".faq-contact"), { y: 14 }, 0.7);

      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        entrance.play();
      }, { rootMargin: "0px 0px -10% 0px" });
      observer.observe(section);

      return () => observer.disconnect();
    }, section);

    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} id="faq" className="faq" aria-labelledby="faq-title">
      <div className="faq-layout">
        <div className="faq-photo">
          <img className="faq-photo-main" src={photo} alt="Two contractors fitting a window on a home" width="1122" height="1402" loading="lazy" />
          <img className="faq-photo-overlap" src={flooringPhoto} alt="Two contractors installing wood flooring" width="1122" height="1402" loading="lazy" />
        </div>

        <div className="faq-content">
          <header className="faq-header">
            <span className="faq-message"><img src={messageIcon} alt="" width="32" height="32" /></span>
            <h2 id="faq-title">
              Frequently asked{" "}
              <span>
                questions
                <svg viewBox="0 0 182 12" aria-hidden="true">
                  <path d="M1 10C39 2 145-2 181 4C132 3 49 7 1 10Z" />
                </svg>
              </span>
            </h2>
          </header>

          <div className="faq-questions">
            {questions.map(({ question, answer }, index) => {
              const isOpen = openQuestion === index;
              const answerId = `faq-answer-${index + 1}`;
              return (
                <div className="faq-item" data-open={isOpen} key={question}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenQuestion(current => current === index ? null : index)}
                    >
                      {question}
                      <span className="faq-toggle" aria-hidden="true">{isOpen ? <PiMinusBold /> : <PiPlusBold />}</span>
                    </button>
                  </h3>
                  <div className="faq-answer" id={answerId} aria-hidden={!isOpen}>
                    <div><p>{answer}</p></div>
                  </div>
                </div>
              );
            })}
          </div>

          <footer className="faq-contact">
            <p>Still have questions?</p>
            <a href="tel:+17042534561">Call Home Appointments <span><PiArrowRightBold aria-hidden="true" /></span></a>
          </footer>
        </div>
      </div>
    </section>
  );
}

export default Faq;
