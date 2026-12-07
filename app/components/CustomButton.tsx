
"use client";

import { CustomButtonProps } from "@/types/indec";

const CustomButton = ({
  title,
  containerStyles = "",
  handleClick,
  btnType = "button",
}: CustomButtonProps) => {
  return (
    <button
      type={btnType}
      className={`custom-btn ${containerStyles}`}
      onClick={handleClick}
    >
      <span className="flex-1">{title}</span>
    </button>
  );
};

export default CustomButton;
