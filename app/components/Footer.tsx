"use client";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaCar,
  FaHeart,
  FaRegCopyright,
} from "react-icons/fa";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";

const Footer = () => {
  const currentYear = 2026;

  return (
    <footer className="footer">
      <div className="footer__container">
        {/* Brand */}
        <div className="footer__brand">
          <Link href="/" className="footer__logo">
            <FaCar className="text-primary-blue text-3xl" />
            <span>
              Car<span className="text-primary-blue">Rental</span>
            </span>
          </Link>

          <p className="footer__description">
            Your journey starts here. Discover, book, and enjoy the freedom of
            driving with our trusted car rental service.
          </p>

          <div className="footer__socials">
            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href="#" aria-label="GitHub">
              <FaGithub />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer__column">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/explore">Explore Cars</Link>
            </li>
            <li>
              <Link href="/services">Services</Link>
            </li>
            <li>
              <Link href="/contact">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer__column">
          <h3>Support</h3>
          <ul>
            <li>
              <Link href="/faq">FAQs</Link>
            </li>
            <li>
              <Link href="/terms">Terms & Conditions</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/help">Help Center</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer__column footer__contact">
          <h3>Get In Touch</h3>

          <p>
            <MdLocationOn />
            Sri Lanka
          </p>

          <p>
            <MdPhone />
            +94 70 444 5555
          </p>

          <p>
            <MdEmail />
            carrental@gmail.com
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <p className="flex items-center gap-1">
          <FaRegCopyright />
          {currentYear} CarRental. All rights reserved.
        </p>

        <p className="flex items-center gap-1">
          Designed & Developed with
          <FaHeart className="text-red-500 mx-1" />
          by{" "}
          <span className="text-white font-semibold">
            Hirusha Dilshan Alwis
          </span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
