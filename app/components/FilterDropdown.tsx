"use client";

import { FaChevronDown } from "react-icons/fa";

interface FilterDropdownProps {
  title: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

const FilterDropdown = ({
  title,
  value,
  options,
  onChange,
}: FilterDropdownProps) => {
  return (
    <div className="filter-dropdown">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={title}
        className="filter-dropdown__select"
      >
        <option value="">All {title}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <FaChevronDown className="filter-dropdown__icon" />
    </div>
  );
};

export default FilterDropdown;
