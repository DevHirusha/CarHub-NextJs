import Image from "next/image";
import Link from "next/link";

import {
  FaHouse,
  FaChevronRight,
  FaCarSide,
  FaArrowRight,
  FaPhone,
} from "react-icons/fa6";

const ContactHero = () => {
  return (
    <section className="contact-hero">
      <div className="contact-hero__container">
        {/* Left Content */}
        <div className="contact-hero__content">
          {/* Breadcrumb */}
          <div className="contact-hero__breadcrumb">
            <Link href="/">
              <FaHouse />
              Home
            </Link>

            <FaChevronRight />

            <span>Contact Us</span>
          </div>

          {/* Badge */}
          <span className="contact-hero__badge">
            <FaCarSide />
            WE'RE HERE TO HELP
          </span>

          {/* Heading */}
          <h1>
            Let's Talk About
            <br />
            Your Next <span>Journey.</span>
          </h1>

          <p>
            Have questions or need assistance with your car rental? We're here
            to help you find the perfect ride and make your journey smooth and
            enjoyable.
          </p>

          {/* Buttons */}
          <div className="contact-hero__buttons">
            <a href="#contact-form" className="contact-primary-btn">
              Get In Touch
              <FaArrowRight />
            </a>

            <a href="tel:+94112345678" className="contact-secondary-btn">
              <FaPhone />
              Call Us Now
            </a>
          </div>
        </div>

        {/* Right Visual */}
        <div className="contact-hero__visual">
          <div className="contact-hero__circle"></div>

          <div className="contact-hero__car">
            <Image
              src="/contact-hero.png"
              alt="HIRU Car Rental"
              width={650}
              height={400}
              priority
              className="contact-hero__car-image"
            />
          </div>

          {/* Floating Card */}
          <div className="contact-hero__floating-card">
            <div className="contact-status-icon">
              <FaCarSide />
            </div>

            <div>
              <strong>We're Ready to Help</strong>
              <small>Let's make your journey easier.</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
