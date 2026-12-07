"use client";

import { useState, type FormEvent } from "react";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaList,
  FaMessage,
  FaPaperPlane,
  FaCarSide,
  FaCheck,
} from "react-icons/fa6";

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <section className="contact-form-section" id="contact-form">
      <div className="contact-form-container">
        <div className="contact-form-wrapper">
          {/* Left Side - Form */}
          <div className="contact-form-content">
            <span className="contact-form-label">SEND US A MESSAGE</span>

            <h2>
              Get In Touch <span>With Us</span>
            </h2>

            <p className="contact-form-description">
              Have a question or need help with your booking? Fill out the form
              below and we'll get back to you as soon as possible.
            </p>

            {submitted && (
              <div className="contact-success-message">
                <FaCheck />
                Thank you! Your message has been submitted.
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-form-grid">
                {/* Full Name */}
                <div className="contact-input-group">
                  <label htmlFor="contact-name">Full Name</label>

                  <div className="contact-input-wrapper">
                    <FaUser />

                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="contact-input-group">
                  <label htmlFor="contact-email">Email Address</label>

                  <div className="contact-input-wrapper">
                    <FaEnvelope />

                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="contact-input-group">
                  <label htmlFor="contact-phone">Phone Number</label>

                  <div className="contact-input-wrapper">
                    <FaPhone />

                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      placeholder="+94 7X XXX XXXX"
                      required
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="contact-input-group">
                  <label htmlFor="contact-subject">Subject</label>

                  <div className="contact-input-wrapper">
                    <FaList />

                    <select
                      id="contact-subject"
                      name="subject"
                      defaultValue=""
                      required
                    >
                      <option value="" disabled>
                        Select a subject
                      </option>
                      <option value="car-rental">Car Rental Inquiry</option>
                      <option value="booking">Booking Assistance</option>
                      <option value="pricing">Pricing & Payments</option>
                      <option value="other">Other Inquiry</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="contact-input-group contact-message-group">
                  <label htmlFor="contact-message">Your Message</label>

                  <div className="contact-input-wrapper contact-textarea-wrapper">
                    <FaMessage />

                    <textarea
                      id="contact-message"
                      name="message"
                      placeholder="Tell us how we can help you..."
                      rows={5}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button type="submit" className="contact-submit-btn">
                Send Message
                <FaPaperPlane />
              </button>
            </form>
          </div>

          {/* Right Side - Visual */}
          <div className="contact-form-visual">
            <div className="contact-visual-background"></div>

            <div className="contact-visual-content">
              <span className="contact-visual-badge">
                <FaCarSide />
                HIRU CAR RENTAL
              </span>

              <h3>
                Your Journey,
                <br />
                Our <span>Priority.</span>
              </h3>

              <p>
                We're committed to making every journey comfortable, convenient
                and memorable.
              </p>
            </div>

            <div className="contact-visual-car">
              <FaCarSide />
            </div>

            <div className="contact-visual-bottom">
              <FaCheck />
              <span>We're always happy to help you!</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
