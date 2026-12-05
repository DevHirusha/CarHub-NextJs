import { Suspense } from "react";
import { connection } from "next/server";

import CarCard from "../components/CarCard";
import SearchBar from "../components/SearchBar";

import { fetchCars } from "@/utils";

interface ExplorePageProps {
  searchParams: Promise<{
    manufacturer?: string;
    year?: string;
    fuel?: string;
    model?: string;
  }>;
}

async function CarCatalogue({ searchParams }: ExplorePageProps) {
  await connection();

  const params = await searchParams;

  const allCars = await fetchCars({
    manufacturer: params.manufacturer,
    year: params.year,
    fuel: params.fuel,
    model: params.model,
  });

  return (
    <div
      className="padding-x padding-y max-width"
      id="discover"
      style={{ paddingTop: "80px" }}
    >
      <div className="home__text-container">
        <h1 className="text-4xl font-extrabold">
          Car <span>Catalogue</span>
        </h1>

        <p>Explore our collection of cars and find your perfect ride.</p>

        <div className="catalogue-underline"></div>
      </div>

      <div className="home__filters">
        <SearchBar />
      </div>

      {allCars.length > 0 ? (
        <section className="mt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {allCars.map((car, index) => (
              <CarCard
                key={`${car.make}-${car.model}-${car.year}-${index}`}
                car={car}
              />
            ))}
          </div>
        </section>
      ) : (
        <div className="home__error-container">
          <h2 className="text-black text-xl font-bold">Oops, no cars found</h2>
          <p>No cars match your search.</p>
        </div>
      )}
    </div>
  );
}

export default function ExplorePage({ searchParams }: ExplorePageProps) {
  return (
    <main className="min-h-screen overflow-hidden">
      <Suspense
        fallback={
          <div className="mt-12 padding-x padding-y max-width text-center">
            Loading cars...
          </div>
        }
      >
        <CarCatalogue searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
