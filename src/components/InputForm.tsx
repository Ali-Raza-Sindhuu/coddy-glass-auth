import { useState, type ReactNode } from "react"
import { SocialIcons } from "./SocialIcons"
import { IoEye, IoEyeOff } from "react-icons/io5"

type inputProps = {
    type : string,
    name : string,
    value : string,
    placeholder : string,
    icon : ReactNode | string,
    onChange : (e : React.ChangeEvent<HTMLInputElement>) => void,
    onBlur? : (e : React.FocusEvent<HTMLInputElement>) => void,
    error? : boolean
}

const InputForm = ({type, name , value, placeholder, icon, onChange, onBlur, error} : inputProps) => {
  const [visible,setVisible] = useState(false)
  const inputId = `field-${name}`

  return (
    <div
      className={`flex items-center rounded-2xl overflow-hidden px-3 py-3 gap-2 bg-white/50 dark:bg-white/10 m-1 border transition-colors duration-200 ${
        error ? "border-red-400" : "border-transparent focus-within:border-[#ff6b35]/60"
      }`}
      style={{fontFamily : '"Inter", sans-serif'}}
    >
        <SocialIcons icon={icon} style="bg-white p-1" label={`${placeholder} icon`} />
        <label htmlFor={inputId} className="sr-only">{placeholder}</label>
        {
          type === 'password' ? (
            <div className="flex items-center relative w-full">
              <input
                id={inputId}
                className="outline-none border-none focus:outline-none bg-transparent w-full dark:text-white dark:placeholder-white/50"
                type={visible ? 'text' : 'password'}
                name={name}
                value={value}
                placeholder={placeholder}
                onChange={onChange}
                onBlur={onBlur}
                aria-invalid={error}
              />
              <SocialIcons
                icon={visible ? <IoEye/> : <IoEyeOff/>}
                style="bg-white p-1 absolute top-0 right-5 md:right-0"
                onClick={() => setVisible(!visible)}
                label={visible ? "Hide password" : "Show password"}
              />
            </div>
          ) : (
            <input
              id={inputId}
              className="outline-none border-none focus:outline-none bg-transparent w-full dark:text-white dark:placeholder-white/50"
              type={type}
              name={name}
              value={value}
              placeholder={placeholder}
              onChange={onChange}
              onBlur={onBlur}
              aria-invalid={error}
            />
          )
        }
    </div>
  )
}

export default InputForm
