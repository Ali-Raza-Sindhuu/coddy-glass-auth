type ButtonProps = {
  label: string;
  style: string;
  type? :  'submit' | 'button' ,
  variant?: "primary" | "outline" | "simple";
  onClick? : () => void;
};

const Button = ({
  label,
  style,
  variant = "primary",
  onClick,
  type
}: ButtonProps) => {
  return (
    <button
    type={type}
      className={`px-2 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer duration-200 m-1 ${style} ${
        variant === "primary"
          ? "bg-[#ff6b35] active:scale-95 hover:bg-[#e85520] text-white"
          : variant == "outline"
            ? "hover:text-[#ff6b35] text-[#4a4a68]  hover:bg-orange-50 border border-[#ff6b35]"
            : "text-[#ff6b35] hover:underline hover:text-[#4a4a68]"
      }`}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default Button;
