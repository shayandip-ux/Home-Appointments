import { useState } from "react";
import AboutUs from "../../components/AboutUs/AboutUs";
import BackToTop from "../../components/BackToTop/BackToTop";
import Banner from "../../components/Banner/Banner";
import Contractor from "../../components/Contractor/Contractor";
import Faq from "../../components/Faq/Faq";
import Footer from "../../components/Footer/Footer";
import HowItWorks from "../../components/HowItWorks/HowItWorks";
import Navbar from "../../components/Navbar/Navbar";
import QuizSection from "../../components/QuizSection/QuizSection";
// import Testimonial from '../../components/Testimonial/Testimonial'
import WhyChooseUs from "../../components/WhyChooseUs/WhyChooseUs";

function Homepage() {
  const [bannerFinished, setBannerFinished] = useState(false);
  const [aboutAnimationComplete, setAboutAnimationComplete] = useState(false);

  return (
    <>
      <div className="hero">
        <Navbar />
        <Banner onEntranceComplete={setBannerFinished} />
      </div>
      <AboutUs ready={bannerFinished} onEntranceComplete={setAboutAnimationComplete} />
      <QuizSection aboutAnimationComplete={aboutAnimationComplete} />
      <HowItWorks />
      <WhyChooseUs />
      <Faq />
      {/* <Testimonial /> */}
      <Contractor />
      <Footer />
      <BackToTop />
    </>
  );
}

export default Homepage;
