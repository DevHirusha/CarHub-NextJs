import Link from "next/link";
import { FaArrowRight, FaCarSide } from "react-icons/fa6";

const AboutCTA = () => {
  return (
    <section className="about-cta-section padding-x padding-y bg-white">
      <div className="max-width">
        <div className="about-cta-card relative overflow-hidden bg-green-600 rounded-[35px] p-10 md:p-16 text-center">
          <div className="about-cta-circle about-cta-circle-one absolute w-72 h-72 bg-white/10 rounded-full -top-32 -right-20" />
          <div className="about-cta-circle about-cta-circle-two absolute w-72 h-72 bg-white/10 rounded-full -bottom-40 -left-20" />

          <div className="relative z-10">
            <FaCarSide className="about-cta-icon text-white text-5xl mx-auto mb-6" />

            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
              Ready for Your Next Journey?
            </h2>

            <p className="text-green-50 mt-5 max-w-2xl mx-auto leading-8">
              Find the perfect car for your next adventure. Start exploring our
              vehicle collection today!
            </p>

            <Link
              href="/explore"
              className="about-cta-button inline-flex items-center gap-3 mt-9 bg-white text-green-700 px-8 py-4 rounded-xl font-bold hover:bg-green-50 hover:scale-105 transition-all shadow-lg"
            >
              Explore Our Cars
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCTA;
