import { useState } from "react";
import { Link } from "react-router-dom";
import BeforeAfter from "../../components/BeforeAfter/BeforeAfter";
import Testimonials from "../../components/Testimonials/Testimonials";
import PriceCalculator from "../../components/PriceCalculator/PriceCalculator";
import Faq from "../../components/Faq/Faq";
import { heroServices, filterCategories, servicesList } from "../../Data/servicesData";
import "./ServicePage.css";


const ArrowIcon = ({ color }) => {
  const arrowSrc = color === "#FFFFFF" 
    ? "/assets/icons/arrow_key_white.svg"
    : "/assets/icons/arrow_key_blue.svg";
  
  return (
    <img 
      src={arrowSrc} 
      alt="arrow" 
      className="arrow-icon"  
    />
  );
};

const ServicePage = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredServices =
    activeFilter === "All"
      ? servicesList
      : servicesList.filter((s) => s.category === activeFilter);

  return (
    <>
      {/* ---------------- HERO SECTION ---------------- */}
      <section className="service-for-hero">
        <div className="container service-for-hero-inner">
          <div className="service-for-hero-content">
            <span className="service-for-hero-badge">OUR SERVICES</span>

            <h1 className="service-for-hero-title">
              Photo Retoucher Ltd Is Your Virtual{" "}
              <span className="text-primary">Photo Editing</span> Studio
            </h1>

            <p className="service-for-hero-desc">
              Upload your images and let our expert editors handle the
              tedious work. Get clean, consistent, and pixel-perfect results
              delivered in as little as 6 hours.
            </p>

            <div className="service-for-hero-btns">
              <button className="service-for-btn service-for-btn-primary">
                Get My Image Edit
                <ArrowIcon color="#FFFFFF" />
              </button>
              <button className="service-for-btn service-for-btn-outline">
                How it works
                <ArrowIcon color="#0041FF" />
              </button>
            </div>
          </div>

          <div className="service-for-hero-cards">
            {heroServices.map((item) => (
              <div className="service-for-hero-card" key={item.id}>
                <div className="service-for-hero-card-image">
                  <BeforeAfter
                    beforeImage={item.before}
                    afterImage={item.after}
                  />
                </div>
                <div className="service-for-hero-card-info">
                  <h4>{item.title}</h4>
                  <p>{item.shortDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SERVICES SECTION ---------------- */}
      <section className="service-for-services-section">
        <div className="container">
          <div className="service-for-services-header">
            <span className="service-for-services-badge">WE'RE YOUR VIRTUAL</span>
            <h2 className="service-for-services-title">
              All our <span className="text-primary">photo-editing</span>{" "}
              services
            </h2>
            <p className="service-for-services-desc">
              From simple clipping paths to advanced photo retouching, we
              provide all the image solution you need.
            </p>
            <span className="service-for-services-divider" />
          </div>

          <div className="service-for-services-filters">
            {filterCategories.map((cat) => (
              <button
                key={cat}
                className={`service-for-filter-btn ${
                  activeFilter === cat ? "active" : ""
                }`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="service-for-services-grid">
            {filteredServices.map((service) => (
              <div className="service-for-service-card" key={service.id}>
                <div className="service-for-service-card-image">
                  {service.before && service.after ? (
                    <BeforeAfter
                      beforeImage={service.before}
                      afterImage={service.after}
                    />
                  ) : (
                    <div className="service-for-service-card-placeholder" />
                  )}
                </div>

                <div className="service-for-service-card-content">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <span className="service-for-service-price">{service.price}</span>

                  <div className="service-for-service-card-btns">
                    <button className="service-for-btn service-for-btn-primary service-for-btn-sm">
                      Get My Image Edit
                      <ArrowIcon color="#FFFFFF" />
                    </button>
                    <Link
                      to={`/services/${service.id}`}
                      className="service-for-btn service-for-btn-outline service-for-btn-sm"
                    >
                      View Details
                      <ArrowIcon color="#0041FF" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <PriceCalculator />
      <Testimonials />
      <Faq />
    </>
  );
};

export default ServicePage;