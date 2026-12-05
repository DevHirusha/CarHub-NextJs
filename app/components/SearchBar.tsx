"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import SearchManufacturer from "./SearchManufacturer";
import FilterDropdown from "./FilterDropdown";
import { FaSearch } from "react-icons/fa";

const SearchBar = () => {
  const [manufacturer, setManufacturer] = useState<string>("");
  const [year, setYear] = useState("");
  const [fuel, setFuel] = useState("");
  const [cylinders, setCylinders] = useState("");

  const router = useRouter();

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const params = new URLSearchParams();

    const selectedManufacturer =
      typeof manufacturer === "string" ? manufacturer.trim() : "";

    if (selectedManufacturer) {
      params.set("manufacturer", selectedManufacturer.toLowerCase());
    }

    if (year) params.set("year", year);
    if (fuel) params.set("fuel", fuel);
    if (cylinders) params.set("cylinders", cylinders);

    router.push(`/explore?${params.toString()}#discover`);
  };

  return (
    <form className="searchbar" onSubmit={handleSearch}>
      <div className="searchbar__manufacturer">
        <SearchManufacturer
          manufacturer={manufacturer}
          setManufacturer={setManufacturer}
        />
      </div>

      <FilterDropdown
        title="Year"
        value={year}
        onChange={setYear}
        options={["2020", "2021", "2022", "2023"]}
      />

      <FilterDropdown
        title="Fuel Type"
        value={fuel}
        onChange={setFuel}
        options={["gas", "diesel", "electric", "hybrid"]}
      />

      <FilterDropdown
        title="Cylinders"
        value={cylinders}
        onChange={setCylinders}
        options={["3", "4", "6", "8"]}
      />

      <button type="submit" className="searchbar__button">
        <FaSearch />
        <span>Search</span>
      </button>
    </form>
  );
};

export default SearchBar;
