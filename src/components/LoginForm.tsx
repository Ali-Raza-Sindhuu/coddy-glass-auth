import type React from "react";
import { useState } from "react";
import InputForm from "./InputForm";
import { MdEmail } from "react-icons/md";
import { BiKey } from "react-icons/bi";
import Button from "./Button";
import { SocialIcons } from "./SocialIcons";
import { toast } from "react-toastify";

type Errors = {
  email?: string;
  password?: string;
};

const EMAIL_REGEX = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;

const LoginForm = () => {
  const [login, setLogin] = useState(() => {
    try {
      const stored = localStorage.getItem("User");
      if (stored) {
        const user = JSON.parse(stored);
        return {
          email: user.email ?? "",
          password: user.password ?? "",
          remember: user.remember ?? false,
        };
      }
    } catch (error) {
      console.log("Error in Local Storage", error);
    }
    return { email: "", password: "", remember: false };
  });
  const [error, setError] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked, type } = e.target;

    setLogin((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validateField = (name: string, value: string): string | undefined => {
    if (name === "email") {
      if (!value.trim()) return "Email is Required";
      if (!EMAIL_REGEX.test(value)) return "Invalid Email";
    }
    if (name === "password") {
      if (!value) return "Password is Required";
    }
    return undefined;
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setError((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const validateLogin = (): boolean => {
    const { email, password } = login;
    const newerror: Errors = {
      email: validateField("email", email),
      password: validateField("password", password),
    };
    setError(newerror);
    return !newerror.email && !newerror.password;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateLogin()) return;

    setLoading(true);
    setTimeout(() => {
      if (login.remember) {
        localStorage.setItem("User", JSON.stringify(login));
      } else {
        localStorage.removeItem("User");
      }
      toast.success("Login Successfully");
      console.log("Login user", login);
      setLoading(false);
    }, 900);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 flex-1" noValidate>
      <InputForm
        icon={<MdEmail />}
        type="email"
        name="email"
        value={login.email}
        placeholder="Email Address"
        onChange={handleChange}
        onBlur={handleBlur}
        error={!!error.email}
      />
      {error.email && (
        <span className="text-xs text-red-400 font-light" role="alert">{error.email}</span>
      )}
      <InputForm
        icon={<BiKey />}
        type="password"
        name="password"
        value={login.password}
        placeholder="Password"
        onChange={handleChange}
        onBlur={handleBlur}
        error={!!error.password}
      />
      {error.password && (
        <span className="text-xs text-red-400 font-light" role="alert">
          {error.password}
        </span>
      )}
      <div className="flex items-center justify-between flex-wrap">
        <label className="flex items-center gap-2 cursor-pointer dark:text-white/80" htmlFor="rememberMe">
          <input
            id="rememberMe"
            className={`appearance-none w-4 h-4 rounded-full transition-all duration-200 cursor-pointer ${login.remember ? "bg-[#ff6b35]" : "bg-[#4a4a68]"}`}
            type="checkbox"
            name="rememberMe"
            checked={login.remember}
            onChange={() => setLogin({ ...login, remember: !login.remember })}
          />
          Remember me
        </label>
        <SocialIcons icon="Forgot?" style="p-2 bg-black text-white hover:underline" label="Forgot password" />
      </div>

      <p className="text-[#4a4a68] dark:text-white/60 text-xs font-light text-center">
        Welcome back! By logging in, you agree to our Terms of Service and
        Privacy Policy.{" "}
      </p>
      <Button
        type="submit"
        label="Sign In"
        style="w-full mt-auto"
        variant="primary"
        loading={loading}
      />
    </form>
  );
};

export default LoginForm;
