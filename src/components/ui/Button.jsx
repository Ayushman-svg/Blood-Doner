function Button({ children, onClick, variant = "primary", disabled, className = "", active = false }) {
  const base = "transition-all duration-300 font-bold active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100";
  
  const variants = {
    primary: "btn-primary shadow-red-500/20 hover:scale-105",
    success: "btn-primary bg-green-500 hover:bg-green-600 shadow-green-500/20 hover:scale-105",
    outline: "bg-transparent border-2 border-red-500 text-red-500 hover:bg-red-50 rounded-2xl px-6 py-2 hover:scale-105",
    ghost: "bg-transparent text-gray-500 hover:bg-gray-100 shadow-none px-4 py-2 rounded-xl hover:scale-105",
    group: "w-12 h-12 flex items-center justify-center rounded-full text-xs shadow-sm hover:scale-110"
  };

  const groupStyles = active 
    ? "bg-red-600 text-white border-red-600 shadow-lg shadow-red-600/30 ring-4 ring-red-600/10" 
    : "bg-white border border-gray-100 text-gray-700 hover:border-red-500 hover:text-red-500";

  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`
        ${base} 
        ${variant === "group" ? variants.group : (variants[variant] || variants.primary)} 
        ${variant === "group" ? groupStyles : ""}
        ${className}
      `.replace(/\s+/g, ' ').trim()}
    >
      {children}
    </button>
  );
}

export default Button;