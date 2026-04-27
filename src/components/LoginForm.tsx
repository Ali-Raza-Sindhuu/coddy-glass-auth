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
const LoginForm = () => {
  const [login, setLogin] = useState(() => {
    try {
            const stored = localStorage.getItem('User')
    if(stored){
        const user = JSON.parse(stored)
        return {
            email : user.email ?? '',
            password : user.password ?? '',
            rememeber : user.remember ?? false 
        }
    }
    } catch (error) {
        console.log("Error in Local Storage",error)
    }
    return { email : '', password : '', remember : false}
  });
  const [error, setError] = useState<Errors>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked, type } = e.target;

    setLogin((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validateLogin = (): boolean => {
    const { email, password } = login;
    const newerror: Errors = {};

    if (!email.trim()) {
      newerror.email = "Email is Required";
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
      newerror.email = "Invalid Email";
    }

    if (!password) {
      newerror.password = "Password is Required";
    }

    setError(newerror);
    return Object.keys(newerror).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateLogin()) return;
    if (login.remember) {
      localStorage.setItem("User", JSON.stringify(login));
    } else {
      localStorage.removeItem("User");
    }
    toast.success('Login Successfully')
    console.log("Login user", login);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 flex-1">
      <InputForm
        icon={<MdEmail />}
        type="email"
        name="email"
        value={login.email}
        placeholder="Email Address"
        onChange={handleChange}
      />
      {error.email && (
        <span className="text-xs text-red-400 font-light">{error.email}</span>
      )}
      <InputForm
        icon={<BiKey />}
        type="password"
        name="password"
        value={login.password}
        placeholder="Password"
        onChange={handleChange}
      />
      {error.password && (
        <span className="text-xs text-red-400 font-light">
          {error.password}
        </span>
      )}
      <div className="flex items-center justify-between flex-wrap">
        <label className="flex items-center gap-1">
          <input
            className={`appearance-none w-4 h-4 rounded-full transition-all duration-200 ${login.remember ? "bg-[#ff6b35]" : "bg-[#4a4a68]"}`}
            type="checkbox"
            name="rememberMe"
            checked={login.remember}
            onChange={() => setLogin({ ...login, remember: !login.remember })}
          />
          Remeber me
        </label>
        <SocialIcons icon="Forget" style="p-2 bg-black text-white hover:underline " />
      </div>

      <p className="text-[#4a4a68] text-xs font-light text-center ">
        Welcome back! By logging in, you agree to our Terms of Service and
        Privacy Policy.{" "}
      </p>
      <Button
        type="submit"
        label="Sign In"
        style="w-full mt-auto"
        variant="primary"
      />
    </form>
  );
};

export default LoginForm;
