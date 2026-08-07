import { useRef, useState, useCallback, useEffect } from "react";
import "./BeforeAfter.css";


const DragIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path
      d="M8 7L3 12L8 17M16 7L21 12L16 17"
      stroke="#1B263B"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const BeforeAfter = ({
  beforeImage,
  afterImage,
  beforeLabel = "Before",
  afterLabel = "After",
  startAt = 50,
}) => {
  const containerRef = useRef(null);
  const draggingRef = useRef(false);
  const [position, setPosition] = useState(startAt);

  const updatePosition = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    let offsetX = clientX - rect.left;

    if (offsetX < 0) offsetX = 0;
    if (offsetX > rect.width) offsetX = rect.width;

    const percent = (offsetX / rect.width) * 100;
    setPosition(percent);
  }, []);

  const handleMove = useCallback(
    (e) => {
      if (!draggingRef.current) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      updatePosition(clientX);
    },
    [updatePosition]
  );

  const stopDrag = useCallback(() => {
    draggingRef.current = false;
  }, []);

  const startDrag = useCallback(
    (e) => {
      draggingRef.current = true;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      updatePosition(clientX);
    },
    [updatePosition]
  );

  useEffect(() => {
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", stopDrag);
    window.addEventListener("touchmove", handleMove, { passive: true });
    window.addEventListener("touchend", stopDrag);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", stopDrag);
      window.removeEventListener("touchmove", handleMove);
      window.removeEventListener("touchend", stopDrag);
    };
  }, [handleMove, stopDrag]);

  return (
    <div className="ba-slider" ref={containerRef}>
      <div className="ba-layer ba-after">
        <img src={afterImage} alt={afterLabel} draggable="false" />
        <span className="ba-badge ba-badge-after">{afterLabel}</span>
      </div>

      <div
        className="ba-layer ba-before"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img src={beforeImage} alt={beforeLabel} draggable="false" />
        <span className="ba-badge ba-badge-before">{beforeLabel}</span>
      </div>

      
      <div
        className="ba-divider"
        style={{ left: `${position}%` }}
        onMouseDown={startDrag}
        onTouchStart={startDrag}
      >
        <div className="ba-handle">
          
          <DragIcon />
        </div>
      </div>
    </div>
  );
};

export default BeforeAfter;