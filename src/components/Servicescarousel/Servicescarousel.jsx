import React, { useState, useRef, useLayoutEffect, useCallback } from "react";
import "./ServicesCarousel.css";
import { servicesList } from "../../Data/servicesData";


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

const ChevronIcon = ({ dir = "left" }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    style={{ transform: dir === "right" ? "rotate(180deg)" : "none" }}
  >
    <path
      d="M15 18L9 12L15 6"
      stroke="#1B263B"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CARD_WIDTH = 908;
const CARD_GAP = 32;



function BeforeAfterSlider({ beforeImg, afterImg, alt }) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = () => {
    draggingRef.current = false;
  };

  if (!beforeImg || !afterImg) {
    return (
      <div className="ba-slider ba-slider--empty">
        <span>Preview coming soon</span>
      </div>
    );
  }

  return (
    <div
      className="ba-slider"
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <img className="ba-slider__img" src={afterImg} alt={alt} draggable={false} />

      <div
        className="ba-slider__before-wrap"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          className="ba-slider__img"
          src={beforeImg}
          alt={`${alt} before`}
          draggable={false}
        />
      </div>

      <span className="ba-badge ba-badge--before">Before</span>
      <span className="ba-badge ba-badge--after">After</span>

      <div className="ba-slider__handle" style={{ left: `${position}%` }}>
        <span className="ba-slider__handle-btn">
          <ChevronIcon dir="left" />
          <ChevronIcon dir="right" />
        </span>
      </div>
    </div>
  );
}



function ServiceCard({ category, title, desc, price, before, after, isActive }) {
  return (
    <div className={`sc-card${isActive ? " is-active" : ""}`}>
      <div className="sc-card__compare">
        <BeforeAfterSlider beforeImg={before} afterImg={after} alt={title} />
      </div>

      <div className="sc-card__info">
        {category && <span className="sc-card__category">{category}</span>}
        <h3 className="sc-card__title">{title}</h3>
        <p className="sc-card__desc">{desc}</p>
        <span className="sc-card__price">{price}</span>

        <div className="sc-card__actions">
          <a href="#" className="btn btn-primary">
            Get My Image Edit <ArrowIcon />
          </a>
          <a href="#" className="btn btn-outline">
            View Details <ArrowIcon />
          </a>
        </div>
      </div>
    </div>
  );
}



export default function ServicesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);
  const viewportRef = useRef(null);

  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      setViewportWidth(entries[0].contentRect.width);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const goTo = (index) => {
    const clamped = (index + servicesList.length) % servicesList.length;
    setActiveIndex(clamped);
  };

  const offset =
    viewportWidth / 2 - CARD_WIDTH / 2 - activeIndex * (CARD_WIDTH + CARD_GAP);

  return (
    <section className="services-carousel">
      <div className="services-carousel__header">
        <span className="section-tag">OUR SERVICES</span>
        <h2 className="services-carousel__title">Starting at USD .20 per image</h2>
        <p className="services-carousel__desc">
          From simple clipping paths to advanced photo retouching, outsourced
          image editing services are ideal if you are…
        </p>
        <div className="services-carousel__divider" />
      </div>

      <div className="services-carousel__viewport" ref={viewportRef}>
        <button
          type="button"
          className="carousel-arrow carousel-arrow--prev"
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Previous service"
        >
          <ChevronIcon dir="left" />
        </button>

        <div
          className="services-carousel__track"
          style={{ transform: `translateX(${offset}px)` }}
        >
          {servicesList.map((service, i) => (
            <ServiceCard key={service.id} {...service} isActive={i === activeIndex} />
          ))}
        </div>

        <button
          type="button"
          className="carousel-arrow carousel-arrow--next"
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Next service"
        >
          <ChevronIcon dir="right" />
        </button>
      </div>

      <div className="services-carousel__dots">
        {servicesList.map((service, i) => (
          <button
            key={service.id}
            type="button"
            className={`carousel-dot${i === activeIndex ? " is-active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Go to ${service.title}`}
          />
        ))}
      </div>
    </section>
  );
}