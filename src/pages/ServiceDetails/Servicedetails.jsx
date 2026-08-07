import { useParams, Link } from "react-router-dom";
import BeforeAfter from "../../components/BeforeAfter/BeforeAfter";
import Testimonials from "../../components/Testimonials/Testimonials";
import PerfectForEveryone from "../../components/Home/PerfectForEveryone/PerfectForEveryone";
import PriceCalculator from "../../components/PriceCalculator/PriceCalculator";
import Faq from "../../components/Faq/Faq";
import {
  servicesList,
  getServiceDetails,
  DEFAULT_SERVICE_IMAGE,
} from "../../Data/servicesData";
import "./ServiceDetails.css";

const ServiceDetails = () => {
  const { id } = useParams();
  const details = getServiceDetails(id);
  const currentService = servicesList.find((s) => s.id === id);


  let related = currentService
    ? servicesList.filter(
        (s) => s.category === currentService.category && s.id !== id
      )
    : [];

  if (currentService && related.length < 5) {
    const usedIds = new Set([id, ...related.map((s) => s.id)]);
    const extras = servicesList.filter((s) => !usedIds.has(s.id));
    related = [...related, ...extras];
  }

  related = related.slice(0, 5);

  const [featured, ...smallRelated] = related;

  if (!details) {
    return (
      <section className="details-not-found">
        <div className="container">
          <p>Service not found.</p>
          <Link to="/services" className="btn btn-primary">
            Back to Services
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
   
      <section className="details-hero">
        <div className="container details-hero-inner">
          <div className="details-hero-content">
            <span className="details-hero-badge">{details.tag}</span>

            <h1 className="details-hero-title">
              {details.titleMain}{" "}
              <span className="text-primary">{details.titleHighlight}</span>
            </h1>

            <p className="details-hero-subtitle">{details.subtitle}</p>
            <p className="details-hero-desc">{details.description}</p>
            <p className="details-hero-price">{details.price}</p>

            <div className="details-hero-btns">
              <Link to="/register" className="btn btn-primary">
                Get My Image Edit
                <img
                  src="/assets/icons/arrow_key_white.svg"
                  alt="Arrow"
                  className="details-hero-arrow"
                />
              </Link>
              <Link to="/how-it-works" className="btn btn-outline">
                How it works
                <img
                  src="/assets/icons/arrow_key_blue.svg"
                  alt="Arrow"
                  className="details-hero-arrow"
                />
              </Link>
            </div>
          </div>

          <div className="details-hero-image">
       
            <BeforeAfter
              beforeImage={DEFAULT_SERVICE_IMAGE.before}
              afterImage={DEFAULT_SERVICE_IMAGE.after}
            />
          </div>
        </div>
      </section>


      {related.length > 0 && (
        <section className="related-services">
          <div className="container">
            <div className="services-header">
              <span className="services-badge">WE'RE YOUR VIRTUAL</span>
              <h2 className="services-title">
                All our <span className="text-primary">photo-editing</span>{" "}
                services
              </h2>
              <p className="services-desc">
                From simple clipping paths to advanced photo retouching, we
                provide all the image solution you need.
              </p>
              <span className="services-divider" />
            </div>

            
            {featured && (
              <div className="related-featured">
                <div className="related-featured-image">
                  <BeforeAfter
                    beforeImage={featured.before || DEFAULT_SERVICE_IMAGE.before}
                    afterImage={featured.after || DEFAULT_SERVICE_IMAGE.after}
                  />
                </div>
                <div className="related-featured-info">
                  <h3>{featured.title}</h3>
                  <p>{featured.desc}</p>
                </div>
              </div>
            )}

    
            {smallRelated.length > 0 && (
              <div className="related-grid">
                {smallRelated.map((service) => (
                  <Link
                    to={`/services/${service.id}`}
                    className="related-card"
                    key={service.id}
                  >
                    <div className="related-card-image">
                      <BeforeAfter
                        size="sm"
                        beforeImage={service.before || DEFAULT_SERVICE_IMAGE.before}
                        afterImage={service.after || DEFAULT_SERVICE_IMAGE.after}
                      />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <PriceCalculator />
      <PerfectForEveryone />
      <Testimonials />
      <Faq />
    </>
  );
};

export default ServiceDetails;