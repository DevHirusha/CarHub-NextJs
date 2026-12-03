"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import {
  FaCar,
  FaRocket,
  FaMapMarkerAlt,
  FaCalendarCheck,
  FaHeart,
  FaStar,
  FaMagic,
  FaGem,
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
    <div className="fixed bottom-4 left-0 w-full z-[9999] pointer-events-none overflow-visible">
      <div className="car-animation relative">
        {/* Speech Bubble */}
        <div className="speech-bubble absolute bottom-[45px] left-0 flex items-center gap-2">
          <div className="bubble-icon">
            <CurrentIcon size={17} />
          </div>

          <span key={messageIndex} className="bubble-text">
            {messages[messageIndex].text}
          </span>

          <div className="bubble-tail" />
        </div>

        {/* Speed Lines */}
        <div className="speed-lines">
          <span />
          <span />
          <span />
        </div>

        {/* Cartoon Car */}
        <Image
          src="/cartoon-car.png"
          alt="HIRU Cartoon Car"
          width={150}
          height={85}
          priority
          className="car-image"
        />

        {/* Car Shadow */}
        <div className="car-shadow" />

        {/* Sparkle Icons */}
        <div className="sparkle sparkle-one">
          <FaStar />
        </div>

        <div className="sparkle sparkle-two">
          <FaGem />
        </div>

        <div className="sparkle sparkle-three">
          <FaMagic />
        </div>
      </div>

      <style jsx>{`
        /* Main Car Animation */
        .car-animation {
          width: 150px;
          animation: drive 14s linear infinite;
          will-change: transform;
        }

        @keyframes drive {
          from {
            transform: translateX(-180px);
          }

          to {
            transform: translateX(calc(100vw + 180px));
          }
        }

        /* Car Image */
        .car-image {
          width: 150px;
          height: 85px;
          object-fit: contain;
          position: relative;
          z-index: 3;
          animation: carBounce 0.5s ease-in-out infinite alternate;
        }

        @keyframes carBounce {
          from {
            transform: translateY(0);
          }

          to {
            transform: translateY(-3px);
          }
        }

        /* Speech Bubble */
        .speech-bubble {
          background: white;
          border: 1px solid #dcfce7;
          border-radius: 18px;
          padding: 11px 17px;
          white-space: nowrap;
          box-shadow: 0 8px 25px rgba(22, 163, 74, 0.15);
          z-index: 5;
          animation: bubbleFloat 2s ease-in-out infinite;
        }

        /* Bubble Icon */
        .bubble-icon {
          width: 29px;
          height: 29px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #dcfce7;
          color: #16a34a;
          flex-shrink: 0;
        }

        /* Bubble Text */
        .bubble-text {
          color: #15803d;
          font-size: 13px;
          font-weight: 800;
          animation: textEnter 0.4s ease both;
        }

        @keyframes textEnter {
          from {
            opacity: 0;
            transform: translateY(5px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Bubble Tail */
        .bubble-tail {
          position: absolute;
          bottom: -7px;
          left: 25px;
          width: 14px;
          height: 14px;
          background: white;
          border-right: 1px solid #dcfce7;
          border-bottom: 1px solid #dcfce7;
          transform: rotate(45deg);
        }

        /* Bubble Floating Animation */
        @keyframes bubbleFloat {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-5px);
          }
        }

        /* Speed Lines */
        .speed-lines {
          position: absolute;
          left: -25px;
          top: 35px;
          display: flex;
          flex-direction: column;
          gap: 5px;
          z-index: 1;
        }

        .speed-lines span {
          display: block;
          height: 3px;
          border-radius: 10px;
          background: #16a34a;
          animation: speed 0.7s linear infinite;
        }

        .speed-lines span:nth-child(1) {
          width: 20px;
        }

        .speed-lines span:nth-child(2) {
          width: 32px;
          animation-delay: 0.15s;
        }

        .speed-lines span:nth-child(3) {
          width: 15px;
          animation-delay: 0.3s;
        }

        @keyframes speed {
          from {
            opacity: 0;
            transform: translateX(10px);
          }

          to {
            opacity: 0.8;
            transform: translateX(-12px);
          }
        }

        /* Car Shadow */
        .car-shadow {
          position: absolute;
          width: 110px;
          height: 10px;
          background: rgba(22, 163, 74, 0.15);
          filter: blur(7px);
          border-radius: 50%;
          bottom: 1px;
          left: 20px;
          z-index: 1;
        }

        /* Sparkle Icons */
        .sparkle {
          position: absolute;
          color: #16a34a;
          z-index: 4;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: sparkle 1.8s ease-in-out infinite;
        }

        .sparkle-one {
          top: 5px;
          right: 5px;
          font-size: 17px;
        }

        .sparkle-two {
          top: 35px;
          right: -15px;
          font-size: 14px;
          animation-delay: 0.5s;
        }

        .sparkle-three {
          top: 10px;
          left: 35px;
          font-size: 13px;
          animation-delay: 0.9s;
        }

        @keyframes sparkle {
          0%,
          100% {
            opacity: 0.2;
            transform: scale(0.7) rotate(0deg);
          }

          50% {
            opacity: 1;
            transform: scale(1.2) rotate(45deg);
          }
        }

        /* Mobile Responsive */
        @media (max-width: 480px) {
          .speech-bubble {
            padding: 8px 12px;
            border-radius: 14px;
            bottom: 75px;
          }

          .bubble-text {
            font-size: 11px;
          }

          .bubble-icon {
            width: 25px;
            height: 25px;
          }
        }

        /* Reduced Motion Accessibility */
        @media (prefers-reduced-motion: reduce) {
          .car-animation,
          .car-image,
          .speech-bubble,
          .bubble-text,
          .speed-lines span,
          .sparkle {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
