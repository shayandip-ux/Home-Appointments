import { useState } from 'react'
import AboutUs from '../../components/AboutUs/AboutUs'
import Banner from '../../components/Banner/Banner'
import Navbar from '../../components/Navbar/Navbar'
import QuizSection from '../../components/QuizSection/QuizSection'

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
    </>
  )
}

export default Homepage
