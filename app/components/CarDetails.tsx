"use client";

import { useEffect } from "react";
import Image from "next/image";
import type { CarProps } from "@/types";
import { calculateCarRent, getCarImage } from "@/utils";
import { FaXmark, FaCar, FaGear, FaRoad, FaGasPump } from "react-icons/fa6";

interface CarDetailsProps {
  car: CarProps;
  isOpen: boolean;
  onClose: () => void;
}

const CarDetails = ({ car, isOpen, onClose }: CarDetailsProps) => {
  // Escape-to-close + body scroll lock (must run before the early return)
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const {
    make,
    model,
    year,
    city_mpg,
    highway_mpg,
    combination_mpg,
    transmission,
    drive,
    fuel_type,
    cylinders,
    displacement,
    class: carClass,
  } = car;

  const carRent = calculateCarRent(city_mpg, year);
  const hasPrice = carRent !== "N/A" && carRent !== "0";

  const transmissionLabel =
    transmission === "a"
      ? "Automatic"
      : transmission === "m"
        ? "Manual"
        : transmission || "N/A";

  const keySpecs = [
    { label: "Transmission", value: transmissionLabel, icon: FaGear },
    { label: "Drive Type", value: drive?.toUpperCase() || "N/A", icon: FaRoad },
    { label: "Fuel Type", value: fuel_type || "N/A", icon: FaGasPump },
  ];

  const details = [
    { label: "City MPG", value: city_mpg ? `${city_mpg} MPG` : "N/A" },
    { label: "Highway MPG", value: highway_mpg ? `${highway_mpg} MPG` : "N/A" },
    {
      label: "Combined MPG",
      value: combination_mpg ? `${combination_mpg} MPG` : "N/A",
    },
    { label: "Cylinders", value: cylinders ? String(cylinders) : "N/A" },
    {
      label: "Displacement",
      value: displacement ? `${displacement} L` : "N/A",
    },
    { label: "Vehicle Class", value: carClass || "N/A" },
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/70 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="car-details-title"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl ring-1 ring-black/5 sm:rounded-3xl"
      >
        {/* ---------- Scrollable content ---------- */}
        <div className="min-h-0 flex-1 overflow-y-auto">
          {/* ---------- Dark hero ---------- */}
          <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 px-6 pb-7 pt-7 sm:px-8">
            {/* Ambient glow */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/25 blur-3xl" />
              <div className="absolute -left-20 bottom-0 h-52 w-52 rounded-full bg-teal-400/15 blur-3xl" />
            </div>

            <button
              onClick={onClose}
              aria-label="Close details"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 ring-1 ring-inset ring-white/20 backdrop-blur transition hover:bg-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <FaXmark className="text-base" />
            </button>

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300 ring-1 ring-inset ring-white/15">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Car Details
              </span>

              <h2
                id="car-details-title"
                className="mt-3 pr-10 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                {make} <span className="text-emerald-400">{model}</span>
              </h2>

              <p className="mt-1.5 text-sm text-slate-400">
                {year} Model
                {carClass ? ` · ${carClass}` : ""}
              </p>

              {/* Car stage */}
              <div className="relative mt-6 overflow-hidden rounded-2xl bg-gradient-to-b from-white to-slate-100 p-1 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.55)] ring-1 ring-white/20">
                <div className="relative h-44 w-full sm:h-56">
                  <Image
                    src={getCarImage(make)}
                    alt={`${make} ${model}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 704px"
                    className="object-contain p-3"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ---------- Body ---------- */}
          <div className="space-y-6 px-6 py-6 sm:px-8 sm:py-7">
            {/* Price */}
            <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-teal-50 p-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-700/70">
                  Estimated rental price
                </p>

                {hasPrice ? (
                  <p className="mt-1 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold tracking-tight text-emerald-800">
                      ${carRent}
                    </span>
                    <span className="text-sm font-medium text-emerald-700/70">
                      / day
                    </span>
                  </p>
                ) : (
                  <p className="mt-1 text-lg font-bold text-emerald-800">
                    Price unavailable
                  </p>
                )}
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                <FaCar className="text-xs" />
                Ready to drive
              </span>
            </div>

            {/* Key specs */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {keySpecs.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-emerald-200 hover:shadow-sm"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-inset ring-emerald-100">
                    <Icon className="text-sm" />
                  </div>

                  <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    {label}
                  </p>

                  <p className="mt-1 truncate text-sm font-bold capitalize text-slate-900">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            {/* Full specification list */}
            <div>
              <div className="mb-4 flex items-center gap-3">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-900">
                  Specifications
                </h3>
                <span className="h-px flex-1 bg-slate-200" />
              </div>

              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 rounded-2xl border border-slate-200 bg-slate-50/60 p-5 sm:grid-cols-3">
                {details.map((item) => (
                  <div key={item.label} className="min-w-0">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      {item.label}
                    </dt>
                    <dd className="mt-1 truncate text-sm font-semibold capitalize text-slate-900">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* ---------- Sticky footer ---------- */}
        <div className="border-t border-slate-200 bg-white px-6 py-4 sm:px-8">
          <button
            onClick={onClose}
            className="w-full rounded-xl bg-emerald-600 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
          >
            Close details
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
