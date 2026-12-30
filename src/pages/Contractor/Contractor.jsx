import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import Footer from "../../components/Footer/Footer";
import LeadGeneration from "../../components/LeadGeneration/LeadGeneration";
import AppointmentsWorks from "../../components/AppointmentsWorks/AppointmentsWorks";
import ExpectedResults from "../../components/ExpectedResults/ExpectedResults";
import RoofingContractor from "../../components/RoofingContractor/RoofingContractor";
import WeGrow from "../../components/WeGrow/WeGrow";
import SalesGrowth from "../../components/SalesGrowth/SalesGrowth";
import HomeRoofingContractor from "../../components/HomeRoofingContractor/HomeRoofingContractor";
import AvailableProjectTypes from "../../components/AvailableProjectTypes/AvailableProjectTypes";
import ContractorTestimonial from "../../components/ContractorTestimonial/ContractorTestimonial";
import ContractorFaq from "../../components/ContractorFaq/ContractorFaq";
import Navbar from "../../components/Navbar/Navbar";
import BackToTop from "../../components/BackToTop/BackToTop";

function Contractor() {
  return (
    <main>
      <Navbar />

      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contractor" }]} />

      <LeadGeneration />

      <AppointmentsWorks />

      <ExpectedResults />

      <RoofingContractor />

      <WeGrow />

      <SalesGrowth />

      <HomeRoofingContractor />

      <AvailableProjectTypes />

      <ContractorTestimonial />

      <ContractorFaq />

      <Footer />
      <BackToTop />
    </main>
  );
}

export default Contractor;
