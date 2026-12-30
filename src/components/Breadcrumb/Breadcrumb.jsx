import "./Breadcrumb.css";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { PiArrowRightBold } from "react-icons/pi";
import clutch from "../../assets/clutch.png";
import premium from "../../assets/premium.png";

function Breadcrumb({ items = [] }) {
  const introRef = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const itemsToAnimate = introRef.current.querySelectorAll(".ha-breadcrumb, h1, p, .ha-breadcrumb-btn, .ha-trust-badges");

      gsap.from(itemsToAnimate, {
        x: -Math.min(72, window.innerWidth * 0.1),
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.28,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
      });
    });

    return () => media.revert();
  }, []);

  return (
    <section id="home" className="ha-breadcrumb-section" aria-label="Page heading">
      <div ref={introRef} className="ha-breadcrumb-content">
        {/* Breadcrumb Navigation */}
        <nav className="ha-breadcrumb" aria-label="Breadcrumb">
          <ol>
            {items.map((item, index) => {
              const isLast = index === items.length - 1;

              return (
                <li key={`${item.label}-${index}`} aria-current={isLast ? "page" : undefined}>
                  {isLast || !item.href ? <span>{item.label}</span> : <a href={item.href}>{item.label}</a>}

                  {!isLast && <span className="ha-breadcrumb-separator">/</span>}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Hero Content */}
        <div className="ha-breadcrumb-main">
          <h1>
            High Intent Leads For
            <br className="desktop-break" />
            Your <span>Sales Team</span>
          </h1>

          <p className="ha-breadcrumb-description">If you can't hit your ROI targets with our leads, we'll fire ourselves.</p>

          {/* CTA Button */}
          <a href="#consultation" className="ha-breadcrumb-btn">
            <span>SCHEDULE A FREE CONSULTATION</span>
            <span className="btn-arrow">
              <PiArrowRightBold aria-hidden="true" />
            </span>
          </a>

          {/* Trust Badges */}
          <div className="ha-trust-badges">
            {/* Clutch Badge */}
            <div className="ha-trust-item clutch-badge">
              <img src={clutch} alt="Clutch customer reviews" />
            </div>

            <div className="ha-trust-divider"></div>

            {/* Premium Quality Badge */}
            <div className="ha-trust-item premium-image-badge">
              <img src={premium} alt="Guaranteed Premium Quality" />
            </div>

            <div className="ha-trust-divider"></div>

            {/* BBB Rating */}
            <a
              className="ha-bbb-rating"
              href="https://www.bbb.org/us/nc/huntersville/profile/contractor-referral/home-appointments-0473-92031004"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View HomeAppointments BBB Rating A+"
            >
              <span className="ha-bbb-text">BBB Rating:</span>
              <strong>A+</strong>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Breadcrumb;
