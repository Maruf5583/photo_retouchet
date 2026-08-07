import React, { useState } from "react";
import "./ContactPage.css";
import PriceCalculator from "../../components/PriceCalculator/PriceCalculator";
import Faq from "../../components/Faq/Faq";



const ArrowRightIcon = () => (
  <svg viewBox="0 0 24 24" fill="none">
    <path
      d="M5 12h14M13 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);



const contactInfo = [
  { icon: "/assets/images/Contact/mail.svg", text: "hello@pathedits.com" },
  { icon: "/assets/images/Contact/call.svg", text: "US toll-free: (855) 737-0370" },
  { icon: "/assets/images/Contact/call.svg", text: "UK toll-free: +44 8081 960370" },
  { icon: "/assets/images/Contact/location.svg", text: "hello@pathedits.com" },
];



export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <>
   
      <section className="contact-hero">
        <div className="contact-hero__inner">
          <span className="contact-hero__badge">CONTACT US</span>
          <h1 className="contact-hero__title">
            Need a quote, have a question, or want to{" "}
            <span className="text-primary">discuss a project?</span>
          </h1>
          <p className="contact-hero__desc">
            Get professionally edited images in as little as 6 hours.
          </p>
        </div>
      </section>

  
      <section className="contact-section">
        <div className="container contact-grid">
          <div className="contact-left">
            <div className="contact-illustration">
              <img
                src="/assets/images/Contact/contact.png"
                alt="Support representative"
              />
            </div>

            <div className="contact-info-card">
              {contactInfo.map((item, i) => (
                <div className="contact-info-item" key={i}>
                  <span className="contact-info-icon">
                    <img src={item.icon} alt="" />
                  </span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-right">
            <h2 className="contact-form__title">Contact Information</h2>
            <div className="contact-form__divider" />

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form__field">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label htmlFor="phone">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter your number"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="email">
                    E-Mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your e-mail"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="contact-form__field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Your Message...."
                  rows={7}
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="contact-form__submit">
                Send Message <ArrowRightIcon />
              </button>
            </form>
          </div>
        </div>
      </section>

      <PriceCalculator />
      <Faq />
    </>
  );
}