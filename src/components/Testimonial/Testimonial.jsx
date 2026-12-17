import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { PiXBold } from "react-icons/pi";
import portraitWoman from "../../assets/testimonial-woman.png";
import portraitMan from "../../assets/testimonial-men.png";
import avatar1 from "../../assets/testimonial-user-1.webp";
import avatar2 from "../../assets/testimonial-user-2.webp";
import avatar3 from "../../assets/testimonial-user-3.webp";
import avatar4 from "../../assets/testimonial-user-4.webp";
import avatar5 from "../../assets/testimonial-user-5.webp";
import logo1 from "../../assets/testimonial-icon-1.svg";
import logo2 from "../../assets/testimonial-icon-2.svg";
import logo3 from "../../assets/testimonial-icon-3.svg";
import logo4 from "../../assets/testimonial-icon-4.svg";
import logo5 from "../../assets/testimonial-icon-5.svg";
import star from "../../assets/testimonial-star.svg";
import playIcon from "../../assets/play-button.png";
import "./Testimonial.css";

const videos = import.meta.glob("../../assets/testimonial-*.mp4", {
  eager: true,
  import: "default",
  query: "?url",
});

const demoVideo = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

const reviews = [
  {
    name: "Sarah Thompson",
    role: "Homeowner",
    avatar: avatar1,
    logo: logo1,
    brand: "Netdot",
    quote: "Home Appointments repaired my roof quickly and efficiently. The team was professional, friendly, and the results were flawless.",
  },
  {
    name: "Michael Johnson",
    role: "Property Manager",
    avatar: avatar2,
    logo: logo2,
    brand: "Pulse",
    quote: "Their roofing experts handled our commercial building with precision. Home Appointments exceeded our expectations in every way.",
  },
  {
    name: "Emily Parker",
    role: "Homeowner",
    avatar: avatar3,
    logo: logo3,
    brand: "ZenZap",
    quote: "From the initial inspection to the final repair, Home Appointments made the process simple!",
  },
  {
    name: "Kevin Brown",
    role: "Contractor",
    avatar: avatar4,
    logo: logo4,
    brand: "Swift",
    quote: "Fast, reliable, and high-quality roofing services. Home Appointments truly delivers peace of mind for any property owner.",
  },
  {
    name: "David Ramirez",
    role: "Business Owner",
    avatar: avatar5,
    logo: logo5,
    brand: "Netdot",
    quote: "I've worked with many roofing companies, but Home Appointments stands out for their expertise and commitment to excellence.",
  },
];

function ReviewCard({ review }) {
  return (
    <article className="testimonial-review">
      <header className="testimonial-person">
        <img src={review.avatar} alt="" width="48" height="48" loading="lazy" />
        <div><h3>{review.name}</h3><p>{review.role}</p></div>
      </header>
      <blockquote><p>“{review.quote}”</p></blockquote>
      <footer className="testimonial-rating">
        <span className="testimonial-stars" role="img" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }, (_, index) => <img key={index} src={star} alt="" width="21" height="21" />)}
        </span>
        <img className="testimonial-brand" src={review.logo} alt={review.brand} loading="lazy" />
      </footer>
    </article>
  );
}

function VideoPreview({ image, name, role, filename }) {
  const dialog = useRef(null);
  const player = useRef(null);
  const source = videos[filename];

  return (
    <div className="testimonial-video">
      <img className="testimonial-portrait" src={image} alt="" loading="lazy" />
      <div className="testimonial-caption">
        <div><p>{name}</p><p>{role}</p></div>
        <button type="button" aria-haspopup="dialog" aria-label={`Open testimonial video for ${name}`} onClick={() => dialog.current.showModal()}>
          <img src={playIcon} alt="" width="39" height="39" loading="lazy" />
        </button>
      </div>
      <dialog className="testimonial-dialog" ref={dialog} aria-label={`${name} video testimonial`} onClose={() => player.current?.pause()}>
        <form method="dialog">
          <h3>{name}</h3>
          <button type="submit" aria-label="Close video"><PiXBold aria-hidden="true" /></button>
        </form>
        <video ref={player} src={source ?? demoVideo} poster={image} controls playsInline preload="none" />
        {!source && <p>Sample video</p>}
      </dialog>
    </div>
  );
}

function Testimonial() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const entrance = gsap.timeline({
        paused: true,
        defaults: { opacity: 0, duration: 0.75, ease: "power3.out", clearProps: "opacity,transform" },
      });
      entrance
        .from(section.querySelector("h2"), { y: 20 })
        .from(section.querySelector(".testimonial-underline"), { scaleX: 0, transformOrigin: "left center" }, 0.14)
        .from(section.querySelectorAll(".testimonial-review, .testimonial-video"), { y: 22, stagger: 0.1 }, 0.24);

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
    <section ref={sectionRef} id="testimonial" className="testimonial" aria-labelledby="testimonial-title">
      <h2 id="testimonial-title">
        What Clients Say About <span>Home Appointments</span>
      </h2>
      <svg className="testimonial-underline" viewBox="0 0 182 12" aria-hidden="true">
        <path d="M1 10C39 2 145-2 181 4C132 3 49 7 1 10Z" />
      </svg>
      <div className="testimonial-grid">
        <div className="testimonial-column">
          <ReviewCard review={reviews[0]} />
          <VideoPreview image={portraitWoman} name="James Anderson" role="Homeowner" filename="../../assets/testimonial-woman.mp4" />
        </div>
        <div className="testimonial-column">
          <ReviewCard review={reviews[1]} />
          <ReviewCard review={reviews[2]} />
          <ReviewCard review={reviews[3]} />
        </div>
        <div className="testimonial-column">
          <VideoPreview image={portraitMan} name="Robert Wilson" role="Real Estate Investor" filename="../../assets/testimonial-men.mp4" />
          <ReviewCard review={reviews[4]} />
        </div>
      </div>
    </section>
  );
}

export default Testimonial;
