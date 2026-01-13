export default function Button({
  children,
  onClick,
  className = "",
  variant = "primary",
}) {
  const base =
    "px-5 py-2.5 rounded-lg font-medium transition inline-flex items-center justify-center";

  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-100",
  };

  return (
    <button
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
