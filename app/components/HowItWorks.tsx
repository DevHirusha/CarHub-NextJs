import {
  FaCarSide,
  FaCalendarCheck,
  FaGasPump,
  FaLeaf,
  FaLocationDot,
  FaKey,
} from "react-icons/fa6";

const rentalTips = [
  {
    icon: FaCarSide,
    title: "Book now, enjoy the flexibility",
    description: (
      <>
        Choose your preferred vehicle and book with confidence. Enjoy flexible
        rental options that make changing your travel plans easier.
      </>
    ),
  },
  {
    icon: FaCalendarCheck,
    title: "Rent a car for longer periods",
    description:
      "Planning a long journey? Explore our monthly rental options and enjoy convenient pricing for extended bookings.",
  },
  {
    icon: FaGasPump,
    title: "Compare fuel options",
    description:
      "Choose the right fuel policy for your journey. Compare available options and make your rental experience more affordable.",
  },
  {
    icon: FaKey,
    title: "Enjoy a hassle-free experience",
    description:
      "Skip unnecessary complications with a simple booking process. Get ready to pick up your car and start your journey.",
  },
  {
    icon: FaLeaf,
    title: "Go greener",
    description:
      "Explore fuel-efficient and electric vehicle options to reduce your environmental impact while travelling.",
  },
  {
    icon: FaLocationDot,
    title: "Explore more locations",
    description:
      "Find convenient vehicle collection locations and discover the best rental options for your destination.",
  },
];

const HowItWorks = () => {
  return (
    <section className="rental-tips-section">
      <div className="rental-tips-container">
        <div className="rental-tips-header">
          <span className="rental-tips-label">SMART RENTAL GUIDE</span>

          <h2>
            How to find the best <span>car rental deal</span>
          </h2>

          <p>
            Finding the perfect rental car doesn't have to be complicated.
            Follow these simple tips to compare options, save money, and enjoy a
            smooth journey with HIRU Car Rental.
          </p>
        </div>

        <div className="rental-tips-grid">
          {rentalTips.map((tip, index) => {
            const Icon = tip.icon;

            return (
              <div className="rental-tip-item" key={index}>
                <div className="rental-tip-icon">
                  <Icon />
                </div>

                <div className="rental-tip-content">
                  <h3>{tip.title}</h3>
                  <p>{tip.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
