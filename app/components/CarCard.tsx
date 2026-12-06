"use client";

import Image from "next/image";
import { CarProps } from "@/types";
import { calculateCarRent, getCarImage } from "@/utils";
import { FaCar, FaRoad, FaGasPump, FaArrowRight } from "react-icons/fa";
import { useState } from "react";
import CarDetails from "./CarDetails";

interface CarCardProps {
  car: CarProps;
}

const CarCard = ({ car }: CarCardProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const { city_mpg, year, make, model, transmission, drive } = car;

  const carRent = calculateCarRent(city_mpg, year);

  const mpg = Number(city_mpg);
  const hasMpg = Number.isFinite(mpg) && mpg > 0;

  return (
    <>
      <div className="car-card">
        {/* Car Name */}
        <div className="car_card_content">
          <h2 className="car_card_content_title">
            {make} {model}
          </h2>
        </div>

        {/* Car Rent */}
        <p className="mt-6 flex text-[32px] font-extrabold">
          <span className="self-start text-[14px] font-semibold text-green-600">
            {carRent !== "N/A" ? `$${carRent}` : "Price unavailable"}
          </span>

          {carRent !== "N/A" && (
            <span className="self-end text-[14px] font-medium text-green-600">
              /day
            </span>
          )}
        </p>

        {/* Car Image */}
        <div className="relative my-4 h-48 w-full overflow-hidden rounded-xl bg-gradient-to-br from-gray-100 via-white to-gray-200">
          <Image
            src={getCarImage(make)}
            alt={`${make} ${model}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain p-3 transition-transform duration-500 hover:scale-110"
          />
        </div>

        {/* Car Details */}
        <div className="mt-2 flex w-full justify-between text-gray-500">
          <div className="flex flex-col items-center justify-center gap-2">
            <FaCar className="text-xl" />
            <p className="text-[14px]">
              {transmission === "a"
                ? "Automatic"
                : transmission === "m"
                  ? "Manual"
                  : "N/A"}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-2">
            <FaRoad className="text-xl" />
            <p className="text-[14px]">{drive?.toUpperCase() || "N/A"}</p>
          </div>

          <div className="flex flex-col items-center justify-center gap-2">
            <FaGasPump className="text-xl" />
            <p className="text-[14px]">{hasMpg ? `${mpg} MPG` : "N/A"}</p>
          </div>
        </div>

        {/* View Button */}
        <div className="mt-auto flex w-full justify-end pt-4">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-green-600 transition-all duration-300 hover:bg-green-50 hover:text-green-700"
          >
            View Details
            <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Car Details Modal - Outside Car Card */}
      <CarDetails car={car} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

export default CarCard;
