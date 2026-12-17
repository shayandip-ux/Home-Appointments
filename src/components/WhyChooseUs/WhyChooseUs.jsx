import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { PiHouseFill } from "react-icons/pi";
import shield from "../../assets/security.png";
import document from "../../assets/google-docs.png";
import coins from "../../assets/coins.png";
import "./WhyChooseUs.css";

const benefits = [
  { icon: shield, text: "Getting a quote is easy and free" },
  { icon: document, text: "We have a thorough approval process for contractors to work with us" },
  { icon: coins, text: "Most contractors offer financing (for qualified homeowners)" },
];

function WhyChooseUs() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = section.querySelector(".why-choose-us-intro");
      const entrance = gsap.timeline({
        paused: true,
        defaults: { autoAlpha: 0, duration: 0.75, ease: "power3.out" },
      });

      entrance
        .from(intro.querySelector("h2"), { y: 20 })
        .from(intro.querySelector("svg"), { scaleX: 0, transformOrigin: "left center" }, 0.13)
        .from(intro.querySelector("p"), { y: 16 }, 0.23)
        .from(section.querySelector(".why-choose-us-feature"), { y: 24 }, 0.37)
        .from(section.querySelectorAll(".why-choose-us-benefits li"), { y: 18, stagger: 0.12 }, 0.55);

      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        entrance.play();
      }, { rootMargin: "0px 0px -10% 0px" });

      observer.observe(intro);
      return () => observer.disconnect();
    }, section);

    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} id="why-choose-us" className="why-choose-us" aria-labelledby="why-choose-us-title">
      <div className="why-choose-us-inner">
        <header className="why-choose-us-intro">
          <h2 id="why-choose-us-title">Why Choose <span>Us?</span></h2>
          <svg className="why-choose-us-underline" viewBox="0 0 182 12" aria-hidden="true">
            <path d="M1 10C39 2 145-2 181 4C132 3 49 7 1 10Z" />
          </svg>
          <p>
            Getting your project done right is important. You want to work with an expert contractor that will get the job done right. But, you also want to work with someone local who has integrity.
          </p>
        </header>

        <div className="why-choose-us-feature">
          <PiHouseFill aria-hidden="true" />
          <p>You'll be connected with ONE contractor from our network (we don't sell your info to multiple companies)</p>
        </div>

        <ul className="why-choose-us-benefits" role="list">
          {benefits.map(({ icon, text }) => (
            <li key={text}>
              <img src={icon} alt="" width="128" height="128" loading="lazy" />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default WhyChooseUs;
