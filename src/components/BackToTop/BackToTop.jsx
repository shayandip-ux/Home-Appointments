import { useEffect, useState } from "react";
import { PiArrowUpBold } from "react-icons/pi";
import "./BackToTop.css";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > window.innerHeight);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  return (
    <a className="back-to-top" href="#home" data-visible={visible} aria-label="Back to top">
      <PiArrowUpBold aria-hidden="true" />
    </a>
  );
}

export default BackToTop;
