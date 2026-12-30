import { PiArrowUpRightBold } from "react-icons/pi";
import salesGrowthOne from "../../assets/sales-growth-1.png";
import salesGrowthTwo from "../../assets/sales-growth-2.png";
import salesGrowthThree from "../../assets/sales-growth-3.png";
import "./SalesGrowth.css";

const growthSteps = [
  {
    id: "01",
    title: "Your Consultation Call",
    description: "On this brief call we’ll discuss your business objectives, how our solution works, and find out if our leads are a fit for you.",
    image: salesGrowthOne,
  },
  {
    id: "02",
    title: "Exclusive Leads",
    description: "Every lead you purchase from us is generated from a proven source with a track record of hitting target ROI expectations.",
    image: salesGrowthTwo,
  },
  {
    id: "03",
    title: "Customer Success",
    description: "We tailor your lead volume to match your growth potential. Clients typically 6-7 figures of additional monthly revenue.",
    image: salesGrowthThree,
  },
];

function SalesGrowth() {
  return (
    <section className="sales-growth">
      <div className="sales-growth-container">
        {/* SECTION HEADER */}

        <div className="sales-growth-header">
          {/* <span className="sales-growth-label">OUR PROCESS</span> */}

          <h2>
            Your Path To <span>Sales Growth</span>
          </h2>
        </div>

        {/* STICKY STACKING CARDS */}

        <div className="sales-growth-list">
          {growthSteps.map((step, index) => (
            <article
              className="sales-growth-item"
              key={step.id}
              style={{
                "--card-index": index,
              }}
            >
              {/* IMAGE */}

              <div className="sales-growth-image">
                <img src={step.image} alt={step.title} loading="lazy" />
              </div>

              {/* CONTENT */}

              <div className="sales-growth-content">
                <span className="sales-growth-number">STEP {step.id}</span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </div>

              {/* ARROW */}

              <a href="#consultation" className="sales-growth-arrow" aria-label={`Learn more about ${step.title}`}>
                <PiArrowUpRightBold />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SalesGrowth;
