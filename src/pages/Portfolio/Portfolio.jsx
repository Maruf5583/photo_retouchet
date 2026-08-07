import { useState } from "react";
import BeforeAfter from "../../components/BeforeAfter/BeforeAfter";
import { filterCategories, servicesList } from "../../Data/servicesData";
import PriceCalculator from "../../components/PriceCalculator/PriceCalculator";
import Faq from "../../components/Faq/Faq";
import "./Portfolio.css";


const GRID_COLUMNS = 4;
const ROWS_TO_SHOW = 3;
const VISIBLE_COUNT = GRID_COLUMNS * ROWS_TO_SHOW; // = 12


const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredServices =
    activeFilter === "All"
      ? servicesList
      : servicesList.filter((s) => s.category === activeFilter);

 
  const withImages = filteredServices.filter((s) => s.before && s.after);


  let displayServices = withImages.slice(0, VISIBLE_COUNT);
  if (withImages.length > 0 && displayServices.length < VISIBLE_COUNT) {
    let i = 0;
    while (displayServices.length < VISIBLE_COUNT) {
      const source = withImages[i % withImages.length];
      displayServices.push({
        ...source,
    
        _key: `${source.id}-dup-${displayServices.length}`,
      });
      i++;
    }
  }

  return (
    <>
   
      <section className="portfolio-hero">
        <div className="container portfolio-hero-inner">
          <span className="portfolio-hero-badge">PORTFOLIO</span>

          <h1 className="portfolio-hero-title">
            Our Work,
            <br />
            Your <span className="text-primary">Advantage</span>
          </h1>

          <p className="portfolio-hero-desc">
            Explore a selection of real projects completed by our team. From
            clipping path to advanced retouching, every edit is crafted with
            precision, consistency, and attention to detail.
          </p>
        </div>
      </section>

  
      <section className="portfolio-gallery">
        <div className="container">
          <div className="portfolio-gallery-header">
            <span className="portfolio-gallery-badge">WE'RE YOUR VIRTUAL</span>
            <h2 className="portfolio-gallery-title">
              All our <span className="text-primary">photo-editing</span>{" "}
              services
            </h2>
            <p className="portfolio-gallery-desc">
              From simple clipping paths to advanced photo retouching, we
              provide all the image solution you need.
            </p>
            <span className="portfolio-gallery-divider" />
          </div>

          <div className="portfolio-filters">
            {filterCategories.map((cat) => (
              <button
                key={cat}
                className={`portfolio-filter-btn ${
                  activeFilter === cat ? "active" : ""
                }`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="portfolio-grid">
            {displayServices.map((service) => (
              <div className="portfolio-card" key={service._key || service.id}>
                <BeforeAfter
                  beforeImage={service.before}
                  afterImage={service.after}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <PriceCalculator />
      <Faq />
    </>
  );
};

export default Portfolio;