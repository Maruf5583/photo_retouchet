import { useState } from "react";
import "./FAQ.css";

const defaultFaqs = [
  {
    question: "How can I claim my business?",
    answer:
      "Yes, you can try us for free for 30 days. If you want, we'll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
  },
  {
    question: "Can I customize my subscription package?",
    answer:
      "Yes, you can upgrade, downgrade, or customize your subscription package anytime from your account settings based on your monthly editing needs.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "You can reach our support team 24/7 via live chat, email at hello@pathedits.com, or by calling our toll-free numbers.",
  },
  {
    question: "What image formats do you support?",
    answer:
      "We support JPEG, PNG, TIFF, PSD, and RAW formats for both input and output files.",
  },
  {
    question: "Do you offer bulk discounts?",
    answer:
      "Yes, bulk discounts start automatically once your order crosses 100 images, with better rates as volume increases.",
  },
];

const FAQ = ({ faqs = defaultFaqs }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <section className="faq-section">
      <div className="container faq-container">
        <div className="faq-left">
          <span className="section-tag">Frequently Asked Question</span>
          <div className="faq-icon">?</div>
          <h2>Read our FAQ's for <span className="text-primary">Clarification</span></h2>
          <p>Professional photo editing services for e-commerce, product, apparel, headshot, and portrait photography.</p>

          <div className="faq-contact-card">
            <span className="faq-contact-icon">🎧</span>
            <div>
              <strong>Still have question?</strong>
              <p>Our support team is here to help you.</p>
              <a href="/contact">Contact us →</a>
            </div>
          </div>
        </div>

        <div className="faq-right">
          {faqs.map((faq, index) => (
            <div className={`faq-item ${activeIndex === index ? "open" : ""}`} key={index}>
              <button type="button" className="faq-question" onClick={() => toggleFaq(index)}>
                <span>{faq.question}</span>
                <span className="faq-toggle-icon">{activeIndex === index ? "−" : "+"}</span>
              </button>
              {activeIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;