import "./RoofingContractor.css";
import roofingIcon from "../../assets/Roofing-icon.png";
import roofingContractorOne from "../../assets/roofing-contractor-1.png";
import roofingContractorTwo from "../../assets/roofing-contractor-2.png";
import roofingContractorThree from "../../assets/roofing-contractor-3.png";

const results = [
  {
    id: 1,
    label: "Total Revenue:",
    value: "$281,162",
    icon: roofingContractorOne,
  },
  {
    id: 2,
    label: "Appointment Close Rate:",
    value: "31%",
    icon: roofingContractorTwo,
  },
  {
    id: 3,
    label: "Marketing Cost Per Sale:",
    value: "5.4%",
    icon: roofingContractorThree,
  },
];

function RoofingContractor() {
  return (
    <section className="roofing-contractor">
      <div className="roofing-contractor-container">
        {/* LEFT CONTENT */}

        <div className="roofing-contractor-content">
          <span className="roofing-contractor-eyebrow">Ready To Start?</span>

          <h2>
            Find Out How HomeAppointments<sup>TM</sup>
            <br />
            Can Get You a Steady Stream of
            <br />
            <span>High-Intent Homeowner Leads</span>
          </h2>
        </div>

        {/* RIGHT RESULTS CARD */}

        <div className="roofing-results-card">
          {/* HOME ICON PLACEHOLDER */}

          <div className="roofing-home-icon">
            <img src={roofingIcon} alt="Home" />
          </div>

          <h3>Roofing Contractor in Seattle, WA</h3>

          <p className="roofing-results-date">Data for: March 2021 - April 2021</p>

          {/* THREE RESULT ROWS */}

          <div className="roofing-results-list">
            {results.map((item) => (
              <div className="roofing-result-row" key={item.id}>
                {/* INDIVIDUAL ICON IMAGE PLACEHOLDER */}

                <div className="roofing-result-icon">
                  <img src={item.icon} alt="" aria-hidden="true" />
                </div>

                {/* RESULT LABEL */}

                <strong>{item.label}</strong>

                {/* RESULT VALUE */}

                <span className="roofing-result-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default RoofingContractor;
