import { FaPhone, FaEnvelope, FaLocationDot, FaClock } from "react-icons/fa6";

const contactDetails = [
  {
    icon: FaPhone,
    title: "Phone Number",
    value: "+94 70 444 5555",
    description: "Mon - Sun: 8:00 AM - 10:00 PM",
    link: "tel:+94704445555",
  },
  {
    icon: FaEnvelope,
    title: "Email Address",
    value: "carrental@gmail.com",
    description: "We reply within 24 hours",
    link: "mailto:carrental@gmail.com",
  },
  {
    icon: FaLocationDot,
    title: "Office Address",
    value: "123 Galle Road, Colombo 03",
    description: "Sri Lanka",
    link: "https://maps.google.com/?q=Colombo+03+Sri+Lanka",
  },
  {
    icon: FaClock,
    title: "Working Hours",
    value: "Monday - Sunday",
    description: "8:00 AM - 10:00 PM",
    link: null,
  },
];

const ContactInfo = () => {
  return (
    <section className="contact-info-section">
      <div className="contact-info-container">
        <div className="contact-info-grid">
          {contactDetails.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="contact-info-card" key={index}>
                <div className="contact-info-icon">
                  <Icon />
                </div>

                <div className="contact-info-content">
                  <h3>{item.title}</h3>

                  {item.link ? (
                    <a
                      href={item.link}
                      target={
                        item.link.startsWith("https") ? "_blank" : undefined
                      }
                      rel={
                        item.link.startsWith("https")
                          ? "noopener noreferrer"
                          : undefined
                      }
                    >
                      {item.value}
                    </a>
                  ) : (
                    <strong>{item.value}</strong>
                  )}

                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
