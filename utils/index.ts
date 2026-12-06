import axios from "axios";

interface FetchCarsParams {
  manufacturer?: string;
  year?: string;
  fuel?: string;
  model?: string;
  cylinders?: string;
}

export interface Car {
  city_mpg?: number | string;
  highway_mpg?: number | string;
  combination_mpg?: number | string;
  year: number;
  make: string;
  model: string;
  transmission?: string;
  drive?: string;
  fuel_type?: string;
  class?: string;
  cylinders?: number;
  displacement?: number;
}

// Sample cars for the home catalogue
export const sampleCars = [
  // TOYOTA - 8 MODELS
  {
    make: "Toyota",
    model: "Camry",
    year: 2023,
    city_mpg: 28,
    highway_mpg: 39,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "Sedan",
    cylinders: 4,
  },
  {
    make: "Toyota",
    model: "Corolla",
    year: 2022,
    city_mpg: 31,
    highway_mpg: 40,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "Compact car",
    cylinders: 4,
  },
  {
    make: "Toyota",
    model: "Prius",
    year: 2023,
    city_mpg: 57,
    highway_mpg: 56,
    fuel_type: "hybrid",
    transmission: "a",
    drive: "fwd",
    class: "Hatchback",
    cylinders: 4,
  },
  {
    make: "Toyota",
    model: "RAV4",
    year: 2023,
    city_mpg: 27,
    highway_mpg: 35,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "Toyota",
    model: "Highlander",
    year: 2022,
    city_mpg: 21,
    highway_mpg: 29,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 6,
  },
  {
    make: "Toyota",
    model: "Land Cruiser",
    year: 2023,
    city_mpg: 17,
    highway_mpg: 22,
    fuel_type: "gas",
    transmission: "a",
    drive: "4wd",
    class: "SUV",
    cylinders: 6,
  },
  {
    make: "Toyota",
    model: "Supra",
    year: 2023,
    city_mpg: 22,
    highway_mpg: 30,
    fuel_type: "gas",
    transmission: "a",
    drive: "rwd",
    class: "Sports car",
    cylinders: 6,
  },
  {
    make: "Toyota",
    model: "Yaris",
    year: 2022,
    city_mpg: 32,
    highway_mpg: 40,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "Compact car",
    cylinders: 4,
  },

  // HONDA - 8 MODELS
  {
    make: "Honda",
    model: "Civic",
    year: 2023,
    city_mpg: 33,
    highway_mpg: 42,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "Compact car",
    cylinders: 4,
  },
  {
    make: "Honda",
    model: "Accord",
    year: 2022,
    city_mpg: 30,
    highway_mpg: 38,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "Sedan",
    cylinders: 4,
  },
  {
    make: "Honda",
    model: "CR-V",
    year: 2023,
    city_mpg: 28,
    highway_mpg: 34,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "Honda",
    model: "HR-V",
    year: 2023,
    city_mpg: 26,
    highway_mpg: 32,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "Honda",
    model: "Pilot",
    year: 2022,
    city_mpg: 20,
    highway_mpg: 27,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 6,
  },
  {
    make: "Honda",
    model: "Fit",
    year: 2020,
    city_mpg: 33,
    highway_mpg: 40,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "Hatchback",
    cylinders: 4,
  },
  {
    make: "Honda",
    model: "Odyssey",
    year: 2023,
    city_mpg: 19,
    highway_mpg: 28,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "Minivan",
    cylinders: 6,
  },
  {
    make: "Honda",
    model: "Passport",
    year: 2023,
    city_mpg: 19,
    highway_mpg: 24,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 6,
  },

  // BMW - 8 MODELS
  {
    make: "BMW",
    model: "X1",
    year: 2023,
    city_mpg: 25,
    highway_mpg: 34,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "BMW",
    model: "X2",
    year: 2023,
    city_mpg: 24,
    highway_mpg: 32,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "BMW",
    model: "X3",
    year: 2023,
    city_mpg: 23,
    highway_mpg: 29,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "BMW",
    model: "X5",
    year: 2023,
    city_mpg: 21,
    highway_mpg: 26,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 6,
  },
  {
    make: "BMW",
    model: "X6",
    year: 2023,
    city_mpg: 21,
    highway_mpg: 26,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 6,
  },
  {
    make: "BMW",
    model: "X7",
    year: 2023,
    city_mpg: 19,
    highway_mpg: 24,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 8,
  },
  {
    make: "BMW",
    model: "330i",
    year: 2022,
    city_mpg: 26,
    highway_mpg: 36,
    fuel_type: "gas",
    transmission: "a",
    drive: "rwd",
    class: "Sedan",
    cylinders: 4,
  },
  {
    make: "BMW",
    model: "M4",
    year: 2023,
    city_mpg: 16,
    highway_mpg: 23,
    fuel_type: "gas",
    transmission: "m",
    drive: "rwd",
    class: "Sports car",
    cylinders: 6,
  },

  // MERCEDES-BENZ - 8 MODELS
  {
    make: "Mercedes-Benz",
    model: "A220",
    year: 2022,
    city_mpg: 25,
    highway_mpg: 35,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "Luxury car",
    cylinders: 4,
  },
  {
    make: "Mercedes-Benz",
    model: "C300",
    year: 2023,
    city_mpg: 23,
    highway_mpg: 33,
    fuel_type: "gas",
    transmission: "a",
    drive: "rwd",
    class: "Luxury car",
    cylinders: 4,
  },
  {
    make: "Mercedes-Benz",
    model: "E350",
    year: 2023,
    city_mpg: 23,
    highway_mpg: 31,
    fuel_type: "gas",
    transmission: "a",
    drive: "rwd",
    class: "Luxury car",
    cylinders: 4,
  },
  {
    make: "Mercedes-Benz",
    model: "S500",
    year: 2022,
    city_mpg: 17,
    highway_mpg: 27,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "Luxury car",
    cylinders: 6,
  },
  {
    make: "Mercedes-Benz",
    model: "GLA250",
    year: 2023,
    city_mpg: 24,
    highway_mpg: 34,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "Mercedes-Benz",
    model: "GLC300",
    year: 2022,
    city_mpg: 22,
    highway_mpg: 29,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "Mercedes-Benz",
    model: "GLE350",
    year: 2023,
    city_mpg: 19,
    highway_mpg: 26,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "Mercedes-Benz",
    model: "GLS450",
    year: 2023,
    city_mpg: 18,
    highway_mpg: 23,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 6,
  },

  // AUDI - 8 MODELS
  {
    make: "Audi",
    model: "A3",
    year: 2023,
    city_mpg: 28,
    highway_mpg: 38,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "Luxury car",
    cylinders: 4,
  },
  {
    make: "Audi",
    model: "A4",
    year: 2023,
    city_mpg: 25,
    highway_mpg: 34,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "Luxury car",
    cylinders: 4,
  },
  {
    make: "Audi",
    model: "A6",
    year: 2022,
    city_mpg: 23,
    highway_mpg: 30,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "Luxury car",
    cylinders: 4,
  },
  {
    make: "Audi",
    model: "A8",
    year: 2023,
    city_mpg: 17,
    highway_mpg: 26,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "Luxury car",
    cylinders: 6,
  },
  {
    make: "Audi",
    model: "Q3",
    year: 2023,
    city_mpg: 22,
    highway_mpg: 29,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "Audi",
    model: "Q5",
    year: 2023,
    city_mpg: 23,
    highway_mpg: 29,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "Audi",
    model: "Q7",
    year: 2022,
    city_mpg: 19,
    highway_mpg: 25,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 6,
  },
  {
    make: "Audi",
    model: "Q8",
    year: 2023,
    city_mpg: 18,
    highway_mpg: 23,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 6,
  },

  // NISSAN - 8 MODELS
  {
    make: "Nissan",
    model: "Altima",
    year: 2022,
    city_mpg: 28,
    highway_mpg: 39,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "Sedan",
    cylinders: 4,
  },
  {
    make: "Nissan",
    model: "Sentra",
    year: 2023,
    city_mpg: 29,
    highway_mpg: 39,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "Sedan",
    cylinders: 4,
  },
  {
    make: "Nissan",
    model: "Maxima",
    year: 2022,
    city_mpg: 20,
    highway_mpg: 30,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "Sedan",
    cylinders: 6,
  },
  {
    make: "Nissan",
    model: "Rogue",
    year: 2023,
    city_mpg: 28,
    highway_mpg: 35,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 3,
  },
  {
    make: "Nissan",
    model: "Pathfinder",
    year: 2023,
    city_mpg: 21,
    highway_mpg: 27,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 6,
  },
  {
    make: "Nissan",
    model: "Kicks",
    year: 2022,
    city_mpg: 31,
    highway_mpg: 36,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "Nissan",
    model: "Murano",
    year: 2023,
    city_mpg: 20,
    highway_mpg: 28,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 6,
  },
  {
    make: "Nissan",
    model: "Frontier",
    year: 2023,
    city_mpg: 18,
    highway_mpg: 24,
    fuel_type: "gas",
    transmission: "a",
    drive: "4wd",
    class: "Pickup truck",
    cylinders: 6,
  },

  // FORD - 8 MODELS
  {
    make: "Ford",
    model: "Mustang",
    year: 2023,
    city_mpg: 15,
    highway_mpg: 24,
    fuel_type: "gas",
    transmission: "m",
    drive: "rwd",
    class: "Sports car",
    cylinders: 8,
  },
  {
    make: "Ford",
    model: "Focus",
    year: 2020,
    city_mpg: 25,
    highway_mpg: 34,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "Compact car",
    cylinders: 4,
  },
  {
    make: "Ford",
    model: "Fusion",
    year: 2020,
    city_mpg: 23,
    highway_mpg: 34,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "Sedan",
    cylinders: 4,
  },
  {
    make: "Ford",
    model: "Escape",
    year: 2023,
    city_mpg: 27,
    highway_mpg: 34,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 3,
  },
  {
    make: "Ford",
    model: "Explorer",
    year: 2023,
    city_mpg: 21,
    highway_mpg: 28,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "Ford",
    model: "Edge",
    year: 2022,
    city_mpg: 21,
    highway_mpg: 28,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "Ford",
    model: "Bronco",
    year: 2023,
    city_mpg: 18,
    highway_mpg: 20,
    fuel_type: "gas",
    transmission: "a",
    drive: "4wd",
    class: "SUV",
    cylinders: 6,
  },
  {
    make: "Ford",
    model: "Ranger",
    year: 2023,
    city_mpg: 21,
    highway_mpg: 26,
    fuel_type: "gas",
    transmission: "a",
    drive: "4wd",
    class: "Pickup truck",
    cylinders: 4,
  },

  // VOLVO - 8 MODELS
  {
    make: "Volvo",
    model: "XC40",
    year: 2023,
    city_mpg: 23,
    highway_mpg: 30,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "Volvo",
    model: "XC60",
    year: 2023,
    city_mpg: 23,
    highway_mpg: 30,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "Volvo",
    model: "XC90",
    year: 2023,
    city_mpg: 20,
    highway_mpg: 26,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 4,
  },
  {
    make: "Volvo",
    model: "S60",
    year: 2022,
    city_mpg: 23,
    highway_mpg: 34,
    fuel_type: "gas",
    transmission: "a",
    drive: "fwd",
    class: "Sedan",
    cylinders: 4,
  },
  {
    make: "Volvo",
    model: "S90",
    year: 2023,
    city_mpg: 23,
    highway_mpg: 32,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "Luxury car",
    cylinders: 4,
  },
  {
    make: "Volvo",
    model: "V60",
    year: 2022,
    city_mpg: 23,
    highway_mpg: 34,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "Wagon",
    cylinders: 4,
  },
  {
    make: "Volvo",
    model: "V90",
    year: 2022,
    city_mpg: 22,
    highway_mpg: 31,
    fuel_type: "gas",
    transmission: "a",
    drive: "awd",
    class: "Wagon",
    cylinders: 4,
  },
  {
    make: "Volvo",
    model: "C40",
    year: 2023,
    city_mpg: 94,
    highway_mpg: 80,
    fuel_type: "electric",
    transmission: "a",
    drive: "awd",
    class: "SUV",
    cylinders: 0,
  },
];

// Normalize values for searching and filtering
const normalize = (value: string | number | undefined) =>
  String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

// Check whether an API field contains usable data
const hasValidValue = (value: unknown) =>
  (value !== undefined &&
    value !== null &&
    value !== "" &&
    typeof value !== "string") ||
  (typeof value === "string" &&
    value.trim() !== "" &&
    !value.toLowerCase().includes("premium"));

// Apply filters to cars
function filterCars(cars: Car[], filters: FetchCarsParams): Car[] {
  return cars.filter((car) => {
    const matchesManufacturer =
      !filters.manufacturer ||
      normalize(car.make).includes(normalize(filters.manufacturer));

    const matchesYear =
      !filters.year || String(car.year) === String(filters.year);

    const matchesFuel =
      !filters.fuel || normalize(car.fuel_type) === normalize(filters.fuel);

    const matchesModel =
      !filters.model || normalize(car.model).includes(normalize(filters.model));

    return matchesManufacturer && matchesYear && matchesFuel && matchesModel;
  });
}

// Fetch API data and combine with sample data
export async function fetchCars(filters: FetchCarsParams = {}): Promise<Car[]> {
  const apiKey = process.env.RAPID_API_KEY;
  const apiHost = process.env.RAPID_API_HOST;

  let apiCars: Car[] = [];

  const params: Record<string, string> = {};

  if (filters.manufacturer) params.make = filters.manufacturer;
  if (filters.model) params.model = filters.model;
  if (filters.year) params.year = filters.year;
  if (filters.fuel) params.fuel_type = filters.fuel;

  // Don't send an empty request to the API
  if (apiKey && apiHost && Object.keys(params).length > 0) {
    try {
      const response = await axios.get<Car[]>(
        "https://cars-by-api-ninjas.p.rapidapi.com/v1/cars",
        {
          params,
          headers: {
            "x-rapidapi-key": apiKey,
            "x-rapidapi-host": apiHost,
          },
          timeout: 15000,
        },
      );

      apiCars = Array.isArray(response.data) ? response.data : [];

      console.log("API TOTAL CARS:", apiCars.length);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error("API STATUS:", error.response?.status);
        console.error("API MESSAGE:", error.response?.data);
      } else {
        console.error("API ERROR:", error);
      }

      console.log("Using sample cars as fallback.");
    }
  }

  // API first, sample data second.
  // Sample data replaces duplicate records with premium-only fields.
  const combinedCars = [...apiCars, ...sampleCars];

  // Remove duplicate cars
  const uniqueCars = Array.from(
    new Map(
      combinedCars.map((car) => [
        `${normalize(car.make)}-${normalize(car.model)}-${car.year}`,
        car,
      ]),
    ).values(),
  );

  // Apply selected filters
  const filteredCars = filterCars(uniqueCars, filters);

  console.log("TOTAL COMBINED CARS:", uniqueCars.length);
  console.log("FILTERED CARS:", filteredCars.length);

  return filteredCars;
}

// Calculate estimated daily rental price
export const calculateCarRent = (
  city_mpg: number | string,
  year: number,
): string => {
  const mpg = Number(city_mpg);
  const carYear = Number(year);
  const currentYear = new Date().getFullYear();

  if (
    !Number.isFinite(mpg) ||
    mpg <= 0 ||
    !Number.isFinite(carYear) ||
    carYear <= 0
  ) {
    return "N/A";
  }

  const basePricePerDay = 50;
  const mileageFactor = 0.1;
  const ageFactor = 0.05;

  const mileageRate = mpg * mileageFactor;
  const ageRate = Math.max(0, currentYear - carYear) * ageFactor;

  return (basePricePerDay + mileageRate + ageRate).toFixed(0);
};

// Get car image based on manufacturer
export const getCarImage = (make: string): string => {
  const brandImages: Record<string, string> = {
    toyota: "/cars/Toyota.png",
    honda: "/cars/Honda.png",
    bmw: "/cars/BMW.png",
    "mercedes-benz": "/cars/Mercedes-Benz.png",
    audi: "/cars/Audi.png",
    nissan: "/cars/Nissan.png",
    ford: "/cars/Ford.png",
    volvo: "/cars/Volvo.png",
  };

  const brand = make.toLowerCase().trim();

  return brandImages[brand] || "/cars/default-car.png";
};
