import { FaCar, FaUsers, FaRoad } from "react-icons/fa6";

const AboutContent = () => {
  return (
    <section className="about-content-section padding-x padding-y bg-white">
      <div className="max-width grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-green-600 font-bold uppercase tracking-widest text-sm">
            Who We Are
          </p>

          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-4 leading-tight">
            Making Every Journey
            <span className="text-green-600"> Special.</span>
          </h2>

          <p className="mt-6 text-gray-600 leading-8">
            HIRU Car Rental is designed to make finding and renting your perfect
            vehicle easier than ever. Whether you are planning a family trip, a
            business journey, or a weekend adventure, we help you find a vehicle
            that matches your needs.
          </p>

          <p className="mt-4 text-gray-600 leading-8">
            Our goal is to provide a smooth and convenient car rental experience
            through a simple booking process and a diverse selection of
            vehicles.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5">
          {[
            {
              icon: <FaCar />,
              title: "Vehicle Choices",
              description: "Explore different types of vehicles.",
            },
            {
              icon: <FaUsers />,
              title: "Customer First",
              description: "Your satisfaction matters to us.",
            },
            {
              icon: <FaRoad />,
              title: "Easy Journey",
              description: "Enjoy a convenient rental experience.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className={`about-feature-card p-7 rounded-3xl bg-[#ffffff]  hover:shadow-lg transition-all ${
                index === 2 ? "col-span-2" : ""
              }`}
            >
              <div className="about-feature-icon text-green-600 text-3xl mb-5">
                {item.icon}
              </div>
              <h3 className="font-bold text-gray-900 text-lg">{item.title}</h3>
              <p className="text-gray-500 mt-2 text-sm leading-6">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutContent;
