import { useState } from "react";
import "./Testimonials.css";

const defaultTestimonials = [
  {
    id: 1,
    company: "Dutch Design Studio",
    website: "www.company.com",
    logo: "/assets/images/Testemonial/testimonial-logo1.png",
    review:
      "Dutch Design Studio has been a game-changer for our business! Claiming our profile was simple, boosted our online presence significantly. The platform makes managing customer reviews, plus the subscription options provide great value.",
    avatar: "/assets/images/Testemonial/avatar1.png",
    name: "John Jack",
    role: "CEO",
    rating: 5,
  },
  {
    id: 2,
    company: "Dutch Design Studio",
    website: "www.company.com",
    logo: "/assets/images/Testemonial/testimonial-logo1.png",
    review:
      "Dutch Design Studio has been a game-changer for our business! Claiming our profile was simple, boosted our online presence significantly. The platform makes managing customer reviews, plus the subscription options provide great value.",
    avatar: "/assets/images/Testemonial/avatar1.png",
    name: "John Jack",
    role: "CEO",
    rating: 5,
  },
  {
    id: 3,
    company: "Dutch Design Studio",
    website: "www.company.com",
    logo: "/assets/images/Testemonial/testimonial-logo1.png",
    review:
      "Dutch Design Studio has been a game-changer for our business! Claiming our profile was simple, boosted our online presence significantly. The platform makes managing customer reviews, plus the subscription options provide great value.",
    avatar: "/assets/images/Testemonial/avatar1.png",
    name: "John Jack",
    role: "CEO",
    rating: 5,
  },
  {
    id: 4,
    company: "Dutch Design Studio",
    website: "www.company.com",
    logo: "/assets/images/Testemonial/testimonial-logo1.png",
    review:
      "Dutch Design Studio has been a game-changer for our business! Claiming our profile was simple, boosted our online presence significantly.",
    avatar: "/assets/images/Testemonial/avatar1.png",
    name: "John Jack",
    role: "CEO",
    rating: 5,
  },
];

const Testimonials = ({
  title = "Business Review",
  subtitle = "Explore customer reviews to understand business reputations, with insights on customer satisfaction, reliability, and service quality for better decision-making.",
  data = defaultTestimonials,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const perSlide = 3;
  const slidesCount = Math.max(Math.ceil(data.length / perSlide), 1);

  return (
    <section className="testimonials">
     
      <div className="testimonials-banner">
        <div className="container">
          <div className="testimonials-header">
            <div className="testimonials-header-left">
              <span className="section-tag">Testimonial</span>
              <h2>{title}</h2>
            </div>
            <p>{subtitle}</p>
          </div>
        </div>
      </div>

    
      <div className="container">
        <div className="testimonials-grid">
          {data
            .slice(activeSlide * perSlide, activeSlide * perSlide + perSlide)
            .map((item) => (
              <div className="testimonial-card" key={item.id}>
                <div className="testimonial-top">
                  <img
                    src={item.logo}
                    alt={item.company}
                    className="testimonial-logo"
                  />
                  <div>
                    <h4>{item.company}</h4>
                    <span className="testimonial-website">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="2" y1="12" x2="22" y2="12" />
                        <path d="M12 2a15.3 15.3 0 0 1 0 20a15.3 15.3 0 0 1 0-20" />
                      </svg>
                      {item.website}
                    </span>
                  </div>
                </div>

                <div className="testimonial-body">
                  <p className="testimonial-text">{item.review}</p>

                  <div className="testimonial-author">
                    <img src={item.avatar} alt={item.name} />
                    <div>
                      <strong>{item.name}</strong>
                      <span>{item.role}</span>
                    </div>
                    <div className="testimonial-rating">
                      {"★".repeat(item.rating)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {slidesCount > 1 && (
          <div className="testimonials-dots">
            {Array.from({ length: slidesCount }).map((_, index) => (
              <button
                key={index}
                type="button"
                className={`dot ${activeSlide === index ? "active" : ""}`}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;