"use client";

export default function SectionContainer({
  children,
  className = "",
  id,
  dark = false,
  fullWidth = false,
  noPadding = false,
}) {
  return (
    <section
      id={id}
      className={`${dark ? "bg-[#0A0A0A]" : "bg-black"} ${
        noPadding ? "" : "py-24 md:py-32 lg:py-40"
      } ${className}`}
    >
      {fullWidth ? (
        children
      ) : (
        <div className="max-w-6xl mx-auto px-6">{children}</div>
      )}
    </section>
  );
}
