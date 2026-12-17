import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PiHouseLineBold } from "react-icons/pi";
import callIcon from "../../assets/call.png";
import "./QuizSection.css";

gsap.registerPlugin(ScrollTrigger);

function QuizSection({ aboutAnimationComplete = true }) {
  const sectionRef = useRef(null);
  const [loadQuiz, setLoadQuiz] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setLoadQuiz(true);
    }, { rootMargin: "600px 0px" });

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    const section = sectionRef.current;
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
      entrance
        .from(section.querySelector(".quiz-label"), { y: 18 })
        .from(section.querySelector(".quiz-intro h2"), { y: 28 }, 0.12)
        .from(section.querySelector(".quiz-container"), { y: 32, scale: 0.98 }, 0.28)
        .from(section.querySelectorAll(".quiz-steps li"), { x: -20, stagger: 0.14 }, 0.4)
        .from(section.querySelector(".quiz-call"), { y: 16 }, 0.72);

      let hasEntered = false;
      const playEntrance = () => {
        if (!hasEntered || !aboutAnimationComplete) return;
        observer.disconnect();
        entrance.play();
      };
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        hasEntered = true;
        playEntrance();
      }, { rootMargin: "0px 0px -10% 0px" });
      observer.observe(section);

      gsap.fromTo(section.querySelector(".quiz-background"), { yPercent: -12 }, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      return () => observer.disconnect();
    });
    return () => media.revert();
  }, [aboutAnimationComplete]);

  return (
    <section ref={sectionRef} id="quiz-section" className="quiz-section" aria-labelledby="quiz-title">
      <div className="quiz-background" aria-hidden="true" />
      <header className="quiz-intro">
        <p className="quiz-label"><PiHouseLineBold aria-hidden="true" /> Free project quote</p>
        <h2 id="quiz-title">What does your <span>home need?</span></h2>
        <ol className="quiz-steps">
          <li>Choose the service you need.</li>
          <li>Tell us about your project and location.</li>
          <li>Get a free quote from a screened local pro.</li>
        </ol>
        <a className="quiz-call" href="tel:+17042534561">
          <span className="quiz-call-icon"><img src={callIcon} alt="" /></span>
          <span>Prefer to talk?<strong>+1 (704) 253-4561</strong></span>
        </a>
      </header>
      <div
        className="quiz-container"
        data-quiz="AIzGMssvSWD81VdiBQEiX1QSE26d8BAl3jmLaPmm"
        data-version="s"
        data-offset="0"
        data-autoscroll="no"
      />
      {loadQuiz && <script async src="https://quiz.homeappointments.com/s/js_embed" />}
    </section>
  );
}

export default QuizSection;
