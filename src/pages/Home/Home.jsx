import React from 'react';
import { Link } from "react-router-dom";
import WhyChooseUs from "../../components/Home/WhyChooseUs/WhyChooseUs";
import Testimonials from "../../components/Testimonials/Testimonials";
import PerfectForEveryone from "../../components/Home/PerfectForEveryone/PerfectForEveryone";
import PriceCalculator from "../../components/PriceCalculator/PriceCalculator";
import Faq from "../../components/Faq/Faq";
import BeforeAfter from "../../components/BeforeAfter/BeforeAfter";
import { servicesList } from "../../Data/servicesData";

import './Home.css';

// ============ STATS DATA ============
const stats = [
  {
    icon: <img src="/assets/icons/stat_img.svg" alt="" />,
    value: "50,000+",
    label: "Image Edited Daily",
  },
  {
    icon: <img src="/assets/icons/happyclient.svg" alt="" />,
    value: "42,000+",
    label: "Happy Clients",
  },
  {
    icon: <img src="/assets/icons/stat-satisfaction.svg" alt="" />,
    value: "98%",
    label: "Client Satisfaction",
  },
  {
    icon: <img src="/assets/icons/stat-turnaround.svg" alt="" />,
    value: "6-24h",
    label: "Average Turnarounds",
  },
];


const services = servicesList.slice(0, 8);

// ============ STUDIO FEATURES DATA ============
const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2C12 2 17 5 17 11C17 13.5 16 15.5 14.5 17L14.5 20L9.5 20L9.5 17C8 15.5 7 13.5 7 11C7 5 12 2 12 2Z"
          stroke="#0041FF"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="10" r="1.8" stroke="#0041FF" strokeWidth="1.4" />
        <path d="M9 20L8 22M15 20L16 22" stroke="#0041FF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    title: "Fast Turnaround",
    desc: "Get your edited image within 6-24 hours. Rush Delivery available.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L14.4 5.6L18.6 6.2L15.7 9.2L16.4 13.4L12 11.4L7.6 13.4L8.3 9.2L5.4 6.2L9.6 5.6L12 2Z"
          stroke="#0041FF"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M9 12L11 14L15 10" stroke="#0041FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Pixel-Perfect Quality",
    desc: "Our designers handle even the most complex cutouts with precision.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 13V11C4 6.6 7.6 3 12 3C16.4 3 20 6.6 20 11V13"
          stroke="#0041FF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <rect x="3" y="13" width="4" height="6" rx="2" stroke="#0041FF" strokeWidth="1.6" />
        <rect x="17" y="13" width="4" height="6" rx="2" stroke="#0041FF" strokeWidth="1.6" />
        <path d="M19 19V20C19 21.1 18.1 22 17 22H13" stroke="#0041FF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    title: "24/7 Support",
    desc: "Your dedicated support team is ready to help, whenever you need us.",
  },
];

// ============ HOME COMPONENT ============
const Home = () => {
  return (
    <main className="home-page">
      {/* ====== HERO SECTION ====== */}
      <section className="hero">
        {/* Figma-exact background vector (bottom-left blob shape) */}
        <svg
          className="hero-bg-vector"
          width="209"
          height="473"
          viewBox="0 0 209 473"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M65 263C145 104.6 49 21.6667 -9 0L-9 472.5H209C201.8 458.1 163.333 441.5 145 435C47.4 393.8 51 303.167 65 263Z"
            fill="#E3EAFE"
          />
        </svg>

        <div className="container hero-container">
          {/* Left content */}
          <div className="hero-left">
            <span className="hero-tag">
              <img
                src="/assets/icons/hero-star.svg"
                alt=""
                className="hero-tag-icon-image"
              />
              PROFESSIONAL IMAGE EDITING SERVICE
            </span>

            <h1 className="hero-heading">
              Get perfectly edited images in as little as
              <span className="hero-highlight">
                6 hours
                {/* Figma-exact squiggly underline SVG */}
                <svg
                  className="hero-underline"
                  width="158"
                  height="6"
                  viewBox="0 0 158 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.0910492 4.53374C29.2577 1.86707 101.491 -1.86626 157.091 4.53374"
                    stroke="#0041FF"
                    strokeWidth="2"
                  />
                </svg>
              </span>
            </h1>

            <p className="hero-desc">
              From simple backgrounds to complex editing, we delivery
              pixel-perfect results for e-commerce, photography and brands.
            </p>

            <div className="hero-actions">
              <Link to="/register" className="hero-btn hero-btn-primary">
                Get My Image Edit
                <img src="/assets/icons/arrow_key_white.svg" alt="" className="hero-arrow" />
              </Link>
              <Link to="/register" className="hero-btn hero-btn-outline">
                Get Started Free
                <img src="/assets/icons/arrow_key_blue.svg" alt="" className="hero-arrow" />
              </Link>
            </div>

            <div className="hero-trust">
              <div className="hero-avatars">
                <img src="/assets/images/Hero/user01.png" alt="client" />
                <img src="/assets/images/Hero/user02.png" alt="client" />
                <img src="/assets/images/Hero/user03.png" alt="client" />
                <img src="/assets/images/Hero/user04.png" alt="client" />
                <img src="/assets/images/Hero/user05.png" alt="client" />
              </div>
              <span>Trusted by 4,200+ businesses</span>
            </div>
          </div>

          {/* Right compare image — real BeforeAfter component call kora hocche */}
          <div className="hero-right">
            <div className="hero-compare">
              <BeforeAfter
                beforeImage="/assets/images/Hero/after.png"
                afterImage="/assets/images/Hero/before.png"
              />
            </div>

            <div className="hero-dots">
              <span></span>
              <span className="active"></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="container">
          <div className="hero-stats">
            <div className="hero-stats-inner">
              {stats.map((stat, index) => (
                <div className="hero-stat-item" key={index}>
                  <div className="hero-stat-icon">{stat.icon}</div>
                  <div className="hero-stat-text">
                    <strong>{stat.value}</strong>
                    <p>{stat.label}</p>
                  </div>
                  {index !== stats.length - 1 && <span className="hero-stat-divider"></span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====== STUDIO BANNER SECTION ====== */}
      <section className="studio-banner">
        {/* Figma-exact top-right background blob */}
        <svg
          className="studio-bg-vector"
          width="218"
          height="473"
          viewBox="0 0 218 473"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M144 209.5C64 367.9 160 450.833 218 472.5L218 0L4.13073e-05 -1.90582e-05C7.20004 14.4 45.6667 31 64 37.5C161.6 78.7 158 169.333 144 209.5Z"
            fill="#E3EAFE"
          />
        </svg>

        <div className="container studio-container">
          <div className="studio-left">
            <div className="studio-img-wrap">
              <img src="/assets/images/Hero/style.png" alt="Photographer at work" />
            </div>

          
            <svg
              className="studio-badge"
              width="103"
              height="104"
              viewBox="0 0 103 104"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="24/7 Support"
            >
              <rect width="103" height="104" rx="17" fill="url(#studioBadgeGradient)" />
              <path
                d="M37.0898 44.1562V47H23.6094V44.5664L30.0762 37.5801C30.7507 36.8145 31.2839 36.1491 31.6758 35.584C32.0677 35.0189 32.3457 34.5085 32.5098 34.0527C32.6829 33.5879 32.7695 33.1458 32.7695 32.7266C32.7695 32.1159 32.6602 31.5827 32.4414 31.127C32.2227 30.6621 31.9036 30.3021 31.4844 30.0469C31.0742 29.7917 30.5684 29.6641 29.9668 29.6641C29.3014 29.6641 28.7318 29.819 28.2578 30.1289C27.793 30.4297 27.4375 30.849 27.1914 31.3867C26.9544 31.9245 26.8359 32.5397 26.8359 33.2324H23.2129C23.2129 32.0566 23.4863 30.9857 24.0332 30.0195C24.5801 29.0443 25.3639 28.265 26.3848 27.6816C27.4056 27.0983 28.6178 26.8066 30.0215 26.8066C31.3887 26.8066 32.5462 27.0345 33.4941 27.4902C34.4421 27.9368 35.1621 28.5749 35.6543 29.4043C36.1465 30.2337 36.3926 31.2227 36.3926 32.3711C36.3926 33.0091 36.2878 33.638 36.0781 34.2578C35.8685 34.8776 35.5723 35.4928 35.1895 36.1035C34.8158 36.7051 34.3691 37.3158 33.8496 37.9355C33.3301 38.5553 32.7513 39.1888 32.1133 39.8359L28.2305 44.1562H37.0898ZM53.4277 39.7402V42.584H39.0859L38.9355 40.3965L47.3711 27.0938H50.2559L47.1387 32.3848L42.6133 39.7402H53.4277ZM51.0625 27.0938V47H47.4395V27.0938H51.0625ZM64.3516 27.0938L56.832 48.709H54.084L61.6035 27.0938H64.3516ZM79.6367 27.0938V29.0625L71.8164 47H68.002L75.8223 29.9375H65.7051V27.0938H79.6367Z"
                fill="white"
              />
              <path
                d="M25.2285 74.4062C25.2285 74.0742 25.1764 73.7812 25.0723 73.5273C24.9746 73.2669 24.7988 73.0326 24.5449 72.8242C24.2975 72.6159 23.9525 72.4173 23.5098 72.2285C23.0736 72.0397 22.5202 71.8477 21.8496 71.6523C21.1465 71.444 20.5117 71.2129 19.9453 70.959C19.3789 70.6986 18.8939 70.4023 18.4902 70.0703C18.0866 69.7383 17.7773 69.3574 17.5625 68.9277C17.3477 68.498 17.2402 68.0065 17.2402 67.4531C17.2402 66.8997 17.3542 66.3887 17.582 65.9199C17.8099 65.4512 18.1354 65.0443 18.5586 64.6992C18.9883 64.3477 19.4993 64.0742 20.0918 63.8789C20.6842 63.6836 21.3451 63.5859 22.0742 63.5859C23.1419 63.5859 24.0469 63.791 24.7891 64.2012C25.5378 64.6048 26.1074 65.1354 26.498 65.793C26.8887 66.444 27.084 67.1406 27.084 67.8828H25.209C25.209 67.349 25.0951 66.877 24.8672 66.4668C24.6393 66.0501 24.2943 65.7246 23.832 65.4902C23.3698 65.2493 22.7839 65.1289 22.0742 65.1289C21.4036 65.1289 20.8503 65.2298 20.4141 65.4316C19.9779 65.6335 19.6523 65.9069 19.4375 66.252C19.2292 66.597 19.125 66.9909 19.125 67.4336C19.125 67.7331 19.1868 68.0065 19.3105 68.2539C19.4408 68.4948 19.6393 68.7194 19.9062 68.9277C20.1797 69.1361 20.5247 69.3281 20.9414 69.5039C21.3646 69.6797 21.8691 69.849 22.4551 70.0117C23.2624 70.2396 23.959 70.4935 24.5449 70.7734C25.1309 71.0534 25.6126 71.3691 25.9902 71.7207C26.3743 72.0658 26.6576 72.4596 26.8398 72.9023C27.0286 73.3385 27.123 73.8333 27.123 74.3867C27.123 74.9661 27.0059 75.4902 26.7715 75.959C26.5371 76.4277 26.2018 76.8281 25.7656 77.1602C25.3294 77.4922 24.8053 77.7493 24.1934 77.9316C23.5879 78.1074 22.9108 78.1953 22.1621 78.1953C21.5046 78.1953 20.8568 78.1042 20.2188 77.9219C19.5872 77.7396 19.0111 77.4661 18.4902 77.1016C17.9759 76.737 17.5625 76.2878 17.25 75.7539C16.944 75.2135 16.791 74.5885 16.791 73.8789H18.666C18.666 74.3672 18.7604 74.7871 18.9492 75.1387C19.138 75.4837 19.3952 75.7702 19.7207 75.998C20.0527 76.2259 20.4271 76.3952 20.8438 76.5059C21.2669 76.61 21.7064 76.6621 22.1621 76.6621C22.8197 76.6621 23.3763 76.571 23.832 76.3887C24.2878 76.2064 24.6328 75.946 24.8672 75.6074C25.1081 75.2689 25.2285 74.8685 25.2285 74.4062ZM35.7168 75.5586V67.4336H37.5332V78H35.8047L35.7168 75.5586ZM36.0586 73.332L36.8105 73.3125C36.8105 74.0156 36.7357 74.6667 36.5859 75.2656C36.4427 75.8581 36.2083 76.3724 35.8828 76.8086C35.5573 77.2448 35.1309 77.5866 34.6035 77.834C34.0762 78.0749 33.4349 78.1953 32.6797 78.1953C32.1654 78.1953 31.6934 78.1204 31.2637 77.9707C30.8405 77.821 30.4759 77.5898 30.1699 77.2773C29.8639 76.9648 29.6263 76.5579 29.457 76.0566C29.2943 75.5553 29.2129 74.9531 29.2129 74.25V67.4336H31.0195V74.2695C31.0195 74.7448 31.0716 75.1387 31.1758 75.4512C31.2865 75.7572 31.4329 76.0013 31.6152 76.1836C31.804 76.3594 32.0124 76.4831 32.2402 76.5547C32.4746 76.6263 32.7155 76.6621 32.9629 76.6621C33.7311 76.6621 34.3398 76.5156 34.7891 76.2227C35.2383 75.9232 35.5605 75.5228 35.7559 75.0215C35.9577 74.5137 36.0586 73.9505 36.0586 73.332ZM42.0938 69.4648V82.0625H40.2773V67.4336H41.9375L42.0938 69.4648ZM49.2129 72.6289V72.834C49.2129 73.6022 49.1217 74.3151 48.9395 74.9727C48.7572 75.6237 48.4902 76.1901 48.1387 76.6719C47.7936 77.1536 47.3672 77.528 46.8594 77.7949C46.3516 78.0618 45.7689 78.1953 45.1113 78.1953C44.4408 78.1953 43.8483 78.0846 43.334 77.8633C42.8197 77.6419 42.3835 77.3197 42.0254 76.8965C41.6673 76.4733 41.3809 75.9655 41.166 75.373C40.9577 74.7806 40.8145 74.1133 40.7363 73.3711V72.2773C40.8145 71.4961 40.9609 70.7962 41.1758 70.1777C41.3906 69.5592 41.6738 69.0319 42.0254 68.5957C42.3835 68.153 42.8164 67.8177 43.3242 67.5898C43.832 67.3555 44.418 67.2383 45.082 67.2383C45.7461 67.2383 46.3353 67.3685 46.8496 67.6289C47.3639 67.8828 47.7969 68.2474 48.1484 68.7227C48.5 69.1979 48.7637 69.7676 48.9395 70.4316C49.1217 71.0892 49.2129 71.8216 49.2129 72.6289ZM47.3965 72.834V72.6289C47.3965 72.1016 47.3411 71.6068 47.2305 71.1445C47.1198 70.6758 46.9473 70.2656 46.7129 69.9141C46.485 69.556 46.1921 69.276 45.834 69.0742C45.4759 68.8659 45.0495 68.7617 44.5547 68.7617C44.099 68.7617 43.7018 68.8398 43.3633 68.9961C43.0312 69.1523 42.748 69.3639 42.5137 69.6309C42.2793 69.8913 42.0872 70.1908 41.9375 70.5293C41.7943 70.8613 41.6868 71.2064 41.6152 71.5645V74.0938C41.7454 74.5495 41.9277 74.9792 42.1621 75.3828C42.3965 75.7799 42.709 76.1022 43.0996 76.3496C43.4902 76.5905 43.9818 76.7109 44.5742 76.7109C45.0625 76.7109 45.4824 76.61 45.834 76.4082C46.1921 76.1999 46.485 75.9167 46.7129 75.5586C46.9473 75.2005 47.1198 74.7904 47.2305 74.3281C47.3411 73.8594 47.3965 73.3613 47.3965 72.834ZM53.3242 69.4648V82.0625H51.5078V67.4336H53.168L53.3242 69.4648ZM60.4434 72.6289V72.834C60.4434 73.6022 60.3522 74.3151 60.1699 74.9727C59.9876 75.6237 59.7207 76.1901 59.3691 76.6719C59.0241 77.1536 58.5977 77.528 58.0898 77.7949C57.582 78.0618 56.9993 78.1953 56.3418 78.1953C55.6712 78.1953 55.0788 78.0846 54.5645 77.8633C54.0501 77.6419 53.6139 77.3197 53.2559 76.8965C52.8978 76.4733 52.6113 75.9655 52.3965 75.373C52.1882 74.7806 52.0449 74.1133 51.9668 73.3711V72.2773C52.0449 71.4961 52.1914 70.7962 52.4062 70.1777C52.6211 69.5592 52.9043 69.0319 53.2559 68.5957C53.6139 68.153 54.0469 67.8177 54.5547 67.5898C55.0625 67.3555 55.6484 67.2383 56.3125 67.2383C56.9766 67.2383 57.5658 67.3685 58.0801 67.6289C58.5944 67.8828 59.0273 68.2474 59.3789 68.7227C59.7305 69.1979 59.9941 69.7676 60.1699 70.4316C60.3522 71.0892 60.4434 71.8216 60.4434 72.6289ZM58.627 72.834V72.6289C58.627 72.1016 58.5716 71.6068 58.4609 71.1445C58.3503 70.6758 58.1777 70.2656 57.9434 69.9141C57.7155 69.556 57.4225 69.276 57.0645 69.0742C56.7064 68.8659 56.2799 68.7617 55.7852 68.7617C55.3294 68.7617 54.9323 68.8398 54.5938 68.9961C54.2617 69.1523 53.9785 69.3639 53.7441 69.6309C53.5098 69.8913 53.3177 70.1908 53.168 70.5293C53.0247 70.8613 52.9173 71.2064 52.8457 71.5645V74.0938C52.9759 74.5495 53.1582 74.9792 53.3926 75.3828C53.627 75.7799 53.9395 76.1022 54.3301 76.3496C54.7207 76.5905 55.2122 76.7109 55.8047 76.7109C56.293 76.7109 56.7129 76.61 57.0645 76.4082C57.4225 76.1999 57.7155 75.9167 57.9434 75.5586C58.1777 75.2005 58.3503 74.7904 58.4609 74.3281C58.5716 73.8594 58.627 73.3613 58.627 72.834ZM62.2695 72.834V72.6094C62.2695 71.8477 62.3802 71.1413 62.6016 70.4902C62.8229 69.8327 63.1419 69.263 63.5586 68.7812C63.9753 68.293 64.4798 67.9154 65.0723 67.6484C65.6647 67.375 66.3288 67.2383 67.0645 67.2383C67.8066 67.2383 68.474 67.375 69.0664 67.6484C69.6654 67.9154 70.1732 68.293 70.5898 68.7812C71.013 69.263 71.3353 69.8327 71.5566 70.4902C71.778 71.1413 71.8887 71.8477 71.8887 72.6094V72.834C71.8887 73.5957 71.778 74.3021 71.5566 74.9531C71.3353 75.6042 71.013 76.1738 70.5898 76.6621C70.1732 77.1439 69.6686 77.5215 69.0762 77.7949C68.4902 78.0618 67.8262 78.1953 67.084 78.1953C66.3418 78.1953 65.6745 78.0618 65.082 77.7949C64.4896 77.5215 63.9818 77.1439 63.5586 76.6621C63.1419 76.1738 62.8229 75.6042 62.6016 74.9531C62.3802 74.3021 62.2695 73.5957 62.2695 72.834ZM64.0762 72.6094V72.834C64.0762 73.3613 64.138 73.8594 64.2617 74.3281C64.3854 74.7904 64.571 75.2005 64.8184 75.5586C65.0723 75.9167 65.388 76.1999 65.7656 76.4082C66.1432 76.61 66.5827 76.7109 67.084 76.7109C67.5788 76.7109 68.0117 76.61 68.3828 76.4082C68.7604 76.1999 69.0729 75.9167 69.3203 75.5586C69.5677 75.2005 69.7533 74.7904 69.877 74.3281C70.0072 73.8594 70.0723 73.3613 70.0723 72.834V72.6094C70.0723 72.0885 70.0072 71.597 69.877 71.1348C69.7533 70.666 69.5645 70.2526 69.3105 69.8945C69.0632 69.5299 68.7507 69.2435 68.373 69.0352C68.002 68.8268 67.5658 68.7227 67.0645 68.7227C66.5697 68.7227 66.1335 68.8268 65.7559 69.0352C65.3848 69.2435 65.0723 69.5299 64.8184 69.8945C64.571 70.2526 64.3854 70.666 64.2617 71.1348C64.138 71.597 64.0762 72.0885 64.0762 72.6094ZM75.9609 69.0938V78H74.1543V67.4336H75.9121L75.9609 69.0938ZM79.2617 67.375L79.252 69.0547C79.1022 69.0221 78.959 69.0026 78.8223 68.9961C78.6921 68.9831 78.5423 68.9766 78.373 68.9766C77.9564 68.9766 77.5885 69.0417 77.2695 69.1719C76.9505 69.3021 76.6803 69.4844 76.459 69.7188C76.2376 69.9531 76.0618 70.2331 75.9316 70.5586C75.8079 70.8776 75.7266 71.2292 75.6875 71.6133L75.1797 71.9062C75.1797 71.2682 75.2415 70.6693 75.3652 70.1094C75.4954 69.5495 75.694 69.0547 75.9609 68.625C76.2279 68.1888 76.5664 67.8503 76.9766 67.6094C77.3932 67.362 77.888 67.2383 78.4609 67.2383C78.5911 67.2383 78.7409 67.2546 78.9102 67.2871C79.0794 67.3132 79.1966 67.3424 79.2617 67.375ZM85.8438 67.4336V68.8203H80.1309V67.4336H85.8438ZM82.0645 64.8652H83.8711V75.3828C83.8711 75.7409 83.9264 76.0111 84.0371 76.1934C84.1478 76.3757 84.291 76.4961 84.4668 76.5547C84.6426 76.6133 84.8314 76.6426 85.0332 76.6426C85.1829 76.6426 85.3392 76.6296 85.502 76.6035C85.6712 76.571 85.7982 76.5449 85.8828 76.5254L85.8926 78C85.7493 78.0456 85.5605 78.0879 85.3262 78.127C85.0983 78.1725 84.8216 78.1953 84.4961 78.1953C84.0534 78.1953 83.6465 78.1074 83.2754 77.9316C82.9043 77.7559 82.6081 77.4629 82.3867 77.0527C82.1719 76.6361 82.0645 76.0762 82.0645 75.373V64.8652Z"
                fill="white"
              />
              <defs>
                <linearGradient
                  id="studioBadgeGradient"
                  x1="6.64953"
                  y1="0"
                  x2="96.3505"
                  y2="104"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#0E2FD7" />
                  <stop offset="1" stopColor="#627AF6" />
                </linearGradient>
              </defs>
            </svg>

       
            <svg
              className="studio-dashed-line"
              width="60"
              height="301"
              viewBox="0 0 60 301"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M59 1.01723C39.6667 0.51723 1 10.7172 1 55.5172V300.517"
                stroke="#0E2FD7"
                strokeWidth="2"
                strokeDasharray="14 14"
              />
            </svg>

            <div className="studio-tag">
              <img src="/assets/images/Hero/background-removed.png" alt="Background removed" />
            </div>
          </div>

          <div className="studio-right">
            <span className="section-tag">We're your virtual</span>
            <h2>
              Photo Editing and <span className="text-primary">Design Studio</span>
            </h2>
            <p>
              Professional photo editing services for e-commerce, product, apparel,
              headshot, and portrait photography. We're available 24/7, with
              turnarounds in as little as six hours.
            </p>

            <div className="studio-features">
              {features.map((feature, index) => (
                <div className="studio-feature" key={index}>
                  <div className="studio-feature-icon">{feature.icon}</div>
                  <div>
                    <h4>{feature.title}</h4>
                    <p>{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="studio-price-box">
              <div className="studio-price-left">
                <span className="studio-price-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2C12 2 17 5 17 11C17 13.5 16 15.5 14.5 17L14.5 20L9.5 20L9.5 17C8 15.5 7 13.5 7 11C7 5 12 2 12 2Z"
                      stroke="#FFFFFF"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="10" r="1.8" stroke="#FFFFFF" strokeWidth="1.4" />
                  </svg>
                </span>
                <div>
                  <span className="studio-price-label">STARTING AT</span>
                  <strong>$0.25</strong>
                </div>
              </div>
              <ul className="studio-price-list">
                <li>
                  <span className="studio-check-icon">✓</span> No Setup Fee
                </li>
                <li>
                  <span className="studio-check-icon">✓</span> Bulk Discounts
                </li>
                <li>
                  <span className="studio-check-icon">✓</span> Satisfaction Guaranteed
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

   
      <section className="services-grid-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">We're your virtual</span>
            <h2>
              Professional image editing services to grow your{" "}
              <span className="text-primary">business</span>
            </h2>
            <p>
              From simple clipping paths to advanced photo retouching, we provide
              all the image solution you need.
            </p>
          </div>

       
          <div id="home-services-grid">
            {services.map((service) => (
              <div className="service-card" key={service.id}>
                
              
                <div className="service-compare">
                  <BeforeAfter
                    beforeImage={service.before}
                    afterImage={service.after}
                  />
                </div>
                
           
                <h4>{service.title}</h4>
                <p>{service.desc}</p>
                <Link to={`/services/${service.id}`} className="service-link">
                  Learn More →
                </Link>
                
              </div>
            ))}
          </div>

          <div className="section-cta">
            <Link to="/services" className="btn btn-primary">
              View All Services →
            </Link>
          </div>
        </div>
      </section>

     

    <WhyChooseUs />
    <Testimonials />
    <PerfectForEveryone />
    <PriceCalculator />
    <Faq />



      
    </main>
  );
};

export default Home;