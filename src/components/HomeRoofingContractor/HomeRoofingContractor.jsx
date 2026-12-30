import "./HomeRoofingContractor.css";
import roofingIcon from "../../assets/Roofing-icon.png";
import revenueIcon from "../../assets/roofing-contractor-1.png";
import appointmentIcon from "../../assets/roofing-contractor-2.png";
import costIcon from "../../assets/roofing-contractor-3.png";

const results = [
  { id: 1, label: "Total Revenue:", value: "$281,162", icon: revenueIcon },
  { id: 2, label: "Appointment Close Rate:", value: "31%", icon: appointmentIcon },
  { id: 3, label: "Marketing Cost Per Sale:", value: "5.4%", icon: costIcon },
];

function HomeRoofingContractor() {
  return (
    <section className="home-roofing-contractor">
      <div className="home-roofing-contractor-overlay" aria-hidden="true"></div>
      <div className="home-roofing-contractor-container">
        <div className="home-roofing-contractor-content">
          <span className="home-roofing-contractor-eyebrow">Ready To Start?</span>
          <h2>
            Find Out How HomeAppointments<sup>TM</sup>
            <br />
            Can Get You a Steady Stream of
            <br />
            <span>High-Intent Homeowner Leads</span>
          </h2>
        </div>

        <div className="home-roofing-results-card">
          <div className="home-roofing-results-icon">
            <img src={roofingIcon} alt="Roofing" />
          </div>
          <h3>Roofing Contractor in Seattle, WA</h3>
          <p className="home-roofing-results-date">Data for: March 2021 - April 2021</p>

          <div className="home-roofing-results-list">
            {results.map((item) => (
              <div className="home-roofing-result-row" key={item.id}>
                <div className="home-roofing-result-icon">
                  <img src={item.icon} alt="" aria-hidden="true" />
                </div>
                <strong>{item.label}</strong>
                <span className="home-roofing-result-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeRoofingContractor;
