type PasswordStrengthProps = {
  password: string;
};

const getStrength = (password: string): { score: number; label: string; color: string } => {
  if (!password) return { score: 0, label: "", color: "bg-transparent" };

  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 2) return { score, label: "Weak", color: "bg-red-400" };
  if (score <= 3) return { score, label: "Medium", color: "bg-yellow-400" };
  return { score, label: "Strong", color: "bg-green-500" };
};

const PasswordStrength = ({ password }: PasswordStrengthProps) => {
  const { score, label, color } = getStrength(password);
  if (!password) return null;

  const percent = Math.min((score / 5) * 100, 100);

  return (
    <div className="flex items-center gap-2 px-1 -mt-1" aria-live="polite">
      <div className="flex-1 h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${color}`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className="text-[10px] font-medium text-[#4a4a68] dark:text-white/70 w-12 text-right">
        {label}
      </span>
    </div>
  );
};

export default PasswordStrength;
