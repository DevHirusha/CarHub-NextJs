import {
  FaLocationDot,
  FaMapLocationDot,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

const ContactMap = () => {
  const mapLocation = "Colombo 03, Sri Lanka";

  return (
    <section className="contact-map-section">
      <div className="contact-map-container">
        <div className="contact-map-header">
          <div>
            <span className="contact-map-label">
              <FaLocationDot />
              FIND OUR LOCATION
            </span>

            <h2>
              Visit <span>Our Office</span>
            </h2>

            <p>
              Have questions or need assistance? Visit our office. We would love
              to help you find the perfect ride.
            </p>
          </div>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapLocation)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-map-directions"
          >
            Get Directions
            <FaArrowUpRightFromSquare />
          </a>
        </div>

        <div className="contact-map-wrapper">
          <iframe
            title="HIRU Car Rental Office Location"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(mapLocation)}&output=embed`}
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />

          <div className="contact-map-location">
            <div className="contact-map-location-icon">
              <FaMapLocationDot />
            </div>

            <div>
              <h3>HIRU Car Rental</h3>
              <p>{mapLocation}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactMap;
