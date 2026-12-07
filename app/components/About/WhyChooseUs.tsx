import {
  FaCarSide,
  FaWallet,
  FaCalendarCheck,
  FaHeadset,
  FaShieldHalved,
  FaMagnifyingGlass,
} from "react-icons/fa6";

const features = [
  {
    icon: <FaCarSide />,
    title: "Wide Vehicle Selection",
    description:
      "Explore a variety of vehicles to find the perfect match for your journey.",
  },
  {
    icon: <FaWallet />,
    title: "Affordable Options",
    description:
      "Discover vehicles with pricing options that suit your budget.",
  },
  {
    icon: <FaCalendarCheck />,
    title: "Easy Booking",
    description:
      "Find your preferred vehicle through a simple and convenient process.",
  },
  {
    icon: <FaHeadset />,
    title: "Customer Support",
    description:
      "Get assistance whenever you need help with your rental experience.",
  },
  {
    icon: <FaShieldHalved />,
    title: "Reliable Experience",
    description:
      "Enjoy a platform designed with convenience and confidence in mind.",
  },
  {
    icon: <FaMagnifyingGlass />,
    title: "Easy Car Discovery",
    description:
      "Search and filter vehicles to quickly find what you are looking for.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why-choose-section padding-x padding-y bg-white">
      <div className="max-width">
        <div className="text-center mb-14">
          <p className="text-green-600 font-bold uppercase tracking-widest text-sm">
            Why HIRU
          </p>

          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-200 mt-4">
            Why Choose Us?
          </h2>

          <p className="text-gray-400 mt-10 max-w-2xl mx-auto">
            Everything you need for a smooth and convenient car rental
            experience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {features.map((feature, index) => (
            <div
              key={index}
              className="why-choose-card group p-8 rounded-3xl border border-green-600 hover:border-green-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="why-choose-icon w-14 h-14 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center text-2xl group-hover:bg-green-600 group-hover:text-white transition-all">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold text-green-600 mt-6">
                {feature.title}
              </h3>

              <p className="text-gray-400 leading-7 mt-3">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
