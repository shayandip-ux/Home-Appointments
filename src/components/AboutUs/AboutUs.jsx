import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { PiArrowRightBold, PiPlusBold, PiXBold } from "react-icons/pi";
import bath from "../../assets/bathroom-renovation.png";
import kitchen from "../../assets/kitchen-service.png";
import "./AboutUs.css";

function CompanyHeading() {
  return (
    <h2 id="about-title" className="company-title">
      <span className="sr-only">About our company</span>
      <svg viewBox="0 0 300 90" aria-hidden="true" fill="currentColor" fillRule="evenodd">
        <defs>
          <path id="company-o" d="M0 8Q0 0 9 0H24Q33 0 33 8V37Q33 45 24 45H9Q0 45 0 37ZM12 10V35Q12 37 14 37H19Q21 37 21 35V10Q21 8 19 8H14Q12 8 12 10Z" />
          <path id="company-u" d="M0 0H12V35Q12 37 14 37H19Q21 37 21 35V0H33V37Q33 45 24 45H9Q0 45 0 37Z" />
        </defs>
        <path d="M0 45 11 0H27L38 45H26L24 38H14L12 45ZM16 30H22L19 13Z" />
        <path d="M41 0H63Q72 0 72 8V15Q72 21 67 22Q73 23 73 29V37Q73 45 64 45H41ZM53 8V18H58Q60 18 60 16V10Q60 8 58 8ZM53 26V37H59Q61 37 61 35V28Q61 26 59 26Z" />
        <use href="#company-o" x="77" />
        <use href="#company-u" x="114" />
        <path d="M151 0H178V9H170V45H159V9H151Z" />
        <use href="#company-o" x="194" />
        <use href="#company-u" x="231" />
        <path d="M268 0H290Q299 0 299 8V21Q299 27 293 29L300 45H287L281 30H280V45H268ZM280 8V21H285Q287 21 287 19V10Q287 8 285 8Z" />
        <text x="151" y="88" fontSize="41" fontWeight="900" textLength="149" lengthAdjust="spacingAndGlyphs">
          COMPANY
        </text>
      </svg>
    </h2>
  );
}

function ProjectPhoto({ name, src, alt, children }) {
  const dialog = useRef(null);
  return (
    <div className="company-project">
      <button type="button" aria-haspopup="dialog" aria-label={name + " quote tips"} onClick={() => dialog.current.showModal()}>
        <img src={src} alt={alt} loading="lazy" />
        <span>
          {name} <PiPlusBold aria-hidden="true" />
        </span>
      </button>
      <dialog ref={dialog} aria-label={name + " quote tips"}>
        <form method="dialog">
          <h3>{name} quote tips</h3>
          <button aria-label="Close tips">
            <PiXBold />
          </button>
        </form>
        <ul>{children}</ul>
        <a href="tel:+17042534561">Call +1 (704) 253-4561</a>
      </dialog>
    </div>
  );
}

function AboutUs({ ready = true, onEntranceComplete }) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        if (!ready) {
          gsap.set(section, { autoAlpha: 0 });
          return;
        }

        const entrance = gsap.timeline({
          paused: true,
          onComplete: () => onEntranceComplete?.(),
          defaults: {
            autoAlpha: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        });
        entrance.from(".company-title", { x: -32 }).from(".company-line", { scaleX: 0, transformOrigin: "left center", clearProps: "transform,transformOrigin,opacity,visibility" }, 0.18).from(".company-header p", { y: 24 }, 0.35).from(".company-stats li", { x: -24, stagger: 0.2 }, 0.55).from(".company-sketch", { y: 18 }, 0.65).from(".company-project:last-of-type", { y: 36 }, 0.8).from(".company-project:first-of-type", { y: 36 }, 1.05).from(".company-call, .company-collage figcaption", { y: 16 }, 1.25);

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
  }, [ready, onEntranceComplete]);

  return (
    <section ref={sectionRef} id="about-us" className="company" aria-labelledby="about-title">
      <header className="company-header">
        <CompanyHeading />
        <svg className="company-line" viewBox="0 0 464 64" preserveAspectRatio="none" aria-hidden="true">
          <circle cx="3" cy="3" r="2.5" fill="currentColor" />
          <path d="M3 3H459Q428 23 425 60" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M422 57H428L425 63Z" fill="currentColor" />
        </svg>
        <p>
          <strong>HomeAppointments</strong> connects homeowners with <strong>screened local contractors</strong>. Whether you need a roof repair or new flooring, we introduce you to one professional at a time so you can discuss your plans and get a free quote.
        </p>
      </header>
      <div className="company-body">
        <div className="company-info">
          <ul className="company-stats">
            <li>
              <svg viewBox="0 0 56 56" aria-hidden="true">
                <path fill="#f1ebff" d="M7 22 25 8l18 14v21a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4Z" />
                <path fill="#bd9aff" d="M2 21 23 4q2-1.6 4 0l21 17-4 5L25 11 6 26Z" />
                <circle cx="23" cy="26" r="5" fill="white" />
                <path fill="#bd9aff" d="M14 42v-2a9 7 0 0 1 18 0v2Z" />
                <circle cx="42" cy="41" r="11.5" fill="#a8ecb2" />
                <path d="m37 41 3.5 3.5 6.5-7" />
              </svg>
              <div>
                <strong>50K+</strong>Homeowners matched with local pros
              </div>
            </li>
            <li>
              <svg viewBox="0 0 56 56" aria-hidden="true">
                <path fill="#c5a6ff" d="m10 13 6-2 6 18-6 2Z" />
                <path fill="#a8ecb2" d="M3 10 17 5q6-2 11 4l-9 1-1 4-8 3-1-2-4 2Z" />
                <path fill="#f1ebff" d="M32 27 35 17a9 9 0 0 1 7-14l-3 7 5 4 6-5a9 9 0 0 1-8 12l-2 6Z" />
                <rect x="5" y="25" width="46" height="25" rx="4" fill="#a8ecb2" />
                <rect x="3" y="24" width="50" height="12" rx="3" fill="#dcf9e4" />
                <rect x="12" y="32" width="6" height="9" rx="1" fill="#bd9aff" />
                <rect x="38" y="32" width="6" height="9" rx="1" fill="#bd9aff" />
              </svg>
              <div>
                <strong>8</strong>Home improvement services
              </div>
            </li>
            <li>
              <svg viewBox="0 0 56 56" aria-hidden="true">
                <rect x="6" y="7" width="37" height="44" rx="5" fill="#c5a6ff" />
                <rect x="11" y="12" width="27" height="34" rx="2" fill="white" />
                <rect x="16" y="3" width="17" height="11" rx="3" fill="#a8ecb2" />
                <path d="M21 8.5h7M17 22h15M17 29h10M17 36h6" />
                <circle cx="40" cy="40" r="13" fill="#a8ecb2" />
                <path d="M44 35h-5a2.5 2.5 0 0 0 0 5h2a2.5 2.5 0 0 1 0 5h-5m4-12v2m0 10v2" />
              </svg>
              <div>
                <strong>$0</strong>Cost to request a quote
              </div>
            </li>
          </ul>
          <a className="company-call" href="tel:+17042534561">
            <span>Call Home Appointments</span>
            <PiArrowRightBold aria-hidden="true" />
          </a>
        </div>
        <figure className="company-collage">
          <svg className="company-sketch" viewBox="0 0 240 140" fill="none" aria-hidden="true">
            <circle cx="163" cy="54" r="38" fill="#d7f6db" />
            <g stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
              <path d="M2 125h43V82L105 32l60 50v43h73M28 81l77-64 77 64M136 42V26h15v29" />
              <path d="M78 125V84h28v41m16-43h21v21h-21zM23 125V97m-10 10 10 10 11-11" />
            </g>
          </svg>
          <ProjectPhoto name="Bath" src={bath} alt="Dark metal roof on a timber home">
            <li>Note the age and material of your roof, if you know them.</li>
            <li>Describe any leaks and when you first noticed them.</li>
            <li>Ask whether the quote includes removal, cleanup and a warranty.</li>
          </ProjectPhoto>
          <ProjectPhoto name="Kitchen" src={kitchen} alt="Gloved hands fitting a wooden floorboard">
            <li>List the rooms and their approximate dimensions.</li>
            <li>Describe your current kitchen and the material you want.</li>
            <li>Ask whether the price includes removal, subfloor preparation and trim.</li>
          </ProjectPhoto>
          <figcaption>Select a photo for questions to ask before you request a quote.</figcaption>
        </figure>
      </div>
    </section>
  );
}

export default AboutUs;
