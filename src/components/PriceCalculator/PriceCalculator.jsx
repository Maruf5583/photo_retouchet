import { useState, useMemo } from "react";
import "./PriceCalculator.css";

const services = [
  { id: "clipping-path", name: "Clipping Path", desc: "Precise clipping paths for perfect product isolation.", basePrice: 0.25 },
  { id: "background-removal", name: "Background Removal", desc: "Clean background removal for e-commerce ready images.", basePrice: 0.3 },
  { id: "image-masking", name: "Image Masking", desc: "Complex masking for hair, fur, and transparent objects.", basePrice: 0.4 },
  { id: "ghost-mannequin", name: "Ghost Mannequin", desc: "Invisible mannequin effect for apparel photography.", basePrice: 0.5 },
];

const turnaroundOptions = [
  { id: "6h", label: "6 Hours" },
  { id: "12h", label: "12 Hours" },
  { id: "24h", label: "24 Hours" },
];

const PriceCalculator = () => {
  const [serviceId, setServiceId] = useState(services[0].id);
  const [turnaroundId, setTurnaroundId] = useState(turnaroundOptions[0].id);
  const [photoCount, setPhotoCount] = useState(200);

  const selectedService = services.find((s) => s.id === serviceId);

  const pricePerImage = selectedService.basePrice;

  const discountPercent = photoCount >= 300 ? 15 : photoCount >= 100 ? 10 : 0;

  const subtotal = useMemo(() => pricePerImage * photoCount, [pricePerImage, photoCount]);
  const discountAmount = +((subtotal * discountPercent) / 100).toFixed(2);
  const total = +(subtotal - discountAmount).toFixed(2);

  const handleDecrease = () => setPhotoCount((prev) => Math.max(1, prev - 1));
  const handleIncrease = () => setPhotoCount((prev) => Math.min(500, prev + 1));

  const handlePhotoInput = (e) => {
    const value = Number(e.target.value);
    if (!Number.isNaN(value)) {
      setPhotoCount(Math.min(500, Math.max(1, value)));
    }
  };

  return (
    <section className="price-calculator">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Pricing Calculator</span>
          <h2>Calculate Your <span className="text-primary">Editing Price</span></h2>
          <p>From simple clipping paths to advanced photo retouching, outsourced image editing services are ideal if you are...</p>
        </div>

        <div className="calculator-box">
          <div className="calculator-form">
            {/* Step 1 */}
            <div className="form-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <label>Select Service</label>
                <select value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
                  {services.map((s) => (
                    <option value={s.id} key={s.id}>{s.name}</option>
                  ))}
                </select>
                <span className="step-desc">{selectedService.desc}</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="form-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <label>Select Turnaround Time</label>
                <div className="turnaround-options">
              {turnaroundOptions.map((t) => (
            <button
            key={t.id}
              type="button"
               className={`turnaround-card ${turnaroundId === t.id ? "active" : ""}`}
            onClick={() => setTurnaroundId(t.id)}
              >
           <span className="turnaround-radio"></span>
          <span className="turnaround-icon">
            <svg width="7" height="15" viewBox="0 0 7 15" fill="none" xmlns="http://www.w3.org/2000/svg">
           <path d="M2 0L0 8H3L1 15L7 6H4L7 0H2Z" fill="#0041FF" />
         </svg>
        </span>
        <strong>{t.label}</strong>
        <span>${pricePerImage.toFixed(2)}/Image</span>
        </button>
        ))}
                </div>
              </div>
            </div>

            {/* Step 3 */}
           {/* Step 3 */}
<div className="form-step">
  <div className="step-number">3</div>
  <div className="step-content">
    <label>Number of Photos</label>
    <div className="photo-input-row">
      <div className="photo-counter">
        <button type="button" onClick={handleDecrease}>−</button>
        <input type="number" value={photoCount} onChange={handlePhotoInput} />
        <button type="button" onClick={handleIncrease}>+</button>
      </div>

      <div className="photo-range-wrapper">
        <input
          type="range"
          min={1}
          max={500}
          value={photoCount}
          onChange={(e) => setPhotoCount(Number(e.target.value))}
          className="photo-range"
        />
        <div className="range-labels">
          <span>1</span><span>100</span><span>200</span><span>300</span><span>500</span>
        </div>
      </div>
    </div>
  </div>
</div>

            {discountPercent > 0 && (
             <div className="bulk-discount">
  <span className="discount-icon">
    <img src="/assets/icons/discount.svg" alt="Discount" />
  </span>
  <div>
    <strong>Bulk Discount Applied</strong>
    <p>You are saving {discountPercent}% on the base price of {photoCount} images.</p>
  </div>
  <span className="discount-badge">{discountPercent}% OFF</span>
</div>
            )}
          </div>

          {/* Estimate */}
          <div className="calculator-estimate">
            <h3>Your Estimate</h3>
            <p>Review your selections and total amount</p>

            <div className="estimate-row">
              <span>Service</span>
              <strong>{selectedService.name}</strong>
            </div>
            <div className="estimate-row">
              <span>Turnaround Time</span>
              <strong>{turnaroundOptions.find((t) => t.id === turnaroundId).label}</strong>
            </div>
            <div className="estimate-row">
              <span>Number of Photos</span>
              <strong>{photoCount} Images</strong>
            </div>
            <div className="estimate-row">
              <span>Price per Image</span>
              <strong>${pricePerImage.toFixed(2)}</strong>
            </div>
            {discountAmount > 0 && (
              <div className="estimate-row discount">
                <span>Discount</span>
                <strong>-${discountAmount.toFixed(2)}</strong>
              </div>
            )}

            <div className="estimate-divider"></div>

            <div className="estimate-total">
              <span>Total Amount</span>
              <strong>${total.toFixed(2)}</strong>
            </div>

            <p className="estimate-secure">🛡 Secure, reliable and 100% quality guaranteed.</p>

            <button type="button" className="btn btn-primary btn-block">Get My Image Edit →</button>
            <button type="button" className="btn btn-outline btn-block">Request Custom Quote →</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceCalculator;