import { Link } from "react-router-dom";
import "./PerfectForEveryone.css";

const useCases = [
  {
    img: "/assets/images/PerfectForEveryone/busy.png",
    title: "A busy sports photographer",
    desc: "with batches of edits due from a recent event",
  },
  {
    img: "/assets/images/PerfectForEveryone/handshoot.png",
    title: "A headshot photographer",
    desc: "with tight client deadlines and tons of other deliverable to wrangle",
  },
];

const PerfectForEveryone = () => {
  const newLocal = "/assets/images/PerfectForEveryone/img.png";
  return (
    <section className="perfect-for">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Perfect for everyone</span>
          <h2>
            You don't have to do everything <span className="text-primary">yourself</span>
          </h2>
          <p>
            From simple clipping paths to advanced photo retouching, outsourced
            image editing services are ideal if you are...
          </p>
        </div>

        <div className="perfect-grid">
          <div className="perfect-main-card">
            <img
              src={newLocal}
              alt="Ecommerce pro"
            />
            <h4>An ecommerce pro</h4>
            <p>who wants to use your time to move the needle instead of fiddling around in Photoshop</p>
          </div>

          <div className="perfect-side-cards">
            {useCases.map((item, index) => (
              <div className="perfect-side-card" key={index}>
                <div className="perfect-side-icon">
                  <img src={item.img} alt={item.title} />
                </div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="section-cta">
          <Link to="/register" className="btn btn-primary">Get Started Free →</Link>
        </div>
      </div>
    </section>
  );
};

export default PerfectForEveryone;