import { useState, type ReactNode } from "react"
import { SocialIcons } from "./SocialIcons"
import { IoEye, IoEyeOff } from "react-icons/io5"

type inputProps = {
    type : string,
    name : string,
    value : string,
    placeholder : string,
    icon : ReactNode | string,
    onChange : (e : React.ChangeEvent<HTMLInputElement>) => void
}

const InputForm = ({type, name , value, placeholder,icon, onChange} : inputProps) => {
  const [visible,setVisible] = useState(false)

  return (
    <div className="flex items-center border-none rounded-2xl overflow-hidden px-3 py-3 gap-2 bg-white/50 m-1" style={{fontFamily : '"Inter", sans-serif'}}>
        <SocialIcons icon={icon} style="bg-white p-1"/>
        {
          type === 'password' ? (
            <div className="flex items-center relative">
              <input className="outline-noen border-none focus:outline-none" type={visible ? 'text' : 'password'} name={name} value={value} placeholder={placeholder} onChange={onChange} />
              <SocialIcons icon={visible ? <IoEye/> : <IoEyeOff/>} style="bg-white p-1 absolute top-0 right-5 md:right-0" onClick={() => setVisible(!visible)} />
            </div>
          ) : (
            <input className="outline-noen border-none focus:outline-none" type={type} name={name} value={value} placeholder={placeholder} onChange={onChange} />
          )
        }
    </div>
  )
}

export default InputForm