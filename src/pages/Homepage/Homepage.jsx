import { useState } from 'react'
import AboutUs from '../../components/AboutUs/AboutUs'
import Banner from '../../components/Banner/Banner'
import HowItWorks from '../../components/HowItWorks/HowItWorks'
import Navbar from '../../components/Navbar/Navbar'
import QuizSection from '../../components/QuizSection/QuizSection'
import WhyChooseUs from '../../components/WhyChooseUs/WhyChooseUs'

function Homepage() {
  const [bannerFinished, setBannerFinished] = useState(false)
  const [aboutAnimationComplete, setAboutAnimationComplete] = useState(false)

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
    </>
  )
}

export default Homepage
