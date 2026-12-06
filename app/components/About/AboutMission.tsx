import { FaBullseye, FaEye } from "react-icons/fa6";

const AboutMission = () => {
  return (
    <section className="about-mission-section padding-x padding-y bg-[#f5fbf6]">
      <div className="max-width">
        <div className="text-center mb-14">
          <p className="text-green-600 font-bold uppercase tracking-widest text-sm">
            Our Purpose
          </p>

          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-4">
            Mission & Vision
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Building a better and more convenient car rental experience for
            everyone.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="about-mission-card bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all">
            <div className="about-mission-icon w-16 h-16 flex items-center justify-center bg-green-100 text-green-600 rounded-2xl text-3xl">
              <FaBullseye />
            </div>

            <h3 className="text-2xl font-bold mt-7 text-gray-900">
              Our Mission
            </h3>

            <p className="text-gray-600 leading-8 mt-4">
              To make car rentals accessible, convenient, and reliable by
              providing customers with an easy way to discover and choose
              vehicles for their journeys.
            </p>
          </div>

          <div className="about-mission-card bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all">
            <div className="about-mission-icon w-16 h-16 flex items-center justify-center bg-green-100 text-green-600 rounded-2xl text-3xl">
              <FaEye />
            </div>

            <h3 className="text-2xl font-bold mt-7 text-gray-900">
              Our Vision
            </h3>

            <p className="text-gray-600 leading-8 mt-4">
              To become a trusted and recognized car rental platform, connecting
              people with the right vehicles and making every journey memorable.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMission;
