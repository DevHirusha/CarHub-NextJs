"use client";

import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa6";

const faqs = [
  {
    question: "How can I book a car with HIRU?",
    answer:
      "You can easily book a car by exploring our vehicle catalogue, selecting your preferred vehicle, choosing your rental dates, and contacting our team to confirm your booking.",
  },
  {
    question: "What documents do I need to rent a car?",
    answer:
      "You generally need a valid driving licence and a valid form of identification. Additional documents may be required depending on the vehicle and rental conditions.",
  },
  {
    question: "Can I cancel or modify my reservation?",
    answer:
      "Yes, you can request changes or cancellations by contacting our support team. Cancellation charges and conditions may depend on your booking agreement.",
  },
  {
    question: "Are there any additional rental charges?",
    answer:
      "Rental charges may vary depending on the selected vehicle, rental duration, mileage limits, insurance coverage, and other applicable services. All applicable charges should be confirmed before booking.",
  },
  {
    question: "Can I rent a car for multiple days?",
    answer:
      "Yes! HIRU offers flexible rental options depending on vehicle availability. You can request daily, weekly, or longer rental periods.",
  },
  {
    question: "Is insurance included in the rental price?",
    answer:
      "Insurance coverage depends on the selected vehicle and rental agreement. Please contact our team to confirm the available insurance options.",
  },
  {
    question: "Can I choose a specific car model?",
    answer:
      "Yes, you can browse our available vehicles and request your preferred make and model. Reservations are subject to availability.",
  },
  {
    question: "How can I contact HIRU customer support?",
    answer:
      "You can reach our team through the contact information provided on our website. We are happy to assist you with bookings and rental inquiries.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        <div className="faq-heading">
          <span className="faq-label">GOT QUESTIONS?</span>

          <h2>
            Frequently Asked <span>Questions</span>
          </h2>

          <p>
            Everything you need to know about renting your dream car with HIRU.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div className={`faq-item ${isOpen ? "active" : ""}`} key={index}>
                <button
                  className="faq-question"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span>
                    <span className="faq-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {faq.question}
                  </span>

                  <span className="faq-toggle">
                    {isOpen ? <FaMinus /> : <FaPlus />}
                  </span>
                </button>

                <div className={`faq-answer ${isOpen ? "show" : ""}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="faq-bottom">
          <p>Still have questions?</p>
          <a href="/contact">Contact Our Team</a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
