"use client";

import Image from "next/image";
import {
  FaCar,
  FaLocationDot,
  FaCalendarDays,
  FaMagnifyingGlass,
  FaGooglePlay,
  FaApple,
  FaArrowRight,
} from "react-icons/fa6";

const Hero = () => {
  const handleScroll = () => {
    document.getElementById("discover")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="hero" aria-labelledby="hero-heading">
      {/* Background Video */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        >
          <source src="/videos/Hero_Video.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Background Overlay */}
      <div className="hero__overlay" />

      {/* Main Hero */}
      <div className="hero__container">
        {/* Left Content */}
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Premium Car Rental Service
          </div>

          <h1 id="hero-heading" className="hero__title">
            Find, Book & Rent
            <br />
            Your Dream Car
            <br />
            <span className="hero__highlight">Quickly & Easily.</span>
          </h1>

          <p className="hero__subtitle">
            Discover the perfect ride for every journey. Explore premium
            vehicles, compare prices, and book your dream car with just a few
            clicks.
          </p>

          {/* Download Buttons */}
          <div className="hero__actions">
            <a
              href="#"
              className="store-button store-button--google"
              aria-label="Get it on Google Play"
            >
              <FaGooglePlay className="store-button__icon" />

              <span>
                <small>GET IT ON</small>
                <strong>Google Play</strong>
              </span>
            </a>

            <a
              href="#"
              className="store-button store-button--apple"
              aria-label="Download on the App Store"
            >
              <FaApple className="store-button__icon store-button__apple" />

              <span>
                <small>Download on the</small>
                <strong>App Store</strong>
              </span>
            </a>
          </div>

          {/* Trust Information */}
          <div className="hero__trust">
            <div className="hero__trust-item">
              <strong>500+</strong>
              <span>Premium Cars</span>
            </div>

            <div className="hero__trust-divider" />

            <div className="hero__trust-item">
              <strong>1000+</strong>
              <span>Happy Customers</span>
            </div>

            <div className="hero__trust-divider" />

            <div className="hero__trust-item">
              <strong>24/7</strong>
              <span>Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
