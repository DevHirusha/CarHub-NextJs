"use client";

import Image from "next/image";

const brands = [
  { name: "Toyota", image: "/brands/Toyota.png" },
  { name: "Honda", image: "/brands/Honda.png" },
  { name: "BMW", image: "/brands/BMW.png" },
  { name: "Mercedes-Benz", image: "/brands/Benz.png" },
  { name: "Audi", image: "/brands/Audi.png" },
  { name: "Nissan", image: "/brands/Nissan.png" },
  { name: "Ford", image: "/brands/Ford.png" },
  { name: "Volkswagen", image: "/brands/Volkswagen.png" },
];

const VehicleBrands = () => {
  return (
    <section className="brands-section">
      <div className="brands-heading">
        <span>OUR PARTNERS</span>
        <h2>Popular Vehicle Brands</h2>
        <p>Explore vehicles from the world's leading brands.</p>
      </div>

      <div className="brands-marquee">
        <div className="brands-track">
          {[...brands, ...brands].map((brand, index) => (
            <div className="brand-item" key={`${brand.name}-${index}`}>
              <Image
                src={brand.image}
                alt={`${brand.name} logo`}
                width={120}
                height={65}
                className="brand-logo"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VehicleBrands;
