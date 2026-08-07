import React from "react";
import "./HowItWorks.css";
import ServicesCarousel from "../../components/Servicescarousel/Servicescarousel";
import PriceCalculator from "../../components/PriceCalculator/PriceCalculator";
import Testimonials from "../../components/Testimonials/Testimonials";


const heroImage = "/assets/images/How-works/how-it-works-hero.svg";
const step2Img = "/assets/images/How-works/01.png";
const step3Img = "/assets/images/How-works/step3-comments.png";
const step4Img = "/assets/images/How-works/step4-editor.png";
const step5Img = "/assets/images/How-works/02.png";


const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 19V5M12 5L6 11M12 5L18 11"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const UploadIcon = () => (
  <svg width="40" height="36" viewBox="0 0 40 36" fill="none">
    <path
      d="M20 24V4M20 4L12 12M20 4L28 12"
      stroke="var(--color-primary)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4 24v4a4 4 0 0 0 4 4h24a4 4 0 0 0 4-4v-4"
      stroke="var(--color-primary)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="8" fill="var(--color-primary)" />
    <path
      d="M4.8 8.2l2 2 4.4-4.4"
      stroke="#fff"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);





const FILE_TYPES = ["JPG (Preferred)", "PNG", "PSD", "DNG", "PDF", "RAW"];

const THUMBS = [
  "https://images.unsplash.com/photo-1541643600914-78b084683601?w=200&q=80",
  "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=200&q=80",
  "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=200&q=80",
  "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&q=80",
  "https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=200&q=80",
];


const STEP_DETAILS = [
  {
    step: "Step 2",
    title: "Choose your turnaround time.",
    paragraphs: [
      "Our default turnaround time for image edits is 24 hours, but you can opt for a faster turnaround if needed. Not in a rush? Choose a longer turnaround time and get a lower cost.",
    ],
    checklist: ["Bulk Upload", "Secure & Safe", "All file formats supports"],
    image: step2Img,
    bg: "#F9F9FD",
    reverse: true,
  },
  {
    step: "Step 3",
    title: "Share any details and finish up your order.",
    paragraphs: [
      "Need to share something with your designer? You can add instructions and attach supporting files—or skip this step if you don’t have anything to share.",
      "You can also make final adjustments to timing, number of images, file format, and copies—and add free straightening, cropping, or resizing to your order. When you’re all set, finish up your order, and we’ll get to work.",
    ],
    checklist: null,
    image: step3Img,
    bg: "transparent",
    reverse: false,
  },
  {
    step: "Step 4",
    title: "We edit your images, while you get back to the fun stuff.",
    paragraphs: [
      "Once those tedious edits are off your plate, you can get back to the parts of your work you enjoy most.",
      "We’ll carefully edit your images by hand. Each image will then be double-checked for perfection before we send you the finished files.",
    ],
    checklist: null,
    image: step4Img,
    bg: "#F6F5FC",
    reverse: true,
  },
  {
    step: "Step 5",
    title: "Download your professionally edited images.",
    paragraphs: [
      "As soon as your photos are ready, we’ll email you a link to download the files, all ready to go. It’s that simple!",
    ],
    checklist: [
      "Super fast delivery",
      "Multiple delivery options",
      "Organized & ready to use",
    ],
    image: step5Img,
    bg: "transparent",
    reverse: false,
  },
];


export function HowItWorksHero() {
  return (
    <section className="hiw-hero">
      <div className="hiw-hero__container">
        <div className="hiw-hero__copy">
          <span className="section-tag">HOW IT WORKS</span>
          <h1 className="hiw-hero__title">
            The simple way to get{" "}
            <span className="text-primary">pixel perfect</span> photo edits
          </h1>
          <p className="hiw-hero__desc">
            Here&rsquo;s how we make it easy to get fast, affordable product
            photo edits — all done by hand by pro designers.
          </p>
          <a href="#upload" className="btn btn-primary">
            Get My Image Edit <ArrowIcon />
          </a>
        </div>

        <div className="hiw-hero__diagram">
          <img
            src={heroImage}
            alt="How it works illustration"
            className="hiw-diagram__img"
          />
        </div>
      </div>
    </section>
  );
}



export function UploadStepShowcase() {
  return (
    <section className="hiw-upload" id="upload">
      <div className="hiw-upload__container">
        <div className="hiw-upload__filetypes">
          {FILE_TYPES.map((type, i) => (
            <button
              type="button"
              key={type}
              className={`filetype-pill${i === 0 ? " is-active" : ""}`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="hiw-upload__card">
          <div className="dropzone">
            <div className="dropzone__icon">
              <UploadIcon />
            </div>
            <h3 className="dropzone__title">Drag &amp; drop your images here</h3>
            <p className="dropzone__or">
              or <button type="button" className="link-btn">Browse file</button>
            </p>
            <p className="dropzone__hint">Support .jpeg, .png, .PSD, .RAW</p>
          </div>

          <div className="upload-progress">
            <span className="upload-progress__count">254 images</span>
            <div className="upload-progress__meta">
              <span>254MB</span>
              <div className="progress-bar">
                <div className="progress-bar__fill" style={{ width: "57%" }}>
                  <span className="progress-bar__label">Uploading....</span>
                </div>
              </div>
              <span className="progress-bar__pct">57%</span>
            </div>
          </div>

          <div className="thumb-row">
            {THUMBS.map((src, i) => (
              <div className="thumb-row__item" key={i}>
                <img src={src} alt={`Uploaded preview ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="hiw-upload__info">
          <span className="hiw-upload__step">Step 1</span>
          <h2 className="hiw-upload__title">
            Select a service and upload your images.
          </h2>
          <p className="hiw-upload__desc">
            When you start a new order, we&rsquo;ll use your service
            selections and images to give you an accurate price for your
            order — without having to wait for a quote. Everything is secure
            and encrypted. You can upload any of these file types:
          </p>

          <ul className="hiw-upload__checklist">
            <li>
              <CheckIcon /> Bulk Upload
            </li>
            <li>
              <CheckIcon /> Secure &amp; Safe
            </li>
            <li>
              <CheckIcon /> All file formats supports
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}



function StepDetail({ step, title, paragraphs, checklist, image, bg, reverse }) {
  return (
    <div
      className={`step-detail${reverse ? " step-detail--reverse" : ""}`}
      style={{ background: bg }}
    >
      <div className="step-detail__image">
        <img src={image} alt={title} />
      </div>

      <div className="step-detail__content">
        <span className="step-detail__eyebrow">{step}</span>
        <h2 className="step-detail__title">{title}</h2>

        {paragraphs.map((p, i) => (
          <p className="step-detail__desc" key={i}>
            {p}
          </p>
        ))}

        {checklist && (
          <ul className="step-detail__checklist">
            {checklist.map((item) => (
              <li key={item}>
                <CheckIcon /> {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function StepDetails() {
  return (
    <section className="hiw-details">
      <div className="hiw-details__container">
        {STEP_DETAILS.map((detail) => (
          <StepDetail key={detail.step} {...detail} />
        ))}
      </div>
    </section>
  );
}



export default function HowItWorksPage() {
  return (
    <>
      <HowItWorksHero />
      <UploadStepShowcase />
      <StepDetails />
      <ServicesCarousel />
      <PriceCalculator />
      <Testimonials />
    </>
  );
}