import React, { useState } from 'react'
import InputForm from './InputForm'
import { FaUser } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import { BiKey } from 'react-icons/bi'
import Button from './Button'
import { toast } from 'react-toastify'

type SignUpProps = {
    navigate : (success : boolean) => void
}

type Errors = {
    name? : string,
    email? : string,
    password? : string,
}

const SignUpForm = ({navigate} : SignUpProps) => {
    const [signUp, setSignUp] =  useState({
        name: '',
        email : '',
        password : '' 
    })
    const [error,setError] = useState<Errors>({}) 
    
    const handleChange = (e : React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target
        setSignUp((prev) => ({
            ...prev, 
            [name] : value
        }))
    }

    const validateSignUp = () : boolean => {
        const {name,email, password} = signUp
        const newError : Errors = {}
        if(!name.trim()) {
            newError.name = 'Name is required!'
        }else if(name.length < 3){
            newError.name = 'Username must specific'
        }

        if(!email.trim()){
            newError.email = 'Email is Required!'
        }else if(!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)){
            newError.email = 'Invalid Email!'
        }

        if(!password){
            newError.password = 'Password is Required!'
        }else if(password.length < 6){
            newError.password = 'Too Waek Password!'
        }

        setError(newError)
        return Object.keys(newError).length == 0
    }

    const handleSubmit = (e : React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if(!validateSignUp()) return;
        toast.success("Sign Up Successfully")
        navigate(true);
        console.log("Sign Up Data : ", signUp)
    }

  return (
    <form className='flex flex-col gap-2 flex-1' onSubmit={handleSubmit}>
        <InputForm icon={<FaUser/>} type='name' name='name' value={signUp.name} placeholder='Username' onChange={handleChange} />
        {error.name && (
            <span className='text-xs font-light text-red-400 '>{error.name}</span>
        )} 
        <InputForm icon={<MdEmail/>} type='email' name='email' value={signUp.email} placeholder='Email' onChange={handleChange} />
        {error.email && (
            <span className='text-xs font-light text-red-400 '>{error.email}</span>
        )} 
        
        <InputForm icon={<BiKey/>} type='password' name='password' value={signUp.password} placeholder='Password' onChange={handleChange} />
        {error.password && (
            <span className='text-xs font-light text-red-400 '>{error.password}</span>
        )} 
        <p className='text-[#4a4a68] text-xs font-light text-center '>
            Join thousands of developers already building with Coddy. Your journey starts here.
        </p>
        <Button  type='submit' label='Sign Up' style='w-full mt-auto' variant='primary' />
    </form>
  )
}

export default SignUpForm