import Button from './Button'
import Logo from './Logo'
import Input from './Input'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux' 
import authService from '../appwrite/auth'
import { useForm } from 'react-hook-form' 
import { login as authLogin } from '../store/authSlice'
import { useState } from 'react'

function Login() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { register, handleSubmit, formState: { isSubmitting } } = useForm()
    const [error, setError] = useState("")

    const login = async (data) => {
        setError("")
        try {
            const session = await authService.login(data)
            if (session) {
                const userData = await authService.getCurrentUser()
                if (userData) {
                    dispatch(authLogin(userData))
                    navigate("/")
                }
            }
        }
        catch (error) {
            setError(error.message)
        }
    }

    return (
        <div className='flex items-center justify-center w-full px-4'>
            <div className="mx-auto w-full max-w-md bg-white rounded-2xl p-8 sm:p-10 border border-hairline shadow-card">
                <div className="mb-5 flex justify-center">
                    <Logo width="44px" />
                </div>
                <h2 className="text-center text-2xl font-display font-semibold text-ink">Sign in to your account</h2>
                <p className="mt-2 text-center text-sm text-ink-soft">
                    Don&apos;t have an account?&nbsp;
                    <Link
                        to="/signup"
                        className="font-medium text-pine hover:text-pine-bright transition-colors"
                    >
                        Sign up
                    </Link>
                </p>
                {error && (
                    <p className="mt-6 text-center text-sm text-danger bg-danger/5 border border-danger/20 rounded-lg py-2 px-3">
                        {error}
                    </p>
                )}
                <form onSubmit={handleSubmit(login)} className='mt-7'>
                    <div className="space-y-4">
                        <Input
                            label="Email"
                            placeholder="you@example.com"
                            type="email"
                            {...register("email", {
                                required: true,
                                validate: {
                                    matchPatern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                        "Email address must be a valid address",
                                }
                            })}
                        />
                        <Input
                            label="Password"
                            placeholder="Enter your password"
                            type="password"
                            {...register("password", {
                                required: true
                            })}
                        />
                        <Button
                            type='submit'
                            className="w-full mt-2"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Signing in…" : "Sign in"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}
export default Login
