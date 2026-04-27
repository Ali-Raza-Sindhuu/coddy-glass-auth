import { useState } from "react";
import bgImage from "../assets/authbg.png";
import Button from "../components/Button";
import { SocialIcons, GoogleIcon, GithubIcon, LinkedinIcon } from "../components/SocialIcons";
import SupportCard from "../components/SupportCard";
import SignUpForm from "../components/SignUpForm";
import LoginForm from "../components/LoginForm";

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div
      className={`min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 py-8`} 
      style={{ backgroundImage: `url(${bgImage}`,fontFamily : '"Inter", sans-serif'}}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-3 max-w-3xl items-stretch">  
        <div className="flex flex-col gap-3 h-full bg-white/30 border border-white/30 backdrop-blur-xl rounded-2xl p-4 md:p-6">
        {/* Top Heading */}
        <div className="flex  items-center justify-between ">
          <h1 className={`text-lg font-semibold tracking-wide`} style={{fontFamily : '"Playfair", serif' }}>Coddy</h1>
          <Button
            label={isSignUp ? "Sign In" : "Sign Up"}
            style=""
            variant="simple"
            onClick={() => setIsSignUp(!isSignUp)}
          />
        </div>

        <div className="flex flex-wrap gap-2 items-center justify-between m-1 ">
          <h1 className={`font-bold  ${isSignUp ? 'text-2xl' : 'text-4xl'}`} style={{fontFamily: '"Cormorant",serif'}}>{isSignUp ? "Create Account" : "Login"}</h1>
          <div className="flex items-center md:gap-2 gap-1.5">
          <SocialIcons icon={<GoogleIcon />}    style="p-1 bg-white"/>
          <SocialIcons icon={<GithubIcon />}    style="p-1 bg-white"/>
          <SocialIcons icon={<LinkedinIcon />}  style="p-1 bg-white"/>
          </div>
        </div>

        {
          isSignUp ? (
            <SignUpForm navigate={(success) => {
              if(success) setIsSignUp(false)
            }}/>
          ) : (
            <LoginForm/>
          )
        }
      </div>

      <div className="hidden md:flex h-full bg-white/80 backdrop-blur-lg rounded-3xl p-5 flex-col overflow-hidden">
      <SupportCard/>          
        </div>
      </div>
    </div>
  );
};

export default Login;
