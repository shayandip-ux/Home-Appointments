import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { PiArrowRightBold, PiCheckCircleFill, PiMapPinBold, PiXBold } from "react-icons/pi";
import customers from "../../assets/users.avif";
import roofIcon from "../../assets/roof.png";
import windowIcon from "../../assets/window.png";
import bathtubIcon from "../../assets/bathtub.png";
import claddingIcon from "../../assets/cladding.png";
import kitchenIcon from "../../assets/kitchen.png";
import gutterIcon from "../../assets/gutter.png";
import energyIcon from "../../assets/energy.png";
import groundIcon from "../../assets/ground.png";
import googleIcon from "../../assets/search.png";
import stars from "../../assets/star.png";
import "./Banner.css";

const services = [
  ["Roofing", roofIcon, "Note the roof’s age, any leaks and whether you need a repair or a replacement."],
  ["Windows", windowIcon, "Count the windows and note which frames, panes or seals need work."],
  ["Bath", bathtubIcon, "List the fixtures you want to replace and any changes to the layout."],
  ["Siding", claddingIcon, "Describe the current material and which sides of the house need work."],
  ["Kitchen", kitchenIcon, "List the cabinets, counters and appliances you want to keep or replace."],
  ["Gutters", gutterIcon, "Note where water overflows and how many downspouts need work."],
  ["Solar", energyIcon, "Gather recent electricity bills and note the age of your roof."],
  ["Flooring", groundIcon, "Measure each room and note the current flooring and preferred material."],
].map(([name, image, tip]) => ({ name, image, tip }));

function Banner({ onEntranceComplete }) {
  const intro = useRef(null);
  const picker = useRef(null);
  const [selected, setSelected] = useState(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const items = intro.current.querySelectorAll(".banner-kicker, h1, p, li, .banner-rating, .banner-actions button");
      gsap.set(items, { x: -Math.min(72, window.innerWidth * 0.1), autoAlpha: 0 });
      const entrance = gsap.to(items, {
        paused: true,
        x: 0,
        autoAlpha: 1,
        duration: 0.85,
        stagger: 0.28,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
        onComplete: () => onEntranceComplete?.(true),
      });

      const play = () => entrance.play();
      if (document.readyState === "complete") play();
      else window.addEventListener("load", play, { once: true });
      return () => window.removeEventListener("load", play);
    });
    return () => media.revert();
  }, [onEntranceComplete]);

  return (
    <section id="home" className="banner" aria-labelledby="banner-title" tabIndex={-1}>
      <div ref={intro} className="banner-intro">
        <div className="banner-kicker">
          <PiMapPinBold aria-hidden="true" /> Local home services
        </div>
        <h1 id="banner-title">
          Find the right pro
          <br />
          for{" "}
          <span>
            your home.
            <svg viewBox="0 0 320 20" aria-hidden="true">
              <path d="M3 16 Q126 -4 316 10 Q180 5 40 19" />
            </svg>
          </span>
        </h1>
        <p>Fix a leak, replace your windows or plan a remodel. Choose a service to see what you'll need for a quote.</p>
        <ul>
          {["Screened local pros", "Free quotes", "	One-to-one matching"].map((point) => (
            <li key={point}>
              <PiCheckCircleFill aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
        <div className="banner-actions">
          <div className="banner-rating">
            <img className="rating-logo" src={googleIcon} alt="Google" />
            <div>
              <div className="rating-score">
                <strong>5.0</strong>
                <img src={stars} alt="out of 5 stars" />
              </div>
              <span>3,726 Google Reviews</span>
            </div>
          </div>
          <button onClick={() => picker.current.showModal()} aria-haspopup="dialog">
            Get My Free Quote <PiArrowRightBold aria-hidden="true" />
          </button>
        </div>
      </div>
      <dialog ref={picker} className="banner-gallery" aria-label="Explore services">
        <form method="dialog">
          What needs work?
          <button aria-label="Close services">
            <PiXBold />
          </button>
        </form>
        <div className="service-grid">
          {services.map((service) => (
            <button key={service.name} aria-pressed={selected === service} onClick={() => setSelected(service)}>
              <img src={service.image} alt="" />
              {service.name}
            </button>
          ))}
        </div>
        <p className="service-tip" aria-live="polite">
          {selected ? (
            <>
              <strong>Before your {selected.name.toLowerCase()} quote</strong> {selected.tip}
            </>
          ) : (
            "Choose a service to see what to prepare for a quote."
          )}
        </p>
      </dialog>
      <div className="banner-frame">
        <div className="banner-panel">
          <strong>50K+</strong>
          <p>
            Homeowners connected
            <br />
            with local pros
          </p>
          <img src={customers} width="260" height="80" alt="" />
          <button type="button" onClick={() => picker.current.showModal()} aria-haspopup="dialog">
            Contact Now
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M2 12h19m-6-6 6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Banner;
