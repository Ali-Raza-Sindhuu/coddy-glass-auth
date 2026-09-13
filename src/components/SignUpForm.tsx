import React, { useState } from 'react'
import InputForm from './InputForm'
import PasswordStrength from './PasswordStrength'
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

const EMAIL_REGEX = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;

const SignUpForm = ({navigate} : SignUpProps) => {
    const [signUp, setSignUp] =  useState({
        name: '',
        email : '',
        password : ''
    })
    const [error,setError] = useState<Errors>({})
    const [loading, setLoading] = useState(false)

    const handleChange = (e : React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target
        setSignUp((prev) => ({
            ...prev,
            [name] : value
        }))
    }

    const validateField = (name: string, value: string): string | undefined => {
        if (name === 'name') {
            if (!value.trim()) return 'Name is required!'
            if (value.length < 3) return 'Username must be at least 3 characters'
        }
        if (name === 'email') {
            if (!value.trim()) return 'Email is Required!'
            if (!EMAIL_REGEX.test(value)) return 'Invalid Email!'
        }
        if (name === 'password') {
            if (!value) return 'Password is Required!'
            if (value.length < 6) return 'Too weak, use 6+ characters'
        }
        return undefined
    }

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setError((prev) => ({ ...prev, [name]: validateField(name, value) }))
    }

    const validateSignUp = () : boolean => {
        const {name,email, password} = signUp
        const newError : Errors = {
            name: validateField('name', name),
            email: validateField('email', email),
            password: validateField('password', password),
        }
        setError(newError)
        return !newError.name && !newError.email && !newError.password
    }

    const handleSubmit = (e : React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if(!validateSignUp()) return;

        setLoading(true)
        setTimeout(() => {
            toast.success("Sign Up Successfully")
            console.log("Sign Up Data : ", signUp)
            setLoading(false)
            navigate(true);
        }, 900)
    }

  return (
    <form className='flex flex-col gap-2 flex-1' onSubmit={handleSubmit} noValidate>
        <InputForm icon={<FaUser/>} type='text' name='name' value={signUp.name} placeholder='Username' onChange={handleChange} onBlur={handleBlur} error={!!error.name} />
        {error.name && (
            <span className='text-xs font-light text-red-400' role="alert">{error.name}</span>
        )}
        <InputForm icon={<MdEmail/>} type='email' name='email' value={signUp.email} placeholder='Email' onChange={handleChange} onBlur={handleBlur} error={!!error.email} />
        {error.email && (
            <span className='text-xs font-light text-red-400' role="alert">{error.email}</span>
        )}

        <InputForm icon={<BiKey/>} type='password' name='password' value={signUp.password} placeholder='Password' onChange={handleChange} onBlur={handleBlur} error={!!error.password} />
        <PasswordStrength password={signUp.password} />
        {error.password && (
            <span className='text-xs font-light text-red-400' role="alert">{error.password}</span>
        )}
        <p className='text-[#4a4a68] dark:text-white/60 text-xs font-light text-center'>
            Join thousands of developers already building with Coddy. Your journey starts here.
        </p>
        <Button type='submit' label='Sign Up' style='w-full mt-auto' variant='primary' loading={loading} />
    </form>
  )
}

export default SignUpForm
