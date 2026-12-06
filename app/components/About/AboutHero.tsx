import Image from "next/image";
import { FaArrowRight, FaCarSide } from "react-icons/fa6";
import Link from "next/link";

const AboutHero = () => {
  return (
    <section className="about-hero">
      <div className="about-hero-container">
        {/* Left Content */}
        <div className="about-hero-content">
          <div className="about-hero-badge">
            <FaCarSide />
            About HIRU Car Rental
          </div>

          <h1 className="about-hero-title">
            Your Journey,
            <span>Our Priority.</span>
          </h1>

          <p className="about-hero-description">
            Discover a better way to travel with HIRU. We make car rentals
            simple, convenient, and affordable, helping you enjoy every journey
            with comfort and confidence.
          </p>

          <div className="about-hero-buttons">
            <Link href="/explore" className="about-btn-primary">
              Explore Cars
              <FaArrowRight />
            </Link>

            <Link href="/contact" className="about-btn-secondary">
              Contact Us
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="about-hero-image-wrapper">
          <Image
            src="/hero.png"
            alt="HIRU Premium Car Rental"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 55vw"
            className="about-car-img"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
