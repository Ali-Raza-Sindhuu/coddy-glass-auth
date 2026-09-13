import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import bgImage from "../assets/authbg.png";
import Button from "../components/Button";
import ThemeToggle from "../components/ThemeToggle";
import { SocialIcons, GoogleIcon, GithubIcon, LinkedinIcon } from "../components/SocialIcons";
import SupportCard from "../components/SupportCard";
import SignUpForm from "../components/SignUpForm";
import LoginForm from "../components/LoginForm";

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 py-8"
      style={{ backgroundImage: `url(${bgImage})`, fontFamily: '"Inter", sans-serif' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="grid grid-cols-1 md:grid-cols-2 w-full gap-3 max-w-3xl items-stretch"
      >
        <div className="flex flex-col gap-3 h-full bg-white/30 dark:bg-black/40 border border-white/30 dark:border-white/10 backdrop-blur-xl rounded-2xl p-4 md:p-6">
          {/* Top Heading */}
          <div className="flex items-center justify-between">
            <h1
              className="text-lg font-semibold tracking-wide dark:text-white"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Coddy
            </h1>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button
                label={isSignUp ? "Sign In" : "Sign Up"}
                style=""
                variant="simple"
                onClick={() => setIsSignUp(!isSignUp)}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 items-center justify-between m-1">
            <AnimatePresence mode="wait">
              <motion.h1
                key={isSignUp ? "signup-title" : "login-title"}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.25 }}
                className={`font-bold dark:text-white ${isSignUp ? "text-2xl" : "text-4xl"}`}
                style={{ fontFamily: '"Cormorant", serif' }}
              >
                {isSignUp ? "Create Account" : "Login"}
              </motion.h1>
            </AnimatePresence>
            <div className="flex items-center md:gap-2 gap-1.5">
              <SocialIcons icon={<GoogleIcon />} style="p-1 bg-white" label="Continue with Google" />
              <SocialIcons icon={<GithubIcon />} style="p-1 bg-white" label="Continue with GitHub" />
              <SocialIcons icon={<LinkedinIcon />} style="p-1 bg-white" label="Continue with LinkedIn" />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={isSignUp ? "signup-form" : "login-form"}
              initial={{ opacity: 0, x: isSignUp ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isSignUp ? -24 : 24 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="flex flex-col flex-1"
            >
              {isSignUp ? (
                <SignUpForm
                  navigate={(success) => {
                    if (success) setIsSignUp(false);
                  }}
                />
              ) : (
                <LoginForm />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hidden md:flex h-full bg-white/80 dark:bg-black/40 backdrop-blur-lg rounded-3xl p-5 flex-col overflow-hidden">
          <SupportCard />
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
