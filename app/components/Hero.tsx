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
      {/* Background Decorations */}
      <div className="hero__bg-shape-1" />
      <div className="hero__bg-shape-2" />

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

        {/* Right Side Car Image */}
        <div className="hero__image-container">
          <div className="hero__image-glow" />

          <Image
            src="/hero.png"
            alt="Premium sports car available for rent"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 60vw"
            className="hero__image"
          />
        </div>
      </div>

      {/* Search Bar */}
      <div className="hero__search-bar-container" id="discover">
        <div className="search-bar">
          {/* Location */}
          <div className="search-bar__input-group">
            <FaLocationDot className="search-bar__icon" />

            <div className="search-bar__text">
              <label className="search-bar__label">Pick-up Location</label>

              <input
                type="text"
                placeholder="Enter your location"
                className="search-bar__value"
              />
            </div>
          </div>

          {/* Pickup Date */}
          <div className="search-bar__input-group">
            <FaCalendarDays className="search-bar__icon" />

            <div className="search-bar__text">
              <label className="search-bar__label">Pick-up Date</label>

              <input type="date" className="search-bar__value" />
            </div>
          </div>

          {/* Return Date */}
          <div className="search-bar__input-group">
            <FaCalendarDays className="search-bar__icon" />

            <div className="search-bar__text">
              <label className="search-bar__label">Return Date</label>

              <input type="date" className="search-bar__value" />
            </div>
          </div>

          {/* Search Button */}
          <button className="search-btn" onClick={handleScroll}>
            <FaMagnifyingGlass />
            Search Cars
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
