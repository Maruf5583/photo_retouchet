import "./WhyChooseUs.css";

const features = [
  {
    icon: "/assets/images/Services/icon-edited.png",
    title: "Edited by hand",
    desc: "Every edit is done by a professional retoucher, not a machine, for a complete control and the cleanest edges.",
  },
  {
    icon: "/assets/images/Services/pixel-perfect.png",
    title: "Pixel perfect results",
    desc: "Our designers can handle even the most complex cutouts — no straight polygonal lasso lines where they shouldn't be.",
  },
  {
    icon: "/assets/images/Services/support.png",
    title: "24/7 support",
    desc: "Your dedicated customer support team is ready to help, whenever you need us.",
  },
  {
    icon: "/assets/images/Services/turnaround.png",
    title: "6-hour turnaround",
    desc: "Get your images back in as little as six hours, even if you have thousands of shots to get through.",
  },
  {
    icon: "/assets/images/Services/budget.png ",
    title: "Under budget",
    desc: "Edits start at just $0.25 per image, way less than it would cost to do it in-house.",
    link: { label: "view our pricing options", href: "/pricing" },
  },
  {
    icon: "/assets/images/Services/format.png",
    title: "Every format",
    desc: "Get consistent, quality images in every format you need.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why-choose-us">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">We're your virtual</span>
          <h2>
            Professional <span className="text-primary">image editing</span> services to grow your business
          </h2>
          <p>From simple clipping paths to advanced photo retouching, we provide all the image solution you need.</p>
        </div>

        <div className="why-grid">
          {features.map((feature, index) => (
            <div className="why-card" key={index}>
              <div className="why-icon">
                <img src={feature.icon} alt={feature.title} />
              </div>
              <div className="why-content">
                <div className="why-text">
                  <h4>{feature.title}</h4>
                  <p>{feature.desc}</p>
                  {feature.link && (
                    <a href={feature.link.href} className="why-link">
                      {feature.link.label}
                    </a>
                  )}
                </div>
                <span className="why-underline"></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;