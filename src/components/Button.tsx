type ButtonProps = {
  label: string;
  style: string;
  type?: "submit" | "button";
  variant?: "primary" | "outline" | "simple";
  onClick?: () => void;
  loading?: boolean;
  disabled?: boolean;
};

const Button = ({
  label,
  style,
  variant = "primary",
  onClick,
  type,
  loading = false,
  disabled = false,
}: ButtonProps) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      className={`px-2 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer duration-200 m-1 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed ${style} ${
        variant === "primary"
          ? "bg-[#ff6b35] active:scale-95 hover:bg-[#e85520] text-white"
          : variant === "outline"
            ? "hover:text-[#ff6b35] text-[#4a4a68] dark:text-white/80 hover:bg-orange-50 dark:hover:bg-white/10 border border-[#ff6b35]"
            : "text-[#ff6b35] hover:underline hover:text-[#4a4a68] dark:hover:text-white"
      }`}
      onClick={onClick}
    >
      {loading && (
        <span
          className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin"
          aria-hidden="true"
        />
      )}
      {loading ? "Please wait..." : label}
    </button>
  );
};

export default Button;
