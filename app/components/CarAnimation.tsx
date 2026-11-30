"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  FaCar,
  FaRocket,
  FaMapMarkerAlt,
  FaCalendarCheck,
  FaHeart,
} from "react-icons/fa";

const messages = [
  { text: "Vroom Vroom!", icon: FaCar },
  { text: "Let's Go!", icon: FaRocket },
  { text: "Need a Ride?", icon: FaMapMarkerAlt },
  { text: "Book Your Car!", icon: FaCalendarCheck },
  { text: "Drive Safe!", icon: FaHeart },
];

export default function CarAnimation() {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2400);

    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = messages[messageIndex].icon;

  return (
    <div className="fixed bottom-4 left-0 w-full overflow-visible z-[9999] pointer-events-none">
      <div className="relative car-animation">
        {/* Speech Bubble */}
        <div className="absolute bottom-[40px] left-2 z-50 flex items-center gap-2  px-5 py-3  animate-bounce">
          <CurrentIcon className="text-green-600 text-lg shrink-0" />

          <span className="text-sm font-extrabold text-green-700 whitespace-nowrap">
            {messages[messageIndex].text}
          </span>
        </div>

        {/* Cartoon Car */}
        <Image
          src="/cartoon-car.png"
          alt="Cartoon Car"
          width={140}
          height={80}
          className="object-contain"
          priority
        />
      </div>

      <style jsx>{`
        .car-animation {
          width: 140px;
          animation: drive 12s linear infinite;
        }

        @keyframes drive {
          from {
            transform: translateX(-150px);
          }

          to {
            transform: translateX(100vw);
          }
        }
      `}</style>
    </div>
  );
}
