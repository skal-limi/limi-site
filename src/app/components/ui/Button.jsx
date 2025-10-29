import React from "react";

// Variant: 'primary' | 'secondary' | 'outline'
export default function Button({
  children,
  as = "button",
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-8 py-3 font-medium text-base transition-colors transition-transform duration-300 focus:ring-2 focus:ring-offset-2 hover:shadow-lg hover:scale-105 cursor-pointer";

  const variants = {
    primary:
      "bg-black text-white hover:bg-gray-800 focus:ring-black",
    secondary:
      "bg-white text-black hover:bg-gray-100 focus:ring-black",
    outline:
      "border-2 border-black text-black bg-transparent hover:bg-black hover:text-white focus:ring-black",
  green: "bg-[#4AAC69] text-black hover:bg-[#54BA73] focus:outline-none focus:ring-0", };

  const Comp = as === "a" ? "a" : "button";

  return (
    <Comp
      className={`${base} ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
}
