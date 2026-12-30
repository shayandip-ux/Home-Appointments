import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { PiArrowRightBold, PiMinusBold, PiPlusBold } from "react-icons/pi";
import messageIcon from "../../assets/messenger.png";
import "./ContractorFaq.css";

const questions = [
  {
    question: "What results can I expect?",
    answer: "Well established contractors with strong sales skills see an average customer acquisition cost in the range of 5% - 15%.",
  },
  {
    question: "Are leads shared or resold with other contractors?",
    answer: "While we cannot prevent a homeowner from getting multiple quotes on their own, your leads are exclusive to you. We never resell a lead.",
  },
  {
    question: "How are these leads generated?",
    answer: "The original source of our leads are high intent searches made by homeowners, looking for your service. We use a variety of digital advertising channels to reach homeowners, such as organic traffic, Google Ads, Bing ads, Facebook, Instagram, YouTube, and many more.",
  },
  {
    question: "How many leads can I expect?",
    answer: "The average contractor receives between 5-50 leads per day. This can vary depending on location, season and trade.",
  },
];

function ContractorFaq() {
  const [openQuestion, setOpenQuestion] = useState(0);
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

      const faqItems = gsap.utils.toArray(section.querySelectorAll(".contractor-faq-item"));

      entrance
        .fromTo(
          section.querySelector(".contractor-faq-header"),
          { y: 32, opacity: 0, visibility: "hidden" },
          { y: 0, opacity: 1, visibility: "visible", duration: 0.85 },
        )
        .fromTo(
          faqItems,
          { y: 36, opacity: 0, visibility: "hidden" },
          { y: 0, opacity: 1, visibility: "visible", duration: 0.85, stagger: 0.14 },
          0.18,
        )
        .fromTo(
          section.querySelector(".contractor-faq-contact"),
          { y: 28, opacity: 0, visibility: "hidden" },
          { y: 0, opacity: 1, visibility: "visible", duration: 0.85 },
          0.78,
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

  const toggleQuestion = (index) => {
    setOpenQuestion((current) => (current === index ? null : index));
  };

  return (
    <section ref={sectionRef} className="contractor-faq" aria-labelledby="contractor-faq-title">
      <div className="contractor-faq-container">
        <div className="contractor-faq-layout">
          <div className="contractor-faq-content">
            <header className="contractor-faq-header">
              <span className="contractor-faq-message">
                <img src={messageIcon} alt="" width="32" height="32" />
              </span>
              <h2 id="contractor-faq-title">
                Frequently asked{" "}
                <span>
                  questions
                  <svg viewBox="0 0 182 12" aria-hidden="true">
                    <path d="M1 10C39 2 145-2 181 4C132 3 49 7 1 10Z" />
                  </svg>
                </span>
              </h2>
            </header>

            <div className="contractor-faq-list">
              {questions.map((item, index) => {
                const isOpen = openQuestion === index;
                const answerId = `contractor-faq-answer-${index}`;

                return (
                  <article className={`contractor-faq-item ${isOpen ? "is-open" : ""}`} key={item.question}>
                    <h3>
                      <button type="button" className="contractor-faq-question" onClick={() => toggleQuestion(index)} aria-expanded={isOpen} aria-controls={answerId}>
                        {item.question}
                        <span className="contractor-faq-icon" aria-hidden="true">
                          {isOpen ? <PiMinusBold /> : <PiPlusBold />}
                        </span>
                      </button>
                    </h3>
                    <div id={answerId} className="contractor-faq-answer" aria-hidden={!isOpen} inert={!isOpen}>
                      <div className="contractor-faq-answer-inner">
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <footer className="contractor-faq-contact">
              <h3>Schedule a call today to see how our lead generation campaigns can grow your sales within your desired marketing cost</h3>
              <a href="#consultation" className="contractor-faq-button">
                <span>SCHEDULE A FREE CONSULTATION</span>
                <span className="contractor-faq-contact-arrow" aria-hidden="true">
                  <PiArrowRightBold />
                </span>
              </a>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContractorFaq;
